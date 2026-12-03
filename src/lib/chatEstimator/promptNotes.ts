// The written-only line under a question: one friendly sentence of "why this helps", never spoken, never sent to painters.
//
// Out loud, the estimator says only the question. Under it, in smaller type, this line gives the person something to read while the voice finishes,
// so by the time they have read it and started to answer, the voice is done and the microphone is ready. It also says what the question is for.
//
// Where the question already carries a sentence of its own after it ("Painted cabinets are the biggest makeover in the house."), that is the extra
// line and nothing is added. Painters are shown the customer's own answers and the short list of what the job includes, never these lines.

import { findTopic } from './topics';
import { promptParts } from '../promptParts';
import type { ChatMessage } from './chatEngine';
import type { EstimatorContext } from '../types';

/** Short, friendly lines for the questions people meet most. Anything not listed uses the first sentence of the question's own explanation. */
const NOTES: Record<string, string> = {
  project_type: 'Inside and outside jobs are priced very differently, so this sets the path for everything after it.',
  house_size: 'Size is the biggest part of the price, and a rough number is fine.',
  bathroom_count: 'Each bathroom is priced as its own room, so this gets the price closer.',
  interior_stories: 'A second floor means a stairwell and taller walls, which affects the price.',
  surfaces: 'Some people only want the walls freshened and others want the whole package. Either is fine, and you can change it as we go.',
  room_assumption: 'This is only the usual mix of rooms for a place this size. Tell me what is different.',
  ceiling_height: 'Taller ceilings take more time and equipment, so the height changes the price.',
  ceiling_height_tall: 'Taller ceilings take more time and equipment, so the height changes the price for those rooms.',
  ceiling_type: 'Smooth ceilings are the quickest; textured and popcorn ceilings take more time.',
  trim_door_finish: 'Whether the trim and doors are painted already changes the prep, and the price.',
  door_count: 'Each door is priced on its own, so a rough count gets the price close.',
  closets_included: 'Closets are priced one at a time, so it helps to know if they are in.',
  closet_count: 'Different closet sizes mean very different amounts of painting, so a rough count of each kind is perfect.',
  upsell_ceilings: 'Ceilings are quick to add while the crew is already there.',
  upsell_trim: 'Baseboards painted along with the walls give a cleaner, finished look.',
  upsell_doors: 'Doing the doors at the same time keeps the whole space consistent.',
  upsell_cabinets: 'Cabinets are their own line in the price, so it helps to know now.',
  color_change: 'A different color usually takes an extra coat, which is why I ask.',
  condition: 'Nail holes and scuffs are normal. This is about bigger repairs that need doing first.',
  paint_brand: 'If you have no preference, your painter will choose a good paint for each surface.',
  ext_size: 'The size of the house (the living space, not the lot) tells me how much there is to paint.',
  ext_condition: 'Peeling or fading paint needs extra prep, which affects the price.',
  ext_color: 'A new color usually needs an extra coat.',
  siding: 'The material of the outside walls changes the prep and the paint.',
  stories: 'Each extra story adds ladder and scaffold time.',
  location: 'This helps me use the market rates for painters in your area.',
  timeline_and_access: 'Timing helps me flag rush jobs, and knowing if the place is lived in helps plan the protection.',
  upsell_special_trim: "Crown, chair rail and wainscoting add their own cutting-in time, so they're priced separately.",
  trim_scope: 'Baseboards alone are one price; door frames, closet shelving and built-ins each add their own work.',
  popcorn_extent: 'Removing popcorn texture is real labor with its own cost, separate from painting.',
  property_ownership: "Rentals usually don't need a showroom-perfect finish, which can bring the price down a bit.",
  commercial_access: 'After-hours work usually costs a little more, but it keeps your business running.',
  ext_style: 'Homes with a lot of detail take more time to cut in than a plain, modern house.',
  resolve_conflict: '',
  wrapup: 'Anything extra here helps the painters give you the right price.',
  photos: 'Photos help painters respond faster. They are optional.',
};

/** The first sentence of the question's own explanation, short enough to read at a glance. */
function firstSentence(text: string): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  const m = clean.match(/^.*?[.!?](?=\s|$)/);
  const sentence = (m ? m[0] : clean).trim();
  return sentence.length > 190 ? '' : sentence;
}

/**
 * The line to show under this bot message, or '' for none. Only a message that asks something gets one, and not one that already has an extra
 * sentence of its own after the question.
 */
export function noteFor(message: Pick<ChatMessage, 'role' | 'text' | 'topicId'>, ctx: EstimatorContext): string {
  if (message.role !== 'bot' || !message.topicId || !message.text.includes('?')) return '';
  if (promptParts(message.text).rest) return ''; // it already has its own extra line
  if (message.topicId in NOTES) return NOTES[message.topicId]; // (an empty one means: no line for this question)
  try {
    const topic = findTopic(message.topicId);
    return topic ? firstSentence(topic.clarify(ctx)) : '';
  } catch {
    return '';
  }
}
