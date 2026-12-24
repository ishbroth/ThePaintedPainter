// What an invited company is told about the job behind its invitation (invite-status).

export type InviteState = 'open' | 'taken' | 'cancelled' | 'closed'

export function inviteState(job: { status: string; outreach_alongside?: boolean | null } | null): InviteState {
  if (!job) return 'closed'
  if (job.status === 'searching_painter' || job.status === 'needs_new_painter') return 'open'
  // offered but not accepted: still open to a company that signs up only when the job went out to both at once (openJobs.ts)
  if (job.status === 'offer_sent') return job.outreach_alongside ? 'open' : 'closed'
  if (['painter_accepted', 'confirmed', 'completed'].includes(job.status)) return 'taken'
  return job.status === 'cancelled' ? 'cancelled' : 'closed'
}
