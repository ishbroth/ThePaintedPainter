// Takes phone numbers, email addresses and street addresses out of the customer's chat text before a painter (or an outside company
// invited to a job) reads it. Before the deposit is paid painters see a first name and a city/ZIP only, and nothing the customer
// typed in the chat may carry them around that rule. Photos are not scrubbed.

const EMAIL = /[A-Z0-9._%+-]+\s?(?:@|\(at\)|\[at\])\s?[A-Z0-9-]+(?:\s?(?:\.|\(dot\)|\[dot\])\s?[A-Z0-9-]+)*\s?(?:\.|\(dot\)|\[dot\])\s?[A-Z]{2,}\b/gi
// 7+ digits with the usual separators, optional +1 and area code in parentheses; also "five five five" style is not attempted
const PHONE = /(?:\+?1[\s.-]?)?(?:\(\d{3}\)|\b\d{3})[\s.-]?\d{3}[\s.-]?\d{4}\b|\b\d{3}[\s.-]\d{4}\b/g
const STREET_WORDS = 'street|st|avenue|ave|road|rd|boulevard|blvd|drive|dr|lane|ln|court|ct|circle|cir|way|place|pl|terrace|ter|trail|trl|parkway|pkwy|highway|hwy'
// "1234 N Oak Street", "56 Elm Ave Apt 3", "PO Box 12"
const STREET = new RegExp(`\\b\\d{1,6}\\s+(?:[NSEW]\\.?\\s+|(?:north|south|east|west)\\s+)?(?:[A-Za-z0-9'.-]+\\s+){0,3}?(?:${STREET_WORDS})\\b\\.?(?:\\s*(?:,|#|apt|unit|suite|ste)\\s*#?\\w+)?`, 'gi')
const PO_BOX = /\bp\.?\s?o\.?\s?box\s+\d+\b/gi

export function scrubContactInfo(text: string): string {
  return text
    .replace(EMAIL, '[email removed]')
    .replace(PO_BOX, '[address removed]')
    .replace(STREET, '[address removed]')
    .replace(PHONE, '[phone removed]')
}

export function scrubAll(list: string[]): string[] {
  return list.map(scrubContactInfo)
}
