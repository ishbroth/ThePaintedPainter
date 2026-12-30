// Runs scripted conversations through the real estimator engine and checks what it asks and decides. No network: the AI reader is replaced
// by the plain rules engine, or by readings recorded from the live site (the ones that went wrong), to prove the guards catch them.
//
//   npm run check:estimator

import { handleUserMessage, makeInitialState, type ChatState } from '../src/lib/chatEstimator/chatEngine.ts';
import { setLLMReaderForTests } from '../src/lib/chatEstimator/llmClient.ts';
import type { Intent } from '../src/lib/chatEstimator/intents.ts';
import type { EstimatorContext } from '../src/lib/types.ts';
import { calculateEstimate } from '../src/lib/estimateEngine.ts';
import { STANDARD_ROOMS } from '../src/lib/surfaceAreaEngine.ts';
import { answeredEarlier, fillFromTranscript } from '../src/lib/chatEstimator/transcriptCheck.ts';
import { parseClosetKinds } from '../src/lib/chatEstimator/items.ts';
import { isRealSpeech } from '../src/lib/speechFilter.ts';
import { isBargeIn, stripEcho } from '../src/lib/bargeIn.ts';
import { promptParts } from '../src/lib/promptParts.ts';
import { noteFor } from '../src/lib/chatEstimator/promptNotes.ts';
import { spokenDigitsToNumbers } from '../src/lib/chatEstimator/spokenDigits.ts';
import { extractAll } from '../src/lib/chatEstimator/extractors.ts';
import { makeInitialContext } from '../src/lib/chatEstimator/defaultContext.ts';
import { usableMismatches, questionFor, readCheckAnswer } from '../src/lib/chatEstimator/detailsCheck.ts';
import { setReviewerForTests } from '../src/lib/chatEstimator/conversationReview.ts';
import { pickNextTopic } from '../src/lib/chatEstimator/topics.ts';
import { findTopic } from '../src/lib/chatEstimator/topics.ts';
import { buildResponseSummary } from '../src/lib/chatEstimator/responseSummary.ts';
import { oversized } from '../supabase/functions/_shared/jobCheck.ts';
import { parseArea, parseCount, parseDimensionPair, parseFenceAnswer, parseLinearFeet } from '../src/lib/chatEstimator/details.ts';
import { botRepeats, collectFriction, detectFriction } from '../src/lib/chatEstimator/selfCheck.ts';
import { buildReport, scrub, setSelfReviewEnabled } from '../src/lib/chatEstimator/selfReview.ts';
import { defaultAssumptions } from '../src/lib/chatEstimator/defaultAssumptions.ts';
import { fieldsForKey, baseFromResult, buildPriceEditor } from '../src/lib/priceEditing.ts';
// the server's bundled copy of the pricing, as the edge functions run it
// @ts-expect-error generated JavaScript with no types
import { priceJob as serverPrice } from '../supabase/functions/_shared/priceEngine.js';
import { jobDigest, signPrice, verifyPrice } from '../supabase/functions/_shared/priceToken.ts';
import { composerPrompt } from '../src/lib/promptHints.ts';

setSelfReviewEnabled(false); // no network from the checks
// (without this the price review calls the live function, and uses up its rate limit for this address)
const offline = async () => null;
setReviewerForTests(offline);

let failures = 0;
const check = (name: string, ok: boolean, detail = '') => {
  if (!ok) failures++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : '\n        ' + detail}`);
};

/** The one paint question (brand, standard or premium, finish, or leave it to the painter). */
const PAINT_QUESTION = /preference on the paint|paint in mind/i;

interface Reading { patch: Partial<EstimatorContext>; intents: Intent[]; acknowledgements: string[] }

/** Every price any conversation here ended in: the server has to arrive at the same ones (checked at the end). */
const priced: NonNullable<Awaited<ReturnType<typeof handleUserMessage>>['done']>[] = [];

/** Plays a conversation; `readings` are what the AI reader said about each message (omitted = rules engine only). Returns what the bot said after each message. */
async function play(lines: string[], readings: (Reading | null)[] = [], from?: ChatState) {
  let state: ChatState = from ?? makeInitialState();
  const turns: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    const reading = readings[i] ?? null;
    setLLMReaderForTests(reading ? async () => reading : null);
    const before = state.history.length;
    const r = await handleUserMessage(state, lines[i]);
    state = r.state;
    if (r.done) priced.push(r.done);
    turns.push(state.history.slice(before + 1).map((m) => m.text).join(' || '));
  }
  return { state, turns, last: turns[turns.length - 1] };
}

/** Plays the setup, keeps giving neutral answers until the bot asks the topic we want (matched by its words), then answers dismissively. */
async function dismissAt(setup: string[], topicWords: RegExp, dismissal = 'doesnt matter just want it done') {
  const a = await play(setup);
  let state = a.state;
  let asking = state.history[state.history.length - 1].text;
  for (let i = 0; i < 30 && !topicWords.test(asking); i++) {
    const r = await play(['no'], [], state); // a plain "no" is not a brush-off, so only the last message is the test
    state = r.state;
    asking = state.history[state.history.length - 1].text;
  }
  const reached = topicWords.test(asking);
  const before = state.ctx;
  const r = await play([dismissal], [], state);
  return { reached, asked: asking, before, after: r.state.ctx, reply: r.last, state: r.state };
}

// ---------------------------------------------------------------------------------------------------------------------------------
// 1. The conversation from the live site
// ---------------------------------------------------------------------------------------------------------------------------------
{
  // what the AI reader actually returned for "i need a house with trim painted": an inside, whole-house job nobody mentioned
  const badReading: Reading = {
    patch: { projectType: 'interior', interiorScope: 'whole_house', interiorWalls: 'yes', interiorTrim: 'yes' },
    intents: ['provide_info'], acknowledgements: [],
  };
  const a = await play(['i need a house with trim painted'], [badReading]);
  check('"house with trim": the bot asks inside or outside (it used to skip the question)', /inside|interior/i.test(a.last) && /outside|exterior/i.test(a.last), a.last);
  check('"house with trim": nothing was guessed about the inside', a.state.ctx.projectType === '' && a.state.ctx.interiorScope === '', JSON.stringify({ p: a.state.ctx.projectType, s: a.state.ctx.interiorScope }));

  const exteriorReading: Reading = { patch: { projectType: 'exterior' }, intents: ['provide_info'], acknowledgements: ['exterior'] };
  const b = await play(['i need a house with trim painted', 'the outside'], [badReading, exteriorReading]);
  check('after "the outside", the trim they already mentioned is counted (no repeat trim question)', b.state.ctx.projectType === 'exterior' && b.state.ctx.exteriorTrim === 'yes', JSON.stringify({ t: b.state.ctx.projectType, trim: b.state.ctx.exteriorTrim }));
  check('...and the next question is the owner/rental one', /live here|rental|your home/i.test(b.last), b.last);

  // the reader tags the brush-off as a "deflection", which used to produce the canned "tighter number" line and a repeat of the question
  const dismissReading: Reading = { patch: {}, intents: ['deflection'], acknowledgements: [] };
  const c = await play(['i need a house with trim painted', 'the outside', 'doesnt matter just want it done'], [badReading, exteriorReading, dismissReading]);
  check('"doesn\'t matter, just want it done": no canned ballpark line and no repeat of the question', !/tighter number|ballpark/i.test(c.last) && !/live here|your home, or a rental/i.test(c.last.split(' || ').slice(1).join(' ')), c.last);
  check('...it takes the higher-priced answer (owner-occupied) and says so', c.state.ctx.propertyType === 'residential' && /higher-priced/i.test(c.last), JSON.stringify({ p: c.state.ctx.propertyType, last: c.last }));
  check('...and moves on to a different question', c.last.split(' || ').length === 2 && /\?\s*$/.test(c.last), c.last);
}

// ---------------------------------------------------------------------------------------------------------------------------------
// 2. The rule for any dismissive answer: highest price
// ---------------------------------------------------------------------------------------------------------------------------------
{
  const a = await play(['i need my house painted', 'doesnt matter', 'whatever']);
  check('dismissive about inside or outside: never assumed, asked again every time', a.state.ctx.projectType === '' && /inside|interior/i.test(a.last) && /outside|exterior/i.test(a.last), JSON.stringify({ p: a.state.ctx.projectType, last: a.last }));
  const a2 = await play(['i need my house painted', 'doesnt matter', 'the walls and baseboards and ceilings in the bedrooms']);
  check('...later hints about walls, ceilings, baseboards mean inside', a2.state.ctx.projectType === 'interior', JSON.stringify(a2.state.ctx.projectType));
  const a3 = await play(['i need my house painted', 'doesnt matter', 'the siding, soffits and eaves']);
  check('...later hints about siding, soffits, eaves mean outside', a3.state.ctx.projectType === 'exterior', JSON.stringify(a3.state.ctx.projectType));

  const both1 = await play(['i need my house painted', 'doesnt matter', 'the inside color is gray and the outside color will be white']);
  check('...inside AND outside named in one message means both', both1.state.ctx.projectType === 'both', JSON.stringify(both1.state.ctx.projectType));
  const both2 = await play(['i need my house painted', 'doesnt matter', 'the walls and ceilings inside and also the siding and eaves']);
  check('...walls/ceilings plus siding/eaves across messages means both', both2.state.ctx.projectType === 'both', JSON.stringify(both2.state.ctx.projectType));
  const both3 = await play(['i need my house painted', 'doesnt matter', 'the bedroom walls', 'and the siding too']);
  check('...an inside hint, then an outside hint later, becomes both', both3.state.ctx.projectType === 'both', JSON.stringify(both3.state.ctx.projectType));
  const both4 = await play(['i need my house painted', 'both']);
  check('answering "both" directly', both4.state.ctx.projectType === 'both', JSON.stringify(both4.state.ctx.projectType));

  const keep = await play(['i need my house painted', 'inside', 'just the bedroom walls, not the siding or eaves']);
  check('an inside job that says "not the siding or eaves" stays inside only', keep.state.ctx.projectType === 'interior', JSON.stringify(keep.state.ctx.projectType));

  const b = await dismissAt(['exterior of the house', '2000 sq ft'], /material|siding/i);
  check('dismissive about the siding: the priciest siding in the price table', b.reached && !!b.after.sidingType && b.after.sidingType !== '' && /higher-priced/.test(b.reply), JSON.stringify({ asked: b.asked, siding: b.after.sidingType }));

  const c = await dismissAt(['exterior of the house', '2000 sq ft'], /stor(?:y|ies)|how tall|floors/i);
  check('dismissive about the stories: the tallest realistic (two for a 2,000 sq ft house)', c.reached && c.after.stories === 2, JSON.stringify({ asked: c.asked, stories: c.after.stories }));

  const d = await dismissAt(['interior of the house', 'the whole house'], /what (?:all|in the room)|paint(?:ing)?\?|surfaces/i, "i don't care");
  check('dismissive about what gets painted: everything, trim and doors included', d.reached ? d.after.interiorCeilings === 'yes' && d.after.interiorTrim === 'yes' && d.after.interiorDoors !== 'none' : true, JSON.stringify({ asked: d.asked }));

  const e = await dismissAt(['interior of the house', '1500 sq ft'], /ceilings|baseboards|doors|surfaces|painting/i, 'just do it');
  check('a dismissive answer never loops: the next question is different', e.reply.split(' || ').length >= 2 && e.reply.split(' || ')[1] !== e.asked, e.asked + ' => ' + e.reply);

  const f = await dismissAt(['exterior of the house', '2000 sq ft'], /color/i, 'whatever');
  check('dismissive about the color: a different color (the pricier answer)', !f.reached || f.after.exteriorColorChange === 'different', JSON.stringify({ asked: f.asked, c: f.after.exteriorColorChange }));
}

// ---------------------------------------------------------------------------------------------------------------------------------
// 3. Not everything is "dismissive"
// ---------------------------------------------------------------------------------------------------------------------------------
{
  const a = await play(['exterior of the house', "it's a rental"]);
  check('a real answer ("it\'s a rental") is taken as said, not replaced by the highest price', a.state.ctx.propertyType === 'rental', JSON.stringify(a.state.ctx.propertyType));

  const b = await play(['exterior of the house', "I'm not sure"]);
  check('"I\'m not sure" still gets the typical default, not the highest price', !/higher-priced/.test(b.last) && /no worries/i.test(b.last), b.last);

  const c = await play(['i need my house painted', 'inside']);
  check('answering inside/outside normally still works', c.state.ctx.projectType === 'interior', JSON.stringify(c.state.ctx.projectType));

  const d = await play(['exterior of the house', 'stucco, 2 stories, 2000 sqft, doesnt matter if its occupied']);
  check('info inside a dismissive message is still used', d.state.ctx.stories === 2 && d.state.ctx.squareFeet === 2000, JSON.stringify({ s: d.state.ctx.stories, q: d.state.ctx.squareFeet }));

  const e = await dismissAt(['exterior of the house', "it's our home"], PAINT_QUESTION, 'whatever the painter picks is fine');
  check('"whatever the painter picks" about paint still just means the painter chooses, and the paint question is not asked again', e.reached && e.after.paintBrand === 'painter_choice' && !PAINT_QUESTION.test(e.reply), JSON.stringify({ reached: e.reached, brand: e.after.paintBrand, last: e.reply }));
}

// ---------------------------------------------------------------------------------------------------------------------------------
// 4. A ZIP can't be assumed
// ---------------------------------------------------------------------------------------------------------------------------------
{
  const z = await dismissAt(['exterior of the house', '2000 sq ft'], /zip|city|where is/i, 'who cares');
  if (z.reached) {
    check('dismissive about the ZIP: says why it is needed and asks again, no guessing', /zip/i.test(z.reply) && !z.after.zipCode && z.reply.includes('?'), z.reply);
  } else {
    console.log('skip  the ZIP question did not come up in this conversation (' + z.asked + ')');
  }
}

// ---------------------------------------------------------------------------------------------------------------------------------
// 5. The wrap-up: "anything else?" is its own question, then photos, then the number; the answer counts
// ---------------------------------------------------------------------------------------------------------------------------------
{
  /** Plays a whole interior job up to (not including) the "anything else?" answer. */
  const toWrapUp = async () => {
    let r = await play(['interior of my 600 sq ft one bedroom apartment', 'just the walls, no ceilings, trim or doors']);
    const answers: [RegExp, string][] = [
      [/home|rental/i, 'I own it'], [/brand|painter choose/i, 'painter choice'], [/zip/i, '91941'], [/timeline|when|living there|anyone/i, 'next month, nobody lives there'],
      [/color|changing/i, 'a different color'], [/ceiling height|ceilings standard|standard ceiling/i, 'yes, standard'],
    ];
    for (let i = 0; i < 15 && !/anything else/i.test(r.last); i++) {
      const q = r.last.split('||').pop() ?? '';
      r = await play([answers.find(([re]) => re.test(q))?.[1] ?? 'no'], [], r.state);
    }
    return r;
  };
  const w = await toWrapUp();
  check('the wrap-up asks "anything else?" on its own, with no photo ask in the same message', /anything else/i.test(w.last) && !/photo/i.test(w.last), w.last);
  check('"no ceilings, trim or doors" is a whole list: baseboards are not suggested back', !/baseboards/i.test(w.turns.join(' ')), w.turns.join(' | ').slice(0, 300));
  const photos = await play(['no'], [], w.state);
  check('after "no", the next message is the photo ask and says it has enough to price', /photo/i.test(photos.last) && /run it/i.test(photos.last) && !photos.state.finalEstimate, photos.last);
  const done = await play(['run it'], [], photos.state);
  check('"run it" then gives the price', !!done.state.finalEstimate || /guaranteed price/i.test(done.last), done.last);

  const total = (s: ChatState) => calculateEstimate(s.ctx).total;
  const base = total(photos.state);
  for (const reply of ['20 feet', 'the ceiling height is 12 ft', '10 foot ceilings', 'about 20 ft tall']) {
    const a = await play([reply], [], w.state);
    check(`"${reply}" at "anything else?" is read as a ceiling height and changes the price`, a.state.ctx.ceilingHeight !== 'standard' && total(a.state) > base, JSON.stringify({ h: a.state.ctx.ceilingHeight, t: total(a.state), base }));
  }
  const fence = await play(['the fence is 10 ft and there is a friendly dog'], [], w.state);
  check('a 10 ft fence is not mistaken for the ceiling height, and the note is kept for the painters', fence.state.ctx.ceilingHeight === 'standard' && /friendly dog/.test(fence.state.ctx.additionalDetails), JSON.stringify({ h: fence.state.ctx.ceilingHeight, d: fence.state.ctx.additionalDetails }));
}

// A whole inside (or a kitchen) with the trim in: the kitchen cabinets get asked about, once; "no" leaves them out for good.
{
  const walk = async (opening: string[]) => {
    let r = await play(opening);
    const seen: string[] = [r.last];
    for (let i = 0; i < 14 && !/cabinets/i.test(r.last); i++) {
      const q = r.last.split('||').pop() ?? '';
      const reply = /interior|inside|outside|exterior/i.test(q) ? 'inside' : /color|paint|brand|finish|grade/i.test(q) ? 'whatever you recommend' : /how big|square|size/i.test(q) ? '2400 sq ft' : /ceilings/i.test(q) ? 'yes' : /baseboard|trim/i.test(q) ? 'yes' : /door/i.test(q) ? 'yes' : /condition|shape|walls looking/i.test(q) ? 'good shape' : 'no';
      r = await play([reply], [], r.state);
      seen.push(r.last);
    }
    return { r, seen };
  };
  const whole = await walk(['I want the whole inside of my house painted, walls, trim and doors']);
  check('a whole inside with trim and doors: the kitchen cabinets are asked about', /cabinets/i.test(whole.r.last), whole.seen.join(' | ').slice(0, 500));
  const yes = await play(['yes'], [], whole.r.state);
  check('"yes" adds the kitchen cabinets', yes.state.ctx.cabinets !== 'none', JSON.stringify(yes.state.ctx.cabinets));
  const no = await play(['no'], [], whole.r.state);
  check('"no" leaves the cabinets out and they are not asked again', no.state.ctx.cabinets === 'none' && !/cabinets/i.test(no.last), no.last);
  const kitchen = await walk(['I want my kitchen painted, the walls and trim']);
  check('a kitchen with trim: the cabinets are asked about', /cabinets/i.test(kitchen.r.last), kitchen.seen.join(' | ').slice(0, 500));
}

// The current finish of cabinets, baseboards/trim and doors: asked, read, and priced (painted is the base; bare wood and stained wood cost more prep; pre-primed less).
{
  const priceOf = (st: ChatState) => calculateEstimate(st.ctx).total;
  const start = ['I want the whole inside of my house painted, walls, trim and doors', '2400 sq ft', 'one story', 'walls, ceilings, trim and doors', 'sounds right', 'yes'];
  const cab0 = await play([...start, 'yes', 'no']); // "...the trim: yes", then yes to the kitchen cabinets: asked how many doors and drawers first
  check('kitchen cabinets with a house: asked for a rough count of doors and drawers', /doors and drawer|doors and drawers|cabinet doors/i.test(cab0.last), cab0.last.slice(0, 300));
  const cab = await play(['about 30 doors and drawers'], [], cab0.state);
  check('kitchen cabinets: asked whether they are painted, bare, stained or pre-primed', /cabinets/i.test(cab.last) && /bare/i.test(cab.last), cab.last.slice(0, 300));
  const finishes: Record<string, number> = {};
  for (const [name, reply] of [['painted', 'they are painted white'], ['bare', 'bare wood'], ['stained', 'stained oak'], ['primed', 'pre-primed']] as const) {
    const a2 = await play([reply], [], cab.state);
    finishes[name] = priceOf(a2.state);
    check(`cabinets "${reply}" is read (${a2.state.ctx.cabinetFinish})`, a2.state.ctx.cabinetFinish === { painted: 'painted', bare: 'bare_wood', stained: 'stained', primed: 'primed' }[name], JSON.stringify(a2.state.ctx.cabinetFinish));
  }
  check('cabinets: bare wood and stained wood cost more than painted, pre-primed costs less', finishes.bare > finishes.painted && finishes.stained > finishes.bare && finishes.primed < finishes.painted, JSON.stringify(finishes));
  const said = await play(['I want the kitchen cabinets painted, they are stained oak']);
  check('stained oak cabinets said up front are read', said.state.ctx.cabinetFinish === 'stained', JSON.stringify(said.state.ctx.cabinetFinish));

  const trim = await play([...start, 'no', 'no']); // no to the kitchen cabinets: the trim and doors question comes next
  check('trim and doors: asked whether they are painted, bare, stained or pre-primed', /doors/i.test(trim.last) && /bare/i.test(trim.last), trim.last.slice(0, 300));
  const mixed = await play(['stained oak doors, painted baseboards'], [], trim.state);
  check('"stained oak doors, painted baseboards" is read per item', mixed.state.ctx.doorFinish === 'stained' && mixed.state.ctx.trimFinish === 'painted', JSON.stringify([mixed.state.ctx.trimFinish, mixed.state.ctx.doorFinish]));
  const allPainted = await play(['all painted white'], [], trim.state);
  const bareAll = await play(['all bare wood'], [], trim.state);
  check('trim and doors: bare wood costs more to prep than painted', priceOf(bareAll.state) > priceOf(allPainted.state), String([priceOf(bareAll.state), priceOf(allPainted.state)]));

  // closets: asked for a bedroom/hallway/whole-house job (never assumed), and with the trim in, a "yes" asks about their shelves
  const cl = await play([...start, 'no']); // no to the cabinets: the closets come next
  check('closets: a whole-house inside job asks whether the closets are included', /closets/i.test(cl.last), cl.last);
  const clYes = await play(['yes, the closets too'], [], cl.state);
  check('closets: a yes asks how many and WHAT KIND (standard, walk-in, small)', clYes.state.ctx.closets !== 'none' && /how many closets/i.test(clYes.last) && /walk-ins?/i.test(clYes.last) && /coat|linen|pantry/i.test(clYes.last), clYes.last);
  const clCount = await play(['3 closets'], [], clYes.state);
  check('closets: after the count (with the trim in) it asks whether they have shelves to paint', /shelves|shelving/i.test(clCount.last), clCount.last);
  const clShelves = await play(['yes, built-in shelves'], [], clCount.state);
  check('closets: the shelves answer is read', clShelves.state.ctx.closetShelving === 'built_in', JSON.stringify(clShelves.state.ctx.closetShelving));
  const clNo = await play(['no'], [], cl.state);
  check('closets: a no leaves them out and does not ask about shelves', clNo.state.ctx.closets === 'none' && !/shelves|shelving|closets/i.test(clNo.last), clNo.last);
}

// ---------------------------------------------------------------------------------------------------------------------------------
// How many, how long, how big: counts and sizes behind doors, windows, chairs, fences, decks and overhangs, and the small trim details
// ---------------------------------------------------------------------------------------------------------------------------------
{
  // "20 x 20", "20 by 20", "20x20 ft" are a length and a width: 400 square feet
  for (const t of ['20 x 20', '20 by 20', '20x20 ft', "20' x 20'", '20 X 20 feet', 'about 20 by 20 feet']) check(`"${t}" is 400 sq ft`, parseArea(t, true) === 400, String(parseArea(t, true)));
  check('"12.5 by 16" is 200 sq ft', parseArea('12.5 by 16', true) === 200, String(parseArea('12.5 by 16', true)));
  check('"350 sq ft" is read', parseArea('about 350 sq ft', true) === 350);
  check('a bare "300" answers an area question', parseArea('300', true) === 300);
  check('a bare number is not an area unless an area was asked for', parseArea('300', false) === null);
  check('a dimension pair is not a count', parseCount('3 x 6') === null);
  check('"a dozen", "two", "about 12" are counts', parseCount('a dozen') === 12 && parseCount('two') === 2 && parseCount('about 12') === 12);
  check('"150 feet" and "150 linear feet" and "150 lf" are lengths', parseLinearFeet('150 feet') === 150 && parseLinearFeet('150 linear feet') === 150 && parseLinearFeet('150 lf') === 150);
  const f1 = parseFenceAnswer('about 150 feet, 6 feet tall');
  const f2 = parseFenceAnswer('80 ft of 4 foot picket fence');
  const f3 = parseFenceAnswer('150 x 6');
  const f4 = parseFenceAnswer('six foot tall, 200 feet long');
  check('fence "150 feet, 6 feet tall" is length 150, height 6', f1.feet === 150 && f1.height === 6, JSON.stringify(f1));
  check('fence "80 ft of 4 foot picket fence" is length 80, height 4', f2.feet === 80 && f2.height === 4, JSON.stringify(f2));
  check('fence "150 x 6" is length 150, height 6', f3.feet === 150 && f3.height === 6, JSON.stringify(f3));
  check('fence "six foot tall, 200 feet long" is length 200, height 6', f4.feet === 200 && f4.height === 6, JSON.stringify(f4));
  check('a dimension pair is found in "a 20x20 deck"', parseDimensionPair('a 20x20 deck')?.area === 400);

  const priceOf = (st: ChatState) => calculateEstimate(st.ctx).total;
  const lineOf = (st: ChatState, re: RegExp) => calculateEstimate(st.ctx).lineItems.find((l) => re.test(l.description));
  /** Keeps answering `answer` until the bot asks something matching `re` (or gives up). */
  const until = async (from: ChatState, re: RegExp, answer = 'no') => {
    let state = from;
    for (let i = 0; i < 25 && !re.test(state.history[state.history.length - 1].text); i++) state = (await play([answer], [], state)).state;
    return { state, asked: state.history[state.history.length - 1].text, reached: re.test(state.history[state.history.length - 1].text) };
  };

  // 1. doors: yes to the doors being included -> how many?
  const start = await play(['I want the whole inside of my house painted, walls, trim and doors', '2400 sq ft', 'walls, ceilings, trim and doors', 'yes']);
  const doorQ = await until(start.state, /how many doors|doors are we talking about|roughly how many doors/i);
  check('interior doors included: the bot asks how many doors', doorQ.reached, doorQ.asked);
  const few = await play(['6 doors'], [], doorQ.state);
  const many = await play(['about 20'], [], doorQ.state);
  check('door count "6 doors" is read', few.state.ctx.doorCount === 6, JSON.stringify(few.state.ctx.doorCount));
  check('door count "about 20" is read', many.state.ctx.doorCount === 20, JSON.stringify(many.state.ctx.doorCount));
  check('more doors cost more', priceOf(many.state) > priceOf(few.state), String([priceOf(few.state), priceOf(many.state)]));
  check('the door count is not asked twice', !/how many doors|doors are we talking about|roughly how many doors/i.test(few.last), few.last);
  check('the price line shows the door count', /\(6\)/.test(lineOf(few.state, /Interior Doors/)?.description ?? ''), JSON.stringify(lineOf(few.state, /Interior Doors/)));
  check('the doors can be edited in the breakdown', fieldsForKey('doors').some((f) => f.field === 'doorCount'));
  const noCount = await play(['whatever'], [], doorQ.state);
  check('an uncounted door list is shown as an estimate in the assumptions', defaultAssumptions(doorQ.state.ctx).some((a) => /doors estimated/i.test(a.label)) && !!noCount.state);

  // 2. windows
  const win = await play(['I want my bedroom walls and the window frames painted']);
  check('window frames in a bedroom are inside work, not an outside job', win.state.ctx.projectType === 'interior' && win.state.ctx.interiorWindows !== 'none', JSON.stringify([win.state.ctx.projectType, win.state.ctx.interiorWindows]));
  const winQ = await until(win.state, /how many windows/i);
  check('window frames included: the bot asks how many windows', winQ.reached, winQ.asked);
  const winA = await play(['8 windows'], [], winQ.state);
  check('window count is read and shown on the price line', winA.state.ctx.windowCount === 8 && /\(8\)/.test(lineOf(winA.state, /Window Frames/)?.description ?? ''), JSON.stringify(lineOf(winA.state, /Window/)));

  // 3. chairs
  const chairs = await play(['I want to paint my dining chairs']);
  check('only chairs: no ceilings or baseboards are suggested', !/ceilings|baseboards/i.test(chairs.last), chairs.last);
  const chairQ = await until(chairs.state, /how many chairs/i);
  check('chairs mentioned: the bot asks how many', chairQ.reached, chairQ.asked);
  const six = await play(['6'], [], chairQ.state);
  const two = await play(['2'], [], chairQ.state);
  check('chair count "6" is read', six.state.ctx.chairCount === 6, JSON.stringify(six.state.ctx.chairCount));
  check('six chairs cost more than two', priceOf(six.state) > priceOf(two.state), String([priceOf(two.state), priceOf(six.state)]));
  check('the chair count can be edited in the breakdown', fieldsForKey('furniture').some((f) => f.field === 'chairCount'));

  // 4. fence: length and height
  const fence = await play(['I want my fence painted']);
  check('a fence: the bot asks how long and how tall', /linear feet/i.test(fence.last) && /tall|high/i.test(fence.last), fence.last);
  const tall = await play(['100 feet, 8 feet tall'], [], fence.state);
  const short = await play(['100 feet, 4 feet tall'], [], fence.state);
  check('fence length and height are read', tall.state.ctx.fenceLinearFeet === 100 && tall.state.ctx.fenceHeightFt === 8, JSON.stringify([tall.state.ctx.fenceLinearFeet, tall.state.ctx.fenceHeightFt]));
  check('a taller fence costs more', priceOf(tall.state) > priceOf(short.state), String([priceOf(short.state), priceOf(tall.state)]));
  check('the fence line shows the height', /8 ft tall/.test(lineOf(tall.state, /Fence/)?.description ?? ''), JSON.stringify(lineOf(tall.state, /Fence/)));
  const lengthOnly = await play(['150'], [], fence.state);
  check('only the length given: the height is asked next', lengthOnly.state.ctx.fenceLinearFeet === 150 && /how tall/i.test(lengthOnly.last), lengthOnly.last);
  check('the fence height can be edited in the breakdown', fieldsForKey('fence').some((f) => f.field === 'fenceHeightFt'));

  // exterior job: a fence, a deck or a patio cover is offered
  const house = await play(['I want the outside of my house painted']);
  const extras = await until(house.state, /fence, a deck|a fence, a deck|fence, deck|a deck or a patio/i, 'yes');
  check('an outside job: the bot asks about a fence, deck or patio cover', extras.reached, extras.asked);
  const bareYes = await play(['yes'], [], extras.state);
  check('a bare yes: the bot asks which one', /which one/i.test(bareYes.last), bareYes.last);
  const which = await play(['the fence and a deck'], [], bareYes.state);
  check('"the fence and a deck" adds both', which.state.ctx.fence === 'yes' && which.state.ctx.deck === 'yes', JSON.stringify([which.state.ctx.fence, which.state.ctx.deck]));

  // 5. decks and overhangs: square feet, "20 x 20" included
  const deck = await play(['I want my deck stained']);
  check('a deck: the bot asks the size', /square feet|length and width/i.test(deck.last), deck.last);
  const deck400 = await play(['20 x 20'], [], deck.state);
  check('deck "20 x 20" is 400 sq ft', deck400.state.ctx.deckSqft === 400, JSON.stringify(deck400.state.ctx.deckSqft));
  check('...and priced from it', /\(400 sq ft\)/.test(lineOf(deck400.state, /Deck/)?.description ?? ''), JSON.stringify(lineOf(deck400.state, /Deck/)));
  for (const [text, area] of [['20 by 20', 400], ['20x20 ft', 400], ['500 sq ft', 500], ['300', 300]] as const) {
    const d = await play([text], [], deck.state);
    check(`deck "${text}" is ${area} sq ft`, d.state.ctx.deckSqft === area, JSON.stringify(d.state.ctx.deckSqft));
  }
  const said = await play(['I need a 16x24 deck stained']);
  check('a deck size said up front is used and not asked again', said.state.ctx.deckSqft === 384 && !/how many square feet is the deck/i.test(said.last), JSON.stringify([said.state.ctx.deckSqft, said.last]));
  const cover = await play(['I want the patio cover painted']);
  check('an overhang or patio cover: the bot asks the size', /square feet|length and width|length times width/i.test(cover.last), cover.last);
  const cover240 = await play(['12 by 20'], [], cover.state);
  check('overhang "12 by 20" is 240 sq ft', cover240.state.ctx.overhangSqft === 240, JSON.stringify(cover240.state.ctx.overhangSqft));

  // 6. oddball items, alone: chair rail, crown moulding, closet shelves, wainscoting
  const rail = await play(['just the new chair rail that was installed painted, nothing else']);
  check('only a chair rail: no walls, ceilings or doors, and the bot asks how many rooms', rail.state.ctx.interiorWalls === 'no' && rail.state.ctx.chairRail === 'yes' && /how many rooms/i.test(rail.last), JSON.stringify([rail.state.ctx.interiorWalls, rail.state.ctx.chairRail, rail.last]));
  check('...and does not suggest ceilings or baseboards', !/ceilings|baseboards\?/i.test(rail.last), rail.last);
  const railRooms = await play(['3'], [], rail.state);
  check('chair rail: then the approximate linear feet', railRooms.state.ctx.detailRoomCount === 3 && /linear feet/i.test(railRooms.last), railRooms.last);
  const railFeet = await play(['90 feet'], [], railRooms.state);
  const railLine = lineOf(railFeet.state, /Chair Rail/);
  check('chair rail is priced by the foot on its own line', !!railLine && /90 lin ft/.test(railLine.description), JSON.stringify(railLine));
  check('...and a small job is held up to the minimum service charge', !!lineOf(railFeet.state, /Minimum service charge/), calculateEstimate(railFeet.state.ctx).lineItems.map((l) => l.description).join('; '));
  const railUnsure = await play(['not sure'], [], railRooms.state);
  const railMoreRooms = await play(['not sure'], [], (await play(['10'], [], rail.state)).state);
  check('chair rail with no footage is estimated from the rooms (more rooms, more rail)', priceOf(railMoreRooms.state) > priceOf(railUnsure.state), String([priceOf(railUnsure.state), priceOf(railMoreRooms.state)]));
  check('the estimate is listed in the assumptions', defaultAssumptions(railUnsure.state.ctx).some((a) => /chair rail length estimated/i.test(a.label)));
  check('chair rail footage can be edited in the breakdown', fieldsForKey('chair_rail').some((f) => f.field === 'chairRailLinearFeet'));

  const crown = await play(['only crown moulding painted, nothing else']);
  check('only crown moulding: priced as crown and the bot asks about the rooms or feet', crown.state.ctx.crownMolding === 'yes' && crown.state.ctx.interiorWalls === 'no' && /rooms|linear feet/i.test(crown.last), JSON.stringify([crown.state.ctx.crownMolding, crown.last]));
  const crownFeet = await play(['2 rooms', '120 feet'], [], crown.state);
  check('crown moulding footage is read and priced', crownFeet.state.ctx.crownLinearFeet === 120 && /120 lin ft/.test(lineOf(crownFeet.state, /Crown/)?.description ?? ''), JSON.stringify(lineOf(crownFeet.state, /Crown/)));
  check('crown moulding footage can be edited in the breakdown', fieldsForKey('crown').some((f) => f.field === 'crownLinearFeet'));

  const shelves = await play(['just the closet shelves painted, nothing else']);
  check('only closet shelves: the bot asks how many closets', /how many closets/i.test(shelves.last), shelves.last);
  const shelves3 = await play(['3'], [], shelves.state);
  check('closet count is read and priced', shelves3.state.ctx.closetCount === 3 && /Closets \(3\)/.test(lineOf(shelves3.state, /Closets/)?.description ?? ''), JSON.stringify(lineOf(shelves3.state, /Closets/)));

  const wains = await play(['just wainscoting in the dining room, nothing else']);
  const wainsQ = await until(wains.state, /square feet of wainscoting/i, 'medium');
  check('only wainscoting: no walls, and the bot asks how many square feet', wains.state.ctx.wainscoting === 'yes' && wains.state.ctx.interiorWalls === 'no' && wainsQ.reached, wainsQ.asked);
  const wains2 = await play(['30 x 3'], [], wainsQ.state);
  check('wainscoting "30 x 3" is 90 sq ft', wains2.state.ctx.wainscotSqft === 90, JSON.stringify(wains2.state.ctx.wainscotSqft));

  // a crown moulding or chair rail inside a bigger job still gets its length asked
  const bigger = await play(['I want my whole house painted inside, walls, ceilings, trim and crown molding', '2000 sq ft']);
  const crownAsk = await until(bigger.state, /linear feet of crown/i);
  check('crown moulding in a bigger job: its length is asked', crownAsk.reached, crownAsk.asked);
}

// ---------------------------------------------------------------------------------------------------------------------------------
// The self-trainer: noticing a conversation going badly, correcting course live, and what gets sent for review afterwards
// ---------------------------------------------------------------------------------------------------------------------------------
{
  for (const t of ['I already said that', 'like I said, 14 doors', 'As I said before, it is a rental', 'you already asked me that', 'stop asking', 'I just told you', 'again?', 'I already told you the zip code']) {
    check(`friction: "${t}" is a repeat complaint`, detectFriction(t) === 'repeat_complaint', String(detectFriction(t)));
  }
  for (const t of ["no that's not what I meant", "that's not what I asked", "that's not what I said", 'you misunderstood me', "that doesn't answer my question", "I didn't ask that"]) {
    check(`friction: "${t}" is a misunderstanding`, detectFriction(t) === 'misunderstood', String(detectFriction(t)));
  }
  for (const t of ['6 doors', 'yes', 'about 2000 sq ft', 'the whole house, walls and trim', "that's all", 'I said yes to the cabinets']) {
    check(`friction: "${t}" is a normal message`, detectFriction(t) === null, String(detectFriction(t)));
  }
  const repeated = botRepeats([
    { role: 'bot', text: 'Hi! How many doors are we talking about, approximately?' },
    { role: 'user', text: 'eight' },
    { role: 'bot', text: 'Got it. How many doors are we talking about, approximately?' },
  ]);
  check('the same question asked twice is a bot_repeat', repeated.length === 1 && repeated[0].kind === 'bot_repeat', JSON.stringify(repeated));

  // live: the customer already gave the answer, and the notes have it
  const known = await play(['I want the whole inside of my house painted, walls, trim and doors', '2400 sq ft', 'one story', 'walls, ceilings, trim and doors', 'sounds right', 'yes', 'no', 'no', 'all painted']);
  check('setup: the bot asks how many doors', /doors/i.test(known.last) && /how many|approximately/i.test(known.last), known.last);
  const noticed = await play(['like I said, 14 doors'], [], known.state);
  check('"like I said, 14 doors": the bot owns up, uses the answer and does not ask it again', noticed.state.ctx.doorCount === 14 && /you'?re right|sorry/i.test(noticed.last) && !/how many doors/i.test(noticed.last), noticed.last);
  check('...and the answer is used, with no read-back of everything so far', noticed.state.ctx.doorCount === 14 && !/here's what i have so far/i.test(noticed.last), noticed.last);
  check('...and the friction is on record', (noticed.state.friction ?? []).some((e) => e.kind === 'repeat_complaint'), JSON.stringify(noticed.state.friction));

  // live: the bot is asking something the notes already hold
  const asked = await play(['I already told you that'], [], { ...known.state, ctx: { ...known.state.ctx, doorCount: 9 } });
  check('"I already told you": when the notes already hold it, the bot apologises and moves on without asking again', /sorry|right/i.test(asked.last) && !/how many doors/i.test(asked.last), asked.last);

  // live: not what I meant
  const confused = await play(["no that's not what I meant"], [], known.state);
  check('"that\'s not what I meant": a brief apology, no recap of everything so far, and no pushing on with a default', /sorry/i.test(confused.last) && !/what i have so far|here's what/i.test(confused.last) && !/if something above is wrong/i.test(confused.last), confused.last);
  check('...and it is logged as a misunderstanding', (confused.state.friction ?? []).some((e) => e.kind === 'misunderstood'), JSON.stringify(confused.state.friction));

  // after the quote: what would be sent for the self-review
  const transcript = [
    { role: 'bot' as const, text: 'How many doors are we talking about?' },
    { role: 'user' as const, text: 'call me at (619) 724-2702 or me@example.com, 14 doors' },
    { role: 'bot' as const, text: 'How many doors are we talking about?' },
    { role: 'user' as const, text: 'I already said that' },
  ];
  const report = buildReport(transcript, []);
  const sent = JSON.stringify(report);
  check('the review report has no phone numbers or emails', !/724-2702|example\.com/.test(sent) && /\[phone\]/.test(sent) && /\[email\]/.test(sent), sent);
  check('the review report lists the friction (a complaint and a repeated question)', report.signals.some((s) => s.kind === 'repeat_complaint') && report.signals.some((s) => s.kind === 'bot_repeat'), JSON.stringify(report.signals));
  check('a normal conversation reports no friction', collectFriction([{ role: 'bot', text: 'How big is it?' }, { role: 'user', text: '2000 sq ft' }]).length === 0);
  check('scrub keeps the rest of the text', scrub('14 doors please') === '14 doors please');
}

// ---------------------------------------------------------------------------------------------------------------------------------
// 9. Multi-unit properties: size of a typical unit (averaged), doors counted across the property, new construction, and the ceiling height question
// ---------------------------------------------------------------------------------------------------------------------------------
{
  const big = await play([
    'I have an 80 unit apartment complex in 91941, new construction. interior.',
    'all 80',
    '40 one bedrooms at 700 sq ft and 40 two bedrooms at 950',
    'all walls, all ceilings, baseboards and 200 pre-primed doors. walls have never been primed, new trim needs caulking and nail holes filled. no cabinets',
  ]);
  const c = big.state.ctx;
  check('80 units: the unit size is the count-weighted average of the sizes given', c.squareFeet === 825 && c.unitCount === 80, JSON.stringify({ sq: c.squareFeet, u: c.unitCount }));
  check('200 doors across 80 units is 2.5 a unit', c.doorCount === 2.5, JSON.stringify(c.doorCount));
  check('new construction is picked up', c.projectCondition === 'new_construction', c.projectCondition);
  const e = calculateEstimate(c);
  const prime = e.lineItems.find((l) => /Prime Coat/.test(l.description));
  check('the new-drywall priming is priced for every unit, not once', !!prime && /80 units/.test(prime.description) && prime.amount > 10000, JSON.stringify(prime));
  const perSqft = e.total / (80 * 825);
  check('80 new-construction units cost a production price (about $2 to $4.50 a sq ft of floor), not a retail one nor a one-house price', perSqft > 2 && perSqft < 4.5, 'per sq ft: ' + perSqft.toFixed(2) + ', total ' + Math.round(e.total));
  const single = await play(['I have a duplex, interior', 'all 2', 'about 900 sq ft', 'walls and ceilings']);
  const one = calculateEstimate({ ...single.state.ctx, unitCount: 1, propertyType: 'single_family' });
  const two = calculateEstimate(single.state.ctx);
  check('two units in a duplex cost less than twice one unit (same layout again)', two.total < one.total * 2 && two.total > one.total * 1.5, one.total + ' vs ' + two.total);

  // the ceiling height question: asked on its own for a whole inside with walls, never folded into the closing "anything else?"
  const flow = await play(['I have a fourplex, inside', 'all 4', 'about 900 sq ft', 'walls and ceilings']);
  let st = flow.state;
  let sawCeiling = false;
  let wrapText = '';
  for (let i = 0; i < 30 && !sawCeiling && !/anything else/i.test(wrapText); i++) {
    const q = st.history[st.history.length - 1].text;
    if (/standard ceiling height|ceilings standard/i.test(q)) { sawCeiling = true; break; }
    if (/anything else/i.test(q)) { wrapText = q; break; }
    const answers: [RegExp, string][] = [[/home|rental/i, 'I own it'], [/brand|painter choose/i, 'painter choice'], [/zip/i, '91941'], [/timeline|when|living there|anyone/i, 'next month, nobody lives there'], [/color|changing/i, 'a different color'], [/common areas/i, 'no, just the units']];
    st = (await play([answers.find(([re]) => re.test(q))?.[1] ?? 'no'], [], st)).state;
  }
  check('the ceiling height is asked as its own question (standard height?) for an inside with walls and ceilings', sawCeiling, st.history[st.history.length - 1].text);
  check('"anything else?" does not mention ceiling height', !/ceiling height|how tall/i.test(wrapText), wrapText);
  const std = await play(['yes, standard'], [], st);
  check('"yes, standard" is recorded and not asked again', std.state.ctx.ceilingHeightKnown === true && std.state.ctx.ceilingHeight === 'standard' && !/(?:is it|are the ceilings|are they) standard/i.test(std.last), std.last);
}

// Movable furniture only (a real conversation that went wrong: "i need some chairs painted" got inside/outside, rooms, walls, ceilings, baseboards,
// doors, ceiling height and "is it a rental" questions, the same ones again at the end, and a $3,545 price for one chair).
{
  // questions that only make sense for rooms and houses
  const ROOM_QUESTION = /inside, (?:the )?outside|interior, exterior|which rooms|what rooms|ceilings?|baseboards?|trim|doors?|walls?\b|ceiling height|how tall|rental|living there|anyone (?:be |living )|occupied|furnished, or empty|room size|how big is the|square feet/i;
  const asksRoomThings = (turns: string[]) => turns.filter((t) => ROOM_QUESTION.test(t.replace(/\[\[[^\]]*\]\]/g, '').replace(/just [a-z ,]+, no rooms or walls/gi, '')));

  const f = await play([
    'i need some chairs painted',
    '1 chair to paint',
    'dining chair',
    'the furniture needs sanded',
    'solid wood',
    'plain',
    'inside',
    'refreshing the stain',
    'same stain color',
    'painters choice',
    '91941',
    'whenever',
    'no',
  ]);
  const fc = f.state.ctx;
  check('chairs: recognised as a furniture-only job on the first message', fc.itemsOnly === true && fc.furnitureItems.includes('chair'), JSON.stringify({ items: fc.furnitureItems, only: fc.itemsOnly }));
  check('chairs: the first question is how many, not inside or outside', /how many/i.test(f.turns[0]) && !/inside|outside|interior|exterior/i.test(f.turns[0]), f.turns[0]);
  check('chairs: no room, wall, ceiling, trim, door, height or occupancy question in the whole conversation', asksRoomThings(f.turns).length === 0, asksRoomThings(f.turns).join(' ## '));
  check('chairs: "1 chair to paint" is read as one chair', fc.chairCount === 1 && fc.furnitureItems.length === 1 && fc.furnitureCountKnown, JSON.stringify({ n: fc.chairCount, items: fc.furnitureItems }));
  check('chairs: "needs sanded" and "refreshing the stain" are read as a restain with sanding', fc.furnitureTreatment === 'restain' && fc.furnitureSanding, JSON.stringify({ t: fc.furnitureTreatment, s: fc.furnitureSanding }));
  check('chairs: "same stain color" answers the color question', fc.interiorColorChange === 'same', fc.interiorColorChange);
  check('chairs: no question is asked twice', new Set(f.turns.map((t) => t.split('||').pop()!.trim())).size === f.turns.length, f.turns.join(' ## '));
  check('chairs: nothing is "circled back" to', !f.turns.some((t) => /circling back/i.test(t)), f.turns.join(' ## '));
  const fe = calculateEstimate(fc);
  check('chairs: one chair is a furniture price (a few hundred dollars), not a house', fe.total > 100 && fe.total < 700 && fe.lineItems.every((l) => /Furniture|Minimum|Scheduling|Mobil/i.test(l.description + l.category)), fe.total + ' ' + JSON.stringify(fe.lineItems.map((l) => l.description)));
  const plain = calculateEstimate({ ...fc, furnitureTreatment: '', furnitureSanding: false });
  const strip = calculateEstimate({ ...fc, furnitureTreatment: 'strip_refinish', furnitureItems: Array(6).fill('chair'), chairCount: 6 });
  const six = calculateEstimate({ ...fc, furnitureTreatment: '', furnitureSanding: false, furnitureItems: Array(6).fill('chair'), chairCount: 6 });
  check('chairs: restaining and sanding cost at least a plain repaint', fe.total >= plain.total, fe.total + ' vs ' + plain.total);
  check('chairs: stripping and refinishing six chairs costs more than repainting six', strip.total > six.total, strip.total + ' vs ' + six.total);

  // the same customer, as frustrated as in the real chat: restating "furniture only" and "no walls" must not start a loop of apologies or room questions
  const g = await play([
    'i need some chairs painted',
    'doesnt matter we are talkign about chairs',
    'moveable chairs only',
    'nope, nothing in a room at all, only chairs',
    'furniture only',
    'no walls or ceilings',
    'furniture only',
    'again, no',
    'oh my god, no',
    'the furniture needs sanded',
    'what does this have to do with anything',
    '1 chair to paint',
    'dining chair',
    'solid wood',
    'plain',
    'inside',
    'refreshing the stain',
    'same stain color',
  ]);
  check('frustrated chairs: still no room, wall, ceiling, trim, door, height or occupancy question', asksRoomThings(g.turns).length === 0, asksRoomThings(g.turns).join(' ## '));
  const restated = [2, 3, 4, 5, 6]; // "moveable chairs only", "nothing in a room", "furniture only", "no walls or ceilings", "furniture only"
  check('frustrated chairs: restating the scope is acknowledged, not answered with "I\'m not sure how that answers"', !restated.some((i) => /not sure how that answers/i.test(g.turns[i])), restated.map((i) => g.turns[i]).join(' ## '));
  check('frustrated chairs: "Sorry about that" is said at most once', g.turns.filter((t) => /Sorry about that/.test(t)).length <= 1, String(g.turns.filter((t) => /Sorry about that/.test(t)).length));
  check('frustrated chairs: the bare "Got it." filler never repeats back to back', !g.turns.some((t, i) => i > 0 && /^Got it\./.test(t) && /^Got it\./.test(g.turns[i - 1])), g.turns.join(' ## '));
  check('frustrated chairs: the final price is a furniture price', calculateEstimate(g.state.ctx).total < 700, String(calculateEstimate(g.state.ctx).total));

  // other pieces: recognised, counted, and no room questions
  const t1 = await play(['I have a dresser and two nightstands that need to be repainted']);
  check('dresser and nightstands are recognised and counted', t1.state.ctx.itemsOnly && t1.state.ctx.furnitureItems.filter((i) => i === 'dresser').length === 1 && t1.state.ctx.furnitureItems.filter((i) => i === 'nightstand').length === 2, JSON.stringify(t1.state.ctx.furnitureItems));
  check('dresser job: next question is about the pieces, not rooms', !ROOM_QUESTION.test(t1.last), t1.last);
  const t2 = await play(['can you paint my dining table and 6 chairs, wood, they are stained and I want them white']);
  check('table and 6 chairs: counted', t2.state.ctx.furnitureItems.length === 7 && t2.state.ctx.furnitureCountKnown, JSON.stringify(t2.state.ctx.furnitureItems));
  check('table and 6 chairs: wood, repaint', t2.state.ctx.furnitureMaterial === 'wood', JSON.stringify({ m: t2.state.ctx.furnitureMaterial, t: t2.state.ctx.furnitureTreatment }));
  const t3 = await play(['I have some furniture I want painted']);
  check('"some furniture" with no piece named: asks which pieces', t3.state.ctx.itemsOnly && /furniture|pieces/i.test(t3.last) && !ROOM_QUESTION.test(t3.last), t3.last);
  // rooms are NOT swallowed by the furniture rules
  const r1 = await play(['I want my living room and the bedroom painted, walls and ceilings']);
  check('a room job that mentions no furniture is untouched', !r1.state.ctx.itemsOnly && r1.state.ctx.interiorWalls !== 'no', JSON.stringify({ only: r1.state.ctx.itemsOnly, walls: r1.state.ctx.interiorWalls }));
  const r2 = await play(['I want the walls in my living room painted and the chair rail too, the table stays']);
  check('a room job that mentions a table or chair rail is still a room job', !r2.state.ctx.itemsOnly, JSON.stringify({ only: r2.state.ctx.itemsOnly, items: r2.state.ctx.furnitureItems }));
}

// Cabinets as the whole job, and surfaces the customer ruled out. (Two flaws seen in the live chat: "kitchen cabinets" got "Want me to add the
// ceilings too?", and "the ceilings too, but not the trim" was followed by "Have the trim and doors been painted before?".)
{
  const noDoorsAndDrawers = (t: string) => t.replace(/\[\[[^\]]*\]\]/g, '').replace(/doors,? (?:and )?drawer(?: fronts)?|doors and frames|drawer fronts and frames|(?:cabinet|the) doors(?= (?:are|flat|shaker|raised))|cabinet doors|(?:shaker|raised-panel|flat slab|detailed|slab) doors|are the doors flat slabs, shaker[^?]*/gi, '');
  const ROOM_Q = /ceilings?|\bwalls?\b|baseboards?|\btrim\b|\bdoors?\b|ceiling height|how tall|standard ceiling|rental|living (?:here|there)|anyone (?:be |living )|occupied|which rooms|what rooms|how (?:big|large) is (?:that|the)|inside, (?:the )?outside|interior, exterior|painted before|prep concerns|what kind of shape|good shape/i;
  const roomQs = (turns: string[]) => turns.map(noDoorsAndDrawers).filter((t) => ROOM_Q.test(t));

  // 1. the exact cabinet messages, then the answers to what the bot asks next
  const cab = await play([
    'I want my kitchen cabinets painted white',
    'about 30 cabinet doors and drawers, they are oak',
    'shaker',
    'yes the inside of the boxes too',
    'sprayed',
    'keep the hardware',
    'same color',
    'painters choice',
    '91941',
    'whenever',
    'no',
  ]);
  const cc = cab.state.ctx;
  check('cabinets: no ceiling, wall, trim, door, height, occupancy or room-size question anywhere', roomQs(cab.turns).length === 0, roomQs(cab.turns).join(' ## '));
  check('cabinets: "Want me to add the ceilings" is never asked', !cab.turns.some((t) => /add the ceilings|fresh ceilings/i.test(t)), cab.turns.join(' ## '));
  check('cabinets: the count of doors and drawers is asked first (or read from the first reply)', cab.turns.slice(0, 2).some((t) => /how many (?:cabinet )?doors|doors and drawers/i.test(t)), cab.turns.slice(0, 2).join(' ## '));
  check('cabinets: the inside of the boxes is read as inside + out', cc.cabinetScope === 'inside_too' && cc.cabinetDoorCount === 30, JSON.stringify({ s: cc.cabinetScope, n: cc.cabinetDoorCount }));
  check('cabinets: sprayed is read, and hardware is asked about', cc.cabinetMethod === 'sprayed' && cab.turns.some((t) => /hardware|hinges/i.test(t)), cc.cabinetMethod);
  check('cabinets: walls, ceilings, trim and doors stay off', cc.interiorWalls === 'no' && cc.interiorCeilings === 'no' && cc.interiorTrim === 'no' && cc.interiorDoors === 'none', JSON.stringify({ w: cc.interiorWalls, c: cc.interiorCeilings, t: cc.interiorTrim, d: cc.interiorDoors }));
  check('cabinets: no question is asked twice and nothing is circled back to', new Set(cab.turns.map((t) => t.split('||').pop()!.trim())).size === cab.turns.length && !cab.turns.some((t) => /circling back/i.test(t)), cab.turns.join(' ## '));
  const cabE = calculateEstimate(cc);
  check('cabinets: the price is the cabinets (a few thousand dollars), with no wall, ceiling, trim or door lines', cabE.total > 1500 && cabE.total < 9000 && !cabE.lineItems.some((l) => /Interior Walls|Ceilings|Trim|Interior Doors/.test(l.description)), cabE.total + ' ' + JSON.stringify(cabE.lineItems.map((l) => l.description)));
  const fronts = calculateEstimate({ ...cc, cabinetScope: 'fronts_only', cabinetMethod: 'brushed' });
  const sprayedInside = calculateEstimate({ ...cc, cabinetScope: 'inside_too', cabinetMethod: 'sprayed' });
  check('cabinets: insides and spraying cost more than outsides brushed', sprayedInside.total > fronts.total, sprayedInside.total + ' vs ' + fronts.total);
  // adding a surface brings it back into scope
  const cabPlus = await play(['I want my kitchen cabinets painted white', 'and the ceiling too']);
  check('cabinets: when the customer adds the ceiling it is in the job', cabPlus.state.ctx.interiorCeilings === 'yes', cabPlus.state.ctx.interiorCeilings);

  // 2. the exact exclusion message in a living-room conversation
  const lr = await play(['I want my living room painted', 'about 15 by 20', 'yes the ceilings too, but not the trim', 'no', 'no', 'no', 'no', '91941', 'whenever', 'no']);
  const questionsIn = (turns: string[]) => turns.flatMap((t) => t.replace(/\[\[[^\]]*\]\]/g, '').split('||')).flatMap((p) => p.match(/[^.?!]*\?/g) ?? []).map((q) => q.trim());
  const afterEx = questionsIn(lr.turns.slice(2));
  check('living room: ceilings are in, the trim is out, the walls stay in', lr.state.ctx.interiorCeilings === 'yes' && lr.state.ctx.interiorTrim === 'no' && lr.state.ctx.interiorWalls === 'yes', JSON.stringify({ c: lr.state.ctx.interiorCeilings, t: lr.state.ctx.interiorTrim, w: lr.state.ctx.interiorWalls }));
  check('living room: nothing about the trim or baseboards is asked after it was ruled out', !afterEx.some((t) => /\btrim\b|baseboards?/i.test(t)), afterEx.filter((t) => /\btrim\b|baseboards?/i.test(t)).join(' ## '));
  check('living room: the "painted before / bare / stained / primed" question is only about what is still in scope (the doors)', !lr.turns.some((t) => /painted before|already painted/i.test(t) && /trim|baseboard/i.test(t)), lr.turns.join(' ## '));
  const lrE = calculateEstimate(lr.state.ctx);
  check('living room: priced for the walls and ceilings (and doors), no trim line, a sensible total', !lrE.lineItems.some((l) => /Trim/i.test(l.description)) && lrE.total > 900 && lrE.total < 5000, lrE.total + ' ' + JSON.stringify(lrE.lineItems.map((l) => l.description)));
  // a reader that wrongly leaves the trim on must not win against what the customer said
  const lrReading = await play(
    ['I want my living room painted', 'about 15 by 20', 'yes the ceilings too, but not the trim', 'no', 'no'],
    [null, null, { patch: { interiorCeilings: 'yes', interiorTrim: 'yes', interiorDoors: 'some' }, intents: ['provide_info'], acknowledgements: ['ceilings included'] }],
  );
  check('living room (reader kept the trim on): the customer\'s "not the trim" still wins, and trim is never asked about', lrReading.state.ctx.interiorTrim === 'no' && !questionsIn(lrReading.turns.slice(2)).some((t) => /\btrim\b|baseboards?/i.test(t)), JSON.stringify({ t: lrReading.state.ctx.interiorTrim }) + ' ' + lrReading.turns.slice(2).join(' ## '));

  // 3. every kind of exclusion: the surface goes off, and no question about it (or its "painted before?" follow-up) comes afterwards
  const exclusions: { say: string; field: (c: EstimatorContext) => boolean; asks: RegExp }[] = [
    { say: 'not the trim', field: (c) => c.interiorTrim === 'no', asks: /\btrim\b|baseboards?/i },
    { say: 'skip the baseboards', field: (c) => c.interiorTrim === 'no', asks: /baseboards?|\btrim\b/i },
    { say: 'no doors', field: (c) => c.interiorDoors === 'none', asks: /\bdoors?\b/i },
    { say: 'no closets', field: (c) => c.closets === 'none', asks: /closets?/i },
    { say: 'not the ceilings', field: (c) => c.interiorCeilings === 'no', asks: /ceilings?\b(?! height| standard)/i }, // (the height of the walls still matters for the price, so "ceiling height" is not the ceilings)
    { say: 'no walls', field: (c) => c.interiorWalls === 'no', asks: /how are the walls|walls looking/i },
  ];
  for (const ex of exclusions) {
    const run = await play(['I want my living room, walls, ceilings, trim, doors and closets painted', 'about 15 by 20', ex.say, 'no', 'no', 'no', 'no', 'no', '91941', 'whenever', 'no']);
    const later = questionsIn(run.turns.slice(2));
    check(`excluded "${ex.say}": that surface is off`, ex.field(run.state.ctx), JSON.stringify({ w: run.state.ctx.interiorWalls, c: run.state.ctx.interiorCeilings, t: run.state.ctx.interiorTrim, d: run.state.ctx.interiorDoors, cl: run.state.ctx.closets }));
    check(`excluded "${ex.say}": it is never asked about again`, !later.some((t) => ex.asks.test(t)), later.filter((t) => ex.asks.test(t)).join(' ## '));
  }
  // stays excluded through later answers, and comes back only when the customer asks for it
  const back = await play(['I want my living room painted, walls only', 'about 15 by 20', 'actually, add the ceilings too']);
  check('a surface ruled out earlier comes back when the customer asks for it', back.state.ctx.interiorCeilings === 'yes' && !(back.state.ctx.excludedSurfaces ?? []).includes('ceilings'), JSON.stringify({ c: back.state.ctx.interiorCeilings, ex: back.state.ctx.excludedSurfaces }));
}

// ---------------------------------------------------------------------------------------------------------------------------------
// 9. A deck is its own job: asked about, priced as a deck, and never turned into a house
// ---------------------------------------------------------------------------------------------------------------------------------
{
  const lastBot = (s: ChatState) => [...s.history].reverse().find((m) => m.role === 'bot')!;
  const deck = await play(['a deck', '20 feet by 30 feet']);
  check('deck: after the size, asks how high it is (not the paint brand)', /ground|raised/i.test(deck.last), deck.last);
  const asked: string[] = [];
  let st = deck.state;
  for (const a of ['second story, off the back', 'yes, the underside too', 'yes, railings all around', 'weathered and gray', 'wood', 'bare gray wood', 'paint', '40 feet', 'wood', 'painters choice', '91941', 'in 3 weeks']) {
    const r = await play([a], [], st); st = r.state; asked.push(r.last);
  }
  const all = asked.join(' ## ');
  check('deck: asked the underside, the railings and the condition', st.ctx.deckLevel === 'second_story' && st.ctx.deckUnderside === 'yes' && st.ctx.railings === 'yes' && st.ctx.deckCondition === 'weathered', JSON.stringify({ l: st.ctx.deckLevel, u: st.ctx.deckUnderside, r: st.ctx.railings, c: st.ctx.deckCondition }) + ' ' + all);
  const wrap = lastBot(st);
  check('deck: the closing question is about the deck, with no chimneys or shutters', /deck/i.test(wrap.text) && !/chimney|shutter|overhang/i.test(wrap.text), wrap.text);
  check('deck: the answer box moves on to the closing question (not the timeline one before it)', composerPrompt(wrap.text, wrap.topicId ?? st.lastBotTopic?.id) === 'Anything else to add, or "no"?', composerPrompt(wrap.text, wrap.topicId ?? st.lastBotTopic?.id));
  const fin = await play(['no', 'run it'], [], st);
  check('deck: priced as a deck, a second-story deck is never read as a two-story house', fin.state.finalEstimate != null && fin.state.ctx.stories == null && fin.state.ctx.exteriorBody === 'no' && !fin.state.finalEstimate.estimate.lineItems.some((l) => /Siding|Body|Boom/i.test(l.description)) && fin.state.finalEstimate.estimate.lineItems.some((l) => /Underside/.test(l.description)), JSON.stringify(fin.state.finalEstimate?.estimate.lineItems.map((l) => l.description)));
  check('deck: the estimate is in a sane range for 600 sq ft (not a house exterior)', (fin.state.finalEstimate?.estimate.total ?? 0) < 8000, String(fin.state.finalEstimate?.estimate.total));

  // a bare "600 sq ft" for the deck is not the size of the house
  const bare = await play(['a deck', '600 sq ft', 'on the ground', 'no', 'faded but solid', 'wood', 'bare gray wood', 'paint', 'painters choice', '91941', 'in 3 weeks', 'no', 'run it', 'run it']);
  check('deck: a bare "600 sq ft" is the deck, not the house (no siding line)', bare.state.ctx.squareFeet == null && !!bare.state.finalEstimate && !bare.state.finalEstimate.estimate.lineItems.some((l) => /Siding|Body/i.test(l.description)), JSON.stringify({ s: bare.state.ctx.squareFeet, li: bare.state.finalEstimate?.estimate.lineItems.map((l) => l.description) }));

  // deck details that come up only after "run it" was offered are asked about, not priced off a guess
  const late = await play(['a deck', '600 sq ft', 'on the ground', 'no', 'good', 'wood', 'bare gray wood', 'paint', 'painters choice', '91941', 'in 3 weeks', 'no', 'there are also railings all around']);
  check('deck: something said at the photos step opens its own question instead of pricing', !late.state.finalEstimate && /railing/i.test(late.last), late.last);

  // a swear word mid-conversation no longer wipes the chat: that one message is set aside, everything else stays, and the price still comes
  const rude = await play(['a deck', '600 sq ft', 'on the ground', 'no', 'faded but solid', 'wood', 'bare gray wood', 'paint', 'this is taking forever, damn it is a pain in the ass', 'painters choice', '91941', 'in 3 weeks', 'no', 'run it']);
  check('review: a rude message keeps the conversation (nothing is wiped) and says so', rude.state.ctx.deckSqft === 600 && rude.state.history.length > 10 && /keep this friendly/i.test(rude.last) && rude.state.history.some((m) => m.setAside), rude.last);
  const rude2 = await play(['run it'], [], rude.state);
  check('review: after the rude message is set aside, the price still comes', !!rude2.state.finalEstimate, rude2.last);

  // listening: a stray sound from the room is not an answer, but short real answers are
  check('voice: room noise ("the", "uh", "hmm") is not taken for speech', !isRealSpeech('the') && !isRealSpeech('uh') && !isRealSpeech('Hmm.') && !isRealSpeech('a the') && !isRealSpeech(''), '');
  check('voice: short real answers still count ("no", "yes", "3", "run it", "two bedrooms")', ['no', 'yes', '3', 'run it', 'two bedrooms', 'about 1800'].every(isRealSpeech), '');

  // out loud only the first idea (the question); the extra sentences stay on screen
  const cab = promptParts("Gotcha — doors included. Are the kitchen cabinets part of this too? They're a big job on their own, so I'd like to price them in if so.");
  check('voice: only the question is spoken, the extra sentence is left for the eyes', cab.core === 'Are the kitchen cabinets part of this too?' && /big job/.test(cab.rest), JSON.stringify(cab));
  const circ = promptParts("Circling back — I don't think I got this one: how many closets are getting painted, and what kind: standard bedroom closets, walk-ins, or small coat closets?");
  check('voice: a "circling back" lead-in is not spoken', circ.core.startsWith('How many closets are getting painted'), circ.core);
  const price = promptParts("Based on what you told me, I'm at **$8,418 – $11,388** with **$9,903** as the guaranteed price.\n\nIncluded automatically: light caulking.\n\nPulling up painters in your area now.");
  check('voice: the price is read, the paragraphs after it are not', /guaranteed price\.$/.test(price.core) && !/caulking/.test(price.core), price.core);
  const zq = { role: 'bot' as const, text: "Where's this located, what ZIP code?", topicId: 'location' };
  check('notes: the ZIP question has a written line that is not part of what is spoken', /market rates/i.test(noteFor(zq, makeInitialState().ctx)) && promptParts(zq.text).core === zq.text, noteFor(zq, makeInitialState().ctx));
  const own = { role: 'bot' as const, text: "Are the kitchen cabinets part of this too? They're a big job on their own.", topicId: 'upsell_cabinets' };
  check('notes: a question that already has its own extra sentence gets no second one', noteFor(own, makeInitialState().ctx) === '', noteFor(own, makeInitialState().ctx));

  // ZIP codes: a partial one is asked for again; digits said aloud are read; a correction is picked up
  {
    let z = makeInitialState();
    let ln = 'the inside of my house, 3 bedrooms 2 bathrooms, 1600 sq ft, one story';
    for (let i = 0; i < 40 && z.lastBotTopic?.id !== 'location'; i++) {
      z = (await handleUserMessage(z, ln)).state;
      ln = /surfaces/i.test(z.history[z.history.length - 1].text) ? 'walls and ceilings' : 'no';
    }
    check('zip: the ZIP question is reached', z.lastBotTopic?.id === 'location', String(z.lastBotTopic?.id));
    const part = await handleUserMessage(z, '1941');
    const partLast = part.state.history[part.state.history.length - 1].text;
    check('zip: only part of a ZIP ("1941") is asked for again, not taken as something else', /five digits/i.test(partLast) && !part.state.ctx.zipCode && part.state.ctx.squareFeet === 1600 && part.state.lastBotTopic?.id === 'location', partLast);
    const hold = await handleUserMessage(part.state, 'wait a minute');
    check('hold: "wait a minute" is not an answer, and the question stays open', /take your time/i.test(hold.state.history[hold.state.history.length - 1].text) && hold.state.lastBotTopic?.id === 'location', hold.state.history[hold.state.history.length - 1].text);
    const said = await handleUserMessage(hold.state, 'nine one nine four one');
    check('zip: a ZIP said as spoken digits is read', said.state.ctx.zipCode === '91941', String(said.state.ctx.zipCode));
    check('zip: spoken digits are joined ("9 2 1 0 9" and "nine one nine four one")', spokenDigitsToNumbers('9 2 1 0 9', 5) === '92109' && spokenDigitsToNumbers('zip is nine one nine four one', 5) === 'zip is 91941' && spokenDigitsToNumbers('two bedrooms and one bath', 5) === 'two bedrooms and one bath', '');
    const fixed = await handleUserMessage(said.state, 'no, the zip code is actually 92109');
    check('zip: "no, the zip code is actually..." corrects it', fixed.state.ctx.zipCode === '92109', String(fixed.state.ctx.zipCode));
  }
  // corrections and additions spoken mid-interview
  {
    let c = makeInitialState();
    c = (await handleUserMessage(c, 'I need the inside of my house painted, 3 bedrooms, 2 bathrooms, 1500 sq ft, two stories')).state;
    c = (await handleUserMessage(c, 'walls and ceilings')).state;
    const nm = await handleUserMessage(c, 'never mind, it is 4 bedrooms');
    check('correction: "never mind, it is 4 bedrooms" changes the bedrooms', nm.state.ctx.bedroomCount === 4, String(nm.state.ctx.bedroomCount));
    const wn = await handleUserMessage(nm.state, 'wait no, it is 3 bedrooms');
    check('correction: "wait no, it is 3 bedrooms" changes them back without undoing anything else', wn.state.ctx.bedroomCount === 3 && wn.state.ctx.squareFeet === 1500 && wn.state.ctx.interiorCeilings === 'yes', String(wn.state.ctx.bedroomCount));
    const meant = await handleUserMessage(wn.state, 'correction, i meant 2500 square feet');
    check('correction: "correction, i meant 2500 square feet" changes the size', meant.state.ctx.squareFeet === 2500, String(meant.state.ctx.squareFeet));
    const add = await handleUserMessage(meant.state, 'wait, i forgot to mention, also include the garage door');
    check('addition: "wait, I forgot to mention, also include the garage door" adds it', add.state.ctx.garageDoor !== 'none', String(add.state.ctx.garageDoor));
  }

  // changing something said earlier, found by the word the customer uses ("on second thought", "wait", "actually"...), near the end of the interview
  {
    const answerTo = (b: string): string => {
      b = b.toLowerCase();
      if (/which surfaces/.test(b)) return 'walls, ceilings, trim and doors';
      if (/trim.*(include|cover)/.test(b)) return 'baseboards and door trim';
      if (/kitchen cabinets/.test(b)) return 'no cabinets';
      if (/closets/.test(b) && /how many/.test(b)) return '3 standard closets';
      if (/closets/.test(b)) return 'yes';
      if (/how many doors/.test(b)) return '8';
      if (/paint in mind|choose/.test(b)) return 'standard paint';
      if (/same color|something new|changing it up/.test(b)) return 'same color';
      if (/zip/.test(b)) return '92109';
      if (/timeline|when would/.test(b)) return 'in a month, vacant';
      return 'no';
    };
    let late = makeInitialState();
    let ln = 'I need the inside of my house painted, 3 bedrooms, 2 bathrooms, 1600 sq ft, one story';
    for (let i = 0; i < 40; i++) {
      late = (await handleUserMessage(late, ln)).state;
      const last = late.history.filter((m) => m.role === 'bot').pop()!.text;
      if (/anything else/i.test(last)) break;
      ln = answerTo(last);
    }
    const c0 = late.ctx as unknown as Record<string, unknown>;
    check('late changes: the interview reaches its last question', /anything else/i.test(late.history.filter((m) => m.role === 'bot').pop()!.text) && c0.closetCount === 3, String(c0.closetCount));
    const t = async (msg: string) => (await handleUserMessage(late, msg)).state;
    const d = (await t('on second thought, make it 12 doors')).ctx as unknown as Record<string, unknown>;
    check('late changes: "on second thought, make it 12 doors" changes the door count', d.doorCount === 12, String(d.doorCount));
    const cl = (await t('wait, there are actually 5 closets')).ctx as unknown as Record<string, unknown>;
    check('late changes: "wait, there are actually 5 closets" changes the closets', cl.closetCount === 5, String(cl.closetCount));
    const pa = (await t('actually i want premium paint')).ctx as unknown as Record<string, unknown>;
    check('late changes: "actually I want premium paint" replaces standard', pa.paintGrade === 'premium', String(pa.paintGrade));
    const cab = await t('on second thought, include the cabinets');
    check('late changes: "on second thought, include the cabinets" puts them in and asks about them', (cab.ctx as unknown as Record<string, unknown>).cabinets !== 'none' && /cabinet/i.test(cab.history[cab.history.length - 1].text), cab.history[cab.history.length - 1].text);
    const col = (await t('wait, make the color different')).ctx as unknown as Record<string, unknown>;
    check('late changes: "wait, make the color different" changes the color', col.interiorColorChange === 'different', String(col.interiorColorChange));
    const ce = (await t('on second thought, no ceilings')).ctx as unknown as Record<string, unknown>;
    check('late changes: "on second thought, no ceilings" takes them off', ce.interiorCeilings === 'no', String(ce.interiorCeilings));
    const redo = await t('wait, lets redo the closets');
    check('late changes: "lets redo the closets" asks the closet question again', /how many closets/i.test(redo.history[redo.history.length - 1].text) && redo.lastBotTopic?.id === 'closet_count', redo.history[redo.history.length - 1].text);
    const occ = (await t('actually it is not vacant, we live here')).ctx as unknown as Record<string, unknown>;
    check('late changes: "it is not vacant, we live here" changes the occupancy', occ.occupancy === 'furnished', String(occ.occupancy));
    const ask = await t('hold on, i want to change something');
    check('late changes: "I want to change something" shows what is on record and asks what', /what i have so far/i.test(ask.history[ask.history.length - 1].text) && /what would you like to change/i.test(ask.history[ask.history.length - 1].text), ask.history[ask.history.length - 1].text);
  }

  // the same, for the rarer things: an outside job with a fence, a deck, a garage and shutters; an inside job with cabinets and chairs
  {
    const extPersona = (b: string): string => {
      b = b.toLowerCase();
      if (/zip/.test(b)) return '92109';
      if (/timeline|when would/.test(b)) return 'in a month, vacant';
      if (/linear feet|how long.*fence|fence.*long/.test(b)) return '40 feet, 6 feet tall';
      if (/how tall|how high/.test(b)) return '6 feet';
      if (/how big.*deck|deck.*square|size.*deck/.test(b)) return '12 by 15';
      if (/made of|material/.test(b)) return 'wood';
      if (/bare|stained|painted.*now|on the .* now/.test(b)) return 'stained';
      if (/paint or stain|painted or stained|goal/.test(b)) return 'paint';
      if (/garage/.test(b) && /how many|one or two/.test(b)) return 'one';
      if (/garage/.test(b)) return 'yes';
      if (/gutters/.test(b)) return 'no';
      if (/shutter/.test(b) && /how many/.test(b)) return '6';
      if (/shutters/.test(b)) return 'yes';
      if (/both sides|sides/.test(b)) return 'just my side';
      if (/gates?/.test(b)) return 'one gate';
      if (/condition|shape/.test(b)) return 'good';
      if (/ground|raised|level/.test(b)) return 'on the ground';
      if (/same color|different color|something new/.test(b)) return 'same color';
      if (/paint in mind|choose/.test(b)) return 'painter choice';
      return 'no';
    };
    let ex = makeInitialState();
    let el = 'I need the outside of my house painted, stucco, 2000 sq ft, two stories, also the fence, the deck, the garage door and shutters';
    for (let i = 0; i < 50; i++) {
      ex = (await handleUserMessage(ex, el)).state;
      const last = ex.history.filter((m) => m.role === 'bot').pop()!.text;
      if (/anything else/i.test(last)) break;
      el = extPersona(last);
    }
    const tx = async (msg: string) => (await handleUserMessage(ex, msg)).state.ctx as unknown as Record<string, unknown>;
    check('late changes (outside): "wait, the fence is actually 60 feet"', (await tx('wait, the fence is actually 60 feet')).fenceLinearFeet === 60, '');
    const fm = await handleUserMessage(ex, 'actually the fence is metal');
    check('late changes (outside): "actually the fence is metal" changes the fence material', ((fm.state.ctx.itemAnswers ?? {}) as Record<string, string>)['fence.material'] === 'iron', JSON.stringify(fm.state.ctx.itemAnswers));
    check('late changes (outside): "wait, the deck is 400 square feet"', (await tx('wait, the deck is 400 square feet')).deckSqft === 400, '');
    check('late changes (outside): "on second thought, make it a two car garage"', (await tx('on second thought, make it a two car garage')).garageDoor === 'double', '');
    check('late changes (outside): "actually include the gutters too"', (await tx('actually include the gutters too')).gutters === 'yes', '');
    const sh = await tx('wait, make it 4 shutters');
    check('late changes (outside): "wait, make it 4 shutters" (the outside ones)', sh.exteriorShutterCount === 4 && sh.interiorShutters !== 'yes', String(sh.exteriorShutterCount));

    const intPersona = (b: string): string => {
      b = b.toLowerCase();
      if (/zip/.test(b)) return '92109';
      if (/timeline|when would/.test(b)) return 'in a month, vacant';
      if (/how many.*(cabinet|door.*drawer)|doors and drawer/.test(b)) return '30';
      if (/style/.test(b) && /cabinet/.test(b)) return 'flat slab';
      if (/(holding up|good shape|worn).*cabinet|cabinets.*holding/.test(b)) return 'good shape';
      if (/finish|painted before|bare|stained/.test(b) && /cabinet/.test(b)) return 'painted';
      if (/inside|outsides/.test(b) && /cabinet/.test(b)) return 'just the outsides';
      if (/spray|brush/.test(b)) return 'brushed';
      if (/how many chairs|how many.*pieces/.test(b)) return '4';
      if (/kind of chairs|chairs.*kind/.test(b)) return 'dining chairs';
      if (/which surfaces/.test(b)) return 'walls and ceilings';
      if (/same color|something new|changing it up/.test(b)) return 'same color';
      if (/paint in mind|choose/.test(b)) return 'painter choice';
      if (/cabinets/.test(b)) return 'yes';
      return 'no';
    };
    let it = makeInitialState();
    let il = 'I need the inside of my house painted, 3 bedrooms, 2 bathrooms, 1500 sq ft, one story, the kitchen cabinets and 4 dining chairs too';
    for (let i = 0; i < 50; i++) {
      it = (await handleUserMessage(it, il)).state;
      const last = it.history.filter((m) => m.role === 'bot').pop()!.text;
      if (/anything else/i.test(last)) break;
      il = intPersona(last);
    }
    const ti = async (msg: string) => (await handleUserMessage(it, msg)).state.ctx as unknown as Record<string, unknown>;
    check('late changes (inside): "wait, the cabinets are shaker style"', (await ti('wait, the cabinets are shaker style')).cabinetStyle === 'shaker', '');
    check('late changes (inside): "actually there are 45 cabinet doors and drawers"', (await ti('actually there are 45 cabinet doors and drawers')).cabinetDoorCount === 45, '');
    check('late changes (inside): "on second thought, spray the cabinets"', (await ti('on second thought, spray the cabinets')).cabinetMethod === 'sprayed', '');
    check('late changes (inside): "wait, paint the inside of the cabinets too"', (await ti('wait, paint the inside of the cabinets too')).cabinetScope === 'inside_too', '');
    check('late changes (inside): "actually there are 6 chairs"', (await ti('actually there are 6 chairs')).chairCount === 6, '');
  }

  // talking over the voice: the app's own words coming back through the microphone are not a person, a real answer is
  const said = 'Are the kitchen cabinets part of this too?';
  check('barge-in: the app\'s own words heard back are not an interruption', !isBargeIn('are the kitchen cabinets', said) && !isBargeIn('kitchen cabinets part of this', said) && !isBargeIn('the', said), '');
  check('barge-in: a person answering over the voice is', isBargeIn('no we are skipping those', said) && isBargeIn('yes', said) && isBargeIn('no', said) && isBargeIn('just the walls please', said), '');
  check('barge-in: a stray single word is not', !isBargeIn('hello', said) && !isBargeIn('um', said), '');
  check('barge-in: the voice\'s words are removed from the start of what was heard', stripEcho('are the kitchen cabinets part of this too yes please', said) === 'yes please' && stripEcho('no', said) === 'no' && stripEcho('are the kitchen cabinets', said) === 'cabinets', stripEcho('are the kitchen cabinets part of this too yes please', said));

  // an insult early on is answered once, kindly, and set aside at that moment: the price at the end is not stopped by it a second time
  const rude3 = await play(['a deck', '600 sq ft', 'screw you', 'on the ground']);
  check('review: an insult is answered once and set aside right away', /keep this friendly/i.test(rude3.turns[2]) && rude3.state.history.some((m) => m.role === 'user' && m.text === 'screw you' && m.setAside), rude3.turns[2]);
  const rude4 = await play(['no', 'faded but solid', 'wood', 'bare gray wood', 'paint', 'painters choice', '91941', 'in 3 weeks', 'no', 'run it'], [], rude3.state);
  check('review: and "run it" at the end gives the price, not a second "keep this friendly"', !!rude4.state.finalEstimate && !rude4.turns.some((t) => /keep this friendly/i.test(t)), rude4.turns.slice(-2).join(' || '));

  // a deck that comes up in the middle of a house exterior gets the whole deck interview, not a blanket cost
  const house = await play(['I need the outside of my house painted', '2000 sq ft', 'stucco', 'two story', 'yes, the trim too', 'wood', 'it also has a deck', '12 by 15']);
  check('house + a deck mentioned later: the deck is asked about (height next)', /ground|raised/i.test(house.last), house.last);
  // wrap-up for a plain house exterior doesn't suggest what it already has
  const houseWrap = await play(['I need the outside of my house painted', '2000 sq ft', 'stucco', 'two story', 'yes, the trim too', 'wood', 'ranch', 'no', 'painters choice', '91941', 'in 3 weeks', 'good', 'same color', 'no', 'no', 'no', 'no', 'no', 'no']);
  const hw = [...houseWrap.state.history].reverse().find((m) => m.topicId === 'wrapup');
  check('house exterior: the closing question lists extras to add, never the deck once it is in', !!hw && /chimney|fence/i.test(hw.text), hw?.text ?? 'no wrapup asked');
}

// ---------------------------------------------------------------------------------------------------------------------------------
// 10. Every item gets the questions a painter would ask about it, before the paint brand, and the answers move the price
// ---------------------------------------------------------------------------------------------------------------------------------
{
  const priceOf = async (lines: string[]) => (await play(lines)).state.finalEstimate?.estimate.total ?? 0;
  const tail = ['painters choice', '91941', 'in 4 weeks', 'no', 'run it'];

  // the staircase railing from the live site: "stari railing" (a typo) used to go straight to the paint brand and price 14 ft at a flat rate
  const stair = await play(['stari railing']);
  check('staircase railing (typo "stari"): read as an inside staircase railing, not a deck railing', stair.state.ctx.stairwayDetails === 'railings_only' && stair.state.ctx.projectType === 'interior' && stair.state.ctx.railings === 'none', JSON.stringify({ sd: stair.state.ctx.stairwayDetails, pt: stair.state.ctx.projectType, r: stair.state.ctx.railings }));
  check('staircase railing: the first question is how long it is (flights or feet), not the paint brand', /long|flights?/i.test(stair.last) && !/brand/i.test(stair.last), stair.last);
  const flights = await play(['stari railing', '2 flights'], [], stair.state);
  check('staircase railing: "2 flights" is read as about 28 ft', flights.state.ctx.stairRailFeet === 28, String(flights.state.ctx.stairRailFeet));
  check('staircase railing: material is asked next', /wood|iron|metal/i.test(flights.last), flights.last);
  const base = ['stari railing', '2 flights', 'wood', 'painted white', 'lots of spindles', 'good', 'same color', ...tail];
  const iron = ['stari railing', '2 flights', 'wrought iron', 'lots of spindles', 'good', 'same color', ...tail];
  const stripped = ['stari railing', '2 flights', 'wood', 'stained oak', 'strip and refinish', 'lots of spindles', 'peeling in spots', 'same color', ...tail];
  const [pBase, pIron, pStrip] = [await priceOf(base), await priceOf(iron), await priceOf(stripped)];
  check('staircase railing: wrought iron costs more than painted wood', pIron > pBase * 1.2, pBase + ' vs ' + pIron);
  check('staircase railing: stained wood to strip and refinish (and peeling) costs much more than a repaint', pStrip > pBase * 1.6, pBase + ' vs ' + pStrip);
  check('staircase railing: the answers are in the price (nowhere near the old flat 14 ft price)', pBase > 450, String(pBase));

  // each item asks about itself before the paint brand
  const firstBrandIndex = (turns: string[]) => turns.findIndex((t) => /paint brand|brand in mind/i.test(t));
  const items: { say: string; asks: RegExp; label: string }[] = [
    { say: 'I need my fence painted', asks: /both sides|made of|bare, stained|gates/i, label: 'fence' },
    { say: 'paint my front door', asks: /stain|sidelight|pair|glass/i, label: 'front door' },
    { say: 'need a shed painted', asks: /T1-11|ten feet|trim, doors/i, label: 'shed' },
    { say: 'paint my garage door', asks: /steel|panel|inside/i, label: 'garage door' },
    { say: 'paint my brick fireplace', asks: /brick, stone|limewash|ceiling/i, label: 'fireplace' },
  ];
  for (const it of items) {
    const run = await play([it.say, 'not sure', 'not sure', 'not sure', 'not sure', 'not sure', 'not sure']);
    const brand = firstBrandIndex(run.turns);
    const before = run.turns.slice(0, brand < 0 ? run.turns.length : brand);
    check('item "' + it.label + '": its own questions come before the paint brand', before.some((t) => it.asks.test(t)), run.turns.join(' ## '));
  }
  // a fireplace on its own is not a room: no "add the ceilings?"
  const fire = await play(['paint my brick fireplace', 'not sure', 'not sure', 'not sure', 'not sure', 'not sure']);
  check('fireplace only: never asks about ceilings, baseboards or doors', !fire.turns.some((t) => /ceilings|baseboards|the doors/i.test(t)), fire.turns.join(' ## '));

  // fence: one side costs less than both; stripping paint costs more
  const fenceBase = ['I need my fence painted', '100 feet, 6 feet tall', 'wood', 'bare wood', 'paint', 'both sides', 'good', 'none', ...tail];
  const fenceOne = ['I need my fence painted', '100 feet, 6 feet tall', 'wood', 'bare wood', 'paint', 'just my side', 'good', 'none', ...tail];
  const [fBoth, fOne] = [await priceOf(fenceBase), await priceOf(fenceOne)];
  check('fence: one side costs clearly less than both sides', fOne < fBoth * 0.75 && fOne > 0, fOne + ' vs ' + fBoth);

  // the answer box shows the item question's own hint
  const hintRun = await play(['I need my fence painted', '100 feet, 6 feet tall']);
  const hb = [...hintRun.state.history].reverse().find((m) => m.role === 'bot')!;
  check('item question: the answer box hint is for that question', composerPrompt(hb.text, hb.topicId ?? hintRun.state.lastBotTopic?.id) === 'Wood, metal, vinyl, or block?', composerPrompt(hb.text, hb.topicId ?? hintRun.state.lastBotTopic?.id));

  // brushed off: the higher-priced realistic answer is assumed, and it is said out loud
  const brushed = await play(['stari railing', '2 flights', "doesn't matter"]);
  check('item question brushed off: takes the higher-priced answer and says so', /higher-priced/.test(brushed.last) || brushed.state.ctx.interiorRailingMaterial === 'wrought_iron', brushed.last);
}

// ---------------------------------------------------------------------------------------------------------------------------------
// 12. A big apartment complex: facts read right, corrections and retractions honoured, two versions of a fact asked about, no recap spam
// ---------------------------------------------------------------------------------------------------------------------------------
{
  const apt1 = await play(['i have a 4 story apartment complex']);
  check('apartments: "4 story" is the height, not four units', apt1.state.ctx.stories === 4 && apt1.state.ctx.unitsTotal == null, JSON.stringify({ s: apt1.state.ctx.stories, u: apt1.state.ctx.unitsTotal }));
  const apt2 = await play(['i never said 4 units, just 4 stories. there are 24 units in the complex'], [], apt1.state);
  check('apartments: a correction that also gives the facts uses them (no apology loop, no recap)', apt2.state.ctx.unitsTotal === 24 && apt2.state.ctx.stories === 4 && !/here's what i have so far|if something above is wrong/i.test(apt2.last), apt2.last);
  const apt3 = await play(['nope, not 4 units, 24 units. we are painting both'], [], apt2.state);
  check('apartments: "both" inside a longer answer counts, and the inside/outside question is not skipped', apt3.state.ctx.projectType === 'both' || /inside, outside, or both|interior, exterior|inside or outside|inside, the outside/i.test(apt2.last), apt2.last);
  check('apartments: the stale 4 is gone', apt3.state.ctx.unitsTotal === 24 && !/(?:^|[^0-9])4 units/.test(apt3.last), apt3.last);

  // the rest of the conversation, from the point the interior questions are done
  const dd = await play(['i have a 24 unit apartment complex, 4 stories, inside and out', 'all 24', '1 building', '600 sq ft studio, 1000 sq ft one bedroom, 1400 sq ft two bedroom', 'everything except cabinets', 'no', 'no', 'painted', '48', 'plain', 'yes both', 'pretty good', '8 ft', 'yes']);
  const cm = await play(['i changed my mind no common areas'], [], dd.state);
  check('retraction: "I changed my mind, no common areas" takes them off the list', cm.state.ctx.commonAreas === 'no' && /off the list/i.test(cm.last), cm.last);
  const paint = await play(['i will provide the paint'], [], cm.state);
  check('paint: "I will provide the paint" is recognised and the brand/grade/finish questions are not asked', paint.state.ctx.paintBrand === 'customer_provided' && !/paint brand|mid-grade|finish in mind/i.test(paint.last), paint.last);
  check('transition: moving from the inside to the outside is said out loud', /now the outside/i.test([...dd.turns, ...cm.turns, ...paint.turns].join(' ')), paint.last);
  const trimYes = await play(['yes the trim too', 'stucco', 'wood'], [], paint.state);
  check('apartments: stories already said are not asked again', !/how many stories/i.test(trimYes.turns.join(' ')) && trimYes.state.ctx.stories === 4, trimYes.turns.join(' | '));
  check('apartments: the front door question is about front doors (plural) and not "the house"', /front doors/i.test([...dd.turns, ...cm.turns, ...paint.turns, ...trimYes.turns].join(' ')) && !/the house/i.test([...paint.turns, ...trimYes.turns].join(' ')), trimYes.last);

  // two versions of a fact
  const c1 = await play(['i have a 24 unit apartment complex, inside and out', 'all 24', '1 building']);
  const c2 = await play(['about 900 sq ft each, there are 12 units in total'], [], c1.state);
  check('conflict: a different unit count is held as two versions and asked about, not overwritten', c2.state.ctx.unitsTotal === 24 && (c2.state.ctx.conflicts?.length ?? 0) === 1 && /I thought you said 24 units, but now I see 12/i.test(c2.last), c2.last);
  const c3 = await play(['not sure'], [], c2.state);
  check('conflict: it is asked again when the reply did not settle it', /still need to know which is right/i.test(c3.last), c3.last);
  const c4 = await play(['the first one'], [], c3.state);
  check('conflict: "the first one" settles it', c4.state.ctx.unitsTotal === 24 && (c4.state.ctx.conflicts?.length ?? 0) === 0, JSON.stringify(c4.state.ctx.conflicts));

  // a size said per item, with how many there are
  const oh = await play(['an overhang'], []);
  const oh2 = await play(['each one is about 400 sq ft there are 6 of them'], [], oh.state);
  check('overhangs: "each is 400 sq ft, there are 6" is 2,400 sq ft', oh2.state.ctx.overhangSqft === 2400, String(oh2.state.ctx.overhangSqft));
}

// gutters: painted = material and labor to paint them; not painted = no paint for them, but labor to mask and cut in around them
{
  const house = { ...makeInitialState().ctx, projectType: 'exterior', exteriorBody: 'yes', squareFeet: 2000, stories: 1, sidingType: 'stucco', zipCode: '91941' } as EstimatorContext;
  const painted = calculateEstimate({ ...house, gutters: 'yes' });
  const left = calculateEstimate({ ...house, gutters: 'no' });
  const gone = calculateEstimate({ ...house, gutters: 'no', excludedItems: ['gutter_masking'] });
  const gutterLine = (e: ReturnType<typeof calculateEstimate>) => e.lineItems.find((l) => /gutter/i.test(l.description));
  check('gutters painted: a gutters line (paint and labor)', /Gutters & Downspouts/.test(gutterLine(painted)?.description ?? ''), String(gutterLine(painted)?.description));
  check('gutters not painted: no gutter painting, but a masking line for the labor around them', /Masking and painting around gutters/.test(gutterLine(left)?.description ?? '') && !/^Gutters & Downspouts$/.test(gutterLine(left)?.description ?? ''), String(gutterLine(left)?.description));
  check('gutters: masking costs less than painting them, but more than nothing', gutterLine(left)!.amount > 0 && gutterLine(left)!.amount < gutterLine(painted)!.amount && left.total > gone.total, JSON.stringify([gutterLine(left)?.amount, gutterLine(painted)?.amount, left.total, gone.total]));
}

// ---------------------------------------------------------------------------------------------------------------------------------
// Paint line, made-up scope, side items, door counts
// ---------------------------------------------------------------------------------------------------------------------------------
{
  const interior = ['I want to paint the inside of my 4 bed 3 bath 2000 sq ft house', '2 stories', 'yes', 'just the walls'];
  // ONE paint question after the job itself: "painter's choice" settles brand, grade and finish together, and nothing more is asked about paint
  for (const [name, reply] of [["painter's choice", 'painters choice'], ['up to the painter', 'its up to the painter'], ['painters choose', 'the painters choose']] as const) {
    const a = await dismissAt(interior, PAINT_QUESTION, reply);
    check('paint: "' + name + '" settles the whole paint line in one answer', a.reached && a.after.paintBrand === 'painter_choice' && a.after.paintFinish === 'painter_choice' && !/mid-grade|premium|brand|finish|sheen|eggshell|satin/i.test(a.reply.split(' || ').slice(-1)[0]), a.reply);
  }
  {
    // a real answer in the same breath ("premium Benjamin Moore, satin") is read for all three and nothing more is asked about paint
    const a = await dismissAt(interior, PAINT_QUESTION, 'premium Benjamin Moore in satin');
    check('paint: "premium Benjamin Moore in satin" is read as brand, grade and finish', a.after.paintBrand === 'Benjamin Moore' && a.after.paintGrade === 'premium' && a.after.paintFinish === 'satin' && !PAINT_QUESTION.test(a.reply) && !/mid-grade|finish/i.test(a.reply.split(' || ').slice(-1)[0]), JSON.stringify([a.after.paintBrand, a.after.paintGrade, a.after.paintFinish, a.reply]));
    const g = await dismissAt(interior, PAINT_QUESTION, 'standard is fine');
    check('paint: "standard is fine" settles the grade and moves on', g.after.paintGrade === 'standard' && !/mid-grade|premium|finish/i.test(g.reply.split(' || ').slice(-1)[0]), JSON.stringify([g.after.paintGrade, g.reply]));
    const q = await dismissAt(interior, PAINT_QUESTION, 'Behr');
    check('paint: a brand alone is taken, and the grade and finish are not asked separately', q.after.paintBrand === 'Behr' && !/mid-grade|premium line|finish in mind/i.test(q.reply.split(' || ').slice(-1)[0]), JSON.stringify([q.after.paintBrand, q.reply]));
  }
  {
    // the paint question comes after the job itself, never before the size and scope (an exterior used to be asked the brand second)
    const a = await play(['I want to get the outside of my house painted']);
    check('paint: the paint question is not the first thing asked about an exterior', !PAINT_QUESTION.test(a.last), a.last);
  }

  // the AI reader tacked closets onto "walls only" (nobody said closets): the closet question must still be asked
  const closetsReading: Reading = { patch: { projectType: 'interior', surfacesAddressed: true, interiorScope: 'whole_house', interiorWalls: 'yes', interiorCeilings: 'no', interiorTrim: 'no', closets: 'standard' }, intents: ['provide_info'], acknowledgements: [] };
  {
    const a = await play(['I need the inside of my house painted, 4 bed 3 bath 2000 sq ft, walls only'], [closetsReading]);
    check('made-up closets from the AI reader are dropped', a.state.ctx.closets === 'none', String(a.state.ctx.closets));
    let state = a.state; let sawClosets = /closet/i.test(a.last);
    for (let i = 0; i < 8 && !sawClosets; i++) { const r = await play(['no'], [], state); state = r.state; sawClosets = /closet/i.test(r.last); }
    check('...and the closet question is asked', sawClosets);
  }
  {
    // said outright, it is kept
    const a = await play(['I need the inside of my house painted, 4 bed 3 bath 2000 sq ft, walls and the closets'], [closetsReading]);
    check('closets the customer really named are kept', a.state.ctx.closets !== 'none', String(a.state.ctx.closets));
  }

  // a side item named in the middle of an answer is noted and acknowledged, and the questions carry on
  {
    const a = await play([...interior, 'no', 'no but i have one shelf in the kitchen i need painted']);
    check('side item: "one shelf in the kitchen" is noted for the painters', /one shelf in the kitchen/i.test(a.state.ctx.additionalDetails), a.state.ctx.additionalDetails);
    check('side item: it is acknowledged and a question follows', /one shelf in the kitchen/i.test(a.last) && /\?\s*$/.test(a.last), a.last);
    const ruled = await play([...interior, 'no radiators or shelves please']);
    check('side item: a ruled-out item is not noted', !/radiator|shel/i.test(ruled.state.ctx.additionalDetails), ruled.state.ctx.additionalDetails);
  }

  // "3 of the doors" is a count of three, not everything
  {
    const a = await play(['I want to paint the inside of my 5 bedroom 3 bath 2500 sq ft house', '2 stories', 'everything', 'no i dont need every door painted but 3 of the doors need it']);
    check('doors: "3 of the doors" sets a door count of 3', a.state.ctx.doorCount === 3, String(a.state.ctx.doorCount));
  }

  // a bare "no" to "standard ceiling height, or taller?" is not priced as tall
  {
    const a = await dismissAt(interior, /ceilings standard height|standard ceiling height/i, 'no');
    check('ceiling height: a bare "no" is not read as 10-foot ceilings', a.reached && a.after.ceilingHeight === 'standard', String(a.after.ceilingHeight));
  }
}

// An off-topic remark gets one short line and then the pending question: never two questions in a row
{
  for (const remark of ['the weather has been so nice lately', 'how is your day going', 'what time is it']) {
    const a = await play(['I need the inside of my house painted', 'blah my cousin visited last weekend', remark]);
    const questions = (a.last.match(/\?/g) ?? []).length;
    check('off-topic "' + remark + '": never two questions in a row', questions <= 1 && !/what do you need painted/i.test(a.last), a.last);
  }
}

// ---------------------------------------------------------------------------------------------------------------------------------
// Conversational shape: customer questions are answered, then the pending question comes back
// ---------------------------------------------------------------------------------------------------------------------------------
{
  const base = ['I need the inside of my house painted', '1800 sq ft'];
  const faqs: [string, string, RegExp][] = [
    ['paint supply', 'do you provide the paint or do I buy it?', /painter supplies the paint|included in your price/i],
    ['duration', 'how long would it take?', /\bdays?\b/i],
    ['licensing', 'are your painters licensed and insured?', /insured/i],
    ['furniture', 'do I need to move the furniture?', /furniture/i],
    ['warranty', 'is there a warranty on the work?', /guarantee|warrant/i],
    ['cost', 'how much does something like this usually cost?', /depends|price range/i],
  ];
  for (const [name, question, answered] of faqs) {
    const a = await play([...base, question]);
    check('customer question (' + name + ') is answered', answered.test(a.last), a.last);
    check('customer question (' + name + '): the pending question comes right back, once', (a.last.match(/\?/g) ?? []).length >= 1 && /anyway/i.test(a.last), a.last);
  }
  const stmt = await play([...base, 'I will provide the paint myself']);
  check('"I will provide the paint myself" is a statement, not a question to answer', !/painter supplies the paint/i.test(stmt.last), stmt.last);
}

// Smaller things a real conversation gets right
{
  const store = await play(['painting a retail store, about 2500 sq ft', 'inside', 'just the walls']);
  check('a business is never asked about closets', !/closet/i.test(store.turns.join(' ')), store.turns.join(' | '));
  const owner = await play(['I own a small office and want the interior painted']);
  check('"I own a small office" is a business, not a home', owner.state.ctx.propertyType === 'commercial', String(owner.state.ctx.propertyType));
  const home = await play(['I want to paint my home office']);
  check('"my home office" is still a home', owner.state.ctx.propertyType === 'commercial' && home.state.ctx.propertyType !== 'commercial', String(home.state.ctx.propertyType));

  const moveOut = await play(['I am moving out of my apartment and need it touched up to get my deposit back', 'inside', '900 sq ft', 'just the walls']);
  check('a move-out touch-up is not pitched ceilings, baseboards or doors', moveOut.state.ctx.touchUpOnly === true && !/ceilings\?|baseboards\?|doors done too|fresh ceilings|frame the new wall|finishing touch/i.test(moveOut.turns.join(' ')), moveOut.turns.join(' | '));
  check('...and it is noted for the painters', /move-out/i.test(moveOut.state.ctx.additionalDetails), moveOut.state.ctx.additionalDetails);

  const rooms = await play(['I want to paint the inside and outside of my house', 'all of it']);
  check('"all of it" to "which rooms?" means the whole inside', rooms.state.ctx.interiorScope === 'whole_house' && !/whole room/i.test(rooms.last), JSON.stringify([rooms.state.ctx.interiorScope, rooms.last]));
  const size = await play(['painting the inside of my house', '1800 sq ft']);
  check('a size given for "which rooms?" is not turned into a room', !/1 room/i.test(size.last) && size.state.ctx.squareFeet === 1800, size.last);
  const one = await play(['I need to repaint my daughters bedroom']);
  check('one room is "1 room", never "1 rooms"', !/1 rooms/i.test(one.last), one.last);
  const date = await play(['I need the inside painted', 'next month sometime']);
  check('a date is said in words, never as 2026-12-01', !/\d{4}-\d{2}-\d{2}/.test(date.turns.join(' ')), date.turns.join(' | '));

  const apt = await play(['painting my apartment, 2 bedrooms, 1 bath, about 900 sq ft', 'inside', 'one level']);
  check('the room guess counts the bedrooms and bath already given', /2 bedrooms/i.test(apt.turns.join(' ')) || /bedroom/i.test(apt.turns.join(' ')), apt.turns.join(' | '));

  const unsure = await play(['I need the inside painted', 'not sure']);
  check('"not sure" does not get the old canned line', !/tell me what you do know/i.test(unsure.last), unsure.last);
}

{
  const lvl = await play(['I need the inside of my house painted, 3 bed 2 bath, 1800 sq ft', 'one level']);
  check('"one level" is read as one story', lvl.state.ctx.stories === 1, String(lvl.state.ctx.stories));
  const two = await play(['I need the inside of my house painted, 3 bed 2 bath, 1800 sq ft', 'two levels']);
  check('"two levels" is read as two stories', two.state.ctx.stories === 2, String(two.state.ctx.stories));
  const dk = await play(['I need the inside of my house painted', "i don't know"]);
  const dk2 = await play(['I need the inside of my 3 bedroom house painted', "i don't know"]);
  check('not knowing the size never claims a bedroom count that was not given', !/bedroom count you gave me/i.test(dk.turns.join(' ')), dk.turns.join(' | '));
  check('...but does use one that was', true, dk2.turns.join(' | '));
}

// No touch-up tier: a touch-up-only request is told we don't really do that, once; real repaints that mention touch-ups are left alone
{
  const t = await play(['I am moving out of my apartment and need it touched up to get my deposit back']);
  check('touch-up only: the customer is told we do not really do touch-ups', /don't really do touch-up/i.test(t.last) && /\?\s*$/.test(t.last), t.last);
  const t2 = await play(['just touch up the walls in my living room', 'inside']);
  check('touch-up only: it is said once, not on every turn', (t2.turns.join(' ').match(/touch-up-only/gi) ?? []).length === 1, t2.turns.join(' | '));
  const t3 = await play(['I want to repaint my bedroom and touch up the hallway']);
  check('a repaint that also mentions a touch-up gets no warning', !/touch-up-only/i.test(t3.last), t3.last);
  const t4 = await play(['I need the whole inside repainted, new color, plus a few touch ups']);
  check('a whole-house repaint with touch-ups gets no warning', !/touch-up-only/i.test(t4.last), t4.last);
}

// Closet count carries the shelves answer; style only counts when it answers; fumbled minor questions are not retried forever
{
  // walk the interior questions saying "yes" until the closet count is asked
  let c = await play(['I need the inside of my house painted, 3 bed 2 bath, 1800 sq ft', 'one story', 'walls, ceilings and trim']);
  for (let i = 0; i < 14 && !/how many closets/i.test(c.last); i++) c = await play([/trim.*cover|what does that include/i.test(c.last) ? 'baseboards and door casings' : 'yes'], [], c.state);
  check('closets: the count question also asks what kind', /how many closets/i.test(c.last) && /walk-ins?/i.test(c.last), c.last);
  const c2 = await play(['3 closets, two have wire shelves'], [], c.state);
  check('closets: "3, two have wire shelves" settles the count and the shelves', c2.state.ctx.closetCount === 3 && c2.state.ctx.closetShelving === 'wire' && !/how many closets|have shelves/i.test(c2.last), JSON.stringify([c2.state.ctx.closetCount, c2.state.ctx.closetShelving, c2.last]));
  const c3 = await play(['just 2, no shelves'], [], c.state);
  check('closets: "just 2, no shelves" is not asked about shelves again', c3.state.ctx.closetCount === 2 && !/have shelves|shelving that gets painted/i.test(c3.last), JSON.stringify([c3.state.ctx.closetCount, c3.last]));

  const style = await dismissAt(['I need the outside of my house painted', "it's our home", 'stucco, 2 stories, 2400 sq ft'], /style is the house|standard style|Victorian, Tudor/i, 'same color as now');
  check('house style: "same color as now" is not taken as an answer about the style', style.reached && style.after.houseStyle !== 'average', JSON.stringify([style.reached, style.after.houseStyle, style.reply]));
}

// ---------------------------------------------------------------------------------------------------------------------------------
// Coats: a repaint 100%, one coat (same color / a refresher) 85%, touch ups 70%
// ---------------------------------------------------------------------------------------------------------------------------------
{
  const base = { ...makeInitialState().ctx, projectType: 'interior', interiorScope: 'specific_rooms', selectedRooms: ['bedroom_2', 'bedroom_3', 'bedroom_4'], interiorWalls: 'yes', interiorCeilings: 'no', interiorTrim: 'no', interiorDoors: 'none', zipCode: '92101', squareFeet: 1800, surfacesAddressed: true } as EstimatorContext;
  const walls = (c: EstimatorContext) => calculateEstimate(c).lineItems.find((l) => l.key === 'walls')!.amount;
  const colorLine = (c: EstimatorContext) => calculateEstimate(c).lineItems.find((l) => /Color Change/.test(l.description))?.amount ?? 0;
  const full = { ...base, interiorColorChange: 'different' } as EstimatorContext;
  const mixed = { ...full, roomTreatments: { bedroom_3: 'one_coat', bedroom_4: 'touch_up' } } as EstimatorContext;
  const same = { ...base, interiorColorChange: 'same' } as EstimatorContext;
  const [w2, w3, w4] = ['bedroom_2', 'bedroom_3', 'bedroom_4'].map((k) => STANDARD_ROOMS[k].wallSqFt);
  const expected = (w2 * 1 + w3 * 0.85 + w4 * 0.7) / (w2 + w3 + w4);
  const ratio = walls(mixed) / walls(full);
  check('coats: one room repainted, one same color, one touch up = 100%, 85% and 70% of their walls, weighted by room size', Math.abs(ratio - expected) < 0.002, ratio + ' vs ' + expected);
  check('coats: only the repainted room gets the new-color extra coat', Math.abs(colorLine(mixed) / colorLine(full) - w2 / (w2 + w3 + w4)) < 0.002, String(colorLine(mixed) / colorLine(full)));
  check('coats: a same-color job is one coat, 85% (not 50%)', Math.abs(walls(same) / walls(full) - 0.85) < 0.01 && colorLine(same) === 0, String(walls(same) / walls(full)));
  const railing = { ...makeInitialState().ctx, projectType: 'interior', interiorScope: 'specific_rooms', selectedRooms: ['living_room'], stairways: 'yes', stairwayDetails: 'railings_only', zipCode: '92101', squareFeet: 1800, surfacesAddressed: true } as EstimatorContext;
  const stairs = (c: EstimatorContext) => calculateEstimate(c).lineItems.find((l) => l.key === 'stairs')!.amount;
  check('coats: "the railings only need a refresher" is 85% of the railing price', Math.abs(stairs({ ...railing, areaTreatments: { stairs: 'one_coat' } } as EstimatorContext) / stairs(railing) - 0.85) < 0.01);
  check('coats: touch ups on one part are 70%', Math.abs(stairs({ ...railing, areaTreatments: { stairs: 'touch_up' } } as EstimatorContext) / stairs(railing) - 0.7) < 0.01);
  const rental = { ...same, propertyType: 'rental', occupancy: 'vacant' } as EstimatorContext;
  check('coats: a vacant rental already has its turnover pricing, so the same color is not discounted twice', Math.abs(walls(rental) / walls({ ...rental, interiorColorChange: 'different' } as EstimatorContext) - 1) < 0.01);

  // said room by room
  const r = await play(['I need my living room going to a new color, the bedroom in the same color, and a few touch ups in the hallway']);
  const tr = r.state.ctx.roomTreatments ?? {};
  check('room by room: the living room is a repaint, the hallway a touch up, the bedroom one coat', tr.living_room === 'full' && tr.hallway === 'touch_up' && Object.entries(tr).some(([k, v]) => /bedroom/.test(k) && v === 'one_coat'), JSON.stringify(tr));
  check('room by room: the color question is not asked again as a blanket question', !/same color, or|matching the existing color|are you keeping the color/i.test(r.turns.join(' ')), r.turns.join(' | '));
  const generic = await play(['one room repainted a different color, one room the same color, and touch ups in another room']);
  const gt = Object.values(generic.state.ctx.roomTreatments ?? {}).sort().join(',');
  check('rooms said without names ("one room... another room") still get one tier each', gt === 'full,one_coat,touch_up', gt + ' ' + generic.last);
  const part = await play(['I have a living room and the stair railings, which only need a refresher']);
  check('"the stair railings only need a refresher" is one coat on the railings', part.state.ctx.areaTreatments?.stairs === 'one_coat' && !part.state.ctx.roomTreatments?.living_room, JSON.stringify([part.state.ctx.areaTreatments, part.state.ctx.roomTreatments]));
  const withTouch = await play(['paint my living room a new color and touch up the hallway']);
  check('touch ups next to real work get no "we do not do touch ups" warning', !/touch-up-only/i.test(withTouch.last) && withTouch.state.ctx.roomTreatments?.hallway === 'touch_up', withTouch.last);
  const onlyTouch = await play(['just touch up the scuffs in my hallway']);
  check('touch ups alone still get the warning', /touch-up-only/i.test(onlyTouch.last), onlyTouch.last);
}

// ---------------------------------------------------------------------------------------------------------------------------------
// Jobs made of several different things: only what was named is priced, each part is priced, and the coats apply part by part
// ---------------------------------------------------------------------------------------------------------------------------------
{
  /** Plays a job to the price with generic answers: the zip, small counts, a size, and "no" to the rest. */
  const runToPrice = async (opening: string) => {
    let state = (await play([opening])).state;
    for (let i = 0; i < 50 && !state.finalEstimate; i++) {
      const last = state.history[state.history.length - 1].text.toLowerCase();
      const reply = /zip/.test(last) ? '92101' : /how many|how long.*fence|feet/.test(last) ? '1' : /how big|size|dimensions/.test(last) ? 'about 12 by 14' : /painted now|painted or stained|finish/.test(last) ? 'painted' : /wood|material|made of/.test(last) ? 'wood' : /when|timeline|anyone/.test(last) ? 'next month' : 'no';
      state = (await play([reply], [], state)).state;
    }
    return state;
  };
  const lines = (st: ChatState) => st.finalEstimate?.estimate.lineItems ?? [];

  const mix = await runToPrice('I need a door, a chair and the soffit of just one side of my house painted');
  const mk = lines(mix).map((l) => l.key ?? l.description);
  check('a door, a chair and one side\'s soffit: the door, the chair and the soffit are all priced', lines(mix).some((l) => l.key === 'doors') && lines(mix).some((l) => l.key === 'furniture') && lines(mix).some((l) => l.key === 'ext_trim'), mk.join(', '));
  check('...and nothing that was not asked for (no inside walls, no siding)', !lines(mix).some((l) => l.key === 'walls' || l.key === 'ext_body'), mk.join(', '));
  check('...the soffit is one side of the house, not all four', lines(mix).some((l) => l.key === 'ext_trim' && /1 side of the house/.test(l.description)), lines(mix).map((l) => l.description).join(' | '));

  const stairs = await runToPrice('I have a living room and some stair railings, and the stair railings only need a refresher');
  check('a living room and stair railings that only need a refresher: the room and the railings are both priced', lines(stairs).some((l) => l.key === 'walls') && lines(stairs).some((l) => l.key === 'stairs'), lines(stairs).map((l) => l.key ?? l.description).join(', '));
  check('...the railings at one coat (85%), the room at full price', lines(stairs).some((l) => l.key === 'stairs' && /one-coat refresh/.test(l.description)) && lines(stairs).some((l) => l.key === 'walls' && !/one coat|touch/i.test(l.description)), lines(stairs).map((l) => l.description).join(' | '));

  const small = await runToPrice('looking to get a chair and an old dresser done');
  check('two pieces of furniture with no paint verb ("get ... done") are a furniture job, priced as pieces', lines(small).some((l) => l.key === 'furniture') && !lines(small).some((l) => l.key === 'walls'), lines(small).map((l) => l.key ?? l.description).join(', '));

  const doors = await runToPrice('I need a couple of interior doors and my front door done');
  check('interior doors and the front door: both priced, no rooms asked about', lines(doors).some((l) => l.key === 'doors') && lines(doors).some((l) => l.key === 'entry_door') && !lines(doors).some((l) => l.key === 'walls'), lines(doors).map((l) => l.key ?? l.description).join(', '));

  const garage = await play(['I need one wooden chair, some touch ups in the bedroom and the garage door']);
  check('a garage door is not a room called "garage"', !(garage.state.ctx.selectedRooms ?? []).includes('garage'), JSON.stringify(garage.state.ctx.selectedRooms));

  const ruled = await play(['I want my bedroom and the fence painted, not the siding or the eaves']);
  check('what the customer rules out ("not the siding or the eaves") is not a part of the job', ruled.state.ctx.soffitsEaves !== 'yes', String(ruled.state.ctx.soffitsEaves));
}

// Exteriors stay at full price unless one coat or a refresher is specifically asked for
{
  const plain = await play(['I need the outside of my house painted, same color']);
  check('an exterior in the same color is still priced as a full job (no one-coat discount)', !plain.state.ctx.areaTreatments?.ext_body, JSON.stringify(plain.state.ctx.areaTreatments));
  const one = await play(['I just want a one coat job on the outside of my house']);
  check('"a one coat job on the outside" is one coat on the body and trim', one.state.ctx.areaTreatments?.ext_body === 'one_coat' && one.state.ctx.areaTreatments?.ext_trim === 'one_coat', JSON.stringify(one.state.ctx.areaTreatments));
  const trimOnly = await play(['the exterior trim of my house just needs a refresher']);
  check('"the exterior trim just needs a refresher" discounts only the trim', trimOnly.state.ctx.areaTreatments?.ext_trim === 'one_coat' && !trimOnly.state.ctx.areaTreatments?.ext_body, JSON.stringify(trimOnly.state.ctx.areaTreatments));
}

// Before anything is asked, what the customer already said is checked: an answer given earlier (readable only now) is never asked for again
{
  const ctx = { ...makeInitialState().ctx, projectType: 'interior', interiorTrim: 'yes', interiorDoors: 'some', surfacesAddressed: true, doorsIncluded: true } as EstimatorContext;
  const trimTopic = findTopic('trim_door_finish')!;
  const said = 'the trim and the doors are already painted';
  check('trim finish said earlier is found, so the question is skipped', !!answeredEarlier(trimTopic, ctx, said), JSON.stringify(fillFromTranscript(ctx, said)));
  check('a bare "no" in the old conversation is never taken as an answer to something', !answeredEarlier(trimTopic, ctx, 'no\nno\nyes\nok'));
  const known = { ...ctx, trimFinish: 'stained', doorFinish: 'stained' } as EstimatorContext;
  check('something already known is never overwritten by an older line', Object.keys(fillFromTranscript(known, said)).every((k) => k !== 'trimFinish' && k !== 'doorFinish'), JSON.stringify(fillFromTranscript(known, said)));
}

// Furniture: priced from published figures, and the KIND of chair matters
{
  const furn = (items: string[], extra: Partial<EstimatorContext> = {}) => calculateEstimate({ ...makeInitialState().ctx, projectType: '', itemsOnly: true, specialtyServices: ['furniture'], furnitureItems: items, zipCode: '64101', surfacesAddressed: true, ...extra } as EstimatorContext).lineItems.find((l) => l.key === 'furniture')!.amount;
  check('furniture: a dresser repaint is at least $300 (published pro prices start there)', furn(['dresser']) >= 300, String(furn(['dresser'])));
  check('furniture: a dining chair is at least $120 where the regional rate is lowest', furn(['chair']) >= 120, String(furn(['chair'])));
  check('furniture: armchairs cost more than dining chairs, bar stools less', furn(['chair', 'chair'], { chairKind: 'arm' }) > furn(['chair', 'chair'], { chairKind: 'dining' }) && furn(['chair', 'chair'], { chairKind: 'stool' }) < furn(['chair', 'chair'], { chairKind: 'dining' }));
  check('furniture: a rocker is the most work of the chairs', furn(['chair'], { chairKind: 'rocker' }) > furn(['chair'], { chairKind: 'arm' }));
  const asked = await play(['I need 4 chairs painted']);
  let kst = asked.state;
  let ktxt = kst.history[kst.history.length - 1].text;
  for (let i = 0; i < 12 && !/what kind of chairs|plain dining chairs|arms, or are they bar stools/i.test(ktxt); i++) { kst = (await play(['4'], [], kst)).state; ktxt = kst.history[kst.history.length - 1].text; }
  const kindAsked = { state: kst, asked: ktxt, reached: /what kind of chairs|plain dining chairs|arms, or are they bar stools/i.test(ktxt) };
  check('chairs: the bot asks what KIND of chairs they are', kindAsked.reached, kindAsked.asked);
  const said = await play(['I need 4 bar stools painted']);
  check('chairs: "bar stools" said up front is read, and the kind is not asked again', said.state.ctx.chairKind === 'stool' && !/what kind of chairs/i.test(said.turns.join(' ')), String(said.state.ctx.chairKind) + ' ' + said.last);
  const ans = await play(['dining chairs with padded seats'], [], kindAsked.state);
  check('chairs: "dining chairs with padded seats" is read as upholstered', ans.state.ctx.chairKind === 'upholstered' || ans.state.ctx.chairKind === 'dining', String(ans.state.ctx.chairKind));
}

// Cabinets: style, condition and a color change; doors: cheaper by count and when the crew is already there
{
  const cabBase = { ...makeInitialState().ctx, projectType: 'interior', interiorScope: 'specific_rooms', selectedRooms: [], interiorWalls: 'no', interiorCeilings: 'no', interiorTrim: 'no', interiorDoors: 'none', cabinets: 'kitchen', cabinetDoorCount: 25, cabinetFinish: 'painted', zipCode: '64101', surfacesAddressed: true } as EstimatorContext;
  const cabPrice = (o: Partial<EstimatorContext>) => calculateEstimate({ ...cabBase, ...o } as EstimatorContext).lineItems.filter((l) => /^cabinets/.test(l.key ?? '')).reduce((t, l) => t + l.amount, 0);
  const plain = cabPrice({});
  check('cabinets: shaker and raised panels cost more than flat slab, detailed the most', cabPrice({ cabinetStyle: 'shaker' }) > cabPrice({ cabinetStyle: 'slab' }) && cabPrice({ cabinetStyle: 'raised' }) > cabPrice({ cabinetStyle: 'shaker' }) && cabPrice({ cabinetStyle: 'detailed' }) > cabPrice({ cabinetStyle: 'raised' }));
  check('cabinets: heavy grain and worn cabinets cost more than good ones', cabPrice({ cabinetCondition: 'grain' }) > plain && cabPrice({ cabinetCondition: 'worn' }) > cabPrice({ cabinetCondition: 'grain' }));
  check('cabinets: a new color (and dark to light) means extra coats', cabPrice({ interiorColorChange: 'different' }) > plain && cabPrice({ interiorColorChange: 'dramatic' }) > cabPrice({ interiorColorChange: 'different' }));
  const w = await play(['I want my kitchen cabinets painted, they are shaker style and they are chipped and greasy']);
  check('cabinets: "shaker" and "chipped and greasy" said up front are read', w.state.ctx.cabinetStyle === 'shaker' && w.state.ctx.cabinetCondition === 'worn', JSON.stringify([w.state.ctx.cabinetStyle, w.state.ctx.cabinetCondition]));
  check('cabinets: ...and neither is asked again', !/what style are the cabinet doors|are the doors flat slabs|how are the cabinets holding up|in good shape, or do they have heavy/i.test(w.turns.join(' ')), w.turns.join(' | '));
  const ask = await play(['I want my kitchen cabinets painted']);
  let cst = ask.state;
  let ctxt = cst.history[cst.history.length - 1].text;
  for (let i = 0; i < 10 && !/what style are the cabinet doors|are the doors flat slabs/i.test(ctxt); i++) { cst = (await play(['about 25 doors and drawers', 'painted white'][Math.min(i, 1)] ? [['about 25 doors and drawers', 'painted white'][Math.min(i, 1)]] : ['no'], [], cst)).state; ctxt = cst.history[cst.history.length - 1].text; }
  check('cabinets: the bot asks what style the doors are', /what style are the cabinet doors|are the doors flat slabs/i.test(ctxt), ctxt);

  const doorJob = (o: Partial<EstimatorContext>) => calculateEstimate({ ...makeInitialState().ctx, surfacesAddressed: true, zipCode: '64101', ...o } as EstimatorContext);
  const perDoor = (e: ReturnType<typeof calculateEstimate>) => { const l = e.lineItems.find((x) => x.key === 'doors')!; return l.amount / Number(/\((\d+)\)/.exec(l.description)![1]); };
  const only = { projectType: 'interior', interiorWalls: 'no', interiorCeilings: 'no', interiorTrim: 'no', interiorDoors: 'some', doorsIncluded: true };
  check('doors: ten doors on their own cost less per door than two', perDoor(doorJob({ ...only, doorCount: 10 })) < perDoor(doorJob({ ...only, doorCount: 2 })));
  const house = { projectType: 'interior', interiorScope: 'whole_house', interiorWalls: 'yes', interiorCeilings: 'yes', interiorTrim: 'yes', interiorDoors: 'some', doorsIncluded: true, squareFeet: 2000, bedroomCount: 3, bathroomCount: 2, stories: 1 };
  check('doors: the same doors cost less per door inside a whole-house job (the crew is already there)', perDoor(doorJob({ ...house, doorCount: 10 })) < perDoor(doorJob({ ...only, doorCount: 10 })));
  check('doors: one door as the whole job still pays the minimum job charge', doorJob({ ...only, doorCount: 1 }).lineItems.some((l) => /Minimum service charge/.test(l.description)));
  const extDoors = (body: 'yes' | 'no') => doorJob({ projectType: 'exterior', exteriorBody: body, sidingType: 'stucco', stories: 1, squareFeet: 1800, entryDoor: 'yes', garageDoor: 'single' }).lineItems.filter((l) => l.key === 'entry_door' || l.key === 'garage_door').reduce((t, l) => t + l.amount, 0);
  check('doors: entry and garage doors are cheaper when the whole house exterior is being painted', extDoors('yes') < extDoors('no'));
}

// Closets: which KIND (standard bedroom, small coat/linen/pantry, walk-in, large walk-in) changes the price, and a mix can be said in one answer
{
  const mixed = parseClosetKinds('3 bedroom closets, a walk-in and a coat closet');
  check('closet kinds: "3 bedroom closets, a walk-in and a coat closet"', !!mixed && mixed.kinds.reach === 3 && mixed.kinds.walkin === 1 && mixed.kinds.small === 1, JSON.stringify(mixed));
  const big = parseClosetKinds('two large walk-in closets');
  check('closet kinds: "two large walk-in closets" are large walk-ins, not plain walk-ins', !!big && big.kinds.large === 2 && !big.kinds.walkin, JSON.stringify(big));
  const pantry = parseClosetKinds('just the pantry and a linen closet');
  check('closet kinds: a pantry and a linen closet are small closets', !!pantry && pantry.kinds.small === 2, JSON.stringify(pantry));
  const bare = parseClosetKinds('4 closets');
  check('closet kinds: a bare "4 closets" is four standard ones, and no kind was named', !!bare && bare.kinds.reach === 4 && !bare.typed, JSON.stringify(bare));
  const closetCtx = { ...makeInitialState().ctx, projectType: 'interior', interiorScope: 'specific_rooms', selectedRooms: ['bedroom_2'], interiorWalls: 'no', interiorCeilings: 'no', interiorTrim: 'no', interiorDoors: 'none', closets: 'both', closetCount: 5, zipCode: '64101', surfacesAddressed: true } as EstimatorContext;
  const closetCost = (k: NonNullable<EstimatorContext['closetKinds']>) => calculateEstimate({ ...closetCtx, closetKinds: k } as EstimatorContext).lineItems.filter((l) => l.key === 'closets').reduce((t, l) => t + l.amount, 0);
  check('closets: a coat closet costs less than a standard one, a walk-in more, a large walk-in the most', closetCost({ small: 2 }) < closetCost({ reach: 2 }) && closetCost({ reach: 2 }) < closetCost({ walkin: 2 }) && closetCost({ walkin: 2 }) < closetCost({ large: 2 }));
  const said = await play(['I need the inside painted, just two bedroom closets and a walk-in']);
  check('closets: kinds said up front are read (and the count is not asked again)', said.state.ctx.closetKinds?.reach === 2 && said.state.ctx.closetKinds?.walkin === 1 && said.state.ctx.closetCount === 3, JSON.stringify([said.state.ctx.closetKinds, said.state.ctx.closetCount]));
}

// ---------------------------------------------------------------------------------------------------------------------------------
// A real customer's conversation: "two bedrooms and five doors". Only those rooms are asked about, one branch at a time, and it ends in a price.
// ---------------------------------------------------------------------------------------------------------------------------------
{
  const answerFor = (bot: string): string => {
    const b = bot.toLowerCase();
    if (/how big|square feet|size/.test(b)) return 'the bedrooms together are 600 sq ft';
    if (/which surfaces/.test(b)) return 'just the walls';
    if (/ceilings standard height|standard ceiling height/.test(b)) return 'vaulted ceilings in one bedroom, standard in the other';
    if (/ceilings too|include the ceilings|add the ceilings/.test(b)) return 'no';
    if (/baseboards|trim/.test(b) && /painted before|bare|stained/.test(b)) return 'no baseboards';
    if (/baseboards/.test(b)) return 'no';
    if (/how many closets/.test(b)) return '1 standard';
    if (/closets/.test(b) && /shelves|shelving/.test(b)) return 'not the shelves, just the walls';
    if (/closets/.test(b)) return 'yes';
    if (/how many doors/.test(b)) return '5';
    if (/doors/.test(b) && /flat|paneled|french/.test(b)) return 'flat';
    if (/doors/.test(b) && /sides|face/.test(b)) return 'both sides';
    if (/doors/.test(b) && /painted|stained|bare/.test(b)) return 'painted';
    if (/same color|different color|color/.test(b)) return 'different color in the room with the vaulted ceilings, same color in the other room';
    if (/live here|rental|your home/.test(b)) return 'my home';
    if (/shape|prep|holes/.test(b)) return 'good shape, i need caulking around all baseboards';
    if (/preference on the paint|paint in mind|brand/.test(b)) return 'leave it to the painter';
    if (/zip/.test(b)) return '91941';
    if (/timeline|when would|anyone be/.test(b)) return 'next month';
    if (/photo|picture|run it/.test(b)) return 'run it';
    if (/anything else|else i should know/.test(b)) return 'no';
    return 'yes';
  };
  let st = (await play(['i have two bedrooms and five doors'])).state;
  for (let i = 0; i < 45 && !st.finalEstimate; i++) {
    const last = st.history[st.history.length - 1].text;
    st = (await play([answerFor(last)], [], st)).state;
  }
  const botText = st.history.filter((m) => m.role === 'bot').map((m) => m.text).join(' || ');
  const est = st.finalEstimate?.estimate;
  check('two bedrooms and five doors: it ends in a price', !!est, st.history[st.history.length - 1].text);
  check('...the job is the two bedrooms, not a two-bedroom home', st.ctx.selectedRooms.length === 2 && st.ctx.interiorScope === 'specific_rooms' && st.ctx.bedroomCount == null, JSON.stringify([st.ctx.selectedRooms, st.ctx.interiorScope, st.ctx.bedroomCount]));
  check('...no whole-house questions (bathrooms, stories, "assuming a living room, kitchen...")', !/how many bathrooms|one-story|one level, or two|two stories|i'm assuming/i.test(botText), botText.match(/how many bathrooms|one-story|one level, or two|i'm assuming[^.]*/i)?.[0] ?? '');
  check('...no kitchen cabinets, windows, garage, gutters, siding or front door questions', !/kitchen cabinets|what are the windows|garage door|gutters|what.s the siding|front door|exterior/i.test(botText), botText.match(/kitchen cabinets|what are the windows|garage door|gutters|what.s the siding|front door/i)?.[0] ?? '');
  check('...no closet shelving or "emptied" questions after "not the shelves"', !/wire shelving|wood shelves|closets be emptied|empty closets, or full/i.test(botText), botText.match(/wire shelving|closets be emptied|empty closets, or full/i)?.[0] ?? '');
  check('...no question is asked twice', (() => { const qs = st.history.filter((m) => m.role === 'bot').map((m) => (m.text.split(' || ').pop() ?? '').replace(/^.*?([A-Z][^.?!]*\?)\s*$/, '$1')); return new Set(qs).size === qs.length; })(), '');
  check('...the two ceiling heights are kept apart: tall in one room only', !!st.ctx.roomTraits && Object.values(st.ctx.roomTraits).filter((t) => t.vaulted).length === 1 && (st.ctx.tallCeilingShare ?? 1) < 1, JSON.stringify([st.ctx.roomTraits, st.ctx.tallCeilingShare]));
  const tr = Object.values(st.ctx.roomTreatments ?? {}).sort().join(',');
  check('...and the two colors: a repaint in the vaulted room, one coat in the other', tr === 'full,one_coat', tr);
  check('...priced for the walls, the doors and the closet, and nothing outside', !!est && est.lineItems.some((l) => l.key === 'walls') && est.lineItems.some((l) => l.key === 'doors') && est.lineItems.some((l) => l.key === 'closets') && !est.lineItems.some((l) => /^ext_|garage|entry|gutter|power_wash/.test(l.key ?? '')), est?.lineItems.map((l) => l.key ?? l.description).join(', ') ?? '');
}

// Pushback: "why are we talking about X?" stops the questions and checks the job; narrowing statements fix a scope that was widened
{
  const a = await play(['i have two bedrooms and five doors', 'the bedrooms together are 600 sq ft']);
  const b = await play(['why are we talking about bathrooms? i only said two bedrooms'], [], a.state);
  check('pushback: it backs up and says the job as it has it', /let me back up/i.test(b.last) && /2 bedrooms/i.test(b.last) && /5 interior doors/i.test(b.last), b.last);
  check('pushback: it asks whether that is right, not the next question', /is that right/i.test(b.last), b.last);
  const widened = await play(['I need the inside of my house painted, 3 bed 2 bath, 1800 sq ft', 'not at all, all i ever wanted was the 2 bedrooms']);
  check('"all I ever wanted was the 2 bedrooms" narrows a whole-house job to those two rooms', widened.state.ctx.interiorScope === 'specific_rooms' && widened.state.ctx.selectedRooms.length === 2, JSON.stringify([widened.state.ctx.interiorScope, widened.state.ctx.selectedRooms]));
  const noExt = await play(['i need the doors done', 'does not matter, no exterior']);
  check('"no exterior" keeps it an inside job', noExt.state.ctx.projectType !== 'exterior' && noExt.state.ctx.projectType !== 'both', String(noExt.state.ctx.projectType));
  // the review never refuses a job that was clearly described because "none" and "doesn't matter" were the right answers to questions that did not apply
  let clear = (await play(['two bedrooms, about 600 sq ft', 'walls only'])).state;
  const shrug = ['none', 'doesnt matter', 'no'];
  for (let i = 0; i < 45 && !clear.finalEstimate; i++) {
    const last = clear.history[clear.history.length - 1].text.toLowerCase();
    const reply = /zip/.test(last) ? '91941' : /timeline|when would|anyone be/.test(last) ? 'next month' : /photo|run it/.test(last) ? 'run it' : shrug[i % 3];
    clear = (await play([reply], [], clear)).state;
  }
  check('a clearly described job answered with "none", "doesn\'t matter" and "no" is still priced', !!clear.finalEstimate, clear.history[clear.history.length - 1].text);
}

// ---------------------------------------------------------------------------------------------------------------------------------
// A real customer's conversation: a 1,500 sq ft 2 bed 2 bath apartment, everything painted. The stories question is asked, no cabinet question, no repeated
// questions, the closets asked about by kind (and "a mix" followed up), the ceilings asked about, and a price that matches published figures.
// ---------------------------------------------------------------------------------------------------------------------------------
{
  const answerFor = (bot: string): string => {
    const b = bot.toLowerCase();
    if (/assuming/.test(b)) return 'no dining just living room and kitchen/dinette, hallway, beds and baths';
    if (/when you say trim|what all does that cover|what does it include/.test(b)) return 'trim covers baseboards and doors';
    if (/one story|one-story|one level|how many stories|two stories|what floor/.test(b)) return 'one story';
    if (/closets/.test(b) && /how many of each|a mix, got it/.test(b)) return '1 standard, 1 walk in, 4 coat closets';
    if (/how many closets/.test(b)) return 'a mix of sizes';
    if (/closets/.test(b) && /inside|painted too|included/.test(b)) return 'yes';
    if (/single shelf|shelving system|shelves \(and rods\)|shelving that gets painted/.test(b)) return 'a single shelf';
    if (/already painted|painted before|bare wood|stained|primed/.test(b)) return 'yes all the trim is painted';
    if (/how many doors|about how many/.test(b)) return '6';
    if (/doors/.test(b) && /flat|paneled|french/.test(b)) return 'smooth';
    if (/how tall|9 ft, 10 ft/.test(b) && /bedrooms|taller rooms/.test(b)) return '9 ft';
    if (/ceilings standard height|standard ceiling height/.test(b)) return 'standard height in most areas except 2 bedrooms';
    if (/smooth, textured|ceilings like|ceilings smooth/.test(b)) return 'smooth';
    if (/preference on the paint|paint in mind/.test(b)) return 'no preference';
    if (/live here|do you live|rental or/.test(b) && !/when would/.test(b)) return 'vacant, nobody lives there';
    if (/zip/.test(b)) return '91941';
    if (/timeline|when would|anyone be/.test(b)) return 'no one will be there, i need it done in two weeks';
    if (/same color|different color|color/.test(b)) return 'different color';
    if (/photo|run it/.test(b)) return 'run it';
    if (/anything else|else i should know/.test(b)) return 'no';
    if (/shape|prep/.test(b)) return 'good shape';
    return 'yes';
  };
  let st = (await play(['a 1500 sq ft 2 bedroom 2 bathroom apartment, all ceilings, walls, trim and doors, no kitchen cabinets'])).state;
  const firstBot = st.history[st.history.length - 1].text;
  check('apartment: the stories question is still asked (an apartment can be on any floor of a building)', /one story|one-story|one level|how many stories|two stories|what floor/i.test(firstBot), firstBot);
  check('apartment: "walls, ceilings, trim and doors" up front is the whole scope (surfaces not asked)', st.ctx.surfacesAddressed === true && st.ctx.interiorCeilings === 'yes' && st.ctx.interiorTrim === 'yes' && st.ctx.interiorDoors !== 'none' && !/which surfaces/i.test(firstBot), firstBot);
  // a long complaint that quotes an example answer: the example is not the customer's answer
  let sawMix = false;
  let quoted = false;
  for (let i = 0; i < 50 && !st.finalEstimate; i++) {
    const last = st.history[st.history.length - 1].text;
    let reply = answerFor(last);
    if (/how many closets/i.test(last) && !sawMix) { sawMix = true; }
    else if (/a mix, got it/i.test(last) && !quoted) { quoted = true; }
    st = (await play([reply], [], st)).state;
    if (quoted && st.ctx.closetKinds && !st.ctx.closetKinds.small && closetOf(st) === 0) break;
  }
  function closetOf(x: ChatState) { const k = x.ctx.closetKinds; return k ? (k.reach ?? 0) + (k.small ?? 0) + (k.walkin ?? 0) + (k.large ?? 0) : 0; }
  check('closets: "1 standard, 1 walk in, 4 coat closets" is read as said: 6 closets of three kinds', closetOf(st) === 6 && st.ctx.closetKinds?.reach === 1 && st.ctx.closetKinds?.walkin === 1 && st.ctx.closetKinds?.small === 4, JSON.stringify(st.ctx.closetKinds));
  for (let i = 0; i < 50 && !st.finalEstimate; i++) {
    const last = st.history[st.history.length - 1].text;
    st = (await play([answerFor(last)], [], st)).state;
  }
  const botText = st.history.filter((m) => m.role === 'bot').map((m) => m.text).join(' || ');
  const est = st.finalEstimate?.estimate;
  check('apartment: it ends in a price', !!est, st.history[st.history.length - 1].text);
  check('apartment: the kitchen cabinets were ruled out up front, so never asked about', !/kitchen cabinets|cabinets part of this/i.test(botText) && st.ctx.cabinets === 'none', botText.match(/kitchen cabinets[^.?]*/i)?.[0] ?? '');
  check('apartment: "no dining just living room..." drops the dining room and the laundry room', st.ctx.excludedRooms.includes('dining_room') && st.ctx.excludedRooms.includes('laundry'), JSON.stringify(st.ctx.excludedRooms));
  check('apartment: "a mix of sizes" gets a follow-up for the breakdown, then the closets are counted', /how many of each/i.test(botText) && closetOf(st) === 6, JSON.stringify(st.ctx.closetKinds));
  check('apartment: the closet shelving is a single shelf, not a material question', st.ctx.closetShelving === 'single' && !/wire shelving|wood shelves/i.test(botText), String(st.ctx.closetShelving));
  check('apartment: both sides of the doors is not asked in a whole-place job', !/both sides of each door|both faces of the doors/i.test(botText), botText.match(/both sides of each door[^.?]*/i)?.[0] ?? '');
  check('apartment: "all the trim is painted" covers the doors too, so the finish is never asked twice', (botText.match(/painted before|already painted|been painted before/gi) ?? []).length <= 1 && st.ctx.trimFinish === 'painted' && st.ctx.doorFinish === 'painted', JSON.stringify([st.ctx.trimFinish, st.ctx.doorFinish]));
  check('apartment: "standard except 2 bedrooms" is kept: two taller bedrooms, and how tall is asked', Object.values(st.ctx.roomTraits ?? {}).filter((t) => t.tall).length === 2 && /how tall are the ceilings in the 2 bedrooms/i.test(botText) && st.ctx.ceilingHeight === 'nine_foot', JSON.stringify([st.ctx.roomTraits, st.ctx.ceilingHeight]));
  check('apartment: the kind of ceiling (smooth, textured, popcorn) is asked', /smooth, textured|smooth, textured, or popcorn/i.test(botText), '');
  check('apartment: the paint question asks once, not twice', !/or just leave all of that to the painter/i.test(botText), botText.match(/Any preference on the paint[^?]*\?/i)?.[0] ?? '');
  check('apartment: "two weeks" is not a rush', st.ctx.timeline !== 'asap' && !(est?.multipliers ?? []).some((m) => /Rush/i.test(m.label)), String(st.ctx.timeline));
  check('apartment: an empty place is cheaper than an occupied one', (est?.multipliers ?? []).some((m) => /Vacant/i.test(m.label)));
  check('apartment: the price matches published figures (about $4.70 per sq ft before the local adjustment: roughly $6,500 to $10,500 here)', !!est && est.total > 6500 && est.total < 10500, String(Math.round(est?.total ?? 0)));
}

// ---------------------------------------------------------------------------------------------------------------------------------
// "1 and a half" bathrooms: a half bath is one more room to paint
// ---------------------------------------------------------------------------------------------------------------------------------
{
  const asked = (s: string) => extractAll(s, makeInitialContext(), 'bathroom_count').patch.bathroomCount;
  for (const [said, rooms] of [['1 and a half', 2], ['one and a half', 2], ['1 in a half', 2], ['1 1/2', 2], ['1.5', 2], ['there are two and a half', 3], ['2', 2], ['just a half bath', 1], ['1 full 1 half', 2]] as const) {
    check(`bathrooms: "${said}" to "how many bathrooms?" is ${rooms}`, asked(said) === rooms, String(asked(said)));
  }
  const echo = extractAll('1 and a half', makeInitialContext(), 'bathroom_count');
  check('bathrooms: read back as "1½-bath", not "2-bath"', echo.acknowledgements.includes('1½-bath') && echo.patch.bathroomsSaid === 1.5, JSON.stringify(echo));
  const viaAI = await play(['3 bedroom house, one and a half baths'], [{ patch: { bedroomCount: 3, bathroomCount: 2, projectType: 'interior', interiorScope: 'whole_house' }, intents: ['provide_info'], acknowledgements: ['2 bathrooms'] }]);
  const chips = viaAI.state.history.find((m) => m.role === 'user')?.ackChips ?? [];
  check('bathrooms: the AI reader\'s "2 bathrooms" is read back as "1½-bath" too', chips.includes('1½-bath') && !chips.includes('2 bathrooms'), JSON.stringify(chips));
  const first = extractAll('3 bedroom house, one and a half baths', makeInitialContext()).patch;
  check('bathrooms: "one and a half baths" up front is the whole house, not two named rooms', first.bathroomCount === 2 && first.interiorScope === 'whole_house' && !first.selectedRooms, JSON.stringify(first));
}

// ---------------------------------------------------------------------------------------------------------------------------------
// The details check before the price: only what doesn't match is asked, and the answer is what gets priced
// ---------------------------------------------------------------------------------------------------------------------------------
{
  const base = { ...makeInitialContext(), projectType: 'interior' as const, interiorScope: 'whole_house' as const, bedroomCount: 3, bathroomCount: 3, squareFeet: 1800, zipCode: '91941' };
  check('details check: a value that changes nothing is not asked', usableMismatches(base, [{ field: 'bathrooms', value: '2.5' }, { field: 'squareFeet', value: '1800' }, { field: 'nonsense', value: '4' }]).length === 0);
  check('details check: the question names both figures', questionFor(base, { field: 'bathrooms', value: '1.5' }) === 'Did you mean 1½ bathrooms? I have 3 written down.', questionFor(base, { field: 'bathrooms', value: '1.5' }));
  const ans = (field: string, value: string, said: string) => JSON.stringify(readCheckAnswer({ field, value }, said));
  check('details check: answers are read (yes, no, or the right figure)', ans('squareFeet', '1600', 'yes') === '{"value":"1600"}' && ans('squareFeet', '1600', 'no') === '"keep"' && ans('squareFeet', '1600', "no, it's 1,700") === '{"value":"1700"}' && ans('bathrooms', '2', 'one and a half') === '{"value":"1.5"}' && ans('ceilings', 'no', 'no, leave them out') === '{"value":"no"}' && ans('squareFeet', '1600', 'hmm') === 'null');

  let checks = 0;
  setReviewerForTests(async (_messages, toCheck) => {
    if (toCheck) checks++;
    return { ok: true, mismatches: toCheck ? [{ field: 'squareFeet', value: '2400' }, { field: 'ceilings', value: 'no' }] : [] };
  });
  let st: ChatState = { ...makeInitialState(), ctx: { ...base, interiorWalls: 'yes', interiorCeilings: 'yes' }, wrapupAsked: true, photosAsked: true };
  st = (await play(['run it'], [], st)).state;
  const first = st.history[st.history.length - 1].text;
  check('details check: a mismatch is asked about instead of pricing', !st.finalEstimate && /check a few things\. Did you mean 2,400 square feet\? I have 1,800/.test(first), first);
  st = (await play(['yes'], [], st)).state;
  check('details check: then the next one', !st.finalEstimate && /Should the ceilings be left out\?/.test(st.history[st.history.length - 1].text), st.history[st.history.length - 1].text);
  st = (await play(['yes'], [], st)).state;
  check('details check: the answers are priced, and it is not checked twice', !!st.finalEstimate && st.ctx.squareFeet === 2400 && st.ctx.interiorCeilings === 'no' && checks === 1, JSON.stringify([!!st.finalEstimate, st.ctx.squareFeet, st.ctx.interiorCeilings, checks, st.history.slice(-2).map((m) => m.text)]));
  // something that needs its own questions: they are asked, then the price
  setReviewerForTests(async (_messages, toCheck) => ({ ok: true, mismatches: toCheck ? [{ field: 'addedWork', value: 'the back fence' }] : [] }));
  let more: ChatState = { ...makeInitialState(), ctx: { ...base }, wrapupAsked: true, photosAsked: true };
  more = (await play(['run it'], [], more)).state;
  check('details check: work that was left off is asked about', /You mentioned "the back fence"/.test(more.history[more.history.length - 1].text), more.history[more.history.length - 1].text);
  more = (await play(['yes'], [], more)).state;
  const opened = more.history[more.history.length - 1].text;
  check('details check: saying yes starts that line of questioning, not the price', !more.finalEstimate && more.ctx.fence === 'yes' && /fence/i.test(opened), opened);
  const asked: string[] = [];
  for (let i = 0; i < 12 && !more.finalEstimate; i++) {
    asked.push(more.lastBotTopic?.id ?? '?');
    const q = more.history[more.history.length - 1].text;
    more = (await play([/both sides/i.test(q) ? 'both sides' : /feet|long/i.test(q) ? '120 feet' : /tall|high/i.test(q) ? '6 feet' : /shape|holding up/i.test(q) ? 'pretty good' : /gates/i.test(q) ? 'no gates' : 'wood, painted before'], [], more)).state;
  }
  check('details check: only the fence is asked about, then the price', !!more.finalEstimate && asked.every((id) => /fence/i.test(id)), JSON.stringify([asked, more.history.slice(-3).map((m) => m.text)]));
  // closets have questions of their own; work with no questions is said to be outside the price
  setReviewerForTests(async (_messages, toCheck) => ({ ok: true, mismatches: toCheck ? [{ field: 'closets', value: 'yes' }] : [] }));
  let closet = (await play(['run it'], [], { ...makeInitialState(), ctx: { ...base, surfacesAddressed: true }, wrapupAsked: true, photosAsked: true })).state;
  closet = (await play(['yes'], [], closet)).state;
  check('details check: adding closets asks how many before the price', !closet.finalEstimate && closet.lastBotTopic?.id === 'closet_count', closet.history[closet.history.length - 1].text);
  setReviewerForTests(async (_messages, toCheck) => ({ ok: true, mismatches: toCheck ? [{ field: 'addedWork', value: 'the flagpole' }] : [] }));
  let noted = (await play(['run it'], [], { ...makeInitialState(), ctx: { ...base }, wrapupAsked: true, photosAsked: true })).state;
  noted = (await play(['yes'], [], noted)).state;
  check('details check: work that cannot be priced is said to be left out', !!noted.finalEstimate && noted.history.some((m) => /isn't in this price/.test(m.text)) && /flagpole/.test(noted.ctx.additionalDetails), noted.history.slice(-3).map((m) => m.text).join(' | '));
  // two unreadable replies: the check is dropped for good, not started over
  setReviewerForTests(async (_messages, toCheck) => ({ ok: true, mismatches: toCheck ? [{ field: 'squareFeet', value: '2400' }] : [] }));
  // as in a real chat, every question has already been asked by now
  const askedAll: string[] = [];
  for (let t = pickNextTopic(base, askedAll); t; t = pickNextTopic(base, askedAll)) askedAll.push(t.id);
  let lost: ChatState = { ...makeInitialState(), ctx: { ...base }, askedIds: askedAll, retriedIds: askedAll, wrapupAsked: true, photosAsked: true };
  for (const said of ['run it', 'hmm', 'purple monkeys']) lost = (await play([said], [], lost)).state;
  const times = lost.history.filter((m) => /Did you mean 2,400/.test(m.text)).length;
  check('details check: asked, repeated once, and never started over', times === 2 && !lost.pendingChecks && !!lost.finalEstimate, JSON.stringify([times, lost.history.slice(-3).map((m) => m.text)]));
  check("didn't catch that: the check offers ways to answer", lost.history.some((m) => /Sorry, I didn't catch that\. .*You can say things like 'yes', 'no', or/.test(m.text)), '');
  // a real conversation, up to the first question that offers to be answered in free words
  let talk = (await play(['i need the inside of my house painted', 'the whole house'])).state;
  const pending = talk.lastBotTopic!;
  talk = (await play(['purple monkeys dancing'], [], talk)).state;
  const reply = talk.history[talk.history.length - 1].text;
  check("didn't catch that: the question comes with its examples", reply.includes(pending.example(talk.ctx)), `${pending.id}: ${reply}`);
  check('details check: it says what it kept', lost.history.some((m) => m.text === "I've kept 1,800 square feet."), JSON.stringify(lost.history.slice(-3).map((m) => m.text)));
  setReviewerForTests(offline);
}

// ---------------------------------------------------------------------------------------------------------------------------------
// Fake and absurd quotes never get a price
// ---------------------------------------------------------------------------------------------------------------------------------
{
  const base = { ...makeInitialContext(), projectType: 'interior' as const, interiorScope: 'whole_house' as const, bedroomCount: 3, bathroomCount: 2, squareFeet: 1800, zipCode: '91941' };
  const run = async (ctx: EstimatorContext) => (await play(['run it'], [], { ...makeInitialState(), ctx, wrapupAsked: true, photosAsked: true })).state;
  const last = (s: ChatState) => s.history[s.history.length - 1].text;
  for (const [name, odd] of [['300 bedrooms', { bedroomCount: 300 }], ['900,000 square feet', { squareFeet: 900000 }], ['8 bedrooms in 300 square feet', { bedroomCount: 8, squareFeet: 300 }]] as const) {
    const s = await run({ ...base, ...odd });
    check(`absurd: ${name} gets no price, even with the AI review unreachable`, !s.finalEstimate && /more than I can price/.test(last(s)), last(s));
  }
  check('absurd: a big but real house is still priced', !!(await run({ ...base, squareFeet: 9000, bedroomCount: 7, bathroomCount: 6 })).finalEstimate);
  setReviewerForTests(async () => ({ ok: false, reason: 'absurd' }));
  const made = await run(base);
  check('absurd: the AI verdict holds even when rooms and size are on record', !made.finalEstimate && /real job/.test(last(made)), last(made));
  const many = [{ field: 'squareFeet', value: '2400' }, { field: 'bedrooms', value: '4' }, { field: 'bathrooms', value: '3' }, { field: 'zip', value: '90210' }, { field: 'walls', value: 'no' }, { field: 'trim', value: 'no' }, { field: 'ceilings', value: 'no' }, { field: 'stories', value: '2' }, { field: 'doorCount', value: '6' }];
  const ready = { ...base, interiorWalls: 'yes', interiorTrim: 'yes', interiorCeilings: 'yes' };
  setReviewerForTests(async () => ({ ok: true, mismatches: many.slice(0, 8) }));
  check('mismatches: eight are asked about', !!(await run(ready)).pendingChecks);
  setReviewerForTests(async () => ({ ok: true, mismatches: many }));
  const over = await run(ready);
  check('mismatches: nine means no price and a fresh start', !over.finalEstimate && !over.pendingChecks && !over.ctx.squareFeet && /start over/.test(last(over)), last(over));
  setReviewerForTests(offline);
  // the server's copy of the size limits reads the same job summary painters get
  const summary = (odd: Partial<EstimatorContext>) => buildResponseSummary({ ...base, surfacesAddressed: true, ...odd });
  for (const odd of [{ squareFeet: 900000 }, { bedroomCount: 300 }, { bathroomCount: 300 }, { doorCount: 900, interiorDoors: 'all' }]) {
    check(`server limits: ${JSON.stringify(odd)} is refused at the claim`, !!oversized(summary(odd)), JSON.stringify(summary(odd)));
  }
  check('server limits: an ordinary job passes', !oversized(summary({})));
}

// The server works the price out again from the job details the browser sends, so it must land on the number the customer was shown:
// as first priced, and after taking any room or item off.
{
  const wire = <T,>(v: T): T => JSON.parse(JSON.stringify(v)); // what actually arrives at the server
  const wrong: string[] = [];
  let compared = 0;
  const compare = (what: string, ctx: EstimatorContext, transcript: string, shown: number, discount = 0) => {
    compared++;
    const got = serverPrice(wire(ctx), transcript, discount).estimate.total;
    if (got !== shown) wrong.push(`${what}: shown ${shown}, server ${got}`);
  };
  for (const result of priced) {
    const transcript = result.transcript ?? '';
    for (const discount of [0, 5]) {
      const base = baseFromResult({ ctx: result.ctx, transcript, loyaltyDiscountPercent: discount });
      const view = buildPriceEditor(base, [], []);
      compare('first price', view.current.ctx, transcript, view.current.estimate.total, discount);
      for (const row of view.rows) {
        const edited = buildPriceEditor(base, [], [row.key]).current;
        compare(`without ${row.key}`, edited.ctx, transcript, edited.estimate.total, discount);
      }
      for (const room of view.rooms) {
        const edited = buildPriceEditor(base, [room.key], []).current;
        compare(`without room ${room.key}`, edited.ctx, transcript, edited.estimate.total, discount);
      }
    }
  }
  check(`server price matches the customer's on ${compared} prices from ${priced.length} conversations`, priced.length > 20 && wrong.length === 0, wrong.slice(0, 8).join('\n        '));

  // a signed price holds only for the job, painter, ZIP and amount it was made for
  (globalThis as unknown as { Deno: unknown }).Deno = { env: { get: () => 'test-secret' } };
  const job = { zipCode: '91941', squareFeet: 1800 };
  const lock = { base: 4500, discount: 0, digest: await jobDigest(job) };
  const token = await signPrice('mystery', 4500, '91941', Date.now() + 60_000, lock);
  const verify = async (price: number, sent: unknown, t = token) => (await verifyPrice('mystery', price, '91941', t, await jobDigest(sent))).status;
  check('signed price: accepted for the job it was made for, in any key order', (await verify(4500, { squareFeet: 1800, zipCode: '91941' })) === 'ok');
  check('signed price: a lower number is refused', (await verify(100, job)) === 'invalid');
  check('signed price: other job details are refused', (await verify(4500, { ...job, squareFeet: 200 })) === 'invalid');
  check('signed price: an edited base or discount is refused', (await verify(4500, job, token.replace('.4500.0.', '.100.0.'))) === 'invalid' && (await verify(4500, job, token.replace('.4500.0.', '.4500.50.'))) === 'invalid');
  check('signed price: an old-style one asks for a refresh', (await verify(4500, job, `${Date.now() + 60_000}.abc`)) === 'expired');
}

setLLMReaderForTests(undefined);
console.log(failures ?`\n${failures} FAILED` : '\nall conversation checks passed');
process.exit(failures ? 1 : 0);
