/**
 * HowTo JSON-LD + visible steps for calculator pages.
 * Steps must match the on-page workflow (inputs → formula → label yields / waste).
 * Do not invent product yields or rates here—cite bag/manufacturer labels in step text.
 */
export type ToolHowTo = {
  name: string;
  steps: { name: string; text: string }[];
};

export const toolHowTo: Record<string, ToolHowTo> = {
  'concrete-calculator': {
    name: 'How to estimate slab concrete bags and yards',
    steps: [
      {
        name: 'Enter slab dimensions',
        text: 'Measure length, width, and thickness (or steps riser/tread/width). Use the shape that matches the pour.',
      },
      {
        name: 'Apply a waste percent',
        text: 'Add waste for irregular edges and spillage (the calculator default is 10%). Round up when ordering.',
      },
      {
        name: 'Read cubic feet, yards, and bags',
        text: 'Divide cubic feet by 27 for yards. Convert bags with the yield on your mix label (QUIKRETE Concrete Mix 1101 lists about 0.60 cu ft per 80 lb bag).',
      },
      {
        name: 'Confirm with the bag or ready-mix order',
        text: 'Match bag size and product name at the store, or convert yards for a ready-mix ticket before delivery day.',
      },
    ],
  },
  'concrete-calculator-post-holes': {
    name: 'How to estimate concrete for post holes',
    steps: [
      {
        name: 'Measure hole diameter and depth',
        text: 'Use the planned hole size (often about three times post width) and depth below frost where required.',
      },
      {
        name: 'Enter post count and waste',
        text: 'Multiply by the number of posts and add a small waste factor for uneven holes.',
      },
      {
        name: 'Convert volume to bags',
        text: 'Read cubic feet and bag counts, then confirm with the yield printed on your concrete mix bag.',
      },
      {
        name: 'Set posts per product instructions',
        text: 'Brace posts plumb and follow Fast-Setting or standard-mix guidance for water and fill method.',
      },
    ],
  },
  'sonotube-concrete-calculator': {
    name: 'How to use this concrete tube / Sonotube calculator',
    steps: [
      {
        name: 'Enter inside diameter and height',
        text: 'Use the clear inside diameter labeled on the cardboard concrete tube (Sonotube or equivalent), plus the fill height of the column. Optional size B covers a second diameter on the same pour.',
      },
      {
        name: 'Optional footing bell or pad',
        text: 'If a flared bell or circular pad sits under the tube, choose that base type and enter its dimensions. Leave “none” for a straight cylinder. This adds planning volume only—it does not design the footing.',
      },
      {
        name: 'Set tube counts and waste',
        text: 'Enter count for each size group and add a small waste percent for spillage when filling tall forms (default about 5%).',
      },
      {
        name: 'Read volume and bag estimates',
        text: 'The calculator uses π × (radius)² × height × count (plus optional base), then bag yields from your mix label (about 0.30 / 0.375 / 0.45 / 0.60 cu ft for 40 / 50 / 60 / 80 lb QUIKRETE 1101). Cross-check tall piers with the bags-per-foot table.',
      },
      {
        name: 'Brace forms before pouring',
        text: 'Place tubes plumb, brace against ovalizing, and confirm footing details required by local code before you pour.',
      },
    ],
  },
  'concrete-footing-calculator': {
    name: 'How to estimate concrete for strip and pad footings',
    steps: [
      {
        name: 'Choose strip or pad and enter dimensions',
        text: 'Select continuous/strip or spread pad. Enter length, width, depth, and the number of segments or pads. Convert width and depth to the units shown before multiplying.',
      },
      {
        name: 'Set waste percent',
        text: 'Add waste for over-dig and form bulge (default 10%). Round ready-mix up when a short load would cost more than the extra yardage.',
      },
      {
        name: 'Read cubic yards and bag counts',
        text: 'Cubic feet ÷ 27 = yards. Bags use published planning yields of about 0.30 / 0.45 / 0.60 cu ft for 40 / 60 / 80 lb mixes (QUIKRETE Concrete Mix 1101 / Sakrete)—confirm the bag you buy.',
      },
      {
        name: 'Optional: toggle rebar for a stick estimate',
        text: 'Turn rebar On for a planning takeoff of longitudinal and cross bars. This is not a structural design—follow drawings and local code for size, spacing, cover, and laps.',
      },
    ],
  },
  'mulch-calculator': {
    name: 'How to estimate mulch by area and depth',
    steps: [
      {
        name: 'Measure bed length and width',
        text: 'Measure each bed or use total square footage of the planting area.',
      },
      {
        name: 'Choose mulch depth',
        text: 'Enter the planned depth (often about 2–3 inches for many beds). Avoid burying tree trunks.',
      },
      {
        name: 'Convert volume to yards or bags',
        text: 'Read cubic feet and yards, then divide by the coverage printed on bagged mulch or order bulk by the yard.',
      },
      {
        name: 'Plan delivery and spreading',
        text: 'Confirm truck access and stage material so you can spread evenly to the depth you entered.',
      },
    ],
  },
  'mulch-calculator-tree-rings': {
    name: 'How to estimate donut mulch for tree rings',
    steps: [
      {
        name: 'Measure outer and inner diameters',
        text: 'Outer diameter is the ring edge; inner diameter is the mulch-free zone at the trunk (do not pile mulch against bark).',
      },
      {
        name: 'Enter mulch depth',
        text: 'Use a shallow, even depth—volcano mulching against the trunk can harm trees.',
      },
      {
        name: 'Read donut volume and bags',
        text: 'The calculator subtracts the inner circle from the outer circle, then multiplies by depth for cubic feet and bag estimates.',
      },
      {
        name: 'Spread in a flat ring',
        text: 'Keep mulch off the trunk flare and taper toward the edges rather than mounding.',
      },
    ],
  },
  'gravel-calculator': {
    name: 'How to estimate gravel tons and yards',
    steps: [
      {
        name: 'Enter length, width, and depth',
        text: 'Measure the area and planned compacted depth for drive, path, or base stone.',
      },
      {
        name: 'Apply waste and density',
        text: 'Add waste for irregular edges. Ton estimates use the density field—confirm bulk density with your supplier because moisture changes weight.',
      },
      {
        name: 'Read cubic yards and tons',
        text: 'Use yards for volume orders and tons when the quarry prices by weight.',
      },
      {
        name: 'Confirm delivery minimums',
        text: 'Call the yard for product type (base vs decorative), density, and truck minimums before ordering.',
      },
    ],
  },
  'french-drain-gravel-calculator': {
    name: 'How to estimate French drain gravel and fabric',
    steps: [
      {
        name: 'Enter trench length, width, and depth',
        text: 'Measure the excavated run. Width and depth are the clear trench section (often about 12 in wide by 18 in deep as a planning starting point—confirm your detail).',
      },
      {
        name: 'Set pipe diameter, fabric overlap, waste, and density',
        text: 'Enter the outside diameter of the perforated pipe so gravel volume subtracts the cylinder. Fabric overlap is the extra wrap width beyond bottom + both walls. Confirm stone density with your yard for ton estimates.',
      },
      {
        name: 'Read gravel yards/tons, fabric area, and pipe length',
        text: 'Order clean drain rock by yards or tons, buy geotextile to cover the wrap width × length, and match pipe length to the trench run (plus fittings).',
      },
      {
        name: 'Plan slope and a legal outlet before you dig',
        text: 'Keep a continuous fall toward an approved discharge. Call 811 for utility locates. This tool is a materials takeoff, not a drainage design.',
      },
    ],
  },
  'topsoil-calculator': {
    name: 'How to estimate topsoil yards and bags',
    steps: [
      {
        name: 'Measure area and fill depth',
        text: 'Enter length and width (or total area) and the average depth of topsoil you will add.',
      },
      {
        name: 'Include settling waste',
        text: 'Add about 10% when the calculator waste field is used so settling and uneven grade do not leave thin spots.',
      },
      {
        name: 'Convert to yards or bags',
        text: 'Divide cubic feet by 27 for yards. For bags, divide cubic feet by the cubic feet printed on the product bag.',
      },
      {
        name: 'Match product to the job',
        text: 'Use screened topsoil for lawn leveling; use a garden blend or raised-bed mix when planting beds need compost content.',
      },
    ],
  },
  'sand-calculator': {
    name: 'How to estimate sand for beds and pavers',
    steps: [
      {
        name: 'Enter area and sand depth',
        text: 'For paver bedding, a common setting bed is about 1 inch over compacted gravel—confirm with your paver manufacturer.',
      },
      {
        name: 'Add waste for screeding',
        text: 'Include extra for screeding loss and corner cuts so you do not run short mid-install.',
      },
      {
        name: 'Read cubic yards (and tons if shown)',
        text: 'Order bedding or masonry sand by the product name specified for the job—play sand is not a substitute for paver bedding sand.',
      },
      {
        name: 'Keep edge restraints in mind',
        text: 'Install edge restraints so sand cannot migrate after compaction and joint filling.',
      },
    ],
  },
  'paver-calculator': {
    name: 'How to estimate pavers, sand, and base',
    steps: [
      {
        name: 'Enter patio size and paver face size',
        text: 'Measure length and width of the paved area and the actual face dimensions of one paver.',
      },
      {
        name: 'Set a waste percent for the pattern',
        text: 'Straight stack often needs about 5–10% extra; diagonal herringbone often needs more for cuts.',
      },
      {
        name: 'Review paver count plus sand and base volumes',
        text: 'The calculator divides area by one paver’s face area, then estimates bedding sand and gravel base from the depths you enter.',
      },
      {
        name: 'Dry-lay and buy matching dye lots',
        text: 'Dry-lay a few rows to confirm the bond pattern, then buy extras from the same dye lot for future repairs.',
      },
    ],
  },
  'fence-calculator': {
    name: 'How to estimate fence posts, rails, and pickets',
    steps: [
      {
        name: 'Enter total run length and post spacing',
        text: 'Sections = ceil(length ÷ spacing); posts = sections + 1. Six to eight feet is common for many wood privacy runs.',
      },
      {
        name: 'Set rails per section and picket size',
        text: 'Enter rails per bay and picket width plus gap so the tool can estimate picket count along the run.',
      },
      {
        name: 'Review the materials list',
        text: 'Copy posts, rails, pickets, and optional concrete bags. Override bags-per-post after running the post-hole calculator for solid fills.',
      },
      {
        name: 'Account for gates and corners',
        text: 'Add gate posts and hardware separately; corners may need extra posts or bracing beyond a straight run.',
      },
    ],
  },
  'deck-material-calculator': {
    name: 'How to estimate deck boards and joists',
    steps: [
      {
        name: 'Enter deck length and width',
        text: 'Use the rectangular footprint of the deck surface you will cover with boards.',
      },
      {
        name: 'Set board face width and joist spacing',
        text: 'Enter actual face width including gap. Joists are often 16 inches on center—follow decking manufacturer span tables when they require 12 inches.',
      },
      {
        name: 'Read boards, joists, and fasteners',
        text: 'Use the board and joist counts for a shopping list; screw counts scale with linear feet of decking.',
      },
      {
        name: 'Pair with footing concrete if needed',
        text: 'Size pier concrete separately with the deck footing or Sonotube calculator before you order framing lumber.',
      },
    ],
  },
  'shed-materials-calculator': {
    name: 'How to estimate shed studs and sheathing',
    steps: [
      {
        name: 'Enter floor size and wall height',
        text: 'Use the rectangular footprint and finished wall height to the top plate.',
      },
      {
        name: 'Set stud spacing and roof pitch',
        text: 'Common planning spacing is 16 inches on center. Pitch is inches of rise per 12 inches of run (default 4/12).',
      },
      {
        name: 'Read studs, plates, and 4×8 sheets',
        text: 'Use the planning stud count and plate linear feet for a lumber list; wall and roof sheet counts include your waste percent.',
      },
      {
        name: 'Add openings, rafters, and the pad separately',
        text: 'Sketch door and window kings/jacks, size rafters or trusses from span tables, then estimate the slab or piers with the concrete tools.',
      },
    ],
  },
  'deck-footing-calculator': {
    name: 'How to estimate deck footing count and concrete',
    steps: [
      {
        name: 'Enter deck size and post / beam spacing',
        text: 'Use the rectangular footprint plus how far posts sit apart along each beam and how far beam lines sit across the width.',
      },
      {
        name: 'Choose freestanding or attached layout',
        text: 'Attached decks omit the house-side post row when a ledger carries that edge. Freestanding decks count posts on all sides of the grid.',
      },
      {
        name: 'Enter frost depth, hole diameter, and optional Sonotube size',
        text: 'Paste your local frost-line depth for hole depth. Optional Sonotube inside diameter drives concrete volume when the tube sits inside a wider hole.',
      },
      {
        name: 'Read footing count, volumes, and bags',
        text: 'Confirm bag yields on your mix label (QUIKRETE Concrete Mix 1101 lists about 0.60 cu ft per 80 lb bag). Check local code before you dig.',
      },
    ],
  },
  'roof-pitch-calculator': {
    name: 'How to convert roof rise and run to pitch',
    steps: [
      {
        name: 'Measure rise over a known run',
        text: 'Prefer an attic or rake measurement. Rise over 12 inches of run is the X in an X/12 pitch.',
      },
      {
        name: 'Enter rise and run in the calculator',
        text: 'The tool reports pitch (X-in-12), approximate angle, and percent slope from the same triangle.',
      },
      {
        name: 'Note the area factor when estimating materials',
        text: 'Use pitch-based area factors (for example IKO lists 1.118 for 6:12) when converting plan area to roof surface for shingles.',
      },
      {
        name: 'Work safely on roofs',
        text: 'Use fall protection on roof surfaces; attic measurements are safer when accessible.',
      },
    ],
  },
  'roofing-shingles-calculator': {
    name: 'How to use this shingle estimator (square feet to squares)',
    steps: [
      {
        name: 'Enter plan length, width, and pitch',
        text: 'Measure the building footprint and select the roof pitch so the tool can apply an area factor to get roof square feet.',
      },
      {
        name: 'Add waste for hips, valleys, and cuts',
        text: 'Simple roofs may need about 10% waste; complex roofs need more—follow manufacturer estimating guidance.',
      },
      {
        name: 'Read squares and bundles',
        text: 'Roof squares = roof square feet ÷ 100. Bundle counts use bundles per square from the shingle wrapper (often three for many strip shingles).',
      },
      {
        name: 'Confirm starter, ridge, and underlayment separately',
        text: 'This rectangle model estimates field shingles; order starter, hip/ridge, and underlayment from the manufacturer’s accessory guidance.',
      },
    ],
  },
  'paint-calculator': {
    name: 'How to estimate paint gallons for walls',
    steps: [
      {
        name: 'Enter room length, width, and height',
        text: 'Measure the room so the calculator can form wall area from the perimeter times ceiling height.',
      },
      {
        name: 'Subtract doors and windows',
        text: 'Enter door and window counts (or areas) so openings are removed from the paintable wall area.',
      },
      {
        name: 'Set coats and coverage',
        text: 'Divide paintable area by label coverage per coat, then multiply by coats. BEHR lists about 250–400 sq ft per gallon per coat for several interior lines; confirm the can you buy.',
      },
      {
        name: 'Buy matching tint lots',
        text: 'Round up to whole containers from the same tint batch and account for primer separately when the label requires it.',
      },
    ],
  },
  'retaining-wall-calculator': {
    name: 'How to estimate retaining wall blocks and base',
    steps: [
      {
        name: 'Enter wall length and height',
        text: 'Measure the exposed wall face. Block counts use the face area of one block from the dimensions you enter.',
      },
      {
        name: 'Set block size and waste',
        text: 'Use the manufacturer’s listed block face size and add waste for cuts and breakage.',
      },
      {
        name: 'Review courses, blocks, and base volume',
        text: 'The calculator estimates courses from height, total blocks, and crushed-stone base volume from base depth and width fields.',
      },
      {
        name: 'Follow the block system’s engineering limits',
        text: 'Height, geogrid, drainage, and surcharge rules come from the block manufacturer—this tool is a materials takeoff, not a structural design.',
      },
    ],
  },
  'grass-seed-calculator': {
    name: 'How to estimate grass seed per 1,000 sq ft',
    steps: [
      {
        name: 'Measure lawn square footage',
        text: 'Enter the area you will seed (new lawn or overseed).',
      },
      {
        name: 'Enter the bag rate per 1,000 sq ft',
        text: 'Copy the new-lawn or overseed rate printed on your seed bag. Many cool-season blends list about 3–4 lb per 1,000 sq ft for new lawns and a lower overseed rate.',
      },
      {
        name: 'Read total pounds (and kilograms)',
        text: 'Seed needed = (lawn sq ft ÷ 1,000) × rate. Use the new-lawn field for bare soil and the overseed field for thickening existing turf.',
      },
      {
        name: 'Calibrate the spreader',
        text: 'Set the spreader to the bag chart, split seed into two perpendicular passes, and keep seed in firm contact with soil for germination.',
      },
    ],
  },
  'fertilizer-calculator': {
    name: 'How to convert nitrogen rate to product pounds',
    steps: [
      {
        name: 'Enter lawn area',
        text: 'Measure the turf area you will fertilize in square feet.',
      },
      {
        name: 'Set desired nitrogen per 1,000 sq ft',
        text: 'Use the nitrogen target from local extension guidance or your fertility plan (for example 1 lb N per 1,000 sq ft for a single application).',
      },
      {
        name: 'Enter the fertilizer analysis',
        text: 'Read the N-P-K percentages on the bag (a 25-0-5 product is 25% nitrogen by weight).',
      },
      {
        name: 'Read product pounds and bag count',
        text: 'Product lb = (area ÷ 1,000) × (desired N ÷ nitrogen fraction). Buy whole bags and follow label timing and water-in instructions.',
      },
    ],
  },
  'raised-bed-soil-calculator': {
    name: 'How to estimate soil for a raised bed',
    steps: [
      {
        name: 'Measure interior length, width, and fill depth',
        text: 'Use inside dimensions of the box and the depth you will fill with mix.',
      },
      {
        name: 'Read cubic feet and yards',
        text: 'Volume = length × width × depth. An 8×4 ft bed 12 inches deep is 32 cu ft (~1.2 cu yd).',
      },
      {
        name: 'Choose a mix strategy',
        text: 'Deep beds often use bulk topsoil/compost blends for most of the volume with a finer mix near the top—avoid pure play sand as the only fill.',
      },
      {
        name: 'Order bags or bulk to match volume',
        text: 'Divide cubic feet by the bag size printed on the product, or order bulk by the yard for large beds.',
      },
    ],
  },
  'asphalt-calculator': {
    name: 'How to estimate asphalt tons for a driveway or pad',
    steps: [
      {
        name: 'Measure length, width, and compacted depth',
        text: 'Use the finished paved footprint and the compacted thickness the paving plan calls for (often about 2–3 inches of surface mix over base).',
      },
      {
        name: 'Confirm mix density',
        text: 'Default density is 145 lb/cu ft for compacted hot-mix asphalt (common FHWA / industry planning weight). Override with the plant mix density when you have it.',
      },
      {
        name: 'Add a small overage',
        text: 'The calculator default is 5% for edges and thin spots. Irregular driveways may need more.',
      },
      {
        name: 'Read tons and cubic yards',
        text: 'Tons = (area × depth in feet × density) ÷ 2,000. Order from the plant by the ton and confirm base stone separately with the gravel calculator.',
      },
    ],
  },
  'brick-calculator': {
    name: 'How to estimate bricks or concrete blocks for a wall',
    steps: [
      {
        name: 'Choose clay brick or CMU mode',
        text: 'Clay brick defaults to a modular 7⅝ × 2¼ in face. Concrete block (CMU) defaults to a 15⅝ × 7⅝ in face (nominal 8×16 module with a ⅜ in joint).',
      },
      {
        name: 'Enter wall length and height',
        text: 'Measure the face area to cover. Subtract door and window openings before you order.',
      },
      {
        name: 'Set unit size, mortar joint, and waste',
        text: 'Use the actual face sizes from the manufacturer. A ⅜ in joint is the usual modular default. Add about 5% waste for cuts and breakage.',
      },
      {
        name: 'Read courses and unit counts',
        text: 'Units = courses × units per course from the mortar module. Glen-Gery lists about 6.86 modular bricks per square foot with a ⅜ in joint.',
      },
    ],
  },
  'lumber-calculator': {
    name: 'How to calculate board feet, pieces, and lumber weight',
    steps: [
      {
        name: 'Enter nominal thickness, width, and length',
        text: 'Softwood board feet use nominal size (a 2×4 uses 2 and 4, not 1½ × 3½). Length is the actual piece length in feet.',
      },
      {
        name: 'Choose pieces → board feet or board feet → pieces',
        text: 'Count identical pieces to total board feet, or enter a target board-foot purchase and convert to pieces of that size.',
      },
      {
        name: 'Pick species / condition for weight',
        text: 'Choose SPF, Douglas fir-larch, or southern pine kiln-dried, or green/wet treated southern pine. Custom density overrides the preset. Weight uses the dressed section × density.',
      },
      {
        name: 'Read board feet, linear feet, and weight',
        text: 'Board feet per piece = (T × W × L) ÷ 12. Weight = (actual T × actual W × L × 12) ÷ 1728 × density. Results show lb and kg per piece and per linear foot.',
      },
    ],
  },
  'rebar-calculator': {
    name: 'How to estimate rebar for a concrete slab',
    steps: [
      {
        name: 'Enter slab length and width',
        text: 'Use the plan dimensions of the pour. This tool estimates the rebar mat only—use the concrete calculator for yards and bags.',
      },
      {
        name: 'Set on-center spacing and bar size',
        text: 'Many residential slabs use #3 or #4 bar at 12–18 in on center each way. ACI 318 caps shrinkage/temperature spacing at the lesser of 5× thickness or 18 in for many slabs—confirm with drawings and local code.',
      },
      {
        name: 'Choose stick length and waste',
        text: 'Yards often stock 20 ft or 40 ft sticks. Add about 10% for laps, cuts, and chairs unless the detail shows exact lengths.',
      },
      {
        name: 'Read bar counts, linear feet, and sticks',
        text: 'Bars each way = floor(span ÷ spacing) + 1. Total linear feet ÷ stick length (with waste) gives the stick count to buy.',
      },
    ],
  },
  'concrete-slab-cost-calculator': {
    name: 'How to estimate concrete slab cost from your quotes',
    steps: [
      {
        name: 'Enter slab dimensions and waste',
        text: 'Measure length, width, and thickness. Keep the default 10% waste unless your site is unusually clean or rough.',
      },
      {
        name: 'Choose ready-mix or bags and paste your price',
        text: 'Replace the labeled example $/yd or $/bag with the plant ticket or store shelf price. Bag yields match the concrete volume calculator.',
      },
      {
        name: 'Add optional line items you have priced',
        text: 'Enter gravel base, rebar or mesh, forms, delivery/short-load fees, and labor per sq ft only when you have real quotes—leave the rest at $0.',
      },
      {
        name: 'Read volume, material cost, total, and $/sq ft',
        text: 'Use cost per square foot to compare pad sizes. Double-check yards or bags on the concrete calculator before you order.',
      },
    ],
  },
  'concrete-steps-calculator': {
    name: 'How to estimate concrete for poured steps',
    steps: [
      {
        name: 'Enter stair width, step count, riser, and tread',
        text: 'Use the finished stair width and the rise/tread you will form. Convert inches carefully when switching units.',
      },
      {
        name: 'Apply waste',
        text: 'Add waste for form flex and spillage (default 10%). Round up when ordering bags.',
      },
      {
        name: 'Read cubic feet, yards, and bags',
        text: 'Solid-fill volume uses width × tread × riser × n(n+1)/2. Convert bags with the yield on your mix label (QUIKRETE 1101 lists about 0.60 cu ft per 80 lb bag).',
      },
      {
        name: 'Confirm footing and steel separately',
        text: 'This tool sizes stair fill only. Check frost footings and rebar on their own calculators or drawings before you pour.',
      },
    ],
  },
  'sod-calculator': {
    name: 'How to estimate sod rolls and pallets',
    steps: [
      {
        name: 'Measure lawn length and width',
        text: 'Split irregular yards into rectangles and add areas, or enter one rectangle at a time.',
      },
      {
        name: 'Set waste and coverage',
        text: 'Enter waste for cuts (often 5–10%) and the square feet per roll and per pallet from your supplier ticket.',
      },
      {
        name: 'Read pieces and pallets',
        text: 'The calculator multiplies area by waste, then rounds up rolls and pallets so you do not short the order.',
      },
      {
        name: 'Schedule install',
        text: 'Confirm harvest and delivery timing with the farm; sod does not wait like a bag of seed.',
      },
    ],
  },
  'paver-base-calculator': {
    name: 'How to estimate paver or wall-base gravel',
    steps: [
      {
        name: 'Enter pad or trench dimensions',
        text: 'Use length and width of the patio pad or retaining-wall base trench, plus the finished compacted depth.',
      },
      {
        name: 'Add compaction waste',
        text: 'Include waste for spill and uneven subgrade (default 10%). Depth is the compacted target, not loose dump height.',
      },
      {
        name: 'Read yards and tons',
        text: 'Convert cubic feet to yards and estimate tons at about 2,700 lb/cu yd unless your quarry gives a ticket density.',
      },
      {
        name: 'Order sand and pavers separately',
        text: 'Bedding sand and paver piece counts are not included—run those tools after the base is sized.',
      },
    ],
  },
  'mulch-calculator-circular-beds': {
    name: 'How to estimate mulch for a circular bed',
    steps: [
      {
        name: 'Measure bed diameter and depth',
        text: 'Measure across the planting circle and choose depth (often 2–3 inches for organic mulch).',
      },
      {
        name: 'Compute circle area and volume',
        text: 'Area = π × (diameter ÷ 2)². Volume = area × (depth inches ÷ 12).',
      },
      {
        name: 'Convert to bags or yards',
        text: 'Read cubic yards and ceil bag counts for 2 and 3 cu ft bags, then confirm bag size on the label.',
      },
      {
        name: 'Keep mulch off stems',
        text: 'Pull mulch back from trunks and crowns. Use the tree-ring tool when a trunk keep-out hole is required.',
      },
    ],
  },
  'stair-stringer-calculator': {
    name: 'How to lay out a stair stringer',
    steps: [
      {
        name: 'Measure finished-floor rise',
        text: 'Measure from finished lower floor to finished upper floor. Enter that total rise and your max riser (often 7¾ in for planning).',
      },
      {
        name: 'Set tread depth or available run',
        text: 'Use a planning tread (often ≥10 in) or divide available total run by the tread count after risers are known.',
      },
      {
        name: 'Read risers, run, stringer length, and angle',
        text: 'Risers = ceil(rise ÷ max). Treads = risers − 1. Stringer length = √(rise² + run²). Confirm IRC planning flags before you cut.',
      },
      {
        name: 'Buy board stock longer than the hypotenuse',
        text: 'Leave room for end cuts. Size 2×12 stock with the lumber calculator; poured stairs stay on the concrete steps tool.',
      },
    ],
  },
  'fill-dirt-calculator': {
    name: 'How to estimate fill dirt yards',
    steps: [
      {
        name: 'Pick shape and measure the area',
        text: 'Enter a rectangle, circle, or wedge. For slopes, set deep and shallow ends so depth averages correctly.',
      },
      {
        name: 'Choose soil type and waste',
        text: 'Sand/gravel, loam, or clay sets the loose factor (FM 5-434 planning ratios). Add a small waste percent for uneven grade.',
      },
      {
        name: 'Read in-place vs order (loose) yards',
        text: 'In-place yards match the hole. Order yards include compaction swell and waste. Add supplier density only when you need tons.',
      },
      {
        name: 'Keep structural fill separate',
        text: 'Foundations, road base, and engineered wall backfill need a compaction spec—this tool is a materials ticket only.',
      },
    ],
  },
  'rafter-length-calculator': {
    name: 'How to calculate common rafter length',
    steps: [
      {
        name: 'Enter span or run and pitch',
        text: 'For a centered ridge, run = span ÷ 2. Pitch is inches of rise per 12 in of run (for example 6 for 6/12).',
      },
      {
        name: 'Add overhang and ridge thickness',
        text: 'Horizontal overhang converts along the slope. Half the ridge board thickness is deducted along the rafter.',
      },
      {
        name: 'Optional: building length and spacing',
        text: 'Enter length and 12/16/19.2/24 in spacing to count rafters per side (ceil + 1) and both sides of a simple gable.',
      },
      {
        name: 'Confirm size with span tables',
        text: 'This page is geometry only. Check AWC span tables or an engineer for rafter depth; use the shingles calculator for squares.',
      },
    ],
  },
  'salt-brine-calculator': {
    name: 'How to mix and dose driveway salt brine',
    steps: [
      {
        name: 'Measure driveway or walk area',
        text: 'Enter sq ft (or sq m) of pavement you will spray, or switch to a target finished brine volume for a known sprayer fill.',
      },
      {
        name: 'Set the application rate',
        text: 'Use 0.5–0.75 gal finished brine per 1,000 sq ft unless your local guidance says otherwise (default 0.625).',
      },
      {
        name: 'Mix 23.3% NaCl brine',
        text: 'Add 2.5 lb rock salt per US gallon of water (~304 g/L). Dissolved mix yields about 2.3 lb salt per finished gallon.',
      },
      {
        name: 'Fill sprayers and apply safely',
        text: 'Use the batch breakdown for 1, 2, or 4 gal pump sprayers. Avoid new unsealed concrete, rinse the sprayer, and skip brine below about 15–20°F when sand or CMA is better.',
      },
    ],
  },
};
