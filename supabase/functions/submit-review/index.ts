// supabase/functions/submit-review/index.ts
//
// Supabase Edge Function: customer submits a rating/review from the
// "confirm & rate" email link
//
// No login required — the review_token is the credential (same guest-
// checkout-friendly pattern as the rest of the claim flow). Writes into
// the reviews table, keyed by the painter's auth user id (painters.user_id),
// and marks the job so the link can't be reused.
//
// POST { token, rating, title?, body? }
//
// Deploy:
//   supabase functions deploy submit-review --no-verify-jwt

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.38.4'
import { notify } from '../_shared/notify.ts'
import { awardAchievements, LOW_REVIEW_MAX_RATING } from '../_shared/achievements.ts'
import { checkLowReviews } from '../_shared/removal.ts'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

function jsonError(message: string, status: number) {
  return new Response(JSON.stringify({ error: message }), {
    status, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })
}

serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (req.method !== 'POST') return jsonError('Method not allowed', 405)

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
    if (!supabaseUrl || !serviceRoleKey) throw new Error('Missing Supabase environment variables')

    const { token, rating, title, body, photos: rawPhotos } = await req.json() as {
      token?: string; rating?: number; title?: string; body?: string; photos?: unknown
    }
    if (!token) return jsonError('Missing token', 400)
    if (!rating || rating < 1 || rating > 5 || !Number.isInteger(rating)) {
      return jsonError('rating must be an integer from 1 to 5', 400)
    }
    // up to 6 photos, each just a URL already uploaded to the quote-photos bucket (same as the chat estimator's own photos)
    const photos = (Array.isArray(rawPhotos) ? rawPhotos : [])
      .filter((p): p is { url: string } => !!p && typeof p.url === 'string' && /^https?:\/\//.test(p.url))
      .slice(0, 6)
      .map((p) => ({ url: p.url }))

    const supabase = createClient(supabaseUrl, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    })

    const { data: job, error: jobError } = await supabase
      .from('quote_selections')
      .select('id, customer_id, customer_name, customer_city, accepted_by, review_submitted_at, completed_at')
      .eq('review_token', token)
      .maybeSingle()

    if (jobError || !job) return jsonError('This review link is invalid.', 404)
    if (job.review_submitted_at) return jsonError('This job has already been reviewed.', 409)
    if (!job.accepted_by) return jsonError('This job has no assigned painter to review.', 400)

    const { data: painter, error: painterError } = await supabase
      .from('painters')
      .select('id, user_id, email, owner_name, company_name, phone, street_address, zip_code, license_number')
      .eq('id', job.accepted_by)
      .maybeSingle()

    if (painterError || !painter?.user_id) {
      return jsonError('Could not identify the painter for this job.', 500)
    }

    const { error: insertError } = await supabase
      .from('reviews')
      .insert({
        painter_id: painter.user_id,
        painter_row_id: painter.id, // the location that did the job
        customer_id: job.customer_id,
        project_id: job.id,
        rating,
        title: title?.trim() || null,
        body: body?.trim() || null,
        photos,
        customer_name: job.customer_name,
      })

    if (insertError) {
      if (insertError.code === '23505') return jsonError('This job has already been reviewed.', 409)
      throw insertError
    }

    await supabase
      .from('quote_selections')
      .update({ review_submitted_at: new Date().toISOString() })
      .eq('id', job.id)

    // Tell the painter: email + in-app/push. Best effort — the review is already saved.
    try {
      const { data: all } = await supabase.from('reviews').select('rating').eq('painter_row_id', painter.id)
      const count = all?.length ?? 0
      const avg = count ? all!.reduce((sum, r) => sum + r.rating, 0) / count : rating

      // First name + last initial only ("Jane D."), so the painter isn't handed more than the review needs.
      const parts = String(job.customer_name ?? '').trim().split(/\s+/).filter(Boolean)
      const reviewerName = parts.length > 1 ? `${parts[0]} ${parts[parts.length - 1][0]}.` : parts[0] || 'A customer'
      const frontendUrl = Deno.env.get('FRONTEND_URL') ?? 'https://thepaintedpainter.com'

      if (painter.email) {
        await fetch(`${supabaseUrl}/functions/v1/send-email`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${serviceRoleKey}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            to: painter.email,
            type: 'new_review',
            data: {
              subject: `New ${rating}-star review from ${reviewerName}`,
              reviewerName,
              rating,
              title: title?.trim() || null,
              body: body?.trim() || null,
              photoCount: photos.length,
              projectLocation: job.customer_city || null,
              completedDate: job.completed_at ? String(job.completed_at).slice(0, 10) : null,
              avgRating: Math.round(avg * 10) / 10,
              reviewCount: count,
              reviewsUrl: `${frontendUrl}/painter/dashboard/reviews`,
            },
          }),
        })
      }
      if (rating <= LOW_REVIEW_MAX_RATING) {
        // A pending item for the painter's feed: try to make it right with this customer.
        await notify(supabase, {
          userId: painter.user_id,
          type: 'review_followup',
          title: `A customer wrote a ${rating}-star review about you`,
          body: `${reviewerName} wasn't happy with the job. Reach out and try to resolve it — a quick call or message can often turn this around.`,
          link: '/painter/dashboard/business',
        })
      } else {
        await notify(supabase, {
          userId: painter.user_id,
          type: 'new_review',
          title: `New ${rating}-star review from ${reviewerName}`,
          body: body?.trim() ? body.trim().slice(0, 120) : undefined,
          link: '/painter/dashboard/reviews',
        })
      }
      await awardAchievements(supabase, painter)

      // Three low reviews and the painter is out of the network (the owner is alerted at each one).
      await checkLowReviews(supabase, { supabaseUrl, serviceRoleKey }, painter, { rating, reviewerName, title: title?.trim() || null, body: body?.trim() || null })
    } catch (notifyErr) {
      console.error('Failed to notify painter of review:', notifyErr)
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  } catch (error) {
    console.error('Error in submit-review:', error)
    const message = error instanceof Error ? error.message : 'Internal server error'
    return jsonError(message, 500)
  }
})
