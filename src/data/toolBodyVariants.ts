/** Variant calculator bodies (long-tail presets). */
export const toolBodyVariants: Record<string, string> = {
  'concrete-steps-calculator': `
      <h2>How do you calculate concrete for solid poured steps?</h2>
      <p>Solid poured steps fill a wedge of concrete behind each riser and tread. Volume (cu ft) = width_ft × tread_ft × riser_ft × n(n+1)/2, where n is the number of steps. Convert rise and tread from inches to feet before you multiply. Default waste is 10%.</p>
      <p>Bag counts use QUIKRETE Concrete Mix No. 1101 planning yields of about 0.30 / 0.45 / 0.60 cu ft for 40 / 60 / 80 lb bags—confirm the label on the mix you buy.</p>

      <h2>Solid stair fill formula</h2>
      <p>Multiply stair width × tread × riser × n(n+1)/2 for cubic feet of solid fill. The triangular series adds each stacked tread; plain n×width×tread×riser undercounts.</p>
      <p>Example: three steps at 7 in rise and 11 in tread with a 3 ft wide flight: tread_ft = 11/12, riser_ft = 7/12, n(n+1)/2 = 6. Volume = 3 × (11/12) × (7/12) × 6 ≈ <strong>9.625 cu ft</strong> before waste. With 10% waste → about <strong>10.588 cu ft</strong>.</p>

      <h2>Worked example: 3 steps, 7″ × 11″, 3 ft wide</h2>
      <p>Net concrete ≈ 9.625 cu ft (under 0.36 cu yd). After 10% waste you're near 10.6 cu ft—usually a bag-mix job if you can stage pours.</p>
      <div class="table-scroll">
      <table>
        <caption>3-step flight after 10% waste (~10.588 cu ft)</caption>
        <thead><tr><th>Bag size</th><th>QUIKRETE 1101 planning yield</th><th>Bags (ceil)</th></tr></thead>
        <tbody>
          <tr><td>40 lb</td><td>0.30 cu ft</td><td>36</td></tr>
          <tr><td>60 lb</td><td>0.45 cu ft</td><td>24</td></tr>
          <tr><td>80 lb</td><td>0.60 cu ft</td><td>18</td></tr>
        </tbody>
      </table>
      </div>
      <div class="takeaway"><strong>Key takeaway:</strong> Solid-fill steps are not the same volume as a flat slab. Don't swap in rectangle math from the <a href="/calculators/concrete-calculator/">concrete slab calculator</a> unless you're pouring a slab.</div>

      <h2>How many bags of concrete for porch steps?</h2>
      <p>For the worked example, plan on <strong>18 × 80 lb</strong>, <strong>24 × 60 lb</strong>, or <strong>36 × 40 lb</strong> bags after waste. Bigger flights scale fast—compare ready-mix once you're past about a cubic yard.</p>
      <p>More bag charts: <a href="/guides/how-many-bags-of-concrete/">how many bags of concrete</a>. Related tools live in the <a href="/hubs/concrete/">concrete hub</a>, including the <a href="/calculators/concrete-footing-calculator/">footing calculator</a>, <a href="/calculators/rebar-calculator/">rebar calculator</a>, and <a href="/calculators/concrete-slab-cost-calculator/">concrete slab cost calculator</a> when you have plant or bag quotes.</p>

      <h2>Do steps need footings or rebar?</h2>
      <p>Often yes at the code level, but this tool only sizes concrete volume for the stair mass you enter. Frost depth and steel layout belong on the drawing.</p>
      <p>Landing mats: <a href="/calculators/rebar-calculator/">rebar calculator</a>. Strip under the bottom step: <a href="/calculators/concrete-footing-calculator/">concrete footing calculator</a>.</p>

      <h2>Common mistakes</h2>
      <ul>
        <li>Multiplying by n only instead of n(n+1)/2.</li>
        <li>Leaving rise/tread in inches while width is already in feet.</li>
        <li>Skipping waste on tight forms and nose overhangs.</li>
        <li>Assuming every brand matches QUIKRETE 1101 yields without reading the bag.</li>
      </ul>

      <h2>Shopping checklist</h2>
      <ul>
        <li>Write down net cu ft, waste %, and bag size you can lift.</li>
        <li>Stage forms and release agent before the first bag.</li>
        <li>Order footing concrete separately if the bottom step ties into a frost footing.</li>
        <li>Keep one spare bag; cold joints on the top tread look worse than leftover mix.</li>
      </ul>

      <h2>Assumptions and limits</h2>
      <p><strong>Planning estimate only.</strong> Assumes uniform rise, tread, and width with solid fill—not hollow block or precast. Does not design structural capacity or code dimensions. Bag yields follow QUIKRETE 1101 published coverage.</p>

      <h2>Light touch: bags vs ready-mix for larger flights</h2>
      <p>The worked three-step example stays a bag-mix job for many DIYers. Bigger flights scale fast—compare ready-mix once you pass about a cubic yard. Landing mats and strip footings still need their own tools linked on this page. Confirm rise/tread units (inches vs feet) every time you change an input.</p>

      <h2>When the stair pour needs a footing</h2>
      <p>Solid stair fill volume is not the footing under the bottom step. If local code wants a frost footing or thickened edge, size that strip or pad on the concrete footing calculator and keep the stair mass on this page. Rebar in landings belongs on the rebar calculator. Do not swap in flat slab math from the main concrete calculator unless you are pouring a slab landing separately.</p>
      <p>Confirm rise and tread units every time—leaving 7 and 11 in inches while width is already in feet is the classic over-order. Nose overhangs and tight forms deserve a waste factor; cold joints on the top tread look worse than leftover mix.</p>

      <h2>Scaling the n(n+1)/2 stair series</h2>
      <p>Four steps at the same 7″ × 11″ × 3 ft geometry use n(n+1)/2 = 10 instead of 6, so volume jumps from about 9.63 cu ft to about 16.04 cu ft before waste. Five steps use 15 in the series factor. That is why swapping in flat rectangle math undercounts a solid stair pour.</p>
      <div class="table-scroll">
      <table>
        <caption>3 ft wide, 7″ rise, 11″ tread (before waste)</caption>
        <thead><tr><th>Steps n</th><th>n(n+1)/2</th><th>~Cu ft</th><th>~80 lb bags after 10% waste</th></tr></thead>
        <tbody>
          <tr><td>2</td><td>3</td><td>~4.81</td><td>~9</td></tr>
          <tr><td>3</td><td>6</td><td>~9.63</td><td>~18</td></tr>
          <tr><td>4</td><td>10</td><td>~16.04</td><td>~30</td></tr>
          <tr><td>5</td><td>15</td><td>~24.06</td><td>~45</td></tr>
        </tbody>
      </table>
      </div>
      <p>Bag yields follow QUIKRETE 1101 planning figures (~0.30 / 0.45 / 0.60 cu ft). Compare ready-mix once you pass about a cubic yard. Size footings under the stair separately.</p>

      <h2>Forms, noses, and finish timing</h2>
      <p>Solid stair forms need to hold a wedge of wet concrete without bulging. Brace the riser boards; a belly in the form shows forever on the finished face. Release agent on the forms makes stripping cleaner—plan that before the first bag is mixed.</p>
      <p>Nose overhangs and tooled edges take finish time. Work from the bottom step up if that matches your forming sequence, and do not leave a cold joint on the tread people see every day. Keep one spare bag sealed until the pour is clearly finished; opening it beats a thin top tread.</p>
      <p>When the stair ties into a landing slab, pour or joint according to the plan so the stair mass and landing are detailed correctly. Volume for the landing rectangle belongs on the slab calculator, not in the n(n+1)/2 series.</p>
      <h2>Ready-mix vs bags as flights grow</h2>
      <p>Three steps at the default geometry stay near 10.6 cu ft after waste—bag territory for many DIYers. Five steps near 24 cu ft before waste climb past a cubic yard after waste and finish work. That is the moment to price a short-load truck against lifting forty-plus 80 lb bags up a forming bay. Access still wins: if a chute cannot reach the forms, bags may remain the practical path even when yards look “large.”</p>
      <p>Stage forms and release agent the day before so pour morning is only mixing, placing, and finishing.</p>
      <p class="meta-row">Formulas are unit-tested TypeScript—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>
  `,
  'sod-calculator': `
      <h2>How much sod do I need for my lawn?</h2>
      <p>Area = length × width. With waste: area × (1 + waste%). Pieces = ceil(area_with_waste ÷ sq ft per roll). Pallets = ceil(area_with_waste ÷ sq ft per pallet). Override the 10 sq ft / 450 sq ft defaults with your supplier ticket.</p>
      <p>This page is for sod rolls or slabs. Seeding stays on the <a href="/calculators/grass-seed-calculator/">grass seed calculator</a>.</p>

      <h2>Sod area and piece formula</h2>
      <p>Measure the lawn rectangle (or split irregular yards into rectangles and add). Defaults (10 sq ft/roll, 450 sq ft/pallet) are common retail planning figures—not brand guarantees.</p>

      <h2>Worked example: 50×20 ft lawn, 5% waste</h2>
      <p>Area = <strong>1,000 sq ft</strong>. With 5% waste → <strong>1,050 sq ft</strong>. At 10 sq ft/piece → <strong>105 rolls</strong>. At 450 sq ft/pallet → <strong>3 pallets</strong>.</p>
      <div class="table-scroll">
      <table>
        <caption>50×20 ft lawn — planning defaults</caption>
        <thead><tr><th>Input</th><th>Value</th></tr></thead>
        <tbody>
          <tr><td>Net area</td><td>1,000 sq ft</td></tr>
          <tr><td>With 5% waste</td><td>1,050 sq ft</td></tr>
          <tr><td>Rolls @ 10 sq ft</td><td>105</td></tr>
          <tr><td>Pallets @ 450 sq ft</td><td>3</td></tr>
        </tbody>
      </table>
      </div>
      <div class="takeaway"><strong>Key takeaway:</strong> Sod math is area plus waste, then round up on pieces and pallets. Change roll size the second your supplier quotes a different coverage.</div>

      <h2>Sod vs grass seed — which calculator?</h2>
      <p>Sod is instant cover with freight and install timing. Seed is cheaper per thousand square feet but needs weeks of watering. After sod is down, size nitrogen with the <a href="/calculators/fertilizer-calculator/">fertilizer calculator</a> and <a href="/guides/fertilizer-nitrogen-per-1000-sq-ft/">fertilizer nitrogen per 1,000 sq ft</a>. Import soil first with the <a href="/calculators/topsoil-calculator/">topsoil calculator</a>. Seeding rates: <a href="/guides/grass-seed-per-sq-ft/">grass seed per sq ft</a>. More lawn tools: <a href="/hubs/lawn/">lawn hub</a>.</p>

      <h2>How much extra sod should I order?</h2>
      <p>Most crews budget <strong>5–10% waste</strong> for cuts along beds and corners. Curves push toward the high end. Short orders mean a second delivery while the first pallets cook on the driveway.</p>

      <h2>Common mistakes</h2>
      <ul>
        <li>Using a seed bag rate instead of sq ft per roll on the sod ticket.</li>
        <li>Forgetting waste, then trimming every bed line tight.</li>
        <li>Assuming every pallet is 450 sq ft.</li>
        <li>Scheduling delivery before topsoil is graded.</li>
      </ul>

      <h2>Shopping checklist</h2>
      <ul>
        <li>Confirm roll and pallet coverage on the phone; type them into the calculator.</li>
        <li>Line up install within the farm's harvest window.</li>
        <li>Pre-irrigate subgrade lightly so edges don't lift.</li>
        <li>Plan starter fertilizer and watering before the truck arrives.</li>
      </ul>

      <h2>Assumptions and limits</h2>
      <p><strong>Planning estimate only.</strong> Treats the lawn as your entered length × width. Roll/pallet sizes are user inputs—defaults are placeholders until the supplier confirms. No brand yields are invented.</p>

      <h2>Delivery timing and soil prep</h2>
      <p>Schedule delivery inside the farm’s harvest window. Pre-grade and lightly irrigate subgrade so edges do not lift. Size import soil with the <a href="/calculators/topsoil-calculator/">topsoil calculator</a> first. After sod is down, size nitrogen with the <a href="/calculators/fertilizer-calculator/">fertilizer calculator</a>. Seeding instead: <a href="/calculators/grass-seed-calculator/">grass seed calculator</a> and <a href="/guides/grass-seed-per-sq-ft/">seed guide</a>. More lawn tools: <a href="/hubs/lawn/">lawn hub</a>.</p>
      <p>Most crews budget 5–10% waste for cuts along beds and curves. Short orders mean a second delivery while the first pallets cook on the driveway. Override 10 sq ft/roll and 450 sq ft/pallet defaults with your supplier ticket.</p>
      <p class="meta-row">Formulas are unit-tested TypeScript—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>


  `,
  'paver-base-calculator': `
      <h2>How much gravel do I need for a paver base?</h2>
      <p>Paver base here means compacted gravel or crushed stone under pavers—or the same material in a retaining-wall footing trench. Volume = length × width × depth, plus waste for compaction and spill. Tons use a mid planning density of about <strong>2,700 lb/cu yd</strong>.</p>
      <p>Not for French drains—use the <a href="/calculators/french-drain-gravel-calculator/">French drain gravel calculator</a> when pipe volume matters.</p>

      <h2>Paver base volume formula</h2>
      <p>Volume (cu ft) = L × W × depth_ft. Yards = cu ft ÷ 27. With waste, multiply by (1 + waste%). Tons ≈ cu yd × 2700 ÷ 2000. Enter the <strong>finished compacted depth</strong>, not fluffy dump depth.</p>
      <p>Depth layers for gravel vs bedding sand: <a href="/guides/paver-base-gravel-and-sand-depth/">paver base gravel and sand depth</a>.</p>

      <h2>Worked example: 20×4 ft at 6″, 10% waste</h2>
      <p>Area = 80 sq ft. Depth = 0.5 ft. Net = <strong>40 cu ft ≈ 1.481 cu yd</strong>. With 10% waste ≈ <strong>1.63 cu yd ≈ 2.2 tons</strong> at 2,700 lb/yd³.</p>
      <div class="table-scroll">
      <table>
        <caption>20×4 ft @ 6 in compacted base</caption>
        <thead><tr><th>Stage</th><th>Cu ft</th><th>Cu yd</th><th>Tons @ 2700</th></tr></thead>
        <tbody>
          <tr><td>Net</td><td>40</td><td>1.481</td><td>~2.0</td></tr>
          <tr><td>+10% waste</td><td>44</td><td>~1.63</td><td>~2.2</td></tr>
        </tbody>
      </table>
      </div>
      <div class="takeaway"><strong>Key takeaway:</strong> Order base by compacted yards or tons, not paver sq ft alone. Sand and pavers are separate—see the <a href="/calculators/sand-calculator/">sand calculator</a> and <a href="/calculators/paver-calculator/">paver calculator</a>.</div>

      <h2>Can I use this for a retaining wall gravel base?</h2>
      <p>Yes—for the compactable gravel trench under wall block (“paver base for retaining wall”), not the decorative caps. Block counts belong on the <a href="/calculators/retaining-wall-calculator/">retaining wall calculator</a> and in <a href="/guides/retaining-wall-blocks-and-base/">retaining wall blocks and base</a>.</p>

      <h2>How does this compare to the gravel calculator?</h2>
      <p>Same rectangle math. This page frames defaults and links for paver and wall-base jobs. General pads: <a href="/calculators/gravel-calculator/">gravel calculator</a>. More: <a href="/hubs/landscape/">landscape hub</a>, <a href="/hubs/outdoor-structures/">outdoor structures hub</a>.</p>

      <h2>Common mistakes</h2>
      <ul>
        <li>Ordering loose depth and skipping compaction.</li>
        <li>Using drain rock where crusher run is specified for bearing.</li>
        <li>Mixing base gravel volume with thin bedding sand.</li>
        <li>Sizing a French drain on this pad tool.</li>
      </ul>

      <h2>Shopping checklist</h2>
      <ul>
        <li>Confirm material name with the quarry (crusher run, ¾″ minus, etc.).</li>
        <li>Ask if price is per ton or per yard.</li>
        <li>Stage geotextile, edge restraints, and a plate compactor.</li>
        <li>Measure depth in several spots after each lift.</li>
      </ul>

      <h2>Assumptions and limits</h2>
      <p><strong>Planning estimate only.</strong> Assumes uniform depth. The 2,700 lb/cu yd factor is a mid estimate—confirm with your supplier. Does not design pavement structure or wall stability.</p>

      <h2>Paver pads vs retaining-wall trenches vs French drains</h2>
      <p>Same rectangle math as the gravel tool, framed for compacted base under pavers or wall block. Defaults (20×4 at 6″, 10% waste) → about 1.63 cu yd / 2.2 tons at 2,700 lb/yd³. French drains need pipe subtracted—use the <a href="/calculators/french-drain-gravel-calculator/">French drain gravel calculator</a>. Bedding sand: <a href="/calculators/sand-calculator/">sand</a>. Paver counts: <a href="/calculators/paver-calculator/">paver calculator</a>. Walls: <a href="/calculators/retaining-wall-calculator/">retaining wall</a> / <a href="/guides/retaining-wall-blocks-and-base/">blocks guide</a>. Depth guide: <a href="/guides/paver-base-gravel-and-sand-depth/">paver base gravel and sand depth</a>.</p>
      <p class="meta-row">Formulas are unit-tested TypeScript—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>


  `,
  'mulch-calculator-circular-beds': `
      <h2>How much mulch for a round garden bed?</h2>
      <p>Area (sq ft) = π × (diameter ÷ 2)². Volume (cu ft) = area × (depth_in ÷ 12). You get cubic yards and bag counts for 2 and 3 cu ft bags (ceil).</p>
      <p>Rectangles: <a href="/calculators/mulch-calculator/">mulch calculator</a>. Tree wells with a bare trunk opening: <a href="/calculators/mulch-calculator-tree-rings/">tree ring mulch calculator</a>.</p>

      <h2>Circle bed mulch formula</h2>
      <p>Radius in feet, square it, multiply by π, then by depth in feet. Defaults: <strong>8 ft diameter</strong> at <strong>3 in</strong> → area ≈ <strong>50.27 sq ft</strong>, volume ≈ <strong>12.57 cu ft (~0.466 cu yd)</strong>.</p>

      <h2>Worked example: 8 ft diameter, 3 inches deep</h2>
      <p>At 12.57 cu ft: ceil(12.57 ÷ 2) = <strong>7</strong> of the 2 cu ft bags, or ceil(12.57 ÷ 3) = <strong>5</strong> of the 3 cu ft bags.</p>
      <div class="table-scroll">
      <table>
        <caption>8 ft circle @ 3 in depth</caption>
        <thead><tr><th>Measure</th><th>Value</th></tr></thead>
        <tbody>
          <tr><td>Area</td><td>~50.27 sq ft</td></tr>
          <tr><td>Volume</td><td>~12.57 cu ft (~0.466 cu yd)</td></tr>
          <tr><td>2 cu ft bags</td><td>7</td></tr>
          <tr><td>3 cu ft bags</td><td>5</td></tr>
        </tbody>
      </table>
      </div>
      <div class="takeaway"><strong>Key takeaway:</strong> Measure diameter across the planting zone. Depth is usually 2–3 in—see the <a href="/guides/mulch-depth-guide/">mulch depth guide</a>.</div>

      <h2>How deep should mulch be in a round bed?</h2>
      <p>Most extension sheets land at <strong>2–3 inches</strong> of organic mulch for shrubs, pulled back from stems. Rectangle charts: <a href="/guides/mulch-for-common-garden-beds/">mulch for common garden beds</a>. More: <a href="/hubs/landscape/">landscape hub</a>.</p>

      <h2>Why not use the tree ring calculator?</h2>
      <p>Tree rings are donuts (outer − trunk). A circular planter bed is solid mulch over soil. If the bed wraps a trunk with bare wood showing, switch tools.</p>

      <h2>Common mistakes</h2>
      <ul>
        <li>Entering radius where the field asks for diameter.</li>
        <li>Using length × width on a round island bed.</li>
        <li>Ordering topsoil when you only need surface mulch.</li>
        <li>Assuming every bag is 2 cu ft without reading the label.</li>
      </ul>

      <h2>Shopping checklist</h2>
      <ul>
        <li>Measure diameter in two directions.</li>
        <li>Pick depth from the depth guide; note existing mulch thickness.</li>
        <li>Compare bulk once you're near a cubic yard across beds.</li>
        <li>Keep mulch off crowns and trunks.</li>
      </ul>

      <h2>Assumptions and limits</h2>
      <p><strong>Planning estimate only.</strong> Assumes a flat circle with uniform depth. Bag sizes are planning defaults—confirm cu ft on the package.</p>

      <h2>Round beds vs tree rings</h2>
      <p>A circular planter bed is solid mulch over soil. Tree wells with a bare trunk opening need the <a href="/calculators/mulch-calculator-tree-rings/">tree ring calculator</a>. Rectangles: <a href="/calculators/mulch-calculator/">mulch calculator</a>. Defaults (8 ft diameter at 3 in) → ~50.27 sq ft, ~12.57 cu ft (~0.47 cu yd), 7×2 cu ft bags or 5×3 cu ft bags. Depth: <a href="/guides/mulch-depth-guide/">mulch depth guide</a>. Charts: <a href="/guides/mulch-for-common-garden-beds/">common beds</a>.</p>
      <p>Measure diameter in two directions. Do not enter radius where the field asks for diameter. Keep mulch off crowns and trunks even in island beds that wrap plantings.</p>
      <p class="meta-row">Formulas are unit-tested TypeScript—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>


  `,
  'stair-stringer-calculator': `
      <h2>How many steps do I need?</h2>
      <p>Count risers as ceil(total rise ÷ max riser), then set every riser to total rise ÷ that count so they match. Treads = risers − 1 because the upper floor is the last step. A 112 in rise with a 7¾ in max needs 15 risers of about 7.47 in and 14 treads.</p>

      <h2>The math</h2>
      <ul>
        <li><strong>Risers:</strong> n = ceil(rise ÷ max riser); R = rise ÷ n</li>
        <li><strong>Run:</strong> treads × tread depth (or tread = available run ÷ treads)</li>
        <li><strong>Stringer length:</strong> √(rise² + run²) — layout length along the board before end cuts</li>
        <li><strong>Angle:</strong> atan(R ÷ tread)</li>
        <li><strong>First-riser cut:</strong> R − tread thickness when tread boards sit on the notches</li>
        <li><strong>Comfort check:</strong> 2R + T near 24–25 in is a common rule of thumb, not code</li>
      </ul>

      <h2>Worked example: 112 in rise, 7.75 in max, 10 in tread</h2>
      <p>15 risers × 7.467 in, 14 treads, total run 140 in (11 ft 8 in), stringer √(112² + 140²) = <strong>179.29 in</strong> (~14 ft 11 in). Angle ≈ 36.7°. First-riser cut with 1.5 in tread stock ≈ 5.97 in. 2R + T ≈ 24.93 in.</p>
      <div class="table-scroll">
      <table>
        <caption>Board length shopping (layout 179.29 in)</caption>
        <thead><tr><th>Stock length</th><th>Fits one stringer?</th></tr></thead>
        <tbody>
          <tr><td>8 ft (96 in)</td><td>No</td></tr>
          <tr><td>10 ft (120 in)</td><td>No</td></tr>
          <tr><td>12 ft (144 in)</td><td>No</td></tr>
          <tr><td>14 ft (168 in)</td><td>No — short by ~11 in</td></tr>
          <tr><td>16 ft (192 in)</td><td>Yes — leaves trim for end cuts</td></tr>
        </tbody>
      </table>
      </div>
      <div class="takeaway"><strong>Key takeaway:</strong> Round the riser count <em>up</em>, keep every riser identical, and buy stringer stock longer than the hypotenuse so you can square the ends.</div>

      <h2>Riser and tread rules in the IRC</h2>
      <p>Planning flags on this page follow 2021 IRC R311.7: riser ≤ 7¾ in (R311.7.5.1), tread ≥ 10 in (R311.7.5.2), and ≤ 151 in (12 ft 7 in) vertical rise per flight (R311.7.3). Headroom ≥ 6 ft 8 in (R311.7.2) is mentioned only—v1 does not compute it. Confirm the code your city adopted before you cut.</p>

      <h2>How long should the stringer board be?</h2>
      <p>Use the hypotenuse as the minimum layout length, then add for plumb and level cuts at each end. The table above maps the worked example to common 8–16 ft boards. Size 2×12 stock with the <a href="/calculators/lumber-calculator/">lumber calculator</a> when you need board feet or weight.</p>

      <h2>Common mistakes</h2>
      <ul>
        <li>Rounding each riser instead of dividing rise by the ceil count.</li>
        <li>Counting the same number of treads as risers.</li>
        <li>Measuring rough framing instead of finished floor to finished floor.</li>
        <li>Ordering a board exactly equal to the hypotenuse with no cut allowance.</li>
      </ul>

      <h2>Stringers for poured concrete steps</h2>
      <p>Wood stairs and solid poured stairs are different jobs. For poured volume use the <a href="/calculators/concrete-steps-calculator/">concrete steps calculator</a>. Deck stair stringers often sit next to a <a href="/calculators/deck-material-calculator/">deck material</a> takeoff and <a href="/calculators/deck-footing-calculator/">deck footings</a>.</p>

      <h2>Assumptions and limits</h2>
      <p><strong>Planning estimate only.</strong> Straight wood stringer geometry with uniform risers and treads. No winders, no spiral stairs, no structural sizing. IRC checks are planning flags—verify local amendments.</p>
      <p class="meta-row">Formulas are unit-tested TypeScript—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>
  `,
  'fill-dirt-calculator': `
      <h2>How much fill dirt do I need?</h2>
      <p>In-place cubic yards = area × depth ÷ 27. Order (loose) yards = in-place × soil loose factor × (1 + waste%). A 20×10 ft pad 6 in deep is 100 cu ft ≈ 3.70 yd³ in place; loam at ×1.39 with 5% waste orders about <strong>5.41 yd³</strong>.</p>

      <h2>Bank vs loose vs compacted yards</h2>
      <p>The hole measures compacted (in-place) volume. Truck dirt is loose. Compaction brings it back toward the in-place number. Planning factors here follow U.S. Army FM 5-434 Table 1-1 loose-per-compacted ratios:</p>
      <div class="table-scroll">
      <table>
        <caption>Loose yd³ needed per compacted yd³ (FM 5-434 Table 1-1, as commonly cited)</caption>
        <thead><tr><th>Soil</th><th>Loose factor</th></tr></thead>
        <tbody>
          <tr><td>Sand / gravel</td><td>1.17</td></tr>
          <tr><td>Loam / common earth</td><td>1.39</td></tr>
          <tr><td>Clay</td><td>1.59</td></tr>
        </tbody>
      </table>
      </div>

      <h2>Sloped yards: the wedge shortcut</h2>
      <p>When depth changes from one end to the other, average the deep and shallow ends, then multiply by area. That wedge model is a shopping estimate—not a grading plan.</p>

      <h2>Worked example: 20×10 ft, 6 in, loam, 5% waste</h2>
      <p>Area = 200 sq ft. Depth = 0.5 ft. In-place = 100 cu ft = 3.70 yd³. Loose = 3.70 × 1.39 = 5.15 yd³; with 5% waste → <strong>5.41 yd³</strong>. Tons appear only when you enter a supplier density.</p>
      <div class="takeaway"><strong>Key takeaway:</strong> Order loose yards for the truck, compact in lifts, and leave screened topsoil or garden mix for the final surface.</div>

      <h2>Fill dirt vs topsoil vs structural fill</h2>
      <p>Fill dirt raises grade. Screened topsoil and garden blends finish lawns and beds—use the <a href="/calculators/topsoil-calculator/">topsoil calculator</a> and <a href="/guides/topsoil-vs-garden-soil/">topsoil vs garden soil</a> guide. Structural fill under foundations, retaining walls, or road base needs an engineer’s compaction spec; do not treat this page as that design.</p>

      <h2>Ordering by the yard or by the ton</h2>
      <p>Many yards sell fill by the cubic yard. If they quote tons, enter their lb/cu yd (or tons per yard) so the tool can convert—YardTally does not invent a fill density. Optional truck capacity turns loose yards into load counts from <em>your</em> truck size.</p>

      <h2>Related jobs</h2>
      <p>Aggregate pads: <a href="/calculators/gravel-calculator/">gravel</a> or <a href="/calculators/sand-calculator/">sand</a>. Backfill behind a wall still belongs with the wall plan—see the <a href="/calculators/retaining-wall-calculator/">retaining wall calculator</a> and <a href="/guides/retaining-wall-blocks-and-base/">blocks and base guide</a>. French drain rock is a different product: <a href="/calculators/french-drain-gravel-calculator/">French drain gravel calculator</a>. Raised boxes: <a href="/calculators/raised-bed-soil-calculator/">raised bed soil</a>. Grade before turf: <a href="/calculators/sod-calculator/">sod</a> or <a href="/calculators/grass-seed-calculator/">grass seed</a>. Roadway fill volume that landed on asphalt belongs here, not on the <a href="/calculators/asphalt-calculator/">asphalt calculator</a>.</p>

      <h2>Limits</h2>
      <p><strong>Planning estimate only.</strong> Not for foundations, engineered retaining-wall backfill, or road base. Factors are published planning ratios—confirm with your soil yard when they publish their own swell/shrink numbers.</p>
      <p class="meta-row">Formulas are unit-tested TypeScript—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>
  `,
  'rafter-length-calculator': `
      <h2>How do I calculate rafter length?</h2>
      <p>Run is half the building span (ridge at the center). Slope factor s = √(1 + (pitch/12)²). Rafter to the ridge centerline = run × s. Subtract half the ridge board thickness along the slope, then add overhang along the slope. A 12 ft span at 6/12 with a 12 in overhang and 1.5 in ridge needs about <strong>7.76 ft</strong> of stock (~26.57° plumb cut).</p>

      <h2>The math</h2>
      <ul>
        <li><strong>s</strong> = √(1 + (pitch/12)²)</li>
        <li><strong>To ridge:</strong> run × s</li>
        <li><strong>Overhang along slope:</strong> horizontal overhang × s</li>
        <li><strong>Ridge deduction:</strong> (ridge thickness ÷ 2) × s</li>
        <li><strong>Plumb-cut angle:</strong> atan(pitch/12)</li>
        <li><strong>Count per side:</strong> ceil(building length × 12 ÷ spacing) + 1</li>
      </ul>

      <h2>Worked example: 12 ft span, 6/12, 12 in overhang</h2>
      <p>Run = 6 ft. s ≈ 1.118. To ridge ≈ 6.71 ft. Overhang along slope ≈ 1.12 ft. Ridge deduction ≈ 0.07 ft. Stock ≈ <strong>7.76 ft</strong>. At 20 ft building length and 16 in o.c., plan 16 rafters per side (32 total).</p>
      <div class="takeaway"><strong>Key takeaway:</strong> Pitch sets the factor; span sets the run. Get pitch first with the <a href="/calculators/roof-pitch-calculator/">roof pitch calculator</a> or <a href="/guides/how-to-measure-roof-pitch/">how to measure roof pitch</a>.</div>

      <h2>What this tool does not size</h2>
      <p>Birdsmouth seat cuts, rafter depth, and span tables are out of scope. Use current AWC span tables or an engineer for member size. Shingle squares stay on the <a href="/calculators/roofing-shingles-calculator/">roofing shingles calculator</a> and <a href="/guides/how-to-estimate-roofing-shingles/">how to estimate roofing shingles</a>.</p>

      <h2>Shed roofs and stock</h2>
      <p>Many sheds use the same geometry with a lower pitch. Pair this page with the <a href="/calculators/shed-materials-calculator/">shed materials calculator</a> for studs and sheathing, and the <a href="/calculators/lumber-calculator/">lumber calculator</a> for board feet and weight of rafter stock.</p>

      <h2>Common mistakes</h2>
      <ul>
        <li>Using full span instead of half-span run on a centered ridge.</li>
        <li>Adding horizontal overhang without multiplying by the slope factor.</li>
        <li>Forgetting the ridge board eats half its thickness on each rafter.</li>
        <li>Ordering exact hypotenuse length with no cut or waste allowance.</li>
      </ul>

      <h2>Assumptions and limits</h2>
      <p><strong>Planning estimate only.</strong> Common rafters to a ridge. No hip/valley, gambrel, or truss design. Spacing count assumes a simple rectangular plan.</p>
      <p class="meta-row">Formulas are unit-tested TypeScript—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>
  `,
  'salt-brine-calculator': `
      <h2>What salt-to-water ratio makes 23.3% brine?</h2>
      <p><strong>2.5 lb rock salt per US gallon of water</strong> (~304 g/L) is the common eutectic NaCl mix. Finished brine holds about <strong>2.3 lb salt per finished gallon</strong> because dissolving salt raises volume a little. Toggle US/metric above for area in sq ft or m².</p>

      <h2>How much brine for a driveway or walk?</h2>
      <p>Many anti-icing plans spray about <strong>0.5–0.75 gal finished brine per 1,000 sq ft</strong>. Default here is 0.625. Example: 1,000 sq ft → 0.625 gal brine ≈ 0.575 gal water + 1.44 lb salt. Or switch the mode to a target finished volume and fill 1, 2, or 4 gal pump sprayers.</p>

      <div class="table-scroll">
      <table>
        <caption>23.3% NaCl brine — salt and water per finished gallon</caption>
        <thead><tr><th>Finished brine</th><th>Water</th><th>Rock salt</th><th>Typical use</th></tr></thead>
        <tbody>
          <tr><td>1 gal</td><td>0.92 gal</td><td>2.3 lb</td><td>One pump-sprayer fill</td></tr>
          <tr><td>2 gal</td><td>1.84 gal</td><td>4.6 lb</td><td>Small walk + steps</td></tr>
          <tr><td>4 gal</td><td>3.68 gal</td><td>9.2 lb</td><td>Short driveway pass</td></tr>
          <tr><td>0.625 gal / 1,000 sq ft</td><td>0.575 gal</td><td>1.44 lb</td><td>Default anti-icing rate</td></tr>
        </tbody>
      </table>
      </div>

      <h2>When does brine work—and when should you stop?</h2>
      <p>NaCl brine’s eutectic freeze point is about <strong>−6°F (−21°C)</strong>. Anti-icing works best above roughly <strong>15–20°F</strong>. Below that, brine alone often underperforms—use traction sand or a product labeled for colder temps (for example CMA). Pre-treat before a storm when pavement is still above the practical band.</p>

      <h2>Concrete, plants, pets, and sprayers</h2>
      <p>Do <strong>not</strong> spray salt brine on new or unsealed concrete less than about one year old—chlorides worsen scaling. Keep overspray off beds and lawn edges. Rinse pump sprayers with clean water after each batch so salt crystals do not clog nozzles. Limit pet paw exposure and rinse paws after walks on treated walks.</p>

      <h2>Worked example: 40×20 driveway</h2>
      <p>Area = 800 sq ft. At 0.625 gal/1,000 sq ft → 0.5 gal finished brine. Water ≈ 0.46 gal; salt ≈ 1.15 lb. One 1 gal sprayer fill covers it with room to spare. Size asphalt resurfacing separately with the <a href="/calculators/asphalt-calculator/">asphalt calculator</a> and base stone with the <a href="/calculators/gravel-calculator/">gravel calculator</a>.</p>

      <h2>Shopping and safety checklist</h2>
      <ul>
        <li>Clean rock salt (NaCl) bag with a readable SDS—not calcium chloride unless you intend that chemistry.</li>
        <li>Clean water, labeled mixing bucket, and a rinsed pump sprayer (1–4 gal).</li>
        <li>Optional: sand bag for traction when temps drop below ~15°F.</li>
        <li>Eye protection when mixing; never drink brine; store away from kids and pets.</li>
      </ul>

      <h2>Assumptions and limits</h2>
      <p><strong>Planning estimate only.</strong> Confirm local DOT / municipal anti-icing rates. Does not size liquid calcium chloride, CMA, or heated systems. Concrete durability and plant damage depend on age, sealing, and dose—when in doubt, skip chlorides on new slabs.</p>
      <p class="meta-row">Formulas are unit-tested—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>
  `,
};
