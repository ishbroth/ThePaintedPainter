import type { EstimatorContext, EstimateBreakdown, EstimateLineItem } from './types';
import { getRegionalMultiplier } from './marketPricingData';
import { RESOLVED_BASE_RATES as BASE_RATES, MIN_JOB_CHARGE } from './pricing/resolvedBaseRates';
import {
  STANDARD_ROOMS,
  CEILING_HEIGHTS,
  ITEM_SURFACE_AREAS,
  LABOR_COMPLEXITY,
  calculateExteriorSurface,
  estimateHouseLayout,
} from './surfaceAreaEngine';
import { isIsolatedDetailJob, TRIM_FEET_PER_ROOM } from './chatEstimator/details';
import { applyItemAnswers } from './chatEstimator/itemInterviews';

// ===== Main Estimate Calculation =====

/** How the cabinets' current finish changes the price of painting them (1 = already painted and in sound shape). */
const CABINET_FINISH_MULTIPLIER: Record<string, number> = { painted: 1.0, primed: 0.93, bare_wood: 1.18, stained: 1.25, laminate: 1.28 };
/** The same for trim and doors (stained wood already has its own prep line and condition factor when stained trim was spotted elsewhere, so it is not counted twice). */
const WOOD_FINISH_MULTIPLIER: Record<string, number> = { painted: 1.0, primed: 0.95, bare_wood: 1.15, stained: 1.3 };
const WOOD_FINISH_NOTE: Record<string, string> = { bare_wood: 'bare wood: sand + prime', stained: 'stained: degloss + prime', primed: 'pre-primed', painted: '' };
const woodFinishFactor = (finish: string, ctx: EstimatorContext): number => (ctx.hasStainedWood === 'yes' ? 1 : WOOD_FINISH_MULTIPLIER[finish] ?? 1);
const CABINET_FINISH_NOTE: Record<string, string> = { bare_wood: ', bare wood: sand + primer', stained: ', stained: degloss + stain-blocking primer', laminate: ', laminate: adhesion primer', primed: ', pre-primed', painted: '' };

/**
 * How the ceiling height changes the labor on the ceilings (and, by half as much, the walls): 8 ft is the base. Published cost guides price ceilings at about
 * $1 per sq ft at 8 to 9 ft, $1.50 at 10 to 12 ft and $2.50 at 12 to 18 ft (ladders or scaffolding, slower cutting in, more coats of reach), vaulted work
 * higher still. The wall AREA grows with the height separately (CEILING_HEIGHTS, 8 ft = 1).
 */
export const CEILING_HEIGHT_FACTOR: Record<string, number> = { standard: 1, nine_foot: 1.05, ten_plus: 1.25, twelve_plus: 1.6, vaulted_mixed: 2.0 };
/** Plain words for the height tiers, for the price line and the assumptions. */
export const CEILING_HEIGHT_LABEL: Record<string, string> = { standard: 'standard (8 ft)', nine_foot: '9 ft', ten_plus: '10 to 11 ft', twelve_plus: '12 ft or more', vaulted_mixed: 'vaulted or cathedral (16 ft and up)' };
/** Flat access charge per unit or home for ladders, planks, a tall extension or scaffolding on ceilings that high (cost guides put access at $0 to $1,000, about $400 on average for a vault). */
const CEILING_ACCESS_CHARGE: Record<string, number> = { twelve_plus: 300, vaulted_mixed: 600 };

/**
 * What each unit costs, against the price of the same rooms in one house, when a production crew paints many alike. The rates in this engine are what a homeowner
 * pays for one job: furniture to move, colours to talk over, a small crew. Apartment work is a different trade: empty units, the same layout again and again, spray
 * for the primer and finish coats, paint bought by the drum, and a crew that learns the unit. Contractors bid it by the unit, in the region of $1.50 to $3.00 per
 * square foot of floor for a full new-construction scope (primer, two finish coats, ceilings, trim and doors) in a high-wage market like San Diego, against $4 to $8 retail.
 */
export function repeatUnitFactor(units: number): number {
  return units >= 50 ? 0.33 : units >= 25 ? 0.44 : units >= 10 ? 0.55 : units >= 4 ? 0.70 : units >= 2 ? 0.88 : 1;
}

/**
 * Coats. A second coat takes only a fraction of the time once a surface has been prepped and coated, so a surface that gets ONE coat (the same color
 * going back on, or a refresher) is about 85% of the work and price of a full repaint, not 50%; spot work (a few touch ups next to real work) about 70%.
 * Exteriors stay at 100% unless the customer is specifically asking for a one-coat or refresher job.
 */
export const ONE_COAT_FACTOR = 0.85;
export const TOUCH_UP_FACTOR = 0.7;
/**
 * What kind of chair changes the work: a dining chair is the base; arms add surfaces and cutting-in, a rocker has the most spindles and curves, a bar stool
 * is simpler legs but still rungs, and an upholstered seat has to be masked or removed. (Estimates: published guides price "a chair" as one figure and say
 * only that multi-slat and complex joinery cost more.)
 */
export const CHAIR_KIND_FACTOR: Record<string, number> = { dining: 1, arm: 1.3, stool: 0.85, rocker: 1.4, upholstered: 1.15 };
/**
 * Cabinets. The door style, the condition and a color change all change the work (published guides name them as price drivers but give no percentages, so
 * these are estimates): shaker and raised panels have recessed panels and grooves to cut in and clean; heavy grain (oak) needs filling; chips, grease and dings need
 * repair first; going to a new color (or dark to light) needs extra coats.
 */
export const CABINET_STYLE_FACTOR: Record<string, number> = { slab: 1, shaker: 1.06, raised: 1.12, detailed: 1.18 };
export const CABINET_CONDITION_FACTOR: Record<string, number> = { good: 1, grain: 1.1, worn: 1.15 };

/**
 * Doors. A painter doing one door is paid for the trip and the set-up; doing a dozen in a house they are already painting is far cheaper per door. So: a
 * door-only job pays the full per-door rate (and the minimum job charge covers one or two), more doors earn a count discount, and doors that ride along with
 * other main work (walls, ceilings, cabinets, a house exterior) are cheaper again because the crew is already there.
 */
export function doorCountFactor(n: number): number {
  return n <= 2 ? 1 : n <= 5 ? 0.92 : n <= 10 ? 0.85 : n <= 20 ? 0.78 : 0.72;
}
export const DOOR_ON_SITE_FACTOR = 0.88;
/** Closets painted with the rooms around them: a closet is 20 to 60 square feet of wall and a shelf, no extra set-up (an estimate: no published figure). */
export const CLOSET_ON_SITE_FACTOR = 0.8;
const TIER_FACTOR = { full: 1, one_coat: ONE_COAT_FACTOR, touch_up: TOUCH_UP_FACTOR } as const;

/**
 * The share of the interior wall (or ceiling) area at each tier, from what the customer said room by room and the job's overall color answer
 * for every room they did not mention. A same-color job is a one-coat job; a vacant rental already carries its own turnover pricing, so it is
 * not discounted twice.
 */
export function interiorTreatmentBlend(ctx: EstimatorContext, rooms: string[], surface: 'wall' | 'ceiling'): { factor: number; fullShare: number; oneCoat: boolean; touchUp: boolean } {
  const turnover = ctx.propertyType === 'rental' && ctx.occupancy === 'vacant';
  const fallback: 'full' | 'one_coat' = ctx.interiorColorChange === 'same' && !turnover ? 'one_coat' : 'full';
  const treatments = ctx.roomTreatments ?? {};
  let total = 0;
  let weighted = 0;
  let full = 0;
  let oneCoat = false;
  let touchUp = false;
  for (const r of rooms) {
    const spec = STANDARD_ROOMS[r];
    const area = spec ? (surface === 'wall' ? spec.wallSqFt : spec.ceilingSqFt) : 0;
    if (area <= 0) continue;
    const tier = treatments[r] ?? fallback;
    total += area;
    weighted += area * TIER_FACTOR[tier];
    if (tier === 'full') full += area;
    else if (tier === 'one_coat') oneCoat = true;
    else touchUp = true;
  }
  if (total === 0) return { factor: TIER_FACTOR[fallback], fullShare: fallback === 'full' ? 1 : 0, oneCoat: fallback === 'one_coat', touchUp: false };
  return { factor: weighted / total, fullShare: full / total, oneCoat, touchUp };
}

/** Gutters that are not being painted still have to be masked and cut around along the whole roofline: this share of what painting them would cost (the labor part). */
const GUTTER_MASKING_SHARE = 0.4;

export function calculateEstimate(ctx: EstimatorContext): EstimateBreakdown {
  const lineItems: EstimateLineItem[] = [];
  let volumeEfficiencyUsed = 1;
  const sqft = ctx.squareFeet || estimateSqftFromBedrooms(ctx.bedroomCount) || 1500;
  const { multiplier: regionalMult } = getRegionalMultiplier(ctx.zipCode);
  const ceilingHeight = CEILING_HEIGHTS[ctx.ceilingHeight] || 8;

  // Main items and rooms the customer took off the price after seeing it (price editing).
  const off = (key: string) => ctx.excludedItems.includes(key);

  // Get room layout for surface area calculations
  const layout = getLayout(ctx, sqft);
  const fullLayout = ctx.excludedRooms.length > 0 ? getLayout({ ...ctx, excludedRooms: [] }, sqft) : layout;
  const roomFraction = getRoomFraction(ctx);
  // Share of the whole home's trim that's still in scope — scales a customer-given linear-foot figure when rooms come off.
  const trimShare = fullLayout.totalTrimLinFt > 0 ? layout.totalTrimLinFt / fullLayout.totalTrimLinFt : 1;
  const roomShare = fullLayout.rooms.length > 0 ? layout.rooms.length / fullLayout.rooms.length : 1;
  const roomGone = (r: string) => ctx.excludedRooms.includes(r);
  // A job that is only crown moulding, chair rail, wainscoting or baseboards is sized by the rooms it is in, not by the size of the house.
  const detailOnly = isIsolatedDetailJob(ctx);
  const detailFeet = detailOnly && ctx.detailRoomCount ? ctx.detailRoomCount * TRIM_FEET_PER_ROOM : null;
  const allBathsGone = fullLayout.rooms.filter((r) => r.startsWith('bathroom')).every(roomGone) && fullLayout.rooms.some((r) => r.startsWith('bathroom'));

  // Base labor complexity from project qualifiers
  const conditionMultiplier = getConditionMultiplier(ctx);

  // ===== INTERIOR =====
  if (ctx.projectType === 'interior' || ctx.projectType === 'both') {
    // taller ceilings may apply to only one room ("high ceilings in the living room")
    const tallShare = ctx.tallCeilingShare ?? 1;
    const heightRatio = 1 + (ceilingHeight / 8 - 1) * tallShare;
    const effectiveWallSqFt = Math.round(layout.totalWallSqFt * heightRatio * roomFraction);
    // Bigger scopes are cheaper per square foot (one mobilization, bulk paint, crew stays productive). Painting
    // a few rooms gets none of that, and neither does a job a customer trims down after seeing the price.
    const volEff = volumeEfficiency(effectiveWallSqFt);
    // Reaching tall ceilings (ladders, planks or a lift, slower cutting-in) adds labor beyond the extra wall area itself.
    const tallCeilingFactor = CEILING_HEIGHT_FACTOR[ctx.ceilingHeight] ?? 1;
    const heightNote = ctx.ceilingHeight !== 'standard' && CEILING_HEIGHT_LABEL[ctx.ceilingHeight] ? ` (${CEILING_HEIGHT_LABEL[ctx.ceilingHeight]} ceilings)` : '';
    const tallWallFactorRaw = 1 + (tallCeilingFactor - 1) / 2;
    const tallWallFactor = 1 + (tallWallFactorRaw - 1) * tallShare;
    volumeEfficiencyUsed = volEff;

    // Walls — rate varies by texture and condition
    if (ctx.interiorWalls !== 'no' && !off('walls')) {
      const wallRate = getWallRate(ctx);
      const textureMultiplier = ctx.wallTexture === 'heavy_texture' ? 1.15
        : ctx.wallTexture === 'textured' ? 1.05
        : 1.0;
      // Same color = usually a spot-prime + single-coat recoat, not a full
      // two-coat color change — the base wall rate assumes a standard
      // repaint, so give same-color jobs a modest efficiency discount
      // instead of charging identically to a real color change.
      // (the blend: 100% for a repaint, 85% for the same color or a refresher, 70% for touch ups, room by room)
      const wallBlend = interiorTreatmentBlend(ctx, layout.rooms, 'wall');
      const colorEfficiency = wallBlend.factor;
      const treatmentNote = wallBlend.oneCoat || wallBlend.touchUp ? ` (${[wallBlend.oneCoat ? 'same-color rooms, one coat' : '', wallBlend.touchUp ? 'touch-up rooms' : ''].filter(Boolean).join(', ')})` : '';
      lineItems.push({
        category: 'Interior',
        description: `Interior Walls${heightNote}${treatmentNote}`,
        amount: effectiveWallSqFt * wallRate * textureMultiplier * colorEfficiency * regionalMult * conditionMultiplier * volEff * tallWallFactor,
        key: 'walls',
      });
    }

    // Accent walls
    if (ctx.accentWalls === 'yes' && !off('accent_walls')) {
      // One accent wall is about 130 sq ft (a 13 ft wall at 10 ft with openings out). A bare "accent walls"
      // with no count is one per bedroom-sized space, never more than 15% of all the wall area.
      const count = ctx.accentWallCount || 1;
      const accentSqFt = Math.min(Math.round(effectiveWallSqFt * 0.15), count * 130);
      lineItems.push({
        category: 'Interior',
        description: count > 1 ? `Accent Walls (${count})` : 'Accent Wall',
        // a separate color means its own setup and extra cut-in along the neighbouring walls
        amount: Math.max(accentSqFt * BASE_RATES.specialty.accent_wall_per_sqft, count * 90) * regionalMult,
        key: 'accent_walls',
      });
    }

    // Ceilings
    if (ctx.interiorCeilings === 'yes' && !off('ceilings')) {
      const ceilingSqFt = Math.round(layout.totalCeilingSqFt * roomFraction);
      const ceilingRate = getCeilingRate(ctx);
      lineItems.push({
        category: 'Interior',
        description: `Ceilings${heightNote}`,
        amount: ceilingSqFt * ceilingRate * regionalMult * volEff * (ctx.ceilingType === 'vaulted' ? 1 : 1 + (tallCeilingFactor - 1) * tallShare) * interiorTreatmentBlend(ctx, layout.rooms, 'ceiling').factor,
        key: 'ceilings',
      });
      // A ceiling going to a new color (or dark to light) needs an extra coat even when the walls stay the same color.
      if (ctx.ceilingColorChange === 'different' || ctx.ceilingColorChange === 'dramatic') {
        lineItems.push({
          category: 'Interior',
          description: ctx.ceilingColorChange === 'dramatic' ? 'Ceiling Color Change (dark to light, extra coats)' : 'Ceiling Color Change (extra coat)',
          amount: ceilingSqFt * ceilingRate * (ctx.ceilingColorChange === 'dramatic' ? 0.5 : 0.3) * regionalMult * volEff,
        });
      }
    }

    // Trim & Baseboards
    if (ctx.interiorTrim === 'yes' && !off('trim')) {
      const trimLinFt = ctx.trimLinearFeet ? Math.round(ctx.trimLinearFeet * trimShare) : detailFeet ?? Math.round(layout.totalTrimLinFt * roomFraction);
      const trimRate = getTrimRate(ctx);
      const trimCond = ctx.trimCondition || (ctx.projectCondition === 'new_construction' ? 'new' : 'existing_good');
      lineItems.push({
        category: 'Interior',
        description: `Trim & Baseboards${ctx.trimLinearFeet ? ` (${trimLinFt} lin ft)` : ''}${WOOD_FINISH_NOTE[ctx.trimFinish] ? ` (${WOOD_FINISH_NOTE[ctx.trimFinish]})` : ''}`,
        amount: trimLinFt * trimRate * regionalMult * conditionMultiplier * volEff * woodFinishFactor(ctx.trimFinish, ctx),
        key: 'trim',
      });

      // New trim prep: caulking, nail holes, prime coat
      if (trimCond === 'new' || trimCond === 'mixed') {
        const newTrimFraction = trimCond === 'mixed' ? 0.5 : 1.0;
        const caulkFillLinFt = Math.round(trimLinFt * newTrimFraction);
        lineItems.push({
          category: 'Prep Work',
          description: `Trim Prep — Caulk & Fill Nail Holes (${caulkFillLinFt} lin ft)`,
          amount: caulkFillLinFt * (BASE_RATES.prep.caulking_per_linft + 0.50) * regionalMult,
        });
      }

      // Existing fair trim: sanding/degloss prep
      if (trimCond === 'existing_fair') {
        lineItems.push({
          category: 'Prep Work',
          description: 'Trim Prep — Sand & Degloss',
          amount: trimLinFt * ITEM_SURFACE_AREAS.trim.baseboard_3in.sqftPerLinFt * BASE_RATES.prep.sanding_degloss_per_sqft * regionalMult,
        });
      }
    }

    // Crown molding
    if (ctx.crownMolding === 'yes' && !off('crown')) {
      // Crown runs perimeter of rooms, ~80% of baseboard length (unless the customer gave the footage)
      const crownLinFt = ctx.crownLinearFeet ? Math.round(ctx.crownLinearFeet * trimShare) : detailFeet ?? Math.round(layout.totalTrimLinFt * roomFraction * 0.8);
      lineItems.push({
        category: 'Interior',
        description: `${ctx.crownLinearFeet ? `Crown Molding (${crownLinFt} lin ft)` : 'Crown Molding'}${heightNote}`,
        amount: crownLinFt * BASE_RATES.trim.crown_molding * regionalMult * (1 + (tallCeilingFactor - 1) * 0.7 * tallShare), // reaching crown at height costs more
        key: 'crown',
      });
    }

    // Chair rail: the horizontal moulding about 3 ft up the wall, priced by the linear foot (about 80% of the baseboard run unless the customer gave the footage)
    if (ctx.chairRail === 'yes' && !off('chair_rail')) {
      const railFt = ctx.chairRailLinearFeet ? Math.round(ctx.chairRailLinearFeet * trimShare) : detailFeet ?? Math.round(layout.totalTrimLinFt * roomFraction * 0.8);
      lineItems.push({
        category: 'Interior',
        description: ctx.chairRailLinearFeet ? `Chair Rail (${railFt} lin ft)` : 'Chair Rail',
        amount: railFt * BASE_RATES.trim.chair_rail * regionalMult,
        key: 'chair_rail',
      });
    }

    // Wainscoting
    if (ctx.wainscoting === 'yes' && !off('wainscoting')) {
      // Wainscoting: ~30% of wall area, lower 3ft
      const wainscotSqFt = ctx.wainscotSqft ? Math.round(ctx.wainscotSqft * trimShare) : detailFeet ? Math.round(detailFeet * 3) : Math.round(effectiveWallSqFt * 0.15); // 3 ft high along the wall when only the rooms are known
      lineItems.push({
        category: 'Interior',
        description: ctx.wainscotSqft ? `Wainscoting / Paneling (${wainscotSqFt} sq ft)` : 'Wainscoting / Paneling',
        amount: wainscotSqFt * BASE_RATES.trim.wainscoting_per_sqft * regionalMult,
        key: 'wainscoting',
      });
    }

    // Doors — material affects prep and rate
    if (ctx.interiorDoors !== 'none' && !off('doors')) {
      const doorCount = ctx.doorCount || Math.round(layout.totalDoors * roomFraction);
      const doorTypes = ctx.doorTypes.length > 0 ? ctx.doorTypes : ['standard'];
      // Metal/fiberglass doors: smoother surface, less prep, ~15% less labor
      // Wood doors: standard rate. Mixed: split the difference
      const materialFactor = ctx.doorMaterial === 'metal' || ctx.doorMaterial === 'fiberglass' ? 0.85
        : ctx.doorMaterial === 'mixed' ? 0.92
        : 1.0;
      // (the job has other main work: walls, ceilings or cabinets: the crew is already there)
      const doorsRideAlong = ctx.interiorWalls !== 'no' || ctx.interiorCeilings === 'yes' || ctx.cabinets !== 'none';
      let doorTotal = 0;

      for (const type of doorTypes) {
        const countForType = Math.ceil(doorCount / doorTypes.length);
        const rate = getDoorRate(type);
        doorTotal += countForType * rate;
      }

      lineItems.push({
        category: 'Interior',
        description: `Interior Doors (${doorCount})${WOOD_FINISH_NOTE[ctx.doorFinish] ? ` (${WOOD_FINISH_NOTE[ctx.doorFinish]})` : ''}`,
        // (no wall-area volume discount here: doors have their own, by count and by whether the crew is already on site)
        amount: doorTotal * materialFactor * regionalMult * conditionMultiplier * doorCountFactor(doorCount) * (doorsRideAlong ? DOOR_ON_SITE_FACTOR : 1) * woodFinishFactor(ctx.doorFinish, ctx),
        key: 'doors',
      });

      // Door frames
      if (ctx.doorFrames === 'yes') {
        lineItems.push({
          category: 'Interior',
          description: 'Door Frames & Casings',
          amount: doorCount * BASE_RATES.doors.door_frame * regionalMult,
          key: 'door_frames',
        });
      }
    }

    // Windows
    if (ctx.interiorWindows !== 'none' && !off('windows')) {
      const winCount = ctx.windowCount || Math.round(layout.totalWindows * roomFraction);
      const winTypes = ctx.windowTypes.length > 0 ? ctx.windowTypes : ['single'];
      let winTotal = 0;

      for (const type of winTypes) {
        const countForType = Math.ceil(winCount / winTypes.length);
        const rate = getWindowRate(type);
        winTotal += countForType * rate;
      }

      lineItems.push({
        category: 'Interior',
        description: `Window Frames/Sills (${winCount})`,
        amount: winTotal * regionalMult * volEff,
        key: 'windows',
      });
    }

    // Cabinets — scope (fronts vs inside too) and stained wood affects pricing
    if (ctx.cabinets !== 'none') {
      // "bathroom"/"laundry" cabinets with no location list are that room's cabinets, not a kitchen.
      const inferred = ctx.cabinets === 'bathroom' || ctx.cabinets === 'laundry' ? [ctx.cabinets] : ['kitchen'];
      const locations = (ctx.cabinetLocations.length > 0 ? ctx.cabinetLocations : inferred).filter(
        (l) => !off(`cabinets:${l}`) && !(l === 'kitchen' && roomGone('kitchen')) && !(l === 'bathroom' && allBathsGone) && !(l === 'laundry' && roomGone('laundry')),
      );
      // The finish they have now sets the prep: painted is the base case (clean, scuff-sand, bonding primer); bare wood needs sanding and a full primer coat
      // (more if the grain is open, as in oak); stained or varnished wood must be deglossed and sealed with a stain-blocking primer; factory-primed needs the least;
      // laminate and thermofoil need a special adhesion primer and slower, careful work. When it isn't known, stained trim elsewhere stands in as before.
      const finishMultiplier = CABINET_FINISH_MULTIPLIER[ctx.cabinetFinish];
      const cabinetComplexity = finishMultiplier ?? (ctx.hasStainedWood === 'yes' ? LABOR_COMPLEXITY.cabinet_refinish : 1.0);
      const finishNote = CABINET_FINISH_NOTE[ctx.cabinetFinish] ?? '';
      // Painting inside cabinets adds 40-60% (more surfaces, tighter access, more coats)
      const scopeMultiplier = ctx.cabinetScope === 'inside_too' ? 1.50 : 1.0;
      const cabinetDetailFactor = (CABINET_STYLE_FACTOR[ctx.cabinetStyle ?? ''] ?? 1) * (CABINET_CONDITION_FACTOR[ctx.cabinetCondition ?? ''] ?? 1) * (ctx.interiorColorChange === 'dramatic' ? 1.2 : ctx.interiorColorChange === 'different' ? 1.1 : 1);
      const detailNote = [ctx.cabinetStyle && ctx.cabinetStyle !== 'slab' ? ctx.cabinetStyle + ' doors' : '', ctx.cabinetCondition === 'grain' ? 'grain filling' : ctx.cabinetCondition === 'worn' ? 'repairs first' : '', ctx.interiorColorChange === 'dramatic' ? 'dark to light, extra coats' : ctx.interiorColorChange === 'different' ? 'new color, extra coat' : ''].filter(Boolean).join(', ');
      for (const loc of locations) {
        // a customer-given door/drawer count prices the kitchen by the piece ($70-125 a door, drawer fronts about
        // half) plus the fixed removal, degloss and masking time; otherwise by kitchen size
        const rate = loc === 'kitchen' && ctx.cabinetDoorCount
          ? ctx.cabinetDoorCount * BASE_RATES.cabinets.per_door + BASE_RATES.cabinets.kitchen_setup
          : getCabinetRate(loc, sqft);
        const desc = ctx.cabinetScope === 'inside_too'
          ? `${capitalize(loc)} Cabinets (inside + out${finishNote})`
          : `${capitalize(loc)} Cabinets${finishNote ? ` (${finishNote.replace(/^, /, '')})` : ''}`;
        lineItems.push({
          category: 'Interior',
          description: detailNote ? `${desc} (${detailNote})` : desc,
          // spraying (masking, set-up, a smooth factory-like finish) costs more than brushing and rolling
          amount: rate * scopeMultiplier * regionalMult * cabinetComplexity * (ctx.cabinetMethod === 'sprayed' ? 1.2 : 1) * cabinetDetailFactor,
          key: `cabinets:${loc}`,
        });
      }
    }

    // Closets — shelving level affects pricing
    const closetStart = lineItems.length;
    if (ctx.closets !== 'none' && !off('closets')) {
      const closetCount = ctx.closetCount || Math.round(layout.totalClosets * roomFraction) || 2;
      // Shelving add-on per closet
      const shelvingAdd = ctx.closetShelving === 'extensive' ? 250
        : ctx.closetShelving === 'built_in' ? 150
        : ctx.closetShelving === 'wire' ? 35 // just masking cost
        : ctx.closetShelving === 'single' ? 60 // one shelf and a rod
        : 0;

      const kinds = ctx.closetKinds;
      const kindsTotal = kinds ? (kinds.reach ?? 0) + (kinds.small ?? 0) + (kinds.walkin ?? 0) + (kinds.large ?? 0) : 0;
      if (kinds && kindsTotal > 0) {
        // each kind of closet is its own amount of wall, ceiling, shelving and cutting in
        const add = (n: number | undefined, label: string, rate: number, shelving: number) => {
          if (!n) return;
          lineItems.push({ category: 'Interior', description: `${label} (${n})${shelving ? ' + shelving' : ''}`, amount: n * (rate + shelving) * regionalMult, key: 'closets' });
        };
        add(kinds.reach, 'Standard Closets', BASE_RATES.closets.standard, shelvingAdd);
        add(kinds.small, 'Small Closets (coat, linen, pantry)', BASE_RATES.closets.small, shelvingAdd * 0.5);
        add(kinds.walkin, 'Walk-in Closets', BASE_RATES.closets.walkin_small, shelvingAdd * 1.5);
        add(kinds.large, 'Large Walk-in Closets', BASE_RATES.closets.walkin_large, shelvingAdd * 2);
      } else if (ctx.closets === 'standard') {
        lineItems.push({
          category: 'Interior',
          description: `Closets (${closetCount})${shelvingAdd ? ' + shelving' : ''}`,
          amount: closetCount * (BASE_RATES.closets.standard + shelvingAdd) * regionalMult,
          key: 'closets',
        });
      } else if (ctx.closets === 'walkin') {
        lineItems.push({
          category: 'Interior',
          description: `Walk-in Closets (${closetCount})${shelvingAdd ? ' + shelving' : ''}`,
          amount: closetCount * (BASE_RATES.closets.walkin_small + shelvingAdd * 1.5) * regionalMult,
          key: 'closets',
        });
      } else if (ctx.closets === 'both') {
        const half = Math.ceil(closetCount / 2);
        lineItems.push({
          category: 'Interior',
          description: `Standard Closets (${half})${shelvingAdd ? ' + shelving' : ''}`,
          amount: half * (BASE_RATES.closets.standard + shelvingAdd) * regionalMult,
        });
        lineItems.push({
          category: 'Interior',
          description: `Walk-in Closets (${closetCount - half})${shelvingAdd ? ' + shelving' : ''}`,
          amount: (closetCount - half) * (BASE_RATES.closets.walkin_small + shelvingAdd * 1.5) * regionalMult,
        });
      }
    }

    // A closet painted along with the rooms (the crew is already there, the walls are the same paint) costs less than a closet painted on its own trip
    if (ctx.interiorWalls !== 'no' || ctx.interiorCeilings === 'yes') {
      for (let i = closetStart; i < lineItems.length; i++) if (lineItems[i].key === 'closets' || /Closets/.test(lineItems[i].description)) lineItems[i] = { ...lineItems[i], amount: lineItems[i].amount * CLOSET_ON_SITE_FACTOR };
    }

    // Stairways — railing material affects pricing (wrought iron is very labor-intensive)
    if (ctx.stairways === 'yes' && !off('stairs')) {
      const stairCount = ctx.stairwayCount || 1;
      let stairTotal = 0;
      // Wrought iron railings: intricate detail work, ~40% more labor
      const railingMaterialFactor = ctx.interiorRailingMaterial === 'wrought_iron' ? 1.4
        : ctx.interiorRailingMaterial === 'metal' ? 1.1
        : 1.0;

      if (ctx.stairwayDetails === 'railings_only') {
        // railing and balusters alone: about 14 ft for a standard flight unless the customer gave the length
        const railFt = ctx.stairRailFeet || 14 * stairCount;
        const rate = ctx.railingType === 'spindles' || ctx.railingType === 'both' ? BASE_RATES.stairs.railing_spindles_per_ft : BASE_RATES.stairs.railing_simple_per_ft;
        stairTotal = railFt * rate * railingMaterialFactor;
      } else if (ctx.stairwayDetails === 'walls_only' || !ctx.stairwayDetails) {
        stairTotal = stairCount * BASE_RATES.stairs.walls_one_flight;
      } else if (ctx.stairwayDetails === 'walls_and_railings') {
        const railingCost = BASE_RATES.stairs.railing_simple_per_ft * 12 * railingMaterialFactor;
        stairTotal = stairCount * (BASE_RATES.stairs.walls_one_flight + railingCost);
      } else if (ctx.stairwayDetails === 'full') {
        const railingCost = BASE_RATES.stairs.railing_spindles_per_ft * 12 * railingMaterialFactor;
        stairTotal = stairCount * (
          BASE_RATES.stairs.walls_one_flight +
          railingCost +
          BASE_RATES.stairs.risers_per_step * 13 +
          BASE_RATES.stairs.stringers_per_flight
        );
      }

      lineItems.push({
        category: 'Interior',
        description: `${ctx.stairwayDetails === 'railings_only' ? 'Stair Railing' : 'Stairways'} (${ctx.stairwayDetails === 'railings_only' ? `${ctx.stairRailFeet || 14 * stairCount} ft` : stairCount})${ctx.interiorRailingMaterial === 'wrought_iron' ? ' — wrought iron detail' : ''}`,
        amount: stairTotal * regionalMult,
        key: 'stairs',
      });
    }

    // Interior shutters
    if (ctx.interiorShutters === 'yes' && !off('interior_shutters')) {
      const shutterCount = ctx.interiorShutterCount || Math.round(layout.totalWindows * roomFraction * 0.5) || 6;
      lineItems.push({
        category: 'Interior',
        description: ctx.interiorShutterCount ? `Interior Shutters (${shutterCount})` : `Interior Shutters (~${shutterCount})`,
        amount: shutterCount * BASE_RATES.specialty.shutter_interior * regionalMult,
        key: 'interior_shutters',
      });
    }

    // ===== SPECIALTY SERVICES =====

    // Fireplace
    if (ctx.specialtyServices.includes('fireplace') && !off('fireplace')) {
      const fpCount = ctx.fireplaceCount || 1;
      let fpRate = BASE_RATES.specialty.fireplace_full;
      switch (ctx.fireplaceType) {
        case 'brick_paint': fpRate = BASE_RATES.specialty.fireplace_brick_paint; break;
        case 'brick_whitewash': fpRate = BASE_RATES.specialty.fireplace_brick_whitewash; break;
        case 'stone': fpRate = BASE_RATES.specialty.fireplace_stone; break;
        case 'mantel_only': fpRate = BASE_RATES.specialty.fireplace_mantel; break;
        case 'full': fpRate = BASE_RATES.specialty.fireplace_full; break;
      }
      lineItems.push({
        category: 'Specialty',
        description: `Fireplace (${ctx.fireplaceType || 'full'})`,
        amount: fpCount * fpRate * regionalMult,
        key: 'fireplace',
      });
    }

    // Exposed Beams
    if (ctx.specialtyServices.includes('beams') && !off('beams')) {
      const beamFt = ctx.beamLinearFeet || 40;
      const beamRate = ctx.beamLocation === 'vaulted'
        ? BASE_RATES.specialty.beam_per_linft_vaulted
        : BASE_RATES.specialty.beam_per_linft;
      lineItems.push({
        category: 'Specialty',
        description: `Exposed Beams (${beamFt} lin ft)`,
        amount: beamFt * beamRate * regionalMult,
        key: 'beams',
      });
    }

    // Built-ins
    if (ctx.specialtyServices.includes('built_ins') && !off('built_ins')) {
      const count = ctx.builtInCount || 2;
      lineItems.push({
        category: 'Specialty',
        description: `Built-in Shelving/Bookcases (${count})`,
        amount: count * BASE_RATES.specialty.bookcase_small * regionalMult,
        key: 'built_ins',
      });
    }

    // Epoxy Floor
    if (ctx.specialtyServices.includes('epoxy') && !off('epoxy')) {
      const garageSqft = ctx.epoxyGarageSqft || Math.round(sqft * 0.15);
      const epoxyRate = ctx.epoxyType === 'full_system'
        ? BASE_RATES.specialty.epoxy_garage_per_sqft
        : BASE_RATES.specialty.epoxy_garage_basic_per_sqft;
      lineItems.push({
        category: 'Specialty',
        description: `Epoxy Garage Floor (${garageSqft} sqft)`,
        amount: garageSqft * epoxyRate * regionalMult,
        key: 'epoxy',
      });
    }

    // Brick/Stone (interior)
    if (ctx.specialtyServices.includes('brick') && !off('brick')) {
      const brickSqft = ctx.brickSqft || 100;
      const brickRate = ctx.brickTreatment === 'whitewash'
        ? BASE_RATES.specialty.whitewash_brick_per_sqft
        : BASE_RATES.specialty.paint_brick_per_sqft;
      lineItems.push({
        category: 'Specialty',
        description: `${ctx.brickTreatment === 'whitewash' ? 'Whitewash' : 'Paint'} Brick/Stone (${brickSqft} sqft)`,
        amount: brickSqft * brickRate * regionalMult,
        key: 'brick',
      });
    }

    // Color change surcharge — scope-aware. Defaults to the whole space
    // when the customer hasn't refined it (colorChangeScope unset — most
    // jobs really are one color change, whole space). Skipped entirely when
    // scoped to an accent wall, since that's already priced as its own line
    // item above (double-billing the same "different color" callout
    // otherwise). Reduced proportionally when specific rooms are staying
    // the original color.
    if (ctx.interiorColorChange === 'different' && ctx.accentWalls !== 'yes' && ctx.interiorWalls !== 'no' && !off('walls')) {
      const totalRooms = layout.rooms.length || 1;
      const excluded = Math.min(ctx.colorChangeExcludedRoomCount ?? 0, totalRooms - 1);
      const scopeFraction =
        (ctx.colorChangeScope === 'most_of_house' || ctx.colorChangeScope === 'some_rooms') && excluded > 0
          ? Math.max(0, (totalRooms - excluded) / totalRooms)
          : 1; // whole_house, multiple_colors, or unset (default assumption)
      // said room by room: only the rooms that are being repainted (not the same-color or touch-up ones) get the extra coat
      const treatedShare = ctx.roomTreatments && Object.keys(ctx.roomTreatments).length > 0 ? interiorTreatmentBlend(ctx, layout.rooms, 'wall').fullShare : 1;
      // the same extra-coat allowance as the outside (a plain color change); dark-to-light has its own, larger multiplier
      const extraCoatSqFt = effectiveWallSqFt * (LABOR_COMPLEXITY.different_color - 1) * scopeFraction * treatedShare;
      lineItems.push({
        category: 'Interior',
        description: excluded > 0
          ? `Color Change (extra coat, ${excluded} room${excluded === 1 ? '' : 's'} excluded)`
          : 'Color Change (extra coat)',
        amount: extraCoatSqFt * BASE_RATES.interior.walls_repaint * regionalMult * volEff,
      });
    }

    // Multiple distinct colors mean more cutting-in and taping between
    // colors than a single uniform color change — a per-extra-color
    // surcharge on top of the base color-change line above. Only kicks in
    // past 2 colors, and capped so an unusually high count can't run away.
    const colorsLeft = ctx.colorCount ? Math.max(2, Math.round(ctx.colorCount * roomShare)) : 0;
    if (ctx.colorChangeScope === 'multiple_colors' && colorsLeft > 2 && ctx.interiorWalls !== 'no' && !off('walls')) {
      const extraColors = Math.min(colorsLeft - 2, 8);
      // each extra color: its own gallon, roller and set-up plus taping between colors. Guides put an extra color
      // at about $100-200; the area-based figure scales the same cost with the size of the home. Blend the two.
      const flat = extraColors * 140;
      const byArea = extraColors * 0.05 * effectiveWallSqFt * BASE_RATES.interior.walls_repaint;
      lineItems.push({
        category: 'Interior',
        description: `Multi-Color Cut-In (${colorsLeft} colors)`,
        amount: ((flat + byArea) / 2) * regionalMult,
      });
    }
  }

  // Furniture (indoor pieces, or patio sets on an exterior-only job)
  const furnitureList = ctx.chairCount ? [...ctx.furnitureItems.filter((i) => i !== 'chair'), ...Array.from({ length: ctx.chairCount }, () => 'chair')] : ctx.furnitureItems;
  if (ctx.specialtyServices.includes('furniture') && furnitureList.length > 0 && !off('furniture')) {
    let furnitureTotal = 0;
    for (const item of furnitureList) {
      const key = `furniture_${item}` as keyof typeof BASE_RATES.specialty;
      const rate = BASE_RATES.specialty[key] || BASE_RATES.specialty.furniture_cabinet;
      const kindFactor = item === 'chair' ? CHAIR_KIND_FACTOR[ctx.chairKind ?? 'dining'] ?? 1 : 1;
      furnitureTotal += (typeof rate === 'number' ? rate : 375) * kindFactor;
    }
    // What is done to the pieces: refreshing a stain needs sanding, stain and clear coats; stripping back to bare wood is the most work;
    // sanding on top of a repaint, and metal (rust treatment, bonding primer), each add to it. A plain repaint is the base rate.
    const treatmentFactor = ctx.furnitureTreatment === 'strip_refinish' ? 1.6 : ctx.furnitureTreatment === 'restain' ? 1.25 : 1;
    const sandingFactor = ctx.furnitureSanding && ctx.furnitureTreatment !== 'strip_refinish' ? 1.15 : 1;
    const materialFactor = ctx.furnitureMaterial === 'metal' ? 1.15 : 1;
    furnitureTotal *= treatmentFactor * sandingFactor * materialFactor;
    const treatmentLabel = ctx.furnitureTreatment === 'strip_refinish' ? ', stripped and refinished' : ctx.furnitureTreatment === 'restain' ? ', restained' : ctx.furnitureSanding ? ', sanded' : '';
    lineItems.push({
      category: 'Specialty',
      description: `Furniture Painting (${furnitureList.length} piece${furnitureList.length === 1 ? '' : 's'}${treatmentLabel})`,
      amount: furnitureTotal * regionalMult,
      key: 'furniture',
    });
  }

  // Tall ceilings need ladders, planks or scaffolding set up in each home, whatever the area.
  if ((ctx.projectType === 'interior' || ctx.projectType === 'both') && CEILING_ACCESS_CHARGE[ctx.ceilingHeight] && (ctx.interiorCeilings === 'yes' || ctx.interiorWalls !== 'no' || ctx.crownMolding === 'yes') && !off('ceiling_access')) {
    lineItems.push({
      category: 'Interior',
      description: `Ladder / Scaffold Access for ${CEILING_HEIGHT_LABEL[ctx.ceilingHeight]} Ceilings`,
      amount: CEILING_ACCESS_CHARGE[ctx.ceilingHeight] * regionalMult * (ctx.tallCeilingShare ?? 1),
      key: 'ceiling_access',
    });
  }

  // Multi-unit property, inside: everything above was priced for ONE typical unit. Each unit repeats it, a little cheaper each time (identical layouts,
  // one set-up, bulk paint), and the common areas (hallways, stairwells, lobby, laundry) are extra scope on top.
  const unitsPainted = ctx.propertyType === 'multi_unit' && (ctx.projectType === 'interior' || ctx.projectType === 'both') && ctx.unitCount && ctx.unitCount > 0 ? ctx.unitCount : 0;
  if (unitsPainted > 0 && !off('units')) {
    if (ctx.commonAreas === 'yes' && !off('common_areas')) {
      // about 70 sq ft of corridor, stairwell and lobby wall and ceiling per unit unless the customer gave the area; more protection and access work than a room
      const commonSqft = ctx.commonAreaSqft ?? Math.round(unitsPainted * 70);
      lineItems.push({
        category: 'Interior',
        description: `Common Areas: hallways, stairwells, lobby (${commonSqft} sq ft)`,
        amount: commonSqft * getWallRate(ctx) * 1.15 * regionalMult,
        key: 'common_areas',
      });
    }
  }

  // ===== EXTERIOR =====
  const bodyPainted = ctx.exteriorBody !== 'no' && !off('ext_body');
  // An ornate style (Victorian, Tudor, Cape Cod, Art Deco, Frank Lloyd Wright and the like) means more cutting-in
  // around detail, more color breaks and more surface than a plain ranch or an average two-story — a straightforward
  // "normal house" (ranch, rambler, one-story, two-story) stays at the standard rate.
  const houseStyleFactor = ctx.houseStyle === 'ornate' ? 1.25 : 1;
  // Bare wood trim needs scraping, caulking and spot-priming before it'll take paint; factory-finished aluminum or
  // vinyl trim needs very little prep. '' (never asked, or genuinely unsure) is priced as wood, the most common case.
  const trimMaterialFactor =
    ctx.trimMaterial === 'aluminum' || ctx.trimMaterial === 'vinyl' ? 0.85 : ctx.trimMaterial === 'stucco' ? 1 : 1.15;
  if (ctx.projectType === 'exterior' || ctx.projectType === 'both') {
    // Several buildings: the same total floor area spread over more footprints has more wall around it (and gutters, trim and windows with it).
    const buildings = ctx.propertyType === 'multi_unit' && ctx.buildingCount && ctx.buildingCount > 1 ? ctx.buildingCount : 1;
    const one = calculateExteriorSurface(sqft / buildings, ctx.stories || 1, ctx.sidingType);
    const extSurface = buildings === 1 ? one : {
      ...one,
      wallSqFt: one.wallSqFt * buildings,
      trimLinFt: one.trimLinFt * buildings,
      soffitSqFt: one.soffitSqFt * buildings,
      gutterLinFt: one.gutterLinFt * buildings,
      windowTrimCount: one.windowTrimCount * buildings,
    };

    // Siding / body
    const sidingRate = getSidingRate(ctx.sidingType);
    const extWallArea = ctx.exteriorScope === 'partial'
      ? Math.round(extSurface.wallSqFt * 0.5)
      : extSurface.wallSqFt;
    if (bodyPainted) lineItems.push({
      category: 'Exterior',
      description: `Exterior Body / Siding${ctx.houseStyle === 'ornate' ? ' (detailed architectural style)' : ''}`,
      amount: extWallArea * sidingRate * regionalMult * conditionMultiplier * houseStyleFactor,
      key: 'ext_body',
    });

    // Stucco condition add-ons
    if (!bodyPainted) {
      // only the house features the customer listed are painted: no stucco work
    } else if (ctx.stuccoCondition === 'new_stucco') {
      // New stucco needs primer/sealer before paint
      lineItems.push({
        category: 'Prep Work',
        description: 'New Stucco Primer/Sealer',
        amount: extWallArea * BASE_RATES.prep.prime_new_drywall_per_sqft * 1.2 * regionalMult,
      });
    } else if (ctx.stuccoCondition === 'needs_repair') {
      // Stucco patching/repair
      lineItems.push({
        category: 'Prep Work',
        description: 'Stucco Repair & Patching',
        amount: extWallArea * BASE_RATES.prep.texture_repair_per_sqft * 0.15 * regionalMult, // ~15% of wall needs patching
      });
    }

    // Trim, fascia, soffits and eaves are one item: the boards around the roofline and the underside of the overhang
    if ((ctx.exteriorTrim === 'yes' || ctx.soffitsEaves === 'yes') && !off('ext_trim')) {
      const trimPart = ctx.exteriorTrim === 'yes' ? extSurface.trimLinFt * BASE_RATES.exterior.fascia_per_linft : 0;
      const soffitPart = ctx.soffitsEaves === 'yes' ? extSurface.soffitSqFt * BASE_RATES.exterior.soffit_per_sqft : 0;
      const trimMaterialNote = ctx.trimMaterial === 'aluminum' || ctx.trimMaterial === 'vinyl' ? ' (aluminum/vinyl trim)' : ctx.trimMaterial === 'wood' ? ' (wood trim)' : '';
      lineItems.push({
        category: 'Exterior',
        description: `Trim, Fascia, Soffits & Eaves${ctx.houseStyle === 'ornate' ? ' (detailed architectural style)' : ''}${trimMaterialNote}${ctx.exteriorSides && ctx.exteriorSides < 4 ? ` (${ctx.exteriorSides} side${ctx.exteriorSides === 1 ? '' : 's'} of the house)` : ''}`,
        amount: (trimPart + soffitPart) * regionalMult * houseStyleFactor * trimMaterialFactor * (ctx.exteriorSides && ctx.exteriorSides < 4 ? ctx.exteriorSides / 4 : 1),
        key: 'ext_trim',
      });
    }

    // Shutters
    if (ctx.exteriorShutters === 'yes' && !off('ext_shutters')) {
      const shutterCount = ctx.exteriorShutterCount || 8;
      lineItems.push({
        category: 'Exterior',
        description: `Exterior Shutters (${shutterCount})`,
        amount: shutterCount * BASE_RATES.specialty.shutter_exterior * regionalMult,
        key: 'ext_shutters',
      });
    }

    // Garage and entry doors ride along with a house exterior the crew is already painting: cheaper than a trip just for the door (see DOOR_ON_SITE_FACTOR)
    const extDoorFactor = bodyPainted ? DOOR_ON_SITE_FACTOR : 1;
    // Garage door
    if (off('garage_door')) {
      // taken off the price
    } else if (ctx.garageDoor === 'single') {
      lineItems.push({ category: 'Exterior', description: 'Garage Door (Single)', amount: BASE_RATES.doors.garage_single * regionalMult * extDoorFactor, key: 'garage_door' });
    } else if (ctx.garageDoor === 'double') {
      lineItems.push({ category: 'Exterior', description: 'Garage Door (Double)', amount: BASE_RATES.doors.garage_double * regionalMult * extDoorFactor, key: 'garage_door' });
    }

    // Entry door
    if (ctx.entryDoor === 'yes' && !off('entry_door')) {
      lineItems.push({ category: 'Exterior', description: 'Entry Door', amount: BASE_RATES.doors.entry_door * regionalMult * extDoorFactor, key: 'entry_door' });
    }

    // Railings — material drives prep (metal needs rust treatment + primer)
    if (ctx.railings === 'yes' && !off('railings')) {
      const railingFt = ctx.stairRailFeet || Math.round(Math.sqrt(sqft / (ctx.stories || 1)) * 0.3) || 20;
      // Metal railings need rust treatment, ~20% more expensive than wood
      // Composite/vinyl railings are cheaper (less prep)
      const materialMult = ctx.exteriorRailingMaterial === 'metal' ? 1.20
        : ctx.exteriorRailingMaterial === 'composite' ? 0.80
        : ctx.exteriorRailingMaterial === 'cable' ? 0.60 // just paint the posts
        : 1.0;

      switch (ctx.railingType) {
        case 'simple':
          lineItems.push({
            category: 'Exterior',
            description: `Railings (Simple${ctx.exteriorRailingMaterial === 'metal' ? ', metal' : ''})`,
            amount: railingFt * BASE_RATES.exterior.railing_simple_per_linft * materialMult * regionalMult,
            key: 'railings',
          });
          break;
        case 'spindles':
          lineItems.push({
            category: 'Exterior',
            description: `Railings (Spindles${ctx.exteriorRailingMaterial === 'metal' ? ', metal' : ''})`,
            amount: railingFt * BASE_RATES.exterior.railing_spindle_per_linft * materialMult * regionalMult,
            key: 'railings',
          });
          break;
        case 'both':
          lineItems.push({
            category: 'Exterior',
            description: 'Railings (Multiple Types)',
            amount: railingFt * (BASE_RATES.exterior.railing_simple_per_linft + BASE_RATES.exterior.railing_spindle_per_linft) / 2 * materialMult * regionalMult,
            key: 'railings',
          });
          break;
        default:
          lineItems.push({
            category: 'Exterior',
            description: 'Railings',
            amount: railingFt * BASE_RATES.exterior.railing_simple_per_linft * materialMult * regionalMult,
            key: 'railings',
          });
      }
    }

    // Balconies
    if (ctx.balconies === 'yes' && !off('balconies')) {
      const balcCount = ctx.balconyCount || 1;
      // Balcony: ~60 sqft deck + ~20 lin ft railing
      const balcAmount = balcCount * (60 * BASE_RATES.exterior.deck_paint_per_sqft + 20 * BASE_RATES.exterior.railing_simple_per_linft);
      lineItems.push({ category: 'Exterior', description: `Balconies (${balcCount})`, amount: balcAmount * regionalMult, key: 'balconies' });
    }

    // Deck
    if (ctx.deck === 'yes' && !off('deck')) {
      const deckSizes = { small: 100, medium: 250, large: 450 };
      const deckSqft = ctx.deckSqft || deckSizes[ctx.deckSize as keyof typeof deckSizes] || deckSizes.medium;
      // What shape the wood is in decides the prep: a worn finish needs a wash and sanding, a failing one has to be scraped and stripped first,
      // and rotted boards need repair work as well.
      const conditionFactor = ctx.deckCondition === 'weathered' ? 1.15 : ctx.deckCondition === 'peeling' ? 1.4 : ctx.deckCondition === 'rotted' ? 1.4 : 1;
      const conditionNote = ctx.deckCondition === 'weathered' ? ', weathered wood' : ctx.deckCondition === 'peeling' ? ', strip and sand' : ctx.deckCondition === 'rotted' ? ', board repair' : '';
      const deckRate = BASE_RATES.exterior.deck_stain_per_sqft * regionalMult * conditionFactor;
      lineItems.push({
        category: 'Exterior',
        description: ctx.deckSqft ? `Deck (${deckSqft} sq ft${conditionNote})` : 'Deck',
        amount: deckSqft * deckRate,
        key: 'deck',
      });
      if (ctx.deckCondition === 'rotted') {
        lineItems.push({ category: 'Prep Work', description: 'Deck Board Repair Allowance', amount: Math.max(250, deckSqft * 1.25) * regionalMult, key: 'deck_repair' });
      }
      // A raised deck's underside is overhead work (joists, the bottom of every board, the posts), slower than the top, and needs ladders
      // or scaffolding to reach; one on the second floor needs the most.
      if (ctx.deckUnderside === 'yes' && (ctx.deckLevel === 'raised' || ctx.deckLevel === 'second_story')) {
        lineItems.push({ category: 'Exterior', description: `Deck Underside (${deckSqft} sq ft)`, amount: deckSqft * deckRate * 0.65, key: 'deck_underside' });
        lineItems.push({ category: 'Access', description: ctx.deckLevel === 'second_story' ? 'Scaffold / Lift Access (second-story deck)' : 'Ladder & Scaffold Access (raised deck)', amount: (ctx.deckLevel === 'second_story' ? 400 : 150) * regionalMult, key: 'deck_access' });
      }
    }

    // Fence
    if (ctx.fence === 'yes' && !off('fence')) {
      const fenceFt = ctx.fenceLinearFeet || 100;
      const fenceRate = ctx.fenceType === 'picket_4ft' ? BASE_RATES.exterior.fence_per_linft_4ft
        : ctx.fenceType === 'chain_link' ? BASE_RATES.exterior.fence_per_linft_chain
        : BASE_RATES.exterior.fence_per_linft_6ft;
      // the rate is for the usual height of that kind of fence (6 ft privacy, 4 ft picket); a taller fence has more to cover per foot, though not in proportion (setup and cutting in are the same)
      const usualHeight = ctx.fenceType === 'picket_4ft' || ctx.fenceType === 'chain_link' ? 4 : 6;
      const heightFactor = ctx.fenceHeightFt ? Math.min(2, Math.max(0.5, 0.4 + 0.6 * (ctx.fenceHeightFt / usualHeight))) : 1;
      const fenceLabel = ctx.fenceType === 'picket_4ft' ? 'Picket Fence'
        : ctx.fenceType === 'chain_link' ? 'Chain Link Fence'
        : 'Fence';
      lineItems.push({
        category: 'Exterior',
        description: `${fenceLabel} (${fenceFt} ft${ctx.fenceHeightFt ? `, ${ctx.fenceHeightFt} ft tall` : ''})`,
        amount: fenceFt * fenceRate * heightFactor * regionalMult,
        key: 'fence',
      });
    }

    // Gutters
    if (ctx.gutters === 'yes' && !off('gutters')) {
      lineItems.push({
        category: 'Exterior',
        description: 'Gutters & Downspouts',
        amount: extSurface.gutterLinFt * BASE_RATES.exterior.gutter_per_linft * regionalMult,
        key: 'gutters',
      });
    } else if (ctx.gutters !== 'yes' && bodyPainted && !off('gutter_masking')) {
      // Gutters left unpainted still run along the whole roofline and down every corner: no paint or material for them, but the painters
      // have to mask them and cut in around them all the way, which is more labor than painting a plain wall. Priced as a share of what
      // painting the gutters would have cost (the labor part of that rate), so it scales with the same lineal feet.
      lineItems.push({
        category: 'Exterior',
        description: 'Masking and painting around gutters & downspouts (not painted)',
        amount: extSurface.gutterLinFt * BASE_RATES.exterior.gutter_per_linft * GUTTER_MASKING_SHARE * regionalMult,
        key: 'gutter_masking',
      });
    }

    // Foundation
    if (ctx.foundation === 'yes' && !off('foundation')) {
      const perimeterFt = Math.round(Math.sqrt(sqft / (ctx.stories || 1)) * 4);
      lineItems.push({
        category: 'Exterior',
        description: 'Foundation Walls',
        amount: perimeterFt * BASE_RATES.exterior.foundation_per_linft * regionalMult,
        key: 'foundation',
      });
    }

    // Exterior windows
    if (ctx.exteriorWindows !== 'none' && !off('ext_windows')) {
      const extWinCount = ctx.exteriorWindowCount || extSurface.windowTrimCount;
      lineItems.push({
        category: 'Exterior',
        description: `Exterior Window Trim (${extWinCount})`,
        amount: extWinCount * BASE_RATES.exterior.window_trim_each * regionalMult,
        key: 'ext_windows',
      });
    }

    // Overhangs
    if (ctx.overhangs === 'yes' && !off('overhangs')) {
      const overhangSqFt = ctx.overhangSqft || Math.round(Math.sqrt(sqft / (ctx.stories || 1)) * 4 * 3); // perimeter * 3ft depth
      lineItems.push({
        category: 'Exterior',
        description: ctx.overhangSqft ? `Porch Ceiling / Patio Cover (${overhangSqFt} sq ft)` : 'Overhangs / Patio Covers',
        amount: overhangSqFt * BASE_RATES.exterior.overhang_per_sqft * regionalMult,
        key: 'overhangs',
      });
    }

    // Multi-story access
    if (bodyPainted && (ctx.stories || 1) > 1) {
      const extraStories = (ctx.stories || 1) - 1;
      const storyPremium = extraStories === 1
        ? LABOR_COMPLEXITY.second_story_exterior
        : LABOR_COMPLEXITY.third_story_exterior;
      // Access premium on the exterior wall area
      const accessSurcharge = extWallArea * sidingRate * regionalMult * (storyPremium - 1);
      lineItems.push({
        category: 'Exterior',
        description: `Multi-story Access (${ctx.stories} stories)`,
        amount: accessSurcharge,
      });
    }

    // Multi-unit buildings: three stories and up are painted from a boom lift or scaffolding (a lift rents for several hundred dollars a day and a building takes days),
    // two stories mostly from ladders and a few days of planks; every building needs its own set-up.
    if (bodyPainted && ctx.propertyType === 'multi_unit' && (ctx.stories || 1) >= 2 && !off('ext_access')) {
      const nb = ctx.buildingCount && ctx.buildingCount > 0 ? ctx.buildingCount : 1;
      const perBuilding = (ctx.stories || 1) >= 3 ? 2400 : 800;
      lineItems.push({
        category: 'Exterior',
        description: `Lift / Scaffold Access (${nb} building${nb === 1 ? '' : 's'}, ${ctx.stories} stories)`,
        amount: nb * perBuilding * regionalMult,
        key: 'ext_access',
      });
    }

    // Access restrictions
    if (bodyPainted && (ctx.accessRestrictions === 'some' || ctx.accessRestrictions === 'significant')) {
      const factor = ctx.accessRestrictions === 'significant' ? 0.15 : 0.07;
      lineItems.push({
        category: 'Exterior',
        description: 'Access Restriction Surcharge',
        amount: extWallArea * sidingRate * regionalMult * factor,
      });
    }

    // Exterior color change
    if (bodyPainted && ctx.exteriorColorChange === 'different') {
      const extraCoat = extWallArea * sidingRate * regionalMult * (LABOR_COMPLEXITY.different_color - 1);
      lineItems.push({
        category: 'Exterior',
        description: 'Exterior Color Change',
        amount: extraCoat,
      });
    }
  }

  // ===== PREP WORK =====
  // (the power wash that is assumed before painting goes away with the siding; a wash-only job keeps it)
  const washGoesWithBody = off('ext_body') && ctx.exteriorBody !== 'no' && !ctx.pressureWashSqft;
  if (ctx.prepWork.includes('power_washing') && !off('power_washing') && !washGoesWithBody) {
    const pwSqft = ctx.projectType === 'interior' ? 0 : ctx.pressureWashSqft || sqft;
    const pwAmount = Math.max(pwSqft * BASE_RATES.prep.power_washing, BASE_RATES.prep.power_washing_minimum);
    lineItems.push({ category: 'Prep Work', description: ctx.pressureWashSqft ? `Pressure Washing (${pwSqft} sq ft)` : 'Power Washing', amount: pwAmount * regionalMult, key: 'power_washing' });
  }
  if (ctx.prepWork.includes('lead_test')) {
    lineItems.push({ category: 'Prep Work', description: 'Lead Paint Testing', amount: BASE_RATES.prep.lead_paint_test * regionalMult });
  }
  if (ctx.prepWork.includes('wallpaper_removal') && !off('wallpaper_removal')) {
    const rooms = Math.max(1, Math.round((ctx.wallpaperRooms || 1) * roomShare));
    // Average room ~300 sqft of wall
    const wpSqft = rooms * 300;
    lineItems.push({
      category: 'Prep Work',
      description: `Wallpaper Removal (${rooms} rooms)`,
      amount: wpSqft * BASE_RATES.prep.wallpaper_removal_per_sqft * regionalMult,
      key: 'wallpaper_removal',
    });
  }
  if (ctx.prepWork.includes('popcorn_removal') && !off('popcorn_removal')) {
    const rooms = Math.max(1, Math.round((ctx.popcornCeilingRooms || 1) * (ctx.popcornCeilingSqft ? 1 : roomShare)));
    // Average room ~150 sqft of ceiling, unless the customer gave the area
    const pcSqft = ctx.popcornCeilingSqft ? Math.round(ctx.popcornCeilingSqft * roomShare) : rooms * 150;
    lineItems.push({
      category: 'Prep Work',
      description: ctx.popcornCeilingSqft ? `Popcorn Ceiling Removal (${pcSqft} sq ft)` : `Popcorn Ceiling Removal (${rooms} rooms)`,
      amount: pcSqft * BASE_RATES.prep.popcorn_removal_per_sqft * regionalMult,
      key: 'popcorn_removal',
    });
  }
  if (ctx.prepWork.includes('stain_cover') || ctx.hasStainedWood === 'yes') {
    // Stained wood prep: degloss + prime on trim/doors
    const stainedLinFt = Math.round(layout.totalTrimLinFt * roomFraction * 0.5);
    if (stainedLinFt > 0) {
      lineItems.push({
        category: 'Prep Work',
        description: 'Stained Wood Prep (degloss + prime)',
        amount: stainedLinFt * ITEM_SURFACE_AREAS.trim.baseboard_3in.sqftPerLinFt * BASE_RATES.prep.prime_stained_wood_per_sqft * regionalMult,
      });
    }
  }
  if (ctx.projectCondition === 'new_construction') {
    // New drywall priming
    const primeSqFt = Math.round(layout.totalWallSqFt * roomFraction + layout.totalCeilingSqFt * roomFraction);
    if (primeSqFt > 0) {
      lineItems.push({
        category: 'Prep Work',
        description: 'New Drywall Prime Coat',
        amount: primeSqFt * BASE_RATES.prep.prime_new_drywall_per_sqft * regionalMult,
      });
    }
  }
  if (ctx.prepWork.includes('mold_treatment')) {
    // Typical affected area (bathroom ceiling corner, closet wall, etc.) — not the whole room
    const moldSqft = 60;
    lineItems.push({
      category: 'Prep Work',
      description: 'Mold/Mildew Treatment',
      amount: moldSqft * BASE_RATES.prep.mold_treatment_per_sqft * regionalMult,
    });
  }

  // ===== SCHEDULING / ACCESS / ADD-ON SERVICES =====

  // Sequenced or cure-time-dependent work (paint-before-install then touch
  // up, window glazing that needs to set, caulk/plaster cure time) means a
  // second visit — real travel and setup time even for a quick touch-up.
  if (ctx.multiTripRequired === 'yes') {
    lineItems.push({
      category: 'Scheduling',
      description: 'Return Trip (sequenced/cure-time work)',
      amount: (sqft > 2500 ? 250 : 150) * regionalMult,
    });
  }

  // Specialty access equipment — real rental cost, not just extra labor time.
  if (ctx.specialEquipment === 'scaffolding') {
    lineItems.push({ category: 'Access', description: 'Scaffolding Rental', amount: 300 * regionalMult });
  } else if (ctx.specialEquipment === 'lift') {
    lineItems.push({ category: 'Access', description: 'Boom Lift Rental', amount: 450 * regionalMult });
  }

  // Fixture/hardware removal & reinstall around the work area (towel bars,
  // curtain rods, switch plates, vent covers, mirrors, light fixtures).
  if (ctx.fixtureRemoval === 'minor') {
    lineItems.push({ category: 'Prep Work', description: 'Fixture Removal & Reinstall', amount: 60 * regionalMult });
  } else if (ctx.fixtureRemoval === 'extensive') {
    lineItems.push({ category: 'Prep Work', description: 'Extensive Fixture Removal & Reinstall', amount: 200 * regionalMult });
  }

  // New hardware installation (cabinet hinges/knobs, switch plates, etc.) is
  // handyman-adjacent work most painters will do, but material cost varies —
  // flag it as its own line so it's clearly separate from the paint job.
  if (ctx.hardwareReplacement === 'yes') {
    lineItems.push({ category: 'Add-On', description: 'Hardware Installation (labor; hardware cost separate)', amount: 75 * regionalMult });
  }

  // High-end market callback allowance — customers in very affluent markets
  // tend to be pickier about finish quality (crisp cut-lines, no roller
  // stipple, etc.), which realistically costs a painter an extra touch-up
  // visit sometimes. Skip it for rentals/multi-unit/commercial: landlords,
  // property managers, and businesses are the ones setting the finish bar
  // there, not a picky homeowner, so the affluence of the ZIP code isn't a
  // good signal for callback risk in that case.
  const isPickyMarket = regionalMult >= 1.3;
  const ownerIsLikelyPicky = ctx.propertyType !== 'rental' && ctx.propertyType !== 'multi_unit' && ctx.propertyType !== 'commercial';
  if (isPickyMarket && ownerIsLikelyPicky && (ctx.projectType === 'interior' || ctx.projectType === 'both')) {
    lineItems.push({
      category: 'Scheduling',
      description: 'Touch-Up Callback Allowance (high-end market)',
      amount: Math.round((regionalMult - 1.0) * 300),
    });
  }

  // ===== Painting only some surfaces is fussier than painting them all together =====
  // Trim or ceilings without the walls (or walls without the ceiling or trim) means masking and protecting the
  // surfaces being left alone, plus a second pass of cut-in lines. Applies to a job that was scoped that way
  // from the start and to a price the customer trimmed afterwards.
  if (ctx.projectType === 'interior' || ctx.projectType === 'both') {
    const has = (k: string) => lineItems.some((l) => l.key === k);
    const surfaces = ['walls', 'ceilings', 'trim'];
    const included = surfaces.filter(has);
    // surfaces the customer wanted that were then taken off the price
    const takenOff = surfaces.filter((s) => ctx.excludedItems.includes(s));
    const wallsMissing = !has('walls') && ctx.interiorWalls === 'no';
    if (included.length > 0 && (takenOff.length > 0 || wallsMissing)) {
      const base = lineItems.filter((l) => l.key && surfaces.includes(l.key)).reduce((s, l) => s + l.amount, 0);
      // trim or ceilings without the walls is the fussiest: the walls and floors have to be taped off and covered
      const extra = base * Math.min(0.09, 0.03 * Math.max(takenOff.length, 1) + (wallsMissing ? 0.03 : 0));
      if (extra > 1) lineItems.push({ category: 'Prep Work', description: 'Masking & protecting surfaces left unpainted', amount: extra });
    }
  }

  // Multi-unit, inside: every line above was priced for ONE typical unit (priming, caulking and filling included). Each unit repeats it, at the production price.
  if (unitsPainted > 0 && !off('units')) {
    const scale = unitsPainted * repeatUnitFactor(unitsPainted);
    const inside = (item: EstimateLineItem) =>
      item.key !== 'common_areas' && (item.category === 'Interior' || ((item.category === 'Specialty' || item.category === 'Prep Work') && (ctx.projectType === 'interior' || !/exterior|siding|stucco|pressure|wash|fence|deck|gutter|soffit|fascia/i.test(item.description))));
    for (let i = 0; i < lineItems.length; i++) {
      if (inside(lineItems[i])) lineItems[i] = { ...lineItems[i], amount: lineItems[i].amount * scale, description: `${lineItems[i].description} x ${unitsPainted} units` };
    }
  }

  // ===== SUBTOTAL =====
  // What the customer said about each item (railing material and finish, fence sides, door style...) scales that item's price line
  lineItems.splice(0, lineItems.length, ...applyItemAnswers(lineItems, ctx, regionalMult));
  // One-coat refreshers and touch ups said for a particular part ("the railings only need a refresher", "the exterior trim just needs freshening")
  for (const [key, tier] of Object.entries(ctx.areaTreatments ?? {})) {
    for (let i = 0; i < lineItems.length; i++) {
      if (lineItems[i].key !== key) continue;
      lineItems[i] = { ...lineItems[i], amount: lineItems[i].amount * TIER_FACTOR[tier], description: `${lineItems[i].description} (${tier === 'one_coat' ? 'one-coat refresh' : 'touch-up'})` };
    }
  }

  let subtotal = lineItems.reduce((sum, item) => sum + item.amount, 0);
  // A painter won't mobilize for less than a minimum job fee, however small the item.
  const minCharge = MIN_JOB_CHARGE * regionalMult;
  if (subtotal < minCharge) {
    lineItems.push({ category: 'Scheduling', description: 'Minimum service charge (small job)', amount: minCharge - subtotal });
    subtotal = minCharge;
  }

  // ===== MULTIPLIERS =====
  const multipliers: { label: string; factor: number }[] = [];

  // Commercial
  if (ctx.propertyType === 'commercial') {
    multipliers.push({ label: 'Commercial Property', factor: 1.10 });
    // Open commercial space has far fewer rooms, doors, corners and trim runs than the room-by-room home layout the
    // interior rates were built on, and is usually sprayed: published commercial prices run $2-6 per sq ft overall.
    const openLayout = sqft >= 1000 ? 0.68 : sqft >= 500 ? 0.84 : 1;
    if (openLayout < 1 && (ctx.projectType === 'interior' || ctx.projectType === 'both')) multipliers.push({ label: 'Open Commercial Layout (fewer rooms, doors and trim)', factor: openLayout });
  }

  // Rental turnover or pre-sale listing — landlords and sellers-in-a-hurry
  // typically don't need (or want to pay for) a showroom-perfect finish the
  // way an owner-occupant staying long-term would. extractPropertyType()
  // maps both "it's a rental" and "we're putting it up for sale" language
  // to 'rental' since the same standard-finish pricing applies either way.
  if (ctx.propertyType === 'rental') {
    // An empty unit needs no furniture moving or protecting and is usually sprayed: published unit-turn prices
    // ($1.50-3.00 per sq ft) run well under an owner-occupied repaint ($2-6).
    multipliers.push({ label: 'Standard Turnover Finish (rental/pre-sale)', factor: ctx.occupancy === 'vacant' ? 0.62 : 0.93 });
  }

  // An empty place needs no furniture moved, covered or worked around, whoever owns it (a rental's turnover pricing above already covers this)
  if (ctx.occupancy === 'vacant' && ctx.propertyType !== 'rental' && ctx.propertyType !== 'multi_unit' && (ctx.projectType === 'interior' || ctx.projectType === 'both')) {
    multipliers.push({ label: 'Vacant (no furniture to move or cover)', factor: 0.93 });
  }

  // Multi-unit / apartment building — bulk work runs cheaper per unit than
  // a one-off single-family job.
  if (ctx.propertyType === 'multi_unit') {
    if (unitsPainted > 0) {
      // the per-unit repeat efficiency is already in each line (see above); what is left is whether the units are lived in
      if (ctx.occupancy === 'vacant') multipliers.push({ label: 'Vacant Units (turnover pricing)', factor: 0.95 });
      else if (ctx.occupancy === 'furnished' || ctx.occupancy === 'occupied') multipliers.push({ label: 'Occupied Units (tenant access and scheduling)', factor: 1.10 });
    } else {
      multipliers.push({ label: 'Multi-Unit Volume Discount', factor: 0.90 });
    }
  }

  // Rush scheduling — a tight deadline usually means pulling a crew off
  // another job or paying overtime to hit it.
  if (ctx.timeline === 'asap') {
    multipliers.push({ label: 'Rush Scheduling', factor: 1.10 });
  }

  // After-hours/weekend work for a business — outside a normal crew
  // schedule, so it commands a premium like any off-hours labor.
  if (ctx.afterHoursRequired === 'yes') {
    multipliers.push({ label: 'After-Hours/Weekend Scheduling', factor: 1.12 });
  }

  // Pre-1978 construction — federal RRP rules require lead-safe work
  // practices (containment, HEPA cleanup, certified disposal) on any home
  // built before 1978, which meaningfully adds to interior prep cost.
  if (ctx.yearBuilt && ctx.yearBuilt < 1978 && (ctx.projectType === 'interior' || ctx.projectType === 'both')) {
    multipliers.push({ label: 'Pre-1978 Lead-Safe Practices', factor: 1.15 });
  }

  // The paint grade the customer chose. Premium lines cost a good deal more per gallon (and take a bit more care); economy paint costs a
  // little less. "Standard" and "painter's choice" are the usual mid-grade assumption already built into the base rates.
  if (ctx.paintGrade === 'premium') {
    multipliers.push({ label: 'Premium Paint', factor: 1.08 });
  } else if (ctx.paintGrade === 'economy') {
    multipliers.push({ label: 'Economy Paint', factor: 0.97 });
  }

  // Low-VOC / eco-friendly paint requested — premium material line costs more per gallon.
  if (ctx.lowVocRequested === 'yes') {
    multipliers.push({ label: 'Low-VOC / Eco-Friendly Paint', factor: 1.05 });
  }

  // Difficult access also slows down interior-only jobs (no elevator to a
  // walk-up unit, tight stairwells for hauling material/equipment) — the
  // exterior line item above already prices access for exterior/both jobs,
  // so this only fires for interior-only to avoid double counting.
  if (ctx.projectType === 'interior' && (ctx.accessRestrictions === 'some' || ctx.accessRestrictions === 'significant')) {
    multipliers.push({
      label: 'Difficult Access',
      factor: ctx.accessRestrictions === 'significant' ? 1.12 : 1.05,
    });
  }

  // Furnished/occupied
  if (ctx.occupancy === 'furnished' || ctx.occupancy === 'occupied') {
    multipliers.push({ label: 'Furnished / Occupied', factor: LABOR_COMPLEXITY.repaint_fair });
  }

  // Exterior condition (if not already handled via conditionMultiplier in line items)
  if (ctx.exteriorCondition === 'poor') {
    multipliers.push({ label: 'Poor Exterior Condition', factor: 1.20 });
  } else if (ctx.exteriorCondition === 'fair') {
    multipliers.push({ label: 'Fair Exterior Condition', factor: 1.08 });
  }

  // Dramatic color change
  if (ctx.interiorColorChange === 'dramatic') {
    multipliers.push({ label: 'Dramatic Color Change', factor: LABOR_COMPLEXITY.dramatic_change });
  }

  // Prep-based multipliers
  if (ctx.prepWork.includes('drywall_repair')) {
    if (ctx.drywallRepairExtent === 'major') {
      multipliers.push({ label: 'Major Drywall Repair', factor: 1.25 });
    } else if (ctx.drywallRepairExtent === 'moderate') {
      multipliers.push({ label: 'Moderate Repairs', factor: 1.12 });
    }
  }
  if (ctx.prepWork.includes('wood_rot')) {
    if (ctx.woodRotExtent === 'major') {
      multipliers.push({ label: 'Major Wood Rot Repair', factor: 1.25 });
    } else if (ctx.woodRotExtent === 'moderate') {
      multipliers.push({ label: 'Moderate Wood Rot', factor: 1.12 });
    }
  }

  // Terse user padding
  if (ctx.responseStyle === 'terse') {
    multipliers.push({ label: 'Price Padding (fewer details)', factor: 1.10 });
  }

  // Apply multipliers
  const combinedMultiplier = multipliers.reduce((m, item) => m * item.factor, 1);
  const total = Math.round(subtotal * combinedMultiplier);

  // ===== CONFIDENCE =====
  const { confidence, confidenceNote, lowPct, highPct } = calculateConfidence(ctx);

  return {
    lineItems,
    subtotal: Math.round(subtotal),
    multipliers,
    total,
    lowRange: Math.round(total * (1 - lowPct)),
    highRange: Math.round(total * (1 + highPct)),
    confidence,
    confidenceNote,
    volumeEfficiency: volumeEfficiencyUsed < 0.995 ? Math.round(volumeEfficiencyUsed * 1000) / 1000 : undefined,
  };
}

// ===== Running Estimate =====

export function getRunningEstimate(ctx: EstimatorContext): number | null {
  if (!ctx.squareFeet && !ctx.projectType) return null;
  const estimate = calculateEstimate(ctx);
  return estimate.total;
}

// ===== Format Currency =====

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

// ===== Helper Functions =====

/**
 * Per-square-foot cost falls as the amount of wall to paint grows (published guides: a single 12x12 bedroom runs
 * about $1.50-2.70 per sq ft of wall, a whole 1,500 sq ft home about $1.00-1.50 all-in). Anchored at 600 sq ft of
 * wall (about two rooms) with no discount, easing to 20% off at 4,500 sq ft (a large home).
 */
export function volumeEfficiency(wallSqFt: number): number {
  if (wallSqFt <= 600) return 1;
  const t = Math.min(1, Math.log(wallSqFt / 600) / Math.log(4500 / 600));
  return 1 - 0.2 * t;
}

function getLayout(ctx: EstimatorContext, sqft: number) {
  if (ctx.interiorScope === 'specific_rooms' && ctx.selectedRooms.length > 0) {
    // Use actual room specs for selected rooms
    let totalWall = 0, totalCeiling = 0, totalTrim = 0, totalDoors = 0, totalWindows = 0, totalClosets = 0;
    const keptRooms = ctx.selectedRooms.filter((r) => !ctx.excludedRooms.includes(r));
    // one large open room described by its floor area ("1,200 sq ft basement") is sized from that area, not the template room
    const lone = keptRooms.length === 1 ? STANDARD_ROOMS[keptRooms[0]] : undefined;
    const loneScale = lone && ctx.squareFeet && ctx.squareFeet <= 4000 && (ctx.squareFeet <= 600 || ['bonus_room', 'garage', 'living_room'].includes(keptRooms[0]))
      ? Math.min(4, Math.max(0.5, ctx.squareFeet / (lone.widthFt * lone.lengthFt)))
      : 1;
    // the customer gave the floor area of the rooms together ("the bedrooms together are 600 sq ft"): the rooms are that size, not the template size.
    // Floor area scales the ceiling directly; wall and trim runs grow with the perimeter, about the square root of the area.
    let wallScale = loneScale;
    let ceilScale = loneScale;
    if (ctx.selectedRoomsSqft && ctx.selectedRoomsSqft > 0) {
      const template = keptRooms.reduce((t, r) => t + (STANDARD_ROOMS[r] ? STANDARD_ROOMS[r].widthFt * STANDARD_ROOMS[r].lengthFt : 0), 0);
      if (template > 0) {
        const area = Math.min(4, Math.max(0.4, ctx.selectedRoomsSqft / template));
        ceilScale = area;
        wallScale = Math.sqrt(area);
      }
    }
    for (const room of keptRooms) {
      const spec = STANDARD_ROOMS[room];
      if (spec) {
        totalWall += spec.wallSqFt * wallScale;
        totalCeiling += spec.ceilingSqFt * ceilScale;
        totalTrim += spec.trimLinearFt * wallScale;
        totalDoors += spec.doors;
        totalWindows += spec.windows;
        totalClosets += spec.closets;
      }
    }
    return {
      rooms: keptRooms,
      totalWallSqFt: totalWall,
      totalCeilingSqFt: totalCeiling,
      totalTrimLinFt: totalTrim,
      totalDoors,
      totalWindows,
      totalClosets,
    };
  }

  // Whole house — estimate layout from sqft and bedroom count
  return estimateHouseLayout(sqft, ctx.bedroomCount || undefined, ctx.excludedRooms, ctx.bathroomCount || undefined, ctx.includedExtraRooms);
}

function getRoomFraction(ctx: EstimatorContext): number {
  if (ctx.projectType === 'exterior') return 0;
  if (ctx.interiorScope === 'whole_house' || ctx.interiorScope === '') return 1;
  // When specific rooms are selected, getLayout already filters to those rooms
  return 1;
}

function getWallRate(ctx: EstimatorContext): number {
  if (ctx.projectCondition === 'new_construction') return BASE_RATES.interior.walls_new_drywall;
  if (ctx.ceilingType === 'popcorn' || ctx.ceilingType === 'mixed') return BASE_RATES.interior.walls_textured;
  return BASE_RATES.interior.walls_repaint;
}

function getCeilingRate(ctx: EstimatorContext): number {
  switch (ctx.ceilingType) {
    case 'vaulted': return BASE_RATES.interior.ceilings_vaulted;
    case 'popcorn': return BASE_RATES.interior.ceilings_popcorn_paint;
    case 'mixed': return BASE_RATES.interior.ceilings_textured;
    default: return BASE_RATES.interior.ceilings_flat;
  }
}

function getTrimRate(ctx: EstimatorContext): number {
  if (ctx.hasStainedWood === 'yes') return BASE_RATES.trim.baseboard_detailed;
  return BASE_RATES.trim.baseboard_simple;
}

function getDoorRate(type: string): number {
  switch (type) {
    case 'french': return BASE_RATES.doors.interior_french;
    case 'closet': return BASE_RATES.doors.closet_bifold;
    case 'pocket': return BASE_RATES.doors.pocket;
    default: return BASE_RATES.doors.interior_standard;
  }
}

function getWindowRate(type: string): number {
  switch (type) {
    case 'double_hung': return BASE_RATES.windows.frame_sill_double_hung;
    case 'french_pane': return BASE_RATES.windows.french_pane;
    case 'bay': return BASE_RATES.windows.bay_window;
    default: return BASE_RATES.windows.frame_sill_simple;
  }
}

function getCabinetRate(location: string, sqft: number): number {
  switch (location) {
    case 'kitchen':
      if (sqft < 1200) return BASE_RATES.cabinets.kitchen_small;
      if (sqft < 2500) return BASE_RATES.cabinets.kitchen_medium;
      return BASE_RATES.cabinets.kitchen_large;
    case 'bathroom': return BASE_RATES.cabinets.bathroom_vanity;
    case 'laundry': return BASE_RATES.cabinets.laundry;
    default: return BASE_RATES.cabinets.kitchen_medium;
  }
}

/** Rough sqft-by-bedroom-count fallback, used only when the user never gives an actual square footage. */
function estimateSqftFromBedrooms(bedroomCount: number | null): number | null {
  if (!bedroomCount) return null;
  const BY_BEDROOM: Record<number, number> = { 1: 750, 2: 1050, 3: 1450, 4: 1900, 5: 2400 };
  return BY_BEDROOM[bedroomCount] ?? (bedroomCount >= 6 ? 2400 + (bedroomCount - 5) * 400 : 1500);
}

function getSidingRate(sidingType: string): number {
  switch (sidingType) {
    case 'stucco': return BASE_RATES.exterior.siding_stucco;
    case 'wood': return BASE_RATES.exterior.siding_wood;
    case 'hardie': return BASE_RATES.exterior.siding_hardie;
    case 'vinyl': return BASE_RATES.exterior.siding_vinyl;
    case 'brick': return BASE_RATES.exterior.siding_brick;
    case 'stone': return BASE_RATES.exterior.siding_stone;
    case 'aluminum': return BASE_RATES.exterior.siding_aluminum;
    case 'mixed': return (BASE_RATES.exterior.siding_stucco + BASE_RATES.exterior.siding_wood) / 2;
    default: return BASE_RATES.exterior.siding_stucco;
  }
}

function getConditionMultiplier(ctx: EstimatorContext): number {
  if (ctx.projectCondition === 'new_construction') return LABOR_COMPLEXITY.new_drywall;
  if (ctx.hasStainedWood === 'yes') return LABOR_COMPLEXITY.stained_wood_to_paint;
  if (ctx.projectCondition === 'renovation') return LABOR_COMPLEXITY.repaint_fair;
  return LABOR_COMPLEXITY.repaint_good;
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function calculateConfidence(ctx: EstimatorContext): {
  confidence: 'low' | 'medium' | 'high';
  confidenceNote: string;
  lowPct: number;
  highPct: number;
} {
  const q = ctx.answeredQuestions;

  if (q >= 12 && ctx.responseStyle !== 'terse') {
    return {
      confidence: 'high',
      confidenceNote: 'Detailed information provided.',
      lowPct: 0.08,
      highPct: 0.08,
    };
  }

  if (q >= 6) {
    return {
      confidence: 'medium',
      confidenceNote: 'A site visit will refine the price.',
      lowPct: 0.15,
      highPct: 0.15,
    };
  }

  return {
    confidence: 'low',
    confidenceNote: 'Limited details provided — price padded for unknowns.',
    lowPct: 0.25,
    highPct: 0.30,
  };
}

// ===== Rooms the customer can take off the price =====

export interface EditableRoom {
  key: string;
  label: string;
}

/**
 * The rooms in this price, so the customer can drop one — only when the customer actually named specific rooms.
 * A whole-space job (just a total square footage, no room names — a house or a 4,000 sq ft restaurant alike) is
 * priced from a typical room mix as an internal sizing assumption, but that mix is never shown or offered as
 * removable: a commercial space doesn't have "bedrooms" to drop, and even for a house, the customer never
 * confirmed there really is a "Bedroom 2" of that size. The dollar breakdown itself (walls, ceilings, trim...)
 * already describes the job in its own honest, generic terms regardless of this list.
 */
export function getEditableRooms(ctx: EstimatorContext): EditableRoom[] {
  if (ctx.projectType === 'exterior') return [];
  if (ctx.interiorScope !== 'specific_rooms' || ctx.selectedRooms.length === 0) return [];
  const keys = ctx.selectedRooms;
  if (keys.length < 2) return []; // a single room can't be taken off; remove its items instead
  const counts: Record<string, number> = {};
  return keys.map((key) => {
    const spec = STANDARD_ROOMS[key];
    const label = spec?.label ?? key.replace(/_/g, ' ');
    counts[label] = (counts[label] || 0) + 1;
    return { key, label };
  }).map((r, _i, all) => {
    const same = all.filter((x) => x.label === r.label);
    return same.length > 1 ? { ...r, label: `${r.label} ${same.indexOf(r) + 1}` } : r;
  });
}
