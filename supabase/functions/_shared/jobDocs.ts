// What the two job emails to painters (the outreach invitation and the in-network offer) share: the one-line headline they lead with, and
// the three documents (breakdown, what the customer typed, contract preview), shown as expandable sections in those emails and
// attached as PDFs to a separate email if the painter asks for them.
//
// No database or Deno calls, so scripts/offerEmailChecks.ts can run it.

import { buildTerms, money } from './contract.ts'
import { scrubContactInfo } from './contactScrub.ts'

export interface Line { description: string; amount: number; removed?: boolean }
export interface QA { question: string; answer: string }

export interface DocsInput {
  qa: QA[]
  breakdown: Line[]
  conversation: string[]
  conversationNote?: string | null
  companyName: string
  zip: string | null
  city: string | null
  customerFirstName?: string | null
  customerPrice: number
  payout: number
  estimatedDays?: number | null
  timingText?: string | null
}

export interface JobDoc { title: string; filename: string; lines: string[] }

const answerTo = (qa: QA[], question: string) => qa.find((r) => r.question === question)?.answer.toLowerCase() ?? ''
const article = (phrase: string) => (/^(8|11|18|[aeiou])/i.test(phrase) ? `an ${phrase}` : `a ${phrase}`)

/** "a 2 bedroom vacant rental that needs painted" / "2 bedrooms in a vacant rental that need painted". */
export function jobHeadline(qa: QA[], breakdown: Line[] = []): string {
  const type = answerTo(qa, 'Property type')
  const side = answerTo(qa, 'Project type')
  const vacant = answerTo(qa, 'Occupancy') === 'vacant' ? 'vacant ' : ''
  const noun = type === 'rental' ? 'rental' : type === 'commercial' ? 'commercial space' : type === 'condo' ? 'condo' : type === 'multi unit' ? 'multi-unit property' : 'home'
  const rooms = answerTo(qa, 'Rooms').split(',').map((r) => r.trim()).filter(Boolean)
  const count = Number(answerTo(qa, 'Bedrooms')) || 0

  if (rooms.length > 0 && side !== 'exterior' && side !== 'both' && answerTo(qa, 'Interior scope') !== 'whole house') {
    const bedrooms = rooms.filter((r) => r.includes('bedroom')).length
    const what = rooms.length === 1
      ? article(rooms[0].replace(/ ?\d+$/, ''))
      : `${rooms.length} ${bedrooms === rooms.length ? 'bedrooms' : 'rooms'}`
    return `${what} in ${article(`${vacant}${noun}`)} that ${rooms.length === 1 ? 'needs' : 'need'} painted`
  }

  const place = `${count ? `${count} bedroom ` : ''}${vacant}${noun}`
  if (side === 'exterior') return `${article(`${place} exterior`)} that needs painted`
  if (side === 'both') return `${article(place)} that needs painted inside and out`
  if (count || vacant || type === 'rental' || type === 'commercial' || side === 'interior') return `${article(place)} that needs painted`

  // nothing says what kind of place it is (a fence, cabinets, a few chairs): name what is priced
  const named = breakdown.filter((l) => !l.removed).slice(0, 2).map((l) => l.description)
  return named.length > 0 ? `a painting job (${named.join(', ')}) that needs done` : 'a painting job that needs done'
}

/** The sentence both emails open with. */
export function leadSentence(input: { qa: QA[]; breakdown?: Line[]; placeName?: string | null; zip?: string | null; payout: number }): string {
  const where = input.placeName?.trim() || (input.zip ? `the ${input.zip} area` : 'your area')
  return `Hey, it's The Painted Painter. I got ${jobHeadline(input.qa, input.breakdown)} in ${where}, it's already priced and you'd make ${money(input.payout)}.`
}

export interface Timing {
  customer_start_date?: string | null
  customer_end_date?: string | null
  customer_preferred_date?: string | null
  dates_flexible?: boolean | null
  timeline?: string | null
}

const shortDate = (iso: string) => `${iso.slice(5, 7)}/${iso.slice(8, 10)}/${iso.slice(2, 4)}`

/** "needs done by 02/10/26" when the customer gave a date; otherwise how soon they want it. */
function dueText(t: Timing): string {
  const start = t.customer_start_date || t.customer_preferred_date
  if (!t.dates_flexible) {
    if (t.customer_end_date && t.customer_end_date !== start) return `needs done by ${shortDate(t.customer_end_date)}`
    if (start) return `starts ${shortDate(start)}`
  } else if (start) return `flexible, around ${shortDate(start)}`
  if (t.timeline === 'asap') return 'needs done ASAP'
  if (t.timeline === 'no_rush' || t.dates_flexible) return 'no rush'
  return 'about three weeks out'
}

/** "3 bedroom interior": the short name of the job for a subject line. */
function subjectJob(qa: QA[], breakdown: Line[] = []): string {
  const side = answerTo(qa, 'Project type')
  const word = side === 'both' ? 'interior and exterior' : side === 'exterior' ? 'exterior' : side === 'interior' ? 'interior' : ''
  const rooms = side === 'exterior' || side === 'both' || answerTo(qa, 'Interior scope') === 'whole house'
    ? [] : answerTo(qa, 'Rooms').split(',').map((r) => r.trim()).filter(Boolean)
  if (rooms.length > 0) {
    const size = rooms.length === 1 ? rooms[0].replace(/ ?\d+$/, '') : `${rooms.length} ${rooms.every((r) => r.includes('bedroom')) ? 'bedroom' : 'room'}`
    return `${size} interior`
  }
  const count = Number(answerTo(qa, 'Bedrooms')) || 0
  if (count) return `${count} bedroom ${word || 'painting job'}`
  if (word) return `${word} painting job`
  const named = breakdown.filter((l) => !l.removed).slice(0, 2).map((l) => l.description).join(', ')
  return named || 'painting job'
}

/** Subject line of the offer and the invitation: "3 bedroom interior in La Mesa, $2678, needs done by 02/10/26 - The Painted Painter". */
export function jobSubject(input: { qa: QA[]; breakdown?: Line[]; placeName?: string | null; zip?: string | null; payout: number; timing: Timing }): string {
  const job = subjectJob(input.qa, input.breakdown)
  const where = input.placeName?.trim() || input.zip || 'your area'
  const text = `${job} in ${where}, $${Math.floor(input.payout)}, ${dueText(input.timing)} - The Painted Painter`
  return text.charAt(0).toUpperCase() + text.slice(1)
}

export function buildJobDocs(input: DocsInput): JobDoc[] {
  const details: string[] = []
  if (input.timingText) details.push(`When: ${input.timingText}`)
  if (input.estimatedDays) details.push(`Estimated time on site: about ${input.estimatedDays} working day${input.estimatedDays === 1 ? '' : 's'}`)
  for (const r of input.qa) details.push(`${r.question}: ${r.answer}`)
  if (input.breakdown.length > 0) {
    details.push('', 'What the job includes (your payout for each part)')
    for (const l of input.breakdown) details.push(`${l.description}: ${money(l.amount)}${l.removed ? ' (the customer took this off; you are welcome to suggest it)' : ''}`)
    details.push('', `Your payout: ${money(input.payout)}`)
  }

  const chat = input.conversation.length > 0
    ? [...(input.conversationNote ? [input.conversationNote, ''] : []), ...input.conversation.map((l, i) => `${i + 1}. ${l}`)]
    : ['The customer did not type any messages for this job.']

  const terms = buildTerms({
    job: {
      id: '', phase_label: null, customer_name: input.customerFirstName ?? null, customer_city: input.city, customer_state: null, quote_zip: input.zip,
      guaranteed_price: input.customerPrice, deposit_amount: Math.round((input.customerPrice - input.payout) * 100) / 100,
      scheduled_date: null, scheduled_end_date: null, estimated_days: input.estimatedDays ?? null,
      project_summary: { qa: input.qa, conversation: input.conversation, breakdown: input.breakdown },
    },
    painter: { company_name: input.companyName, has_license: null, license_state: null, is_insured: null, is_bonded: null, offers_warranty: null, warranty_length: null },
    painterTerms: {},
  })
  const contract = [
    'PREVIEW. Nothing here is signed or binding. The final contract is prepared when you accept the job and set dates, and you can add your own terms then.',
    `It shows the customer's price (${money(input.customerPrice)}). The deposit they pay us is our fee; you collect the balance, ${money(input.payout)}.`,
    ...terms.sections.flatMap((s) => ['', s.heading, ...s.paragraphs.map(scrubContactInfo)]),
  ]

  return [
    { title: 'Full job breakdown', filename: 'job-breakdown.pdf', lines: details },
    { title: 'What the customer typed, word for word', filename: 'customer-chat.pdf', lines: chat },
    { title: 'Contract preview', filename: 'contract.pdf', lines: contract },
  ]
}

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')

/** Each document as a tap-to-open section. Mail apps without that feature (Gmail, Outlook) show the text open, which is why these go last. */
export function docSectionsHtml(docs: JobDoc[], filesUrl?: string | null): string {
  const sections = docs.map((d) => `<details style="margin:10px 0;border:1px solid #e5e7eb;border-radius:8px;padding:12px 14px;">
  <summary style="font-weight:700;cursor:pointer;">${escape(d.title)}</summary>
  <div style="margin-top:8px;font-size:13px;color:#374151;">${d.lines.map((l) => (l ? `<p style="margin:3px 0;">${escape(l)}</p>` : '<br />')).join('')}</div>
</details>`).join('')
  const ask = filesUrl ? ` <a href="${escape(filesUrl)}" style="color:#2563eb;">Email them to me as attachments</a>` : ''
  return `<p style="margin:24px 0 4px;font-size:13px;color:#6b7280;">The details are below.${ask}</p>${sections}`
}

// ---------------------------------------------------------------------------
// A small text-only PDF writer (Letter size, Helvetica), so the edge function needs no PDF library.
// ---------------------------------------------------------------------------
const PER_LINE = 92
const PER_PAGE = 50

/** Helvetica's built-in encoding covers Latin-1: typographic marks become plain ones, anything else (emoji) is left out. */
const plain = (s: string) => s
  .replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/[\u2013\u2014]/g, '-').replace(/\u2026/g, '...').replace(/\s+/g, ' ')
  .replace(/[^\x20-\x7e\xa0-\xff]/g, '')

function wrapText(text: string): string[] {
  const out: string[] = []
  let line = ''
  for (let word of plain(text).split(' ')) {
    while (word.length > PER_LINE) {
      if (line) out.push(line)
      out.push(word.slice(0, PER_LINE))
      line = ''
      word = word.slice(PER_LINE)
    }
    if (line && line.length + 1 + word.length > PER_LINE) {
      out.push(line)
      line = word
    } else line = line ? `${line} ${word}` : word
  }
  out.push(line)
  return out
}

/** The PDF as a string of bytes (every character below 256). */
export function textPdf(title: string, lines: string[]): string {
  const all = lines.flatMap(wrapText)
  const pages: string[][] = []
  for (let i = 0; i < Math.max(1, all.length); i += PER_PAGE) pages.push(all.slice(i, i + PER_PAGE))
  const str = (s: string) => `(${s.replace(/[\\()]/g, '\\$&')})`

  // objects: 1 catalog, 2 page list, 3 font, 4 bold font, then a page and its content for every page
  const objects: string[] = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    `<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_, i) => `${5 + i * 2} 0 R`).join(' ')}] >>`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
  ]
  pages.forEach((page, i) => {
    const content = `BT /F2 14 Tf 54 744 Td ${str(plain(title))} Tj /F1 10 Tf 0 -26 Td 13 TL ${page.map((l) => `${str(l)} Tj T*`).join(' ')} ET`
    objects.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${6 + i * 2} 0 R >>`)
    objects.push(`<< /Length ${content.length} >>\nstream\n${content}\nendstream`)
  })

  let pdf = '%PDF-1.4\n'
  const offsets = objects.map((body, i) => {
    const at = pdf.length
    pdf += `${i + 1} 0 obj\n${body}\nendobj\n`
    return at
  })
  const xref = pdf.length
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets.map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('')}`
  return `${pdf}trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`
}

/** The documents as email attachments (base64), in the shape the mail service takes. */
export function docAttachments(docs: JobDoc[]): { filename: string; content: string }[] {
  return docs.map((d) => ({ filename: d.filename, content: btoa(textPdf(d.title, d.lines)) }))
}
