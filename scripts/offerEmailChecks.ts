// Checks the headline the job emails to painters lead with, and the three documents they carry.
import { buildJobDocs, docAttachments, jobHeadline, jobSubject, leadSentence } from '../supabase/functions/_shared/jobDocs.ts'
import { inviteState } from '../supabase/functions/_shared/inviteState.ts'

let failed = 0
const check = (name: string, ok: boolean, got: unknown = '') => { if (ok) console.log(`ok   ${name}`); else { failed++; console.log(`FAIL ${name}: ${got}`) } }
const qa = (o: Record<string, string>) => Object.entries(o).map(([question, answer]) => ({ question, answer }))
const is = (name: string, got: string, want: string) => check(name, got === want, got)

const rental = qa({ 'Property type': 'Rental', 'Project type': 'Interior', 'Occupancy': 'Vacant', 'Bedrooms': '2' })
is('vacant rental', leadSentence({ qa: rental, placeName: 'La Mesa', zip: '91942', payout: 2678 }),
  "Hey, it's The Painted Painter. I got a 2 bedroom vacant rental that needs painted in La Mesa, it's already priced and you'd make $2,678.")
const three = qa({ 'Project type': 'Interior', 'Bedrooms': '3' })
const subject = (timing: object) => jobSubject({ qa: three, placeName: 'La Mesa', payout: 2678, timing })
is('subject with an end date', subject({ customer_start_date: '2026-02-03', customer_end_date: '2026-02-10' }), '3 bedroom interior in La Mesa, $2678, needs done by 02/10/26 - The Painted Painter')
is('subject with a start date only', subject({ customer_start_date: '2026-02-03' }).split(', ')[2], 'starts 02/03/26 - The Painted Painter')
is('subject no rush', subject({ timeline: 'no_rush' }).split(', ')[2], 'no rush - The Painted Painter')
is('subject nothing requested', subject({}).split(', ')[2], 'about three weeks out - The Painted Painter')
is('no place name', leadSentence({ qa: rental, zip: '91942', payout: 2678.4 }).split(' painted ')[1], "in the 91942 area, it's already priced and you'd make $2,678.40.")
is('rooms', jobHeadline(qa({ 'Rooms': 'Master bedroom, Bedroom 2', 'Property type': 'Rental' })), '2 bedrooms in a rental that need painted')
is('one room', jobHeadline(qa({ 'Rooms': 'Living room' })), 'a living room in a home that needs painted')
is('exterior', jobHeadline(qa({ 'Project type': 'Exterior', 'Bedrooms': '3' })), 'a 3 bedroom home exterior that needs painted')
is('both', jobHeadline(qa({ 'Project type': 'Both' })), 'a home that needs painted inside and out')
is('items only', jobHeadline([], [{ description: 'Fence', amount: 900 }]), 'a painting job (Fence) that needs done')

const docs = buildJobDocs({
  qa: rental, breakdown: [{ description: 'Walls', amount: 2000 }, { description: 'Trim (doors & frames)', amount: 678 }],
  conversation: ['It’s a 2 bed rental, empty now'],
  companyName: 'ABC Painting', zip: '91942', city: 'La Mesa', customerPrice: 2975.56, payout: 2678,
})
check('three documents', docs.length === 3, docs.length)
check('contract names the painter', docs[2].lines.join(' ').includes('ABC Painting'))
for (const a of docAttachments(docs)) {
  const pdf = atob(a.content)
  const xref = Number(/startxref\n(\d+)/.exec(pdf)?.[1])
  const offsets = [...pdf.matchAll(/^(\d{10}) 00000 n /gm)].map((m) => Number(m[1]))
  check(`${a.filename} is a well formed PDF`, pdf.startsWith('%PDF-') && pdf.slice(xref, xref + 4) === 'xref' && offsets.every((o, i) => pdf.slice(o).startsWith(`${i + 1} 0 obj`)))
}

is('offered to the network and outside: still open', inviteState({ status: 'offer_sent', outreach_alongside: true }), 'open')
is('offered to one new painter only', inviteState({ status: 'offer_sent', outreach_alongside: false }), 'closed')
is('accepted: claimed', inviteState({ status: 'painter_accepted', outreach_alongside: true }), 'taken')

if (failed) { console.log(`\n${failed} failed`); process.exit(1) }
console.log('\nall offer email checks passed')
