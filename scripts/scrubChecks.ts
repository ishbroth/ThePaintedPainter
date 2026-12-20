// Checks that phone numbers, email addresses and street addresses are taken out of chat text painters read, and ordinary text is left alone.
import { scrubContactInfo } from '../supabase/functions/_shared/contactScrub.ts'

let failed = 0
function check(name: string, input: string, mustNotContain: string[], mustContain: string[] = []) {
  const out = scrubContactInfo(input)
  const bad = mustNotContain.filter((s) => out.includes(s))
  const missing = mustContain.filter((s) => !out.includes(s))
  if (bad.length || missing.length) { failed++; console.log(`FAIL ${name}: "${out}"`) } else console.log(`ok   ${name}`)
}

check('email', 'reach me at jane.doe@gmail.com thanks', ['jane', '@gmail'], ['[email removed]', 'thanks'])
check('email spelled', 'jane dot doe at gmail dot com', [], ['jane dot doe at gmail dot com'])
check('email (at)', 'jane(at)gmail(dot)com', ['jane(at)'], ['[email removed]'])
check('phone dashes', 'call 555-123-4567 anytime', ['555-123-4567'], ['[phone removed]'])
check('phone parens', 'my number is (555) 123-4567', ['123-4567'], ['[phone removed]'])
check('phone plain', 'text 5551234567', ['5551234567'], ['[phone removed]'])
check('phone +1', '+1 555 123 4567', ['4567'], ['[phone removed]'])
check('street', 'I live at 1234 Oak Street in town', ['1234', 'Oak Street'], ['[address removed]', 'in town'])
check('street dir', '56 N Elm Ave Apt 3', ['Elm', 'Apt 3'], ['[address removed]'])
check('street long', '4821 West Maple Grove Road', ['Maple'], ['[address removed]'])
check('po box', 'send it to PO Box 123', ['123'], ['[address removed]'])
check('plain job text', 'I need 3 bedrooms painted, about 1200 square feet, 2 coats', [], ['3 bedrooms', '1200 square feet', '2 coats'])
check('money and years', 'budget is $4500, house built in 1998, 10 ft ceilings', [], ['$4500', '1998', '10 ft ceilings'])
check('rooms', 'the 12 x 14 living room and 2 doors', [], ['12 x 14 living room', '2 doors'])
check('zip', 'zip 98101 in Seattle', [], ['98101'])

if (failed) { console.log(`\n${failed} failed`); process.exit(1) }
console.log('\nall scrub checks passed')
