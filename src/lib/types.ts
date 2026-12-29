// ===== Response Style Detection =====

export type UserResponseStyle = 'terse' | 'normal' | 'detailed';

// ===== Estimator Context (accumulated answers) =====

export interface EstimatorContext {
  // Start
  zipCode: string;
  /** The city that ZIP belongs to (looked up when the ZIP is given), repeated back to the customer. */
  zipCity?: string;
  state: string;
  yearBuilt: number | null;
  propertyType: string; // '' (unasked), residential, condo, multi_unit, commercial, rental
  projectType: string; // interior, exterior, both

  // Interior
  interiorScope: string; // whole_house, specific_rooms
  selectedRooms: string[];
  // interiorWalls/Ceilings/Trim/Doors all default to "yes"-ish (the full
  // package), so their bare values can't distinguish "customer explicitly
  // confirmed everything" from "scope was never discussed at all" — same
  // problem conditionAddressed solves for the condition topic. Without
  // this, a narrative answer like "ceilings painted, walls painted, trim
  // and doors painted" (which doesn't use "just"/"only"/"everything"
  // phrasing) left the surfaces topic looking unanswered even though the
  // customer had already said exactly what they wanted.
  surfacesAddressed: boolean;
  /** Surfaces the customer ruled out in so many words ("no ceilings"), which the estimator never suggests adding back. */
  excludedSurfaces?: string[];
  /** Surfaces the customer said yes to when the estimator suggested them (they stay in even though the transcript also says "just walls"). */
  addedSurfaces?: string[];
  /** Exterior questions (ext_*) the customer has answered, so each is asked once and never counted as answered when it wasn't. */
  extAnswered?: string[];
  /** A fact the customer has given two different ways (24 units, then 4): both are kept here, the first stays in use, and the customer is asked which is right. */
  conflicts?: { field: 'unitsTotal' | 'stories' | 'buildingCount'; label: string; values: number[]; asked: number }[];
  /** The customer actually said the interior doors are part of the job (interiorDoors alone is also its resting default), so the estimator asks how many. */
  doorsIncluded?: boolean;
  /** A move-out or deposit touch-up ("touch up my rental before I move out"): no suggestions to add ceilings, baseboards or doors. */
  touchUpOnly?: boolean;
  /**
   * How much work each interior room needs, when the customer says it room by room ("the living room going gray, the bedroom the same color,
   * a few touch ups in the hall"): full = a repaint (100%), one_coat = same color / a refresher, one coat after the prep (85%), touch_up = spot
   * work (70%). Rooms not listed take the job's overall color answer.
   */
  roomTreatments?: Record<string, 'full' | 'one_coat' | 'touch_up'>;
  /** The same for one priced item or part (keyed by its price-line key: stairs, ext_trim, ceilings, trim, doors...): "the railings just need a refresher". */
  areaTreatments?: Record<string, 'one_coat' | 'touch_up'>;
  /** Only part of the outside: how many sides of the house ("just the soffit on one side" = 1). Scales the trim, fascia and soffit line (and the body, if painted). */
  exteriorSides?: number;
  /** The customer named only some parts of the outside (a soffit, a door, a fence): the siding is not in the job even once the house's size or stories are known. */
  exteriorPartsOnly?: boolean;
  /** The customer was told we don't do touch-up-only jobs (said once). */
  touchUpNoticed?: boolean;
  /** The customer has said what the ceiling height is (including "standard"), so it is not asked again. */
  ceilingHeightKnown?: boolean;
  /** The paint: a brand the customer wants (or 'painter_choice'), how nice it is (economy, standard, premium) and the finish. */
  paintBrand?: string;
  paintGrade?: string;
  paintFinish?: string;
  /** The job is a separate building like a shed (named here), not a house: no live-here/rental or house questions, just its size and what it's made of. */
  standaloneStructure?: string;
  interiorWalls: string; // yes, no
  accentWalls: string; // yes, no, skip
  interiorCeilings: string; // yes, no
  ceilingType: string; // flat, popcorn, vaulted, skip
  interiorTrim: string; // yes, no
  // "Trim" alone is ambiguous — it prices baseboards only (see
  // surfaceAreaEngine's trimLinearFt), but customers often mean door
  // frames/casings, window trim, closet shelving, or built-ins too, each
  // of which is a separate line item. Same problem as conditionAddressed:
  // tracks whether that scope was actually clarified, since "no" on
  // doorFrames/etc. is indistinguishable from "never asked".
  trimScopeAddressed: boolean;
  crownMolding: string; // yes, no, skip
  wainscoting: string; // yes, no, skip
  baseboards: string; // yes, no
  interiorDoors: string; // none, some, all
  doorCount: number | null;
  doorTypes: string[]; // standard, french, closet, pocket
  doorFrames: string; // yes, no
  interiorWindows: string; // none, some, all
  windowCount: number | null;
  windowTypes: string[]; // single, double_hung, french_pane, bay
  cabinets: string; // none, kitchen, bathroom, laundry, multiple
  cabinetLocations: string[];
  closets: string; // none, standard, walkin, both
  closetCount: number | null;
  stairways: string; // none, yes
  stairwayCount: number | null;
  stairwayDetails: string; // walls_only, walls_and_railings, full
  interiorShutters: string; // yes, no, skip
  interiorColorChange: string; // same, different, dramatic
  /** The ceiling's own color change when it differs from the walls ("walls same color, ceiling dark to light"). */
  ceilingColorChange: string; // '' (follows the walls), same, different, dramatic
  // Refines the default "different color = whole space, one new color"
  // assumption once a customer volunteers more detail. Deliberately not a
  // standing question — see topics.ts `color_scope_clarify` for why.
  colorChangeScope: string; // '' (default/unspecified), whole_house, most_of_house, some_rooms, accent_only, multiple_colors
  colorChangeExcludedRoomCount: number | null; // rooms explicitly staying the original color when scope is most_of_house/some_rooms
  colorCount: number | null; // total distinct colors, for a multiple_colors scope
  colorClarificationNeeded: string; // '' (none pending), color_count, color_locations
  // Customer wants the work spaced out on separate dates (e.g. bedrooms now,
  // exterior later; or a property manager staggering several units). Still
  // priced as one combined total — this only flags that they should be
  // offered the option to split their claim into separately-scheduled
  // phases (see QuoteResults' claim flow), not a mandatory question.
  multiPhaseRequested: string; // '' (no signal), yes
  // Customer-supplied measurements and scope trims. Left null/empty unless the customer said them.
  trimLinearFeet: number | null; // "about 300 linear feet of baseboard"
  crownLinearFeet: number | null;
  accentWallCount: number | null; // how many accent walls ("two accent walls", "one per bedroom")
  stairRailFeet: number | null; // length of stair railing, when given
  popcornCeilingSqft: number | null; // ceiling area to de-texture, when given
  cabinetDoorCount: number | null; // kitchen doors + drawer fronts, when given
  deckSqft: number | null; // deck area, when given
  overhangSqft: number | null; // porch ceiling / patio cover area, when given
  pressureWashSqft: number | null; // area to pressure wash, when it isn't just the house
  /** Height of the fence in feet, when given (the fence type sets the usual height otherwise). */
  fenceHeightFt: number | null;
  /** Chairs to paint (dining, patio...), when the customer said how many. */
  chairCount: number | null;
  /** What kind of chairs (a dining chair is the base price): arms, a bar stool, a rocker and a seat with upholstery each change the work. */
  chairKind?: 'dining' | 'arm' | 'stool' | 'rocker' | 'upholstered';
  /** The cabinet doors: flat slab, shaker (recessed panel), raised panel, or detailed (glass fronts, arches, glaze): more profile means more prep and cutting in. */
  cabinetStyle?: 'slab' | 'shaker' | 'raised' | 'detailed';
  /** How the cabinets are holding up: good, heavy visible grain (oak) that needs filling, or worn (chips, grease, dings) that needs repair and cleaning first. */
  cabinetCondition?: 'good' | 'grain' | 'worn';
  /** How many closets of each kind: standard bedroom reach-ins, small coat/linen/pantry closets, walk-ins, large walk-ins or dressing rooms. */
  closetKinds?: { reach?: number; small?: number; walkin?: number; large?: number };
  /** The customer said the closets are "a mix of sizes" without saying how many of each: the count question asks for the breakdown, not the same question again. */
  closetMix?: boolean;
  /** The place is an apartment, condo or unit: one level, so there is no "one story or two?". */
  unitDwelling?: boolean;
  /** The floor area of the rooms being painted, all together ("the bedrooms together are 600 sq ft"), when only some rooms are in the job: sizes those rooms instead of the template ones. */
  selectedRoomsSqft?: number;
  /** Rooms with ceilings that differ from the rest ("vaulted in one bedroom, standard in the other"): the room's key to what is different about it. */
  roomTraits?: Record<string, { vaulted?: boolean; tall?: boolean }>;
  /** Some rooms have higher ceilings and how high has been said (until then the bot asks about those rooms). */
  tallHeightKnown?: boolean;
  /** Chair rail (the horizontal moulding halfway up a wall): no, yes. */
  chairRail: string;
  chairRailLinearFeet: number | null;
  /** Wainscoting / paneling area in square feet, when given. */
  wainscotSqft: number | null;
  /** Interior shutters, when the customer said how many. */
  interiorShutterCount: number | null;
  /** How many rooms the stand-alone trim details (crown, chair rail, wainscoting, baseboards) are in, for a job that is only those. */
  detailRoomCount: number | null;
  /** Multi-unit property: how many units are being painted (interior), how many there are in all, how many buildings (exterior), and the common areas. */
  unitCount: number | null;
  unitsTotal: number | null;
  buildingCount: number | null;
  commonAreas: string; // '' (not asked), yes, no
  commonAreaSqft: number | null;
  /** Whether the house body itself (siding/stucco/brick) is part of an exterior job. 'no' = only the listed features (fence, deck, shutters, doors, trim, washing...). */
  exteriorBody: string; // '' (not discussed), yes, no
  /** Price editing: rooms and main items the customer took off the price after seeing it. */
  excludedRooms: string[];
  excludedItems: string[];

  // Exterior
  exteriorScope: string; // full, partial
  sidingType: string; // stucco, wood, vinyl, hardie, brick, stone, mixed
  // '' = not asked yet, 'average' = a ranch/rambler/typical one- or two-story (or anything not recognized as ornate),
  // 'ornate' = a style with real architectural detail (Victorian, Georgian, Tudor, Cape Cod, Art Deco, Frank Lloyd
  // Wright and the like) — priced a bit higher for the extra cutting-in and surface that style brings.
  houseStyle: string;
  // '' = not asked yet (priced as wood, the most common default). Trim is almost never the same material as the
  // siding, so this is tracked separately from sidingType — a brick or stucco house still has wood (or aluminum,
  // or stucco pop-out) trim around the windows, doors and roofline.
  trimMaterial: string; // wood, aluminum, vinyl, stucco
  exteriorTrim: string; // yes, no
  soffitsEaves: string; // yes, no, skip
  exteriorShutters: string; // yes, no
  exteriorShutterCount: number | null;
  garageDoor: string; // none, single, double
  entryDoor: string; // yes, no
  railings: string; // none, yes
  railingType: string; // simple, spindles, both
  balconies: string; // none, yes
  balconyCount: number | null;
  deck: string; // none, yes
  deckSize: string; // small, medium, large
  deckLevel: string; // '' (not asked), ground, raised, second_story
  deckUnderside: string; // '' (not asked), yes, no (only asked for a raised deck)
  deckCondition: string; // '' (not asked), good, weathered, peeling, rotted
  fence: string; // none, yes
  fenceLinearFeet: number | null;
  fenceType: string; // picket_4ft, privacy_6ft, chain_link
  gutters: string; // yes, no, skip
  foundation: string; // yes, no, skip
  exteriorWindows: string; // none, trim_only, full
  exteriorWindowCount: number | null;
  overhangs: string; // yes, no, skip
  accessRestrictions: string; // none, some, significant
  exteriorColorChange: string; // same, different
  exteriorCondition: string; // good, fair, poor

  // Prep Work
  prepWork: string[]; // caulking, stain_cover, drywall_repair, wood_rot, wallpaper_removal, power_washing, lead_test, mold_treatment
  caulkingExtent: string; // minor, moderate, extensive
  drywallRepairExtent: string; // minor, moderate, major
  // drywallRepairExtent defaults to 'minor' (not empty), so it can't by
  // itself distinguish "customer said it's minor" from "never discussed" —
  // this tracks whether condition/prep was actually addressed at all, so
  // the "condition" topic doesn't loop forever re-asking something the
  // customer already answered with e.g. "no damage, just nail holes".
  conditionAddressed: boolean;
  // Same problem as conditionAddressed: nothing ever wrote a structured
  // field for "how far along are the other trades" answers, so the
  // reno_context topic's old check (additionalDetails containing the
  // literal word "drywall"/"contractor") almost never matched a realistic
  // answer like "everything installed, just needs paint" and looped.
  renoStageAddressed: boolean;
  woodRotExtent: string; // minor, moderate, major
  wallpaperRooms: number | null;
  popcornCeilingRooms: number | null;

  // Scheduling / access / add-on services
  multiTripRequired: string; // '', yes, no — sequenced work (paint-before-install, cure-time delays) needing a return visit
  specialEquipment: string; // none, extended_ladder, scaffolding, lift
  fixtureRemoval: string; // none, minor, extensive — removing/reinstalling hardware, rods, covers, fixtures around paint work
  hardwareReplacement: string; // yes, no — installing NEW hardware (hinges, knobs, pulls), not just reinstalling existing
  lowVocRequested: string; // yes, no — low-odor/eco-friendly paint requested

  // Property
  squareFeet: number | null;
  stories: number | null;
  ceilingHeight: string; // standard (8 ft), nine_foot, ten_plus (10-11 ft), twelve_plus (12-15 ft), vaulted_mixed (vaulted/cathedral/16 ft+)
  /** Share of the painted area that has the taller ceilings ("high ceilings in the living room" = a part, "throughout" = all). null = all of it. */
  tallCeilingShare: number | null;
  occupancy: string; // vacant, furnished, occupied
  utilities: string; // yes, no
  hoa: string; // yes, no, skip
  timeline: string; // '' (unasked), asap, this_month, no_rush
  /** Specific dates the customer gave, YYYY-MM-DD ('' if none). Used to match painters' availability. */
  startDate: string;
  endDate: string;
  /** "My dates are flexible": painters who are booked until later still show, tagged with when they're free. */
  datesFlexible: boolean;
  afterHoursRequired: string; // '' (unasked), yes, no — commercial jobs needing night/weekend scheduling to avoid disrupting business

  // "Work with again": a painter the customer used before, shown first in the results with their own price.
  preferredPainterId: string;
  preferredPainterName: string;
  /** The ZIP came from the customer's previous job, not from this chat: a different ZIP typed later replaces it. */
  zipFromHistory: boolean;

  // Contact
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  contactNotes: string;

  // Smart Qualifiers
  projectCondition: string; // repaint, new_construction, renovation
  hasStainedWood: string; // yes, no
  bedroomCount: number | null;
  bathroomCount: number | null;
  // The customer's own figure when it had a half in it (1.5): only for reading it back. bathroomCount is the rooms priced.
  bathroomsSaid?: number | null;
  // Whether the "I'm assuming [these rooms]" question has been asked for a whole-house job, so it's only asked once.
  roomAssumptionAddressed: boolean;
  // Rooms a square-footage-sized template wouldn't normally include (office, bonus/family room) that the customer
  // confirmed are actually part of the place, in answer to that question.
  includedExtraRooms: string[];

  // Surface Detail
  trimCondition: string; // new, existing_good, existing_fair
  wallTexture: string; // smooth, textured, heavy_texture
  doorMaterial: string; // wood, metal, fiberglass, vinyl, mixed
  cabinetScope: string; // fronts_only, inside_too
  /** How the cabinets are finished: sprayed (smoothest, costs more), brushed (brushed and rolled). '' = not said. */
  cabinetMethod: string;
  /** What the cabinets and vanities are finished with now: '' (not known yet), painted, bare_wood, stained (varnished or lacquered too), primed (factory-primed), laminate (laminate, melamine, thermofoil). */
  cabinetFinish: string;
  /** The same for the baseboards/trim and the interior doors: '' (not known yet), painted, bare_wood, stained, primed. */
  trimFinish: string;
  doorFinish: string;
  closetShelving: string; // none, wire, built_in, extensive
  stuccoCondition: string; // good, new_stucco, needs_repair
  exteriorRailingMaterial: string; // wood, metal, cable, composite
  interiorRailingMaterial: string; // wood, metal, wrought_iron
  additionalDetails: string;

  // Specialty Services
  /** What the customer said about each item in the job, as "<item>.<question>": "<answer>" (see chatEstimator/itemInterviews.ts). */
  itemAnswers?: Record<string, string>;
  specialtyServices: string[]; // fireplace, beams, built_ins, epoxy, furniture, brick
  fireplaceType: string; // brick_paint, brick_whitewash, stone, mantel_only, full
  fireplaceCount: number | null;
  beamLinearFeet: number | null;
  beamLocation: string; // standard, vaulted
  builtInCount: number | null;
  epoxyGarageSqft: number | null;
  epoxyType: string; // basic, full_system
  furnitureItems: string[];
  /** The job is only movable pieces (chairs, a table, a dresser...), no rooms: the room questions are skipped. */
  itemsOnly: boolean;
  /** The customer said "furniture" without saying which pieces. */
  furnitureUnspecified: boolean;
  /** How many pieces was said (or answered), so it is not asked again. */
  furnitureCountKnown: boolean;
  /** What is being done to the pieces: repaint, restain (refresh the stain), strip_refinish. '' = not said. */
  furnitureTreatment: string;
  /** wood, metal, other. '' = not said. */
  furnitureMaterial: string;
  /** The pieces need sanding before they are finished. */
  furnitureSanding: boolean;
  brickSqft: number | null;
  brickTreatment: string; // paint, whitewash

  // Tracking
  answeredQuestions: number;
  responseStyle: UserResponseStyle;
  responseLengths: number[]; // track length of text answers
  specialtyReferrals: SpecialtyReferral[];
  isHighCostArea: boolean;
  stateComplianceNotes: string[];

  // Photos — some scope descriptions (repair extent, closet shelving,
  // furniture pieces, unusual trim details) are genuinely hard to price
  // sight-unseen, so certain keywords prompt the customer for a picture
  // instead of guessing. photoRequests tracks which prompts have been
  // raised (and whether fulfilled) so the same trigger doesn't fire twice;
  // photos holds what was actually uploaded, forwarded to the painter
  // along with the rest of the job details.
  photoRequests: PhotoRequest[];
  photos: UploadedPhoto[];
}

export interface PhotoRequest {
  id: string;
  /** What to say in "Provide a picture of ___" — e.g. "the closet shelving". */
  label: string;
  fulfilled: boolean;
}

export interface UploadedPhoto {
  id: string;
  url: string;
  description: string;
  /** Which request this fulfilled ("property" for the generic end-of-chat ask). */
  label: string;
}

// ===== Specialty Referrals =====

export interface SpecialtyReferral {
  type: 'lead_paint' | 'asbestos' | 'major_carpentry' | 'mold' | 'electrical' | 'plumbing' | 'structural';
  reason: string;
  severity: 'info' | 'warning' | 'critical';
}

// ===== Estimate Types =====

export interface EstimateLineItem {
  category: string;
  description: string;
  amount: number;
  /** Stable id for main items the customer can take off / add back (undefined = not removable: surcharges, prep, adjustments). */
  key?: string;
}

export interface EstimateBreakdown {
  lineItems: EstimateLineItem[];
  subtotal: number;
  multipliers: { label: string; factor: number }[];
  total: number;
  lowRange: number;
  highRange: number;
  confidence: 'low' | 'medium' | 'high';
  confidenceNote: string;
  /** Set when a multi-room job earned a volume rate (e.g. 0.82 = about 18% off per-square-foot interior pricing). */
  volumeEfficiency?: number;
}

// ===== Supabase Expanded Quote =====

export interface ExpandedQuoteSubmission {
  id?: string;
  created_at?: string;
  zip_code: string;
  state: string;
  year_built: number | null;
  property_type: string;
  project_type: string;
  square_feet: number | null;
  stories: number | null;
  interior_data: Record<string, unknown> | null;
  exterior_data: Record<string, unknown> | null;
  prep_data: Record<string, unknown> | null;
  name: string;
  email: string;
  phone: string;
  notes: string;
  estimated_price: number;
  estimate_low: number;
  estimate_high: number;
  confidence: string;
  specialty_referrals: SpecialtyReferral[];
  response_style: UserResponseStyle;
  status: string;
}
