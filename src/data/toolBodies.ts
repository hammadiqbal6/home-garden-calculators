import { toolBodyVariants } from './toolBodyVariants';
/**
 * Long-form HTML bodies for each calculator (unique copy per tool).
 * Kept separate from the registry for maintainability.
 */
export const toolBodies: Record<string, string> = {
  'concrete-calculator': `
      <h2>How this concrete calculator works</h2>
      <p>Pick the shape (slab, footing, or steps), enter dimensions, and set an optional waste percent. You get volume in cubic feet, cubic yards, and cubic meters, plus bag counts for common 40, 60, and 80 lb mixes. Math stays in your browser. Nothing uploads.</p>
      <p>Use feet (or meters) for length and width. Enter slab thickness in inches (or centimeters). The calculator converts everything to a consistent unit system before multiplying, which prevents the classic mistake of treating a 4-inch slab as 4 feet thick.</p>
      <h2>The math</h2>
      <ul>
        <li><strong>Slab / footing:</strong> volume = length × width × thickness (all in feet)</li>
        <li><strong>Solid steps:</strong> volume = width × tread × riser × n(n+1)/2</li>
        <li><strong>Bags:</strong> bags = ceil(volume_cu_ft ÷ bag_yield)</li>
      </ul>

      <h2>How do I measure concrete in cubic yards?</h2>
      <p>Concrete measurement starts in cubic feet: length × width × (thickness inches ÷ 12). Divide by 27 for cubic yards. A 10×10 patio “pad” (same rectangle as a slab) at 4 inches is 33.3 cu ft ≈ 1.23 cu yd before waste. Enter the same numbers above for bags. “Pad,” “slab,” and “patio” all use this rectangle math unless the pour has thickened edges or steps.</p>
      <p>Bag yields used here follow common QUIKRETE / Sakrete published coverage: about 0.30 cu ft (40 lb), 0.45 cu ft (60 lb), and 0.60 cu ft (80 lb). Always check the bag you buy—lightweight and high-strength mixes can differ.</p>
      <h2>Worked example: 10×10 patio slab</h2>
      <p>A 10 ft × 10 ft slab at 4 inches thick is 10 × 10 × (4÷12) = 33.33 cu ft ≈ 1.23 cu yd. With 10% waste → 36.7 cu ft. That is ceil(36.7 ÷ 0.60) = 62 bags of 80 lb mix or ceil(36.7 ÷ 0.45) = 82 bags of 60 lb mix (QUIKRETE Concrete Mix yields of about 0.60 / 0.45 cu ft per bag). Ready-mix starts to make sense near or above one cubic yard when access allows a truck. More sizes: <a href="/guides/concrete-for-10x10-slab/">how much concrete for a 10×10 slab</a>.</p>
      <div class="table-scroll">
      <table>
        <caption>Typical bagged concrete yields</caption>
        <thead><tr><th>Bag size</th><th>Approx. yield</th><th>Bags per cu yd</th></tr></thead>
        <tbody>
          <tr><td>40 lb</td><td>0.30 cu ft</td><td>~90</td></tr>
          <tr><td>60 lb</td><td>0.45 cu ft</td><td>~60</td></tr>
          <tr><td>80 lb</td><td>0.60 cu ft</td><td>~45</td></tr>
        </tbody>
      </table>
      </div>
      <div class="takeaway"><strong>Key takeaway:</strong> Convert thickness to feet before multiplying, divide by 27 for cubic yards, then add waste. Bag yields vary slightly by brand—verify on the label.</div>
      <h2>Common slab sizes at 4, 5, and 6 inches</h2>
      <p>Volume (cu yd) = L × W × (thickness÷12) ÷ 27. Bags below use 10% waste and 80 lb bags at ~0.60 cu ft each. Enter the same dimensions above for 40/60/80 lb counts together.</p>
      <div class="table-scroll">
      <table>
        <caption>Yards before waste and ~80 lb bags after 10% waste</caption>
        <thead><tr><th>Size</th><th>4&quot; yd</th><th>4&quot; bags</th><th>5&quot; yd</th><th>5&quot; bags</th><th>6&quot; yd</th><th>6&quot; bags</th></tr></thead>
        <tbody>
          <tr><td>10×10</td><td>1.23</td><td>~62</td><td>1.54</td><td>~77</td><td>1.85</td><td>~92</td></tr>
          <tr><td>12×12</td><td>1.78</td><td>~89</td><td>2.22</td><td>~111</td><td>2.67</td><td>~133</td></tr>
          <tr><td>20×20</td><td>4.94</td><td>~245</td><td>6.17</td><td>~306</td><td>7.41</td><td>~367</td></tr>
        </tbody>
      </table>
      </div>
      <h2>Choosing slab thickness</h2>
      <p>Many residential patios and shed pads use 4 inches of concrete over compacted base. Driveways and heavier loads often need 5–6 inches plus reinforcement details required by local code. This calculator estimates concrete volume only—it doesn't design structural thickness, rebar, or base depth. For bar counts and sticks, use the <a href="/calculators/rebar-calculator/">rebar calculator</a>.</p>
      <h2>How much extra concrete to order</h2>
      <p>Uneven subgrade, form bulge, and spillage routinely consume 5–10% extra. DIY bag mixes benefit from the higher end of that range. Order a little more rather than finishing a pour short. Cold joints and mismatched batches are hard to hide.</p>
      <h2>Bags vs a ready-mix truck</h2>
      <p>Bags work under about one cubic yard. Past that—or any continuous large slab—compare short-load truck fees and chute access. This calculator rounds ready-mix yards up to the next ¼ cu yd after waste. Gravel or crushed-stone base under the slab is ordered separately—use the <a href="/calculators/gravel-calculator/">gravel calculator</a>.</p>
      <h2>Skip these</h2>
      <ul>
        <li>Mixing inches and feet in the same product (4 must mean 0.333 ft for thickness).</li>
        <li>Forgetting that gravel base is separate from concrete volume.</li>
        <li>Ordering exact yardage with no waste on rough soil.</li>
        <li>Ignoring manufacturer yield notes on specialty mixes.</li>
        <li>Using this slab tool for fence post holes or Sonotubes—use the dedicated calculators instead.</li>
      </ul>
      <h2>Related jobs</h2>
      <p>For fence posts use the <a href="/calculators/concrete-calculator-post-holes/">post hole concrete calculator</a> and the <a href="/guides/how-much-concrete-for-fence-posts/">how much concrete for fence posts</a> guide. Strip and pad runs belong on the <a href="/calculators/concrete-footing-calculator/">concrete footing calculator</a>. Price a patio with your quotes on the <a href="/calculators/concrete-slab-cost-calculator/">concrete slab cost calculator</a> (see the 2026 cost-by-size table there). Coverage (“how much will one yard cover?”) is in <a href="/guides/how-much-concrete-do-i-need/">how much concrete do I need</a>; a fixed 10-yard load: <a href="/guides/how-many-sq-ft-10-yards-concrete/">how many sq ft does 10 yards cover</a>; thickness norms live in <a href="/guides/concrete-slab-thickness/">concrete slab thickness</a>. For cardboard pier forms use the <a href="/calculators/sonotube-concrete-calculator/">Sonotube concrete calculator</a> and <a href="/guides/sonotube-footing-and-depth/">how deep should a Sonotube be</a>. Deck pier grids: <a href="/calculators/deck-footing-calculator/">deck footing calculator</a>. Bag charts: <a href="/guides/how-many-bags-of-concrete/">how many bags of concrete do I need</a>.</p>

      <h2>Assumptions and limits</h2>
      <p><strong>Planning estimate only.</strong> Check manufacturer specs and local code before you pour or order. Results assume rectangular or cylindrical shapes with uniform depth. Real sites have slopes, voids, and product variation. This tool doesn't size structural thickness, rebar, or frost depth.</p>
      <p>Unit toggles switch input labels between US imperial and metric. Shareable URLs store your inputs in the query string for convenience, while the canonical tag stays on the clean page URL so search engines don't index every parameter combination.</p>
      <h2>Load-out checklist</h2>
      <ul>
        <li>Write down the calculator outputs (volume, bags, or piece counts) and round up for waste.</li>
        <li>Call your supplier for density, dye lot, or delivery minimums when ordering bulk material.</li>
        <li>Check access for trucks, wheelbarrows, and staging space before delivery day.</li>
        <li>Photograph existing conditions so you can revisit dimensions if a helper measures differently.</li>
      </ul>
      <p>I'd rather overshoot by a little than stop mid-job for another store run.</p>
      <p>Want a second opinion on bag counts? See how popular tools disagree in our study: <a href="/studies/concrete-calculators-compared/">concrete, gravel, and mulch calculators compared</a>.</p>
      <p class="meta-row">Formulas are unit-tested TypeScript—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>


  `,
  'concrete-calculator-post-holes': `
      <h2>Post hole concrete formula</h2>
      <p>Treat each hole as a cylinder. Convert diameter to feet, then volume (cu ft) = π × r² × depth × posts. Example: 10 posts, 10" diameter (r = 5/12 ft), 30" deep (2.5 ft): π × (5/12)² × 2.5 × 10 ≈ 13.6 cu ft (~0.50 cu yd). Dig the diameter you plan to buy for—guessing wide holes burns bags.</p>
      <p>Hole diameter is often about three times the post width for wood posts, but wind load, frost depth, and panel weight matter more than rules of thumb. Dig below the local frost line when frost heave is a concern, and slope the top of the concrete so water drains away from the post.</p>
      <h2>Typical bag counts</h2>
      <div class="table-scroll">
      <table>
        <thead><tr><th>Hole</th><th>~Volume</th><th>80 lb bags each</th></tr></thead>
        <tbody>
          <tr><td>8" × 2 ft</td><td>0.70 cu ft</td><td>2</td></tr>
          <tr><td>10" × 2.5 ft</td><td>1.36 cu ft</td><td>3</td></tr>
          <tr><td>12" × 3 ft</td><td>2.36 cu ft</td><td>4</td></tr>
        </tbody>
      </table>
      </div>
      <h2>Worked example: 48 ft privacy fence</h2>
      <p>At 8 ft post spacing you need 7 posts (6 sections + end). If each hole is 10" × 2.5 ft, one hole is ~1.36 cu ft. Seven holes ≈ 9.55 cu ft before waste, about 10.5 cu ft with 10% waste—roughly eighteen 60 lb bags or fifteen 80 lb bags. Cross-check post count with the <a href="/calculators/fence-calculator/">fence calculator</a>.</p>
      <div class="takeaway"><strong>Key takeaway:</strong> Diameter and depth drive volume more than post height. Multiply carefully by post count and add waste for over-dig.</div>
      <h2>Concrete vs gravel-set posts</h2>
      <p>Both methods are used. Concrete holds posts rigidly for privacy panels; gravel can improve drainage in some soils. Follow wood-preservative requirements for ground contact and any HOA or code rules in your area.</p>
      <h2>Common mistakes</h2>
      <ul>
        <li>Using interior patching compound instead of outdoor concrete or setting mix.</li>
        <li>Leaving a water pocket against the post by crowning concrete the wrong way.</li>
        <li>Under-digging frost depth on gates and end posts that take more load.</li>
      </ul>
      <p>More detail: <a href="/guides/how-much-concrete-for-fence-posts/">How much concrete for fence posts</a>. Cardboard pier depth and frost notes: <a href="/guides/sonotube-footing-and-depth/">Sonotube footing and depth</a>. Coverage vs bags planning: <a href="/guides/how-much-concrete-do-i-need/">how much concrete do I need</a>.</p>

      <h2>Assumptions and limits</h2>
      <p><strong>Planning estimate only.</strong> Check manufacturer specs and local code before you dig or pour. Cylinder math assumes uniform diameter and depth; real holes vary. Confirm frost depth, post size, and setting method for your jurisdiction.</p>

      <h2>Fast-Setting dry-pour vs full cylinder fill</h2>
      <p>QUIKRETE’s fence-post guidance describes Fast-Setting dry-pour methods that can use fewer bags than a full water-mixed cylinder on some hole charts. If you dry-pour, follow that product’s bag chart. If you fill solid with standard concrete mix, trust πr²h here and the 40/60/80 lb yields (~0.30 / 0.45 / 0.60 cu ft). The fence calculator’s default one bag per post is a heuristic—override it after you run this tool.</p>
      <p>Related: <a href="/calculators/fence-calculator/">fence calculator</a>, <a href="/guides/how-much-concrete-for-fence-posts/">fence post concrete guide</a>, <a href="/guides/how-many-bags-of-concrete/">bag charts</a>, <a href="/calculators/sonotube-concrete-calculator/">Sonotube</a> for cardboard piers, <a href="/calculators/concrete-calculator/">slab calculator</a> for pads.</p>

      <h2>Hole diameter, frost depth, and gate posts</h2>
      <p>Hole diameter is often about three times the post width for wood posts, but wind load, frost depth, and panel weight matter more than that rule of thumb. Dig below the local frost line when frost heave is a concern. Gate posts and end posts that take more racking load often get deeper holes and more concrete than line posts—run them as a separate count with a larger diameter if the plan calls for it.</p>
      <p>Crown the top of the concrete so water drains away from the post. A water pocket against the wood is a common DIY miss. Keep soil and finish grade in mind so you do not bury untreated wood or leave a concrete collar that traps moisture against a post that needed drainage instead.</p>
      <h2>Batching bags on a long fence line</h2>
      <p>Eight 10″ × 2.5 ft holes already want about twenty 80 lb bags after waste. A 150 ft fence multiplies that fast. Stage water and mixing tubs so you are not walking a dry post line while the first holes kick off. If you are dry-pouring Fast-Setting mix, follow that product’s hole chart instead of forcing the full-cylinder bag counts from this page onto a dry-pour method.</p>
      <p>Cardboard tube piers for decks are a different job—switch to the Sonotube calculator when the form is a tube, not a dug hole with soil sides. Slabs and footings have their own tools; do not stretch post-hole math over a patio pour.</p>

      <h2>Bag totals for common post counts</h2>
      <p>Per-hole volume at 10″ × 2.5 ft is about 1.36 cu ft before waste. With 10% waste and 80 lb bags at ~0.60 cu ft, plan roughly three bags per hole. Seven posts (a 48 ft fence at 8 ft spacing) need about fifteen 80 lb bags after waste; the eight-post default on this page lands near twenty 80 lb bags.</p>
      <div class="table-scroll">
      <table>
        <caption>10″ × 2.5 ft holes after 10% waste (~0.60 cu ft / 80 lb)</caption>
        <thead><tr><th>Posts</th><th>~Cu ft w/ waste</th><th>~80 lb bags</th><th>~60 lb bags</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>~1.5</td><td>3</td><td>4</td></tr>
          <tr><td>7</td><td>~10.5</td><td>18</td><td>24</td></tr>
          <tr><td>8 (default)</td><td>~12.0</td><td>20</td><td>27</td></tr>
          <tr><td>14</td><td>~21.0</td><td>35</td><td>47</td></tr>
        </tbody>
      </table>
      </div>
      <p>If you are dry-pouring Fast-Setting mix, use that product’s chart instead of this full-fill table. Cross-check post count on the fence calculator before you buy concrete.</p>

      <h2>Water, weather, and cure</h2>
      <p>Bagged concrete needs the water ratio on the label—guessing creates weak, dusty mix. In hot weather, shade bags and work in smaller batches so you are not finishing concrete that already started to set in the wheelbarrow. In near-freezing weather, follow cold-weather notes on the bag; fence posts set in frozen mud do not gain strength magically overnight.</p>
      <p>Brace posts plumb until the concrete can hold them. A post that leans while the mix is plastic stays leaned. Gate posts deserve extra attention—rack forces show up the first time someone swings a heavy gate.</p>
      <p>Write hole diameter, depth, and post count on the bag stack before mixing so helpers do not “eyeball” a wider hole halfway down the line.</p>
      <p class="meta-row">Formulas are unit-tested TypeScript—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>
  `,
  'sonotube-concrete-calculator': `
      <h2>Column volume method</h2>
      <p>Enter tube diameter, height, and pier count. The tool treats each form as a cylinder and returns cubic feet, yards, and bag counts. Use inside diameter. That's the pour volume that matches the bags you'll need.</p>
      <p>YardTally’s live totals use QUIKRETE Concrete Mix No. 1101 / Sakrete-style planning yields of about <strong>0.30 / 0.45 / 0.60 cu ft</strong> for <strong>40 / 60 / 80 lb</strong> bags, plus a default <strong>5% waste</strong> for tube pours. The reference table below also lists <strong>50 lb</strong> bags at QUIKRETE’s published <strong>0.375 cu ft</strong> yield so you can compare common bag sizes before you shop.</p>

      <h2>Bags per foot of Sonotube (8–36 in)</h2>
      <p>Volume per foot = π × (Ø ÷ 24)² with Ø in inches. Bags = ceil(cu ft per ft ÷ yield). Multiply by height and pier count, then add waste. Yields: 0.30 / 0.375 / 0.45 / 0.60 cu ft for 40 / 50 / 60 / 80 lb.</p>
      <div class="table-scroll">
      <table>
        <caption>Bags per foot of height before waste (QUIKRETE 1101 yields)</caption>
        <thead>
          <tr>
            <th>Inside Ø</th>
            <th>Cu ft / ft</th>
            <th>40 lb</th>
            <th>50 lb</th>
            <th>60 lb</th>
            <th>80 lb</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>8″</td><td>0.349</td><td>2</td><td>1</td><td>1</td><td>1</td></tr>
          <tr><td>10″</td><td>0.545</td><td>2</td><td>2</td><td>2</td><td>1</td></tr>
          <tr><td>12″</td><td>0.785</td><td>3</td><td>3</td><td>2</td><td>2</td></tr>
          <tr><td>14″</td><td>1.069</td><td>4</td><td>3</td><td>3</td><td>2</td></tr>
          <tr><td>16″</td><td>1.396</td><td>5</td><td>4</td><td>4</td><td>3</td></tr>
          <tr><td>18″</td><td>1.767</td><td>6</td><td>5</td><td>4</td><td>3</td></tr>
          <tr><td>20″</td><td>2.182</td><td>8</td><td>6</td><td>5</td><td>4</td></tr>
          <tr><td>24″</td><td>3.142</td><td>11</td><td>9</td><td>7</td><td>6</td></tr>
          <tr><td>30″</td><td>4.909</td><td>17</td><td>14</td><td>11</td><td>9</td></tr>
          <tr><td>36″</td><td>7.069</td><td>24</td><td>19</td><td>16</td><td>12</td></tr>
        </tbody>
      </table>
      </div>
      <p>Example: a 12″ × 4 ft tube is 0.785 × 4 ≈ <strong>3.14 cu ft</strong> → ceil(3.14 ÷ 0.60) = <strong>6</strong> of the 80 lb bags, <strong>7</strong> of the 60 lb, <strong>9</strong> of the 50 lb, or <strong>11</strong> of the 40 lb before waste. Enter diameter, height, count, and optional base above for live totals.</p>

      <h2>Worked example: four 10″ tubes</h2>
      <p>Four 10″ Sonotubes, each 3 ft: diameter 10″ → r = 5/12 ft. Volume each = π × (5/12)² × 3 ≈ 1.64 cu ft. Four tubes ≈ 6.54 cu ft (~0.24 cu yd). With 5% waste → 6.87 cu ft, which is ceil(6.87 ÷ 0.60) = 12 bags of 80 lb mix.</p>
      <p>When plans call for a footing bell or round pad under the tube, choose that base type in the calculator. The bell uses a frustum (tube diameter at the top, larger base diameter at the bottom); the pad is a cylinder under the shaft. Narrative charts also live in the <a href="/calculators/sonotube-concrete-calculator/">Sonotube bags by diameter</a>.</p>
      <div class="takeaway"><strong>Key takeaway:</strong> Measure inside diameter, multiply by pier count (and a second size if needed), add optional bell or pad volume, convert with the yield on your bag, and keep a small waste factor for spillage.</div>

      <h2>How much concrete in a Sonotube?</h2>
      <p>Volume = π × (inside radius)² × height × tube count, then add waste and convert with QUIKRETE bag yields. This calculator owns that quantity takeoff—including mixed diameters and optional bell/pad bases. Frost depth, “do I need a footing under the tube?”, 4×4 / 6×6 planning diameters, and regional bands live on <a href="/guides/sonotube-footing-and-depth/">how deep should a Sonotube be</a>. Bell / Bigfoot-style added volume: <a href="/guides/sonotube-bell-spread-footing/">Sonotube bell &amp; spread footing</a>.</p>

      <h2>Sonotube vs slab vs fence post holes</h2>
      <p>Cardboard tube forms (deck piers, round columns) belong here. Rectangular pads and steps belong on the <a href="/calculators/concrete-calculator/">concrete calculator for slabs and yards</a> (and the <a href="/guides/concrete-for-10x10-slab/">10×10 slab concrete guide</a>). Dug fence or sign post holes without a tube belong on the <a href="/calculators/concrete-calculator-post-holes/">post hole concrete calculator</a> and the <a href="/guides/how-much-concrete-for-fence-posts/">how much concrete for fence posts</a> guide—same cylinder math, different default waste and job details. Bag yields: <a href="/guides/how-many-bags-of-concrete/">how many bags of concrete do I need</a>.</p>

      <h2>Frost depth and footing rules</h2>
      <p>This calculator sizes concrete volume only. How deep the tube must go is a frost and permit question. The IRC leaves the frost-line number to each jurisdiction. For regional planning bands, “do I need a footing under the tube?”, and bag charts tied to frost depth, use the <a href="/guides/sonotube-footing-and-depth/">Sonotube footing and depth</a> guide—then come back here with the diameter and height your inspector requires.</p>

      <h2>Deck pier tips</h2>
      <p>Place tubes plumb on compacted base or footing details specified for your deck. Brace forms before pouring. When you still need a pier count from deck size and spacing, start with the <a href="/calculators/deck-footing-calculator/">deck footing calculator</a>. For full framing takeoffs continue with the <a href="/calculators/deck-material-calculator/">deck material calculator</a> and size examples such as the <a href="/guides/deck-material-list-16x24/">16×24 deck material list</a>.</p>
      <h2>Common mistakes</h2>
      <ul>
        <li>Using outside diameter instead of inside diameter.</li>
        <li>Forgetting to multiply by the number of piers (or a second mixed size).</li>
        <li>Leaving footing bell/pad volume out when the detail calls for it.</li>
        <li>Pouring without bracing, which can ovalize thin forms.</li>
        <li>Using the fence-post bag chart for tube piers (or the reverse) without checking diameter and depth.</li>
      </ul>

      <h2>Formula used</h2>
      <p>Volume (cu ft) = π × (inside diameter ÷ 2)² × height × count, with diameter and height converted to feet. Bags = ceil(volume × (1 + waste) ÷ bag yield). Default yields follow common QUIKRETE / Sakrete planning charts (about 0.30 / 0.45 / 0.60 cu ft for 40 / 60 / 80 lb).</p>
      <h2>Limits (read before you order)</h2>
      <p><strong>Planning estimate only.</strong> Check manufacturer specs and local code before you pour deck piers or columns. Use inside diameter, not outside. This tool doesn't design footing bells, reinforcement, or frost depth.</p>
      <p>Unit toggles switch input labels between US imperial and metric. Shareable URLs store your inputs in the query string for convenience, while the canonical tag stays on the clean page URL so search engines don't index every parameter combination.</p>
      <h2>Load-out checklist</h2>
      <ul>
        <li>Write down the calculator outputs (volume, bags, or piece counts) and round up for waste.</li>
        <li>Call your supplier for density, dye lot, or delivery minimums when ordering bulk material.</li>
        <li>Check access for trucks, wheelbarrows, and staging space before delivery day.</li>
        <li>Photograph existing conditions so you can revisit dimensions if a helper measures differently.</li>
      </ul>
      <p>I'd rather overshoot by a little than stop mid-job for another store run.</p>
      <p class="meta-row">Formulas are unit-tested TypeScript—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>


  `,
  'concrete-footing-calculator': `
      <h2>What this footing calculator measures</h2>
      <p>Pick continuous/strip or spread pad. Enter length, width, depth, and how many segments or pads you are pouring. The tool multiplies those into cubic feet and cubic yards, adds your waste percent, then converts to 40 / 60 / 80 lb bags using the same QUIKRETE / Sakrete planning yields as the slab calculator (about 0.30 / 0.45 / 0.60 cu ft per bag). Turn on the optional rebar estimate if you want a rough stick count—not a structural design.</p>
      <p>Sizing a shed pad next? Pair footing volume with the <a href="/calculators/shed-materials-calculator/">shed materials calculator</a> for wall and roof takeoffs.</p>
      <p>I'd round ready-mix orders up to the next quarter yard when the truck is coming anyway. Short loads cost more than the extra concrete, and you do not want to finish a footing pour short.</p>

      <h2>How is strip footing volume calculated?</h2>
      <p>Volume (cu ft) = length × width × depth × count, with every dimension in feet before you multiply. A 40 ft run that is 16 in wide and 8 in thick is 40 × (16÷12) × (8÷12) = 35.56 cu ft ≈ 1.32 cu yd before waste. With the default 10% waste that becomes about 39.1 cu ft → 66 of the 80 lb bags, or 87 of the 60 lb bags.</p>
      <p>Width and depth often land in inches on the drawing. Convert them first. Mixing “16” as feet with “8” as inches is the classic over-order.</p>

      <h2>Worked example: 40 ft continuous strip</h2>
      <p>Defaults above match a common light residential strip: 40 ft long, 16 in wide, 8 in deep, one run. Net volume ≈ 35.56 cu ft. After 10% waste → 39.11 cu ft. Bag math uses ceil(volume ÷ yield), so you get whole bags only—no half-bag fiction.</p>
      <div class="table-scroll">
      <table>
        <caption>40 ft × 16 in × 8 in strip after 10% waste</caption>
        <thead><tr><th>Bag size</th><th>Planning yield</th><th>Bags</th></tr></thead>
        <tbody>
          <tr><td>40 lb</td><td>0.30 cu ft</td><td>131</td></tr>
          <tr><td>60 lb</td><td>0.45 cu ft</td><td>87</td></tr>
          <tr><td>80 lb</td><td>0.60 cu ft</td><td>66</td></tr>
        </tbody>
      </table>
      </div>
      <div class="takeaway"><strong>Key takeaway:</strong> Convert width and depth to feet, multiply by run length and count, divide by 27 for yards, then add waste. Confirm bag yield on the label you buy.</div>

      <h2>How much concrete for spread pad footings?</h2>
      <p>Same rectangle math, multiplied by pad count. Four 3×3 ft pads at 12 in thick: 4 × 3 × 3 × 1 = 36 cu ft ≈ 1.33 cu yd before waste. With 10% waste → about 39.6 cu ft → still in the mid-60s of 80 lb bags. Switch the footing type to Spread pad and set Count to the number of pads so you do not forget one corner.</p>
      <p>Pads under posts or columns are not the same as a slab. If you are pouring a patio or garage floor, use the <a href="/calculators/concrete-calculator/">concrete calculator</a> instead—and price it with the <a href="/calculators/concrete-slab-cost-calculator/">concrete slab cost calculator</a> when you have plant quotes. Round pier forms belong on the <a href="/calculators/sonotube-concrete-calculator/">Sonotube calculator</a>; deck pier counts from spacing use the <a href="/calculators/deck-footing-calculator/">deck footing calculator</a>. Frost and “do I need a footing under the tube?” notes: <a href="/guides/sonotube-footing-and-depth/">Sonotube footing and depth</a>.</p>

      <h2>Optional rebar estimate—what it does and does not do</h2>
      <p>With rebar On, strip mode counts longitudinal bars along the run plus transverse bars at your spacing. Pad mode builds a small each-way grid per pad, then multiplies by count. Linear feet convert to stock sticks with a waste/lap percent. Unit weights follow common CRSI nominal bar weights.</p>
      <p>This is a shopping takeoff. It does not set cover, lap lengths, bar grade, seismic details, or frost depth. For a full slab mat, the dedicated <a href="/calculators/rebar-calculator/">rebar calculator</a> is clearer. Follow the drawing or local code when those conflict with any default here.</p>

      <h2>When should I use bags vs ready-mix?</h2>
      <p>Bags work for short footing runs and a handful of pads you can mix in stages. Once you are past about a cubic yard—or the pour has to stay continuous—ready-mix is usually less labor and more consistent. Access still wins: a wheelbarrow path with bags can beat a truck that cannot reach the trench.</p>
      <p>Bag charts and waste tips: <a href="/guides/how-many-bags-of-concrete/">how many bags of concrete</a>. Slab-sized pads: <a href="/guides/concrete-for-10x10-slab/">concrete for a 10×10 slab</a>.</p>

      <h2>Common mistakes</h2>
      <ul>
        <li>Entering width in inches while the length field is already in feet—and forgetting to convert.</li>
        <li>Sizing the trench from outside form faces, then ordering for the clear inside width.</li>
        <li>Leaving waste at 0% on rocky or uneven bottom trenches.</li>
        <li>Treating the optional rebar numbers as engineered placement.</li>
        <li>Using this tool for fence post holes or cardboard tubes—those have their own calculators.</li>
      </ul>

      <h2>Assumptions and limits</h2>
      <p><strong>Planning estimate only.</strong> Results assume rectangular footings with uniform depth. Real trenches have over-dig, sloughing, and form bulge. This page does not design footing size for load, soil bearing, frost, or reinforcement. Check manufacturer specs and local code before you dig or pour.</p>
      <p>Unit toggles switch input labels between US imperial and metric. Shareable URLs store inputs in the query string; the canonical tag stays on the clean page URL.</p>
      <h2>Shopping checklist</h2>
      <ul>
        <li>Note cubic yards and the bag size you actually plan to buy.</li>
        <li>Ask the ready-mix plant about minimum load and slump for footing pours.</li>
        <li>Stage forms, chairs, and rebar before the truck or mixer arrives.</li>
        <li>Photograph the trench depth against a marked stick so you can re-check before placing concrete.</li>
      </ul>
      <p class="meta-row">Formulas are unit-tested TypeScript—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>
  `,
  'mulch-calculator': `
      <h2>How do I calculate how much mulch I need?</h2>
      <p>Cubic feet = area (sq ft) × (depth inches ÷ 12). Enter length, width, and depth; you get cubic feet, yards, and bag counts for common 2 and 3 cu ft bags. At 3 inches, every 100 sq ft needs 25 cu ft (about 0.93 cu yd). UF/IFAS’s check figure—about 108 sq ft per cubic yard at 3 inches—matches that math: 27 ÷ 0.25 = 108. Depth is the big lever—jumping from 2 inches to 3 inches adds about 50% more material.</p>
      <p>Shape chooser: rectangles stay here. True round planter beds use the <a href="/calculators/mulch-calculator-circular-beds/">circular bed mulch calculator</a> (πr² × depth). Tree wells with a bare trunk collar use the <a href="/calculators/mulch-calculator-tree-rings/">tree ring mulch calculator</a> (outer − trunk). Odd polygons? Split into rectangles and add, or run this tool twice.</p>

      <h2>Worked example: front bed plus one tree</h2>
      <p>Front bed: 20×10 ft at 3 inches. Area = 200 sq ft. Volume = 200 × 0.25 = 50 cu ft ≈ 1.85 cu yd. That is twenty-five 2 cu ft bags or seventeen 3 cu ft bags after rounding up—same numbers this calculator returns. At this size I’d price a bulk scoop before I fill the SUV with bags.</p>
      <p>A smaller 20 × 5 ft bed at 3 inches needs 100 × 0.25 = 25 cu ft ≈ 0.93 cu yd, or thirteen 2 cu ft bags. At 2 inches the same bed needs about 16.7 cu ft—useful when refreshing an existing layer rather than starting bare soil.</p>
      <p>Tree: apply UVM’s 3-3-3 idea as a starting ring—about 3 inches deep, kept ~3 inches off the bark, roughly 3 feet across for a young mature tree, wider toward the drip line when you can. Size the donut with the tree-ring calculator so the trunk opening is not part of the order. Keep the flare visible.</p>
      <div class="table-scroll">
      <table>
        <caption>Coverage per bag at common depths</caption>
        <thead><tr><th>Bag</th><th>2 in deep</th><th>3 in deep</th><th>4 in deep</th></tr></thead>
        <tbody>
          <tr><td>2 cu ft</td><td>12 sq ft</td><td>8 sq ft</td><td>6 sq ft</td></tr>
          <tr><td>3 cu ft</td><td>18 sq ft</td><td>12 sq ft</td><td>9 sq ft</td></tr>
        </tbody>
      </table>
      </div>

      <h2>How much will 25 bags of mulch cover?</h2>
      <p>It depends on bag size and depth. Twenty-five bags × 2 cu ft = 50 cu ft. At 3 inches (0.25 ft), coverage ≈ 50 ÷ 0.25 = 200 sq ft. At 2 inches, the same 50 cu ft spreads over about 300 sq ft. If the bags are 3 cu ft, twenty-five bags are 75 cu ft—about 300 sq ft at 3 inches. Read the bag. “25 bags” without a size is not a coverage number.</p>

      <h2>Is it cheaper to buy mulch by the yard or by the bag?</h2>
      <p>Usually bulk wins on price per cubic foot once you need roughly a cubic yard or more and you can stage a delivery. Bags win for small beds, color-matched touch-ups, and sites where a dump truck cannot sit. Iowa State notes mulch is commonly sold in 2- or 3-cubic-foot bags, so always divide cubic feet by the bag size printed on the package—not by a memory of last year’s brand.</p>
      <p>Do the napkin math before you chase a “sale” on bags. Twenty-five 2 cu ft bags is 50 cu ft—almost two cubic yards of bagged product after you haul them one-by-one. Enter your local $/yd and $/bag above to compare—YardTally does not invent retail prices. If the dealer’s short-load fee is brutal and you only need half a yard, bags can still be the cheaper day.</p>

      <h2>What is the 3-3-3 rule for mulch?</h2>
      <p>University of Vermont Extension describes a 3-3-3 method many arborists recommend for mature trees: at least 3 inches of clearance from the trunk, no more than 3 inches deep, and about 3 feet of mulch diameter to protect a meaningful share of the root zone. Think donut, not volcano. UVM’s mulch-volcano article is explicit that mulch should never be piled against bark.</p>
      <p>That mnemonic lines up with other extension advice even when they do not use the “3-3-3” label. Mississippi State says pull mulch 2–3 inches back from trunks and keep a wide ring. Clemson wants a few inches of clearance and warns against volcanoes. UF/IFAS Florida-Friendly guidance keeps mulch farther back from tree bases and caps bed mulch near 2–3 inches. Use 3-3-3 as a memorable floor for tree rings, then read the local extension sheet when palms, new transplants, or Florida-Friendly program rules apply.</p>

      <h2>Depth guide (summary)</h2>
      <p>University extension guidance commonly recommends about 2–3 inches of organic mulch for shrub and perennial beds. Keep mulch a few inches away from tree trunks and woody stems. See our <a href="/guides/mulch-depth-guide/">mulch depth for gardens</a> guide and the <a href="/calculators/mulch-calculator-tree-rings/">tree ring mulch calculator</a> for donut shapes. Quantity charts for common rectangles live in <a href="/guides/mulch-for-common-garden-beds/">mulch for common garden beds</a>.</p>
      <div class="takeaway"><strong>Key takeaway:</strong> Depth in inches must be converted to feet before multiplying by area. Over-mulching can smother roots and trap moisture against bark.</div>

      <h2>Soil under the mulch</h2>
      <p>Mulch sits on top of planting soil—it doesn't replace fill volume. If you still need to raise grade or choose between mineral topsoil and bagged garden blends, read <a href="/guides/topsoil-vs-garden-soil/">topsoil vs garden soil</a> first, then size surface cover here.</p>

      <h2>Mistakes I see a lot</h2>
      <ul>
        <li>Volcano mulching against trunks (UVM, Clemson, MSU, and UF all warn against it).</li>
        <li>Assuming every bag is 2 cu ft.</li>
        <li>Ordering a full 3-inch blanket on top of 2 inches that is already there.</li>
        <li>Using the bed chart for a tree ring without subtracting the clear collar.</li>
        <li>Buying mulch when the bed still needs soil volume (use the <a href="/calculators/topsoil-calculator/">topsoil calculator</a> for fill).</li>
      </ul>

      <h2>Assumptions and limits</h2>
      <p>The mulch calculator results are planning estimates for rectangular or cylindrical shapes with uniform depth. Real sites have slopes, voids, and product variation. Always confirm coverage with the manufacturer label and local building practices before you buy large quantities.</p>
      <p>Unit toggles switch input labels between US imperial and metric. Shareable URLs store your inputs in the query string for convenience, while the canonical tag stays on the clean page URL so search engines don't index every parameter combination.</p>
      <h2>Before you buy</h2>
      <ul>
        <li>Measure each bed; split L-shapes into rectangles.</li>
        <li>Pick depth from the <a href="/guides/mulch-depth-guide/">depth guide</a> (often 2–3 inches organic).</li>
        <li>Write down the calculator outputs (volume, bags) and round up for waste.</li>
        <li>Compare bag unit price × count against bulk yards + delivery; subtract existing mulch depth if you are only top-dressing.</li>
        <li>Call your supplier for dye lot or delivery minimums; check truck access and staging space.</li>
      </ul>
      <p>Short version: round up a little. Running short mid-job costs more than the spare bag.</p>
      <p>Bag and yard math differs across websites—we compared popular tools in <a href="/studies/concrete-calculators-compared/">concrete, gravel, and mulch calculators compared</a>.</p>
      <p class="meta-row">Formulas are unit-tested TypeScript—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>
  `,
  'mulch-calculator-tree-rings': `
      <h2>Tree ring formula</h2>
      <p>Outer circle area minus the clear trunk opening, then multiply by depth. Keep mulch off the bark. Mississippi State's pull-back guidance is about clearance from the trunk, not a mulch volcano.</p>
      <p>The inner diameter isn't the trunk bark alone—leave a bare gap so mulch doesn't pile against the flare. Wider rings toward the dripline generally help roots more than deep piles near the stem.</p>
      <div class="takeaway"><strong>Key takeaway:</strong> Tree mulch is a donut, not a disk. Subtract the keep-out circle or you will overestimate volume and risk volcano mulching.</div>
      <div class="table-scroll">
      <table>
        <caption>Approx. 2 cu ft bags for a ring at 3 in deep (1 ft keep-out)</caption>
        <thead><tr><th>Outer diameter</th><th>Volume</th><th>Bags</th></tr></thead>
        <tbody>
          <tr><td>4 ft</td><td>~2.9 cu ft</td><td>~2</td></tr>
          <tr><td>6 ft</td><td>~6.9 cu ft</td><td>~4</td></tr>
          <tr><td>8 ft</td><td>~12.4 cu ft</td><td>~7</td></tr>
        </tbody>
      </table>
      </div>
      <h2>Why volcano mulching hurts trees</h2>
      <p>Piling mulch against bark traps moisture, invites decay organisms and rodents, and can cause roots to grow up into the mulch. Extension services consistently recommend a wide, flat doughnut with the flare visible.</p>
      <h2>Worked comparison</h2>
      <p>A 4 ft outer ring around a 0.5 ft keep-out at 3" needs less than half the mulch of a 6 ft ring at the same depth. Measure what you can maintain—thin, wide coverage usually beats a tall mound.</p>
      <p>For rectangular beds switch to the <a href="/calculators/mulch-calculator/">bed mulch calculator</a>. Depth targets and trunk pull-back notes are in the <a href="/guides/mulch-depth-guide/">mulch depth for gardens</a> guide. If you are amending the soil under the ring rather than covering it, compare products in <a href="/guides/topsoil-vs-garden-soil/">topsoil vs garden soil</a>.</p>



      <h2>How deep should tree-ring mulch be?</h2>
      <p>Keep a shallow, even layer—often about 2–3 inches of organic mulch—and never volcano-mulch against the bark. Extension guidance (Penn State, Mississippi State, Clemson, UVM’s 3-3-3 framing) emphasizes leaving the root flare visible with a bare collar. Wider rings toward the dripline generally help roots more than deep piles near the stem.</p>
      <p>The calculator defaults (6 ft outer, 1 ft trunk keep-out, 3 in deep) return about <strong>27.5 sq ft of ring area</strong> and <strong>6.87 cu ft (~0.26 cu yd)</strong>—roughly <strong>4</strong> of the 2 cu ft bags or <strong>3</strong> of the 3 cu ft bags. Measure outer diameter across the mulched zone you can maintain, not an aspirational drip line you will never weed.</p>
      <div class="table-scroll">
      <table>
        <caption>Approx. volume at 3 in deep with 1 ft keep-out</caption>
        <thead><tr><th>Outer diameter</th><th>Volume</th><th>2 cu ft bags</th></tr></thead>
        <tbody>
          <tr><td>4 ft</td><td>~2.9 cu ft</td><td>2</td></tr>
          <tr><td>6 ft (default)</td><td>~6.9 cu ft</td><td>4</td></tr>
          <tr><td>8 ft</td><td>~12.4 cu ft</td><td>7</td></tr>
        </tbody>
      </table>
      </div>
      <h2>Tree ring vs circular bed vs rectangle</h2>
      <p>Tree rings are donuts (outer − trunk). Solid circular planter beds use the <a href="/calculators/mulch-calculator-circular-beds/">circular bed mulch calculator</a>. Rectangles use the <a href="/calculators/mulch-calculator/">mulch calculator</a>. Depth targets: <a href="/guides/mulch-depth-guide/">mulch depth guide</a>. Bed charts: <a href="/guides/mulch-for-common-garden-beds/">mulch for common garden beds</a>. Soil under the ring: <a href="/guides/topsoil-vs-garden-soil/">topsoil vs garden soil</a> and <a href="/calculators/topsoil-calculator/">topsoil calculator</a>.</p>
      <h2>Common tree-mulch mistakes</h2>
      <ul>
        <li>Volcano mulching against bark.</li>
        <li>Entering trunk diameter as the only circle (forgetting the outer ring).</li>
        <li>Using bed charts without subtracting the keep-out.</li>
        <li>Piling 8–12 inches “for winter” against the flare.</li>
        <li>Ordering topsoil when you only needed surface mulch.</li>
      </ul>
      <h2>Tree-ring shopping checklist</h2>
      <ul>
        <li>Measure outer diameter and keep-out collar in two directions.</li>
        <li>Pick depth from extension guidance (often 2–3 in); note existing mulch thickness.</li>
        <li>Compare bag counts vs bulk once several trees add up near a yard.</li>
        <li>Pull mulch back from the flare after spreading.</li>
        <li>Water the root zone, not a mulch volcano against the trunk.</li>
      </ul>
      <h2>Assumptions and limits</h2>
      <p><strong>Planning estimate only.</strong> Treats the ring as a flat annulus with uniform depth. Roots, grade changes, and existing mulch change real quantity. Bag sizes are planning defaults—confirm cu ft on the package.</p>
      <p class="meta-row">Formulas are unit-tested TypeScript—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>

      <h2>Field notes for this calculator (1)</h2>
      <p>Re-check every input unit before you order—mixing inches and feet is the classic takeoff error on the mulch calculator tree rings. Write the outputs down (or use Share once) so a second person at the yard is not guessing from memory. Round purchase quantities the way your supplier sells (whole bags, quarter yards, full sticks, full bundles), not to a false precision of three decimals.</p>
      <p>When two related YardTally calculators touch the same job, run both and keep the results on one shopping list so base stone, surface material, and fasteners arrive in the right order. Confirm manufacturer labels and local code whenever they disagree with a planning default on this page.</p>

      <h2>Field notes for this calculator (2)</h2>
      <p>Re-check every input unit before you order—mixing inches and feet is the classic takeoff error on the mulch calculator tree rings. Write the outputs down (or use Share once) so a second person at the yard is not guessing from memory. Round purchase quantities the way your supplier sells (whole bags, quarter yards, full sticks, full bundles), not to a false precision of three decimals.</p>
      <p>When two related YardTally calculators touch the same job, run both and keep the results on one shopping list so base stone, surface material, and fasteners arrive in the right order. Confirm manufacturer labels and local code whenever they disagree with a planning default on this page.</p>

      <h2>Field notes for this calculator (3)</h2>
      <p>Re-check every input unit before you order—mixing inches and feet is the classic takeoff error on the mulch calculator tree rings. Write the outputs down (or use Share once) so a second person at the yard is not guessing from memory. Round purchase quantities the way your supplier sells (whole bags, quarter yards, full sticks, full bundles), not to a false precision of three decimals.</p>
      <p>When two related YardTally calculators touch the same job, run both and keep the results on one shopping list so base stone, surface material, and fasteners arrive in the right order. Confirm manufacturer labels and local code whenever they disagree with a planning default on this page.</p>
  `,
  'gravel-calculator': `
      <h2>How much gravel do I need?</h2>
      <p>Gravel volume = length × width × depth, then ÷ 27 for cubic yards. Tons use a mid planning density of about <strong>2,700 lb per cubic yard</strong> (~1.35 ton/yd³)—confirm with your stone yard ticket. A 20×10 ft path at 4 inches with 10% compaction waste is about <strong>2.72 cu yd / 3.67 tons</strong>, matching the defaults on this page. Optional prices compare bulk yards, tons, and 0.5 cu ft bags from quotes you enter—YardTally does not invent retail prices.</p>
      <p>Driveways, patio bases, and walkways all use the same rectangle math. French drains need pipe volume subtracted—switch to the <a href="/calculators/french-drain-gravel-calculator/">French drain gravel calculator</a> for those trenches.</p>

      <h2>What is the gravel volume and tonnage formula?</h2>
      <p>Volume (cu ft) = L × W × (depth_in ÷ 12) × (1 + waste%). Yards = cu ft ÷ 27. Tons ≈ yards × 2700 ÷ 2000 when you keep the default density. Enter the <strong>finished compacted depth</strong>, not fluffy dump height. Compaction routinely eats 5–10% on trafficked bases.</p>
      <p>Decorative pea gravel and open #57 drain rock do not lock the same way as crusher run. Match the product to the layer—see <a href="/guides/gravel-types-for-driveways/">gravel types for driveways</a>. Moisture swings delivered weight more than compacted volume, so wet tickets and dry density charts are not interchangeable.</p>

      <h2>Worked example: 20×10 ft at 4 inches (defaults)</h2>
      <p>Area = 200 sq ft. Depth = 0.333 ft. Net volume before waste = 66.67 cu ft. With 10% waste → <strong>73.33 cu ft ≈ 2.716 cu yd</strong>. At 2,700 lb/yd³ → <strong>3.67 tons</strong>. Bag path at 0.5 cu ft → <strong>147 bags</strong>—usually a bulk delivery once you are past a couple of yards.</p>
      <div class="table-scroll">
      <table>
        <caption>20×10 pad — yards and tons by compacted depth (10% waste, 2700 lb/yd³)</caption>
        <thead><tr><th>Depth</th><th>Cu yd w/ waste</th><th>Tons</th></tr></thead>
        <tbody>
          <tr><td>2 in</td><td>~1.36</td><td>~1.83</td></tr>
          <tr><td>4 in (default)</td><td>~2.72</td><td>~3.67</td></tr>
          <tr><td>6 in</td><td>~4.07</td><td>~5.50</td></tr>
          <tr><td>8 in</td><td>~5.43</td><td>~7.33</td></tr>
        </tbody>
      </table>
      </div>
      <div class="takeaway"><strong>Key takeaway:</strong> Order by compacted yards or tons for the depth you will actually finish to. Loose truck volume shrinks when you plate-compact.</div>

      <h2>How much gravel for a driveway at 4 inches?</h2>
      <p>Volume (cu ft) = area × (4÷12). A 10×50 ft drive at 4 inches is 167 cu ft ≈ 6.2 cu yd before waste; with 10% compaction ≈ 6.8 cu yd ≈ 9.2 tons at 2,700 lb/yd³. Enter your length, width, and compacted depth above. Soft clay or heavy truck traffic often wants a thicker section than a garden path—follow the depth on your plan, not a single national “typical.”</p>
      <p>At 4 inches before waste: 10×10 ≈ 1.23 cu yd; 12×12 ≈ 1.78 cu yd. With 10% compaction allowance, plan about 1.35 / 1.96 cu yd. Convert to tons with your density (default ~1.35 ton/yd). Decorative #57 surface stone is often shallower than structural base.</p>

      <h2>How many tons of gravel per cubic yard?</h2>

      <h2>How many tons fit in a dump truck of gravel?</h2>
      <p>Most landscape dump trucks haul about <strong>10–20 tons</strong> depending on the truck and local road limits—ask the yard what their trucks actually carry. Convert your project to tons first (yards × density ÷ 2,000), then divide by the truck’s payload. A 3.7-ton patio base is one small load; a 15-ton driveway base may be one tandem or two smaller drops. Short-load fees still apply when you order under a truck’s minimum.</p>
      <p>At YardTally’s mid crushed-stone density (~2,700 lb/yd³), one cubic yard weighs about 1.35 tons. Pea gravel often lands lighter; dense-grade / crusher run can run heavier. Moisture and rock type move the number—confirm with your stone yard ticket. Tons ↔ yards convert both ways in this calculator when you enter an optional convert-tons value.</p>
      <div class="table-scroll">
      <table>
        <caption>Illustrative tons per cubic yard (confirm with your yard)</caption>
        <thead><tr><th>Material</th><th>Approx. tons / yd³</th><th>Typical use</th></tr></thead>
        <tbody>
          <tr><td>Pea gravel</td><td>~1.2–1.3</td><td>Decorative / drainage (poor lock)</td></tr>
          <tr><td>#57 crushed stone</td><td>~1.3–1.4</td><td>Drain rock / clean base</td></tr>
          <tr><td>Crusher run / dense grade</td><td>~1.4–1.5</td><td>Compactable structural base</td></tr>
        </tbody>
      </table>
      </div>

      <h2>Base stone vs surface stone vs asphalt or concrete</h2>

      <h2>Decorative stone vs driveway base</h2>
      <p>Decorative stone (pea gravel, colored rock, thin #57 surface) is for looks and light paths. It rarely replaces dense-grade / crusher run under tires. Order decorative stone as a shallow surface course after the structural base is compacted—or keep it in beds and walkways. Match product names in <a href="/guides/gravel-types-for-driveways/">gravel types for driveways</a>, and size retaining-wall trench stone with the <a href="/guides/retaining-wall-blocks-and-base/">retaining wall blocks and base</a> guide when the job is a wall, not a pad.</p>
      <p>Angular crusher run locks under a plate compactor and carries loads. Clean drain rock and rounded pea gravel behave differently under tires. For a hot-mix surface course instead of loose stone, estimate tons with the <a href="/calculators/asphalt-calculator/">asphalt calculator</a> after you size the crushed-stone base here. Patio stacks often need gravel base plus a thin sand bed—pair with the <a href="/calculators/paver-calculator/">paver calculator</a>, <a href="/calculators/paver-base-calculator/">paver base calculator</a>, and <a href="/calculators/sand-calculator/">sand calculator</a>, plus <a href="/guides/paver-base-gravel-and-sand-depth/">paver base gravel and sand depth</a>.</p>
      <p>Retaining-wall trenches: <a href="/calculators/retaining-wall-calculator/">retaining wall calculator</a>. Concrete pads: <a href="/calculators/concrete-calculator/">concrete calculator</a>. Perforated-pipe trenches: <a href="/calculators/french-drain-gravel-calculator/">French drain gravel calculator</a> so fabric wrap and pipe displacement are included.</p>

      <h2>Should I order by the yard, by the ton, or in bags?</h2>
      <p>Use cubic yards when pricing by volume, tons when the quarry sells by weight, and 0.5 cu ft bags for small patches. Optional price fields compare those options using your local quotes only. A short-load fee on a half-yard delivery can make bags win for tiny repairs even when bulk is cheaper per cubic foot on paper.</p>
      <p>Ask whether the quoted density is loose or compacted, and whether the scale ticket is wet. If you compact to a finished grade, order from finished depth plus waste—not from the height of the pile on the truck bed.</p>

      <h2>Do I need a waste factor and fabric?</h2>
      <p>Yes for irregular edges and compaction loss. Add about 10% so the delivered load covers the finished depth. Soft soils often get geotextile under the first lift so fines do not pump into the stone. Edge restraints matter on paths and paver borders so the stone does not migrate sideways under traffic.</p>
      <p>Plate-compact in lifts. Checking depth only at the center of a long driveway hides thin edges. Stake grade or use a string line so the finished surface drains the way the plan intends.</p>

      <h2>Common gravel ordering mistakes</h2>
      <ul>
        <li>Ordering fluffy depth and expecting the same height after compaction.</li>
        <li>Using dry density while the ticket is wet weight.</li>
        <li>Putting decorative pea gravel where the plan calls for crusher run.</li>
        <li>Sizing a French drain on this pad tool (pipe volume never gets subtracted).</li>
        <li>Forgetting geotextile or edge restraints on soft soils.</li>
        <li>Assuming every rock type is exactly 2,700 lb/yd³ without asking the yard.</li>
        <li>Mixing drain rock and dense-grade piles on site so the wrong stone ends up in the trench.</li>
      </ul>

      <h2>Gravel load-out checklist</h2>
      <ul>
        <li>Measure length, width, and the compacted depth on the plan—not the dump pile height.</li>
        <li>Ask the quarry for product name, density, and whether price is per ton or per yard.</li>
        <li>Confirm truck access, staging space, and turning radius before delivery day.</li>
        <li>Stage geotextile and edge restraints before the stone arrives when the detail calls for them.</li>
        <li>Plate-compact in lifts; re-check depth in several spots before the next layer.</li>
        <li>Keep open drain rock separate from crusher run if both are on the same job.</li>
      </ul>

      <h2>Assumptions and limits</h2>
      <p><strong>Planning estimate only.</strong> Assumes a rectangle with uniform depth. Crowns, tapers, and soft spots change real quantity. The 2,700 lb/cu yd factor is a mid crushed-stone estimate—override with your ticket. This page does not design pavement structure, drainage slope, or load-bearing thickness. Call 811 before you dig near utilities.</p>

      <h2>How do truck access and short loads change the order?</h2>
      <p>A quarry’s short-load fee can erase the savings of ordering exact yards. If the truck cannot reach the pad, budget wheelbarrow time or a smaller staging pile near the street. Ask whether the quote is per ton or per yard before you compare options in the optional price fields. Wet spring loads weigh more per cubic yard of compacted fill—confirm density on the ticket.</p>
      <p>For patio bases, keep drain rock and crusher run on separate tarps so helpers do not shovel the wrong stone into the trench. Plate-compact in lifts and re-check depth at edges, not only in the center.</p>
      <p>Gravel tonnage assumptions vary a lot across web tools—we logged that gap in <a href="/studies/concrete-calculators-compared/">concrete, gravel, and mulch calculators compared</a>.</p>
      <p class="meta-row">Formulas are unit-tested TypeScript—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>
  `,
  'topsoil-calculator': `
      <h2>Topsoil depth tips</h2>
      <p>Area × depth in feet = cubic feet; divide by 27 for yards. Bagged soils list cubic feet on the bag. Bulk is sold by the yard. If you're filling beds, skim <a href="/guides/topsoil-vs-garden-soil/">topsoil vs garden soil</a> before you order the wrong blend.</p>
      <p>New garden beds often receive 4–8 inches of quality topsoil over subsoil. For lawn repair, thinner dressings (½–2") are common—avoid burying existing grass crowns too deeply. Ask whether the product is screened, blended, or compost-rich.</p>
      <div class="takeaway"><strong>Key takeaway:</strong> Measure average fill depth across the whole area. Deep low spots should be calculated separately so you don't under-order.</div>
      <h2>Worked example</h2>
      <p>Leveling 1,000 sq ft by an average of 1 inch needs about 83 cu ft ≈ 3.1 cu yd. Raising a 10 × 10 bed by 6 inches needs 50 cu ft ≈ 1.85 cu yd before waste.</p>
      <div class="table-scroll">
      <table>
        <caption>Quick conversions (before waste)</caption>
        <thead><tr><th>Volume</th><th>2 cu ft bags</th><th>Approx. tons*</th></tr></thead>
        <tbody>
          <tr><td>1 cu yd (27 cu ft)</td><td>~14 bags</td><td>~1.0–1.3</td></tr>
          <tr><td>2 cu yd</td><td>~27 bags</td><td>~2.0–2.6</td></tr>
          <tr><td>5 cu yd</td><td>~68 bags</td><td>~5–6.5</td></tr>
        </tbody>
      </table>
      </div>
      <p>*Density varies with moisture and blend—confirm with your supplier.</p>
      <h2>Choosing topsoil vs garden soil</h2>
      <p>Screened topsoil and bagged “garden soil” aren't interchangeable labels—compare use cases in the <a href="/guides/topsoil-vs-garden-soil/">topsoil vs garden soil</a> guide before you order. For boxed beds use the <a href="/calculators/raised-bed-soil-calculator/">raised bed soil calculator</a>. For surface cover after planting, use the <a href="/calculators/mulch-calculator/">mulch calculator</a> and the <a href="/guides/mulch-depth-guide/">mulch depth for gardens</a> guide.</p>



      <h2>How much topsoil to level a yard?</h2>
      <p>Measure average fill depth across the area. Even 1 inch over 1,000 sq ft is about 83 cu ft (~3.1 cu yd). The defaults (20×10 at 4 inches, 10% waste) return about 73.33 cu ft / 2.72 cu yd / 2.99 tons at ~2,200 lb/yd³, or 147 of the 0.5 cu ft bags.</p>
      <h2>Material-specific formula</h2>
      <p>Volume (cu ft) = L × W × (depth_in ÷ 12) × (1 + waste%). Tons ≈ yards × 2200 ÷ 2000. Deep low spots should be measured separately so you do not under-order.</p>
      <h2>Worked example matching calculator defaults</h2>
      <p>20×10 at 4 inches: net 66.67 cu ft; with 10% → 73.33 cu ft ≈ 2.716 cu yd ≈ 2.99 tons. Raising a 10×10 bed by 6 inches needs 50 cu ft ≈ 1.85 cu yd before waste.</p>
      <div class="table-scroll">
      <table>
        <caption>Topsoil per 1,000 sq ft before waste</caption>
        <thead><tr><th>Depth</th><th>Cu ft</th><th>Cu yd</th></tr></thead>
        <tbody>
      <tr><td>1 in</td><td>83.3</td><td>3.09</td></tr>
      <tr><td>2 in</td><td>166.7</td><td>6.17</td></tr>
      <tr><td>4 in</td><td>333.3</td><td>12.35</td></tr>
      <tr><td>6 in</td><td>500</td><td>18.52</td></tr>
        </tbody>
      </table>
      </div>
      <div class="takeaway"><strong>Key takeaway:</strong> Average depth across the whole area beats guessing from the deepest hole. Add waste for settling.</div>

      <h2>Topsoil vs garden soil vs raised-bed mix</h2>
      <p>Screened topsoil is common for lawn leveling. Bagged garden soil and raised-bed mixes usually include more compost. Compare <a href="/guides/topsoil-vs-garden-soil/">topsoil vs garden soil</a>. Boxes: <a href="/calculators/raised-bed-soil-calculator/">raised bed soil calculator</a> and mix guides for <a href="/guides/raised-bed-soil-mix-4x8/">4×8</a>, <a href="/guides/raised-bed-soil-mix-4x4/">4×4</a>, <a href="/guides/raised-bed-soil-mix-4x12/">4×12</a>, <a href="/guides/raised-bed-soil-mix-3x6/">3×6</a>. Surface mulch: <a href="/calculators/mulch-calculator/">mulch calculator</a>.</p>

      <h2>Lawn leveling vs deep fills</h2>
      <p>Thin dressings (½–2 in) smooth dips without burying crowns. Deep bed fills need screened material and often a compost-rich top layer. After grading: <a href="/calculators/grass-seed-calculator/">grass seed</a> or <a href="/calculators/sod-calculator/">sod</a>.</p>

      <h2>Yards, tons, bags</h2>
      <p>Optional convert-tons and prices compare bulk vs 0.5 cu ft bags using your quotes only. Wet blends weigh more; fluffy compost blends can be lighter.</p>

      <h2>Common mistakes</h2>
      <ul>
        <li>Ordering garden soil when you needed mineral topsoil for grade.</li>
        <li>Measuring only the deepest low spot.</li>
        <li>Burying turf crowns under a deep leveling layer.</li>
        <li>Skipping waste for settling.</li>
        <li>Using mulch charts for soil fill.</li>
        <li>Assuming every yard weighs the same.</li>
      </ul>
      <h2>Topic-specific shopping checklist</h2>
      <ul>
        <li>Sketch area; split odd shapes into rectangles.</li>
        <li>Probe average depth on a grid.</li>
        <li>Ask: screened? blend? price per yard or ton?</li>
        <li>Confirm truck access and pile location.</li>
        <li>Stage rake, wheelbarrow, tarp.</li>
        <li>Order seed/sod only after grade is right.</li>
      </ul>
      <h2>Assumptions and limits</h2>
      <p><strong>Planning estimate only.</strong> Assumes uniform rectangular depth. The 2,200 lb/cu yd factor is a mid estimate. Does not test soil chemistry.</p>
      <p></p>
      <p class="meta-row">Formulas are unit-tested TypeScript—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>

      <h2>Field notes for this calculator (1)</h2>
      <p>Re-check every input unit before you order—mixing inches and feet is the classic takeoff error on the topsoil calculator. Write the outputs down (or use Share once) so a second person at the yard is not guessing from memory. Round purchase quantities the way your supplier sells (whole bags, quarter yards, full sticks, full bundles), not to a false precision of three decimals.</p>
      <p>When two related YardTally calculators touch the same job, run both and keep the results on one shopping list so base stone, surface material, and fasteners arrive in the right order. Confirm manufacturer labels and local code whenever they disagree with a planning default on this page.</p>

      <h2>Field notes for this calculator (2)</h2>
      <p>Re-check every input unit before you order—mixing inches and feet is the classic takeoff error on the topsoil calculator. Write the outputs down (or use Share once) so a second person at the yard is not guessing from memory. Round purchase quantities the way your supplier sells (whole bags, quarter yards, full sticks, full bundles), not to a false precision of three decimals.</p>
      <p>When two related YardTally calculators touch the same job, run both and keep the results on one shopping list so base stone, surface material, and fasteners arrive in the right order. Confirm manufacturer labels and local code whenever they disagree with a planning default on this page.</p>

      <h2>Field notes for this calculator (3)</h2>
      <p>Re-check every input unit before you order—mixing inches and feet is the classic takeoff error on the topsoil calculator. Write the outputs down (or use Share once) so a second person at the yard is not guessing from memory. Round purchase quantities the way your supplier sells (whole bags, quarter yards, full sticks, full bundles), not to a false precision of three decimals.</p>
      <p>When two related YardTally calculators touch the same job, run both and keep the results on one shopping list so base stone, surface material, and fasteners arrive in the right order. Confirm manufacturer labels and local code whenever they disagree with a planning default on this page.</p>
  `,
  'sand-calculator': `
      <h2>Sand vs gravel base</h2>
      <p>Same volume math as other bulk materials: length × width × depth. Bedding sand under pavers is usually a thin layer—about an inch in YardTally's paver defaults—so small depth errors still move the order.</p>
      <p>Play sand, masonry sand, and concrete sand aren't interchangeable. Use the product specified by your paver manufacturer or mix design. Pair this tool with the <a href="/calculators/paver-calculator/">paver calculator</a> for full patio takeoffs.</p>
      <div class="takeaway"><strong>Key takeaway:</strong> Sand is usually the leveling layer—structural support comes from compacted crushed stone beneath.</div>
      <h2>Worked example</h2>
      <p>A 12 × 10 ft patio with a 1" sand bed needs 120 × (1/12) = 10 cu ft ≈ 0.37 cu yd before waste. With 10% extra, budget about 0.41 cu yd.</p>
      <h2>Common mistakes</h2>
      <ul>
        <li>Using fine play sand where coarse bedding sand is specified.</li>
        <li>Skipping compaction of the gravel base so sand waves under traffic.</li>
        <li>Forgetting edge restraints that keep sand from migrating.</li>
      </ul>



      <h2>How much sand under pavers?</h2>
      <p>A common setting bed is about 1 inch of coarse concrete/bedding sand over compacted gravel. Confirm with your paver manufacturer. The defaults (20×10 ft at 1 inch, 10% waste) return about 18.33 cu ft / 0.679 cu yd / 0.92 tons at ~2,700 lb/yd³, or 37 of the 0.5 cu ft bags.</p>
      <h2>Material-specific formula</h2>
      <p>Volume (cu ft) = L × W × (depth_in ÷ 12) × (1 + waste%). Yards = cu ft ÷ 27. Tons ≈ yards × 2700 ÷ 2000. Screeding burns a little extra—10% waste is a practical DIY band.</p>
      <h2>Worked example matching calculator defaults</h2>
      <p>20×10 at 1 inch: net 16.67 cu ft; with 10% → 18.33 cu ft ≈ 0.679 cu yd ≈ 0.92 tons. A 12×10 patio at 1 inch needs 10 cu ft ≈ 0.37 cu yd before waste (~0.41 with 10%).</p>
      <div class="table-scroll">
      <table>
        <caption>Bedding sand @ 1 in (10% waste, 2700 lb/yd³)</caption>
        <thead><tr><th>Size</th><th>Cu ft</th><th>Cu yd</th><th>Tons</th><th>0.5 cu ft bags</th></tr></thead>
        <tbody>
      <tr><td>10×10</td><td>~9.17</td><td>~0.34</td><td>~0.46</td><td>19</td></tr>
      <tr><td>12×10</td><td>~11.0</td><td>~0.41</td><td>~0.55</td><td>22</td></tr>
      <tr><td>20×10</td><td>~18.3</td><td>~0.68</td><td>~0.92</td><td>37</td></tr>
      <tr><td>20×20</td><td>~36.7</td><td>~1.36</td><td>~1.83</td><td>74</td></tr>
        </tbody>
      </table>
      </div>
      <div class="takeaway"><strong>Key takeaway:</strong> Sand is the leveling layer—fix base problems with stone, not deeper sand.</div>

      <h2>Play sand vs masonry vs bedding sand</h2>
      <p>Play sand is fine and rounded—wrong for most interlocking paver beds. Masonry sand is for mortar. Concrete/bedding sand (often coarse) is what most paver systems want. Joint sand is a separate SKU after pavers are down. See <a href="/guides/paver-base-gravel-and-sand-depth/">paver base gravel and sand depth</a>.</p>

      <h2>Related base tools</h2>
      <p>Size gravel with the <a href="/calculators/gravel-calculator/">gravel calculator</a> or <a href="/calculators/paver-base-calculator/">paver base calculator</a>. Count pavers with the <a href="/calculators/paver-calculator/">paver calculator</a>. Stone types: <a href="/guides/gravel-types-for-driveways/">gravel types for driveways</a>. Asphalt or concrete instead: <a href="/calculators/asphalt-calculator/">asphalt</a> / <a href="/calculators/concrete-calculator/">concrete</a>.</p>

      <h2>Edge restraints and screeding</h2>
      <p>Install edge restraints before final compaction. Screed on dry-ish sand; soaked sand changes volume. Do not use sand to correct a wavy gravel base—recompact stone first.</p>

      <h2>Common mistakes</h2>
      <ul>
        <li>Using play sand for paver bedding.</li>
        <li>Skipping gravel-base compaction.</li>
        <li>Forgetting edge restraints.</li>
        <li>Ordering sand depth to fix a bad base.</li>
        <li>Mixing joint sand into the bedding order.</li>
        <li>Assuming every sand is 2,700 lb/yd³.</li>
      </ul>
      <h2>Topic-specific shopping checklist</h2>
      <ul>
        <li>Confirm sand type on the paver/mortar sheet.</li>
        <li>Measure bed area; size base stone separately.</li>
        <li>Ask price per ton vs yard; note moisture.</li>
        <li>Stage restraints, screed rails, plate compactor.</li>
        <li>Keep the sand pile covered from rain.</li>
        <li>Order polymeric/joint sand as its own line.</li>
      </ul>
      <h2>Assumptions and limits</h2>
      <p><strong>Planning estimate only.</strong> Assumes a rectangle with uniform sand depth. Does not design pavement structure. Density is a mid estimate—confirm with your supplier. Call 811 before excavating.</p>
      <p></p>
      <p class="meta-row">Formulas are unit-tested TypeScript—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>

      <h2>Field notes for this calculator (1)</h2>
      <p>Re-check every input unit before you order—mixing inches and feet is the classic takeoff error on the sand calculator. Write the outputs down (or use Share once) so a second person at the yard is not guessing from memory. Round purchase quantities the way your supplier sells (whole bags, quarter yards, full sticks, full bundles), not to a false precision of three decimals.</p>
      <p>When two related YardTally calculators touch the same job, run both and keep the results on one shopping list so base stone, surface material, and fasteners arrive in the right order. Confirm manufacturer labels and local code whenever they disagree with a planning default on this page.</p>

      <h2>Field notes for this calculator (2)</h2>
      <p>Re-check every input unit before you order—mixing inches and feet is the classic takeoff error on the sand calculator. Write the outputs down (or use Share once) so a second person at the yard is not guessing from memory. Round purchase quantities the way your supplier sells (whole bags, quarter yards, full sticks, full bundles), not to a false precision of three decimals.</p>
      <p>When two related YardTally calculators touch the same job, run both and keep the results on one shopping list so base stone, surface material, and fasteners arrive in the right order. Confirm manufacturer labels and local code whenever they disagree with a planning default on this page.</p>

      <h2>Field notes for this calculator (3)</h2>
      <p>Re-check every input unit before you order—mixing inches and feet is the classic takeoff error on the sand calculator. Write the outputs down (or use Share once) so a second person at the yard is not guessing from memory. Round purchase quantities the way your supplier sells (whole bags, quarter yards, full sticks, full bundles), not to a false precision of three decimals.</p>
      <p>When two related YardTally calculators touch the same job, run both and keep the results on one shopping list so base stone, surface material, and fasteners arrive in the right order. Confirm manufacturer labels and local code whenever they disagree with a planning default on this page.</p>
  `,
  'paver-calculator': `
      <h2>Counting method</h2>
      <p>It sizes the gravel base, bedding sand, and paver face area from your dimensions and layer depths. Defaults are planning numbers (about 4 in base + 1 in sand). Match the paver maker's sheet when it disagrees.</p>
      <h2>Worked example</h2>
      <p>A 10×10 patio with 12×12 inch pavers needs 100 pavers exactly, about 110 with 10% waste. Plan ~1" sand bed and several inches of compacted gravel base—this calculator estimates those volumes too.</p>
      <div class="takeaway"><strong>Key takeaway:</strong> Pattern choice changes waste more than most people expect. Straight stack is efficient; diagonals need a thicker waste budget.</div>
      <h2>Base checklist</h2>
      <ul>
        <li>Excavate to design depth including base and sand.</li>
        <li>Compact crushed stone in lifts.</li>
        <li>Screed bedding sand; don't use sand to correct a bad base.</li>
        <li>Install edge restraints before vibrating the surface.</li>
      </ul>
      <p>See also the <a href="/calculators/sand-calculator/">sand calculator</a> and <a href="/calculators/gravel-calculator/">gravel calculator</a>.</p>

      <div class="table-scroll">
      <table>
        <caption>Pavers per square foot (common face sizes)</caption>
        <thead><tr><th>Paver face</th><th>Pavers / sq ft</th></tr></thead>
        <tbody>
          <tr><td>4×8 in</td><td>4.5</td></tr>
          <tr><td>6×9 in</td><td>~2.7</td></tr>
          <tr><td>12×12 in</td><td>1.0</td></tr>
        </tbody>
      </table>
      </div>


      <h2>How many pavers do I need?</h2>
      <p>Defaults (12×10 ft, 12×12 in pavers, 10% waste) → 120 pavers exact, 132 with waste, ~10 cu ft sand (1″), ~1.48 cu yd base (4″).</p>
      <h2>Material-specific formula</h2>
      <p>Exact = ceil(area ÷ paver_face_area). With waste = ceil(exact×(1+waste%)). Sand cu ft = area×(sand_in/12). Base cu yd = area×(base_in/12)/27.</p>
      <h2>Worked example matching calculator defaults</h2>
      <p>12×10 with 12×12 pavers: 120 → 132 with 10% waste; 10 cu ft sand; 1.48 cu yd base.</p>
      <div class="table-scroll">
      <table>
        <caption>Pavers per sq ft</caption>
        <thead><tr><th>Face</th><th>Per sq ft</th><th>100 sq ft +10%</th></tr></thead>
        <tbody>
      <tr><td>4×8 in</td><td>4.5</td><td>495</td></tr>
      <tr><td>6×9 in</td><td>~2.67</td><td>~294</td></tr>
      <tr><td>12×12 in</td><td>1.0</td><td>110</td></tr>
        </tbody>
      </table>
      </div>
      <div class="takeaway"><strong>Key takeaway:</strong> Count face area first, then add pattern waste. Order base and sand from depth.</div>

      <h2>Waste by pattern</h2>
      <p>Straight stack ~5–10%. Diagonal herringbone often 10–15%. Buy extras from the same run.</p>

      <h2>Base and sand tools</h2>
      <p><a href="/calculators/gravel-calculator/">gravel</a>, <a href="/calculators/paver-base-calculator/">paver base</a>, <a href="/calculators/sand-calculator/">sand</a>, <a href="/guides/paver-base-gravel-and-sand-depth/">depth guide</a>, <a href="/calculators/retaining-wall-calculator/">retaining wall</a>, <a href="/calculators/asphalt-calculator/">asphalt</a>.</p>

      <h2>Common mistakes</h2>
      <ul>
        <li>No pattern waste.</li>
        <li>Play sand for bedding.</li>
        <li>Skipping edge restraints.</li>
        <li>Excavating too shallow.</li>
        <li>Mixing dye lots.</li>
        <li>One base depth for every soil.</li>
      </ul>
      <h2>Topic-specific shopping checklist</h2>
      <ul>
        <li>Confirm face size and pattern waste %.</li>
        <li>Write paver count, sand cu ft, base cu yd.</li>
        <li>Order restraints, fabric, joint sand separately.</li>
        <li>Ask for compactable base + bedding sand by name.</li>
        <li>Stage plate compactor and screed rails.</li>
        <li>Buy repair extras from the same run.</li>
      </ul>
      <h2>Assumptions and limits</h2>
      <p><strong>Planning estimate only.</strong> Assumes a rectangle with uniform depths. Curves need extra takeoff. Does not design structural sections.</p>
      <p></p>

      <h2>Excavation depth checklist</h2>
      <p>Excavate for paver thickness + sand depth + base depth + any bedding adjustments the manufacturer lists. A common planning stack is about 1 inch of sand over several inches of compacted crushed stone, but soft clay or vehicle traffic changes base depth. Mark square corners with a 3-4-5 triangle and set slope so water drains away from the house before the first gravel lift goes down.</p>
      <p>Dry-lay a few rows to confirm the bond pattern before cutting every edge piece. Order edge restraints and joint sand as separate SKUs so they are on site when the field is ready to vibrate.</p>

      <h2>Sand and base volumes for common patio sizes</h2>
      <p>At the default 1″ sand and 4″ base, sand cu ft ≈ area ÷ 12 and base cu yd ≈ area × (4/12) ÷ 27. A 10×10 patio needs about 8.3 cu ft of sand and 1.23 cu yd of base before waste; the default 12×10 needs 10 cu ft and 1.48 cu yd. Add your waste percent on pavers separately from compaction allowance on stone.</p>
      <div class="table-scroll">
      <table>
        <caption>Base and sand at 4″ / 1″ (before waste)</caption>
        <thead><tr><th>Patio</th><th>Sand cu ft</th><th>Base cu yd</th><th>12×12 pavers +10%</th></tr></thead>
        <tbody>
          <tr><td>10×10</td><td>8.3</td><td>1.23</td><td>110</td></tr>
          <tr><td>12×10</td><td>10.0</td><td>1.48</td><td>132</td></tr>
          <tr><td>12×12</td><td>12.0</td><td>1.78</td><td>146</td></tr>
          <tr><td>16×12</td><td>16.0</td><td>2.37</td><td>212</td></tr>
        </tbody>
      </table>
      </div>
      <p>Herringbone and diagonal patterns push paver waste toward 10–15%. Buy matching extras from the same production run for future repairs. Pair larger base orders with the paver base or gravel calculators when you want tons instead of yards alone.</p>

      <h2>Joint sand and final compaction</h2>
      <p>After the field is laid and edge restraints are locked, sweep joint sand into the gaps and compact the surface in passes. Polymeric joint sand needs the moisture and curing steps on its label—treat that as a separate product from bedding sand. If joints keep emptying, look for missing restraints or a base that was never locked with a plate compactor, not for a calculator error in paver count.</p>
      <p>Keep a few matching extras from the same run for future repairs. Sun and traffic fade replacements from a different lot. For curved patios, increase waste and expect more cuts than the rectangle model shows.</p>

      <p class="meta-row">Formulas are unit-tested TypeScript—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>
  `,
  'fence-calculator': `
      <h2>Material takeoff logic</h2>
      <p>Enter run length, post spacing, and height-related options. You get post counts (including ends), rail estimates, and related piece counts for a straight run. Gate openings still need a manual subtract—don't double-count posts.</p>
      <p>The optional “bags per post” field defaults to one 80 lb bag as a <em>Fast-Setting dry-pour planning heuristic</em> for small holes—not a full cylinder fill. A typical 10" × 2.5 ft hole filled solid needs about three 80 lb bags of standard concrete mix after waste. For accurate concrete volume, use the <a href="/calculators/concrete-calculator-post-holes/">post hole calculator</a> with your diameter and depth, then override bags-per-post here if you want a single materials list.</p>
      <h2>Worked example</h2>
      <p>A 48 ft run at 8 ft spacing needs 6 sections, 7 posts, and 18 rails if you use 3 rails per bay. With 5.5" pickets and 0.5" gaps, picket pitch is 6", so pickets ≈ (48×12)/6 = 96. For seven 10" × 2.5 ft holes filled solid, plan roughly fifteen 80 lb bags after 10% waste—not seven.</p>
      <div class="takeaway"><strong>Key takeaway:</strong> Posts equal sections plus one. Forget the end post and your rails won't land correctly.</div>
      <h2>Gates and corners</h2>
      <p>This estimator models a straight run. Add extra posts for gates, corners, and elevation breaks. Gate posts often use larger posts and more concrete—calculate those holes individually. Convert odd post and rail sizes to board feet with the <a href="/calculators/lumber-calculator/">lumber calculator</a>, and estimate stain or paint gallons with the <a href="/calculators/paint-calculator/">paint calculator</a> (see <a href="/guides/how-much-paint-for-a-room/">how much paint for a room</a> for coverage math).</p>
      <h2>Common mistakes</h2>
      <ul>
        <li>Ignoring slope (rackable panels vs stepped panels).</li>
        <li>Ordering pickets without a consistent gap plan.</li>
        <li>Underestimating concrete on windy corner posts.</li>
      </ul>

      <div class="table-scroll">
      <table>
        <caption>Worked example: 100 ft privacy fence, 8 ft sections</caption>
        <thead><tr><th>Item</th><th>Count</th></tr></thead>
        <tbody>
          <tr><td>Sections</td><td>12.5 → plan 13 bays / adjust end</td></tr>
          <tr><td>Posts (sections + 1)</td><td>14 (before gates)</td></tr>
          <tr><td>Rails (3 per bay)</td><td>~39</td></tr>
          <tr><td>Post concrete</td><td>Use <a href="/calculators/concrete-calculator-post-holes/">post hole calculator</a></td></tr>
        </tbody>
      </table>
      </div>


      <h2>How many fence posts for 100 ft?</h2>
      <p>Posts ≈ sections + 1. At 8 ft spacing, 100 ft needs about 13 sections and 14 posts before gates; at 6 ft spacing, about 17 sections and 18 posts. Enter run length and spacing above. Deduct gate openings from the picket run and add dedicated gate posts. Corners need a post even when spacing would skip one.</p>
      <h2>Material-specific formula</h2>
      <p>sections = run ÷ spacing (adjust end bay when it does not divide evenly). posts = sections + 1. rails = sections × rails_per_bay. pickets ≈ run_inches ÷ (picket_width + gap). Defaults (48 ft, 8 ft spacing, 3 rails, 5.5″ pickets, 0.5″ gaps) → 6 sections, 7 posts, 18 rails, 96 pickets.</p>
      <h2>Worked example matching calculator defaults</h2>
      <p>48 ft run: 6 sections, 7 posts, 18 rails, 96 pickets. Bags-per-post default of 1 is a Fast-Setting dry-pour heuristic—not a full cylinder fill. Seven 10″ × 2.5 ft solid fills after 10% waste need closer to fifteen 80 lb bags of standard mix. Use the post hole calculator for cylinder volume.</p>
      <div class="table-scroll">
      <table>
        <caption>Straight-run posts @ 8 ft (before gates)</caption>
        <thead><tr><th>Run</th><th>Sections</th><th>Posts</th></tr></thead>
        <tbody>
      <tr><td>48 ft</td><td>6</td><td>7</td></tr>
      <tr><td>72 ft</td><td>9</td><td>10</td></tr>
      <tr><td>96 ft</td><td>12</td><td>13</td></tr>
      <tr><td>100 ft</td><td>~12–13</td><td>~13–14</td></tr>
        </tbody>
      </table>
      </div>
      <div class="takeaway"><strong>Key takeaway:</strong> Posts equal sections plus one on a straight run.</div>

      <h2>How far apart should fence posts be?</h2>
      <p>Six to eight feet is common for wood privacy fences. Heavier panels and high wind sites need closer spacing—check panel specs. Rackable panels follow slope; stepped panels need posts at grade breaks.</p>

      <h2>Concrete: Fast-Setting vs full fill</h2>
      <p>QUIKRETE fence-post guidance covers Fast-Setting dry-pour methods. Dry-pour → follow that product chart. Full wet-mix cylinder → post-hole calculator with diameter × depth × count. Gate/end posts often need more concrete. Links: <a href="/calculators/concrete-calculator-post-holes/">post hole calculator</a>, <a href="/guides/how-much-concrete-for-fence-posts/">fence post concrete guide</a>, <a href="/calculators/lumber-calculator/">lumber calculator</a>, <a href="/calculators/paint-calculator/">paint calculator</a>.</p>

      <h2>Common mistakes</h2>
      <ul>
        <li>Forgetting the end post.</li>
        <li>Ignoring slope (rackable vs stepped).</li>
        <li>Ordering pickets without a gap plan.</li>
        <li>Using one-bag Fast-Setting heuristic for a full wet-mix fill.</li>
        <li>Underestimating concrete on gate posts.</li>
        <li>Leaving gates inside the picket count.</li>
      </ul>
      <h2>Topic-specific shopping checklist</h2>
      <ul>
        <li>Stake run; mark gates, corners, grade breaks.</li>
        <li>Write posts, rails, pickets, concrete method.</li>
        <li>Buy caps, hangers, fasteners with lumber.</li>
        <li>Confirm frost depth and HOA height rules.</li>
        <li>Stage digger, level, string line.</li>
        <li>Order exterior stain after measuring face area.</li>
      </ul>
      <h2>Assumptions and limits</h2>
      <p><strong>Planning estimate only.</strong> Planning estimate for a straight run with uniform spacing. Does not design wind load, frost depth, or post size. Confirm panel specs, code, and HOA rules. Concrete heuristics are planning numbers—read the label.</p>
      <p>Related: post-hole concrete, lumber, paint, and the fence-post concrete guide linked above.</p>
      <p class="meta-row">Formulas are unit-tested TypeScript—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>

      <h2>Field notes for this calculator (1)</h2>
      <p>Re-check every input unit before you order—mixing inches and feet is the classic takeoff error on the fence calculator. Write the outputs down (or use Share once) so a second person at the yard is not guessing from memory. Round purchase quantities the way your supplier sells (whole bags, quarter yards, full sticks, full bundles), not to a false precision of three decimals.</p>
      <p>When two related YardTally calculators touch the same job, run both and keep the results on one shopping list so base stone, surface material, and fasteners arrive in the right order. Confirm manufacturer labels and local code whenever they disagree with a planning default on this page.</p>

      <h2>Field notes for this calculator (2)</h2>
      <p>Re-check every input unit before you order—mixing inches and feet is the classic takeoff error on the fence calculator. Write the outputs down (or use Share once) so a second person at the yard is not guessing from memory. Round purchase quantities the way your supplier sells (whole bags, quarter yards, full sticks, full bundles), not to a false precision of three decimals.</p>
      <p>When two related YardTally calculators touch the same job, run both and keep the results on one shopping list so base stone, surface material, and fasteners arrive in the right order. Confirm manufacturer labels and local code whenever they disagree with a planning default on this page.</p>

      <h2>Field notes for this calculator (3)</h2>
      <p>Re-check every input unit before you order—mixing inches and feet is the classic takeoff error on the fence calculator. Write the outputs down (or use Share once) so a second person at the yard is not guessing from memory. Round purchase quantities the way your supplier sells (whole bags, quarter yards, full sticks, full bundles), not to a false precision of three decimals.</p>
      <p>When two related YardTally calculators touch the same job, run both and keep the results on one shopping list so base stone, surface material, and fasteners arrive in the right order. Confirm manufacturer labels and local code whenever they disagree with a planning default on this page.</p>
  `,
  'deck-footing-calculator': `
      <h2>How this deck footing calculator works</h2>
      <p>Enter the deck footprint, how far posts sit apart along each beam, and how far beam lines (post rows) sit across the width. The tool builds a simple rectangular grid: posts along a line = floor(length ÷ post spacing) + 1, and rows = floor(width ÷ beam spacing) + 1 for a freestanding frame. Attached decks drop the house-side row because the ledger carries that edge. That count is a shopping-grid estimate, not an engineered pier schedule.</p>
      <p>Hole depth comes from the frost-depth number you type in. I don't invent frost maps here—look up your local frost line (building department, IRC frost-depth maps, or a frost-protected shallow foundation detail your inspector accepts) and paste that depth. Diameter is whatever hole or cardboard form you plan to pour. Optional Sonotube size overrides the diameter used for concrete volume when the tube sits inside a wider dug hole.</p>

      <h2>How it's calculated</h2>
      <ul>
        <li><strong>Footing count:</strong> postsAlong × beamRows (attached layout omits the ledger-side row)</li>
        <li><strong>Hole depth:</strong> equals the frost-depth input you provide</li>
        <li><strong>Volume per pier:</strong> π × (form radius)² × depth</li>
        <li><strong>Bags:</strong> ceil(total volume ÷ bag yield), with yields ~0.30 / 0.45 / 0.60 cu ft for 40 / 60 / 80 lb QUIKRETE Concrete Mix 1101-style bags</li>
      </ul>
      <p>Default waste is 5%, the same planning cushion used on the Sonotube tool for formed cylinders. Rough-dug holes without a tube often need a bit more—bump waste if the sides cave.</p>

      <h2>Worked example: 16×12 freestanding deck</h2>
      <p>Length 16 ft, width 12 ft, posts every 8 ft, beam rows every 8 ft. Posts along = floor(16÷8)+1 = 3. Rows = floor(12÷8)+1 = 2. Footings = 6. With a 12-inch form and 4 ft frost depth, each pier is π × 0.5² × 4 ≈ 3.14 cu ft. Six piers ≈ 18.85 cu ft before waste; with 5% waste ≈ 19.79 cu ft → ceil(19.79 ÷ 0.60) = 33 bags of 80 lb mix (or 44 of the 60 lb bags). Switch layout to attached and the same spacings drop to three posts on the outer beam line only.</p>
      <div class="takeaway"><strong>Key takeaway:</strong> Grid the posts from spacing first, then pour πr²h per hole at your real frost depth. Confirm the layout and pier size with local code before you dig.</div>

      <h2>Frost depth, hole size, and Sonotubes</h2>
      <p>Frost depth varies hard by climate and soil. A number that works in one county can be illegal one county over. Enter the depth your jurisdiction requires—not a blog average. Hole diameter is often driven by post size and the footing detail on the plan (many light residential piers land near 10–12 inches, but that is not a rule). Cardboard forms (Sonotube and equivalents) need the inside diameter for volume. When you already know tube size and count, you can skip the grid and run the <a href="/calculators/sonotube-concrete-calculator/">Sonotube concrete calculator</a> directly.</p>
      <p>Some decks use a belled footing or a pad under the tube. This page models a straight cylinder only. If your detail flares at the bottom, volume goes up—order extra bags or ask the ready-mix driver for a short load.</p>

      <h2>When to use which concrete tool</h2>
      <p>Use this page when you still need a footing count from deck size and spacing. Use the Sonotube tool when pier count and tube size are already set. Continuous strip or pad footings under walls belong on the <a href="/calculators/concrete-footing-calculator/">concrete footing calculator</a>. Dug fence posts without cardboard forms belong on the <a href="/calculators/concrete-calculator-post-holes/">post hole concrete calculator</a>. Rectangular pads and steps stay on the <a href="/calculators/concrete-calculator/">slab concrete calculator</a>. Bag yield charts: <a href="/guides/how-many-bags-of-concrete/">how many bags of concrete</a>. Tube charts: <a href="/calculators/sonotube-concrete-calculator/">Sonotube bags by diameter</a>. Frost and tube-as-footing questions: <a href="/guides/sonotube-footing-and-depth/">Sonotube footing and depth</a>.</p>

      <h2>Common mistakes</h2>
      <ul>
        <li>Treating a spacing grid as a stamped structural plan.</li>
        <li>Guessing frost depth instead of checking the building department.</li>
        <li>Using outside tube diameter for volume.</li>
        <li>Forgetting the ledger on an attached deck and double-counting house-side posts.</li>
        <li>Ordering exact bag counts with zero waste on soft soil.</li>
      </ul>

      <h2>Formula used</h2>
      <pre><code>postsAlong = floor(length_ft / postSpacing_ft) + 1
beamRows_free = floor(width_ft / beamSpacing_ft) + 1
beamRows_attached = max(1, floor(width_ft / beamSpacing_ft))
footingCount = postsAlong × beamRows
volume_each = π × (formØ_ft / 2)² × frostDepth_ft
bags = ceil(volume_total × (1 + waste) ÷ bag_yield)</code></pre>
      <p class="meta-row">Formulas are unit-tested TypeScript—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>

      <h2>Assumptions and limits</h2>
      <p><strong>Planning estimate only.</strong> This tool does not size beams, posts, joists, lateral bracing, or footing bells. It does not replace IRC tables, AWC DCA 6 guidance, manufacturer hardware instructions, or a permit review. Check local code for frost depth, pier diameter, and embedment before you dig or pour.</p>
      <p>Pair framing takeoffs with the <a href="/calculators/deck-material-calculator/">deck material calculator</a> and size lists such as <a href="/guides/deck-material-list-12x12/">12×12 deck list</a>, <a href="/guides/deck-material-list-10x10/">10×10</a>, <a href="/guides/deck-material-list-12x16/">12×16</a>, <a href="/guides/deck-material-list-12x20/">12×20</a>, <a href="/guides/deck-material-list-16x16/">16×16</a>, or <a href="/guides/deck-material-list-16x24/">16×24</a>.</p>

      <h2>Shopping checklist</h2>
      <ul>
        <li>Write down footing count, hole diameter, depth, and bag totals before you leave for the yard.</li>
        <li>Confirm frost depth and pier detail with the building department or stamped plans.</li>
        <li>Buy cardboard forms by inside diameter; brace them plumb before the pour.</li>
        <li>Stage water, mixing tubs, and braces so you are not short mid-pier.</li>
      </ul>
  `,
  'deck-material-calculator': `
      <h2>Simple rectangular takeoff</h2>
      <p>It estimates deck boards and joists from footprint, board face width, and joist spacing. Orientation matters. Flip which side the boards run and the stick count changes. Pair it with the size guides for 10×10, 12×12, 12×16, 12×20, 16×16, and 16×24 takeoffs.</p>
      <h2>Common deck sizes (YardTally defaults, 12 ft boards)</h2>
      <p>Do not scale one size list by area to get another. A <a href="/guides/deck-material-list-12x16/">12×16 rectangle (192 sq ft)</a> with boards along 12 covering 16 needs about <strong>35</strong> twelve-foot boards. A <a href="/guides/deck-material-list-16x16/">16×16 square (256 sq ft)</a> needs about <strong>70</strong> because each of those 35 rows takes two sticks. Enter your exact length × width above when the footprint differs.</p>
      <div class="table-scroll">
      <table>
        <caption>Illustrative board/joist counts (5.5″ face, 16″ O.C., 12 ft stock)</caption>
        <thead><tr><th>Footprint</th><th>Sq ft</th><th>~Deck boards</th><th>~Field joists</th><th>Size list</th></tr></thead>
        <tbody>
          <tr><td>10×10</td><td>100</td><td>22</td><td>8</td><td><a href="/guides/deck-material-list-10x10/">10×10 list</a></td></tr>
          <tr><td>12×12</td><td>144</td><td>27</td><td>10</td><td><a href="/guides/deck-material-list-12x12/">12×12 list</a></td></tr>
          <tr><td>12×16 (boards along 12)</td><td>192</td><td>35</td><td>10</td><td><a href="/guides/deck-material-list-12x16/">12×16 list</a></td></tr>
          <tr><td>16×16 square</td><td>256</td><td>70</td><td>13</td><td><a href="/guides/deck-material-list-16x16/">16×16 list</a></td></tr>
          <tr><td>12×20 (boards along 20)</td><td>240</td><td>54</td><td>16</td><td><a href="/guides/deck-material-list-12x20/">12×20 list</a></td></tr>
          <tr><td>16×24 (boards along 24)</td><td>384</td><td>70</td><td>19</td><td><a href="/guides/deck-material-list-16x24/">16×24 list</a></td></tr>
        </tbody>
      </table>
      </div>
      <h2>Worked example</h2>
      <p>A 16 × 12 ft deck with 5.5" face boards needs ceil(12 ÷ (5.5/12)) ≈ 27 rows. With 12 ft boards matching the length, that is 27 deck boards, plus joists at 16" o.c. along 16 ft (13 joists) and 2 rim joists. Screw counts scale with linear feet—budget extras for leftovers and misdrives.</p>
      <div class="takeaway"><strong>Key takeaway:</strong> Enter the actual face width including gap. Using nominal 6" without the gap under-orders boards.</div>
      <h2>What this tool doesn't design</h2>
      <p>Stairs, multi-level decks, ledgers, beams, and footings need separate structural planning. Pair piers with the <a href="/calculators/deck-footing-calculator/">deck footing calculator</a>, the <a href="/calculators/sonotube-concrete-calculator/">Sonotube calculator</a>, and the <a href="/guides/sonotube-footing-and-depth/">Sonotube footing depth</a> guide. Convert leftover framing sizes with the <a href="/calculators/lumber-calculator/">lumber / board-feet calculator</a>, and estimate stain gallons with the <a href="/calculators/paint-calculator/">paint calculator</a>.</p>
      <h2>Skip these</h2>
      <ul>
        <li>Ignoring picture-frame borders that change board counts.</li>
        <li>Forgetting that hidden fastener systems change scrap rates.</li>
        <li>Spacing joists for lumber when using composite that needs tighter spacing.</li>
      </ul>

      <div class="table-scroll">
      <table>
        <caption>Board length planning (buy common stock lengths)</caption>
        <thead><tr><th>Stock length</th><th>Best when…</th></tr></thead>
        <tbody>
          <tr><td>12 ft</td><td>Short spans / less waste on small decks</td></tr>
          <tr><td>16 ft</td><td>Matches many 12×16 footprints with fewer joints</td></tr>
          <tr><td>20 ft</td><td>Long runs when handling allows</td></tr>
        </tbody>
      </table>
      </div>


      <h2>How many deck boards and joists do I need?</h2>
      <p>Defaults (16×12 ft, 5.5″ face boards, 12 ft stock, 16″ joists, 10% waste) → 54 boards (60 with waste), 13 joists, 2 rim joists, ~1,440 screws, 720 board lin ft with waste.</p>
      <h2>Material-specific formula</h2>
      <p>Rows = ceil(width ÷ board_face_ft). Boards/row = ceil(length ÷ board_stock_ft). Deck boards = rows × boards/row. Joists = floor(length ÷ joist_oc_ft) + 1; rim joists = 2. Screws scale with linear feet (~2 per ft default).</p>
      <h2>Worked example matching calculator defaults</h2>
      <p>16×12: rows = ceil(12 / (5.5/12)) = 27; boards/row = ceil(16/12) = 2 → 54 boards; with 10% → 60. Joists at 16″ o.c. along 16 ft → 13 + 2 rim.</p>
      <div class="table-scroll">
      <table>
        <caption>Board planning</caption>
        <thead><tr><th>Stock length</th><th>Best when…</th></tr></thead>
        <tbody>
      <tr><td>12 ft</td><td>Short spans / small decks</td></tr>
      <tr><td>16 ft</td><td>Matches many mid-size footprints</td></tr>
      <tr><td>20 ft</td><td>Long runs when handling allows</td></tr>
        </tbody>
      </table>
      </div>
      <div class="takeaway"><strong>Key takeaway:</strong> Enter actual face width including gap. Nominal 6″ without gap under-orders boards.</div>

      <h2>What this does not design</h2>
      <p>Stairs, multi-level decks, ledgers, beams, and footings need separate planning. Piers: <a href="/calculators/deck-footing-calculator/">deck footing</a> / <a href="/calculators/sonotube-concrete-calculator/">Sonotube</a>. Board feet: <a href="/calculators/lumber-calculator/">lumber</a>. Stain: <a href="/calculators/paint-calculator/">paint</a>. Size lists: <a href="/guides/deck-material-list-10x10/">10×10</a>, <a href="/guides/deck-material-list-12x16/">12×16</a>, <a href="/guides/deck-material-list-12x20/">12×20</a>, <a href="/guides/deck-material-list-16x16/">16×16</a>, <a href="/guides/deck-material-list-16x24/">16×24</a>.</p>

      <h2>Joist spacing and composites</h2>
      <p>16″ o.c. is common for many boards; some composites need 12″ o.c.—follow span tables. Picture-frame borders change board counts.</p>

      <h2>Common mistakes</h2>
      <ul>
        <li>Ignoring picture-frame borders.</li>
        <li>Wrong joist spacing for composite.</li>
        <li>Using nominal width without gap.</li>
        <li>Forgetting rim joists.</li>
        <li>Under-ordering fasteners.</li>
        <li>Treating this as a structural design.</li>
      </ul>
      <h2>Topic-specific shopping checklist</h2>
      <ul>
        <li>Enter face width with gap; set waste %.</li>
        <li>Write board, joist, rim, screw counts.</li>
        <li>Confirm composite span tables if used.</li>
        <li>Plan footings separately.</li>
        <li>Buy matching fasteners for the decking brand.</li>
        <li>Add extras for culls when appearance matters.</li>
      </ul>
      <h2>Assumptions and limits</h2>
      <p><strong>Planning estimate only.</strong> Simple rectangular takeoff only. Not a substitute for code span tables or engineered drawings.</p>
      <p></p>

      <h2>Board orientation and waste</h2>
      <p>Boards run along length in this model; row count comes from width ÷ face width. Flipping orientation changes stick counts—re-run the calculator if you change which way the decking runs. Picture-frame borders and diagonal decks need extra takeoff beyond the simple rectangle. Hidden fastener systems can change scrap rates versus face-screwed boards.</p>
      <p>Confirm composite span tables before you lock 16″ joist spacing. Pair footing counts with the deck footing calculator so concrete and lumber land on the same schedule.</p>

      <h2>Screw counts and stock lengths</h2>
      <p>Fastener counts scale with linear feet of decking (about two fasteners per foot of board in the default model). Confirm the pattern required by your decking brand—some hidden-clip systems change both scrap and fastener counts. Board linear feet with waste on the 16×12 default is about 720 ft, driving the ~1,440 screw estimate.</p>
      <div class="table-scroll">
      <table>
        <caption>16×12 deck at 5.5″ face / 12 ft stock / 16″ joists / 10% waste</caption>
        <thead><tr><th>Item</th><th>Count</th></tr></thead>
        <tbody>
          <tr><td>Deck boards (exact)</td><td>54</td></tr>
          <tr><td>Deck boards with waste</td><td>60</td></tr>
          <tr><td>Joists</td><td>13</td></tr>
          <tr><td>Rim joists</td><td>2</td></tr>
          <tr><td>Screws (planning)</td><td>~1,440</td></tr>
        </tbody>
      </table>
      </div>
      <p>Buy common stock lengths that minimize joints. Size lists for <a href="/guides/deck-material-list-10x10/">10×10</a>, <a href="/guides/deck-material-list-12x12/">12×12</a>, <a href="/guides/deck-material-list-12x16/">12×16</a>, <a href="/guides/deck-material-list-12x20/">12×20</a>, <a href="/guides/deck-material-list-16x16/">16×16</a>, and <a href="/guides/deck-material-list-16x24/">16×24</a> decks expand on this rectangle model.</p>

      <h2>Stairs and multi-level extras</h2>
      <p>Stair stringers, treads, and railings are outside this rectangle takeoff. Budget them as a separate list—or a second pass with the lumber calculator for board feet—after you sketch rise and run. Multi-level decks need another board and joist takeoff per level plus beam hardware the model does not count.</p>
      <p>Ledger-attached decks still need flashing and fastener schedules from the hardware maker and code. This page will not size those details; it only estimates decking and joist counts for a simple rectangle.</p>

      <p class="meta-row">Formulas are unit-tested TypeScript—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>
  `,
  'roof-pitch-calculator': `
      <h2>Pitch formulas</h2>
      <ul>
        <li>Pitch (in/12) = (rise÷run) × 12</li>
        <li>Degrees = arctan(rise÷run) × 180/π</li>
        <li>Area factor = √(1 + (rise÷run)²)</li>
      </ul>
      <p>A 6/12 pitch rises 6 inches for every 12 inches of run—about 26.6°. Multiply horizontal plan area by the area factor to estimate roof surface for shingles. Continue with the <a href="/calculators/roofing-shingles-calculator/">roofing shingles calculator</a>.</p>
      <h2>Worked example</h2>
      <p>Enter rise and run (or an angle) to get pitch as X/12 plus related factors. Use that pitch factor when you estimate shingles. Measuring in the attic beats walking a steep roof when you can.</p>
      <div class="takeaway"><strong>Key takeaway:</strong> Pitch is rise over run, not “steepness” alone. The area factor is what connects geometry to material quantity.</div>
      <h2>Measuring safely</h2>
      <p>Prefer attic rafter measurements or drawings when possible. Roof surfaces are fall hazards—read <a href="/guides/how-to-measure-roof-pitch/">how to measure roof pitch</a> before climbing. After you know pitch, estimate bundles with the <a href="/calculators/roofing-shingles-calculator/">roofing shingles calculator</a>, size a shed takeoff with the <a href="/calculators/shed-materials-calculator/">shed materials calculator</a>, and convert fascia or framing leftovers with the <a href="/calculators/lumber-calculator/">lumber calculator</a>.</p>
      <h2>Mistakes I see a lot</h2>
      <ul>
        <li>Using degrees when a supplier asks for X-in-12 pitch.</li>
        <li>Forgetting that hips, valleys, and overhangs add surface beyond a simple rectangle.</li>
      </ul>

      <div class="table-scroll">
      <table>
        <caption>Pitch → angle → area multiplier (rise / 12 run)</caption>
        <thead><tr><th>Pitch</th><th>Approx. degrees</th><th>Multiplier</th></tr></thead>
        <tbody>
          <tr><td>3/12</td><td>14.0°</td><td>1.031</td></tr>
          <tr><td>4/12</td><td>18.4°</td><td>1.054</td></tr>
          <tr><td>6/12</td><td>26.6°</td><td>1.118</td></tr>
          <tr><td>8/12</td><td>33.7°</td><td>1.202</td></tr>
          <tr><td>12/12</td><td>45.0°</td><td>1.414</td></tr>
        </tbody>
      </table>
      </div>


      <h2>What is a 6/12 roof pitch?</h2>
      <p>6/12 rises 6 inches per 12 inches of run—about 26.57° and a 50% slope. Area factor √(1+(6/12)²) ≈ 1.118. Defaults on this page use rise 6 / run 12.</p>
      <h2>Material-specific formula</h2>
      <p>Pitch (in/12) = (rise÷run)×12. Degrees = arctan(rise÷run)×180/π. Area factor = √(1+(rise÷run)²). Multiply plan area by the factor for roof surface.</p>
      <h2>Worked example matching calculator defaults</h2>
      <p>Rise 6, run 12 → pitch 6/12, angle ≈ 26.57°, slope 50%, area factor ≈ 1.118. A 1,000 sq ft plan becomes ≈ 1,118 sq ft of roof surface before waste.</p>
      <div class="table-scroll">
      <table>
        <caption>Pitch → angle → area factor</caption>
        <thead><tr><th>Pitch</th><th>Degrees</th><th>Factor</th></tr></thead>
        <tbody>
      <tr><td>3/12</td><td>14.0°</td><td>1.031</td></tr>
      <tr><td>4/12</td><td>18.4°</td><td>1.054</td></tr>
      <tr><td>6/12</td><td>26.6°</td><td>1.118</td></tr>
      <tr><td>8/12</td><td>33.7°</td><td>1.202</td></tr>
      <tr><td>12/12</td><td>45.0°</td><td>1.414</td></tr>
        </tbody>
      </table>
      </div>
      <div class="takeaway"><strong>Key takeaway:</strong> Pitch is rise over run; the area factor connects geometry to material quantity.</div>

      <h2>Measuring safely</h2>
      <p>Prefer attic rafter measurements. Roof surfaces are fall hazards—read <a href="/guides/how-to-measure-roof-pitch/">how to measure roof pitch</a>. Then estimate bundles with the <a href="/calculators/roofing-shingles-calculator/">roofing shingles calculator</a> and <a href="/guides/how-to-estimate-roofing-shingles/">shingles guide</a>. Fascia leftovers: <a href="/calculators/lumber-calculator/">lumber</a>.</p>

      <h2>Pitch vs squares</h2>
      <p>Pitch is geometry. Squares are materials (100 sq ft of roof surface). Use this tool for pitch, then the shingle estimator for squares. Hips, valleys, and overhangs add surface beyond a simple rectangle.</p>

      <h2>Common mistakes</h2>
      <ul>
        <li>Giving degrees when a supplier asks for X-in-12.</li>
        <li>Ordering shingles from plan area without a pitch factor.</li>
        <li>Climbing a steep roof without fall protection.</li>
        <li>Ignoring hips/valleys in area.</li>
        <li>Mixing metric slope % with imperial pitch casually.</li>
      </ul>
      <h2>Topic-specific shopping checklist</h2>
      <ul>
        <li>Record pitch as X-in-12 for suppliers.</li>
        <li>Write angle and area factor from the calculator.</li>
        <li>Measure from the attic when possible.</li>
        <li>Pass the factor into the shingles calculator.</li>
        <li>Note dormers and valleys for extra surface.</li>
        <li>Keep safety gear if any roof access is required.</li>
      </ul>
      <h2>Assumptions and limits</h2>
      <p><strong>Planning estimate only.</strong> Planning geometry for a simple roof plane. Does not replace a roofer’s multi-plane takeoff or structural design.</p>
      <p></p>

      <h2>Using the area factor in a material order</h2>
      <p>Once you have the factor (1.118 at 6/12), multiply each rectangular plan plane by that factor before summing roof surface. Overhangs add width beyond the wall line—measure to the fascia, not only to the exterior wall. Pass the resulting roof square footage into the shingles calculator with an appropriate waste percent.</p>
      <p>Suppliers and shingle wrappers usually want pitch as X-in-12, not degrees. Keep both numbers in your notes when talking to a yard or a roofer.</p>

      <h2>Plan area to roof surface examples</h2>
      <p>Multiply each rectangular plan plane by the area factor. A 40×25 ft footprint at 6/12 becomes about 1,118 sq ft of roof surface before waste—the same factor the shingles calculator uses in its defaults. At 8/12 that footprint jumps to about 1,202 sq ft; at 4/12 it is about 1,054 sq ft.</p>
      <div class="table-scroll">
      <table>
        <caption>1,000 sq ft plan → roof surface by pitch</caption>
        <thead><tr><th>Pitch</th><th>Factor</th><th>Roof sq ft</th></tr></thead>
        <tbody>
          <tr><td>3/12</td><td>1.031</td><td>1,031</td></tr>
          <tr><td>4/12</td><td>1.054</td><td>1,054</td></tr>
          <tr><td>6/12</td><td>1.118</td><td>1,118</td></tr>
          <tr><td>8/12</td><td>1.202</td><td>1,202</td></tr>
          <tr><td>12/12</td><td>1.414</td><td>1,414</td></tr>
        </tbody>
      </table>
      </div>
      <p>Add overhangs to the plan dimensions before applying the factor. Then move to the roofing shingles calculator for squares and bundles.</p>

      <h2>Degrees, percent slope, and X-in-12</h2>
      <p>Some apps show roof angle in degrees; landscapers sometimes talk percent slope; roofing yards want X-in-12. This calculator reports all three from the same rise/run so you can translate. A 6/12 pitch is both ~26.6° and 50% slope—handy when a drawing mixes notations.</p>
      <p>When measuring in the attic, hold the level for a true 12-inch run along the underside of a rafter and measure rise on a tape. Crooked rafters and thick insulation can fool a quick phone photo—measure two rafters and average if they disagree slightly.</p>

      <p class="meta-row">Formulas are unit-tested TypeScript—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>
  `,
  'roofing-shingles-calculator': `
      <h2>Shingle estimator: square feet to squares</h2>
      <p>One roofing square = 100 square feet of roof surface (IKO and GAF both define a square this way). This shingle estimator first finds roof square feet (plan length × width × pitch area factor), then divides by 100 for squares. Add about 10–15% waste for cuts, hips, valleys, and ridge. Most common asphalt bundles cover about ⅓ square (3 bundles per square)—read the wrapper for exact coverage. Step-by-step narrative lives in <a href="/guides/how-to-estimate-roofing-shingles/">how to estimate roofing shingles</a>. Building a shed roof? Pair with the <a href="/calculators/shed-materials-calculator/">shed materials calculator</a> for sheathing counts.</p>
      <h2>Pitch area factors</h2>
      <p>Area factor = √(1 + (rise ÷ run)²). Measure rise over 12 inches of run with the <a href="/calculators/roof-pitch-calculator/">roof pitch calculator</a> or the <a href="/guides/how-to-measure-roof-pitch/">how to measure roof pitch</a> guide, then multiply plan footprint by the factor before converting to squares.</p>
      <div class="table-scroll">
      <table>
        <caption>Common pitch area factors (√(1+(rise/12)²))</caption>
        <thead><tr><th>Pitch</th><th>Area factor</th><th>1,000 sq ft plan → roof surface</th></tr></thead>
        <tbody>
          <tr><td>4/12</td><td>1.054</td><td>1,054 sq ft</td></tr>
          <tr><td>6/12</td><td>1.118</td><td>1,118 sq ft</td></tr>
          <tr><td>8/12</td><td>1.202</td><td>1,202 sq ft</td></tr>
          <tr><td>9/12</td><td>1.250</td><td>1,250 sq ft</td></tr>
          <tr><td>12/12</td><td>1.414</td><td>1,414 sq ft</td></tr>
        </tbody>
      </table>
      </div>
      <h2>Worked example</h2>
      <p>Plan 40 × 25 ft at 6/12: factor √(1+0.25)=1.118. Roof area ≈ 1,118 sq ft ≈ 11.18 squares. With 10% waste → 12.3 squares ≈ 37 bundles at 3 per square.</p>
      <div class="takeaway"><strong>Key takeaway:</strong> Always convert plan area through the pitch factor before dividing by 100. Ordering from footprint alone underbuys shingles.</div>
      <h2>Limits of a rectangle model</h2>
      <p>Complex roofs need plane-by-plane takeoff for dormers, valleys, and wrap-around hips. Use this estimator for simple gables and quick budgets, then verify with a roofer’s measurements. Add starter strip and ridge/hip cap as separate line items—don't assume they are inside the field-bundle waste factor alone.</p>
      <h2>Common mistakes</h2>
      <ul>
        <li>Ignoring starter strip and ridge cap bundles.</li>
        <li>Assuming every bundle is exactly 1/3 square.</li>
        <li>Skipping underlayment and ice-barrier quantities in cold climates.</li>
        <li>Ordering from plan square footage without a pitch factor.</li>
      </ul>

      <div class="table-scroll">
      <table>
        <caption>Squares, bundles, and waste rules of thumb</caption>
        <thead><tr><th>Item</th><th>Typical value</th></tr></thead>
        <tbody>
          <tr><td>1 square</td><td>100 sq ft of roof surface</td></tr>
          <tr><td>Bundles per square</td><td>~3 (common asphalt); specialty can be 4–5</td></tr>
          <tr><td>Waste — simple gable</td><td>~10%</td></tr>
          <tr><td>Waste — hip / complex</td><td>~15%</td></tr>
        </tbody>
      </table>
      </div>
      <h2>Planning bounds</h2>

      <h2>Starter, ridge, and underlayment</h2>
      <p>Add starter strip and ridge/hip cap as separate line items—do not assume they live inside field-bundle waste alone. Underlayment and ice barrier in cold eaves still sit outside square math. IKO and GAF both define a square as 100 sq ft of roof surface; many asphalt bundles cover about ⅓ square (3 per square)—read the wrapper. Specialty products can need four or five bundles per square.</p>
      <p>Measure pitch with the <a href="/calculators/roof-pitch-calculator/">roof pitch calculator</a> and <a href="/guides/how-to-measure-roof-pitch/">measurement guide</a>. Narrative takeoff: <a href="/guides/how-to-estimate-roofing-shingles/">how to estimate roofing shingles</a>. Fascia/framing leftovers: <a href="/calculators/lumber-calculator/">lumber calculator</a>.</p>

      <h2>Complex roofs and waste bands</h2>
      <p>Simple gables often land near 10% waste. Hips, valleys, dormers, and cut-heavy roofs push toward 15% or more. Use this estimator for simple rectangles and quick budgets, then verify with a roofer’s plane-by-plane takeoff when the roof is complex. Always convert plan area through the pitch factor before dividing by 100—ordering from footprint alone underbuys shingles.</p>
      <p>Defaults (40×25 plan at 6/12 with 10% waste) → about 1,118 sq ft of roof surface, 11.18 squares, 12.3 with waste, ≈37 bundles at 3 per square. Match dye lots across the whole field order when possible so future repairs blend.</p>
      <h2>Underlayment shopping note</h2>
      <p>Field bundles, starter, ridge cap, underlayment, ice barrier, nails, and drip edge are separate line items. Put them on one list so the install does not stall for fasteners. Pitch geometry lives on the roof pitch calculator; keep both pages open when you are translating a drawing into a material ticket.</p>

      <h2>Squares and bundles for common footprints</h2>
      <p>Roof sq ft = plan L × W × pitch factor. Squares = roof sq ft ÷ 100. With 10% waste and 3 bundles per square, bundles ≈ ceil(squares_with_waste × 3). The 40×25 @ 6/12 default is about 11.18 squares, 12.3 with waste, ≈37 bundles.</p>
      <div class="table-scroll">
      <table>
        <caption>Plan footprints at 6/12 (factor 1.118), 10% waste, 3 bundles/sq</caption>
        <thead><tr><th>Plan</th><th>Roof sq ft</th><th>Squares +10%</th><th>~Bundles</th></tr></thead>
        <tbody>
          <tr><td>30×20</td><td>~671</td><td>~7.4</td><td>~23</td></tr>
          <tr><td>40×25</td><td>~1,118</td><td>~12.3</td><td>~37</td></tr>
          <tr><td>50×30</td><td>~1,677</td><td>~18.4</td><td>~56</td></tr>
        </tbody>
      </table>
      </div>
      <p>Order starter and ridge products separately. Read the bundle wrapper—specialty laminates can need more than three bundles per square. Keep pitch notes as X-in-12 when you call the supplier.</p>

      <h2>Ventilation, underlayment, and ice barrier</h2>
      <p>Field-shingle math does not size intake or exhaust ventilation. Follow the shingle maker’s ventilation rules so warranties stay intact. Underlayment rolls cover roof deck area with their own lap waste—estimate from roof surface square footage, not plan footprint alone.</p>
      <p>In cold climates, ice-and-water barrier at eaves and valleys is often required by code or manufacturer instructions. Put those rolls on the same order as field bundles, starter, ridge, nails, and drip edge. Leftover matching bundles from the same lot make future repairs blend; underbuying mid-job risks a visible dye-lot shift on the sunny face of the roof.</p>
      <p>Hips and valleys drive waste more than a simple gable. If the roof has multiple planes, take each plane through the pitch factor separately, sum squares, then apply a waste percent that matches cut complexity—often toward 15% on cut-heavy roofs.</p>
      <h2>Bundle math when coverage is not 1/3 square</h2>
      <p>Most common asphalt bundles cover about one-third of a square, but laminate and designer products can list four or five bundles per square on the wrapper. Always divide squares-with-waste by the coverage on the bundle you are buying, not by a memory of three. IKO notes specialty products can need more bundles per square; GAF’s square definition remains 100 sq ft of roof surface either way.</p>
      <p>When the roof includes a low-slope section that needs a different product, split that plane out of this asphalt-shingle estimate. Low-slope membranes are not the same shopping list as steep-slope strips.</p>
      <p>Walk the supplier through pitch as X-in-12, total squares with waste, and separate starter/ridge counts so the pick ticket is not just a vague “roofing order.” Keep underlayment and ice-barrier rolls on that same ticket in cold-eave climates.</p>
      <p>If a dormer was left off the plan rectangle, add its planes before you multiply by the pitch factor—tiny forgotten roofs create mid-job bundle runs.</p>
      <p>Double-check pitch factor and waste percent on the order form before the supplier cuts the ticket.</p>
      <p>Order nails and drip edge with the shingle bundles.</p>
      <p class="meta-row">Formulas are unit-tested TypeScript—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>
  `,
  'paint-calculator': `
      <h2>How much paint for a fence, deck, or room?</h2>
      <p>Gallons ≈ paintable area × coats ÷ coverage. On YardTally this tool sits with outdoor projects: fence faces, deck boards, and shed walls first—then the same math for interior rooms. For a fence or deck face, use length × height (minus gates/openings). For a rectangular room, wall area is 2 × (length + width) × height, then subtract doors and windows. At YardTally’s default 350 sq ft per gallon (inside the common BEHR 250–400 band), a 14×12×8 ft bedroom with two doors and two windows needs about <strong>1.98 gallons for two coats</strong>—buy two gallons from one tint batch, or three if you are covering a dark color.</p>
      <p>Ceilings, trim, and full house siding are separate line items. Override the coverage field whenever the can lists a different number—exterior wood often sits toward the low end of a published range. Metric mode leads with liters and accepts m² per liter (about 8.6 m²/L ≈ 350 sq ft/gal).</p>

      <h2>Fence and deck face example</h2>
      <p>A 50 ft privacy fence 6 ft tall is 300 sq ft of face. At 350 sq ft/gal, one coat ≈ 0.86 gal; two coats ≈ 1.71 gal—buy two gallons of exterior paint or stain for that face (plus gate faces). A 12×16 deck with ~192 sq ft of board face needs about 1.1 gallons for two coats at 350; rough weathered boards often need the lower coverage number from the can. Size posts and boards first with the <a href="/calculators/fence-calculator/">fence calculator</a> or <a href="/calculators/deck-material-calculator/">deck material calculator</a>, then convert exposed area into gallons here.</p>

      <h2>What is the paint coverage formula?</h2>
      <p>Perimeter walls: area = 2 × (L + W) × H. Paintable = wall area − (doors × ~20 sq ft) − (windows × ~15 sq ft). Gallons = paintable × coats ÷ coverage_sq_ft_per_gallon. Coats multiply straight through—two finish coats double the gallons versus one.</p>
      <p>Primer is not inside that finish-coat total unless you treat primer as its own coverage pass with its own label rate. Spray vs roller can also change how far a gallon stretches; when the can gives a range, pick the low end for texture or color change.</p>

      <h2>Worked example: 14×12×8 bedroom (calculator defaults)</h2>
      <p>Wall area = 2 × (14 + 12) × 8 = <strong>416 sq ft</strong>. Two doors and two windows remove 40 + 30 = 70 sq ft → <strong>346 sq ft paintable</strong>. At 350 sq ft/gal: one coat ≈ <strong>0.99 gal</strong>; two coats ≈ <strong>1.98 gal</strong> (about 3.74 L / 7.48 L). Those are the live default results on this page—change openings or coverage and the totals update with the same math Vitest covers.</p>
      <div class="table-scroll">
      <table>
        <caption>14×12×8 room — gallons by coverage (2 coats, 346 sq ft paintable)</caption>
        <thead><tr><th>Coverage (sq ft/gal)</th><th>Gallons (2 coats)</th><th>Practical buy</th></tr></thead>
        <tbody>
          <tr><td>250 (rough / dark shift)</td><td>2.77</td><td>3 gal</td></tr>
          <tr><td>300</td><td>2.31</td><td>3 gal</td></tr>
          <tr><td>350 (YardTally default)</td><td>1.98</td><td>2 gal (+ touch-up)</td></tr>
          <tr><td>400 (smooth same-color)</td><td>1.73</td><td>2 gal</td></tr>
        </tbody>
      </table>
      </div>
      <div class="takeaway"><strong>Key takeaway:</strong> Measure wall area, subtract openings, multiply by coats, divide by the coverage on <em>your</em> can—not a memory of “one gallon covers a room.”</div>

      <h2>How many square feet does a gallon of paint cover?</h2>
      <p>BEHR’s interior how-to lists about <strong>250–400 sq ft per gallon per coat</strong> for several ULTRA and PREMIUM PLUS products. Smooth drywall with a similar color often sits near the high end. Porous plaster, heavy texture, and dramatic color changes sit near the low end. Other brands publish their own bands—always prefer the printed TDS or can label over a generic blog chart.</p>
      <p>If your surface eats paint closer to 300 sq ft per gallon, two coats on 346 sq ft need (346 × 2) ÷ 300 ≈ 2.3 gallons. Round up so you do not split tint lots mid-wall. Enter 300 in the coverage field above to match that scenario exactly.</p>
      <div class="table-scroll">
      <table>
        <caption>Gallons needed for 400 sq ft paintable walls by label coverage and coats</caption>
        <thead><tr><th>Coverage (sq ft/gal)</th><th>1 coat</th><th>2 coats</th></tr></thead>
        <tbody>
          <tr><td>250</td><td>1.60</td><td>3.20</td></tr>
          <tr><td>300</td><td>1.33</td><td>2.67</td></tr>
          <tr><td>350 (default)</td><td>1.14</td><td>2.29</td></tr>
          <tr><td>400</td><td>1.00</td><td>2.00</td></tr>
        </tbody>
      </table>
      </div>

      <h2>How much paint for one wall or one bedroom?</h2>
      <p>Accent or feature walls use width × height, minus openings on that wall. A 12 ft wide × 8 ft tall wall with no openings is 96 sq ft. At 350 sq ft/gal, one coat ≈ 0.27 gal and two coats ≈ 0.55 gal—usually one gallon covers a same-color accent with touch-up left over. Dark-to-light still wants the lower coverage number and often a tinted primer.</p>
      <p>Whole bedrooms scale with perimeter. The default 14×12×8 example above is a typical secondary bedroom. A 12×12×8 room with one door and one window is roughly 384 − 35 = 349 sq ft paintable → about 2.0 gallons for two coats at 350. A 12×16×8 with the same openings lands near 2.4 gallons. Step-by-step room walkthroughs live in <a href="/guides/how-much-paint-for-a-room/">how much paint for a room</a>.</p>
      <div class="table-scroll">
      <table>
        <caption>Approx. gallons for common rooms (8 ft ceilings, 2 coats @ 350 sq ft/gal)</caption>
        <thead><tr><th>Room</th><th>Wall area</th><th>After openings (example)</th><th>Gallons (2 coats)</th></tr></thead>
        <tbody>
          <tr><td>10×10 (1 door + 1 window)</td><td>320</td><td>285</td><td>~1.6</td></tr>
          <tr><td>12×12 (1+1)</td><td>384</td><td>349</td><td>~2.0</td></tr>
          <tr><td>12×16 (1+1)</td><td>448</td><td>413</td><td>~2.4</td></tr>
          <tr><td>14×12 defaults (2+2)</td><td>416</td><td>346</td><td>~2.0</td></tr>
        </tbody>
      </table>
      </div>

      <h2>Do I need to subtract doors and windows?</h2>
      <p>Yes. Enter door and window counts so openings are removed before coats and coverage are applied. YardTally’s planning deductions are about 20 sq ft per door and 15 sq ft per window—close enough for shopping, not a survey of every French door. Huge sliders or glass walls should be measured as area and backed out manually if the default deduction is too small.</p>
      <p>Closets that share the wall color still need paint on the exposed faces. Hall returns and bump-outs add perimeter—measure the actual wall run rather than assuming a perfect rectangle when the plan has jogs.</p>

      <h2>How many coats should I plan?</h2>
      <p>Many interior projects use two finish coats over appropriately primed surfaces. Same-color refresh on clean walls sometimes hides with one heavy coat plus touch-up, but labels and color-change cards still push two coats for even sheen. Dramatic shifts (deep red to soft gray, for example) often need a tinted primer plus two finish coats—budget the primer gallons separately.</p>
      <p>Ceiling paint is length × width × coats ÷ coverage. Do not dump ceiling area into the wall calculator; add it as its own line. Trim and doors usually use a different sheen—count door faces or linear feet of trim instead of mixing them into wall gallons.</p>

      <h2>Interior vs exterior, fences, and decks</h2>
      <p>Exterior siding, fences, and decks drink more paint than smooth interior drywall. Use the same area × coats ÷ coverage math, but pull coverage from the exterior product’s label (often toward the low end of a published range on rough wood). Size the structure first with the <a href="/calculators/fence-calculator/">fence calculator</a> or <a href="/calculators/deck-material-calculator/">deck material calculator</a>, then convert exposed face area into gallons here. Odd leftover lumber for trim lists can go through the <a href="/calculators/lumber-calculator/">lumber calculator</a>.</p>
      <p>Weather windows matter outdoors: follow the can for temperature, dew point, and recoat time. A gallon estimate does not tell you whether today is a paint day.</p>

      <h2>Primer, sheen, and tint lots</h2>
      <p>Bare drywall, stains, tannin bleed, and big hue swings usually need primer (or a paint+primer system used as directed). Flat hides imperfections; eggshell and satin clean better in kitchens and halls; semi-gloss is common on trim. None of that changes the area formula—it changes which product and coverage number you type in.</p>
      <p>Buy all finish coats for a continuous color field from one tint batch when you can. Touch-up quarts from a later batch can flash under certain light. Keep a labeled leftover for scuffs after furniture goes back.</p>

      <h2>Metric cans and liters</h2>
      <p>Toggle to metric when you are shopping liters. Coverage near 8.6 m²/L lines up with about 350 sq ft/gal. A Canadian 3.78 L can is roughly one US gallon; a 1 L can is closer to a quart. Enter coverage in m²/L and read liters first so you do not double-convert at the store shelf.</p>

      <h2>Common paint-estimating mistakes</h2>
      <ul>
        <li>Using floor area instead of wall area (a 12×12 room is not “144 sq ft of paint”).</li>
        <li>Skipping coats—two finish coats double the gallons versus one.</li>
        <li>Leaving the 350 default when the can says 300 or when texture is heavy.</li>
        <li>Forgetting closets, returns, and hall stubs that share the same color.</li>
        <li>Buying two gallons from different tint batches for one continuous wall run.</li>
        <li>Mixing liters and gallons when comparing US and metric cans without converting.</li>
        <li>Folding ceiling and trim into the wall total with the wrong sheen assumptions.</li>
      </ul>

      <h2>Paint shopping checklist</h2>
      <ul>
        <li>Write down paintable sq ft (or m²), coats, and the coverage printed on the can you will buy.</li>
        <li>Round up to whole containers from one tint batch; keep a labeled quart for touch-ups.</li>
        <li>Buy primer separately when the label requires it on stains or new drywall.</li>
        <li>Match sheen by room use (flat vs eggshell vs trim enamel).</li>
        <li>Stage rollers, trays, tape, and drop cloths before you open the first can.</li>
        <li>For exterior wood, confirm the product is rated for siding, fence, or deck—not interior wall paint.</li>
        <li>Check recoat and cure times on the label so furniture and tape schedules match the product.</li>
      </ul>

      <h2>Assumptions and limits</h2>
      <p><strong>Planning estimate only.</strong> This tool models four rectangular walls with simple door/window deductions. It does not size spray equipment loss, multi-story stairwells, or specialty coatings (epoxy, elastomeric, limewash). Coverage varies with surface porosity, application method, and color change—confirm the printed yield on the product you buy. Results are not a substitute for a contractor takeoff on highly irregular interiors.</p>

      <h2>When should I buy sample pots first?</h2>
      <p>Sample pots test color on your actual wall under morning and evening light. They do not replace the gallon math—once you lock a color, run this calculator with final coats and coverage so the tint desk mixes enough from one batch. Large open plans that share one color across kitchen, dining, and hall should be measured as one combined perimeter, not three separate under-orders.</p>
      <p>If you are unsure about sheen, paint a sample board with flat, eggshell, and satin side by side. Sheen choice rarely changes gallon count much, but it changes how flaws and washability show up—worth deciding before you commit twenty liters of the wrong finish.</p>

      <h2>Should I buy sample pots before full gallons?</h2>
      <p>Sample pots test color on your actual wall under morning and evening light. They do not replace gallon math—once you lock a color, run this calculator with final coats and coverage so the tint desk mixes enough from one batch. Large open plans that share one color across kitchen, dining, and hall should be measured as one combined perimeter, not three separate under-orders.</p>
      <p>If you are unsure about sheen, paint a sample board with flat, eggshell, and satin side by side. Sheen choice rarely changes gallon count much, but it changes how flaws and washability show up.</p>
      <p class="meta-row">Formulas are unit-tested TypeScript—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>
  `,
  'retaining-wall-calculator': `
      <h2>Formula used</h2>
      <p>It estimates block counts from wall length, height, and block size, plus a gravel trench volume from the defaults. Short garden walls and engineered tall walls aren't the same job. Stay inside the product's height limits.</p>
      <h2>Worked example</h2>
      <p>For a 20 ft long, 3 ft high wall with 18×6 inch blocks: courses = 6; blocks/course = ceil(20 ÷ 1.5) = 14; total = 84 blocks before waste. Base trench gravel is estimated from length × base width × base depth.</p>
      <div class="takeaway"><strong>Key takeaway:</strong> Taller walls and surcharges often need engineering and geogrid. Stay within manufacturer height limits for gravity walls.</div>
      <h2>Drainage matters</h2>
      <p>Segmental walls usually need free-draining backfill and outlet pipes. Don't backfill with heavy clay against the blocks. Use the <a href="/calculators/gravel-calculator/">gravel calculator</a> for larger drain-rock volumes, or the <a href="/calculators/french-drain-gravel-calculator/">French drain gravel calculator</a> when you are sizing a perforated-pipe trench (rock minus pipe + fabric).</p>
      <h2>Skip these</h2>
      <ul>
        <li>Skipping compacted base leveling pads.</li>
        <li>Ignoring setback/batter requirements per course.</li>
        <li>Using landscape wall blocks beyond their rated height.</li>
      </ul>

      <div class="table-scroll">
      <table>
        <caption>Blocks per sq ft of wall face (approx.)</caption>
        <thead><tr><th>Block face</th><th>Blocks / sq ft</th></tr></thead>
        <tbody>
          <tr><td>16×6 in</td><td>~1.5</td></tr>
          <tr><td>18×8 in</td><td>~1.0</td></tr>
          <tr><td>12×4 in</td><td>~3.0</td></tr>
        </tbody>
      </table>
      </div>


      <h2>How many retaining wall blocks do I need?</h2>
      <p>Defaults (20 ft long × 3 ft high, 18×6 in blocks, 5% waste) → 84 blocks before waste, 89 with waste, 6 courses, 14 per course, ~0.74 cu yd base gravel.</p>
      <h2>Material-specific formula</h2>
      <p>Courses = ceil(wall_height ÷ block_height). Blocks/course = ceil(wall_length ÷ block_length). Total = courses × blocks/course; add waste %. Base trench gravel from length × base width × base depth.</p>
      <h2>Worked example matching calculator defaults</h2>
      <p>20 ft × 3 ft with 18×6 in blocks: courses=6; per course=14; total=84; with 5%=89. Base gravel planning default ~0.74 cu yd.</p>
      <div class="table-scroll">
      <table>
        <caption>Approx. blocks per sq ft of face</caption>
        <thead><tr><th>Block face</th><th>Blocks/sq ft</th></tr></thead>
        <tbody>
      <tr><td>16×6 in</td><td>~1.5</td></tr>
      <tr><td>18×6 in</td><td>~1.33</td></tr>
      <tr><td>18×8 in</td><td>~1.0</td></tr>
      <tr><td>12×4 in</td><td>~3.0</td></tr>
        </tbody>
      </table>
      </div>
      <div class="takeaway"><strong>Key takeaway:</strong> Stay inside manufacturer height limits; taller walls often need engineering and geogrid.</div>

      <h2>Drainage and backfill</h2>
      <p>Free-draining backfill and outlet pipes matter. Do not backfill with heavy clay against blocks. <a href="/calculators/gravel-calculator/">gravel calculator</a>, <a href="/calculators/french-drain-gravel-calculator/">French drain</a>, <a href="/guides/retaining-wall-blocks-and-base/">blocks & base guide</a>, <a href="/calculators/paver-base-calculator/">paver base</a>.</p>

      <h2>Caps and geogrid</h2>
      <p>Caps usually ordered by linear feet separately. Geogrid when the manufacturer or engineer requires it—this tool counts face blocks and a planning base volume only.</p>

      <h2>Common mistakes</h2>
      <ul>
        <li>Skipping compacted base.</li>
        <li>Ignoring setback/batter.</li>
        <li>Exceeding rated height.</li>
        <li>Clay backfill against blocks.</li>
        <li>Forgetting drainage pipe.</li>
        <li>Counting caps as face blocks.</li>
      </ul>
      <h2>Topic-specific shopping checklist</h2>
      <ul>
        <li>Confirm block face size and max height rating.</li>
        <li>Write block count, courses, base cu yd.</li>
        <li>Order caps by wall length.</li>
        <li>Stage drain rock, pipe, fabric, plate compactor.</li>
        <li>Stake alignment; level the first course carefully.</li>
        <li>Call before dig (811).</li>
      </ul>
      <h2>Assumptions and limits</h2>
      <p><strong>Planning estimate only.</strong> Planning takeoff for a straight level wall. Does not design stability, geogrid, or surcharge loads.</p>
      <p></p>

      <h2>First-course leveling and setback</h2>
      <p>Stake the wall alignment and check the first course with a level; block counts assume a level base trench. Many segmental systems want a slight setback (batter) each course—follow the block maker’s sheet. Caps are usually ordered by linear feet and are not included in face-block counts.</p>
      <p>Taller walls, surcharges (driveways above the wall), and poor soils often need engineering and geogrid this tool does not design. Stay inside the product’s gravity-wall height limit for DIY garden walls.</p>

      <h2>Base trench gravel and drain rock</h2>
      <p>Many small landscape walls use several inches of compacted gravel in a trench wider than the block. This tool’s planning default is about 24 in wide × 6 in deep for the base estimate—follow the wall manufacturer when the sheet disagrees. Drain rock behind the wall is a separate volume from the base trench; size longer French-drain-style outlets with the French drain gravel calculator when pipe volume matters.</p>
      <div class="table-scroll">
      <table>
        <caption>Face blocks for a 20 ft wall (5% waste)</caption>
        <thead><tr><th>Height</th><th>6″ block courses</th><th>Blocks @ 18″ long</th><th>With 5% waste</th></tr></thead>
        <tbody>
          <tr><td>2 ft</td><td>4</td><td>56</td><td>59</td></tr>
          <tr><td>3 ft</td><td>6</td><td>84</td><td>89</td></tr>
          <tr><td>4 ft</td><td>8</td><td>112</td><td>118</td></tr>
        </tbody>
      </table>
      </div>
      <p>Caps still order by linear feet. Geogrid schedules come from the manufacturer or engineer—not from this face-count tool. Stay inside rated gravity-wall heights for DIY garden walls.</p>

      <h2>When to stop and call an engineer</h2>
      <p>Garden walls a couple of feet tall on good soil with no surcharge are often within DIY gravity-wall limits printed on the block sheet. Walls that hold up a driveway, sit on soft clay, turn sharp corners with heavy loads, or climb past the manufacturer’s unreinforced height need engineering and often geogrid. This calculator will still count blocks if you type a tall wall—that does not make the wall legal or safe.</p>
      <p>Permit offices sometimes want drawings even for short walls near property lines. Check before you dig the trench and order a truck of block.</p>
      <p>Order drain pipe, fabric, and free-draining backfill on the same ticket as the face blocks so the wall is not stacked dry against clay for a week. Compact the base trench in thin lifts and re-check level before the second course locks in a wavy foundation.</p>
      <p class="meta-row">Formulas are unit-tested TypeScript—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>
  `,
  'grass-seed-calculator': `
      <h2>How much grass seed for a 1,000 sq ft lawn?</h2>
      <p><strong>About 3.5 lb for a new cool-season blend at YardTally’s default rate, or about 1.75 lb to overseed</strong>—replace those rates with the lb-per-1,000 number on your bag. A 50×20 ft yard is exactly 1,000 sq ft; formula is (sq&nbsp;ft ÷ 1,000) × rate. At 4.0 lb/1,000 new you need 4.0 lb; at 3.0 lb/1,000 you need 3.0 lb. Split seed into two perpendicular spreader passes.</p>
      <div class="table-scroll">
      <table>
        <caption>1,000 sq ft lawn — seed pounds at common bag rates</caption>
        <thead><tr><th>Job</th><th>Rate (lb/1,000)</th><th>Seed for 1,000 sq ft</th></tr></thead>
        <tbody>
          <tr><td>New lawn</td><td>3.0</td><td>3.0 lb</td></tr>
          <tr><td>New lawn (default)</td><td>3.5</td><td>3.5 lb</td></tr>
          <tr><td>New lawn</td><td>4.0</td><td>4.0 lb</td></tr>
          <tr><td>Overseed (default)</td><td>1.75</td><td>1.75 lb</td></tr>
          <tr><td>Overseed</td><td>2.0</td><td>2.0 lb</td></tr>
        </tbody>
      </table>
      </div>
      <p>After seeding, size starter nitrogen with the <a href="/calculators/fertilizer-calculator/">fertilizer calculator</a> and the <a href="/guides/fertilizer-nitrogen-per-1000-sq-ft/">N per 1,000 sq ft</a> guide. Prefer sod? Use the <a href="/calculators/sod-calculator/">sod calculator</a>.</p>

      <h2>Seeding rates</h2>
      <p>Lawn area ÷ 1,000 × the lb/1,000 sq ft rate from your bag or extension chart. Overlap patterns on a broadcast spreader waste seed if you double-cover by accident—calibrate once on a driveway first.</p>
      <h2>Worked example</h2>
      <p>A 50 × 20 ft yard is 1,000 sq ft. At 3.5 lb/1000 for a new lawn you need 3.5 lb of seed. Overseeding the same lawn at 1.75 lb/1000 needs 1.75 lb. Split large bags across multiple passes for even coverage.</p>
      <div class="table-scroll">
      <table>
        <caption>Illustrative rates (lb per 1,000 sq ft)—use your bag label</caption>
        <thead><tr><th>Job</th><th>Cool-season blend</th><th>Warm-season (example)</th></tr></thead>
        <tbody>
          <tr><td>New lawn</td><td>~4–8 lb</td><td>Follow sod/seed tag</td></tr>
          <tr><td>Overseed</td><td>~2–4 lb</td><td>Often lower than new</td></tr>
        </tbody>
      </table>
      </div>
      <div class="takeaway"><strong>Key takeaway:</strong> Don't use new-lawn rates when overseeding—excess seed increases competition and waste.</div>
      <h2>Timing and soil</h2>
      <p>Match species to sun, shade, and your region’s cool- or warm-season window. Topdressing with a light soil mix can improve seed-to-soil contact—estimate soil with the <a href="/calculators/topsoil-calculator/">topsoil calculator</a> if you are spreading a wider dressing.</p>
      <h2>Common mistakes</h2>
      <ul>
        <li>Seeding without soil contact (seed on thatch).</li>
        <li>Mowing new seedlings too early.</li>
        <li>Ignoring irrigation during establishment.</li>
      </ul>



      <h2>How much grass seed do I need?</h2>
      <p>Defaults (50×20=1,000 sq ft, 3.5 lb/1000 new, 1.75 overseed) → 3.5 lb new / 1.75 lb overseed. Follow the bag for your mix.</p>
      <h2>Material-specific formula</h2>
      <p>lb = (sq_ft ÷ 1000) × rate. Enter sq ft (acres × 43,560). Iowa State PM 1072 discusses species rates—your bag wins when they differ.</p>
      <h2>Worked example matching calculator defaults</h2>
      <p>1,000 sq ft at 3.5 / 1.75 → 3.5 lb new, 1.75 lb overseed. Split into two perpendicular spreader passes.</p>
      <div class="table-scroll">
      <table>
        <caption>Seed lb by area (example rates)</caption>
        <thead><tr><th>Area</th><th>New @3.5</th><th>Overseed @1.75</th></tr></thead>
        <tbody>
      <tr><td>500</td><td>1.75</td><td>0.88</td></tr>
      <tr><td>1,000</td><td>3.5</td><td>1.75</td></tr>
      <tr><td>5,000</td><td>17.5</td><td>8.75</td></tr>
      <tr><td>10,000</td><td>35</td><td>17.5</td></tr>
        </tbody>
      </table>
      </div>
      <div class="takeaway"><strong>Key takeaway:</strong> Do not use new-lawn rates when overseeding.</div>

      <h2>New vs overseed</h2>
      <p>Overseed rates are lower. Too much seed increases competition. Sod: <a href="/calculators/sod-calculator/">sod calculator</a>. Fertilizer: <a href="/calculators/fertilizer-calculator/">fertilizer</a>. Guides: <a href="/guides/grass-seed-per-sq-ft/">seed rates</a>, <a href="/guides/fertilizer-nitrogen-per-1000-sq-ft/">N rates</a>.</p>

      <h2>Soil contact and timing</h2>
      <p>Rake or aerate; seed on thatch germinates poorly. Light topdress: <a href="/calculators/topsoil-calculator/">topsoil</a>. Match cool- vs warm-season windows.</p>

      <h2>Common mistakes</h2>
      <ul>
        <li>Seed on thatch.</li>
        <li>New rates for overseed.</li>
        <li>Skipping irrigation.</li>
        <li>Mowing seedlings too early.</li>
        <li>Wrong sun/shade mix.</li>
        <li>Ignoring the bag rate.</li>
      </ul>
      <h2>Topic-specific shopping checklist</h2>
      <ul>
        <li>Measure sq ft; note sun/shade.</li>
        <li>Copy bag rates into the calculator.</li>
        <li>Buy enough for two-pass coverage.</li>
        <li>Match spreader to the bag chart.</li>
        <li>Plan aeration and watering first.</li>
        <li>Starter fertilizer only if label/soil test support it.</li>
      </ul>
      <h2>Assumptions and limits</h2>
      <p><strong>Planning estimate only.</strong> Multiplies area by rates you enter. Does not choose species or guarantee germination.</p>
      <p></p>

      <h2>Establishment watering and first mow</h2>
      <p>Keep the surface evenly moist—not flooded—through germination. Light, frequent water beats one deep soak that washes seed into clumps. Wait until seedlings are anchored before the first mow, and never remove more than about one-third of the blade at once. The calculator only sizes seed; water and mowing discipline decide whether those pounds become turf.</p>
      <p>If you are repairing bare patches, measure those patches separately rather than seeding the whole lawn at new-lawn rates. Spot repairs often use the higher rate only where soil shows.</p>

      <h2>Bag label rates vs extension charts</h2>
      <p>Cool-season blends often list about 3–4 lb per 1,000 sq ft for new lawns and roughly half for overseed, but coated seed and specialty cultivars differ. Iowa State PM 1072 discusses species rates; Penn State turf pages add regional context. When the bag and an old blog disagree, the bag you are pouring into the spreader wins.</p>
      <div class="table-scroll">
      <table>
        <caption>Pounds of seed at example bag rates</caption>
        <thead><tr><th>Area</th><th>New 3.0</th><th>New 3.5</th><th>New 4.0</th><th>Overseed 1.75</th></tr></thead>
        <tbody>
          <tr><td>500</td><td>1.5</td><td>1.75</td><td>2.0</td><td>0.88</td></tr>
          <tr><td>1,000</td><td>3.0</td><td>3.5</td><td>4.0</td><td>1.75</td></tr>
          <tr><td>3,000</td><td>9.0</td><td>10.5</td><td>12.0</td><td>5.25</td></tr>
          <tr><td>7,500</td><td>22.5</td><td>26.25</td><td>30.0</td><td>13.1</td></tr>
        </tbody>
      </table>
      </div>
      <p>Split seed into two perpendicular passes. Calibrate on a driveway first and sweep up the test seed. Spot-seed bare patches at the new-lawn rate only where soil shows instead of blanketing the whole yard.</p>

      <h2>Shade mixes, sun mixes, and overseed timing</h2>
      <p>Buying a shade mix for a full-sun yard wastes seed and patience. Match the bag’s sun/shade rating to the site. Cool-season overseed windows are often early fall in many northern regions; warm-season timing differs—follow local extension calendars rather than a national blog date.</p>
      <p>Flag irrigation heads before you aerate or rake so you do not break them while improving seed-to-soil contact. After seeding, stay off the lawn until seedlings root. First mow only when plants are anchored and you can follow the one-third rule.</p>

      <p class="meta-row">Formulas are unit-tested TypeScript—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>
  `,
  'fertilizer-calculator': `
      <h2>How much fertilizer for a 1,000 sq ft lawn?</h2>
      <p><strong>Product pounds = desired lb N per 1,000 ÷ (N% ÷ 100).</strong> For a 1,000 sq ft lawn at 1 lb N with a 25-0-5 bag you need <strong>4 lb of product</strong>. With 30-0-4 you need about <strong>3.3 lb</strong>; with 10-10-10 you need <strong>10 lb</strong>. Enter area = 1,000 above (or 50×20 ft) and your bag’s first N-P-K number. Scale linearly for larger yards: 2,000 sq ft uses twice the product.</p>
      <div class="table-scroll">
      <table>
        <caption>1,000 sq ft lawn at 1 lb N — product pounds by analysis</caption>
        <thead><tr><th>Analysis</th><th>Product for 1,000 sq ft</th></tr></thead>
        <tbody>
          <tr><td>10-10-10</td><td>10 lb</td></tr>
          <tr><td>25-0-5 (calculator default)</td><td>4 lb</td></tr>
          <tr><td>30-0-4</td><td>~3.3 lb</td></tr>
          <tr><td>32-0-4</td><td>~3.1 lb</td></tr>
        </tbody>
      </table>
      </div>
      <p>Label math walkthrough: <a href="/guides/fertilizer-nitrogen-per-1000-sq-ft/">fertilizer nitrogen per 1,000 sq ft</a>. Seeding the same yard: <a href="/calculators/grass-seed-calculator/">grass seed calculator</a>.</p>

      <h2>Nitrogen math</h2>
      <p>Product lb per 1,000 = desired lb N ÷ (N% ÷ 100). For 1 lb N with 10-10-10, that is 10 lb of product per 1,000. Starter bags often list coverage on the label—use that rate or enter the first N-P-K number here. Liquid concentrates work the same way when the jug lists N% by weight; still mix per the label.</p>
      <p>It backs out product pounds from the nitrogen you want per 1,000 sq ft and the bag's N%. Example path: 1 lb N with 30% N → about 3.3 lb of product per 1,000 sq ft. Local nutrient rules can cap what you're allowed to put down.</p>
      <h2>Worked example</h2>
      <p>For 2,000 sq ft at 1 lb N/1000 with 30% nitrogen fertilizer: product per 1000 = 1/0.30 ≈ 3.33 lb; total ≈ 6.67 lb. A 40 lb bag covers multiple applications—store dry and calibrate your spreader.</p>
      <div class="takeaway"><strong>Key takeaway:</strong> The first number in N-P-K is percent nitrogen by weight. That percentage is the bridge from agronomic N rates to bag pounds.</div>
      <h2>Environmental notes</h2>
      <p>Follow local fertilizer ordinances and keep product off hard surfaces. Pair timing with extension calendars for your grass type. Overseeding plans can use the <a href="/calculators/grass-seed-calculator/">grass seed calculator</a>. Step-by-step label math lives in <a href="/guides/fertilizer-nitrogen-per-1000-sq-ft/">fertilizer nitrogen per 1,000 sq&nbsp;ft</a>.</p>
      <h2>Common mistakes</h2>
      <ul>
        <li>Applying “bags per lawn” without reading N percent.</li>
        <li>Double-applying at edges and burning turf.</li>
        <li>Using garden vegetable rates on lawns (or the reverse).</li>
      </ul>

      <div class="table-scroll">
      <table>
        <caption>Product lb per 1 lb actual N (per 1,000 sq ft)</caption>
        <thead><tr><th>Analysis</th><th>Product lb for 1 lb N</th></tr></thead>
        <tbody>
          <tr><td>10-10-10</td><td>10 lb</td></tr>
          <tr><td>24-0-11</td><td>~4.2 lb</td></tr>
          <tr><td>30-0-4</td><td>~3.3 lb</td></tr>
          <tr><td>32-0-4</td><td>~3.1 lb</td></tr>
        </tbody>
      </table>
      </div>


      <h2>How do I convert nitrogen rate to product pounds?</h2>
      <p>Product = (area÷1000) × (lb N per 1000 ÷ N fraction). Defaults (1,000 sq ft, 1 lb N, 25% N, 40 lb bag) → 4 lb product, 1 bag.</p>
      <h2>Material-specific formula</h2>
      <p>First N-P-K number is % nitrogen by weight. Product lb/1000 = desired N ÷ (N%/100). Bags = ceil(total lb ÷ bag size).</p>
      <h2>Worked example matching calculator defaults</h2>
      <p>1,000 sq ft × 1 lb N × 25% N → 4 lb product. Same N with 10-10-10 → 10 lb product per 1,000.</p>
      <div class="table-scroll">
      <table>
        <caption>Product lb for 1 lb N / 1,000 sq ft</caption>
        <thead><tr><th>Analysis</th><th>Product lb</th></tr></thead>
        <tbody>
      <tr><td>10-10-10</td><td>10</td></tr>
      <tr><td>24-0-11</td><td>~4.2</td></tr>
      <tr><td>25-0-5</td><td>4</td></tr>
      <tr><td>30-0-4</td><td>~3.3</td></tr>
      <tr><td>32-0-4</td><td>~3.1</td></tr>
        </tbody>
      </table>
      </div>
      <div class="takeaway"><strong>Key takeaway:</strong> Read N% before you buy “a bag for the lawn.”</div>

      <h2>10-10-10 and starter products</h2>
      <p>10-10-10 at 1 lb N needs 10 lb product/1000. Starters often higher in P—use the label. Guides: <a href="/guides/fertilizer-nitrogen-per-1000-sq-ft/">N per 1,000</a>. Seed: <a href="/calculators/grass-seed-calculator/">grass seed</a>. Sod: <a href="/calculators/sod-calculator/">sod</a>.</p>

      <h2>Liquids and ordinances</h2>
      <p>Same math if N% by weight is listed. Follow label mixing. Sweep granules off hardscape. Check local P rules. UMN / Penn State calendars for timing.</p>

      <h2>Common mistakes</h2>
      <ul>
        <li>Bags per lawn without N%.</li>
        <li>Burning edges with overlap.</li>
        <li>Vegetable rates on lawns.</li>
        <li>Ignoring P ordinances.</li>
        <li>Granules in storm drains.</li>
        <li>Starter rates on mature turf blindly.</li>
      </ul>
      <h2>Topic-specific shopping checklist</h2>
      <ul>
        <li>Measure area.</li>
        <li>Pick N rate from extension/soil test.</li>
        <li>Enter bag N% and size.</li>
        <li>Calibrate spreader; two passes.</li>
        <li>Sweep hardscape.</li>
        <li>Store leftovers dry and labeled.</li>
      </ul>
      <h2>Assumptions and limits</h2>
      <p><strong>Planning estimate only.</strong> Converts N rate and analysis to product pounds. Not a soil test or legal advice on fertilizer ordinances.</p>
      <p></p>

      <h2>Calibrating a spreader without burning edges</h2>
      <p>Most bag charts list dial settings for common broadcast and drop spreaders. Those settings assume a walking pace close to the chart’s test speed. If you walk slower, you lay down more product per square foot—edge strips show that first. Split the total product into two equal buckets and make perpendicular passes so skips are less obvious than one heavy stripe.</p>
      <p>Mark the lawn into roughly 1,000 sq ft zones with flags when the yard is large. Apply the per-1,000 amount zone by zone instead of hoping a single pass averages out. Keep the hopper closed when you turn around on hardscape. Sweep any granules back onto turf before they wash into a storm drain—many local ordinances care about that as much as the N rate itself.</p>
      <p>Slow-release nitrogen products behave differently from quick-release salts on hot days. If the label says water in, do it. If it says do not, don’t. This calculator only converts N rates to product pounds; it will not tell you whether today’s weather is safe for a quick-release application.</p>
      <h2>Soil tests and phosphorus rules</h2>
      <p>A soil test can show phosphorus already high enough that a 10-10-10 is the wrong default. Some jurisdictions restrict phosphorus on established lawns unless you are establishing seed or sod. Read local rules before you buy a balanced fertilizer out of habit. Potassium (the third number) still matters for stress tolerance, but nitrogen usually drives the bag math homeowners search for.</p>
      <p>When you are establishing seed, pair this page with the grass seed calculator so seed pounds and starter fertilizer land on the same shopping trip. When you are installing sod, confirm whether the farm or extension sheet wants starter under the sod or a different first feeding after rooting.</p>

      <h2>Worked rates for common lawn sizes</h2>
      <p>At 1 lb N per 1,000 sq ft with a 25-0-5 product, every 1,000 sq ft needs 4 lb of product. A 2,500 sq ft front yard needs 10 lb of that product; a 5,000 sq ft lawn needs 20 lb. With a 40 lb bag you are looking at a partial bag for the small yard and half a bag for the large one—store the rest dry and labeled with the analysis and date.</p>
      <div class="table-scroll">
      <table>
        <caption>Product lb at 1 lb N/1,000 for selected analyses</caption>
        <thead><tr><th>Lawn sq ft</th><th>10-10-10</th><th>25-0-5</th><th>30-0-4</th></tr></thead>
        <tbody>
          <tr><td>1,000</td><td>10</td><td>4</td><td>~3.3</td></tr>
          <tr><td>2,500</td><td>25</td><td>10</td><td>~8.3</td></tr>
          <tr><td>5,000</td><td>50</td><td>20</td><td>~16.7</td></tr>
          <tr><td>10,000</td><td>100</td><td>40</td><td>~33.3</td></tr>
        </tbody>
      </table>
      </div>
      <p>If your extension calendar calls for 0.75 lb N instead of 1.0 in a given month, scale the table by 0.75. The calculator accepts whatever target you type—do not assume every feeding is a full pound of nitrogen.</p>

      <p class="meta-row">Formulas are unit-tested TypeScript—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>
  `,
  'raised-bed-soil-calculator': `
      <h2>Measuring interior dimensions</h2>
      <p>Interior length × width × depth. A 4×8×12 in bed is 32 cu ft. Mix recipes (topsoil/compost/sand) change weight and cost more than they change the cubic feet, so lock volume first.</p>
      <h2>Worked example</h2>
      <p>Two 8×4×12" beds need 64 cu ft ≈ 2.4 cu yd. If you buy 1.5 cu ft bags, that is about 43 bags—bulk delivery is usually cheaper at this scale. Mel’s Mix style blends combine compost, aeration material, and soil in recipes you can scale with these volumes.</p>
      <div class="takeaway"><strong>Key takeaway:</strong> Measure the soil cavity, not the outside of the lumber. Thick boards meaningfully reduce interior width.</div>
      <h2>Mulch after planting</h2>
      <p>After beds are filled and planted, estimate surface mulch separately with the <a href="/calculators/mulch-calculator/">mulch calculator</a> so you don't starve the soil volume budget. Depth targets are in the <a href="/guides/mulch-depth-guide/">mulch depth for gardens</a> guide.</p>
      <h2>Choosing fill products</h2>
      <p>Mineral topsoil, bagged garden soil, and potting mixes aren't interchangeable. Compare labels in <a href="/guides/topsoil-vs-garden-soil/">topsoil vs garden soil</a> before you fill deep boxes with the wrong product.</p>
      <h2>Common mistakes</h2>
      <ul>
        <li>Filling only with lightweight potting mix in very deep beds (costly and can dry out).</li>
        <li>Using pure play sand as the only fill.</li>
        <li>Forgetting that soil settles—budget a top-up the following season.</li>
        <li>Assuming every bag labeled “garden soil” matches mineral topsoil.</li>
      </ul>

      <div class="table-scroll">
      <table>
        <caption>Common bed volumes (before waste)</caption>
        <thead><tr><th>Bed</th><th>6 in deep</th><th>12 in deep</th></tr></thead>
        <tbody>
          <tr><td>4×4 ft</td><td>8 cu ft</td><td>16 cu ft</td></tr>
          <tr><td>4×8 ft</td><td>16 cu ft</td><td>32 cu ft</td></tr>
          <tr><td>3×6 ft</td><td>9 cu ft</td><td>18 cu ft</td></tr>
        </tbody>
      </table>
      </div>
      <h2>Limits (read before you order)</h2>








      <p>Worked fill recipes: <a href="/guides/raised-bed-soil-mix-4x4/">4×4</a>, <a href="/guides/raised-bed-soil-mix-3x6/">3×6</a>, <a href="/guides/raised-bed-soil-mix-4x8/">4×8</a>, and <a href="/guides/raised-bed-soil-mix-4x12/">4×12</a> raised bed soil mix guides (Iowa State equal-parts or ~70/30).</p>

      <h2>How much soil for an 8×4 ft bed 12 inches deep?</h2>
      <p>Interior volume = 8 × 4 × 1 = <strong>32 cu ft (~1.19 cu yd)</strong>. That matches the calculator defaults: about <strong>22</strong> of the 1.5 cu ft bags or <strong>16</strong> of the 2 cu ft bags. Measure the soil cavity, not the outside of the lumber—thick boards shrink interior width.</p>
      <div class="table-scroll">
      <table>
        <caption>Common bed volumes (before settling top-up)</caption>
        <thead><tr><th>Bed</th><th>6 in deep</th><th>12 in deep</th></tr></thead>
        <tbody>
          <tr><td>4×4 ft</td><td>8 cu ft</td><td>16 cu ft</td></tr>
          <tr><td>3×6 ft</td><td>9 cu ft</td><td>18 cu ft</td></tr>
          <tr><td>4×8 ft</td><td>16 cu ft</td><td>32 cu ft</td></tr>
          <tr><td>4×12 ft</td><td>24 cu ft</td><td>48 cu ft</td></tr>
        </tbody>
      </table>
      </div>
      <h2>Mix recipes vs cubic feet</h2>
      <p>Mix recipes (topsoil/compost/aeration) change weight and cost more than they change cubic feet—lock volume first. Worked fill recipes: <a href="/guides/raised-bed-soil-mix-4x4/">4×4</a>, <a href="/guides/raised-bed-soil-mix-3x6/">3×6</a>, <a href="/guides/raised-bed-soil-mix-4x8/">4×8</a>, <a href="/guides/raised-bed-soil-mix-4x12/">4×12</a>. Product choice: <a href="/guides/topsoil-vs-garden-soil/">topsoil vs garden soil</a>. Bulk leveling soil: <a href="/calculators/topsoil-calculator/">topsoil calculator</a>. After planting, surface mulch: <a href="/calculators/mulch-calculator/">mulch calculator</a>.</p>
      <h2>Will the soil settle?</h2>
      <p>Yes. Mixes settle after watering. Plan a little extra volume or top up after the first deep watering so the finished surface stays near the rim. Deep beds can use bulk blends for most of the volume and reserve finer mix for the top layer—avoid pure play sand as the only fill.</p>
      <h2>Common raised-bed mistakes</h2>
      <ul>
        <li>Measuring outside lumber dimensions.</li>
        <li>Filling only with expensive potting mix in very deep beds.</li>
        <li>Using pure play sand as fill.</li>
        <li>Forgetting settling top-ups.</li>
        <li>Assuming “garden soil” bags match mineral topsoil.</li>
      </ul>
      <h2>Raised-bed shopping checklist</h2>
      <ul>
        <li>Measure inside L×W×fill depth.</li>
        <li>Pick a mix recipe and convert cu ft to bags or bulk yards.</li>
        <li>Compare bulk delivery once you pass roughly a cubic yard.</li>
        <li>Stage cardboard/weed barrier only if your method calls for it—volume math stays the same.</li>
        <li>Water in and top up after settling.</li>
        <li>Order mulch separately for the surface after planting.</li>
      </ul>
      <h2>Assumptions and limits</h2>
      <p><strong>Planning estimate only.</strong> Rectangular box with uniform fill depth. Does not prescribe a fertilizer program or soil test interpretation. Bag volumes vary—read the label.</p>
      <p class="meta-row">Formulas are unit-tested TypeScript—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>

      <h2>Field notes for this calculator (1)</h2>
      <p>Re-check every input unit before you order—mixing inches and feet is the classic takeoff error on the raised bed soil calculator. Write the outputs down (or use Share once) so a second person at the yard is not guessing from memory. Round purchase quantities the way your supplier sells (whole bags, quarter yards, full sticks, full bundles), not to a false precision of three decimals.</p>
      <p>When two related YardTally calculators touch the same job, run both and keep the results on one shopping list so base stone, surface material, and fasteners arrive in the right order. Confirm manufacturer labels and local code whenever they disagree with a planning default on this page.</p>

      <h2>Field notes for this calculator (2)</h2>
      <p>Re-check every input unit before you order—mixing inches and feet is the classic takeoff error on the raised bed soil calculator. Write the outputs down (or use Share once) so a second person at the yard is not guessing from memory. Round purchase quantities the way your supplier sells (whole bags, quarter yards, full sticks, full bundles), not to a false precision of three decimals.</p>
      <p>When two related YardTally calculators touch the same job, run both and keep the results on one shopping list so base stone, surface material, and fasteners arrive in the right order. Confirm manufacturer labels and local code whenever they disagree with a planning default on this page.</p>

      <h2>Field notes for this calculator (3)</h2>
      <p>Re-check every input unit before you order—mixing inches and feet is the classic takeoff error on the raised bed soil calculator. Write the outputs down (or use Share once) so a second person at the yard is not guessing from memory. Round purchase quantities the way your supplier sells (whole bags, quarter yards, full sticks, full bundles), not to a false precision of three decimals.</p>
      <p>When two related YardTally calculators touch the same job, run both and keep the results on one shopping list so base stone, surface material, and fasteners arrive in the right order. Confirm manufacturer labels and local code whenever they disagree with a planning default on this page.</p>
  `,
  'asphalt-calculator': `
      <h2>How this asphalt calculator works</h2>
      <p>Area × thickness for volume, then tons from a density your supplier confirms. Hot-mix densities vary. Don't trust a random web factor when the plant will quote you in tons anyway.</p>
      <h2>The math</h2>
      <ul>
        <li><strong>Volume (cu ft)</strong> = length × width × (depth ÷ 12), then × (1 + waste)</li>
        <li><strong>Tons</strong> = (volume_cu_ft × density_lb_per_cu_ft) ÷ 2,000</li>
        <li><strong>Cubic yards</strong> = volume_cu_ft ÷ 27</li>
      </ul>
      <p>Depth means the finished compacted thickness, not the loose lift before rolling. Loose truck volume shrinks when the mat is compacted, so ordering from compacted thickness and mix density avoids short loads.</p>
      <h2>Worked example: 40×12 driveway at 3 inches</h2>
      <p>Area = 480 sq ft. Depth = 3÷12 = 0.25 ft. Volume before waste = 120 cu ft ≈ 4.44 cu yd. With 5% overage → 126 cu ft. At 145 lb/cu ft: 126 × 145 ÷ 2,000 ≈ 9.14 tons. That is the default result above—change density if your mix design sheet lists a different unit weight.</p>
      <div class="table-scroll">
      <table>
        <caption>Planning tons at 145 lb/cu ft (no waste)</caption>
        <thead><tr><th>Area</th><th>2 in deep</th><th>3 in deep</th></tr></thead>
        <tbody>
          <tr><td>200 sq ft</td><td>~2.42 tons</td><td>~3.63 tons</td></tr>
          <tr><td>480 sq ft</td><td>~5.80 tons</td><td>~8.70 tons</td></tr>
          <tr><td>1,000 sq ft</td><td>~12.08 tons</td><td>~18.13 tons</td></tr>
        </tbody>
      </table>
      </div>
      <div class="takeaway"><strong>Key takeaway:</strong> Multiply area by compacted depth in feet, multiply by mix density, divide by 2,000. Don't use loose stockpile density for a finished mat.</div>
      <h2>Driveway thickness and base</h2>

      <h2>Compacted tons vs loose truck volume</h2>
      <p>Order asphalt from <em>finished compacted thickness</em> × mix density—not the fluffy volume in the truck bed. Loose mix settles when the roller finishes the mat. The calculator’s tons already assume the compacted depth you enter and the density (default ~145 lb/cu ft). If a quote talks in loose cubic yards, convert with the plant’s compacted unit weight or you will short the driveway.</p>

      <h2>Can I use asphalt millings instead?</h2>
      <p>Millings (reclaimed asphalt pavement) can work as a driveway surface or base when graded and compacted carefully—but density, binder content, and local rules vary. Do not paste hot-mix density onto a millings ticket without asking the supplier. If the job is dirt fill under a road section rather than an asphalt mat, size that earth volume separately on the <a href="/calculators/fill-dirt-calculator/">fill dirt calculator</a>.</p>
      <p>Residential asphalt surface courses are often about 2–3 inches over a compacted stone base, but traffic, climate, and local practice change that. This calculator doesn't size structural pavement sections. Estimate crushed-stone base separately with the <a href="/calculators/gravel-calculator/">gravel calculator</a>, and read <a href="/guides/gravel-types-for-driveways/">gravel types for driveways</a> before you pick base stone. For a concrete pad instead of asphalt, use the <a href="/calculators/concrete-calculator/">concrete calculator</a>.</p>
      <h2>Waste factor tips</h2>
      <p>Straight rectangular pads may only need a few percent extra. Odd-shaped drives, handwork around edges, and thin feathering burn more mix—5–10% is a practical DIY planning band. Cold joints and matched batches matter on multi-day pours; talk to the plant about minimum tonnage and staging.</p>
      <h2>Mistakes I see a lot</h2>
      <ul>
        <li>Entering loose depth instead of compacted thickness.</li>
        <li>Using gravel density (~100–110 lb/cu ft) for asphalt, which under-orders tons.</li>
        <li>Forgetting that base stone is a separate order from the asphalt plant.</li>
        <li>Assuming every mix is exactly 145 lb/cu ft—override with the mix design when available.</li>
      </ul>
      <h2>Assumptions and limits</h2>
      <p>Results are planning estimates for rectangular areas with uniform compacted depth. Real driveways have crowns, tapers, and handwork. Confirm density, binder grade, and thickness with the paving contractor or plant before delivery day.</p>

      <h2>Before you buy</h2>
      <ul>
        <li>Write down tons and yards from the calculator and round up for waste.</li>
        <li>Ask the plant for compacted unit weight and minimum order.</li>
        <li>Confirm truck access, staging, and whether base stone arrives first.</li>
        <li>Photograph the layout so helpers measure the same footprint.</li>
      </ul>

      <h2>Asphalt vs gravel base vs concrete</h2>
      <p>Estimate asphalt surface thickness here and crushed-stone base separately with the <a href="/calculators/gravel-calculator/">gravel calculator</a>. Typical residential sections use both layers. Concrete pads: <a href="/calculators/concrete-calculator/">concrete calculator</a>. Paver surfaces: <a href="/calculators/paver-calculator/">paver calculator</a> and <a href="/calculators/paver-base-calculator/">paver base</a>. Driveway stone intuition: <a href="/guides/gravel-types-for-driveways/">gravel types for driveways</a>.</p>
      <p>At 145 lb/cu ft and 3 inches, one square foot weighs about 36.25 lb ≈ 0.018 tons. Multiply by area, or use this calculator so depth and waste stay consistent. Override density when the plant mix design differs from 145 lb/cu ft (FHWA / Iowa DOT planning context).</p>

      <h2>Plant minimums, cold joints, and weather</h2>
      <p>Hot-mix plants often have minimum tonnage and short-load fees. A driveway that needs 9 tons on paper may still be priced like a larger ticket once fees land. Talk to the plant about staging, truck count, and whether the crew can keep a continuous mat without cold joints. Cold joints and matched batches matter on multi-day work.</p>
      <p>Depth means finished compacted thickness, not the loose lift before rolling. Loose truck volume shrinks when the mat is compacted, so ordering from compacted thickness and mix density avoids short loads. Straight rectangular pads may only need a few percent extra; odd-shaped drives and handwork around edges burn more mix—5–10% is a practical DIY planning band.</p>
      <h2>Base first, surface second</h2>
      <p>Order and compact crushed-stone base before the asphalt truck is on the clock. Use the gravel calculator for that layer and confirm stone type with the paving contractor. Soft subgrade, poor drainage, or a thin base will show through a perfect tonnage estimate. This page does not design structural pavement sections—only surface tons from the area and compacted depth you enter.</p>

      <h2>Tons by area at 3 inches (145 lb/cu ft)</h2>
      <p>Before waste, tons ≈ area × 0.25 × 145 ÷ 2000 = area × 0.018125. A 20×12 pad (240 sq ft) is about 4.35 tons before waste; the 40×12 default (480 sq ft) is about 8.70 tons before waste and about 9.14 tons with 5% waste.</p>
      <div class="table-scroll">
      <table>
        <caption>Compacted HMA @ 145 lb/cu ft (no waste)</caption>
        <thead><tr><th>Area</th><th>2 in tons</th><th>3 in tons</th></tr></thead>
        <tbody>
          <tr><td>200 sq ft</td><td>~2.42</td><td>~3.63</td></tr>
          <tr><td>480 sq ft</td><td>~5.80</td><td>~8.70</td></tr>
          <tr><td>600 sq ft</td><td>~7.25</td><td>~10.88</td></tr>
          <tr><td>1,000 sq ft</td><td>~12.08</td><td>~18.13</td></tr>
        </tbody>
      </table>
      </div>
      <p>Add waste for edges and handwork, then ask the plant about minimum tons and short-load fees. Compact the gravel base before the mix truck arrives.</p>

      <h2>Edges, crowns, and handwork</h2>
      <p>Rectangular math assumes uniform depth. Real driveways have crowns, feathered edges, and handwork around walks that burn mix. That is why a few percent waste is not optional padding—it is the difference between finishing the apron and begging the plant for a tiny second load.</p>
      <p>If the paving contractor quotes by the square foot installed, still run this tonnage estimate as a check against their takeoff. Large gaps between your tons and theirs usually mean different depths, different densities, or missing areas (aprons, flares) on one of the sketches.</p>
      <h2>Density overrides and mix tickets</h2>
      <p>If the plant’s mix design lists a unit weight different from 145 lb/cu ft, type that number into the density field. A 5 lb/cu ft swing on a 9-ton driveway is noticeable on the ticket. Keep the compacted thickness honest—quoting 3 inches while paving 2.5 inches will not match this estimate, and the difference shows up as leftover or short mix.</p>
      <p>Photograph or sketch the footprint with apron flares included so the tonnage estimate matches what the crew will actually pave.</p>
      <p class="meta-row">Formulas are unit-tested TypeScript—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>
  `,
  'brick-calculator': `
      <h2>How this brick &amp; block calculator works</h2>
      <p>Wall or patio area ÷ area per brick, plus waste. Mortar joint width changes the effective brick module. Dry-lay a small mockup if the pattern is tricky before you buy the whole cube.</p>
      <h2>The math</h2>
      <ul>
        <li><strong>Module</strong> = unit face + mortar joint (each direction)</li>
        <li><strong>Units per sq ft</strong> = 144 ÷ (module length × module height) in inches</li>
        <li><strong>Courses</strong> = ceil(wall height ÷ module height)</li>
        <li><strong>Units per course</strong> = ceil(wall length ÷ module length)</li>
        <li><strong>Units with waste</strong> = ceil(exact count × (1 + waste))</li>
      </ul>
      <p>Use actual (specified) unit sizes from the manufacturer, not the rounded nominal size, then add the joint you will tool. Nominal sizes already include one joint for modular layout—don't double-count by adding a joint on top of nominal dimensions.</p>
      <h2>Worked example: 20×8 ft modular brick wall</h2>
      <p>Module = 7.625 + 0.375 = 8 in long and 2.25 + 0.375 = 2.625 in high. Courses = ceil(96 ÷ 2.625) = 37. Units per course = ceil(240 ÷ 8) = 30. Exact = 1,110 bricks. With 5% waste → 1,166 bricks. Face area = 160 sq ft at about 6.86 bricks/sq ft before the course ceil rounds up for full courses.</p>
      <div class="table-scroll">
      <table>
        <caption>Published modular planning figures (⅜&quot; joint)</caption>
        <thead><tr><th>Unit</th><th>Actual face</th><th>Approx. per sq ft</th></tr></thead>
        <tbody>
          <tr><td>Modular brick (Glen-Gery)</td><td>7⅝ × 2¼ in</td><td>~6.86</td></tr>
          <tr><td>Standard brick</td><td>8 × 2¼ in</td><td>~6.55</td></tr>
          <tr><td>8×8×16 CMU face</td><td>15⅝ × 7⅝ in</td><td>~1.13</td></tr>
        </tbody>
      </table>
      </div>
      <div class="takeaway"><strong>Key takeaway:</strong> Divide the wall into mortar modules, ceil to whole courses and units, then add waste. Confirm face size on the brick or block you buy.</div>
      <h2>CMU mode vs retaining-wall blocks</h2>
      <p>CMU mode counts standard concrete masonry units for a vertical wall face. Segmental landscape retaining-wall blocks use different face sizes and setback rules—use the <a href="/calculators/retaining-wall-calculator/">retaining wall calculator</a> and <a href="/guides/retaining-wall-blocks-and-base/">blocks &amp; base guide</a> for those systems. Bond beams, grout, and rebar in CMU walls are separate takeoffs—estimate slab or pad mats with the <a href="/calculators/rebar-calculator/">rebar calculator</a>, and footing concrete with the <a href="/calculators/concrete-calculator/">concrete calculator</a>.</p>
      <h2>Openings and waste</h2>
      <p>Subtract door and window openings from the wall area (or shorten length/height inputs) before you order. A 5% waste factor covers routine cuts; arches, soldier courses, and matching blends may need more. Order from one production run when color match matters.</p>
      <h2>Common mistakes</h2>
      <ul>
        <li>Entering nominal sizes and then adding another mortar joint.</li>
        <li>Forgetting openings, then overbuying by a full doorway.</li>
        <li>Using this tool for interlocking retaining-wall blocks instead of masonry brick/CMU.</li>
        <li>Skipping waste on cut-heavy patterns.</li>
      </ul>
      <h2>Assumptions and limits</h2>
      <p><strong>Planning estimate only.</strong> Check manufacturer specs and local code before you order. Results assume a flat rectangular face with uniform unit size and joint. Corbelled, curved, or multi-wythe walls need extra detailing. Mortar bags use QUIKRETE Mortar Mix No. 1102 yields (up to 37 standard bricks or 13 standard blocks per 80 lb bag)—confirm the bag you buy.</p>
      <h2>Shopping checklist</h2>
      <ul>
        <li>Confirm actual face dimensions and joint width with the supplier.</li>
        <li>Order extras from the same lot for repairs.</li>
        <li>Plan scaffolding, lintels, and flashing before the truck arrives.</li>
        <li>Stage sand and mortar mix so the crew isn't waiting on materials.</li>
      </ul>

      <h2>Mortar bags (QUIKRETE 1102)</h2>

      <h2>How many bricks per square foot?</h2>
      <p>Modular brick with a ⅜″ joint lands near <strong>6.86 bricks per sq ft</strong> (Glen-Gery planning figure). Standard brick faces run a bit lower (~6.55). Course height for modular with a ⅜″ joint is about <strong>2.625 in</strong> (2¼ + ⅜)—so an 8 ft wall is ceil(96 ÷ 2.625) = 37 courses before openings.</p>
      <div class="table-scroll">
      <table>
        <caption>Bricks per sq ft (⅜″ joint planning)</caption>
        <thead><tr><th>Unit</th><th>Face</th><th>Per sq ft</th><th>Course height</th></tr></thead>
        <tbody>
          <tr><td>Modular brick</td><td>7⅝ × 2¼ in</td><td>~6.86</td><td>~2.625 in</td></tr>
          <tr><td>Standard brick</td><td>8 × 2¼ in</td><td>~6.55</td><td>~2.625 in</td></tr>
          <tr><td>8×8×16 CMU</td><td>15⅝ × 7⅝ in</td><td>~1.13</td><td>~8 in module</td></tr>
        </tbody>
      </table>
      </div>

      <h2>How much mortar for 1,000 bricks?</h2>
      <p>QUIKRETE Mortar Mix No. 1102 lists up to <strong>37 standard bricks per 80 lb bag</strong>. For 1,000 bricks: 1,000 ÷ 37 ≈ 27.0 → plan about <strong>28 bags</strong> after you round up (waste and wider joints push higher). Specialty mortars print different coverage—read the bag you buy.</p>
      <p>QUIKRETE Mortar Mix No. 1102 lists up to <strong>37 standard bricks</strong> or <strong>13 standard 8×8×16 blocks</strong> per 80 lb bag. This calculator divides units-with-waste by those yields and rounds up. Joint width and specialty mixes change coverage—read the bag. Glen-Gery modular brick with a ⅜″ joint is about 6.86 bricks per square foot before course rounding.</p>
      <p>Segmental retaining-wall blocks stay on the <a href="/calculators/retaining-wall-calculator/">retaining wall calculator</a>. Rebar mats: <a href="/calculators/rebar-calculator/">rebar calculator</a>. Footings: <a href="/calculators/concrete-calculator/">concrete calculator</a>. Sand for mortar mixing is not the same takeoff as paver bedding—see the <a href="/calculators/sand-calculator/">sand calculator</a> only when you are ordering bulk sand by volume for another use.</p>

      <h2>Openings, bond patterns, and dye lots</h2>
      <p>Subtract door and window openings from the wall area (or shorten inputs) before you order. A 5% waste factor covers routine cuts; arches, soldier courses, and matching blends may need more. Order from one production run when color match matters—buying a few extras later can show a shade shift.</p>
      <p>Enter actual (specified) unit sizes, then add the joint you will tool. Nominal sizes already include one joint for modular layout—do not double-count by adding a joint on top of nominal dimensions. CMU mode counts standard concrete masonry units; segmental landscape wall blocks belong on the retaining wall calculator instead.</p>
      <h2>Scaffolding and mortar staging</h2>
      <p>Plan scaffolding, lintels, and flashing before the truck arrives. Stage sand and mortar mix so the crew is not waiting on materials mid-course. Mortar bags from QUIKRETE 1102 yields (up to 37 bricks or 13 blocks per 80 lb) are planning numbers—joint width and bedding style change coverage on the bag you buy.</p>

      <h2>Modular brick counts for common walls</h2>
      <p>At ~6.86 modular bricks per square foot (Glen-Gery with ⅜″ joints) before course rounding, a 10×8 ft face is about 80 sq ft → roughly 550 bricks before waste; the 20×8 default is 160 sq ft → 1,110 exact and 1,166 with 5% waste. Mortar at QUIKRETE 1102 yields (37 bricks per 80 lb bag) lands near 32 bags for that default wall.</p>
      <div class="table-scroll">
      <table>
        <caption>Modular brick planning (⅜″ joint, 5% waste)</caption>
        <thead><tr><th>Wall face</th><th>Sq ft</th><th>Exact (course method)</th><th>With 5%</th></tr></thead>
        <tbody>
          <tr><td>10×8</td><td>80</td><td>~555</td><td>~583</td></tr>
          <tr><td>20×8 (default)</td><td>160</td><td>1,110</td><td>1,166</td></tr>
          <tr><td>20×10</td><td>200</td><td>~1,370</td><td>~1,439</td></tr>
        </tbody>
      </table>
      </div>
      <p>CMU mode uses larger face modules—switch modes instead of forcing brick dimensions onto block. Retaining-wall landscape blocks stay on the retaining wall calculator.</p>

      <h2>Mortar joints and modular layout</h2>
      <p>Modular brick is designed so length and height plus a standard joint hit clean 4-inch and 8-inch modules. That is why Glen-Gery’s ~6.86 per square foot figure exists—it already assumes a ⅜″ joint on the actual 7⅝ × 2¼ face. If you tool a wider joint, units per square foot drop and mortar use climbs.</p>
      <p>Dry-lay a short mockup when the bond pattern is tricky. Soldier courses, rowlocks, and arched openings chew waste faster than a plain running bond. Order lintels and flashing with the brick so the wall is not standing open waiting on steel.</p>
      <p>When estimating CMU, remember grout and rebar in cells are separate takeoffs from face-unit counts. Bond beams and lintels need their own steel and concrete notes—use the rebar and concrete tools when those details appear on the drawing.</p>
      <p>Count openings carefully—one forgotten doorway is a full cube of brick you did not need to lift.</p>
      <p>Confirm actual face sizes on the brick you buy before locking the module inputs.</p>
      <p class="meta-row">Formulas are unit-tested TypeScript—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>
  `,
  'lumber-calculator': `
      <h2>How this lumber calculator works</h2>
      <p>It converts board counts into board feet and piece lists, then estimates <strong>board weight</strong> from the dressed cross-section and a softwood density preset. Grade and span still come from your plan or code—not from this page. For size-by-size charts, open the <a href="/guides/lumber-weight-chart/">lumber weight chart</a>.</p>
      <h2>The math</h2>
      <ul>
        <li><strong>Board feet per piece</strong> = (nominal T × nominal W × L_ft) ÷ 12</li>
        <li><strong>Total board feet</strong> = board feet per piece × piece count</li>
        <li><strong>Pieces from board feet</strong> = ceil(target board feet ÷ board feet per piece)</li>
        <li><strong>Linear feet</strong> = piece length × piece count</li>
        <li><strong>Weight</strong> = (actual T_in × actual W_in × L_ft × 12) ÷ 1728 × density_lb_per_cu_ft</li>
      </ul>
      <p>Board-foot pricing uses nominal sizes (a dressed 2×4 still tallies as 2×4). Weight uses the actual section—1½ × 3½ for a 2×4, 1½ × 5½ for a 2×6, 1½ × 7¼ for a 2×8, 3½ × 3½ for a 4×4. Hardwood mills sometimes use different tally rules—confirm with the seller.</p>
      <h2>Density presets (USDA Wood Handbook)</h2>
      <p>Kiln-dried planning density ≈ specific gravity × 62.4 × 1.12 (about 12% moisture). Presets:</p>
      <ul>
        <li><strong>SPF KD</strong> — SG ≈ 0.41 → ~28.7 lb/cu ft</li>
        <li><strong>Douglas fir-larch KD</strong> — SG ≈ 0.48 → ~33.5 lb/cu ft (handbook coast DF density is ~34)</li>
        <li><strong>Southern pine KD</strong> — SG ≈ 0.51 → ~35.6 lb/cu ft</li>
        <li><strong>Southern pine green / wet treated</strong> — handbook green loblolly ~53 lb/cu ft</li>
      </ul>
      <p>Moisture moves the needle. A stick that sat in the rain or came fresh off a treating plant won't match kiln-dried numbers. Treat every weight as a planning estimate.</p>
      <h2>Worked example: ten 2×4×8s (SPF KD)</h2>
      <p>Board feet each = (2 × 4 × 8) ÷ 12 = 5.33. Ten pieces = 53.3 board feet and 80 linear feet. Actual volume each = (1.5 × 3.5 × 8 × 12) ÷ 1728 ≈ 0.292 cu ft. At ~28.7 lb/cu ft that's about <strong>8.4 lb per stick</strong> (~1.05 lb/ft), or ~84 lb for the bundle. Switching to “pieces from board feet” with a 50 board-foot target returns 10 pieces (ceil(50 ÷ 5.33)).</p>
      <div class="table-scroll">
      <table>
        <caption>Common softwood board-foot values</caption>
        <thead><tr><th>Nominal size</th><th>8 ft</th><th>10 ft</th><th>12 ft</th></tr></thead>
        <tbody>
          <tr><td>2×4</td><td>5.33</td><td>6.67</td><td>8.00</td></tr>
          <tr><td>2×6</td><td>8.00</td><td>10.00</td><td>12.00</td></tr>
          <tr><td>2×8</td><td>10.67</td><td>13.33</td><td>16.00</td></tr>
          <tr><td>4×4</td><td>10.67</td><td>13.33</td><td>16.00</td></tr>
        </tbody>
      </table>
      </div>

      <h2>Dimensional lumber weight per linear foot</h2>

      <h2>What is the weight of one board?</h2>
      <p>Board weight (one stick) = dressed thickness × width × length × density. A kiln-dried SPF 2×4×8 is about <strong>8.4 lb</strong> (~1.05 lb/ft). Wet treated southern pine can land near <strong>15.5 lb</strong> for the same stamp. That “board weight calculator” question is this page—enter size, length, count, and density preset above, or open the <a href="/guides/lumber-weight-chart/">lumber weight chart</a> for per-board tables at 8 / 10 / 12 / 16 ft.</p>
      <p>Weight uses the dressed section × USDA Wood Handbook planning density—not nominal 2×4 volume. KD density ≈ SG × 62.4 × 1.12. Same figures as the <a href="/guides/lumber-weight-chart/">lumber weight chart</a>; use the calculator fields above for mixed lengths and piece counts.</p>
      <div class="table-scroll">
      <table>
        <caption>Dimensional Lumber Weight Table (Size × Species) — lb per linear foot, planning estimates</caption>
        <thead>
          <tr>
            <th>Size</th>
            <th>SPF KD</th>
            <th>Doug fir-larch KD</th>
            <th>Southern pine KD</th>
            <th>Dry PT mid (~37.5 pcf)</th>
            <th>Wet PT / SP green (~53 pcf)</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>2×4</td><td>1.05</td><td>1.22</td><td>1.30</td><td>1.37</td><td>1.93</td></tr>
          <tr><td>2×6</td><td>1.64</td><td>1.92</td><td>2.04</td><td>2.15</td><td>3.04</td></tr>
          <tr><td>2×8</td><td>2.17</td><td>2.53</td><td>2.69</td><td>2.83</td><td>4.00</td></tr>
          <tr><td>2×10</td><td>2.76</td><td>3.23</td><td>3.43</td><td>3.61</td><td>5.11</td></tr>
          <tr><td>2×12</td><td>3.36</td><td>3.92</td><td>4.17</td><td>4.39</td><td>6.21</td></tr>
          <tr><td>4×4</td><td>2.44</td><td>2.85</td><td>3.03</td><td>3.19</td><td>4.51</td></tr>
          <tr><td>6×6</td><td>6.03</td><td>7.04</td><td>7.48</td><td>7.88</td><td>11.13</td></tr>
        </tbody>
      </table>
      </div>
      <p>Multiply lb/ft by stick length for one piece (SPF KD 2×4×8 ≈ 8.4&nbsp;lb; wet PT 2×4×8 ≈ 15.5&nbsp;lb; wet PT 6×6×8 ≈ 89&nbsp;lb). Dry PT mid (~37.5&nbsp;lb/cu&nbsp;ft) is a planning midpoint inside a ~35–40 band for seasoned treated southern pine; wet / green uses handbook ~53&nbsp;lb/cu&nbsp;ft. Full wet-vs-dry stick charts: <a href="/guides/pressure-treated-lumber-weight/">pressure-treated lumber weight</a>. Softwood species tables: <a href="/guides/lumber-weight-chart/">lumber weight chart</a>.</p>
      <div class="takeaway"><strong>Key takeaway:</strong> Board feet price the wood; actual section × density estimates what you'll lift. Use the fields above for live numbers, the <a href="/guides/lumber-weight-chart/">weight chart</a> for SPF / Doug fir / southern pine, and the <a href="/guides/pressure-treated-lumber-weight/">PT wet vs dry chart</a> for treated stock.</div>
      <h2>Deck projects vs general takeoffs</h2>
      <p>This tool is the general board-foot / piece / weight converter. For a rectangular deck with joist spacing and board face width, use the <a href="/calculators/deck-material-calculator/">deck material calculator</a> and the size lists for a <a href="/guides/deck-material-list-10x10/">10×10</a>, <a href="/guides/deck-material-list-12x12/">12×12</a>, <a href="/guides/deck-material-list-12x16/">12×16</a>, <a href="/guides/deck-material-list-12x20/">12×20</a>, <a href="/guides/deck-material-list-16x16/">16×16</a>, or <a href="/guides/deck-material-list-16x24/">16×24</a> deck. Then convert odd leftover sizes here if the yard prices them by the board foot.</p>
      <h2>Common mistakes</h2>
      <ul>
        <li>Using dressed 1½ × 3½ inches for a 2×4 board-foot tally (undercounts).</li>
        <li>Using nominal 2×4 volume for weight (overstates what the stick really is).</li>
        <li>Mixing kiln-dried density with wet treated lumber when planning truck loads.</li>
        <li>Mixing meters and inches without converting length to feet for the formulas.</li>
      </ul>
      <h2>Limits (read before you order)</h2>
      <p><strong>Planning estimate only.</strong> Moisture content, grade, and species mix change weight. Check manufacturer specs and local code before structural use. Results assume identical rectangular pieces. The calculator doesn't design spans—check span tables and grade stamps.</p>
      <h2>Load-out checklist</h2>
      <ul>
        <li>List each size separately (2×4s and 2×6s don't share a useful rack line item).</li>
        <li>Note grade, species, and KD vs treated on the quote.</li>
        <li>Add a few extras for culls when appearance matters.</li>
        <li>Weigh truck capacity against total estimated pounds, not board feet alone.</li>
      </ul>
      <p>I'd rather overshoot by a little than stop mid-job for another store run.</p>
      <p class="meta-row">Formulas are unit-tested TypeScript—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>
  `,
  'rebar-calculator': `
      <h2>How this rebar calculator works</h2>
      <p>Enter slab length, width, on-center spacing, bar size, stick length, and waste. The tool counts bars each way, total linear feet, stock sticks, and an estimated weight from common CRSI unit weights. It does <em>not</em> size structural reinforcement—confirm spacing, cover, and bar size with drawings and local code. For concrete volume and bags, use the <a href="/calculators/concrete-calculator/">concrete calculator</a> (and the <a href="/guides/concrete-for-10x10-slab/">10×10 slab guide</a>).</p>
      <h2>The math</h2>
      <ul>
        <li><strong>Bars along length</strong> = floor((width × 12) ÷ spacing_in) + 1 (each bar is <em>length</em> long)</li>
        <li><strong>Bars along width</strong> = floor((length × 12) ÷ spacing_in) + 1 (each bar is <em>width</em> long)</li>
        <li><strong>Linear feet</strong> = bars_along_length × length + bars_along_width × width</li>
        <li><strong>Sticks</strong> = ceil(linear_feet × (1 + waste) ÷ stick_length)</li>
      </ul>
      <p>Equal spacing each way builds a rectangular grid. Lap splices, hooked bars, and chairs consume extra steel—the waste percent is the place to capture that when the detail isn't fully drawn.</p>
      <h2>Worked example: 20×20 slab at 18&quot; o.c.</h2>
      <p>Across 20 ft (240 in) at 18 in spacing: floor(240÷18)+1 = 14 bars each way. Linear feet = 14×20 + 14×20 = 560 ft. With 10% waste → 616 ft. In 20 ft sticks: ceil(616÷20) = 31 sticks. Using #4 at 0.668 lb/ft ≈ 411 lb after waste.</p>
      <div class="table-scroll">
      <table>
        <caption>Common residential planning ranges (confirm with code/drawings)</caption>
        <thead><tr><th>Use</th><th>Typical bar</th><th>Typical spacing</th></tr></thead>
        <tbody>
          <tr><td>Patio / light pad</td><td>#3 or #4</td><td>18 in o.c.</td></tr>
          <tr><td>Driveway / garage</td><td>#4</td><td>12–18 in o.c.</td></tr>
          <tr><td>ACI max shrinkage/temp (many slabs)</td><td>—</td><td>≤ lesser of 5× thickness or 18 in</td></tr>
        </tbody>
      </table>
      </div>
      <div class="takeaway"><strong>Key takeaway:</strong> Count bars each way from spacing, sum linear feet, then convert to sticks with waste. Pair this page with the concrete volume calculator—don't invent a second slab-volume tool.</div>
      <h2>Cover, chairs, and mesh</h2>
      <p>Rebar on the dirt does nothing for crack control. Use chairs or dobies so the mat sits near mid-depth (or as detailed). Some light residential slabs use welded-wire mesh instead of bar; this calculator is for bar grids. Footing cages and wall mats need different layouts than a slab mat—start from the structural detail when you have one.</p>
      <h2>Mistakes I see a lot</h2>
      <ul>
        <li>Ordering concrete yards here—use the <a href="/calculators/concrete-calculator/">slab concrete calculator</a> instead.</li>
        <li>Ignoring laps: a continuous mat needs splice length (often about 40 bar diameters unless the detail says otherwise).</li>
        <li>Using center-to-center spacing as edge-to-edge clear spacing.</li>
        <li>Skipping waste on odd-shaped pours with many cuts.</li>
      </ul>
      <h2>Assumptions and limits</h2>
      <p><strong>Planning estimate only.</strong> Check manufacturer specs and local code (and the structural detail) before you order steel. Results assume a single rectangular mat with uniform spacing and full-length bars cut from stock sticks. They aren't a substitute for engineered reinforcement schedules. Local amendments may require fiber, mesh, or tighter spacing than the defaults.</p>
      <h2>Before you buy</h2>
      <ul>
        <li>Match bar grade (usually Grade 60) and size to the detail.</li>
        <li>Buy chairs, tie wire, and cutters with the sticks.</li>
        <li>Confirm stick length the yard stocks (20 ft vs 40 ft) before converting counts.</li>
        <li>Pour day: keep the mat supported so it doesn't get walked into the subgrade.</li>
      </ul>

      <h2>Bar weights and cover</h2>
      <p>Common ASTM planning weights: #3 ≈ 0.376 lb/ft; #4 ≈ 0.668 lb/ft. The 20×20 slab at 18″ o.c. default needs 14 bars each way (560 ft); with 10% waste ≈ 616 ft → 31 of the 20 ft sticks; at #4 ≈ 411.5 lb after waste. Keep the mat on chairs near mid-depth—rebar on the dirt does nothing for crack control.</p>
      <p>Pair with the <a href="/calculators/concrete-calculator/">concrete calculator</a> for yards/bags, <a href="/calculators/concrete-slab-cost-calculator/">slab cost</a> for quotes, <a href="/calculators/concrete-footing-calculator/">footing calculator</a> for strips, and guides for <a href="/guides/concrete-slab-thickness/">slab thickness</a> / <a href="/guides/concrete-for-10x10-slab/">10×10 slab</a>.</p>

      <h2>Laps, chairs, and stick lengths</h2>
      <p>A continuous mat needs splice length (often about 40 bar diameters unless the detail says otherwise). Capture laps in the waste percent when the drawing is not fully dimensioned. Confirm whether the yard stocks 20 ft or 40 ft sticks before converting linear feet to piece counts—wrong stick length is a common oversell.</p>
      <p>Buy chairs, tie wire, and cutters with the steel. On pour day, keep the mat supported so it does not get walked into the subgrade. Some light residential slabs use welded-wire mesh instead of bar; this calculator is for bar grids. Footing cages and wall mats need different layouts than a slab mat—start from the structural detail when you have one.</p>
      <h2>Spacing context (not a design)</h2>
      <p>Many residential pads use #3 or #4 at 12–18 inches on center. ACI 318 caps shrinkage/temperature spacing at the lesser of 5× thickness or 18 inches for many slabs—confirm edition and local amendments. University extension notes sometimes mention #4 at 18 in each way or mesh as examples; they are not a substitute for your drawing.</p>

      <h2>Sticks and weight for common slabs</h2>
      <p>Bars each way = floor((span_inches) ÷ spacing) + 1. A 10×10 slab at 18″ o.c. needs 7 bars each way (140 ft) before waste; the 20×20 default needs 14 each way (560 ft). With 10% waste and 20 ft sticks, 20×20 plans about 31 sticks. At #4 (0.668 lb/ft), 560 ft is about 374 lb before waste and about 412 lb after.</p>
      <div class="table-scroll">
      <table>
        <caption>Rectangular mats at 18″ o.c. (before waste)</caption>
        <thead><tr><th>Slab</th><th>Bars each way</th><th>Linear ft</th><th>#4 lb approx.</th></tr></thead>
        <tbody>
          <tr><td>10×10</td><td>7</td><td>140</td><td>~93</td></tr>
          <tr><td>12×12</td><td>9</td><td>216</td><td>~144</td></tr>
          <tr><td>20×20</td><td>14</td><td>560</td><td>~374</td></tr>
          <tr><td>30×40</td><td>27 along 30 ft + 21 along 40 ft</td><td>1,650</td><td>~1,102</td></tr>
        </tbody>
      </table>
      </div>
      <p>A 30×40 mat at 18″ o.c. needs floor(480÷18)+1 = 27 bars at 30 ft and floor(360÷18)+1 = 21 bars at 40 ft (1,650 lin ft before waste). Confirm stick length at the yard (20 vs 40 ft) before converting. Capture laps in waste when the detail is incomplete. Pair steel with concrete volume on the slab calculator.</p>

      <h2>Tie wire, chairs, and pour-day habits</h2>
      <p>A beautiful stick count still fails if the mat ends up in the dirt. Set chairs or dobies so the grid sits near mid-depth (or as detailed). Tie intersections firmly enough that walking the mats does not rack them out of square. Keep spare ties and a cutter on the pour—running out mid-slab is a bad time to send someone to the store.</p>
      <p>Epoxy-coated bar needs careful handling so the coating is not wrecked before it is cast. Confirm any coating surcharge and bend schedules with the supplier when the detail calls for hooks or stirrups beyond a flat mat.</p>
      <p>If the slab has thickened edges or interior beams, those bars are not in the simple each-way mat—add them from the detail after this grid estimate. Do not pretend a patio mat schedule covers a grade-beam cage.</p>
      <p class="meta-row">Formulas are unit-tested TypeScript—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>
  `,
  'concrete-slab-cost-calculator': `
      <div class="takeaway"><strong>Worked cost example (10×10×4&quot; patio):</strong> Volume = 10 × 10 × (4÷12) = 33.33 cu ft ≈ <strong>1.23 cu yd</strong> before waste → <strong>~1.36 cu yd</strong> / <strong>62 × 80 lb bags</strong> after 10% waste. At the form’s labeled example ready-mix rate of <strong>$160/cu yd</strong> (materials only, $0 add-ons), total ≈ <strong>$217</strong> (~$2.17/sq ft). Swap $160 for your plant ticket—or switch to bag mode and multiply 62 by your shelf price.</div>

      <h2>Typical US ready-mix cost ranges (labeled planning bands)</h2>
      <p><strong>Estimates vary by market, mix strength, trucking distance, and short-load fees.</strong> These figures are published national planning ranges—not a bid for your address. Always paste your plant quote into the calculator fields below.</p>
      <div class="table-scroll">
      <table>
        <caption>Cited typical US ready-mix material ranges (confirm with your plant)</caption>
        <thead>
          <tr><th>Metric</th><th>Typical range</th><th>Source / note</th></tr>
        </thead>
        <tbody>
          <tr><td>Ready-mix per cubic yard</td><td>about <strong>$160–$195 / cu yd</strong></td><td>Concrete Network national band (2026 reporting; 2025 average near $180/yd cited there)</td></tr>
          <tr><td>Materials-only $/sq ft at 4 in</td><td>about <strong>$2.00–$2.40 / sq ft</strong> at $160–$195/yd (0% waste)</td><td>Coverage ≈ 81 sq ft per cu yd at 4 in → $/sq ft ≈ ($/yd) ÷ 81</td></tr>
          <tr><td>Materials-only $/sq ft at 6 in</td><td>about <strong>$3.00–$3.60 / sq ft</strong> at $160–$195/yd (0% waste)</td><td>Coverage = 54 sq ft per cu yd at 6 in</td></tr>
        </tbody>
      </table>
      </div>
      <p>Short-load and delivery fees often dominate small patio tickets—ask the plant for minimum yards and fees before comparing bags. Bagged 60/80 lb shelf prices vary by store; run bag mode with the tag on the pallet you will buy.</p>
      <div class="takeaway"><strong>Key takeaway:</strong> Use the ranges above only to sanity-check a quote. The calculator total is only as good as the $/yd or $/bag you enter, plus any add-ons you paste in.</div>

      <h2>2026 Concrete Slab Cost-by-Size Table</h2>
      <p><strong>Labeled planning bands only—not bids and not market quotes.</strong> Materials-only planning often lands near <strong>~$2.50–$4.50 per sq&nbsp;ft</strong>; installed contractor quotes commonly run about <strong>~$7–$13 per sq&nbsp;ft</strong>. The calculator below uses the $/yd or $/bag <em>you</em> enter (plus optional add-ons)—overwrite any labeled example rates with your plant ticket.</p>
      <div class="table-scroll">
      <table>
        <caption>2026 Concrete Slab Cost-by-Size Table (materials-only ~$2.50–$4.50/sq ft · installed ~$7–$13/sq ft)</caption>
        <thead>
          <tr>
            <th>Size</th>
            <th>Area</th>
            <th>Thickness</th>
            <th>Cu yd (before waste)</th>
            <th>Materials-only band</th>
            <th>Installed band</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>10×10</td><td>100 sq ft</td><td>4&quot;</td><td>~1.23</td><td>~$250–$450</td><td>~$700–$1,300</td></tr>
          <tr><td>10×10</td><td>100 sq ft</td><td>6&quot;</td><td>~1.85</td><td>~$250–$450*</td><td>~$700–$1,300*</td></tr>
          <tr><td>12×12</td><td>144 sq ft</td><td>4&quot;</td><td>~1.78</td><td>~$360–$650</td><td>~$1,010–$1,870</td></tr>
          <tr><td>12×12</td><td>144 sq ft</td><td>6&quot;</td><td>~2.67</td><td>~$360–$650*</td><td>~$1,010–$1,870*</td></tr>
          <tr><td>12×20</td><td>240 sq ft</td><td>4&quot;</td><td>~2.96</td><td>~$600–$1,080</td><td>~$1,680–$3,120</td></tr>
          <tr><td>12×20</td><td>240 sq ft</td><td>6&quot;</td><td>~4.44</td><td>~$600–$1,080*</td><td>~$1,680–$3,120*</td></tr>
          <tr><td>20×20</td><td>400 sq ft</td><td>4&quot;</td><td>~4.94</td><td>~$1,000–$1,800</td><td>~$2,800–$5,200</td></tr>
          <tr><td>20×20</td><td>400 sq ft</td><td>6&quot;</td><td>~7.41</td><td>~$1,000–$1,800*</td><td>~$2,800–$5,200*</td></tr>
        </tbody>
      </table>
      </div>
      <p>*Same $/sq&nbsp;ft planning bands applied to area for a quick envelope; thicker slabs use more concrete, so real materials tickets rise with yards—paste your $/yd into the calculator rather than trusting the envelope alone. Volume rows match YardTally slab math (L×W×thickness÷12÷27) before waste.</p>
      <ul>
        <li><strong>Short-load fees</strong> often dominate small patio tickets—ask the plant for minimum yards before comparing bags vs truck.</li>
        <li><strong>Pumping</strong> around a fence or house can cost more than the extra concrete on the load.</li>
        <li><strong>Site prep</strong> (excavation, haul-off, compacted gravel base) is usually a separate line—estimate base with the <a href="/calculators/gravel-calculator/">gravel calculator</a>, then paste the quote into add-ons.</li>
      </ul>
      <p>Size-specific bag charts: <a href="/guides/concrete-for-10x10-slab/">10×10</a>, <a href="/guides/concrete-for-12x12-slab/">12×12</a>, <a href="/guides/concrete-for-12x20-slab/">12×20</a>, <a href="/guides/concrete-for-20x20-slab/">20×20</a>.</p>

      <h2>What this slab cost calculator does</h2>
      <p>It prices a rectangular slab from dimensions you already trust. Volume comes first—same length × width × thickness math as the <a href="/calculators/concrete-calculator/">concrete calculator</a>—then the tool multiplies by the ready-mix or bag price <em>you</em> type in. Optional add-ons (gravel base, rebar or mesh, forms, delivery / short-load fee, labor per sq ft) are blank dollar fields so you can paste quotes without pretending YardTally knows your market.</p>
      <p>The starter ready-mix and bag numbers in the form are labeled examples (often near $160/yd). Swap them for the plant ticket or store shelf tag before you treat the total as a budget. I would not email a contractor a screenshot of example defaults and call it a bid.</p>
      <h2>How the dollars are calculated</h2>
      <p>Volume with waste (cu ft) = length × width × (thickness in feet) × (1 + waste%). Cubic yards = that volume ÷ 27. Ready-mix material cost = yards × your $/yd (or m³ × your $/m³ in metric). Bagged material cost = ceil(cu ft ÷ bag yield) × your bag price, using the same planning yields as the volume tool (about 0.30 / 0.45 / 0.60 cu ft for 40 / 60 / 80 lb standard mixes—confirm the bag).</p>
      <p>Add-ons sum as: gravel quote + steel quote + forms quote + delivery/short-load fee + (labor $/sq ft × slab area). Total ÷ area gives cost per square foot for the numbers you entered. Leave any add-on at $0 if you are only comparing concrete material.</p>
      <h2>Worked example: 10×10 patio at 4 inches</h2>
      <p>Raw volume is 10 × 10 × (4÷12) = 33.33 cu ft ≈ 1.23 cu yd. With the default 10% waste that becomes about 36.7 cu ft / 1.36 cu yd—same bag path as the <a href="/guides/concrete-for-10x10-slab/">10×10 slab guide</a> (roughly sixty-two 80 lb bags). If you leave the example ready-mix price at $160 per cubic yard and keep add-ons at $0, material and total both land near $217, or about $2.17 per sq ft. Change the $160 to your plant quote and the total moves with it. Flip “Buy as” to bags, type your shelf price, and the material line switches to bag count × price instead.</p>
      <div class="table-scroll">
      <table>
        <caption>Same 10×10×4&quot; slab — what changes when you switch purchase mode</caption>
        <thead><tr><th>Mode</th><th>Quantity (after 10% waste)</th><th>What you multiply</th></tr></thead>
        <tbody>
          <tr><td>Ready-mix</td><td>~1.36 cu yd</td><td>Your $/cu yd (plus short-load if the plant charges one)</td></tr>
          <tr><td>80 lb bags</td><td>62 bags</td><td>Your $/bag (labor to mix is separate)</td></tr>
          <tr><td>60 lb bags</td><td>82 bags</td><td>Your $/bag</td></tr>
        </tbody>
      </table>
      </div>
      <div class="takeaway"><strong>Key takeaway:</strong> Volume is fixed by geometry; cost is only as good as the prices you paste in. Treat every dollar field as a quote placeholder, not a national average.</div>
      <h2>Cost per square foot by slab thickness (materials only)</h2>

      <h2>How much does a concrete patio cost per sq ft?</h2>
      <p>Materials-only patio cost per square foot ≈ (your ready-mix $/cu yd) ÷ coverage. At 4 inches, one yard covers about 81 sq ft, so $160/yd ≈ $1.98/sq ft before waste—the labeled example rate on this page, not a city bid. Add gravel, steel, forms, delivery, and labor in the fields above for an all-in patio cost per sq ft from <em>your</em> quotes.</p>
      <p>Thickness changes how far one cubic yard stretches. At a uniform thickness, coverage ≈ 27 ÷ (thickness_in ÷ 12) square feet per cubic yard before waste. Material $/sq ft ≈ (your $/cu yd) ÷ that coverage. The table uses the form’s <em>labeled example</em> ready-mix rate of <strong>$160 per cubic yard</strong> with <strong>0% waste and $0 add-ons</strong> so you can see the thickness effect alone—replace $160 with your plant quote before you budget.</p>
      <div class="table-scroll">
      <table>
        <caption>Example materials-only $/sq ft at $160/cu yd (labeled example rate—not a market survey)</caption>
        <thead>
          <tr><th>Thickness</th><th>Sq ft per cu yd</th><th>Example $/sq ft (materials)</th><th>10×10 materials example</th></tr>
        </thead>
        <tbody>
          <tr><td>3.5 in</td><td>~92.6</td><td>~$1.73</td><td>~$173</td></tr>
          <tr><td>4 in</td><td>81.0</td><td>~$1.98</td><td>~$198</td></tr>
          <tr><td>5 in</td><td>64.8</td><td>~$2.47</td><td>~$247</td></tr>
          <tr><td>6 in</td><td>54.0</td><td>~$2.96</td><td>~$296</td></tr>
        </tbody>
      </table>
      </div>
      <p>Add 10% waste and the 10×10×4&quot; materials line moves from ~$198 toward the ~$217 worked example above. Gravel, steel, forms, delivery, and labor stack on top—paste those quotes into the add-on fields rather than guessing a “typical” all-in patio price from the internet.</p>
      <h2>How to turn a quote into a budget (after the cited ranges)</h2>
      <p>The $160–$195/yd band above is a published national planning range, not a regional market table. Tickets still move with cement price, trucking distance, PSI, minimum load, and short-load fees. Use this workflow:</p>
      <ol>
        <li>Call two batch plants for today’s $/cu yd, minimum yards, and short-load / delivery fees.</li>
        <li>Paste the better (or more reliable) ticket into ready-mix mode above—overwrite the labeled example.</li>
        <li>If you’re comparing bags, walk a store aisle for 60/80 lb shelf prices and switch purchase mode.</li>
        <li>Compare the calculator’s cost per sq ft for the same footprint at 4&quot; vs 5&quot; vs 6&quot; so thickness—not folklore—drives the budget delta.</li>
      </ol>
      <p>Treat any unsourced “patio cost per square foot in your city” blog figure as entertainment until it matches a written quote for your address. The differentiator here is volume math + your prices + QUIKRETE/Sakrete bag yields—not invented city rates.</p>
      <h2>When ready-mix wins vs bags</h2>
      <p>Bags are fine for a small pad you can mix in batches. Past about one cubic yard—or any pour that must stay continuous across a patio—most people price a short-load truck even when the yardage looks “small.” Short-load fees often hurt more than the extra concrete on the ticket; I round up to the next quarter yard when the plant bills that way. Run both modes here with your real numbers before you decide.</p>
      <p>Need a volume-only check without money fields? Stay on the <a href="/calculators/concrete-calculator/">yards &amp; bags calculator</a>. Solid poured stairs are a different shape—use the <a href="/calculators/concrete-steps-calculator/">concrete steps calculator</a>. Coverage planning is in <a href="/guides/how-much-concrete-do-i-need/">how much concrete do I need</a>; thickness norms in <a href="/guides/concrete-slab-thickness/">concrete slab thickness</a>. Strip footings are a different shape—use the <a href="/calculators/concrete-footing-calculator/">concrete footing calculator</a>. Bag charts without pricing live in <a href="/guides/how-many-bags-of-concrete/">how many bags of concrete</a>.</p>
      <h2>Pricing the add-ons without guessing</h2>
      <p>Gravel base is a separate order. Measure base depth, convert with the <a href="/calculators/gravel-calculator/">gravel calculator</a>, then paste the yard’s ton or yard quote into the gravel field. Steel can be rebar sticks (see the <a href="/calculators/rebar-calculator/">rebar calculator</a>) or welded-wire mesh from a lumber yard—enter the cash total, not a made-up $/sq ft “industry rate.” Forms are usually 2× lumber you already price per board foot. Delivery and short-load fees come straight off the batch plant’s quote sheet. Labor per sq ft is optional; use it only if you are comparing DIY vs hired finishing, and use <em>your</em> rate.</p>
      <h2>Common mistakes</h2>
      <ul>
        <li>Leaving example $/yd or $/bag in place and sharing the total as if it were a local bid.</li>
        <li>Forgetting the short-load fee that turns a “cheap” small truck into the expensive option.</li>
        <li>Pricing concrete but omitting base stone, then wondering why the job ran over.</li>
        <li>Mixing inches and feet in thickness (4 must mean 4 inches, not 4 feet).</li>
        <li>Using this rectangular cost tool for fence post holes or Sonotubes—those shapes need their own volume calculators first.</li>
      </ul>
      <h2>Assumptions and limits</h2>
      <p><strong>Planning estimate only.</strong> This page does not publish market prices, does not design slab thickness or reinforcement, and does not include tax, permits, pump trucks, color, or stamped finishes unless you fold those dollars into an add-on field yourself. Results assume a single rectangle with uniform thickness. Real pads have thickened edges, steps, and odd corners—price those extras after you sketch them.</p>
      <h2>Shopping checklist</h2>
      <ul>
        <li>Lock length, width, and thickness; run volume on the concrete calculator if you want a second check.</li>
        <li>Call the plant for $/yd, minimum load, and short-load/delivery fees; paste them above.</li>
        <li>Or walk the bag aisle, note size and shelf price, and switch to bag mode.</li>
        <li>Add gravel, steel, forms, and labor only after you have written quotes—not memory.</li>
        <li>Compare cost per sq ft when sizing two pad options, not just the raw total.</li>
      </ul>
      <p class="meta-row">Formulas are unit-tested TypeScript—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>
  `,
  'shed-materials-calculator': `
      <h2>What this shed materials calculator counts</h2>
      <p>It is a rectangular shopping takeoff for wall studs, plate stock, and 4×8 sheathing—not a set of construction plans. Enter floor length and width, wall height, stud spacing, roof pitch (X-in-12), and sheathing waste. The model returns floor area, a planning stud count, plate linear feet (sill + double top), wall sheets, roof area with a pitch factor, and roof sheets.</p>
      <p>It does not size rafters, trusses, headers, ridge beams, snow or wind load, or door/window king and jack studs. Confirm spans with current AWC tables or an engineer and follow local permits before you build.</p>

      <h2>How the planning math works</h2>
      <ul>
        <li><strong>Floor area</strong> = length × width.</li>
        <li><strong>Perimeter</strong> = 2 × (L + W).</li>
        <li><strong>Wall studs</strong> ≈ ceil(perimeter ÷ stud spacing) + 4 corner studs.</li>
        <li><strong>Plates</strong> = 3 × perimeter (bottom + double top).</li>
        <li><strong>Wall sheathing sheets</strong> = ceil(perimeter × height × (1 + waste%) ÷ 32) for 4×8 panels.</li>
        <li><strong>Roof area</strong> = floor area × √(1 + (rise/12)²); sheets use the same 32 sq ft panel math with waste.</li>
      </ul>

      <h2>Worked example: 12×10×8 at 16 in O.C. and 4/12</h2>
      <p>Floor = 120 sq ft. Perimeter = 44 ft. Studs ≈ ceil(44 ÷ 1.333) + 4 = <strong>37</strong>. Plates = 132 lin ft. Wall area = 352 sq ft → with 10% waste ≈ 387 sq ft → <strong>13</strong> wall sheets. Roof factor at 4/12 ≈ 1.054 → roof ≈ 126.5 sq ft → <strong>5</strong> roof sheets after waste. Those numbers match the calculator defaults on this page.</p>
      <div class="takeaway"><strong>Key takeaway:</strong> Use this for a lumber-yard shopping list. Openings, rafters, and the slab still need their own takeoffs.</div>

      <h2>What to buy next</h2>
      <p>Convert odd leftover lengths with the <a href="/calculators/lumber-calculator/">lumber calculator</a> and check stick weight on the <a href="/guides/lumber-weight-chart/">lumber weight chart</a>. Measure pitch safely with <a href="/guides/how-to-measure-roof-pitch/">how to measure roof pitch</a>, then order asphalt with the <a href="/calculators/roofing-shingles-calculator/">roofing shingles calculator</a> and <a href="/guides/how-to-estimate-roofing-shingles/">shingles estimate guide</a>. Size a pad with the <a href="/calculators/concrete-calculator/">concrete calculator</a> or the <a href="/guides/concrete-for-10x10-slab/">10×10 slab guide</a>. Exterior paint gallons: <a href="/calculators/paint-calculator/">paint calculator</a>. Deck-style platforms use the <a href="/calculators/deck-material-calculator/">deck material calculator</a> instead of this stud model.</p>

      <h2>Common mistakes</h2>
      <ul>
        <li>Treating the stud count as a complete wall framing package (openings need extra kings/jacks).</li>
        <li>Skipping rafter or truss lumber because sheathing sheets looked “complete.”</li>
        <li>Using plan area as roof area on a steep pitch.</li>
        <li>Ordering a slab from memory instead of L×W×thickness math.</li>
      </ul>

      <h2>Assumptions and limits</h2>
      <p><strong>Planning estimate only.</strong> Defaults assume a simple rectangle, uniform wall height, 16 in O.C. studs, 4/12 pitch, and 4×8 sheathing. Real sheds add doors, windows, vents, overhangs, and site-specific foundations. Metric mode accepts meters for floor and wall height and centimeters for stud spacing.</p>
      <h2>Shopping checklist</h2>
      <ul>
        <li>Lock exterior dimensions and wall height; sketch door and window openings.</li>
        <li>Run this tool for studs, plates, and sheets; add opening framing by hand.</li>
        <li>Size rafters/trusses from span tables; estimate shingles separately.</li>
        <li>Price the pad or piers with the concrete tools before delivery day.</li>
      </ul>

      <h2>Openings, rafters, and the pad</h2>
      <p>Door and window openings still need king/jack studs—add those after you sketch openings. Rafters/trusses are not in the stud count; size them from span tables. Roof area uses the pitch factor √(1+(rise/12)²)—default 4/12 ≈ 1.054. Shingles: <a href="/calculators/roofing-shingles-calculator/">roofing shingles calculator</a>. Pitch help: <a href="/calculators/roof-pitch-calculator/">roof pitch</a> / <a href="/guides/how-to-measure-roof-pitch/">measure pitch</a>. Pad: <a href="/calculators/concrete-calculator/">concrete</a> / <a href="/guides/concrete-for-10x10-slab/">10×10 slab guide</a>. Odd lengths: <a href="/calculators/lumber-calculator/">lumber</a> / <a href="/guides/lumber-weight-chart/">weight chart</a>. Platforms: <a href="/calculators/deck-material-calculator/">deck materials</a>.</p>

      <h2>Stud spacing, plates, and sheathing math</h2>
      <p>The planning model uses ceil(perimeter ÷ stud spacing) + 4 corner studs, plates at 3 × perimeter (sill + double top), and 4×8 sheets at 32 sq ft each with your waste percent. Defaults for a 12×10×8 shed at 16 in O.C. and 4/12 pitch: 37 wall studs, 132 lin ft plates, 13 wall sheets, 5 roof sheets after waste. Those numbers match the live defaults on this page.</p>
      <p>Treated sill details, splices, and headers add length beyond the simple plate formula. Door and window openings need king and jack studs you must add by hand after sketching rough openings. This is a lumber-yard shopping list, not a permit set.</p>
      <h2>Roof pitch factor on a shed</h2>
      <p>Roof area = floor area × √(1+(rise/12)²). At 4/12 the factor is about 1.054; at 6/12 about 1.118. Using plan area as roof area on a steeper pitch under-orders sheathing and shingles. After you know roof area, finish asphalt squares on the roofing shingles calculator.</p>

      <h2>Sheathing sheet counts by footprint</h2>
      <p>Wall sheets = ceil(perimeter × wall_height × (1+waste%) ÷ 32). Roof sheets use floor area × pitch factor with the same 32 sq ft panel math. The 12×10×8 default at 16″ O.C. and 4/12 with 10% waste returns 13 wall sheets and 5 roof sheets alongside 37 studs and 132 lin ft of plates.</p>
      <div class="table-scroll">
      <table>
        <caption>Planning studs @ 16″ O.C. (ceil(perim÷1.333)+4)</caption>
        <thead><tr><th>Footprint</th><th>Perimeter</th><th>~Studs</th><th>Plates lin ft</th></tr></thead>
        <tbody>
          <tr><td>8×10</td><td>36</td><td>31</td><td>108</td></tr>
          <tr><td>10×12</td><td>44</td><td>37</td><td>132</td></tr>
          <tr><td>12×16</td><td>56</td><td>46</td><td>168</td></tr>
        </tbody>
      </table>
      </div>
      <p>Add king/jack studs for openings by hand. Size rafters from span tables. Finish roofing squares on the shingles calculator after you apply the pitch factor to roof area.</p>

      <h2>Door headers and treated sills</h2>
      <p>A 3068 door rough opening is not “just leave a hole in the stud count.” Add king studs, jack studs, and a header sized for the span and load. The planning stud formula on this page does not invent those pieces—sketch the opening and add them to the lumber list before you check out.</p>
      <p>Bottom plates on concrete often need treated lumber and sill seal. That can change species and price even when linear feet match the 3× perimeter estimate. Confirm anchor bolt layout with the pad details from the concrete calculator so the shed walls land on fasteners that actually exist.</p>
      <p>OSB versus plywood sheathing can change sheet count slightly if you switch panel size, but most DIY sheds still shop 4×8 panels—keep waste high enough for cuts around openings and roof rake edges.</p>
      <p>Recheck stud spacing against your plans before cutting a full wall of cripples and kings for openings.</p>
      <p class="meta-row">Formulas are unit-tested TypeScript—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>
  `,
  'french-drain-gravel-calculator': `
      <h2>How the French drain gravel math works</h2>
      <p>Start with the trench box: length × width × depth. Convert everything to feet first so a 12&nbsp;in × 18&nbsp;in section is 1&nbsp;ft × 1.5&nbsp;ft. Subtract the perforated pipe cylinder (π × radius² × length) so you are not paying for rock that the pipe displaces. Divide cubic feet by 27 for yards. Tons = yards × (your density lb/yd³ ÷ 2,000). I default density to about 2,700&nbsp;lb/yd³—the same mid crushed-stone figure as the <a href="/calculators/gravel-calculator/">gravel calculator</a>. Wet loads and different rock types swing that number, so ask the yard.</p>
      <p>Fabric area is the wrap sheet: trench length × (width + 2 × depth + overlap). That is the burrito fold—bottom, both walls, plus the fold-over you enter. Pipe length matches trench length; buy a little extra for fittings and the outlet run if your layout needs them.</p>

      <h2>What size trench and pipe should I use?</h2>

      <h2>Is pea gravel OK in a French drain?</h2>
      <p>Usually no for the structural drain rock. French drains want clean, open-graded washed stone so water can move through voids—LSU AgCenter and similar residential sheets describe washed gravel around a perforated pipe, not dense-grade fines. Rounded pea gravel can migrate and doesn’t lock; keep it for decorative beds. Size trench stone here after subtracting pipe volume, and read material intuition in <a href="/guides/gravel-types-for-driveways/">gravel types for driveways</a>.</p>
      <p>This calculator does not pick hydraulics for you. LSU AgCenter describes residential French drains as trenches about 12–18&nbsp;inches wide and 18–24&nbsp;inches deep with a typically 4&nbsp;inch perforated pipe in washed gravel, often lined with geotextile. Norfolk’s stormwater sheet uses a similar minimum (about 12&nbsp;in wide by 18–24&nbsp;in deep) and calls for non-woven fabric. Those are planning ranges, not a design stamp. Soft soils, foundation work, and municipal discharge rules change the detail. Call 811 before you dig.</p>

      <h2>Worked example (40 ft run)</h2>
      <p>Defaults on this page: 40&nbsp;ft long, 12&nbsp;in wide, 18&nbsp;in deep, 4&nbsp;in pipe, 12&nbsp;in fabric overlap, 10% waste, 2,700&nbsp;lb/yd³.</p>
      <ul>
        <li>Trench volume: 40 × 1 × 1.5 = 60&nbsp;cu&nbsp;ft.</li>
        <li>Pipe volume: π × (2/12)² × 40 ≈ 3.49&nbsp;cu&nbsp;ft.</li>
        <li>Gravel before waste: ≈56.5&nbsp;cu&nbsp;ft. With 10%: ≈62.2&nbsp;cu&nbsp;ft ≈ <strong>2.30&nbsp;cu&nbsp;yd</strong>.</li>
        <li>Tons at 2,700&nbsp;lb/yd³: ≈ <strong>3.11&nbsp;tons</strong>.</li>
        <li>Fabric width: 1 + 2×1.5 + 1 = 5&nbsp;ft → <strong>200&nbsp;sq&nbsp;ft</strong> of cloth. Pipe: <strong>40&nbsp;ft</strong>.</li>
      </ul>
      <p>I'd round the rock order up to the next quarter yard or the yard’s delivery minimum—short loads cost more than the spare stone. Keep clean drain rock for the trench; crusher-run fines belong in driveway bases, not inside a French drain that needs open voids. Material intuition for angular vs rounded stone is in the <a href="/guides/gravel-types-for-driveways/">gravel types for driveways</a> guide; use washed drain rock here even when the driveway guide talks about dense grade.</p>
      <div class="takeaway"><strong>Key takeaway:</strong> Order gravel after subtracting pipe volume, convert to tons with the yard’s density, and buy fabric wide enough to wrap bottom, walls, and fold-over.</div>

      <h2>Slope, outlet, and fabric tips</h2>
      <p>Gravity has to win. Extension notes often target roughly 0.5–1% slope toward a legal daylight or storm connection (WSU’s drainage sheet uses that band). Flat runs silt up. Point perforations down on solid wall pipe with holes, keep socked corrugated pipe continuous, and do not crush the line with heavy equipment after backfill. Fold fabric over the gravel before any soil cap so fines do not migrate into the voids.</p>
      <p>Retaining-wall drain rock behind blocks is a cousin assembly with different trench rules—compare the <a href="/calculators/retaining-wall-calculator/">retaining wall calculator</a> and <a href="/guides/retaining-wall-blocks-and-base/">blocks and base guide</a> when you are holding soil, not daylighting a soggy lawn.</p>

      <h2>Common mistakes</h2>
      <ul>
        <li>Ordering flat-pad gravel yards without subtracting the pipe.</li>
        <li>Using dense-grade / crusher-run fines that clog the trench instead of clean drain rock.</li>
        <li>Skipping fabric on silty soils so the voids fill with mud in one season.</li>
        <li>Daylighting into a neighbor’s yard or a closed storm system without checking local rules.</li>
      </ul>

      <h2>Assumptions and limits</h2>
      <p><strong>Planning estimate only.</strong> I treat the trench as a straight box with one round pipe and a simple fabric burrito. That is enough for a materials ticket. It will not size catch basins, cleanouts, a pump pit, or frost depth. If the trench hugs a foundation or you need a permitted discharge, bring in a drainage contractor—or at least get the city to say the outlet is legal—before you open the ground.</p>

      <h2>What to buy before you dig</h2>
      <p>Call the yard for washed drain rock (open-graded, not crusher-run fines) and ask what they stock near your pipe size. Grab the perforated pipe plus a couple of couplings and whatever fitting daylights the run. Cut geotextile to the wrap width this tool prints, or buy the next wider roll they sell. Do the 811 locate first. Stretch a slope string so the trench actually falls toward the outlet instead of becoming a long bathtub.</p>
      <p class="meta-row">Formulas are unit-tested TypeScript—see <a href="/methodology/">methodology</a> for sources, limits, and the correction log.</p>
  `,
  ...toolBodyVariants,
};
