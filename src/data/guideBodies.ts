/** Long-form HTML bodies for guide pages (FAQ is rendered separately from guideFaqs). */
export const guideBodies: Record<string, string> = {
  'how-much-concrete-for-fence-posts': `      <div class="takeaway"><strong>Key takeaway:</strong> Size each hole as a cylinder (π × r² × depth), convert cubic feet to bags with the yield on your mix, then multiply by post count and add about 10% waste. Hole diameter and depth drive the order, not the post height alone.</div>

      <h2>How much concrete do I need per fence post?</h2>
      <p>Most residential line posts take about one to three 60–80&nbsp;lb bags once you dig a real hole. An 8-inch-wide, 2-foot-deep hole holds roughly 0.70&nbsp;cu&nbsp;ft. That's about two 80&nbsp;lb bags after you round up. Dig wider or deeper and the count climbs fast. Tape the hole you actually dug before you buy.</p>
      <p>Treat the hole as a cylinder. Convert diameter to feet, then use <strong>Volume (cu&nbsp;ft) ≈ π × (diameter ÷ 2)² × depth</strong>. Bags = ceil(volume ÷ bag yield). Planning yields for general-purpose mix land around 0.30 / 0.45 / 0.60&nbsp;cu&nbsp;ft for 40 / 60 / 80&nbsp;lb bags (QUIKRETE Concrete Mix 1101 and Sakrete High Strength TDS). Still confirm the bag on the shelf.</p>
      <p>Post count comes from fence length and spacing. A 96&nbsp;ft run with 8&nbsp;ft bays needs 13 posts if you count both ends. Use the <a href="/calculators/fence-calculator/">fence calculator</a> for layout, then feed hole size into the <a href="/calculators/concrete-calculator-post-holes/">post hole concrete calculator</a>, not the rectangular <a href="/calculators/concrete-calculator/">slab calculator</a>.</p>

      <h2>How many bags of concrete per fence post?</h2>
      <p>Bag count equals hole volume divided by bag yield, rounded up. At 0.60&nbsp;cu&nbsp;ft per 80&nbsp;lb bag, an 8&quot; × 2&nbsp;ft hole (~0.70&nbsp;cu&nbsp;ft) needs 2 bags. A 10&quot; × 2.5&nbsp;ft hole (~1.36&nbsp;cu&nbsp;ft) needs 3 bags. A 12&quot; × 3&nbsp;ft hole (~2.36&nbsp;cu&nbsp;ft) needs 4 bags before waste. Fast-setting labels can differ, so read the bag.</p>
      <div class="table-scroll">
      <table>
        <caption>Approximate concrete volume and 80&nbsp;lb bags per fence post hole (before waste)</caption>
        <thead><tr><th>Hole diameter</th><th>Depth</th><th>Volume</th><th>80 lb bags</th><th>60 lb bags</th></tr></thead>
        <tbody>
          <tr><td>8"</td><td>2 ft</td><td>0.70 cu ft</td><td>2</td><td>2</td></tr>
          <tr><td>10"</td><td>2.5 ft</td><td>1.36 cu ft</td><td>3</td><td>4</td></tr>
          <tr><td>12"</td><td>3 ft</td><td>2.36 cu ft</td><td>4</td><td>6</td></tr>
        </tbody>
      </table>
      </div>
      <p>Chart bags use ceil(volume ÷ 0.60) for 80&nbsp;lb and ceil(volume ÷ 0.45) for 60&nbsp;lb. That matches QUIKRETE 1101 and Sakrete published yields for those bag sizes.</p>

      <h2>How deep should fence post holes be?</h2>
      <p>QUIKRETE’s setting-posts guidance commonly puts about one-third to one-half of the above-ground post length in the ground, and often adds a few inches of gravel under the post. Dig below the local frost line where frost heave is a real risk. Gate and corner posts usually need deeper or wider holes than line posts because they take more load.</p>
      <p>Hole diameter is often about three times the post width as a starting rule (a 4-inch post in a roughly 12-inch hole). Soft or sandy soil may need a wider collar so the concrete has more contact with undisturbed ground. Tall privacy panels that catch wind deserve the same caution.</p>

      <h2>Why calculators say 5 bags and your neighbour used 1</h2>
      <p>Both can be right. Bag count tracks <em>hole volume</em>, not “one post = one bag.” QUIKRETE’s setting-posts guidance often sizes the hole about three times the post width, then you fill around the post (and often a gravel base under it). A wide, deep hole for a 6×6 eats far more mix than a skinny collar on a 4×4.</p>
      <p>Displacement matters: the wood occupies space, so a full-cylinder calculator that ignores the post overstates a little. Gravel in the bottom displaces more. Partial fills and Fast-Setting dry-pour charts (when you follow that product) use fewer bags than a water-mixed fill to grade. Bag size swings the count too—50 / 60 / 80 lb bags yield about 0.375 / 0.45 / 0.60 cu ft on QUIKRETE Concrete Mix 1101—so “five bags” on an 80 lb chart is not the same shopping list as five 50 lb bags.</p>
      <div class="table-scroll">
      <table>
        <caption>Same post, different hole — why bag counts diverge (80 lb @ ~0.60 cu ft, before waste)</caption>
        <thead><tr><th>Post</th><th>Hole (planning)</th><th>~Volume</th><th>~80 lb bags</th></tr></thead>
        <tbody>
          <tr><td>4×4</td><td>8″ × 2 ft</td><td>0.70 cu ft</td><td>2</td></tr>
          <tr><td>4×4</td><td>12″ × 2.5 ft (~3× width)</td><td>1.96 cu ft</td><td>4</td></tr>
          <tr><td>6×6</td><td>12″ × 3 ft</td><td>2.36 cu ft</td><td>4</td></tr>
          <tr><td>6×6</td><td>18″ × 3 ft (~3× width)</td><td>5.30 cu ft</td><td>9</td></tr>
        </tbody>
      </table>
      </div>
      <p>Tape the hole you dug, then run the <a href="/calculators/concrete-calculator-post-holes/">post hole concrete calculator</a>. Neighbour stories rarely include diameter, depth, gravel base, or which bag they bought.</p>

      <h2>Worked example: 12 posts at 8&quot; × 2 ft</h2>
      <p>Twelve 8&quot; × 2&nbsp;ft holes ≈ 12 × 0.70 = 8.4&nbsp;cu&nbsp;ft. With 10% waste → about 9.2&nbsp;cu&nbsp;ft. At 0.60&nbsp;cu&nbsp;ft per 80&nbsp;lb bag that is ceil(9.2 ÷ 0.60) = 16 bags. At 0.45&nbsp;cu&nbsp;ft per 60&nbsp;lb bag, plan on 21 bags. Same cylinder math the post-hole calculator uses.</p>

      <h2>Worked example: 48 ft privacy fence</h2>
      <p>At 8&nbsp;ft spacing you need 7 posts (6 sections plus end). If each hole is 10&quot; × 2.5&nbsp;ft, one hole is ~1.36&nbsp;cu&nbsp;ft. Seven holes ≈ 9.55&nbsp;cu&nbsp;ft before waste, about 10.5&nbsp;cu&nbsp;ft with 10% waste—roughly eighteen 60&nbsp;lb bags or fifteen 80&nbsp;lb bags. Brace posts plumb before you place mix, and slope the finished concrete so water drains away from the wood.</p>

      <h2>How do I order concrete for a fence line?</h2>
      <p>Count every post (including gates and corners), pick a hole diameter and depth you can actually dig, run the cylinder math or the calculator, then add waste and buy matching outdoor concrete or fast-setting post mix. Ready-mix only makes sense on very long runs with truck access. Measure a few real holes with a tape before you finalize the ticket.</p>
      <ol>
        <li>Count posts with the <a href="/calculators/fence-calculator/">fence calculator</a> (include corners and gates).</li>
        <li>Set hole diameter (often about 3× post width) and depth (commonly ~⅓ to ½ of above-ground height, below frost where required).</li>
        <li>Run the <a href="/calculators/concrete-calculator-post-holes/">post hole concrete calculator</a> for total cubic feet and bag counts.</li>
        <li>Add ~10% waste and buy outdoor concrete or fast-setting post mix from one product line.</li>
        <li>Optional: place a few inches of gravel under the post for drainage, then set, brace, and fill per the bag instructions. Fast-set products often firm up in about 20–40 minutes once watered.</li>
      </ol>

      <h2>Field notes</h2>
      <ul>
        <li>Call before you dig. Utility locates exist for a reason.</li>
        <li>Keep a spare bag or two on site. Running short mid-set wastes a day.</li>
        <li>Fast-setting mixes are handy for posts. Structural deck footings often need mixed concrete and cardboard forms instead.</li>
        <li>For cardboard tube forms (deck piers), run the <a href="/calculators/sonotube-concrete-calculator/">Sonotube concrete calculator</a> for live bag counts and diameter × height charts. This page is for dug fence holes, not tube forms.</li>
        <li>Use the <a href="/guides/concrete-for-10x10-slab/">10×10 slab guide</a> only when you're pouring pads, not round holes.</li>
      </ul>

      <h2>Skip these</h2>
      <ul>
        <li>Setting posts too shallow for wind load or frost heave.</li>
        <li>Filling flat to the top without sloping water away from the post.</li>
        <li>Using mortar or interior mix instead of outdoor concrete or post-setting mix.</li>
        <li>Using the slab tool for round holes.</li>
        <li>Ignoring gate posts, which often need a larger or deeper hole than line posts.</li>
        <li>Forgetting that gravel in the hole bottom displaces some concrete.</li>
      </ul>

      <p>Keep two spare bags. Mid-line runs that stop for a store trip never look as good as a continuous set.</p>

      <h2>Sources</h2>
      <ul class="sources">
        <li><a href="https://quikrete.com/athome/settingposts.asp" rel="noopener noreferrer">QUIKRETE – Setting posts in concrete (hole size, depth, fast-set timing)</a></li>
        <li><a href="https://www.quikrete.com/pdfs/data_sheet-concrete%20mix%201101.pdf" rel="noopener noreferrer">QUIKRETE Concrete Mix (No. 1101) data sheet – bag yields</a></li>
        <li><a href="https://www.sakrete.com/wp-content/uploads/2024/01/Sakrete-High-Strength-Concrete-Mix-TDS.pdf" rel="noopener noreferrer">Sakrete High Strength Concrete Mix TDS – bag yields</a></li>
      </ul>
  `,
  'mulch-depth-guide': `      <div class="takeaway"><strong>Key takeaway:</strong> Most ornamental beds want about <strong>2–3 inches</strong> of organic mulch—not a 4–6 inch dump. Keep tree rings at similar depth with a bare collar at the trunk. Lock depth here, then size bags or yards with the <a href="/calculators/mulch-calculator/">mulch calculator</a>.</div>

      <h2>How deep should mulch be in flower beds / for gardens?</h2>
      <p><strong>Two to three inches.</strong> That's the working range for most flower beds and gardens—deep enough to knock weeds back and hold moisture, shallow enough that roots still get air. Clemson lists 2–3 inches for many wood and bark mulches; UF/IFAS Florida-Friendly guidance targets about 3 inches and says don't exceed 3 inches in beds.</p>
      <p>This page answers “how deep,” not only “how many bags.” Once you lock the inches, size the order with the <a href="/calculators/mulch-calculator/">mulch calculator for bags and yards</a>, the <a href="/calculators/mulch-calculator-circular-beds/">circular bed mulch calculator</a> for rounds, or the <a href="/calculators/mulch-calculator-tree-rings/">tree ring calculator</a> for donuts. Rectangle charts live in the <a href="/guides/mulch-for-common-garden-beds/">common bed sizes chart</a>.</p>

      <h2>Recommended depths by area</h2>
      <p>Use 2–3 inches in most ornamental beds; about 3 inches (max 3) where UF/IFAS Florida-Friendly guidance applies; keep tree rings at similar depth with a bare collar at the trunk.</p>
      <div class="table-scroll">
      <table>
        <caption>Typical organic mulch depths cited for landscape beds</caption>
        <thead><tr><th>Area</th><th>Typical depth</th><th>Source notes</th></tr></thead>
        <tbody>
          <tr><td>Flower, shrub, and perennial beds</td><td>2–3"</td><td>Clemson wood/bark range; MSU bark 2–3"</td></tr>
          <tr><td>Florida-Friendly beds</td><td>About 3" (max 3")</td><td>UF/IFAS; seedlings often only 1"</td></tr>
          <tr><td>Tree rings</td><td>Similar bed depth</td><td>Keep a bare collar; MSU pull 2–3" from trunk</td></tr>
          <tr><td>Wood-chip paths</td><td>Often a bit thicker</td><td>Expect compaction under foot traffic</td></tr>
        </tbody>
      </table>
      </div>
      <p>Organic mulch feeds soil life as it breaks down. Rock mulch doesn't add organic matter the same way, can heat beds in full sun, and is harder to reverse later. Hot, dry beds often like a full 3-inch organic layer. Wet, poorly drained beds may sit happier closer to 2 inches so the surface stays less soggy.</p>

      <h2>Is 4 inches of mulch too much?</h2>
      <p><strong>Yes for most ornamental beds.</strong> Layers much deeper than about 3 inches can shed water and cut oxygen to roots. UF/IFAS says not to apply more than 3 inches in beds because excess mulch can divert rain and irrigation.</p>
      <p>Wood-chip paths sometimes run thicker under foot traffic—that's a different job than a planting bed. Ordering for 4 inches when you only need 3 wastes about one-third extra material. Measure the depth you intend to keep after settling, not the fluffy height right out of the bag.</p>

      <h2>Should I remove old mulch before adding new?</h2>
      <p><strong>Not always.</strong> If the old layer is thin and well decomposed, rake it and top-dress only enough to restore about 2–3 inches total. Thick, matted, or moldy layers should be thinned or removed first so new mulch doesn't seal into an anaerobic blanket.</p>
      <p>Mississippi State Extension also warns that years of heavy mulching can build soil against plant bases. After a few seasons, rake off excess before you lay a fresh, even layer. Light replenishment beats a full restart when depth just dips below about 2 inches.</p>

      <h2>How deep should mulch be around trees (trunk clearance)?</h2>
      <p><strong>Keep about 2–3 inches of mulch in a wide ring, pulled 2–3 inches back from the trunk flare—never piled against bark.</strong> Mississippi State Extension says pull mulch 2–3 inches back from trunks. UVM Extension’s 3-3-3 reminder: at least 3 inches clear of the trunk, no more than 3 inches deep, about 3 feet of diameter (a donut, not a volcano).</p>
      <p>Size odd rings with the <a href="/calculators/mulch-calculator-tree-rings/">tree ring mulch calculator</a>. Leave the root flare visible. Piling mulch against bark traps moisture and invites rot, pests, and girdling roots.</p>

      <h2>What is volcano mulching, and why skip it?</h2>
      <p><strong>Skip it.</strong> A mulch volcano is a cone piled high against the trunk. It holds moisture on bark, hides the flare, and can encourage decline. Spread a flat donut instead: same bed depth (about 2–3 inches), bare collar at the wood.</p>
      <p>If you've inherited a volcano, pull the cone down to mineral soil at the flare, then rebuild a thin even layer outward. That's usually a rake job, not a new truckload.</p>

      <h2>How much mulch do I need once depth is set?</h2>
      <p><strong>Cubic feet = area (sq&nbsp;ft) × (depth_inches ÷ 12).</strong> Divide by 27 for cubic yards, or by bag size (often 2 or 3 cu&nbsp;ft) for bag counts. UF/IFAS notes one cubic yard covers about 108 sq ft at 3 inches. Iowa State’s mulch method is the same math YardTally uses.</p>
      <p>Run custom shapes through the <a href="/calculators/mulch-calculator/">mulch calculator for bags and cubic yards</a>. Common rectangles also sit in the <a href="/guides/mulch-for-common-garden-beds/">mulch for common garden beds</a> chart.</p>
      <div class="table-scroll">
      <table>
        <caption>Mulch coverage by area at 2&quot; and 3&quot; (cu ft = area × depth÷12; ~2 cu ft bags rounded up)</caption>
        <thead>
          <tr><th>Area</th><th>Depth</th><th>Cu ft</th><th>Cu yd</th><th>~2 cu ft bags</th></tr>
        </thead>
        <tbody>
          <tr><td>50 sq ft</td><td>2"</td><td>8.3</td><td>0.31</td><td>5</td></tr>
          <tr><td>50 sq ft</td><td>3"</td><td>12.5</td><td>0.46</td><td>7</td></tr>
          <tr><td>100 sq ft</td><td>2"</td><td>16.7</td><td>0.62</td><td>9</td></tr>
          <tr><td>100 sq ft</td><td>3"</td><td>25.0</td><td>0.93</td><td>13</td></tr>
          <tr><td>200 sq ft</td><td>2"</td><td>33.3</td><td>1.23</td><td>17</td></tr>
          <tr><td>200 sq ft</td><td>3"</td><td>50.0</td><td>1.85</td><td>25</td></tr>
          <tr><td>500 sq ft</td><td>2"</td><td>83.3</td><td>3.09</td><td>42</td></tr>
          <tr><td>500 sq ft</td><td>3"</td><td>125.0</td><td>4.63</td><td>63</td></tr>
        </tbody>
      </table>
      </div>
      <p>If the bed still needs soil volume under the mulch—raising grade or filling low spots—read <a href="/guides/topsoil-vs-garden-soil/">topsoil vs garden soil</a> first. Mulch doesn't replace cubic yards of fill.</p>

      <h2>How to measure depth and refresh mulch (step-by-step)</h2>
      <p>Probe what you have, set a 2–3 inch target, then order only the difference using area × depth.</p>
      <ol>
        <li>Pull weeds and water dry soil so you aren't sealing dust under a new blanket.</li>
        <li>Push a ruler or marked trowel through the mulch to the soil surface and read the current depth in several spots.</li>
        <li>Decide the target depth (usually 2–3 inches in beds; about 3 inches where UF/IFAS Florida-Friendly guidance applies).</li>
        <li>If you're already close to target, rake to loosen mats and stop; if you're short, order only the difference.</li>
        <li>Measure bed length and width (or break curves into rectangles). Area (sq&nbsp;ft) × (depth inches ÷ 12) = cubic feet needed.</li>
        <li>Convert to bags (÷ bag size, often 2 or 3 cu&nbsp;ft) or yards (÷ 27). Round up a little for settling—or plug the numbers into the <a href="/calculators/mulch-calculator/">mulch calculator</a>.</li>
        <li>Spread evenly, keep mulch a few inches off trunks and stems, and water lightly so the layer settles to the measured depth.</li>
      </ol>

      <h2>Worked example: 20 × 5 ft bed</h2>
      <p>A 20 × 5&nbsp;ft bed is 100&nbsp;sq&nbsp;ft. At 3&nbsp;inches: 100 × 0.25 = <strong>25&nbsp;cu&nbsp;ft</strong> ≈ thirteen 2&nbsp;cu&nbsp;ft bags (about 0.93&nbsp;cu&nbsp;yd). At 2&nbsp;inches: 100 × (2÷12) ≈ <strong>16.7&nbsp;cu&nbsp;ft</strong> ≈ nine 2&nbsp;cu&nbsp;ft bags. Split irregular beds into rectangles and add the volumes—the same method the calculator uses.</p>

      <h2>Worked example: 8 ft circular bed</h2>
      <p>Round beds use area = π × (diameter ÷ 2)². An 8&nbsp;ft circle is about 50.3&nbsp;sq&nbsp;ft. At 3&nbsp;inches: 50.3 × 0.25 ≈ <strong>12.6&nbsp;cu&nbsp;ft</strong> (~0.47&nbsp;cu&nbsp;yd)—about seven 2&nbsp;cu&nbsp;ft bags. Run diameter and depth in the <a href="/calculators/mulch-calculator-circular-beds/">circular bed mulch calculator</a> when the bed is a true circle instead of a rectangle.</p>

      <h2>Worked example: tree ring</h2>
      <p>Mulch a ring with a 6&nbsp;ft outer diameter, leave a 1.5&nbsp;ft clear circle at the trunk, 3&nbsp;inches deep. Outer area ≈ π × 3² ≈ 28.3&nbsp;sq&nbsp;ft; inner opening ≈ π × 0.75² ≈ 1.8&nbsp;sq&nbsp;ft; mulched area ≈ 26.5&nbsp;sq&nbsp;ft. Volume ≈ 26.5 × 0.25 ≈ <strong>6.6&nbsp;cu&nbsp;ft</strong> (about four 2&nbsp;cu&nbsp;ft bags). Confirm with the <a href="/calculators/mulch-calculator-tree-rings/">tree ring mulch calculator</a>. Keep the flare bare.</p>

      <h2>New plantings vs refresh layers</h2>
      <p>On bare soil after planting, start at the full target depth (usually 2–3 inches). On established beds, measure what remains, then top-dress only the difference so you stay in the extension range. Seedlings and tiny transplants sometimes need a thinner first layer—UF/IFAS notes seedlings often only need about 1 inch.</p>
      <p>Fine shredded hardwood shrinks faster than coarse chips. Budget a light spring top-dress rather than dumping another full 3 inches on last year’s mat.</p>

      <h2>Field notes</h2>
      <ul>
        <li>Match mulch type to the job: shredded hardwood for beds, coarser chips for paths.</li>
        <li>Keep mulch off siding and stems to cut moisture and pest issues.</li>
        <li>Organic mulches shrink as they decompose; plan a light top-dress, not a deep dump every spring.</li>
        <li>Fine sawdust or packed fresh clippings can mat and shed water; prefer coarser products for a 2–3 inch layer.</li>
        <li>If you mulch food gardens with dyed product, read the label and ask what the colorant and base wood are.</li>
      </ul>

      <h2>Skip these</h2>
      <ul>
        <li>Volcano mulching against trunks.</li>
        <li>Installing 6&nbsp;inches “so it lasts longer,” then watching water shed off the surface.</li>
        <li>Measuring length but guessing width.</li>
        <li>Ordering by bags without converting depth to feet (using 3 instead of 0.25).</li>
        <li>Stacking new bags on old matted layers without checking total depth.</li>
        <li>Buying mulch when the bed still needs soil fill (size soil first, then mulch).</li>
      </ul>

      <h2>When to call a pro / safety</h2>
      <p>Call an arborist if trees show girdling roots, buried root flares, or decline after years of deep mulch. Large properties may justify a crew for bulk delivery and even spreading. Wear dust protection when dumping dry bulk mulch, and spread large deliveries promptly so piles don't heat against building walls.</p>

      <p>Measure what's already there before you dump another full layer. Most beds need a top-dress, not a restart. When you're ready to order, use the <a href="/calculators/mulch-calculator/">mulch calculator for bags and yards</a>.</p>

      <h2>Sources</h2>
      <ul class="sources">
        <li><a href="https://extension.msstate.edu/publications/mulches-for-the-landscape" rel="noopener noreferrer">Mississippi State Extension – Mulches for the landscape</a></li>
        <li><a href="https://gardeningsolutions.ifas.ufl.edu/care/planting/mulch/" rel="noopener noreferrer">UF/IFAS – Choosing and installing mulches</a></li>
        <li><a href="https://hgic.clemson.edu/factsheet/mulch/" rel="noopener noreferrer">Clemson HGIC – Mulch</a></li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/how-determine-amount-mulch-needed-garden-bed" rel="noopener noreferrer">Iowa State Extension – How to determine amount of mulch needed</a></li>
        <li><a href="https://www.uvm.edu/extension/news/beware-mulch-volcano" rel="noopener noreferrer">UVM Extension – Beware the mulch volcano (3-3-3)</a></li>
      </ul>
  `,
  'how-many-bags-of-concrete': `      <div class="takeaway"><strong>Key takeaway:</strong> Divide project volume in cubic feet by the bag yield (about 0.30 / 0.45 / 0.60&nbsp;cu&nbsp;ft for 40 / 60 / 80&nbsp;lb), round up, then add waste. An 80&nbsp;lb bag yields about 0.60&nbsp;cu&nbsp;ft—roughly 45 bags per cubic yard before waste.</div>

      <h2>How many 80 lb bags of concrete are in a cubic yard?</h2>
      <p>About 45 bags before waste—using 0.60&nbsp;cu&nbsp;ft per 80&nbsp;lb bag (27 ÷ 0.60). Add 10% waste and you're closer to 50 for one cubic yard placed. Read the yield on your bag. Lightweight and specialty mixes don't always match that coverage.</p>
      <div class="table-scroll">
      <table>
        <caption>Typical bagged concrete yields (QUIKRETE 1101 / Sakrete High Strength planning figures)</caption>
        <thead><tr><th>Bag</th><th>Yield (approx.)</th><th>Bags / cu yd (before waste)</th></tr></thead>
        <tbody>
          <tr><td>40 lb</td><td>0.30 cu ft</td><td>~90</td></tr>
          <tr><td>50 lb</td><td>0.375 cu ft</td><td>~72</td></tr>
          <tr><td>60 lb</td><td>0.45 cu ft</td><td>~60</td></tr>
          <tr><td>80 lb</td><td>0.60 cu ft</td><td>~45</td></tr>
        </tbody>
      </table>
      </div>
      <p>QUIKRETE Concrete Mix No. 1101 lists about 0.30 / 0.375 / 0.45 / 0.60 / 0.675&nbsp;cu&nbsp;ft for 40 / 50 / 60 / 80 / 90&nbsp;lb bags. Sakrete High Strength TDS lists about 0.30 / 0.45 / 0.6 / 0.66&nbsp;cu&nbsp;ft for 40 / 60 / 80 / 90&nbsp;lb. YardTally’s calculators use the shared 40 / 60 / 80 planning yields above.</p>

      <h2>How many 60 lb bags per cubic yard?</h2>

      <h2>How many 50 lb bags of concrete per cubic yard?</h2>
      <p>About 72 bags before waste at QUIKRETE Concrete Mix 1101’s published ~0.375 cu ft yield for a 50 lb bag (27 ÷ 0.375). YardTally’s live slab/post calculators still shop the shared 40 / 60 / 80 lb planning set; use 0.375 when your pallet is 50 lb—same yield cited on the Sonotube bags-per-foot chart.</p>
      <p>About 60 bags before waste at a 0.45&nbsp;cu&nbsp;ft yield (27 ÷ 0.45). After 10% waste, plan closer to 66 bags per cubic yard of placed concrete. Sixty-pound bags trade a higher bag count for easier lifting, which matters when you're mixing by hand all day.</p>

      <h2>How do I convert cubic feet to bags of concrete?</h2>
      <p>Bags = ceil(volume_cu_ft ÷ yield). Get volume from the shape first, add waste, then divide. Slabs use length × width × (thickness inches ÷ 12). Post holes and Sonotubes use π × r² × height × count. Divide cubic feet by 27 for cubic yards when you're comparing ready-mix quotes.</p>
      <p>Pick the right tool: <a href="/calculators/concrete-calculator/">concrete calculator</a> for slabs, the <a href="/calculators/concrete-steps-calculator/">concrete steps calculator</a> for solid poured stairs (n(n+1)/2 fill), <a href="/calculators/concrete-calculator-post-holes/">post hole calculator</a> for fence posts, and the <a href="/calculators/sonotube-concrete-calculator/">Sonotube calculator</a> for cardboard pier forms (bags-per-foot charts on that page). Price a slab with the <a href="/calculators/concrete-slab-cost-calculator/">slab cost calculator</a> once you have a plant quote.</p>
      <p>Weight matters for logistics. Forty-five 80&nbsp;lb bags are about 3,600&nbsp;lb of dry mix before water. If you're working alone, factor mixing time. That labor math is why the “about one cubic yard” ready-mix threshold is a practical rule of thumb, not a hard law.</p>

      <h2>Worked example: 10×10×4&quot; slab</h2>
      <p>10 × 10 × (4÷12) = 33.33&nbsp;cu&nbsp;ft ≈ 1.23&nbsp;cu&nbsp;yd. With 10% waste → 36.7&nbsp;cu&nbsp;ft. That is ceil(36.7 ÷ 0.60) = 62 bags of 80&nbsp;lb or ceil(36.7 ÷ 0.45) = 82 bags of 60&nbsp;lb. See the <a href="/guides/concrete-for-10x10-slab/">10×10 slab guide</a> for thickness charts.</p>

      <h2>Worked example: fence posts vs slab bags</h2>
      <p>People often search “how many bags of concrete” when they mean fence posts. A single 8&quot; × 2&nbsp;ft hole (~0.70&nbsp;cu&nbsp;ft) needs a couple of 80&nbsp;lb bags after rounding, not the sixty-plus bags of a patio. Always identify the shape first. The <a href="/guides/how-much-concrete-for-fence-posts/">fence post guide</a> keeps cylinder jobs from inheriting slab charts.</p>

      <h2>When should I order ready-mix instead of bags?</h2>
      <p>When the pour approaches or exceeds about one cubic yard, ready-mix often wins on labor and consistency if a truck can reach the site. Smaller pads, repairs, and fence posts usually stay on bags. Call the plant about short-load fees before you assume a truck is cheaper than bags.</p>

      <h2>What usually bites people</h2>
      <ul>
        <li>Buy all bags from the same product line so color and strength stay consistent on visible slabs.</li>
        <li>Stage water, a tub or mixer, and wheelbarrow routes before you open bags.</li>
        <li>Write the yield on your shopping list. If the store only stocks a specialty mix, re-run the division.</li>
        <li>Cold and hot weather change set times. Follow the bag’s temperature notes.</li>
      </ul>

      <h2>Common mistakes</h2>
      <ul>
        <li>Mixing inches and feet (treating a 4-inch slab as 4 feet thick).</li>
        <li>Using 45 bags per yard, then forgetting waste.</li>
        <li>Ordering exact yardage on rough soil with no contingency.</li>
        <li>Applying slab bag charts to post holes or Sonotubes.</li>
        <li>Ignoring that gravel base under a slab is a separate material order.</li>
      </ul>

      <p>I'd rather haul one extra 80 lb bag than stop mid-spread with a wet slab waiting.</p>
      <p>Once you know yards and bags, price the pour with your plant or store quotes on the <a href="/calculators/concrete-slab-cost-calculator/">concrete slab cost calculator</a>—defaults there are labeled examples, not market rates.</p>
      <h2>Does bag brand change the count?</h2>
      <p>Yes, a little. QUIKRETE 1101 and Sakrete High Strength sit close on the 40 / 60 / 80 lb planning yields YardTally uses, but lightweight, crack-resistant, and high-early mixes often print different coverage. If the store only has a specialty bag, don't force the 0.60 cu ft assumption. Re-divide with the number on that bag.</p>
      <p>Color and finish matter on visible slabs. Mixing two brands in one pour can show as a shade or texture change when it cures. Fence posts buried underground care less about color and more about outdoor mix vs interior patching compound.</p>


      
      <h2>What if the bag yield on my sack is different?</h2>
      <p>Trust the printed yield. QUIKRETE 1101 is the planning baseline we use (0.30 / 0.45 / 0.60 cu ft for 40 / 60 / 80 lb), but high-early, crack-resistant, and lightweight mixes list different coverage. If the sack says 0.60 cu ft and you assume 0.45, you overbuy. Flip it and you run short mid-pour. When brands mix on one pad, calculate each stack separately, then add waste once on the combined volume.</p>

<h2>Sources</h2>
      <ul class="sources">
        <li><a href="https://www.quikrete.com/pdfs/data_sheet-concrete%20mix%201101.pdf" rel="noopener noreferrer">QUIKRETE Concrete Mix (No. 1101) data sheet – bag yields</a></li>
        <li><a href="https://www.sakrete.com/wp-content/uploads/2024/01/Sakrete-High-Strength-Concrete-Mix-TDS.pdf" rel="noopener noreferrer">Sakrete High Strength Concrete Mix TDS – bag yields</a></li>
      </ul>
  `,
  'concrete-for-10x10-slab': `      <div class="takeaway"><strong>Key takeaway:</strong> A 10×10&nbsp;ft slab at 4&nbsp;inches is about 1.23&nbsp;cu&nbsp;yd (33.3&nbsp;cu&nbsp;ft) before waste. With YardTally’s 10% waste factor, plan on roughly 62 bags of 80&nbsp;lb mix or 82 bags of 60&nbsp;lb mix. Gravel base is ordered separately.</div>

      <p>This page is a size-specific chart. For other footprints use the <a href="/calculators/concrete-calculator/">concrete calculator</a>. Round holes belong on the <a href="/guides/how-much-concrete-for-fence-posts/">fence post guide</a> or the <a href="/calculators/sonotube-concrete-calculator/">Sonotube concrete calculator</a>. Bag yields follow the <a href="/guides/how-many-bags-of-concrete/">bags of concrete guide</a>.</p>
      <figure class="diagram">
        <img src="/diagrams/slab-dimensions.svg" width="960" height="540" alt="Diagram of a rectangular concrete slab showing length, width and thickness" loading="lazy" />
      </figure>

      <h2>How much concrete for a 10×10 slab at 4 inches?</h2>
      <p>You're looking at about 33.3&nbsp;cu&nbsp;ft—1.23&nbsp;cu&nbsp;yd—before waste. Fold in YardTally's 10% and you're near 36.7&nbsp;cu&nbsp;ft. That's roughly 62 bags of 80&nbsp;lb mix or 82 of 60&nbsp;lb at 0.60 and 0.45&nbsp;cu&nbsp;ft yields. Those track QUIKRETE 1101 and Sakrete planning numbers. Still: check the label on the bags in the cart.</p>
      <p><strong>Volume (cu&nbsp;ft) = 10 × 10 × (thickness_inches ÷ 12).</strong> Yards = cu&nbsp;ft ÷ 27. With waste: bags = ceil(cu&nbsp;ft × 1.10 ÷ yield). At 4&nbsp;inches, thickness in feet is 4÷12 ≈ 0.333&nbsp;ft, so volume = 100 × 0.333 = 33.3&nbsp;cu&nbsp;ft.</p>

      <h2>How much concrete for a 10×10 slab at 6 inches?</h2>
      <p>About 50&nbsp;cu&nbsp;ft or 1.85&nbsp;cu&nbsp;yd before waste. With 10% waste, expect roughly 92 bags of 80&nbsp;lb mix or 123 bags of 60&nbsp;lb mix. At that bag count, price a short-load ready-mix truck against all-day mixing if a chute can reach the pad.</p>

      <h2>10×10 slab chart (with 10% waste)</h2>
      <div class="table-scroll">
      <table>
        <caption>10×10 ft slab volume and approximate bags with 10% waste</caption>
        <thead><tr><th>Thickness</th><th>Cu ft</th><th>Cu yd</th><th>80 lb bags (+10%)</th><th>60 lb bags (+10%)</th></tr></thead>
        <tbody>
          <tr><td>4"</td><td>33.3</td><td>1.23</td><td>~62</td><td>~82</td></tr>
          <tr><td>5"</td><td>41.7</td><td>1.54</td><td>~77</td><td>~102</td></tr>
          <tr><td>6"</td><td>50.0</td><td>1.85</td><td>~92</td><td>~123</td></tr>
        </tbody>
      </table>
      </div>

      <h2>How much concrete for a 12×12 slab?</h2>
      <p>A 12×12 at 4 inches is 48 cu ft ≈ <strong>1.78 cu yd</strong> before waste. With 10% waste (52.8 cu ft): about <strong>89 × 80 lb</strong> or <strong>118 × 60 lb</strong> bags. At 6 inches: 72 cu ft ≈ 2.67 cu yd before waste (~132 / 176 bags after 10%).</p>

      <h2>How much concrete for a 12×20 slab?</h2>
      <p>A 12×20 rectangle (240 sq ft) at 4 inches is 80 cu ft ≈ <strong>2.96 cu yd</strong> before waste. With 10% waste (88 cu ft): about <strong>147 × 80 lb</strong> or <strong>196 × 60 lb</strong> bags. At 6 inches: 120 cu ft ≈ 4.44 cu yd before waste (~220 / 294 bags after 10%). That’s usually a short-load ready-mix conversation.</p>

      <h2>Multi-size patio chart (4 inches, with 10% waste)</h2>
      <div class="table-scroll">
      <table>
        <caption>Common patio/shed pads at 4 inches — yards before waste and bags after 10%</caption>
        <thead><tr><th>Size</th><th>Cu ft</th><th>Cu yd</th><th>80 lb bags (+10%)</th><th>60 lb bags (+10%)</th></tr></thead>
        <tbody>
          <tr><td>8×8</td><td>21.3</td><td>0.79</td><td>~39</td><td>~52</td></tr>
          <tr><td>10×10</td><td>33.3</td><td>1.23</td><td>~62</td><td>~82</td></tr>
          <tr><td>10×12</td><td>40.0</td><td>1.48</td><td>~74</td><td>~98</td></tr>
          <tr><td>12×12</td><td>48.0</td><td>1.78</td><td>~89</td><td>~118</td></tr>
          <tr><td>12×20</td><td>80.0</td><td>2.96</td><td>~147</td><td>~196</td></tr>
          <tr><td>20×20 garage</td><td>133.3</td><td>4.94</td><td>~245</td><td>~326</td></tr>
        </tbody>
      </table>
      </div>
      <p>Price any size with your plant or shelf quotes on the <a href="/calculators/concrete-slab-cost-calculator/">concrete slab cost calculator</a>. Live any-size math: <a href="/calculators/concrete-calculator/">concrete calculator</a>. Two-car garage pours (thickened edge, rebar, truck logistics): <a href="/guides/concrete-for-20x20-slab/">20×20 garage slab</a>. Compact gravel base separately with the <a href="/calculators/gravel-calculator/">gravel calculator</a>.</p>
      <p>Near or above one cubic yard, ready-mix often wins on labor if a truck can access the site.</p>

      <h2>How do I order concrete for a 10×10 pad?</h2>
      <p>Measure the formed length and width, lock the slab thickness, convert to cubic feet, add about 10% waste, then divide by bag yield or call for ready-mix yards. Order gravel as a second line item. Forms, joints, and any thickened edges aren't free volume. Sketch those extras before you shop.</p>
      <ol>
        <li>Confirm finished slab size and thickness (many patios and shed pads use about 4&nbsp;inches over compacted base).</li>
        <li>Build and brace forms so they don't belly out when you place concrete.</li>
        <li>Compute volume: length × width × (thickness ÷ 12). For 10×10×4&quot;, that is 33.3&nbsp;cu&nbsp;ft.</li>
        <li>Multiply by 1.10 for waste, then divide by 0.60 (80&nbsp;lb) or 0.45 (60&nbsp;lb) and round up, or quote ready-mix in yards.</li>
        <li>Order gravel base separately. Keep water, tools, and helpers staged before the first bag opens.</li>
      </ol>

      <h2>Worked example: 10×10×4&quot; with base</h2>
      <p>Concrete: 33.3&nbsp;cu&nbsp;ft (1.23&nbsp;cu&nbsp;yd) before waste → 36.7&nbsp;cu&nbsp;ft with 10% → about sixty-two 80&nbsp;lb bags. If you also place 4&nbsp;inches of compacted gravel under the slab, gravel volume before waste is also 33.3&nbsp;cu&nbsp;ft (1.23&nbsp;cu&nbsp;yd). With 10% compaction allowance ≈ 1.35&nbsp;cu&nbsp;yd. Confirm density with your yard when converting to tons.</p>

      <h2>Field notes</h2>
      <ul>
        <li>Form carefully. Bowed forms steal concrete and ruin edges.</li>
        <li>Plan control joints. Local practice varies; don't invent a spacing rule from this volume chart.</li>
        <li>Dampening the subgrade helps in hot weather. Avoid standing puddles.</li>
        <li>Order extra bags for steps or thickened edges. They aren't in the flat 10×10 chart.</li>
      </ul>

      <h2>Skip these</h2>
      <ul>
        <li>Forgetting waste and finishing one corner short.</li>
        <li>Including gravel depth inside the concrete thickness input.</li>
        <li>Using post-hole bag charts for a rectangular patio.</li>
        <li>Pouring on uncompacted fill that later settles and cracks the slab.</li>
        <li>Assuming ~45 bags of 80&nbsp;lb mix covers a 10×10×4&quot; slab with waste. That under-orders versus 0.60&nbsp;cu&nbsp;ft yields (you need about 62).</li>
      </ul>

      <p>Round up a little. Running short on a patio corner costs more than the spare bag.</p>
      <h2>Bags or a short-load truck?</h2>
      <p>A 10×10 at 4 inches with waste is already past a cubic yard of concrete. That's a long day with a wheelbarrow and bags if you're working alone. Call the plant about short-load fees before you assume a truck is automatically more expensive. Access matters: if the chute can't reach, bags or a trailer mixer may still win.</p>
      <p>Either way, gravel base is a separate order. Don't fold base depth into the concrete thickness field on the calculator or you'll buy the wrong thing twice.</p>


      
      <h2>Should I thicken the edges of a 10×10 slab?</h2>
      <p>Many patio and shed pads keep a 4-inch field and thicken the perimeter a few inches where the load sits on frost-prone ground. That edge detail adds volume the flat L×W×D math misses. Measure the thickened strip separately (or treat the whole pad as the thicker depth if you want a simple overbuy), then convert with the <a href="/calculators/concrete-calculator/">concrete calculator</a>. Local frost depth and soil still set the real detail—this is planning math, not a footing design.</p>

<h2>Sources</h2>
      <ul class="sources">
        <li><a href="https://www.quikrete.com/pdfs/data_sheet-concrete%20mix%201101.pdf" rel="noopener noreferrer">QUIKRETE Concrete Mix (No. 1101) data sheet – bag yields</a></li>
        <li><a href="https://www.sakrete.com/wp-content/uploads/2024/01/Sakrete-High-Strength-Concrete-Mix-TDS.pdf" rel="noopener noreferrer">Sakrete High Strength Concrete Mix TDS – bag yields</a></li>
      </ul>
  `,
  'mulch-for-common-garden-beds': `      <div class="takeaway"><strong>Key takeaway:</strong> At 3&nbsp;inches deep, a 4×8&nbsp;ft bed needs about 8&nbsp;cu&nbsp;ft of mulch (four 2&nbsp;cu&nbsp;ft bags). A 20×5 bed needs about 25&nbsp;cu&nbsp;ft (about 0.93&nbsp;cu&nbsp;yd). Depth targets live in the <a href="/guides/mulch-depth-guide/">mulch depth for gardens</a> guide; this page is the quantity chart.</div>

      <h2>How much mulch for a 4×8 garden bed?</h2>
      <p>At 3 inches deep, a 4×8 ft bed needs 8 cu ft of mulch (about 0.30 cu yd). Four 2 cu ft bags, or about three 3 cu ft bags. Drop to 2 inches and the same bed needs about 5.3 cu ft. Measure inside the frame so the lumber thickness doesn't inflate the order.</p>
      <p>Customize odd shapes with the <a href="/calculators/mulch-calculator/">mulch calculator</a>. Round beds: <a href="/calculators/mulch-calculator-circular-beds/">circular bed mulch calculator</a>. For trees, use the <a href="/calculators/mulch-calculator-tree-rings/">tree ring mulch calculator</a> so you subtract the trunk opening.</p>
      <figure class="diagram">
        <img src="/diagrams/mulch-bed-dimensions.svg" width="960" height="540" alt="Diagram of a garden bed mulch layer showing length, width and depth" loading="lazy" />
      </figure>

      <h2>How many bags for a 20×5 bed?</h2>
      <p>A 20×5 bed is 100 sq ft. At 3 inches: 100 × 0.25 = 25 cu ft, about 0.93 cu yd. That is thirteen 2 cu ft bags, or nine 3 cu ft bags after rounding up. At this size, compare bulk delivery by the cubic yard against bag pricing, especially if several beds share one truck.</p>
      <p>UF/IFAS notes that one cubic yard covers about 108 sq ft at a 3-inch depth, which matches the same volume math: 100 sq ft at 3 inches is just under one yard.</p>

      <h2>Bags vs bulk mulch</h2>
      <p>Bags win for small beds and color-matched touch-ups. Iowa State Extension notes mulch is commonly sold in 2- or 3-cubic-foot bags, so always divide cubic feet by the bag size on the package. Bulk usually costs less per cubic foot once you need roughly a cubic yard or more, if you can stage a pile and move it quickly.</p>
      <p>Under about 0.5 cu yd, bags are often simpler. Between 0.5 and 1 cu yd, compare delivery fees. Short-load premiums can erase bulk savings. Whatever you buy, spread to the target depth from the <a href="/guides/mulch-depth-guide/">mulch depth for gardens</a> guide rather than emptying every bag onto one corner.</p>

      <h2>How to calculate mulch from area × depth (step-by-step)</h2>
      <ol>
        <li>Measure length and width of the planting surface in feet (inside raised-bed frames).</li>
        <li>Multiply for square feet. Split L-shapes and curves into rectangles and add the pieces.</li>
        <li>Choose depth in inches (often 2–3 inches; see the depth guide).</li>
        <li>Convert depth to feet (inches ÷ 12). Example: 3 inches = 0.25 ft.</li>
        <li>Multiply area × depth in feet to get cubic feet.</li>
        <li>For bags, divide cubic feet by bag size (commonly 2 or 3 cu ft per Iowa’s bag method) and round up.</li>
        <li>For bulk, divide cubic feet by 27 for cubic yards. As a check, UF/IFAS coverage is about 108 sq ft per cu yd at 3 inches.</li>
      </ol>
      <p><strong>Cu&nbsp;ft = length × width × (depth_inches ÷ 12).</strong> Yards = cu&nbsp;ft ÷ 27. If you're only top-dressing an existing 1-inch layer up to 3 inches, order the 2-inch difference, not a full new 3-inch blanket.</p>

      <h2>Common bed chart at 3&quot; depth</h2>
      <div class="table-scroll">
      <table>
        <caption>Mulch volume for rectangular beds at 3 inches</caption>
        <thead><tr><th>Bed size</th><th>Sq ft</th><th>Cu ft</th><th>Cu yd</th><th>2 cu ft bags</th></tr></thead>
        <tbody>
          <tr><td>4×4</td><td>16</td><td>4.0</td><td>0.15</td><td>2</td></tr>
          <tr><td>4×8</td><td>32</td><td>8.0</td><td>0.30</td><td>4</td></tr>
          <tr><td>10×4</td><td>40</td><td>10.0</td><td>0.37</td><td>5</td></tr>
          <tr><td>12×3</td><td>36</td><td>9.0</td><td>0.33</td><td>5</td></tr>
          <tr><td>20×5</td><td>100</td><td>25.0</td><td>0.93</td><td>13</td></tr>
        </tbody>
      </table>
      </div>

      <h2>Worked example: two 4×8 beds</h2>
      <p>Two raised beds, each 4×8 at 3&nbsp;inches: 2 × 8 = 16&nbsp;cu&nbsp;ft → eight 2&nbsp;cu&nbsp;ft bags. If you prefer 2&nbsp;inches for a lighter look, 2 × 5.33 ≈ 10.7&nbsp;cu&nbsp;ft → six bags. Buy one extra bag when color-matching matters. Dye lots can vary between store runs.</p>

      <h2>Worked example: 12×3 border at 2&quot;</h2>
      <p>A long border: 12 × 3 = 36&nbsp;sq&nbsp;ft × (2÷12) = 6&nbsp;cu&nbsp;ft → three 2&nbsp;cu&nbsp;ft bags. The same border at 3&nbsp;inches needs 9&nbsp;cu&nbsp;ft (five bags). Paths beside the border often want thicker wood chips. Price those separately so bed mulch and path chips can differ.</p>

      <h2>Field notes</h2>
      <ul>
        <li>Fluffed bag mulch settles; rake to the target depth after watering.</li>
        <li>When several beds share a truck, add the chart rows first, then round the combined yards upward.</li>
        <li>Keep mulch off vegetable stems that rot easily when buried.</li>
        <li>Compare bag prices only after you know whether bags are 1.5, 2, or 3&nbsp;cu&nbsp;ft.</li>
        <li>Read the <a href="/guides/mulch-depth-guide/">depth guide</a> before deciding that more mulch will end weeding forever.</li>
      </ul>

      <h2>Skip these</h2>
      <ul>
        <li>Using 3 as a multiplier instead of 0.25 when depth is 3&nbsp;inches.</li>
        <li>Ordering for tree rings with the rectangle chart and covering the trunk flare.</li>
        <li>Forgetting multiple beds that share one delivery.</li>
        <li>Spreading fresh, uncomposted chips tight against tender perennials.</li>
      </ul>

      <h2>Measuring curved beds</h2>
      <p>Most real beds curve. Stretch a tape along the centerline for length, measure width every few feet, and average those readings. Multiply length by average width for square footage. Or break the shape into rectangles and triangles, calculate each, and add. Write the square footage down so next season’s top-dress is a thirty-second calculation.</p>

      <h2>When to call a pro / safety</h2>
      <p>Large estate beds, steep slopes, or sites with irrigation and lighting may need a landscape crew. Mulch deliveries can weigh well over a ton per cubic yard of dense product. Protect lawns with plywood if a truck dumps on turf. Follow local fire-safe landscaping rules where they apply near structures.</p>

      <p>Order for the depth you'll keep after settling—not the fluffy pile right out of the bag.</p>

      <h2>Sources</h2>
      <ul class="sources">
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/how-determine-amount-mulch-needed-garden-bed" rel="noopener noreferrer">Iowa State Extension – How to determine amount of mulch needed (2- or 3-cu-ft bags)</a></li>
        <li><a href="https://gardeningsolutions.ifas.ufl.edu/care/planting/mulch/" rel="noopener noreferrer">UF/IFAS – Mulch coverage (~108 sq ft per cu yd at 3 inches)</a></li>
        <li><a href="https://hgic.clemson.edu/factsheet/mulch/" rel="noopener noreferrer">Clemson HGIC – Mulch</a></li>
      </ul>
  `,
  'gravel-types-for-driveways': `      <div class="takeaway"><strong>Quick answer:</strong> Best driveway gravel is <strong>angular crushed stone</strong>—dense grade / crusher run for a compacted base, plus a stable angular surface course. Pea gravel alone rolls under tires. Size orders with the <a href="/calculators/gravel-calculator/">gravel calculator for tons and cubic yards</a>. Formula: <strong>cu&nbsp;yd = L × W × (depth_in ÷ 12) ÷ 27</strong>; tons ≈ yards × (density ÷ 2,000). YardTally’s mid planning density is about 2,700&nbsp;lb/cu&nbsp;yd—confirm with your quarry.</div>

      <h2>What is the best gravel for a driveway?</h2>

      <h2>What size gravel should I use?</h2>
      <p>Match size to the layer. Structural base wants angular crushed stone with fines (dense grade / crusher run / DGA) that locks under a plate. Clean larger rock such as #57 drains well but may not lock as a sole base. Decorative surface stone is often a smaller angular course—not rounded pea gravel alone on a drive lane.</p>

      <h2>What is the cheapest gravel for a driveway?</h2>
      <p>Cheapest per ton is not always cheapest to own. Local quarry dense-grade / crusher run is usually the budget structural choice because it compacts and stays put. Pretty pea gravel can look cheaper on a ticket and still cost you ruts and re-raking. Ask the yard what they actually compact for drives, then size tons with the <a href="/calculators/gravel-calculator/">gravel calculator</a>.</p>

      <h2>What is DGA / dense grade aggregate?</h2>
      <p>DGA (dense-graded aggregate), dense grade, and crusher run are regional names for angular crushed stone mixed with stone dust and fines so it locks into a firm mat when compacted in lifts. That is the usual driveway base product—not the same as open drain rock. Product names vary by quarry; ask what they compact for residential drives.</p>

      <h2>Crushed rock vs gravel — does the label matter?</h2>
      <p>In yard talk, “crushed rock” usually means angular fractured stone; “gravel” can mean rounded river stone or a loose catch-all. For a driving surface and base, angular crushed rock that locks beats rounded gravel. Pea gravel belongs in decorative beds and some drainage jobs—not as the only layer under tires. French drain trenches need clean drain rock after you subtract pipe volume—see the <a href="/calculators/french-drain-gravel-calculator/">French drain gravel calculator</a>.</p>
      <p><strong>Angular crushed stone that locks when compacted—dense grade / crusher run for the base, then a stable angular surface course—not pea gravel alone.</strong> Rounded pea gravel looks neat. It also rolls under tires. I'd keep pea gravel for paths, not drive lanes.</p>
      <p>Think in layers. A thicker compacted base carries loads. A thinner angular surface course gives traction and a finished look. Mixing those jobs into one uncompacted lift is a common reason drives rut in the first winter. On soft clay, contractors often add geotextile under the base so stone doesn't punch into mud. Plug your length, width, and depth into the <a href="/calculators/gravel-calculator/">gravel calculator for tons and cubic yards</a> before you call the yard.</p>

      <h2>What is dense gravel / dense grade?</h2>
      <p><strong>Dense grade (crusher run / road base) is angular crushed stone mixed with stone dust and fines so it locks into a firm mat when compacted in lifts.</strong> Clean stone such as #57 has fewer fines, drains well, and may not lock as tightly for a structural base. Product names vary by quarry—ask what they actually compact for drives.</p>
      <p>Drainage and crown matter as much as stone type. Water that sits in wheel paths pumps fines upward and creates potholes. A slight crown, open edges, or a defined ditch keeps the section drier. Clemson’s porous-pavement overview is useful context when you're comparing impermeable pavement with gravel or permeable systems that let water infiltrate.</p>

      <h2>How do I convert driveway gravel to tons?</h2>
      <p><strong>Cu&nbsp;yd = length × width × (depth inches ÷ 12) ÷ 27, then tons = cu&nbsp;yd × (density lb/cu&nbsp;yd ÷ 2,000).</strong> YardTally uses a mid-range planning density near 2,700&nbsp;lb per cu&nbsp;yd. Treat that as a planning assumption, not a universal rule—moisture and rock type change the ticket weight.</p>
      <p>Estimate live with the <a href="/calculators/gravel-calculator/">gravel calculator for tons and cubic yards</a>. If you're building a paver driveway instead of loose gravel, you'll also need a sand setting bed—see the <a href="/calculators/sand-calculator/">sand calculator</a> and <a href="/calculators/paver-calculator/">paver calculator</a>.</p>

      <h2>Planning depths (assumptions, not a design code)</h2>
      <p><strong>Depth depends on soil and traffic—this guide doesn't design structural thickness.</strong> As a DIY planning assumption only, many light residential drives use several inches of compacted base plus a thinner surface course, often landing somewhere in a broad 4–8 inch total range before soft soils or heavier vehicles.</p>
      <p>Soft clay, steep grades, and delivery trucks can need deeper stone or fabric. Confirm with local practice or a contractor. The tables below are quantity planning aids, not a pavement design code.</p>

      <h2>Worked example: 12 × 50 ft driveway</h2>
      <p>A 12 × 50&nbsp;ft drive is <strong>600&nbsp;sq&nbsp;ft</strong>. At a 4-inch planning depth: 600 × (4÷12) = 200&nbsp;cu&nbsp;ft ≈ <strong>7.41&nbsp;cu&nbsp;yd</strong> before waste (~10.0 tons at 2,700&nbsp;lb/cu&nbsp;yd). With a 10% compaction/crowning allowance ≈ <strong>8.15&nbsp;cu&nbsp;yd</strong> (~11.0 tons planning). At 6 inches before waste: 300&nbsp;cu&nbsp;ft ≈ <strong>11.11&nbsp;cu&nbsp;yd</strong> (~15.0 tons). Re-run those numbers in the <a href="/calculators/gravel-calculator/">gravel calculator for tons and cubic yards</a> with your quarry’s density.</p>

      <h2>Worked example: 40 × 10 ft drive</h2>
      <p>Area = 400&nbsp;sq&nbsp;ft. At 4 inches: 400 × (4÷12) = 133.3&nbsp;cu&nbsp;ft ≈ <strong>4.94&nbsp;cu&nbsp;yd</strong> before waste (~6.7 tons planning). With 10% allowance ≈ 5.4&nbsp;cu&nbsp;yd (~7.3 tons). Same footprint with a planning section of 6&nbsp;inches dense-grade base and 2&nbsp;inches clean surface: base ≈ 7.4&nbsp;cu&nbsp;yd; surface ≈ 2.5&nbsp;cu&nbsp;yd. Compact the base in lifts before the surface course.</p>

      <h2>Driveway gravel tonnage table</h2>
      <p>Use these planning volumes before waste; multiply yards by your quarry density ÷ 2,000 for a ticket estimate.</p>
      <div class="table-scroll">
      <table>
        <caption>Approximate stone volume by footprint and depth (before waste; tons use 2,700 lb/cu yd planning density)</caption>
        <thead><tr><th>Drive footprint</th><th>Depth</th><th>Cu ft</th><th>Cu yd</th><th>Tons (planning)</th></tr></thead>
        <tbody>
          <tr><td>40 × 10 ft (400 sq ft)</td><td>2"</td><td>66.7</td><td>2.47</td><td>~3.3</td></tr>
          <tr><td>40 × 10 ft (400 sq ft)</td><td>4"</td><td>133.3</td><td>4.94</td><td>~6.7</td></tr>
          <tr><td>40 × 10 ft (400 sq ft)</td><td>6"</td><td>200.0</td><td>7.41</td><td>~10.0</td></tr>
          <tr><td>12 × 50 ft (600 sq ft)</td><td>4"</td><td>200.0</td><td>7.41</td><td>~10.0</td></tr>
          <tr><td>12 × 50 ft (600 sq ft)</td><td>6"</td><td>300.0</td><td>11.11</td><td>~15.0</td></tr>
        </tbody>
      </table>
      </div>
      <p>The tonnage column is a planning aid only. Your quarry’s weight per cubic yard decides the actual ticket. Add compaction allowance on top when the yard says so.</p>

      <h2>Questions to ask the quarry</h2>
      <p>Ask which stone they compact for a base versus a surface layer, maximum stone size, fines content, whether it's sold by the ton or by the yard, and what density to use after compaction. Share length, width, slope, and soil type. Steeper drives wash out faster with rounded stone. Snow plowing favors a rigid base and stone that resists blade scrape.</p>

      <h2>What usually bites people</h2>
      <ul>
        <li>Crown the drive slightly so water sheds to the edges.</li>
        <li>Compact in lifts; dumping one deep pile and driving over it once isn't compaction.</li>
        <li>Edge restraints reduce shoulder washout.</li>
        <li>Keep organic soil and mulch out of the stone.</li>
        <li>For paver conversions, plan gravel base and sand bedding as separate line items.</li>
      </ul>

      <h2>Common mistakes</h2>
      <ul>
        <li>Using pea gravel as the entire section thickness.</li>
        <li>Ordering by the scoop without measuring length and width.</li>
        <li>Treating a blog’s inches or tons-per-yard as a universal rule for every quarry.</li>
        <li>Blocking drainage so the drive becomes a bathtub.</li>
        <li>Mixing sand-bed paver math into a loose-gravel drive (or the reverse).</li>
      </ul>

      <h2>Maintenance expectations</h2>
      <p>No gravel drive is permanent. Expect to rake it level, fill ruts, and add a thin top-up of stone as traffic and winter weather demand. Weeds establish more easily in loose fines. Good compaction and a crown slow that process. Budget a little stone each year rather than treating the first delivery as the last.</p>

      <h2>When to call a pro / safety / codes</h2>
      <p>Call an excavator or paving contractor for long drives, steep grades, poor soils, heavy vehicles, or when stormwater rules limit runoff onto the street. Utility locates are mandatory before excavating. Confirm driveway aprons and septic locations can handle delivery trucks. Local jurisdictions may regulate curb cuts and drainage.</p>

      <p>Ask the yard which stone they actually compact for drives. Pretty pea gravel and a durable base aren't the same ticket. When you're ready to order, use the <a href="/calculators/gravel-calculator/">gravel calculator for tons and cubic yards</a>.</p>

      <h2>Sources</h2>
      <ul class="sources">
        <li><a href="https://hgic.clemson.edu/factsheet/an-introduction-to-porous-pavement/" rel="noopener noreferrer">Clemson HGIC – An introduction to porous pavement</a></li>
      </ul>
  `,
  'how-to-measure-roof-pitch': `      <div class="takeaway"><strong>Key takeaway:</strong> Roof pitch is inches of rise per 12&nbsp;inches of run. Measure with a level and tape on a rafter or rake when possible. A 6-inch rise over 12&nbsp;inches of run is a 6/12 pitch (about 26.6°). Prefer attic measurements when climbing is unsafe.</div>


      <h2>How do I calculate roof pitch (rise ÷ run over 12)?</h2>
      <p>Pitch (X-in-12) = (rise ÷ run) × 12 when rise and run use the same units. A 6-inch rise over 12 inches of run is a 6/12 pitch. Angle ≈ arctan(rise/run); percent slope = (rise ÷ run) × 100. Convert live with the <a href="/calculators/roof-pitch-calculator/">roof pitch calculator</a>.</p>
      <div class="table-scroll">
      <table>
        <caption>Pitch, degrees, and percent slope</caption>
        <thead><tr><th>Pitch</th><th>Approx. degrees</th><th>Percent slope</th><th>Area factor</th></tr></thead>
        <tbody>
          <tr><td>3/12</td><td>14.0°</td><td>25%</td><td>1.031</td></tr>
          <tr><td>4/12</td><td>18.4°</td><td>33%</td><td>1.054</td></tr>
          <tr><td>6/12</td><td>26.6°</td><td>50%</td><td>1.118</td></tr>
          <tr><td>8/12</td><td>33.7°</td><td>67%</td><td>1.202</td></tr>
          <tr><td>9/12</td><td>36.9°</td><td>75%</td><td>1.250</td></tr>
          <tr><td>12/12</td><td>45.0°</td><td>100%</td><td>1.414</td></tr>
        </tbody>
      </table>
      </div>
      <h2>What does a 6/12 roof pitch mean?</h2>
      <p>Six inches of rise for every 12 inches of run. About 26.6°. Area factor near 1.118. Multiply plan (footprint) area by that factor before you talk in roofing squares. IKO uses the same 6:12 factor of 1.118 in its shingle quantity examples.</p>
      <div class="table-scroll">
      <table>
        <caption>Common pitches with approximate angle and area factor</caption>
        <thead><tr><th>Pitch</th><th>Approx. angle</th><th>Area factor</th></tr></thead>
        <tbody>
          <tr><td>4/12</td><td>18.4°</td><td>1.054</td></tr>
          <tr><td>6/12</td><td>26.6°</td><td>1.118</td></tr>
          <tr><td>8/12</td><td>33.7°</td><td>1.202</td></tr>
          <tr><td>12/12</td><td>45.0°</td><td>1.414</td></tr>
        </tbody>
      </table>
      </div>
      <p><strong>Pitch (X-in-12) = (rise ÷ run) × 12</strong> when rise and run use the same units. <strong>Angle ≈ arctan(rise/run)</strong>. <strong>Area factor ≈ √(1 + (rise/run)²)</strong>. Convert interactively with the <a href="/calculators/roof-pitch-calculator/">roof pitch calculator</a>.</p>

      <h2>How do I measure roof pitch from the attic?</h2>
      <p>Pitch is inches of rise per 12 inches of run. Grab a level and a tape. On a rafter or rake board, mark 12 inches of level run and read the rise. A 6-inch rise over 12 inches of run is a 6/12 pitch (about 26.6°). Prefer attic measurements when climbing outside isn't safe.</p>
      <ol>
        <li>Pick a straight rafter away from hips, valleys, and damaged members.</li>
        <li>Hold a level true horizontal against the rafter bottom (or along a level line).</li>
        <li>At exactly 12&nbsp;inches of horizontal run, measure vertical rise to the rafter.</li>
        <li>Write the reading as X/12. Repeat on a second rafter to catch mixed pitches.</li>
        <li>Enter rise and run in the <a href="/calculators/roof-pitch-calculator/">roof pitch calculator</a> to confirm angle and area factor.</li>
      </ol>
      <p>If that vertical measurement is 5&nbsp;inches, the pitch is 5/12 (about 22.6°, area factor about 1.083). Photograph the level reading so a supplier can sanity-check your number.</p>

      <h2>Why does roof pitch matter for shingles?</h2>
      <p>Pitch converts plan area to actual roof surface and affects product choice. Steeper roofs need more shingles for the same house footprint. Low slopes may need different underlayment or systems. After you know pitch, estimate squares and bundles with the <a href="/guides/how-to-estimate-roofing-shingles/">roofing shingles estimate guide</a> and the <a href="/calculators/roofing-shingles-calculator/">shingles calculator</a>. Shed roof planes: <a href="/calculators/shed-materials-calculator/">shed materials calculator</a>.</p>
      <p>Example: a simple gable with 1,200&nbsp;sq&nbsp;ft of plan area at 6/12 has roof area ≈ 1,200 × 1.118 = 1,342&nbsp;sq&nbsp;ft = 13.42 squares. With about 10% waste → roughly 14.8 squares. At 3 bundles per square (common for many asphalt products per IKO and GAF), that is about 45 bundles before starter and ridge pieces.</p>

      <h2>Can I measure roof pitch from the ground or the roof surface?</h2>
      <p>Ground apps and sight estimates can ballpark pitch, but material orders deserve a direct rise-over-run measurement on a rafter, rake, or drawing. Measuring on the roof surface only makes sense with fall protection, dry conditions, and experience. Prefer the attic when you can reach a rafter safely.</p>

      <div class="takeaway"><strong>Safety:</strong> Never walk a wet, frosty, or steep roof without training and fall protection. Hire a pro when in doubt.</div>

      <h2>What usually bites people</h2>
      <ul>
        <li>Measure more than one rafter. Renovations sometimes mix pitches.</li>
        <li>Keep units consistent. Mixing centimeters of rise with inches of run ruins the ratio.</li>
        <li>Run is horizontal, not along the slope of the rafter.</li>
        <li>Use pitch together with plan dimensions. Pitch alone doesn't tell you how many squares to buy.</li>
      </ul>

      <h2>Common mistakes</h2>
      <ul>
        <li>Walking a wet roof without fall protection to “quickly” check pitch.</li>
        <li>Reporting angle degrees when a supplier asked for X-in-12 (or the reverse).</li>
        <li>Using plan area as shingle area on a steep roof without an area factor.</li>
        <li>Measuring along the rafter slope and calling that “run.”</li>
      </ul>

      <p>Get the pitch from a rafter when you can. Guessing from the curb is how square counts go sideways.</p>
      <h2>Pitch vs slope percent</h2>
      <p>Roofers talk X-in-12. Some drawings show degrees or percent slope. They're related, not interchangeable on a purchase order. A 6/12 pitch is about 26.6° and roughly a 50% grade (6÷12). If a supplier asks for pitch and you answer in degrees, expect a callback.</p>
      <p>Hip and valley roofs can mix pitches. Measure more than one rafter. Renovations and additions sometimes leave you with a 4/12 wing against a 6/12 main—your shingle count needs both area factors, not an average that exists only on paper.</p>

      <h2>What tools do I need for a clean reading?</h2>
      <p>A 24-inch level (or longer), a tape, and a pencil beat phone apps for a purchase order. Mark the 12-inch run on the level if the tool doesn't already show it. Hold the bubble dead center before you read rise. On a dusty rafter, wipe a clean strip so the level isn't sitting on a nail head. Write the pitch on a scrap of paper taped to the level so you don't forget which reading belonged to which plane.</p>
      <p>If attic access is blocked, a rake-board measurement from a ladder can work on a low eave—still treat wet shingles as off-limits. When the roof is too steep or too high, hire the measurement. A wrong pitch factor is cheaper to fix on paper than after the truck leaves short.</p>

      <h2>Sources</h2>
      <ul class="sources">
        <li><a href="https://www.iko.com/na/blog/how-many-shingles-in-a-bundle/" rel="noopener noreferrer">IKO – How many shingles in a bundle (squares, bundles, 6:12 factor 1.118, waste)</a></li>
        <li><a href="https://www.gaf.com/en-us/blog/your-home/how-to-measure-a-roofing-square-3faec381-6f6f-49ff-841f-114c59108f2a" rel="noopener noreferrer">GAF – How to measure a roofing square (100 sq ft, bundles per square, overage)</a></li>
      </ul>
  `,
  'grass-seed-per-sq-ft': `      <div class="takeaway"><strong>Key takeaway:</strong> Bag labels and extension charts list grass seed in pounds per 1,000 square feet. Convert with (lawn sq&nbsp;ft ÷ 1,000) × rate. Iowa State PM 1072 publishes exact cool-season mixture rates; warm-season grasses need a Southern extension source.</div>

      <h2>How much grass seed per 1,000 sq ft?</h2>
      <p>Bags and extension charts list seed in pounds per 1,000 square feet, not per single square foot. Convert with (lawn sq&nbsp;ft ÷ 1,000) × rate. Iowa State PM 1072 publishes cool-season mixture rates. Warm-season grasses need a Southern extension source for the right chart.</p>
      <p>YardTally’s <a href="/calculators/grass-seed-calculator/">grass seed calculator</a> uses adjustable defaults in a common cool-season blend ballpark (about 3.5 lb per 1,000 for new lawn and about 1.75 lb per 1,000 for overseed). Those defaults are planning aids only. Replace them with the PM 1072 row for your mix or the rate printed on the seed you buy.</p>

      <h2>Iowa PM 1072 seeding rates (lb per 1,000 sq ft)</h2>

      <h2>Grass seed rates per acre (from PM 1072)</h2>
      <p>One acre is 43,560 sq ft (43.56 × 1,000). Multiply Iowa State PM 1072’s lb-per-1,000 rates by 43.56 for a per-acre planning column. Warm-season grasses still need a Southern extension chart—don’t copy these cool-season rows onto bermuda or zoysia.</p>
      <div class="table-scroll">
      <table>
        <caption>Cool-season seed from Iowa PM 1072 — per 1,000 sq ft and per acre</caption>
        <thead><tr><th>Seed mixture</th><th>lb / 1,000 sq ft</th><th>lb / acre (×43.56)</th></tr></thead>
        <tbody>
          <tr><td>100% Kentucky bluegrass</td><td>1–1.5</td><td>~44–65</td></tr>
          <tr><td>20% perennial ryegrass + 80% bluegrass</td><td>2–2.5</td><td>~87–109</td></tr>
          <tr><td>50% perennial ryegrass + 50% bluegrass</td><td>3–3.5</td><td>~131–152</td></tr>
          <tr><td>50% red fescue + 50% bluegrass</td><td>2.5–3</td><td>~109–131</td></tr>
          <tr><td>100% red fescue</td><td>3.5–4.5</td><td>~152–196</td></tr>
          <tr><td>100% tall fescue</td><td>7–9</td><td>~305–392</td></tr>
        </tbody>
      </table>
      </div>
      <div class="table-scroll">
      <table>
        <caption>Exact cool-season seed rates from Iowa State Extension PM 1072</caption>
        <thead>
          <tr><th>Seed mixture</th><th>lb / 1,000 sq ft</th></tr>
        </thead>
        <tbody>
          <tr><td>100% Kentucky bluegrass</td><td>1–1.5</td></tr>
          <tr><td>20% perennial ryegrass + 80% bluegrass</td><td>2–2.5</td></tr>
          <tr><td>50% perennial ryegrass + 50% bluegrass</td><td>3–3.5</td></tr>
          <tr><td>50% red fescue + 50% bluegrass</td><td>2.5–3</td></tr>
          <tr><td>100% red fescue</td><td>3.5–4.5</td></tr>
          <tr><td>100% tall fescue</td><td>7–9</td></tr>
        </tbody>
      </table>
      </div>
      <p>Iowa’s tall fescue page repeats the 7–9 lb per 1,000 recommendation and notes a 90–95% tall fescue / 5–10% Kentucky bluegrass mix can help uniformity. Warm-season grasses such as bermudagrass and zoysia often use vegetative planting or different seed products. Don't invent rates here. Check a Southern university extension fact sheet for your species and county.</p>

      <h2>Sod, fertilizer, or seed—which page?</h2>
      <p><strong>Seed pounds</strong> live on this guide and the <a href="/calculators/grass-seed-calculator/">grass seed calculator</a>. Instant turf is square feet of rolls/pallets—use the <a href="/calculators/sod-calculator/">sod calculator</a> (don’t convert seed lb into sod tickets). After establishment, size product pounds from the bag’s first N-P-K number with the <a href="/calculators/fertilizer-calculator/">lawn fertilizer calculator</a>; the <a href="/guides/fertilizer-nitrogen-per-1000-sq-ft/">fertilizer nitrogen per 1,000 sq ft</a> guide walks the label math without the area takeoff.</p>

      <h2>Worked example: 50 × 40 ft lawn</h2>
      <p>A 50 × 40 ft lawn is 2,000 square feet (2 × 1,000). Using the calculator’s default new-lawn rate of 3.5 lb per 1,000:</p>
      <p>(2,000 ÷ 1,000) × 3.5 = <strong>7 lb of seed for a new lawn</strong>.</p>
      <p>At the default overseed rate of 1.75 lb per 1,000: <strong>3.5 lb for overseeding</strong>.</p>
      <p>If your tall-fescue bag follows PM 1072 at 8 lb per 1,000 on bare soil, the same yard needs 16 lb. That is more than double the cool-season blend default. Before seeding, thin thatch, rake bare spots, and consider a light topdressing so seed contacts soil. Estimate fill with the <a href="/calculators/topsoil-calculator/">topsoil calculator</a>, then compare products in <a href="/guides/topsoil-vs-garden-soil/">topsoil vs garden soil</a>. Prefer instant turf instead of seed? Size rolls and pallets with the <a href="/calculators/sod-calculator/">sod calculator</a> (area + waste → pieces)—don’t use seed lb rates for sod tickets. After establishment, see <a href="/guides/fertilizer-nitrogen-per-1000-sq-ft/">fertilizer nitrogen per 1,000 sq ft</a> and the <a href="/calculators/fertilizer-calculator/">fertilizer calculator</a>.</p>

      <h2>Cool-season timing (PM 1072)</h2>
      <p>PM 1072 says the best time to seed a lawn in Iowa is between mid-August and mid/late September. Lawns can still establish as late as late September in central Iowa and early October in southern Iowa. Late summer planting is preferred to spring because warm soil and cool nights favor seedlings. Spring seeding is possible with irrigation but often fights more annual weeds. Seeding from late May to mid-August is extremely difficult and usually unsuccessful per that publication.</p>

      <h2>Overseed timing: cool-season vs warm-season</h2>
      <p>Timing beats dumping seed on a hot, dry lawn. Use the bag’s overseed rate (often lower than new-lawn)—don’t invent a universal half-rate rule.</p>
      <div class="table-scroll">
      <table>
        <caption>Planning windows (confirm local extension)</caption>
        <thead><tr><th>Lawn type</th><th>Best overseed window</th><th>Notes</th></tr></thead>
        <tbody>
          <tr><td>Cool-season (PM 1072 Iowa)</td><td>Mid-August to mid/late September</td><td>Late summer preferred; spring possible with irrigation; late May–mid-August usually fails per PM 1072</td></tr>
          <tr><td>Cool-season late edge</td><td>Into late Sept (central IA) / early Oct (southern IA)</td><td>Still from PM 1072 establishment timing</td></tr>
          <tr><td>Warm-season (bermuda, zoysia, etc.)</td><td>Late spring / early summer after soil warms</td><td>Follow a Southern university extension sheet for species and county—rates and windows are not in PM 1072</td></tr>
        </tbody>
      </table>
      </div>

      <p>Bag labels that claim “covers X square feet” assume a specific lb-per-1,000 rate. Recalculate from the printed rate and your measured area instead of trusting the marketing coverage claim alone.</p>

      <h2>Is grass seed sold in pounds per square foot?</h2>
      <p>Usually no. Bags and extension charts list pounds per 1,000 square feet. To get an approximate pounds-per-square-foot figure, divide the lb-per-1,000 rate by 1,000 (for example, 3.5 lb per 1,000 is 0.0035 lb per sq ft). Keep the 1,000-sq-ft rate as the working number so you match the bag and PM 1072.</p>

      <h2>Is overseeding half the new-lawn rate?</h2>
      <p>Often lower, but not always exactly half. Use the overseed line on your bag. Tall fescue that clumps may need interseeding with the same species every few years. Iowa’s tall fescue guidance discusses that separately from a full new-lawn rate. Don't invent a universal half-rate rule.</p>

      <h2>Step-by-step: buy the right amount of seed</h2>
      <ol>
        <li>Measure each lawn rectangle (or break irregular shapes into rectangles) and add square feet.</li>
        <li>Decide new lawn vs overseed.</li>
        <li>Pick the PM 1072 mixture row that matches your seed, or read the bag’s lb per 1,000 rate.</li>
        <li>Compute seed pounds with the formula above or the <a href="/calculators/grass-seed-calculator/">grass seed calculator</a>.</li>
        <li>Buy a little extra for thin spots and calibration error.</li>
        <li>Divide seed in half and walk perpendicular passes for even coverage.</li>
        <li>Keep the surface moist until seedlings establish; avoid a hard crust.</li>
      </ol>

      <h2>Tips for even coverage</h2>
      <ul>
        <li>Match spreader settings to the bag chart when provided.</li>
        <li>Mix seed in the hopper so fines don't settle and stripe the lawn.</li>
        <li>Flag irrigation heads and edges so corners don't get a double dump.</li>
        <li>Read purity and germination on the seed tag; cheap bags with high inert matter deliver less live seed per pound.</li>
        <li>Pair seeding with soil testing before heavy fertilizer programs.</li>
      </ul>

      <h2>Common mistakes</h2>
      <ul>
        <li>Using a new-lawn rate on dense existing turf.</li>
        <li>Assuming a blog’s “oz per sq ft” equals every bag.</li>
        <li>Seeding onto hard, unrepaired soil without scarifying or topdressing.</li>
        <li>Copying cool-season rates onto bermuda or zoysia without a Southern source.</li>
        <li>Watering so heavily that seed washes into clumps.</li>
      </ul>

      <p>Match the bag rate to new lawn vs overseed. Buying “enough seed” without that split is how bags go stale in the garage.</p>

      <h2>Sources</h2>
      <ul class="sources">
        <li><a href="https://yardandgarden.extension.iastate.edu/files/inline-files/PM1072.pdf" rel="noopener noreferrer">Iowa State Extension – Establishing a Lawn from Seed (PM 1072)</a></li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/all-about-tall-fescue-low-maintenance-alternative-kentucky-bluegrass" rel="noopener noreferrer">Iowa State Extension – Turf-type tall fescue seeding rates</a></li>
      </ul>
  `,
  'fertilizer-nitrogen-per-1000-sq-ft': `      <div class="takeaway"><strong>Key takeaway:</strong> Product pounds = (nitrogen pounds you want per 1,000 sq&nbsp;ft) ÷ (N% as a decimal). Example: 1&nbsp;lb&nbsp;N with a 30-0-4 bag → 1 ÷ 0.30 ≈ 3.3&nbsp;lb of product per 1,000&nbsp;sq&nbsp;ft. Follow the label, soil test, and any local turf nutrient law.</div>

      <h2>How do I calculate fertilizer for 1 lb N per 1000?</h2>
      <p>Product pounds = (nitrogen pounds you want per 1,000 sq&nbsp;ft) ÷ (N% as a decimal). Want 1&nbsp;lb&nbsp;N from a 30-0-4 bag? That's 1 ÷ 0.30 ≈ 3.3&nbsp;lb of product per 1,000&nbsp;sq&nbsp;ft. Follow the label, a soil test, and any local turf nutrient law. Don't chase a "more is greener" hunch.</p>
      <p>Plain-language formulas:</p>
      <p><strong>Product lb per 1,000 sq ft = N lb desired per 1,000 ÷ (N percent ÷ 100).</strong></p>
      <p><strong>Total product lb = (lawn sq ft ÷ 1,000) × product lb per 1,000.</strong></p>

      <h2>What does 30-0-4 mean?</h2>
      <p>Thirty percent nitrogen, zero phosphate, and four percent potash by weight. A 10 lb bag of 30-0-4 contains about 3 lb of nitrogen (10 × 0.30). Pennsylvania’s homeowner fertilizer page walks through the same label math: convert the first number to a decimal and multiply by the product pounds you spread per 1,000 sq ft to find actual nitrogen delivered.</p>
      <p>Skip phosphorus unless a soil test or an establishment exception allows it under local rules. Many turf laws restrict phosphate on established lawns.</p>

      <h2>How much 10-10-10 fertilizer per 1,000 sq ft?</h2>
      <p>10-10-10 is 10% nitrogen. For 1 lb actual N per 1,000 sq ft you need 1 ÷ 0.10 = <strong>10 lb of product per 1,000</strong>. A 5,000 sq ft lawn at that rate needs about 50 lb of 10-10-10. That also delivers 1 lb phosphate and 1 lb potash per 1,000—often more phosphorus than an established lawn needs. Prefer a soil test before routine 10-10-10 on mature turf; many jurisdictions restrict phosphate on established lawns.</p>

      <h2>How much starter fertilizer per 1,000 sq ft?</h2>
      <p>Starter products often run higher in the middle N-P-K number for new seed. Use the coverage rate printed on the bag, or enter the nitrogen target and first N-P-K number in the <a href="/calculators/fertilizer-calculator/">fertilizer calculator</a>. Do not invent a starter rate from a blog—labels and local phosphate rules win. Overseeding thin turf may need a different product than bare-soil establishment.</p>

      <h2>Can I use liquid lawn fertilizer the same way?</h2>
      <p>Yes for nitrogen math if the label lists N-P-K percent by weight (or clear lb N per gallon). Convert your target lb N into product pounds or gallons with the same N fraction. Hose-end concentrates vary—follow the label for water volume and settings. The calculator gives product pounds; you still mix per the jug.</p>

      <h2>Is 1 lb N always correct?</h2>
      <p>No. One pound of nitrogen per 1,000 sq ft is a planning example, not a universal prescription. Penn State discusses about 2 lb N per 1,000 per season as a starting annual rate. Pennsylvania law caps total N near 0.9 lb per 1,000 per application. Split that ~2 lb annual starting rate into thirds to stay under the 0.9 cap.</p>
      <p>Species matter too. Iowa State’s tall fescue guidance says a single late-October/early-November application of about 1 lb N per 1,000 sq ft may be adequate for low-maintenance tall fescue. Higher-maintenance schedules add smaller spring and fall amounts. Match the grass and the law where you live.</p>

      <h2>Worked example: 50 × 40 ft lawn, 30-0-4, 1 lb N per 1,000</h2>
      <p>Area = 50 × 40 = 2,000 sq ft. Target = 1 lb nitrogen per 1,000 sq ft. Analysis = 30-0-4.</p>
      <p>Product per 1,000 = 1 ÷ 0.30 ≈ 3.333 lb.</p>
      <p>Total product for 2,000 sq ft = 2 × 3.333 ≈ <strong>6.67 lb of 30-0-4</strong> (matches the fertilizer calculator for these inputs).</p>
      <p>If the same nitrogen target used a 25-0-5 product, product per 1,000 = 1 ÷ 0.25 = 4 lb, and the 2,000 sq ft lawn would need about 8 lb of product. Pair fertility with cultural care. Returning clippings recycles nutrients. Seeding thin areas is a separate calculation; see <a href="/guides/grass-seed-per-sq-ft/">grass seed per 1,000 sq ft</a> and the <a href="/calculators/grass-seed-calculator/">grass seed calculator</a>.</p>

      <h2>Quick conversion table</h2>
      <div class="table-scroll">
      <table>
        <caption>Product pounds per 1,000 sq ft to deliver 1 lb actual nitrogen</caption>
        <thead>
          <tr><th>Fertilizer N%</th><th>Product lb / 1,000 for 1 lb N</th><th>Product for 2,000 sq ft</th></tr>
        </thead>
        <tbody>
          <tr><td>16%</td><td>6.25</td><td>12.5 lb</td></tr>
          <tr><td>20%</td><td>5.0</td><td>10.0 lb</td></tr>
          <tr><td>25%</td><td>4.0</td><td>8.0 lb</td></tr>
          <tr><td>30%</td><td>≈3.33</td><td>≈6.67 lb</td></tr>
          <tr><td>32%</td><td>3.125</td><td>6.25 lb</td></tr>
        </tbody>
      </table>
      </div>
      <p>If your target is 0.67 lb N per 1,000 (one-third of a 2 lb annual starting rate), multiply every product figure by 0.67. If the bag prints “covers X sq ft,” verify that the implied nitrogen matches your plan and local limits.</p>

      <h2>Step-by-step</h2>
      <ol>
        <li>Soil-test for pH, phosphorus, and potassium.</li>
        <li>Choose an annual nitrogen budget (Penn State’s ~2 lb starting discussion is one cool-season reference) and split it across active growth, often into two or three applications.</li>
        <li>Confirm any state per-application cap (Pennsylvania: 0.9 lb total N per 1,000 unless enhanced-efficiency rules apply).</li>
        <li>Read the three-number analysis on the bag.</li>
        <li>Compute product pounds with the formula or the <a href="/calculators/fertilizer-calculator/">fertilizer calculator</a>.</li>
        <li>Calibrate the spreader; keep product off hardscapes and storm drains.</li>
        <li>Water in if the label says to; avoid applying before heavy runoff-producing storms.</li>
      </ol>

      <h2>Field notes</h2>
      <ul>
        <li>Prefer products with a meaningful slow-release nitrogen fraction when the label offers that option.</li>
        <li>Raise mowing height within the grass’s recommended range.</li>
        <li>Measure lawn area carefully; guessing “a quarter acre” can double your product buy.</li>
        <li>Store opened bags dry and sealed.</li>
        <li>For low-maintenance tall fescue, Iowa’s late-fall 1 lb N application is a species-specific option, not a rule for every lawn.</li>
      </ul>

      <h2>Skip these</h2>
      <ul>
        <li>Spreading “one bag per lawn” without doing N math.</li>
        <li>Confusing product pounds with nitrogen pounds.</li>
        <li>Applying the full annual nitrogen budget in a single spring dump.</li>
        <li>Ignoring state or municipal fertilizer restrictions near water.</li>
        <li>Fertilizing drought-dormant turf expecting a miracle green-up.</li>
      </ul>

      <p>Do the N math once on paper, then set the spreader. More product isn't more lawn if you've already hit the nitrogen target.</p>

      <h2>Sources</h2>
      <ul class="sources">
        <li><a href="https://extension.psu.edu/spring-tips-for-a-watershed-friendly-yard" rel="noopener noreferrer">Penn State Extension – Spring tips for a watershed-friendly yard (~2 lb N/1,000 starting annual rate)</a></li>
        <li><a href="https://www.pa.gov/agencies/pda/plants-land-water/fertilizer/homeowners-and-applicators" rel="noopener noreferrer">Pennsylvania PDA – Homeowner fertilizer limits (0.9 lb total N/application)</a></li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/all-about-tall-fescue-low-maintenance-alternative-kentucky-bluegrass" rel="noopener noreferrer">Iowa State Extension – Tall fescue fertility (about 1 lb N late fall for low-maintenance lawns)</a></li>
      </ul>
  `,
  'raised-bed-soil-mix-4x8': `      <div class="takeaway"><strong>Key takeaway:</strong> A classic 4×8 vegetable bed filled 12 in deep holds <strong>32 cu ft</strong> (about 1.19 cu yd)—roughly 22 bags at 1.5 cu ft, 16 at 2 cu ft, or 11 at 3 cu ft. Iowa State Extension’s raised-bed FAQ lists equal parts topsoil, organic matter, and coarse sand, or about 70% topsoil and 30% compost. Many square-foot gardeners instead split that 32 cu ft into Mel’s Mix–style thirds (~10.7 cu ft each of compost, peat, and vermiculite).</div>

      <h2>How much soil for a 4×8 vegetable bed?</h2>
      <p>Interior math first: 4 × 8 × (depth ÷ 12). At a foot of fill you need 32 cu ft. That’s the workhorse backyard footprint—wide enough for tomatoes and peppers in a grid, short enough that you can still reach the middle from either long side without walking on the mix.</p>
      <p>Run the numbers in the <a href="/calculators/raised-bed-soil-calculator/">raised bed soil calculator</a> if you change depth. Paths and leveling outside the box belong on the <a href="/calculators/topsoil-calculator/">topsoil calculator</a>. After planting, check the <a href="/guides/mulch-depth-guide/">mulch depth guide</a> and the <a href="/guides/mulch-for-common-garden-beds/">mulch for common garden beds</a> chart. Bag labels make more sense once you’ve read <a href="/guides/topsoil-vs-garden-soil/">topsoil vs garden soil</a>.</p>
      <p>Smaller patio or bulk-delivery sizes: <a href="/guides/raised-bed-soil-mix-4x4/">4×4</a>, <a href="/guides/raised-bed-soil-mix-3x6/">3×6</a>, and <a href="/guides/raised-bed-soil-mix-4x12/">4×12</a>.</p>

      <h2>Mel’s Mix–style volumes for a 4×8</h2>
      <p>Square Foot Gardening’s Mel’s Mix is a popular soilless-style blend: one-third compost, one-third peat moss (or a peat alternative), and one-third coarse vermiculite by volume. On a full 32 cu ft fill that’s about <strong>10.7 cu ft of each</strong>. You’re buying structure and drainage, not native mineral soil—plan for annual compost top-offs as the organic fraction shrinks.</p>
      <p>Iowa State Extension takes a different route. Their FAQ calls equal parts topsoil, organic matter, and coarse sand an excellent mix, or about 70% topsoil with 30% compost. At 32 cu ft, equal parts are also ~10.7 cu ft each; a 70/30 split is about <strong>22.4 cu ft topsoil and 9.6 cu ft compost</strong>. Pick Mel’s Mix or an Iowa-style mineral blend—don’t dump both recipes into the same box.</p>

      <h2>Depth table: 6, 8, 10, and 12 inches</h2>
      <p>Depth is finished soil after settling, not board height if you leave freeboard. Bag counts use ceil(cu ft ÷ bag size) for common 1.5, 2, and 3 cu ft bags.</p>
      <div class="table-scroll">
      <table>
        <caption>4×8 ft interior fill volumes and bag counts by depth</caption>
        <thead>
          <tr><th>Depth</th><th>Cu ft</th><th>Cu yd</th><th>~1.5 cu ft bags</th><th>~2 cu ft bags</th><th>~3 cu ft bags</th></tr>
        </thead>
        <tbody>
          <tr><td>6"</td><td>16</td><td>0.59</td><td>11</td><td>8</td><td>6</td></tr>
          <tr><td>8"</td><td>21.3</td><td>0.79</td><td>15</td><td>11</td><td>8</td></tr>
          <tr><td>10"</td><td>26.7</td><td>0.99</td><td>18</td><td>14</td><td>9</td></tr>
          <tr><td>12"</td><td>32</td><td>1.19</td><td>22</td><td>16</td><td>11</td></tr>
        </tbody>
      </table>
      </div>
      <p>Shallow 6–8 in fills suit leafy greens when roots can punch into loosened native soil below. Tomatoes, peppers, and root crops usually want closer to a foot of media—especially on a patio where the box is the entire root zone.</p>

      <h2>Worked example: first fill at 12 inches</h2>
      <p>Interior footprint = 32 sq ft. At 12 in: 32 × 1 = <strong>32 cu ft ≈ 1.19 cu yd</strong>. Shopping Mel’s Mix thirds means three ~10.7 cu ft piles (compost / peat / vermiculite). Shopping Iowa 70/30 means ~22.4 cu ft topsoil plus ~9.6 cu ft compost. Bagged only at 1.5 cu ft: about <strong>22 bags</strong> before you mix products.</p>
      <p>Formula reminder: <strong>cu ft = L × W × (depth in ÷ 12)</strong>; <strong>cu yd = cu ft ÷ 27</strong>. Measure inside the boards—outside length quietly pads the order.</p>

      <h2>Worked example: spring top-off after settling</h2>
      <p>A year later the bed often sinks an inch or two as air pockets collapse and compost breaks down. A 2 in top-off across 32 sq ft is 32 × (2÷12) = <strong>5.3 cu ft</strong>—about four 1.5 cu ft bags of compost-heavy mix, or two 3 cu ft bags. You’re refreshing the surface, not rebuilding Mel’s Mix from scratch. Water it in, then mulch; see the mulch depth guide for 2–3 in bed norms.</p>

      <h2>Building and filling a 4×8 for vegetables</h2>
      <ol>
        <li>Level the frame on well-drained ground; tape the interior 4×8, not the outside of the lumber.</li>
        <li>Pick depth for your crops (many vegetable beds land near 10–12 in of quality media).</li>
        <li>Decide Mel’s Mix thirds or an Iowa-style topsoil/compost (/sand) recipe—one coherent plan.</li>
        <li>Strip sod if needed and loosen native soil at the base so layers don’t perch water.</li>
        <li>Add mix in lifts, blending as Iowa recommends when you’re using mineral soil; don’t compact like road base.</li>
        <li>Water to settle, top off once, soil-test after a few weeks, then plant and mulch.</li>
      </ol>

      <h2>What usually bites a 4×8 build</h2>
      <ul>
        <li>Ordering from outside board dimensions on a “4×8 kit” that measures smaller inside.</li>
        <li>Filling only with compost or manure—too rich, too soft, and it shrinks hard.</li>
        <li>Skipping drainage on a sealed patio so the classic veg bed becomes a bathtub.</li>
        <li>Treating Mel’s Mix vermiculite volumes as optional fluff; without aeration the bed packs.</li>
        <li>Forgetting annual organic matter; carbon burns down and the rim shows bare board.</li>
      </ul>

      <h2>Depth vs native soil contact</h2>
      <p>Oregon State Extension notes that when a frame sits on native soil, loosening about 6 in below and blending as you fill (sometimes called double digging) helps roots push deeper than the board height alone. On a classic 4×8 vegetable bed over lawn, that trick stretches a 10–12 in purchased fill. On a sealed patio you don’t get that bonus—plan the full root depth inside the box and favor freer-draining mixes.</p>

      <h2>When bags still beat bulk on a 4×8</h2>
      <p>At ~1.2 cu yd you’re near the usual bulk-delivery break-even, but bagged Mel’s Mix components (especially vermiculite) are often sold in bags anyway. If the truck can’t reach the backyard, 22 of the 1.5 cu ft bags—or 11 of the 3 cu ft size—still finish a 12 in fill without a driveway pile. For true bulk economics on a longer box, jump to the <a href="/guides/raised-bed-soil-mix-4x12/">4×12 guide</a>.</p>

      <h2>Sources</h2>
      <ul class="sources">
        <li><a href="https://yardandgarden.extension.iastate.edu/faq/what-would-be-good-soil-mix-raised-bed" rel="noopener noreferrer">Iowa State Extension – What would be a good soil mix for a raised bed?</a></li>
        <li><a href="https://extension.umaine.edu/publications/2761e/" rel="noopener noreferrer">University of Maine Extension – Gardening in Small Spaces (Bulletin #2761; Square Foot Gardening mix = equal volumes peat or coir, coarse vermiculite, and compost; 4×4 at 6 in needs 8 cu ft)</a></li>
        <li><a href="https://squarefootgardening.org/method/" rel="noopener noreferrer">Square Foot Gardening Foundation – Method (Mel’s Mix equal volumes compost, peat or coir, coarse vermiculite)</a></li>
        <li><a href="https://extension.oregonstate.edu/catalog/pub/fs-270-raised-bed-gardening" rel="noopener noreferrer">Oregon State Extension – Raised bed gardening (FS 270; loosen native soil under framed beds)</a></li>
      </ul>
  `,
  'raised-bed-soil-mix-4x4': `      <div class="takeaway"><strong>Key takeaway:</strong> A square 4×4 patio or herb bed filled 12 in deep holds <strong>16 cu ft</strong> (about 0.59 cu yd)—roughly <strong>11</strong> bags at 1.5 cu ft, <strong>8</strong> at 2 cu ft, or <strong>6</strong> at 3 cu ft. That’s a weekend cart trip, not a dump-truck order. Iowa State Extension describes equal parts topsoil, organic matter, and coarse sand, or about 70% topsoil and 30% compost—easy to assemble from labeled bags on a sealed patio.</div>

      <h2>How much soil for a 4×4 patio herb bed?</h2>
      <p>Volume is still length × width × depth with interior tape measures. A 4×4 at 12 in is 16 cu ft—half a classic 4×8. Herbs, salad greens, and a couple of compact peppers fit the footprint without needing a bulk yard account.</p>
      <p>Confirm with the <a href="/calculators/raised-bed-soil-calculator/">raised bed soil calculator</a>. Use the <a href="/calculators/topsoil-calculator/">topsoil calculator</a> only for paths beside the box. After planting, skim the <a href="/guides/mulch-depth-guide/">mulch depth guide</a> and <a href="/guides/mulch-for-common-garden-beds/">mulch for common garden beds</a>. Product labels: <a href="/guides/topsoil-vs-garden-soil/">topsoil vs garden soil</a>.</p>
      <p>Other footprints: <a href="/guides/raised-bed-soil-mix-3x6/">3×6</a>, <a href="/guides/raised-bed-soil-mix-4x8/">4×8</a>, and <a href="/guides/raised-bed-soil-mix-4x12/">4×12</a>.</p>

      <h2>UMN-style topsoil/compost ratios on a 4×4</h2>
      <p>University of Minnesota Extension describes an ideal raised-bed mix as roughly <strong>½ to ⅔ topsoil</strong> with <strong>⅓ to ½ plant-based compost</strong>, and warns that too much compost can dry out and repel water. On a 16 cu ft (12 in) fill, a mid-range 60/40 split is about <strong>9.6 cu ft topsoil and 6.4 cu ft compost</strong>. That sits between Iowa’s 70/30 and a 50/50 bag stack—useful when your patio mix arrives as “garden soil” bags that already lean compost-heavy. UMN also notes bulk by the yard is generally cheaper than bags; on a half-yard 4×4, bags still win on convenience unless you’re filling several squares the same weekend.</p>

      <h2>Bag-only shopping list (Iowa-style blend)</h2>
      <p>On hardscape you usually can’t scrape native soil into the mix, so bagged components matter. Iowa’s FAQ lists equal parts topsoil, organic matter, and coarse sand as an excellent raised-bed recipe—or about 70% topsoil and 30% compost. At 16 cu ft, equal parts are about <strong>5.3 cu ft each</strong>. A 70/30 split is about <strong>11.2 cu ft topsoil and 4.8 cu ft compost</strong>.</p>
      <p>Practical cart math at 12 in depth with 1.5 cu ft bags: roughly four bags of bagged topsoil/garden blend, four bags of compost, and three–four bags of a coarse sand or aeration product if you’re chasing the equal-parts recipe (adjust to the labels you find—bag volumes vary). Prefer a single “raised bed mix” SKU if the store’s blend already mirrors Iowa’s ratios; don’t stack every bag type “just in case.”</p>

      <h2>Depth table: 6, 8, 10, and 12 inches</h2>
      <p>Herb beds on patios often run shallower than tomato boxes because you’re hauling every pound up stairs or across pavers. Counts below use ceil(cu ft ÷ bag size).</p>
      <div class="table-scroll">
      <table>
        <caption>4×4 ft interior fill volumes and bag counts by depth</caption>
        <thead>
          <tr><th>Depth</th><th>Cu ft</th><th>Cu yd</th><th>~1.5 cu ft bags</th><th>~2 cu ft bags</th><th>~3 cu ft bags</th></tr>
        </thead>
        <tbody>
          <tr><td>6"</td><td>8</td><td>0.30</td><td>6</td><td>4</td><td>3</td></tr>
          <tr><td>8"</td><td>10.7</td><td>0.40</td><td>8</td><td>6</td><td>4</td></tr>
          <tr><td>10"</td><td>13.3</td><td>0.49</td><td>9</td><td>7</td><td>5</td></tr>
          <tr><td>12"</td><td>16</td><td>0.59</td><td>11</td><td>8</td><td>6</td></tr>
        </tbody>
      </table>
      </div>
      <p>Six inches works for shallow herbs if drainage is excellent. Eight to ten inches is a sweet spot for basil, parsley, thyme, and salad mixes without turning the patio into a soil warehouse. Go to 12 in if you want a dwarf tomato or deeper-rooted annuals in the same square.</p>

      <h2>Worked example: bag-only first fill at 10 inches</h2>
      <p>Interior footprint = 16 sq ft. At 10 in: 16 × (10÷12) = <strong>13.3 cu ft ≈ 0.49 cu yd</strong>. That’s about <strong>9</strong> of the 1.5 cu ft bags, <strong>7</strong> of the 2 cu ft bags, or <strong>5</strong> of the 3 cu ft bags. Split Iowa 70/30 as ~9.3 cu ft topsoil-side product and ~4.0 cu ft compost. Everything fits in one car trunk if you make two trips—or one trip with 3 cu ft bags.</p>

      <h2>Worked example: midseason top-off without a truck</h2>
      <p>After the first summer, a 4×4 often needs about 1–2 in of compost on top. Two inches over 16 sq ft is <strong>2.7 cu ft</strong>—two 1.5 cu ft compost bags with a little left, or one 3 cu ft bag. No bulk delivery, no pile on the driveway. Water lightly, scratch the compost into the top inch, and remulch so herbs don’t dry out on reflective pavers.</p>

      <h2>Patio and weight notes for a 4×4</h2>
      <p>Wet soil is dense. A full 12 in 4×4 is a serious load for a second-story deck or rooftop that wasn’t designed for planters—check structure before you fill. On grade-level concrete, drill or leave drainage gaps so the square box doesn’t pond. Fabric under the bed is optional; on a patio you’re mostly stopping grit from staining the slab, not fighting turf weeds.</p>

      <h2>Step-by-step bag fill</h2>
      <ol>
        <li>Set the square frame level on pavers or a deck with proper drainage; confirm a true 4×4 interior.</li>
        <li>Choose depth for herbs vs deeper crops (8–10 in is common for herb-only boxes).</li>
        <li>Buy one Iowa-aligned recipe in bags—equal parts or ~70/30—or a labeled raised-bed mix.</li>
        <li>Stage bags next to the bed; cut and pour in lifts so you can stir without compacting.</li>
        <li>Water to settle, top off once, plant, then mulch lightly so stems stay dry.</li>
      </ol>

      <h2>Mistakes that hit small patio beds</h2>
      <ul>
        <li>Buying “4×4” volume from outside kit dimensions when the liner is smaller.</li>
        <li>Using only potting mix meant for containers; it can be too light and hydrophobic when it dries.</li>
        <li>Skipping drainage holes or a gap at the base on sealed hardscape.</li>
        <li>Ordering bulk for 0.5 cu yd and paying a short-load fee that exceeds bag prices.</li>
        <li>Assuming every “garden soil” bag matches mineral topsoil—read the <a href="/guides/topsoil-vs-garden-soil/">comparison guide</a>.</li>
      </ul>

      <h2>Sources</h2>
      <ul class="sources">
        <li><a href="https://yardandgarden.extension.iastate.edu/faq/what-would-be-good-soil-mix-raised-bed" rel="noopener noreferrer">Iowa State Extension – What would be a good soil mix for a raised bed?</a></li>
        <li><a href="https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/raised-bed-gardens" rel="noopener noreferrer">University of Minnesota Extension – Raised bed gardens (about ½–⅔ topsoil with ⅓–½ compost; bulk usually cheaper than bags)</a></li>
        <li><a href="https://extension.umaine.edu/publications/2761e/" rel="noopener noreferrer">University of Maine Extension – Gardening in Small Spaces (Bulletin #2761; 4×4 Square Foot bed at 6 in ≈ 8 cu ft of mix)</a></li>
      </ul>
  `,
  'raised-bed-soil-mix-3x6': `      <div class="takeaway"><strong>Key takeaway:</strong> A narrow 3×6 bed filled 12 in deep holds <strong>18 cu ft</strong> (about 0.67 cu yd)—about <strong>12</strong> bags at 1.5 cu ft, <strong>9</strong> at 2 cu ft, or <strong>6</strong> at 3 cu ft. The 3 ft width is the point: you can tend from one side against a wall, balcony rail, or fence without stepping on the soil. Iowa State Extension’s equal-parts or ~70/30 topsoil–compost recipes scale cleanly to this smaller volume.</div>

      <h2>How much soil for a 3×6 narrow-access bed?</h2>
      <p>Interior volume: 3 × 6 × (depth ÷ 12). At 12 in you need 18 cu ft—more than a 4×4, less than a 4×8. Builders pick 3×6 when a 4 ft width won’t fit a path, when the bed sits against a house wall, or when a balcony only allows reach from the open long side.</p>
      <p>Plug custom depths into the <a href="/calculators/raised-bed-soil-calculator/">raised bed soil calculator</a>. Leveling outside the box: <a href="/calculators/topsoil-calculator/">topsoil calculator</a>. Mulch after planting: <a href="/guides/mulch-depth-guide/">mulch depth guide</a> and <a href="/guides/mulch-for-common-garden-beds/">mulch for common garden beds</a>. Bag types: <a href="/guides/topsoil-vs-garden-soil/">topsoil vs garden soil</a>.</p>
      <p>Compare footprints: <a href="/guides/raised-bed-soil-mix-4x4/">4×4</a>, <a href="/guides/raised-bed-soil-mix-4x8/">4×8</a>, and <a href="/guides/raised-bed-soil-mix-4x12/">4×12</a>.</p>

      <h2>Why 3 ft wide changes the fill plan</h2>
      <p>Reach beats raw square footage. From one side you can comfortably work about 18–24 in into the bed; a 3 ft width leaves a manageable far edge without boot prints in the mix. Against a wall, leave a small air gap behind the boards so siding stays dry and you can still fish out weeds at the back.</p>
      <p>Balcony and railing installs add weight limits and drainage rules. Eighteen cubic feet of wet media is still heavy—lighter soilless blends help, but Iowa’s mineral recipes assume you can support the load. If the structure is marginal, drop depth to 8–10 in and grow shallow crops rather than forcing a 12 in fill.</p>

      <h2>Width guidance from Clemson</h2>
      <p>Clemson HGIC keeps raised beds about <strong>3 to 4 ft wide</strong> so you can reach the center without stepping in—exactly why a 3×6 exists. Their factsheet also talks about working a 2–3 in organic layer into existing soil and keeping compost in roughly the <strong>10–20%</strong> range of total media when you’re amending on-grade soil (too little or too much compost both cause trouble). That’s a lighter compost dose than Iowa’s ~30% full-fill recipe. On a narrow against-wall bed over decent native soil, you can loosen the base, add a thinner purchased lift, and let roots finish in the ground below—then your bag count drops below the full 18 cu ft table.</p>

      <h2>Iowa mix volumes at 3×6</h2>
      <p>Iowa State Extension describes equal parts topsoil, organic matter, and coarse sand as an excellent mix, or about 70% topsoil and 30% compost. At 18 cu ft, equal parts are <strong>6.0 cu ft each</strong>. A 70/30 split is about <strong>12.6 cu ft topsoil and 5.4 cu ft compost</strong>. That’s a tidy weekend haul in 1.5 or 2 cu ft bags without needing a bulk pile in a shared alley.</p>

      <h2>Depth table: 6, 8, 10, and 12 inches</h2>
      <div class="table-scroll">
      <table>
        <caption>3×6 ft interior fill volumes and bag counts by depth</caption>
        <thead>
          <tr><th>Depth</th><th>Cu ft</th><th>Cu yd</th><th>~1.5 cu ft bags</th><th>~2 cu ft bags</th><th>~3 cu ft bags</th></tr>
        </thead>
        <tbody>
          <tr><td>6"</td><td>9</td><td>0.33</td><td>6</td><td>5</td><td>3</td></tr>
          <tr><td>8"</td><td>12</td><td>0.44</td><td>8</td><td>6</td><td>4</td></tr>
          <tr><td>10"</td><td>15</td><td>0.56</td><td>10</td><td>8</td><td>5</td></tr>
          <tr><td>12"</td><td>18</td><td>0.67</td><td>12</td><td>9</td><td>6</td></tr>
        </tbody>
      </table>
      </div>
      <p>Against-wall beds often stop at 8–10 in so the top of the soil sits below window sills and splash lines. Balcony boxes may match railing height for wind protection. Only push to 12 in when the structure and crops both justify the extra media.</p>

      <h2>Worked example: against-wall first fill at 8 inches</h2>
      <p>Interior footprint = 18 sq ft. At 8 in: 18 × (8÷12) = <strong>12 cu ft ≈ 0.44 cu yd</strong>. Bag counts: <strong>8</strong> × 1.5 cu ft, <strong>6</strong> × 2 cu ft, or <strong>4</strong> × 3 cu ft. Iowa 70/30 at this depth is about 8.4 cu ft topsoil-side product and 3.6 cu ft compost. Carry bags along the path beside the house; you don’t need a wheelbarrow runway the way a 4×12 does.</p>

      <h2>Worked example: balcony top-off after wind and watering</h2>
      <p>Exposed balcony beds dry and settle faster. A 1.5 in refresh over 18 sq ft is 18 × (1.5÷12) = <strong>2.25 cu ft</strong>—two 1.5 cu ft compost bags with a scoop left over, or one 2 cu ft bag plus a little from last season’s leftover. Top off before the heat of the day, water gently so fines don’t blow off the rail, then remulch. You’re maintaining a narrow planting strip, not rebuilding a vegetable plot.</p>

      <h2>Access layout tips</h2>
      <ul>
        <li>Keep the open long side clear—tools and harvest baskets need that aisle more than the short ends.</li>
        <li>If both long sides are open, 3 ft width is luxurious; you still shouldn’t step in the bed.</li>
        <li>Run drip line or soaker hose down the center so you aren’t dragging a hose across plantings every evening.</li>
        <li>On shared walls, choose rot-resistant boards and keep soil below the top edge so wet media doesn’t contact siding.</li>
      </ul>

      <h2>Step-by-step for a tight site</h2>
      <ol>
        <li>Dry-fit the 3×6 frame where it will live; confirm you can kneel or sit and reach the back row.</li>
        <li>Choose depth for structure and crops (8–10 in is common against walls or on balconies).</li>
        <li>Calculate cu ft, then shop Iowa equal-parts or 70/30 in bags sized for stair carries.</li>
        <li>Protect flooring or siding with a tarp while you pour; mix in the bed, not in the hallway.</li>
        <li>Water to settle, top off, plant the back row first while you can still lean in, then mulch.</li>
      </ol>

      <h2>Common 3×6 mistakes</h2>
      <ul>
        <li>Copying a 4×8 soil order and overbuying by nearly 2×.</li>
        <li>Pushing the bed flush to siding with no gap or flashing plan.</li>
        <li>Filling 12 in deep on a balcony that can’t take the wet weight.</li>
        <li>Using outside kit dimensions when the liner is closer to 2.5×5.5 ft.</li>
        <li>Treating depth inches as feet in the volume formula.</li>
      </ul>

      <h2>Sources</h2>
      <ul class="sources">
        <li><a href="https://yardandgarden.extension.iastate.edu/faq/what-would-be-good-soil-mix-raised-bed" rel="noopener noreferrer">Iowa State Extension – What would be a good soil mix for a raised bed?</a></li>
        <li><a href="https://hgic.clemson.edu/factsheet/raised-beds/" rel="noopener noreferrer">Clemson HGIC 1257 – Raised Beds (keep beds about 3–4 ft wide for reach; compost often 10–20% when amending existing soil)</a></li>
        <li><a href="https://www.aces.edu/blog/topics/lawn-garden/raised-bed-gardening/" rel="noopener noreferrer">Alabama Extension – Raised Bed Gardening (about 6–12 in soil depth for drainage and rooting)</a></li>
      </ul>
  `,
  'raised-bed-soil-mix-4x12': `      <div class="takeaway"><strong>Key takeaway:</strong> A 4×12 bed filled 12 in deep holds <strong>48 cu ft</strong> (about <strong>1.78 cu yd</strong>)—roughly <strong>32</strong> bags at 1.5 cu ft, <strong>24</strong> at 2 cu ft, or <strong>16</strong> at 3 cu ft. Past about a yard and a half, bulk delivery usually beats bag-by-bag shopping if you can stage a pile. Iowa State Extension’s equal-parts or ~70/30 recipes scale to ~16 cu ft per third, or ~33.6 cu ft topsoil plus ~14.4 cu ft compost. Lasagna layering can cut bought mix by filling lower lifts with carbon-rich debris—still finish with quality media on top.</div>

      <h2>How much soil for a 4×12 bed?</h2>
      <p>Interior math: 4 × 12 × (depth ÷ 12). At a foot of fill you’re looking at 48 cu ft—1.5× a 4×8 at the same depth. Reach across the 4 ft width is unchanged; only the haul distance and delivery math get serious.</p>
      <p>Verify with the <a href="/calculators/raised-bed-soil-calculator/">raised bed soil calculator</a>. Paths and grading: <a href="/calculators/topsoil-calculator/">topsoil calculator</a>. After planting: <a href="/guides/mulch-depth-guide/">mulch depth guide</a> and <a href="/guides/mulch-for-common-garden-beds/">mulch for common garden beds</a>. Product choice: <a href="/guides/topsoil-vs-garden-soil/">topsoil vs garden soil</a>.</p>
      <p>Smaller worked sizes: <a href="/guides/raised-bed-soil-mix-4x4/">4×4</a>, <a href="/guides/raised-bed-soil-mix-3x6/">3×6</a>, and <a href="/guides/raised-bed-soil-mix-4x8/">4×8</a>.</p>

      <h2>Bulk delivery threshold</h2>
      <p>University of Minnesota Extension notes that shorter side boards (about 6 ft or less) warp less than long runs—and that several smaller beds can make crop rotation easier than one long box. A 4×12 still works when you want one continuous harvest row; just expect more bracing on the long sides and plan soil in bulk, not bag carts.</p>
      <p>At 1.78 cu yd for a 12 in fill, most landscape yards will deliver without treating you like a novelty order. Ask about screening, weed seed load, and whether “topsoil” is sandy loam or sticky clay. Stage the pile on cardboard or a tarp near the bed—48 cu ft moved by wheelbarrow is a half-day job, not a lunch break.</p>
      <p>Bag math for comparison: 32 of the 1.5 cu ft bags is a pallet’s worth of lifting. If the truck can’t reach the backyard and you refuse a driveway pile, bags still work—but price-per-foot usually favors bulk once you’re past roughly one cubic yard. Deeper 18 in fills jump to 72 cu ft (~2.67 cu yd); plan labor before you deepen the boards.</p>

      <h2>Iowa mix volumes at bulk scale</h2>
      <p>Iowa State Extension’s raised-bed FAQ lists equal parts topsoil, organic matter, and coarse sand as an excellent mix, or about 70% topsoil and 30% compost. On 48 cu ft, equal parts are <strong>16 cu ft each</strong> (~0.59 cu yd per component). A 70/30 blend is about <strong>33.6 cu ft topsoil and 14.4 cu ft compost</strong>. Order those as bulk fractions when the yard will blend or when you’ll mix on the tarp yourself.</p>

      <h2>Lasagna layering volumes for a 4×12</h2>
      <p>Oregon State Extension’s EM 9559 describes lasagna composting as cardboard (or paper) plus alternating nitrogen-rich “greens” and carbon-rich “browns,” often built 18 in or taller when the pile will settle. In a framed 4×12 you’re usually capping total height at the board rim, so treat lasagna as a <em>lower</em> fill strategy—not a free pass to skip finished media on top.</p>
      <p>Lasagna (sheet) gardening stacks carbon and nitrogen layers—cardboard, leaves, straw, unfinished compost—under a finished growing mix. It doesn’t change the geometry: you still need 48 cu ft of <em>something</em> to reach a 12 in rim. What changes is how much purchased soil you buy.</p>
      <p>Example split many DIYers use on a first fill: roughly the bottom half (~24 cu ft) as layered organic debris that will settle and compost in place, then the top half (~24 cu ft) as Iowa-style finished mix so seeds and transplants sit in stable media. Expect more settling the first season—budget a spring top-off. Don’t bury fresh kitchen scraps against plant stems, and keep the top lift free of large sticks that block roots.</p>

      <h2>Depth table: 6, 8, 10, and 12 inches</h2>
      <div class="table-scroll">
      <table>
        <caption>4×12 ft interior fill volumes and bag counts by depth</caption>
        <thead>
          <tr><th>Depth</th><th>Cu ft</th><th>Cu yd</th><th>~1.5 cu ft bags</th><th>~2 cu ft bags</th><th>~3 cu ft bags</th></tr>
        </thead>
        <tbody>
          <tr><td>6"</td><td>24</td><td>0.89</td><td>16</td><td>12</td><td>8</td></tr>
          <tr><td>8"</td><td>32</td><td>1.19</td><td>22</td><td>16</td><td>11</td></tr>
          <tr><td>10"</td><td>40</td><td>1.48</td><td>27</td><td>20</td><td>14</td></tr>
          <tr><td>12"</td><td>48</td><td>1.78</td><td>32</td><td>24</td><td>16</td></tr>
        </tbody>
      </table>
      </div>
      <p>Even a “shallow” 8 in 4×12 is already 32 cu ft—the same volume as a full-foot 4×8—so bulk thinking starts earlier than the bed’s depth alone suggests.</p>

      <h2>Worked example: bulk first fill at 12 inches</h2>
      <p>Interior footprint = 48 sq ft. At 12 in: <strong>48 cu ft ≈ 1.78 cu yd</strong>. Order about <strong>2 cu yd</strong> if you want a cushion for settling and path spills, or stick close to 1.75–1.8 cu yd if the yard sells fractional yards and you’ll lasagna the bottom. Iowa 70/30 on the full 48 cu ft means ~1.24 cu yd topsoil-side material and ~0.53 cu yd compost. Move the pile the day it arrives so rain doesn’t turn it into a driveway brick.</p>

      <h2>Worked example: spring top-off after lasagna settle</h2>
      <p>Layered beds often drop more than bag-only fills. A 3 in top-off across 48 sq ft is 48 × (3÷12) = <strong>12 cu ft (about 0.44 cu yd)</strong>—eight 1.5 cu ft bags, six 2 cu ft bags, or four 3 cu ft bags of finished compost-rich mix. You’re rebuilding the seedbed on top of last year’s layers, not re-ordering the entire 1.78 cu yd. Water thoroughly so the new lift contacts the old surface without leaving air gaps.</p>

      <h2>Step-by-step bulk + lasagna fill</h2>
      <ol>
        <li>Build the 4×12 on level, drained ground; tape the interior length and width.</li>
        <li>Decide full bought mix vs lasagna lower lifts; calculate cu ft for each zone.</li>
        <li>Schedule bulk delivery (or bag backup) for Iowa equal-parts or 70/30 volumes.</li>
        <li>Lay cardboard/leaves/straw for lasagna zones if using them; wet each layer as you go.</li>
        <li>Wheelbarrow finished mix into the top zone in lifts; blend per Iowa guidance when mixing mineral soil.</li>
        <li>Water to settle, top off, soil-test after settling, plant, then mulch paths and surfaces.</li>
      </ol>

      <h2>What usually bites a 4×12 order</h2>
      <ul>
        <li>Paying bag retail for nearly two yards when the truck could have dumped once.</li>
        <li>Lasagna-only fills with no finished media on top—seeds struggle in coarse debris.</li>
        <li>Measuring outside board length on a 12 ft run (an inch per end adds real volume).</li>
        <li>Leaving a bulk pile for a week so weeds seed into your “clean” topsoil.</li>
        <li>Deepening to 18 in without a labor plan for 72 cu ft.</li>
      </ul>

      <h2>Sources</h2>
      <ul class="sources">
        <li><a href="https://yardandgarden.extension.iastate.edu/faq/what-would-be-good-soil-mix-raised-bed" rel="noopener noreferrer">Iowa State Extension – What would be a good soil mix for a raised bed?</a></li>
        <li><a href="https://extension.oregonstate.edu/catalog/em-9559-sheet-mulching-lasagna-composting-cardboard" rel="noopener noreferrer">Oregon State Extension – Sheet mulching and lasagna composting with cardboard (EM 9559)</a></li>
        <li><a href="https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/raised-bed-gardens" rel="noopener noreferrer">University of Minnesota Extension – Raised bed gardens (bulk cubic-yard buying vs bags)</a></li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/creating-raised-bed-planters" rel="noopener noreferrer">Iowa State Extension – Creating raised bed planters (volume = L × W × wall height; leave room for mulch)</a></li>
      </ul>
  `,
  'how-much-paint-for-a-room': `      <div class="takeaway"><strong>Direct answer:</strong> <strong>1 gallon covers roughly 350–400&nbsp;sq&nbsp;ft</strong> on smooth, primed interior walls (high end of common label bands; YardTally defaults to <strong>350&nbsp;sq&nbsp;ft/gal</strong>). Behr publishes about <strong>250–400&nbsp;sq&nbsp;ft/gal</strong> for several ULTRA / PREMIUM PLUS interiors—use the low end on texture or big color changes. Gallons ≈ paintable area × coats ÷ coverage, then run the <a href="/calculators/paint-calculator/">paint calculator</a>.</div>

      <h2>Paint coverage per gallon (start here)</h2>
      <p>Use the label on the can you buy. Until then, plan inside BEHR’s published interior band of about <strong>250–400 sq ft per gallon per coat</strong> for several ULTRA and PREMIUM PLUS products. YardTally’s <a href="/calculators/paint-calculator/">paint calculator</a> defaults to <strong>350 sq ft/gal</strong>.</p>
      <div class="table-scroll">
      <table>
        <caption>Coverage planning table — sq ft one gallon covers per coat (confirm your can)</caption>
        <thead><tr><th>Surface / situation</th><th>Planning coverage</th><th>Notes</th></tr></thead>
        <tbody>
          <tr><td>Smooth, primed drywall</td><td>~350–400 sq ft/gal</td><td>High end of Behr’s published band</td></tr>
          <tr><td>YardTally default</td><td>350 sq ft/gal</td><td>Mid-range until you override</td></tr>
          <tr><td>Texture, new drywall, color change</td><td>~250–300 sq ft/gal</td><td>Low end; primer may still be required</td></tr>
        </tbody>
      </table>
      </div>
      <h2>Paint coverage by major brand</h2>
      <p>Published coverage bands from manufacturer product data / how-to pages. Always override with the can in your hand—color, porosity, and application method move real spread rate.</p>
      <div class="table-scroll">
      <table>
        <caption>Paint Coverage by Major Brand — typical published interior bands (per gallon, per coat)</caption>
        <thead>
          <tr><th>Brand / line (examples)</th><th>Published coverage</th><th>Source</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>BEHR ULTRA / PREMIUM PLUS interior</td>
            <td>250–400 sq ft/gal</td>
            <td><a href="https://www.behr.com/how-to/interior/determine-how-much-interior-paint-to-buy" rel="noopener noreferrer">BEHR how-to</a></td>
          </tr>
          <tr>
            <td>Sherwin-Williams Duration Home interior</td>
            <td>350–400 sq ft/gal @ recommended film thickness</td>
            <td><a href="https://www.sherwin-williams.com/document/PDS/en/035777883068" rel="noopener noreferrer">Duration Home PDS</a></td>
          </tr>
          <tr>
            <td>Benjamin Moore Regal Select interior</td>
            <td>400–450 sq ft/gal at recommended film thickness</td>
            <td><a href="https://media.benjaminmoore.com/WebServices/prod/assets/production/datasheets/TDS_0547/N547_TDS_US.pdf" rel="noopener noreferrer">Regal Select Flat TDS</a></td>
          </tr>
          <tr>
            <td>Glidden Premium interior (PPG)</td>
            <td>Up to 400 sq ft/gal on primed, smooth, nonporous surfaces</td>
            <td><a href="https://buyat.ppg.com/rep_pafpainttools_files/GLIDDEN/GLN9011N.pdf" rel="noopener noreferrer">Glidden Premium Flat TDS</a></td>
          </tr>
        </tbody>
      </table>
      </div>
      <p>YardTally’s default <strong>350&nbsp;sq&nbsp;ft/gal</strong> sits inside Behr’s band and near the low end of Duration Home’s 350–400 range—sensible mid planning until you override. Room-size takeoffs: <a href="/guides/paint-for-12x12-room/">12×12 room</a>, <a href="/guides/paint-for-12x14-room/">12×14 room</a>.</p>
      <div class="table-scroll">
      <table>
        <caption>Common room sizes → gallons needed (8 ft ceilings, 2 coats @ 350 sq ft/gal)</caption>
        <thead><tr><th>Room (L×W)</th><th>Openings deducted</th><th>Paintable walls</th><th>Gallons (2 coats)</th><th>Buy (same tint)</th></tr></thead>
        <tbody>
          <tr><td>5×8 bath</td><td>1 door + 1 small window</td><td>~173 sq ft</td><td>~1.0 gal</td><td>1 gal</td></tr>
          <tr><td>8×10</td><td>1 door + 1 window</td><td>~253 sq ft</td><td>~1.4 gal</td><td>2 gal</td></tr>
          <tr><td>10×10</td><td>1 door + 1 window</td><td>~285 sq ft</td><td>~1.6 gal</td><td>2 gal</td></tr>
          <tr><td>10×12</td><td>1 door + 1 window</td><td>~317 sq ft</td><td>~1.8 gal</td><td>2 gal</td></tr>
          <tr><td>12×12</td><td>1 door + 2 windows</td><td>~334 sq ft</td><td>~1.9 gal</td><td>2 gal</td></tr>
          <tr><td>12×14</td><td>1 door + 2 windows</td><td>~366 sq ft</td><td>~2.1 gal</td><td>3 gal</td></tr>
          <tr><td>12×16</td><td>1 door + 2 windows</td><td>~398 sq ft</td><td>~2.3 gal</td><td>3 gal</td></tr>
          <tr><td>14×16</td><td>1 door + 2 windows</td><td>~430 sq ft</td><td>~2.5 gal</td><td>3 gal</td></tr>
        </tbody>
      </table>
      </div>
      <p>Door ≈ 20 sq ft and window ≈ 15 sq ft in these rows (same defaults as the calculator). Metric shoppers: ~8.6 m² per liter ≈ 350 sq ft per gallon. Always override coverage with the product data sheet.</p>

      <h2>How many square feet does a gallon of paint cover?</h2>
      <p>BEHR lists about 250–400 sq ft per gallon per coat for several ULTRA and PREMIUM PLUS interior paints. YardTally defaults to 350. Rough texture, primer needs, and big color changes push you toward the low end. Read the can in your hand—not a generic blog chart.</p>

      <h2>How much paint for one wall?</h2>
      <p>One wall is width × height, minus openings on that wall only. A 12×8 ft accent wall with no openings is 96 sq ft. At 350 sq ft/gal, two coats need about 0.55 gallons—one gallon of the same batch usually covers it with touch-up left. Measure picture windows or patio doors that sit on that wall so you don't over-subtract.</p>

      <h2>How much paint for one bedroom?</h2>
      <p>Use the full room formula: 2×(L+W)×H, subtract doors and windows, then coats ÷ coverage. A typical 12×12×8 bedroom after one door and two windows is about 334 sq ft paintable—about two gallons for two coats at 350 sq ft/gal. The 12×14 worked example below is the same method with a slightly larger footprint.</p>

      <h2>How much area will one gallon of paint cover?</h2>
      <p>Plan with the same 250–400 sq ft per gallon band Behr publishes for those interior lines, and treat 350 as a mid-range planning default until your can says otherwise. One gallon covers one coat on that area. Two coats roughly double the gallons. Keep ceilings, trim, and doors as separate takeoffs so wall gallons stay accurate.</p>
      <p>Closets, hall returns, and accent walls should be measured on their own when the color differs. Open-concept rooms work better as separate wall planes than as one vague “living area” guess.</p>

      <h2>How room paint quantity is calculated</h2>
      <p>For a rectangular room:</p>
      <p><strong>Wall area = 2 × (length + width) × height.</strong></p>
      <p><strong>Paintable area ≈ wall area − door areas − window areas.</strong></p>
      <p><strong>Gallons per coat ≈ paintable area ÷ coverage (sq ft per gallon).</strong></p>
      <p><strong>Total gallons ≈ gallons per coat × coats.</strong></p>
      <p>YardTally’s paint calculator uses that layout with default door and window sizes (about 20 and 15 sq ft each unless you override) and a default coverage of 350 sq ft per gallon. That default sits inside Behr’s published 250–400 range for several ULTRA and PREMIUM PLUS interior products. The can in your hand still controls the buy.</p>

      <h2>How much paint for a 12×12 room?</h2>
      <p>With 8 ft ceilings, wall area is 2 × (12 + 12) × 8 = 384 sq ft before openings. After one door and two windows (~50 sq ft), about 334 sq ft remains. At 350 sq ft per gallon, one coat is about 1.0 gallon and two coats about 1.9. Plan on two gallons of the same tint batch.</p>
      <p>If your surface eats paint closer to 300 sq ft per gallon, two coats need (334 × 2) ÷ 300 ≈ 2.2 gallons. Round up so you don't split dye lots mid-wall. Run the same length, width, height, openings, and coverage in the paint calculator to match these numbers.</p>

      <h2>Worked example: 12 × 14 ft room, 8 ft ceilings</h2>
      <p>Perimeter contribution: 2 × (12 + 14) = 52 ft. Wall area = 52 × 8 = <strong>416 sq ft</strong>.</p>
      <p>Subtract one door (20 sq ft) and two windows (2 × 15 = 30 sq ft): paintable = 416 − 50 = <strong>366 sq ft</strong>.</p>
      <p>At 350 sq ft per gallon: 366 ÷ 350 ≈ <strong>1.05 gallons for one coat</strong>. Two coats ≈ <strong>2.09 gallons</strong>. Buy three gallons if you want matching touch-up stock, or two gallons plus a quart when the store can match. These figures match the paint calculator for the same inputs.</p>

      <h2>How much paint for a small bathroom?</h2>
      <p>A compact 5 × 8 ft bath with 8 ft ceilings has about 208 sq ft of wall before openings. After one door and a small window, paintable walls land around 170–180 sq ft. At 350 sq ft per gallon, one coat is about half a gallon. Two coats are roughly 1.0–1.1 gallons.</p>
      <p>One gallon may finish a same-color refresh. A deep color change or humid shower-adjacent walls still warrant a second gallon for touch-up and an extra coat. Confirm openings and ceiling height with the paint calculator; skip the ceiling and vanity doors unless you measure them separately.</p>

      <h2>Do I include the ceiling?</h2>
      <p>Not in the basic four-wall estimate. Ceiling paint is a separate product and a separate area: length × width, then apply the ceiling can’s coverage and coat count. Coffered or highly textured ceilings drink more paint than smooth drywall. Trim and doors are usually measured later in linear feet or as a small enamel budget once walls are ordered.</p>
      <p>Accent walls use the single-wall formula: wall width × height, minus openings on that wall only. Saturated accent colors often sit toward the low end of the label coverage range, so a test quart first is wise.</p>

      <h2>How much do doors and windows subtract?</h2>
      <p>YardTally defaults to about 20 sq ft per standard door and 15 sq ft per typical window. Measure oversized patio doors, sidelights, or picture windows and override those defaults. On small baths, openings remove a large share of wall area. On open plans with many windows, skipping openings underbuys paint.</p>
      <p>Don't subtract cabinets you plan to paint, and don't add openings you won't paint around. Only remove surfaces that stay unpainted.</p>

      <h2>Coverage planning table</h2>
      <div class="table-scroll">
      <table>
        <caption>Approximate gallons for 366 sq ft paintable walls (12×14×8 example) by coverage and coats</caption>
        <thead>
          <tr><th>Coverage (sq ft/gal)</th><th>1 coat</th><th>2 coats</th></tr>
        </thead>
        <tbody>
          <tr><td>250</td><td>1.46</td><td>2.93</td></tr>
          <tr><td>300</td><td>1.22</td><td>2.44</td></tr>
          <tr><td>350</td><td>1.05</td><td>2.09</td></tr>
          <tr><td>400</td><td>0.92</td><td>1.83</td></tr>
        </tbody>
      </table>
      </div>
      <p>Dark-to-light color changes, unrepaired drywall, and bare wood often need primer plus two finish coats. “Paint-and-primer” marketing doesn't erase surface preparation requirements printed on the label.</p>

      <h2>Step-by-step</h2>
      <ol>
        <li>Measure length, width, and ceiling height in feet.</li>
        <li>Count doors and windows; measure unusual openings if they differ from typical sizes.</li>
        <li>Compute paintable wall area (or use the <a href="/calculators/paint-calculator/">paint calculator</a>).</li>
        <li>Read coverage and recommended coats on the product data sheet or can (Behr’s how-to notes 250–400 sq ft per gallon for several ULTRA and PREMIUM PLUS interior products).</li>
        <li>Divide and multiply for total gallons; round up to whole containers of the same tint batch.</li>
        <li>Add primer quantity separately when the label calls for it.</li>
        <li>Estimate trim linear feet later if you're brushing a contrasting enamel.</li>
      </ol>

      <h2>Surface prep that changes how much paint you need</h2>
      <p>Patched drywall, bare paper facing, glossy enamel, and nicotine-stained walls all affect how far a gallon goes. Sanding gloss, washing grease, and priming repairs usually improves finish uniformity and can reduce the urge to apply a third finish coat “just to hide.” Skipping prep rarely saves paint. It usually wastes it on uneven absorption and flashing.</p>
      <p>Roller nap thickness matters on texture: deeper texture holds more paint in the first pass. When in doubt, use the lower coverage number from the manufacturer’s range for the first coat estimate, then adjust after you see how the wall looks when dry.</p>

      <h2>Tips</h2>
      <ul>
        <li>Buy all wall paint for a continuous color at once; dye lots shift between batches.</li>
        <li>Use the lower end of the coverage range on rough textures and new drywall.</li>
        <li>Cut in edges first, maintain a wet edge when rolling, and respect recoat times.</li>
        <li>Ventilate; follow VOC and cleanup directions on the label.</li>
        <li>Keep a quart of leftover for future touch-ups, labeled with room and date.</li>
        <li>Box multiple gallons together in a clean pail so slight tint differences blend.</li>
      </ul>

      <h2>Mistakes I see a lot</h2>
      <ul>
        <li>Ordering from floor area (length × width) instead of wall area.</li>
        <li>Forgetting a second coat in the gallon math.</li>
        <li>Ignoring doors/windows on small rooms (overbuys) or skipping them on large open plans with many openings (underbuys).</li>
        <li>Assuming 400 sq ft/gal on a porous unprimed surface.</li>
        <li>Mixing leftover sheens (flat vs eggshell) on the same wall.</li>
      </ul>

      <h2>Sheen, application method, and waste</h2>
      <p>Sheen and tools influence how far paint goes. Flat finishes hide wall flaws but scuff more easily. Satin and eggshell wipe clean in kitchens and hallways. A roller with a thicker nap holds more paint and suits textured walls, but it applies more paint per square foot than a thin nap on smooth drywall. Airless sprayers cover fast but typically waste more paint to overspray and cleanup than rolling does, so plan extra if you spray.</p>
      <p>Cutting in around trim and corners adds to usage, and so does paint left in trays, rollers, and brushes. A small buffer of around 10 percent is a common planning allowance. When a room has a dramatic color change, tinted primer can reduce the number of finish coats needed.</p>

      <p>When the math is close, I buy the extra unit. Leftover material beats a second delivery fee.</p>

      <p>Same batch on walls that meet. Touch-up from a different lot shows up in afternoon light.</p>


      <h2>Sources</h2>
      <ul class="sources">
        <li><a href="https://www.behr.com/how-to/interior/determine-how-much-interior-paint-to-buy" rel="noopener noreferrer">BEHR – How much interior paint to buy (250–400 sq ft/gal guidance)</a></li>
      </ul>
  `,
  'paver-base-gravel-and-sand-depth': `      <div class="takeaway"><strong>Key takeaway:</strong> YardTally’s paver calculator defaults to about 4 inches of compacted gravel paver base plus about 1 inch of bedding sand under concrete pavers, then the paver thickness on top. Those depths are planning assumptions, not a universal standard. Exact depths depend on soil, traffic, climate, and the paver manufacturer’s installation sheet or local code. Calculate each layer’s volume separately.</div>

      <h2>How deep should paver base gravel be?</h2>
      <p>YardTally's paver calculator defaults to about 4 inches of compacted gravel paver base under concrete pavers. That's a planning assumption, not a universal standard. Soil, traffic, climate, and the manufacturer's sheet set the real depth. Soft clay and vehicle pads usually want more base than a quiet patio.</p>
      <p>Paver projects are stacked systems: compacted subgrade, aggregate base, bedding sand, pavers, and joint sand. Volume for any uniform layer is:</p>
      <p><strong>Cubic feet = area (sq ft) × (depth inches ÷ 12).</strong></p>
      <p><strong>Cubic yards = cubic feet ÷ 27.</strong></p>
      <p>The <a href="/calculators/paver-calculator/">paver calculator</a> counts pavers and also estimates bedding sand and gravel base using adjustable depths (defaults: 1 in sand, 4 in base). Refine bulk orders with the <a href="/calculators/gravel-calculator/">gravel calculator</a> and <a href="/calculators/sand-calculator/">sand calculator</a>. Choosing angular crushed stone versus decorative rounded rock is covered in <a href="/guides/gravel-types-for-driveways/">gravel types for driveways</a>. The same angular-versus-rounded logic applies to patio bases that must lock under compaction.</p>

      <h2>How much sand under pavers?</h2>
      <p>YardTally’s bedding-sand default is 1 inch of screeded sand under concrete pavers. Joint sand is extra and much smaller in volume. Don't thicken the sand bed to hide a wavy base. That is a common settlement failure. Confirm the bedding depth on your paver brand’s current installation guide before you excavate.</p>
      <p>Sand should stay a consistent thickness across the field. Major low spots belong in the compacted gravel paver base, not in a deep sand pocket that will settle later.</p>

      <h2>How do I convert inches of base to tons?</h2>
      <p>Convert depth to cubic yards first: area × (inches ÷ 12) ÷ 27. Then ask your stone yard for tons per cubic yard for that specific aggregate, because density varies with rock type and moisture. The gravel calculator helps with volume. Your supplier converts volume to tons for delivery.</p>
      <p>Example: 120 sq ft of 4-inch paver base is 120 × (4÷12) ÷ 27 ≈ 1.48 cu yd. If that yard quotes about 1.3 tons per yard for dense-grade base, order roughly 1.9 tons before waste, then add a little for edges and uneven excavation.</p>

      <h2>Worked example: 12 × 10 ft patio</h2>
      <p>Area = 120 sq ft. Using YardTally calculator defaults of 4 in compacted gravel paver base and 1 in bedding sand:</p>
      <ul>
        <li>Sand: 120 × (1÷12) = <strong>10 cu ft</strong> (about 0.37 cu yd).</li>
        <li>Base: 120 × (4÷12) ÷ 27 ≈ <strong>1.48 cu yd</strong> of gravel.</li>
      </ul>
      <p>If you thicken the paver base to 6 in because the manufacturer sheet or soil conditions call for it: 120 × 0.5 ÷ 27 ≈ <strong>2.22 cu yd</strong> gravel, with sand unchanged at 10 cu ft. Order extra aggregate for edge restraints, compaction loss, and uneven excavation. Paver count for 12×12 in units on this footprint is 120 pieces before waste. With 10% waste the calculator returns 132. Buy the waste factor your pattern needs (diagonal cuts need more).</p>

      <h2>Layer depth reference table</h2>
      <div class="table-scroll">
      <table>
        <caption>Example material volumes for a 120 sq ft patio (YardTally planning depths unless noted; verify on the paver sheet)</caption>
        <thead>
          <tr><th>Layer</th><th>Depth</th><th>Volume</th></tr>
        </thead>
        <tbody>
          <tr><td>Bedding sand (calculator default)</td><td>1"</td><td>10 cu ft (0.37 cu yd)</td></tr>
          <tr><td>Paver base gravel (calculator default)</td><td>4"</td><td>≈1.48 cu yd</td></tr>
          <tr><td>Paver base gravel (thicker planning option)</td><td>6"</td><td>≈2.22 cu yd</td></tr>
          <tr><td>Excavation (4" base + 1" sand + 2.375" paver example)</td><td>~7.4"</td><td>Plan drainage slope too</td></tr>
        </tbody>
      </table>
      </div>
      <p>Excavation depth must also create the finished surface elevation you want relative to doors and yard drainage. Slope pavers to shed water per manufacturer guidance. Don't trap runoff against siding.</p>

      <h2>Patio paver base vs driveway sections</h2>
      <p>Driveway gravel depths and patio paver base depths aren't interchangeable. A driveway carries vehicle loads and often uses a thicker aggregate section, different edge details, and sometimes a different stone gradation. If you came from the driveway gravel types guide for material intuition, keep the angular-stone lesson and still read the patio or driveway detail that matches the traffic you expect.</p>
      <p>Retaining-wall trenches are another assembly again. Compacted gravel under wall blocks is related in material choice but not the same thickness or trench shape as a patio paver base. Compare with the <a href="/guides/retaining-wall-blocks-and-base/">retaining wall blocks and base</a> guide when you're holding soil, not paving a patio.</p>

      <h2>Subgrade, geotextile, and edge restraint</h2>
      <p>Even perfect gravel depth fails on pumping mud. Excavate soft organic soil, compact the subgrade, and consider a geotextile separator when fines from below will migrate into the open-graded stone. Follow site conditions and manufacturer notes rather than treating fabric as mandatory everywhere. Edge restraint (plastic spike-down, concrete curb, or other approved systems) keeps perimeter pavers from migrating. Without it, joint lines open and the sand bed creeps.</p>
      <p>Compaction equipment should match the job size. Plate compactors are standard for residential patios. Compact the base in lifts instead of placing all the stone at once and buzzing the top. When compacting on top of pavers, use protective pads if the paver producer requires them so you don't spall the surface.</p>
      <p>Climate matters. Freeze-thaw regions punish trapped water. Drainage should move water through and out of the system, not store it in a bathtub excavation. In arid climates, dust control and joint sand loss from wind can be the bigger maintenance issue. Still build a competent paver base so irrigation runoff doesn't undermine edges.</p>

      <h2>Step-by-step</h2>
      <ol>
        <li>Confirm paver thickness and the manufacturer’s current paver base and sand recommendations.</li>
        <li>Outline the patio; measure length and width; decide waste percent for cuts.</li>
        <li>Excavate to subgrade, removing soft spots; compact the native soil.</li>
        <li>Place geotextile if specified for your soil conditions.</li>
        <li>Install angular paver base gravel in lifts, compacting each lift to the target thickness.</li>
        <li>Screed a uniform bedding sand layer (YardTally default 1 in) without using sand to fix major base waves.</li>
        <li>Lay pavers, install edge restraint, compact, and sweep joint sand (polymeric only if the product instructions fit your climate and joints).</li>
      </ol>

      <h2>What usually bites people</h2>
      <ul>
        <li>Use crushed stone with fines (often sold as dense grade / crusher run) for bases that must lock. See the driveway gravel guide for material intuition, not for copying driveway thickness onto a patio.</li>
        <li>Keep sand bedding consistent; thick sand pockets settle and telegraph dips.</li>
        <li>Compact with a plate compactor rated for your paver type; use protective pads when required.</li>
        <li>Account for delivery minimums. A 1.5 cu yd ticket may beat multiple small loads.</li>
        <li>Check HOA and municipal rules for impermeable cover limits.</li>
        <li>String-line elevations before excavating so the finished patio meets door thresholds with the correct step-down.</li>
      </ul>

      <h2>Common mistakes</h2>
      <ul>
        <li>Skipping compaction and blaming the pavers later.</li>
        <li>Using rounded pea gravel as the structural paver base.</li>
        <li>Bedding sand deeper than recommended to hide a bad base.</li>
        <li>Forgetting edge restraint so perimeter pavers creep.</li>
        <li>Ordering only pavers and estimating base “by eye.”</li>
        <li>Building a flat patio that ponds against the house instead of sloping away for drainage.</li>
        <li>Reusing driveway depth numbers on a patio (or patio defaults on a driveway) without reading the matching assembly.</li>
      </ul>

      <h2>Slope, compaction, and joint sand</h2>
      <p>Patios should shed water. A frequently cited guideline is a slope of about one-quarter inch per foot (roughly 2 percent) directed away from buildings, but follow your paver manufacturer's instructions and any local requirements. Build that slope into the compacted paver base and screeded bedding layer instead of trying to correct it with sand, which should stay at a uniform depth. Compact the base in lifts, commonly in layers no thicker than about four inches, with a plate compactor, moistening dry aggregate slightly if the manufacturer advises.</p>
      <p>After the pavers are laid and cut, edge restraints keep the field from spreading, and joint sand is swept into the gaps and compacted. Polymeric sand can reduce weed growth and sand loss when it's installed according to its directions, while plain sand is cheaper but may require refilling. Order a bit more joint sand than the bedding estimate suggests, because it gets swept off the surface and into the joints repeatedly.</p>

      <p>Don't use sand to fix a bad gravel base. Screed sand is a bedding layer, not structural fill.</p>

      <h2>Sources</h2>
      <ul class="sources">
        <li>Follow the current installation sheet for your paver brand for paver base gravel depth, bedding sand thickness, edge restraint, and joint sand. YardTally’s 4 in base / 1 in sand figures are calculator planning defaults until that sheet says otherwise.</li>
      </ul>
  `,
  'deck-material-list-12x16': `      <div class="takeaway"><strong>Key takeaway:</strong> This page is the <strong>12×16 rectangle (192&nbsp;sq&nbsp;ft)</strong> shopping takeoff—not the square <a href="/guides/deck-material-list-16x16/">16×16</a> list and not construction plans. Board count follows covering width ÷ board face width; joists follow span ÷ spacing + 1. YardTally defaults use about 5.5 in effective board width and 16 in on-center joists. Orientation of the 12 and 16 matters.</div>

      <h2>12×16 rectangle vs 16×16 square—which list?</h2>
      <p><strong>Use this page for a 12×16 rectangle (192&nbsp;sq&nbsp;ft).</strong> Use the <a href="/guides/deck-material-list-16x16/">16×16 square deck material list</a> when both sides are 16&nbsp;ft (256&nbsp;sq&nbsp;ft). You cannot scale one list by area to get the other: a 12-ft board run covering 16&nbsp;ft width needs about <strong>35</strong> twelve-foot boards, while the square needs about <strong>70</strong> because each of those 35 rows takes two 12&nbsp;ft sticks.</p>
      <p>Need live inputs? Open the <a href="/calculators/deck-material-calculator/">deck material calculator</a>. Pier count and frost-depth bags: <a href="/calculators/deck-footing-calculator/">deck footing calculator</a> and <a href="/guides/sonotube-footing-and-depth/">Sonotube footing depth</a>.</p>

      <h2>Is this a 12×16 deck plan or a material list?</h2>
      <p>It's a material-list starting point for shopping, not construction plans and not a priced BOM. Board, joist, and fastener counts help you order lumber. Verify joist and beam sizes against current AWC or DCA span tables, the decking brand, and local permits before you build.</p>
      <p>The <a href="/calculators/deck-material-calculator/">deck material calculator</a> encodes that simplified model with defaults of 5.5 in board width (dimensional 6 in decking allowance for gap), 12 ft board length, 16 in joist spacing, and about two screws per board-foot. Real decks also need beams, posts, footings, ledger details, flashing, railings, and lateral bracing. None of those are fully designed here.</p>
      <p>Sister takeoffs: <a href="/guides/deck-material-list-10x10/">10×10</a>, <a href="/guides/deck-material-list-10x10/">12×12</a>, <a href="/guides/deck-material-list-12x20/">12×20</a>, <a href="/guides/deck-material-list-16x16/">16×16 square</a>, and the larger <a href="/guides/deck-material-list-16x24/">16×24 deck material list</a>. Ground-level pads and stairs often need concrete; see <a href="/guides/how-many-bags-of-concrete/">how many bags of concrete</a> and the <a href="/calculators/sonotube-concrete-calculator/">Sonotube concrete calculator</a> when estimating footing mix. Low retaining edges beside a patio-to-deck transition are a different system; compare with the <a href="/guides/retaining-wall-blocks-and-base/">retaining wall blocks and base</a> guide if you're holding soil, not framing lumber.</p>

      <h2>How a basic deck takeoff works</h2>
      <p>For a rectangular deck with boards running along the length dimension:</p>
      <ul>
        <li><strong>Board rows</strong> ≈ ceil(width ÷ board face width).</li>
        <li><strong>Boards per row</strong> ≈ ceil(length ÷ board stock length).</li>
        <li><strong>Deck boards</strong> = rows × boards per row.</li>
        <li><strong>Joists</strong> ≈ floor(length ÷ joist spacing) + 1 (plus separate rim/band joists in many layouts).</li>
      </ul>

      <h2>How many deck boards for a 12×16 deck?</h2>
      <p>This page is a shopping takeoff for a 12×16 ft rectangular deck. It isn't construction plans and it isn't a priced BOM. Board count follows covering width ÷ board face width. Joists follow span ÷ spacing + 1. YardTally defaults use about 5.5 in effective board width and 16 in on-center joists. Which way you run the 12 and 16 changes the count.</p>
      <p>Using calculator inputs length = 12 ft (board direction), width = 16 ft (across boards), 5.5 in face width, 12 ft boards, 16 in joist spacing:</p>
      <ul>
        <li>Area = <strong>192 sq ft</strong>.</li>
        <li>Rows = ceil(16 ÷ 5.5/12) = <strong>35 board rows</strong>; boards per row = 1 → <strong>35 deck boards</strong> (each 12 ft).</li>
        <li>Board linear feet = 35 × 12 = 420; screws ≈ 840 at two per board-foot.</li>
      </ul>
      <p>Add waste for bad boards, picture-frame borders, and angle cuts. Composite decking may use different widths, hidden clips, and gapping rules. Follow that brand’s installation guide rather than wood defaults.</p>

      <h2>What joist spacing should I use?</h2>
      <p>YardTally’s calculator default is 16 inches on center, a planning assumption for many wood decks. Some composites require 12 in O.C., and spans change with species, grade, and load. Check current AWC or DCA tables and your decking brand. A standards homepage isn't a span table.</p>
      <p>For the 12 ft board-run orientation above, field joists = floor(12 ÷ 16/12) + 1 = <strong>10 joists</strong>. Rim joists are counted separately as 2 in the tool. Reverse the orientation (length = 16, width = 12) and the same defaults return 13 field joists because the joist span direction changed.</p>

      <h2>Does this include railings and stairs?</h2>
      <p>No. Railings, guards, stairs, and landings are separate takeoffs with their own post layout, baluster spacing, and rise/run rules. This list covers rectangular field decking and a simplified joist count only. Add those systems on the sketch before you call the material list “complete.”</p>
      <p>Railings can also force stronger boundary joists or blocking. Stairs need consistent rise and run within local tolerances. None of those counts come from the simple rectangular decking estimator.</p>

      <h2>Planning table (YardTally defaults, boards along first dimension)</h2>
      <div class="table-scroll">
      <table>
        <caption>Illustrative decking counts for a 12×16 ft rectangle (5.5 in face, 12 ft boards, 16 in O.C.)</caption>
        <thead>
          <tr><th>Board run direction</th><th>Deck boards</th><th>Joists (field)</th><th>Board lin ft</th></tr>
        </thead>
        <tbody>
          <tr><td>Along 12 ft (cover 16 ft width)</td><td>35</td><td>10</td><td>420</td></tr>
          <tr><td>Along 16 ft (cover 12 ft width)</td><td>54</td><td>13</td><td>648</td></tr>
        </tbody>
      </table>
      </div>

      <h2>Beyond boards: beams, posts, and footings</h2>
      <p>A board-and-joist shopping list is only the deck skin and ribs. Beams that carry joists, posts that carry beams, and footings that carry posts must be sized for tributary load, snow load where applicable, and species/grade. Many jurisdictions require permits and inspections for elevated decks. Ledger connections to houses need correct flashing and tension hardware. Free-standing decks need adequate bracing against lateral movement.</p>
      <p>Footing volume is a concrete problem, not a decking problem. Once you know diameter and depth (often to below frost), estimate bags or yards with the <a href="/calculators/sonotube-concrete-calculator/">Sonotube / concrete tube calculator</a> and the <a href="/guides/how-many-bags-of-concrete/">how many bags of concrete</a> chart. Don't pour footings on organic topsoil.</p>
      <p>If your deck meets a grade change or patio, you may also be holding soil with a short wall. That is a different system. See <a href="/guides/retaining-wall-blocks-and-base/">retaining wall blocks and base</a> rather than improvising landscape blocks as structural deck foundations.</p>

      <h2>Step-by-step</h2>
      <ol>
        <li>Confirm finished deck size, height, ledger vs freestanding, and railing needs with local code.</li>
        <li>Choose decking direction for appearance and span.</li>
        <li>Run the <a href="/calculators/deck-material-calculator/">deck material calculator</a> with your board width and joist spacing.</li>
        <li>Size beams and posts from current AWC/DCA span tables or an engineer. Don't guess from board count alone.</li>
        <li>Plan footings below frost where required; estimate concrete separately.</li>
        <li>Order fasteners rated for the lumber or composite system (and treated lumber compatibility).</li>
        <li>Dry-fit patterns, then fasten per manufacturer spacing diagrams.</li>
      </ol>

      <h2>Tips</h2>
      <ul>
        <li>Treat 16 in on-center as a YardTally planning default until span tables and the decking brand say otherwise.</li>
        <li>Crown joists up; align fastener rows for a cleaner look.</li>
        <li>Flash ledgers properly; deck ledger failures are a known safety issue when details are skipped.</li>
        <li>Account for stair stringers and landing framing as extra takeoffs.</li>
        <li>Stain or seal according to product instructions after moisture targets are met.</li>
        <li>Compare counts with the <a href="/guides/deck-material-list-10x10/">12×12</a>, <a href="/guides/deck-material-list-12x20/">12×20</a>, <a href="/guides/deck-material-list-16x16/">16×16</a>, or larger <a href="/guides/deck-material-list-16x24/">16×24</a> lists if you're changing footprint later.</li>
      </ul>

      <h2>Mistakes I see a lot</h2>
      <ul>
        <li>Ordering boards without deciding orientation and seam layout.</li>
        <li>Using interior fasteners on exterior treated lumber.</li>
        <li>Ignoring post-to-beam hardware and lateral load paths.</li>
        <li>Assuming this material list replaces a permit set of drawings.</li>
        <li>Forgetting that railings can require stronger boundary joists or blocking.</li>
        <li>Citing a standards-organization homepage as if it were the span table you actually checked.</li>
      </ul>

      <h2>Permits, footings, and guards</h2>
      <p>Deck projects commonly require a permit and inspections, and the rules cover items a board count can't: footing size and depth, ledger attachment, joist and beam spans, stair geometry, and guards. Model codes generally call for guards when the walking surface is more than 30 inches above the ground, but local amendments differ. Footing depth must reach below the local frost depth in cold climates, which also affects how much concrete you order. Confirm all of this with your building department before buying lumber.</p>

      <p>When the math is close, I buy the extra unit. Leftover material beats a second delivery fee.</p>

      <p>Count joists as span ÷ spacing + 1. Forget the +1 and you're short a stick at the lumber yard.</p>


      <h2>Sources</h2>
      <ul class="sources">
        <li>Check current American Wood Council (AWC) / DCA deck span tables and your decking brand’s installation guide for joist spacing and allowable spans. YardTally’s 5.5 in face width and 16 in O.C. joist figures are calculator planning defaults, not engineered design.</li>
      </ul>
  `,
  'deck-material-list-16x24': `      <div class="takeaway"><strong>Key takeaway:</strong> A 16×24 ft deck is 384 sq&nbsp;ft of footprint. Board and joist counts depend on decking direction. With YardTally defaults (5.5&nbsp;in face width, 12&nbsp;ft stock, 16&nbsp;in O.C. joists) and boards running the 24&nbsp;ft direction, plan about <strong>70</strong> deck boards and <strong>19</strong> field joists before waste, then add beams, posts, footings, and fasteners. This is a takeoff starting point, not construction plans.</div>

      <h2>Is a 16×24 list the same as 12×16 scaled?</h2>
      <p>No. Same takeoff method, but you can't multiply the 12×16 counts by area and call it done. Orientation, stock splices, and joist span direction change the math, and a 16×24 usually needs a larger footing and beam plan. Use these numbers or set length = 24 and width = 16 in the deck calculator.</p>
      <p>Compare sister takeoffs for <a href="/guides/deck-material-list-10x10/">10×10</a>, <a href="/guides/deck-material-list-10x10/">12×12</a>, <a href="/guides/deck-material-list-12x16/">12×16</a>, <a href="/guides/deck-material-list-12x20/">12×20</a>, and <a href="/guides/deck-material-list-16x16/">16×16</a> to sanity-check orientation logic, not to scale counts. Run the live tool in the <a href="/calculators/deck-material-calculator/">deck material calculator</a> when your board width or joist spacing differs from YardTally defaults.</p>

      <h2>Clear assumptions for this material list</h2>
      <ul>
        <li><strong>Shape:</strong> simple rectangle, 16&nbsp;ft × 24&nbsp;ft finished decking (no stairs, no picture-frame border, no curves).</li>
        <li><strong>Decking:</strong> boards run the <strong>24&nbsp;ft</strong> direction; covering width is 16&nbsp;ft; effective face width 5.5&nbsp;in (typical 6&nbsp;in nominal + gap); stock length 12&nbsp;ft (two boards per row).</li>
        <li><strong>Joists:</strong> YardTally planning default of 16&nbsp;in on center along the 24&nbsp;ft span direction in the simplified calculator model; +2 rim/band joists counted separately.</li>
        <li><strong>Not included as structural design:</strong> beam size/species, post size, ledger vs freestanding choice, railing, stairs, lateral bracing, or frost-depth footings. Those need current AWC/DCA span tables, manufacturer charts, or an engineer and local permits.</li>
        <li><strong>Fasteners:</strong> ~2 exterior screws per board-foot as a shopping ballpark (hidden-clip systems differ).</li>
      </ul>

      <h2>How many deck boards for a 16×24 deck?</h2>
      <p>A 16×24 ft deck is 384 sq&nbsp;ft of footprint. Board and joist counts depend on decking direction. With YardTally defaults (5.5&nbsp;in face width, 12&nbsp;ft stock, 16&nbsp;in O.C. joists) and boards running the 24&nbsp;ft direction, plan about <strong>70</strong> deck boards and <strong>19</strong> field joists before waste. Then add beams, posts, footings, and fasteners. Starting point only—not plans.</p>
      <p>Using calculator inputs length = 24&nbsp;ft (board direction), width = 16&nbsp;ft (across boards), 5.5&nbsp;in face width, 12&nbsp;ft boards, 16&nbsp;in joist spacing:</p>
      <ul>
        <li>Area = <strong>384 sq&nbsp;ft</strong>.</li>
        <li>Rows = ceil(16 ÷ 5.5/12) = <strong>35 board rows</strong>; boards per row = ceil(24 ÷ 12) = 2 → <strong>70 deck boards</strong>.</li>
        <li>Board linear feet = 70 × 12 = <strong>840</strong>; screws ≈ <strong>1,680</strong> at two per board-foot.</li>
      </ul>
      <p>Composite decking may need different face widths, 12&nbsp;in O.C. joists, and brand-specific gapping. Follow that installation guide rather than wood defaults.</p>

      <h2>How many joists for a 16×24 deck?</h2>
      <p>At YardTally’s 16 in on-center planning default, boards along 24 ft imply about 19 field joists (+2 rim in the tool). Boards along 16 ft imply about 13 field joists. Verify spacing against current AWC/DCA span tables and your decking brand. Some composites require 12 in O.C.</p>
      <p>Joists = floor(24 ÷ 16/12) + 1 = <strong>19 joists</strong> for the primary orientation above. Treat that as a shopping count, not a stamped framing plan.</p>

      <h2>Planning table (YardTally defaults)</h2>
      <div class="table-scroll">
      <table>
        <caption>Illustrative 16×24 ft decking counts (5.5&nbsp;in face, 12&nbsp;ft boards, 16&nbsp;in O.C.)</caption>
        <thead>
          <tr><th>Board run direction</th><th>Deck boards</th><th>Joists (field)</th><th>Board lin&nbsp;ft</th><th>Screws (est.)</th></tr>
        </thead>
        <tbody>
          <tr><td>Along 24&nbsp;ft (cover 16&nbsp;ft width)</td><td>70</td><td>19</td><td>840</td><td>1,680</td></tr>
          <tr><td>Along 16&nbsp;ft (cover 24&nbsp;ft width)</td><td>106</td><td>13</td><td>1,272</td><td>2,544</td></tr>
        </tbody>
      </table>
      </div>

      <h2>Beams, posts, and layout (planning only)</h2>
      <p>A board-and-joist list isn't a beam schedule. Common DIY patterns place beams under joists with posts at intervals allowed by the beam size and species, but allowable spans change with lumber grade, load (including snow), and whether the deck is attached or freestanding. Treat the following as a shopping conversation starter, not a code-compliant design:</p>
      <ul>
        <li><strong>Beams:</strong> count how many beam lines your sketch needs (often one or more under mid-span joists plus a rim or ledger condition). Length each beam to the post layout; include splice hardware if beams aren't continuous.</li>
        <li><strong>Posts:</strong> one post at each beam support point that doesn't land on a ledger. A rough planning grid for a 16×24 freestanding deck might use posts every 6–8&nbsp;ft along beams. Confirm with span tables before buying.</li>
        <li><strong>Hardware:</strong> post bases, post caps, joist hangers, and structural screws/bolts rated for treated lumber outdoor use.</li>
      </ul>
      <p>Elevated decks, ledgers into house bands, and guards over 30&nbsp;in above grade commonly require permits and inspections. Don't scale a ground-level pad detail to a second-story deck.</p>

      <h2>Footings and concrete tubes</h2>
      <p>Each post that bears on soil needs a footing sized for load and frost depth. Once you know diameter and depth (often to below frost), estimate concrete with tube forms:</p>
      <ul>
        <li>Use the <a href="/calculators/sonotube-concrete-calculator/">concrete tube / Sonotube calculator</a> for cardboard forms (diameter × height × count).</li>
        <li>Worked tube examples and bag charts: <a href="/calculators/sonotube-concrete-calculator/">Sonotube bags by diameter</a>.</li>
        <li>Bag charts and waste notes: <a href="/guides/how-many-bags-of-concrete/">how many bags of concrete</a>.</li>
        <li>Round hole intuition for fence-style piers: <a href="/guides/how-much-concrete-for-fence-posts/">concrete for fence posts</a> (different detail than deck piers, still useful for bag math).</li>
      </ul>
      <p>Example planning ballpark only: eight 12&nbsp;in × 4&nbsp;ft tubes with 5% waste is on the order of two dozen 80&nbsp;lb bags. Recalculate for your actual pier count and frost depth. Never pour on organic topsoil or skip local frost requirements.</p>

      <h2>Fasteners and consumables checklist</h2>
      <ul>
        <li>Decking screws or hidden clips for the board lineal footage above.</li>
        <li>Joist hanger nails/screws per hanger schedule.</li>
        <li>Structural bolts/lags for post-beam and ledger connections as detailed.</li>
        <li>Flashing and tape for ledger attachments when the deck ties to the house.</li>
        <li>Joist tape or preservative on cut treated ends per product guidance.</li>
      </ul>

      <h2>Step-by-step</h2>
      <ol>
        <li>Confirm finished size (16×24), height, ledger vs freestanding, railing, and permit needs.</li>
        <li>Choose decking direction for appearance and joist span.</li>
        <li>Run the <a href="/calculators/deck-material-calculator/">deck material calculator</a> with your board width and stock length.</li>
        <li>Size beams and posts from current AWC/DCA span tables or an engineer. Don't guess from board count alone.</li>
        <li>Plan footings below frost where required; estimate concrete with the <a href="/calculators/sonotube-concrete-calculator/">Sonotube calculator</a> and the <a href="/guides/sonotube-footing-and-depth/">Sonotube footing and depth</a> guide.</li>
        <li>Order fasteners rated for the lumber or composite system.</li>
        <li>Dry-fit patterns, then fasten per manufacturer spacing diagrams.</li>
      </ol>

      <h2>Tips</h2>
      <ul>
        <li>Treat 16&nbsp;in on-center as a YardTally wood-deck planning default; some composites require 12&nbsp;in O.C. Check the brand.</li>
        <li>Crown joists up; keep fastener rows consistent.</li>
        <li>Flash ledgers properly; ledger failures are a known safety issue when details are skipped.</li>
        <li>Account for stair stringers and landing framing as extra takeoffs.</li>
        <li>Compare your counts against the <a href="/guides/deck-material-list-12x16/">12×16</a>, <a href="/guides/deck-material-list-12x20/">12×20</a>, or <a href="/guides/deck-material-list-16x16/">16×16</a> lists to sanity-check orientation math, not to scale the list.</li>
      </ul>

      <h2>Mistakes I see a lot</h2>
      <ul>
        <li>Scaling the 12×16 list by area instead of re-running orientation math.</li>
        <li>Ordering boards without deciding orientation and seam layout on a 24&nbsp;ft run.</li>
        <li>Using interior fasteners on exterior treated lumber.</li>
        <li>Ignoring post-to-beam hardware and lateral load paths on a larger freestanding footprint.</li>
        <li>Assuming this list replaces a permit set of drawings.</li>
        <li>Forgetting that railings can require stronger boundary joists or blocking.</li>
      </ul>

      <h2>Permits, footings, and guards</h2>
      <p>Larger decks still live under the same life-safety rules as smaller ones: footing depth, ledger attachment, joist and beam spans, stair geometry, and guards. Model codes generally call for guards when the walking surface is more than 30&nbsp;inches above grade, but local amendments differ. Confirm with your building department before buying lumber.</p>

      <p>When the math is close, I buy the extra unit. Leftover material beats a second delivery fee.</p>

      <p>Sort boards for crown before you leave the yard. A cheap board with a bad twist isn't a bargain mid-span.</p>


      <h2>Sources</h2>
      <ul class="sources">
        <li>Check current American Wood Council (AWC) / DCA deck span tables and your decking brand’s installation guide for joist spacing and allowable spans. YardTally’s 5.5 in face width and 16 in O.C. joist figures are calculator planning defaults, not engineered design.</li>
      </ul>
  `,
  'deck-material-list-10x10': `      <div class="takeaway"><strong>Key takeaway:</strong> A 10×10 ft deck (100 sq&nbsp;ft) needs about <strong>22</strong> twelve-foot boards and <strong>8</strong> field joists with YardTally defaults. A 12×12 (144 sq&nbsp;ft) needs about <strong>27</strong> boards and <strong>10</strong> joists. Square footprints—shopping takeoffs, not construction plans.</div>

      <h2>Is this a 10×10 deck plan or a material list?</h2>
      <p>It's a material-list starting point for shopping, not construction plans and not a priced BOM. Board, joist, and fastener counts help you order lumber. Verify joist and beam sizes against current AWC or DCA span tables, the decking brand, and local permits before you build.</p>
      <p>The <a href="/calculators/deck-material-calculator/">deck material calculator</a> encodes that simplified model with defaults of 5.5 in board width (dimensional 6 in decking allowance for gap), 12 ft board length, 16 in joist spacing, and about two screws per board-foot. Real decks also need beams, posts, footings, ledger details, flashing, railings, and lateral bracing. None of those are fully designed here.</p>
      <p>This page covers <strong>square</strong> 10×10 and 12×12 takeoffs. Rectangle lists: <a href="/guides/deck-material-list-12x16/">12×16</a>, <a href="/guides/deck-material-list-12x20/">12×20</a>, <a href="/guides/deck-material-list-16x16/">16×16</a>, and <a href="/guides/deck-material-list-16x24/">16×24</a>. Ground-level pads and stairs often need concrete; see <a href="/guides/how-many-bags-of-concrete/">how many bags of concrete</a>, the <a href="/calculators/sonotube-concrete-calculator/">Sonotube concrete calculator</a>, and <a href="/guides/sonotube-footing-and-depth/">how deep should a Sonotube be</a>.</p>

      <h2>How a basic deck takeoff works</h2>
      <p>For a rectangular deck with boards running along the length dimension:</p>
      <ul>
        <li><strong>Board rows</strong> ≈ ceil(width ÷ board face width).</li>
        <li><strong>Boards per row</strong> ≈ ceil(length ÷ board stock length).</li>
        <li><strong>Deck boards</strong> = rows × boards per row.</li>
        <li><strong>Joists</strong> ≈ floor(length ÷ joist spacing) + 1 (plus separate rim/band joists in many layouts).</li>
      </ul>

      <h2>How many deck boards for a 10×10 deck?</h2>
      <p>With YardTally defaults and either orientation on a square, plan about <strong>22</strong> twelve-foot boards before waste. Rows = ceil(10 ÷ 5.5/12) = 22; boards per row = ceil(10 ÷ 12) = 1.</p>
      <p>Using calculator inputs length = 10 ft (board direction), width = 10 ft (across boards), 5.5 in face width, 12 ft boards, 16 in joist spacing:</p>
      <ul>
        <li>Area = <strong>100 sq ft</strong>.</li>
        <li>Rows = ceil(10 ÷ 5.5/12) = <strong>22 board rows</strong>; boards per row = 1 → <strong>22 deck boards</strong>.</li>
        <li>Board linear feet = 22 × 12 = <strong>264</strong>; screws ≈ <strong>528</strong> at two per board-foot.</li>
      </ul>
      <p>Add waste for bad boards, picture-frame borders, and angle cuts. Composite decking may use different widths, hidden clips, and gapping rules. Follow that brand’s installation guide rather than wood defaults.</p>

      <h2>How many joists for a 10×10 deck?</h2>
      <p>At YardTally’s 16 in on-center planning default, field joists = floor(10 ÷ 16/12) + 1 = <strong>8 joists</strong>. Rim joists are counted separately as 2 in the tool. Check current AWC or DCA tables and your decking brand—some composites require 12 in O.C.</p>
      <p>A 10×10 sits toward the small end of backyard decks, but ledger flashing, post bases, and guards still matter when the walking surface is more than about 30 inches above grade. Don't skip those details because the board count looks simple.</p>

      <h2>How many boards for a 12×12 deck?</h2>
      <p>A 12×12 is 144 sq ft. With the same defaults, rows = ceil(12 ÷ 5.5/12) = <strong>27 board rows</strong>; boards per row = 1 → <strong>27 twelve-foot boards</strong> (324 lin ft; ~648 screws). Field joists at 16 in O.C. = floor(12 ÷ 16/12) + 1 = <strong>10 joists</strong>.</p>

      <h2>Planning table — square decks (YardTally defaults)</h2>
      <div class="table-scroll">
      <table>
        <caption>10×10 vs 12×12 square decks (5.5 in face, 12 ft boards, 16 in O.C.)</caption>
        <thead>
          <tr><th>Footprint</th><th>Sq ft</th><th>Deck boards</th><th>Joists (field)</th><th>Board lin ft</th><th>Screws (est.)</th></tr>
        </thead>
        <tbody>
          <tr><td>10×10</td><td>100</td><td>22</td><td>8</td><td>264</td><td>528</td></tr>
          <tr><td>12×12</td><td>144</td><td>27</td><td>10</td><td>324</td><td>648</td></tr>
        </tbody>
      </table>
      </div>

      <h2>Beyond boards: beams, posts, and footings</h2>
      <p>A board-and-joist shopping list is only the deck skin and ribs. Beams that carry joists, posts that carry beams, and footings that carry posts must be sized for tributary load, snow load where applicable, and species/grade. Many jurisdictions require permits and inspections for elevated decks. Ledger connections to houses need correct flashing and tension hardware.</p>
      <p>Footing volume is a concrete problem. Once you know diameter and depth (often to below frost), estimate bags or yards with the <a href="/calculators/sonotube-concrete-calculator/">Sonotube / concrete tube calculator</a> and the <a href="/guides/how-many-bags-of-concrete/">how many bags of concrete</a> chart. Pair pier counts with the <a href="/calculators/deck-footing-calculator/">deck footing calculator</a> when you're still laying out post spacing.</p>

      <h2>Step-by-step</h2>
      <ol>
        <li>Confirm finished deck size (10×10), height, ledger vs freestanding, and railing needs with local code.</li>
        <li>Choose decking direction for appearance (on a square, board count stays the same with these defaults).</li>
        <li>Run the <a href="/calculators/deck-material-calculator/">deck material calculator</a> with your board width and joist spacing.</li>
        <li>Size beams and posts from current AWC/DCA span tables or an engineer. Don't guess from board count alone.</li>
        <li>Plan footings below frost where required; estimate concrete separately.</li>
        <li>Order fasteners rated for the lumber or composite system.</li>
        <li>Dry-fit patterns, then fasten per manufacturer spacing diagrams.</li>
      </ol>

      <h2>Tips</h2>
      <ul>
        <li>Treat 16 in on-center as a YardTally planning default until span tables and the decking brand say otherwise.</li>
        <li>Crown joists up; align fastener rows for a cleaner look.</li>
        <li>Flash ledgers properly; deck ledger failures are a known safety issue when details are skipped.</li>
        <li>Account for stair stringers and landing framing as extra takeoffs.</li>
        <li>Compare rectangle counts with the <a href="/guides/deck-material-list-12x16/">12×16</a> list if you're leaving a square footprint.</li>
      </ul>

      <h2>Mistakes I see a lot</h2>
      <ul>
        <li>Ordering boards without deciding seam layout even on a short 10 ft run.</li>
        <li>Using interior fasteners on exterior treated lumber.</li>
        <li>Ignoring post-to-beam hardware and lateral load paths.</li>
        <li>Assuming this material list replaces a permit set of drawings.</li>
        <li>Forgetting that railings can require stronger boundary joists or blocking.</li>
        <li>Citing a standards-organization homepage as if it were the span table you actually checked.</li>
      </ul>

      <h2>Permits, footings, and guards</h2>
      <p>Deck projects commonly require a permit and inspections, and the rules cover items a board count can't: footing size and depth, ledger attachment, joist and beam spans, stair geometry, and guards. Model codes generally call for guards when the walking surface is more than 30 inches above the ground, but local amendments differ. Confirm with your building department before buying lumber.</p>

      <p>When the math is close, I buy the extra unit. Leftover material beats a second delivery fee.</p>

      <p>Count joists as span ÷ spacing + 1. Forget the +1 and you're short a stick at the lumber yard.</p>

      <h2>Sources</h2>
      <ul class="sources">
        <li>Check current American Wood Council (AWC) / DCA deck span tables and your decking brand’s installation guide for joist spacing and allowable spans. YardTally’s 5.5 in face width and 16 in O.C. joist figures are calculator planning defaults, not engineered design.</li>
      </ul>
  `,
  'deck-material-list-12x12': `      <div class="takeaway"><strong>Key takeaway:</strong> A 12×12 ft deck is 144 sq&nbsp;ft. With YardTally defaults (5.5&nbsp;in face width, 12&nbsp;ft stock, 16&nbsp;in O.C. joists), plan about <strong>27</strong> twelve-foot deck boards and <strong>10</strong> field joists before waste. Square footprint keeps the board count the same either way. Shopping takeoff only—not construction plans.</div>

      <h2>Is this a 12×12 deck plan or a material list?</h2>
      <p>It's a shopping takeoff, not plans and not a priced bill of materials. Use it to ballpark boards, joists, and screws. Structural sizes still come from current AWC or DCA span tables, the decking brand, and local permits.</p>
      <p>Run live numbers in the <a href="/calculators/deck-material-calculator/">deck material calculator</a> when your face width or joist spacing differs from YardTally defaults (5.5 in face, 12 ft stock, 16 in O.C.). Beams, posts, footings, ledgers, railings, and bracing are outside this simplified board-and-joist model.</p>
      <p>Sibling size lists: <a href="/guides/deck-material-list-10x10/">10×10</a>, <a href="/guides/deck-material-list-12x16/">12×16</a>, <a href="/guides/deck-material-list-12x20/">12×20</a>, <a href="/guides/deck-material-list-16x16/">16×16</a>, and <a href="/guides/deck-material-list-16x24/">16×24</a>. Footing mix belongs with the <a href="/calculators/sonotube-concrete-calculator/">Sonotube calculator</a>; frost depth and tube diameter for 4×4 / 6×6 posts: <a href="/guides/sonotube-footing-and-depth/">how deep should a Sonotube be</a>. Bag charts: <a href="/guides/how-many-bags-of-concrete/">how many bags of concrete</a>.</p>

      <h2>How a basic deck takeoff works</h2>
      <p>Boards run along length; count across width:</p>
      <ul>
        <li><strong>Board rows</strong> ≈ ceil(width ÷ board face width).</li>
        <li><strong>Boards per row</strong> ≈ ceil(length ÷ board stock length).</li>
        <li><strong>Deck boards</strong> = rows × boards per row.</li>
        <li><strong>Joists</strong> ≈ floor(length ÷ joist spacing) + 1, plus rim/band joists counted separately.</li>
      </ul>

      <h2>How many deck boards for a 12×12 deck?</h2>
      <p>With YardTally defaults on a square, plan about <strong>27</strong> twelve-foot boards before waste. That matches length = 12 and width = 12 in the calculator.</p>
      <p>Worked inputs: 5.5 in face, 12 ft boards, 16 in joist spacing:</p>
      <ul>
        <li>Area = <strong>144 sq ft</strong>.</li>
        <li>Rows = ceil(12 ÷ 5.5/12) = <strong>27</strong>; boards per row = ceil(12 ÷ 12) = 1 → <strong>27 deck boards</strong>.</li>
        <li>Board linear feet = 27 × 12 = <strong>324</strong>; screws ≈ <strong>648</strong> at two per board-foot.</li>
      </ul>
      <p>Budget waste for culls, borders, and miters. Composite systems often change face width and fastener counts—follow that brand sheet.</p>

      <h2>How many joists for a 12×12 deck?</h2>
      <p>At 16 in O.C., field joists = floor(12 ÷ 16/12) + 1 = <strong>10 joists</strong>. The tool also counts 2 rim joists. Some composites require 12 in O.C.; verify against current AWC/DCA tables and the decking brand.</p>
      <p>A 12 ft board run with 12 ft stock means one board per row and no mid-span butt joints in that orientation. That's convenient for shopping, but you still need a beam and post plan that matches the joist spans you actually build.</p>

      <h2>Planning table (YardTally defaults)</h2>
      <div class="table-scroll">
      <table>
        <caption>Illustrative decking counts for a 12×12 ft square (5.5 in face, 12 ft boards, 16 in O.C.)</caption>
        <thead>
          <tr><th>Board run direction</th><th>Deck boards</th><th>Joists (field)</th><th>Board lin ft</th><th>Screws (est.)</th></tr>
        </thead>
        <tbody>
          <tr><td>Along either 12 ft side</td><td>27</td><td>10</td><td>324</td><td>648</td></tr>
        </tbody>
      </table>
      </div>

      <h2>Beyond boards: beams, posts, and footings</h2>
      <p>Don't treat board count as a beam schedule. Size beams and posts from span tables or an engineer, then plan footings for load and frost depth. Use the <a href="/calculators/deck-footing-calculator/">deck footing calculator</a> for a spacing-grid pier count, then the <a href="/calculators/sonotube-concrete-calculator/">Sonotube calculator</a> for bag totals.</p>
      <p>Attached decks need correct ledger flashing and tension hardware. Freestanding decks need bracing against lateral movement. Neither shows up in a simple decking takeoff.</p>

      <h2>Step-by-step</h2>
      <ol>
        <li>Confirm finished size (12×12), height, ledger vs freestanding, and railing needs.</li>
        <li>Choose decking direction for look; board count stays matched on a square with these defaults.</li>
        <li>Run the <a href="/calculators/deck-material-calculator/">deck material calculator</a> with your actual board width.</li>
        <li>Size beams and posts from current AWC/DCA tables or an engineer.</li>
        <li>Plan frost-depth footings; estimate concrete separately.</li>
        <li>Order exterior-rated fasteners for the lumber or clip system.</li>
        <li>Dry-fit, then fasten per the manufacturer diagram.</li>
      </ol>

      <h2>Tips</h2>
      <ul>
        <li>Keep 16 in O.C. as a wood-deck planning default until the brand or span table says otherwise.</li>
        <li>Crown joists up; keep screw lines straight.</li>
        <li>Flash ledgers; don't rely on caulk alone.</li>
        <li>Stairs and landings are separate takeoffs.</li>
        <li>Sanity-check against the <a href="/guides/deck-material-list-10x10/">10×10</a> or <a href="/guides/deck-material-list-12x16/">12×16</a> lists when comparing footprints.</li>
      </ul>

      <h2>Mistakes I see a lot</h2>
      <ul>
        <li>Assuming a square deck needs no orientation decision for seams and picture frames.</li>
        <li>Interior screws on treated outdoor lumber.</li>
        <li>Skipping post-to-beam hardware because the deck “isn't that big.”</li>
        <li>Treating this list as a permit drawing set.</li>
        <li>Forgetting railing blocking at the perimeter.</li>
      </ul>

      <h2>Permits, footings, and guards</h2>
      <p>Permits and inspections still apply on a 12×12 when the deck is elevated. Guard rules often kick in above about 30 inches to grade. Footing depth must reach below local frost in cold climates. Ask the building department before you buy a truckload of lumber.</p>

      <p>When the math is close, I buy the extra unit. Leftover material beats a second delivery fee.</p>

      <p>Sort boards for crown at the yard. A twisted stick is worse mid-span than in the return pile.</p>


      <h2>How this compares with nearby sizes</h2>
      <p>A <a href="/guides/deck-material-list-10x10/">10×10</a> at the same defaults uses 22 boards and 8 joists. Stepping to 12×12 adds five board rows (27 total) and two field joists (10 total) because both covering width and span length grew. A <a href="/guides/deck-material-list-12x16/">12×16</a> with boards along 12 covering 16 needs 35 boards—same 12 ft board-run length, wider covering dimension. Use those comparisons to sanity-check orientation math, not to invent a scale factor.</p>
      <p>If you later stretch one side toward 20 ft, jump to the <a href="/guides/deck-material-list-12x20/">12×20 list</a> instead of multiplying this page’s counts. Stock splices appear once a side exceeds your board length.</p>

      <h2>Sources</h2>
      <ul class="sources">
        <li>Check current American Wood Council (AWC) / DCA deck span tables and your decking brand’s installation guide for joist spacing and allowable spans. YardTally’s 5.5 in face width and 16 in O.C. joist figures are calculator planning defaults, not engineered design.</li>
      </ul>
  `,
  'deck-material-list-12x20': `      <div class="takeaway"><strong>Key takeaway:</strong> A 12×20 ft deck is 240 sq&nbsp;ft. Board and joist counts depend on decking direction. With YardTally defaults (5.5&nbsp;in face, 12&nbsp;ft stock, 16&nbsp;in O.C.) and boards along the longer <strong>20&nbsp;ft</strong> side, plan about <strong>54</strong> deck boards and <strong>16</strong> field joists before waste. Flip orientation and you get about 44 boards and 10 joists. Takeoff only—not plans.</div>

      <h2>Is a 12×20 list just a 12×16 scaled up?</h2>
      <p>No. Same takeoff method, but you can't multiply the <a href="/guides/deck-material-list-12x16/">12×16</a> counts by area and call it done. Orientation, stock splices on a 20 ft run, and joist span direction change the math. Use these numbers or set length = 20 and width = 12 in the <a href="/calculators/deck-material-calculator/">deck material calculator</a>.</p>
      <p>Also compare <a href="/guides/deck-material-list-10x10/">10×10</a>, <a href="/guides/deck-material-list-10x10/">12×12</a>, <a href="/guides/deck-material-list-16x16/">16×16</a>, and <a href="/guides/deck-material-list-16x24/">16×24</a> when you're weighing footprints. Pier concrete still lives on the <a href="/calculators/sonotube-concrete-calculator/">Sonotube calculator</a>; frost line and diameter sizing: <a href="/guides/sonotube-footing-and-depth/">how deep should a Sonotube be</a>.</p>

      <h2>Clear assumptions for this material list</h2>
      <ul>
        <li><strong>Shape:</strong> simple rectangle, 12&nbsp;ft × 20&nbsp;ft finished decking (no stairs, no picture-frame border, no curves).</li>
        <li><strong>Primary orientation:</strong> boards run the <strong>20&nbsp;ft</strong> direction; covering width is 12&nbsp;ft; effective face width 5.5&nbsp;in; stock length 12&nbsp;ft (two boards per row on the long run).</li>
        <li><strong>Joists:</strong> YardTally planning default of 16&nbsp;in on center along the 20&nbsp;ft span direction in the simplified model; +2 rim/band joists counted separately.</li>
        <li><strong>Not included as structural design:</strong> beam size/species, posts, ledger vs freestanding, railing, stairs, lateral bracing, or frost-depth footings.</li>
        <li><strong>Fasteners:</strong> ~2 exterior screws per board-foot as a shopping ballpark (hidden-clip systems differ).</li>
      </ul>

      <h2>How many deck boards for a 12×20 deck?</h2>
      <p>Primary orientation (boards along 20 ft, covering 12 ft width): about <strong>54</strong> twelve-foot boards before waste. Alternate orientation (boards along 12 ft, covering 20 ft): about <strong>44</strong> boards.</p>
      <p>Using calculator inputs length = 20&nbsp;ft (board direction), width = 12&nbsp;ft, 5.5&nbsp;in face, 12&nbsp;ft boards, 16&nbsp;in O.C.:</p>
      <ul>
        <li>Area = <strong>240 sq&nbsp;ft</strong>.</li>
        <li>Rows = ceil(12 ÷ 5.5/12) = <strong>27</strong>; boards per row = ceil(20 ÷ 12) = 2 → <strong>54 deck boards</strong>.</li>
        <li>Board linear feet = 54 × 12 = <strong>648</strong>; screws ≈ <strong>1,296</strong> at two per board-foot.</li>
      </ul>
      <p>Along 12 ft covering 20 ft width: rows = 44, boards per row = 1 → <strong>44 boards</strong>, 528 lin ft, ~1,056 screws.</p>

      <h2>How many joists for a 12×20 deck?</h2>
      <p>Boards along 20 ft → field joists = floor(20 ÷ 16/12) + 1 = <strong>16 joists</strong>. Boards along 12 ft → <strong>10 joists</strong>. Verify spacing against current AWC/DCA span tables and your decking brand.</p>
      <p>On the long run, each row needs two 12 ft sticks. Plan butt joints over joists and stagger seams so you don't create a weak line across the deck.</p>

      <h2>Planning table (YardTally defaults)</h2>
      <div class="table-scroll">
      <table>
        <caption>Illustrative 12×20 ft decking counts (5.5&nbsp;in face, 12&nbsp;ft boards, 16&nbsp;in O.C.)</caption>
        <thead>
          <tr><th>Board run direction</th><th>Deck boards</th><th>Joists (field)</th><th>Board lin&nbsp;ft</th><th>Screws (est.)</th></tr>
        </thead>
        <tbody>
          <tr><td>Along 20&nbsp;ft (cover 12&nbsp;ft width)</td><td>54</td><td>16</td><td>648</td><td>1,296</td></tr>
          <tr><td>Along 12&nbsp;ft (cover 20&nbsp;ft width)</td><td>44</td><td>10</td><td>528</td><td>1,056</td></tr>
        </tbody>
      </table>
      </div>

      <h2>Beams, posts, and footings</h2>
      <p>A 20 ft span direction usually means a more serious beam and post conversation than a short square pad. Count beam lines from your sketch, size members from span tables, and plan posts at intervals the beam can carry. Use the <a href="/calculators/deck-footing-calculator/">deck footing calculator</a> for a spacing grid, then the <a href="/calculators/sonotube-concrete-calculator/">Sonotube calculator</a> for tube diameter × depth bag counts.</p>
      <p>Worked tube charts: <a href="/calculators/sonotube-concrete-calculator/">Sonotube bags by diameter</a>. Bag yield notes: <a href="/guides/how-many-bags-of-concrete/">how many bags of concrete</a>.</p>

      <h2>Step-by-step</h2>
      <ol>
        <li>Confirm finished size (12×20), height, ledger vs freestanding, railing, and permit needs.</li>
        <li>Choose decking direction; this page’s primary numbers assume boards along 20 ft.</li>
        <li>Run the <a href="/calculators/deck-material-calculator/">deck material calculator</a> with your board width and stock length.</li>
        <li>Size beams and posts from current AWC/DCA span tables or an engineer.</li>
        <li>Plan footings below frost where required; estimate concrete with the Sonotube tools and read <a href="/guides/sonotube-footing-and-depth/">how deep should a Sonotube be</a>.</li>
        <li>Order fasteners rated for the lumber or composite system.</li>
        <li>Dry-fit patterns (especially butt joints on the 20 ft run), then fasten per the brand diagram.</li>
      </ol>

      <h2>Tips</h2>
      <ul>
        <li>Treat 16&nbsp;in O.C. as a wood-deck planning default; some composites require 12&nbsp;in O.C.</li>
        <li>Stagger end joints on two-board rows so seams don't stack.</li>
        <li>Flash ledgers properly on attached decks.</li>
        <li>Stairs and landings are extra takeoffs.</li>
        <li>Compare orientation math with the <a href="/guides/deck-material-list-12x16/">12×16</a> and <a href="/guides/deck-material-list-16x24/">16×24</a> lists—don't scale by area.</li>
      </ul>

      <h2>Mistakes I see a lot</h2>
      <ul>
        <li>Scaling a smaller list by area instead of re-running orientation math.</li>
        <li>Ordering boards without a seam plan on the 20&nbsp;ft run.</li>
        <li>Using interior fasteners on exterior treated lumber.</li>
        <li>Ignoring post-to-beam hardware on a longer freestanding footprint.</li>
        <li>Assuming this list replaces a permit set of drawings.</li>
      </ul>

      <h2>Permits, footings, and guards</h2>
      <p>Longer decks still live under the same life-safety rules: footing depth, ledger attachment, joist and beam spans, stair geometry, and guards. Model codes generally call for guards when the walking surface is more than 30&nbsp;inches above grade. Confirm with your building department before buying lumber.</p>

      <p>When the math is close, I buy the extra unit. Leftover material beats a second delivery fee.</p>

      <p>Mark butt-joint locations on the joists before you start fastening. Mid-span seams without backing are a headache later.</p>

      <h2>Sources</h2>
      <ul class="sources">
        <li>Check current American Wood Council (AWC) / DCA deck span tables and your decking brand’s installation guide for joist spacing and allowable spans. YardTally’s 5.5 in face width and 16 in O.C. joist figures are calculator planning defaults, not engineered design.</li>
      </ul>
  `,
  'deck-material-list-16x16': `      <div class="takeaway"><strong>Key takeaway:</strong> This is the <strong>16×16 square (256&nbsp;sq&nbsp;ft)</strong> shopping takeoff—not the rectangular <a href="/guides/deck-material-list-12x16/">12×16</a> list. With YardTally defaults (5.5&nbsp;in face, 12&nbsp;ft stock, 16&nbsp;in O.C. joists), plan about <strong>70</strong> twelve-foot deck boards and <strong>13</strong> field joists before waste. Square footprint, so board count matches either way; each row still needs two 12&nbsp;ft sticks.</div>

      <h2>16×16 square vs 12×16 rectangle—which list?</h2>
      <p><strong>Use this page for a true 16×16 square.</strong> The <a href="/guides/deck-material-list-12x16/">12×16 rectangle list</a> is 192&nbsp;sq&nbsp;ft and often lands near <strong>35</strong> twelve-foot boards when boards run along 12&nbsp;ft covering 16&nbsp;ft. Scaling that list by area does not produce a 16×16 takeoff—the square doubles board stock because every row needs two sticks. Re-run the <a href="/calculators/deck-material-calculator/">deck material calculator</a> if your board width differs.</p>
      <p>Pier grid and frost depth: <a href="/calculators/deck-footing-calculator/">deck footing calculator</a> and <a href="/guides/sonotube-footing-and-depth/">Sonotube footing depth</a>.</p>

      <h2>Is this a 16×16 deck plan or a material list?</h2>
      <p>Material-list starting point only. Board and joist counts help you shop. Beam, post, footing, ledger, railing, and bracing design still need current AWC or DCA span tables, the decking brand, and local permits.</p>
      <p>Use the <a href="/calculators/deck-material-calculator/">deck material calculator</a> when your face width or spacing differs from YardTally defaults. Sister lists: <a href="/guides/deck-material-list-10x10/">10×10</a>, <a href="/guides/deck-material-list-10x10/">12×12</a>, <a href="/guides/deck-material-list-12x16/">12×16 rectangle</a>, <a href="/guides/deck-material-list-12x20/">12×20</a>, and <a href="/guides/deck-material-list-16x24/">16×24</a>.</p>

      <h2>How a basic deck takeoff works</h2>
      <p>For boards along length:</p>
      <ul>
        <li><strong>Board rows</strong> ≈ ceil(width ÷ board face width).</li>
        <li><strong>Boards per row</strong> ≈ ceil(length ÷ board stock length).</li>
        <li><strong>Deck boards</strong> = rows × boards per row.</li>
        <li><strong>Joists</strong> ≈ floor(length ÷ joist spacing) + 1 (+ rim joists separately).</li>
      </ul>

      <h2>How many deck boards for a 16×16 deck?</h2>
      <p>With YardTally defaults, plan about <strong>70</strong> twelve-foot boards before waste. Rows = ceil(16 ÷ 5.5/12) = 35; boards per row = ceil(16 ÷ 12) = 2.</p>
      <p>Worked inputs length = 16 ft, width = 16 ft, 5.5 in face, 12 ft boards, 16 in O.C.:</p>
      <ul>
        <li>Area = <strong>256 sq ft</strong>.</li>
        <li><strong>70 deck boards</strong> (35 rows × 2).</li>
        <li>Board linear feet = 70 × 12 = <strong>840</strong>; screws ≈ <strong>1,680</strong> at two per board-foot.</li>
      </ul>
      <p>Interesting note: the 70-board count matches the primary <a href="/guides/deck-material-list-16x24/">16×24</a> orientation (boards along 24 covering 16) because both use 35 rows across a 16 ft covering width with two sticks per row. Joist counts differ because the span direction length changes.</p>

      <h2>How many joists for a 16×16 deck?</h2>
      <p>At 16 in O.C., field joists = floor(16 ÷ 16/12) + 1 = <strong>13 joists</strong>. Rim joists = 2 in the tool. Confirm spacing with AWC/DCA tables and the decking brand—some composites want 12 in O.C.</p>
      <p>Two boards per row means staggered butt joints. Plan seams over joists and avoid stacking joints in a straight line across the deck.</p>

      <h2>Planning table (YardTally defaults)</h2>
      <div class="table-scroll">
      <table>
        <caption>Illustrative decking counts for a 16×16 ft square (5.5 in face, 12 ft boards, 16 in O.C.)</caption>
        <thead>
          <tr><th>Board run direction</th><th>Deck boards</th><th>Joists (field)</th><th>Board lin ft</th><th>Screws (est.)</th></tr>
        </thead>
        <tbody>
          <tr><td>Along either 16 ft side</td><td>70</td><td>13</td><td>840</td><td>1,680</td></tr>
        </tbody>
      </table>
      </div>

      <h2>Beyond boards: beams, posts, and footings</h2>
      <p>At 256 sq ft you're past a tiny pad. Size beams and posts from span tables or an engineer, then plan footings for load and frost. Use the <a href="/calculators/deck-footing-calculator/">deck footing calculator</a> for pier count from spacing, and the <a href="/calculators/sonotube-concrete-calculator/">Sonotube calculator</a> for diameter × height bag charts.</p>
      <p>Odd leftover lengths convert with the <a href="/calculators/lumber-calculator/">lumber calculator</a> and the <a href="/guides/lumber-weight-chart/">lumber weight chart</a> when the yard prices by the board foot or you need truck weight ballparks.</p>

      <h2>Step-by-step</h2>
      <ol>
        <li>Confirm finished size (16×16), height, ledger vs freestanding, and railing needs.</li>
        <li>Choose decking direction for appearance; board count stays matched on a square with these defaults.</li>
        <li>Run the <a href="/calculators/deck-material-calculator/">deck material calculator</a> with your board width.</li>
        <li>Size beams and posts from current AWC/DCA tables or an engineer.</li>
        <li>Plan frost-depth footings; estimate concrete separately.</li>
        <li>Order fasteners rated for the lumber or clip system.</li>
        <li>Dry-fit staggered seams, then fasten per the manufacturer diagram.</li>
      </ol>

      <h2>Tips</h2>
      <ul>
        <li>Treat 16 in O.C. as a wood planning default until the brand says otherwise.</li>
        <li>Stagger butt joints on two-board rows.</li>
        <li>Flash ledgers; don't skip tension hardware on attached decks.</li>
        <li>Stairs and landings are separate takeoffs.</li>
        <li>Compare with <a href="/guides/deck-material-list-12x16/">12×16</a> and <a href="/guides/deck-material-list-16x24/">16×24</a> for orientation logic, not area scaling.</li>
      </ul>

      <h2>Mistakes I see a lot</h2>
      <ul>
        <li>Assuming square means no seam layout decisions.</li>
        <li>Interior fasteners on exterior treated lumber.</li>
        <li>Ignoring lateral bracing on a larger freestanding square.</li>
        <li>Treating this list as engineered drawings.</li>
        <li>Forgetting railing posts and blocking at the perimeter.</li>
      </ul>

      <h2>Permits, footings, and guards</h2>
      <p>Elevated 16×16 decks commonly need permits, inspections, frost-depth footings, and guards above about 30 inches to grade. Confirm local amendments before you order lumber.</p>

      <p>When the math is close, I buy the extra unit. Leftover material beats a second delivery fee.</p>

      <p>Count joists as span ÷ spacing + 1. Forget the +1 and you're short at the yard.</p>


      <h2>Does a square 16×16 need a different fastener plan?</h2>
      <p>Fastener count still tracks board linear feet. At two screws per board-foot, 840 lin ft suggests about 1,680 screws before extras for misdrives and rim boards. Hidden-clip composite systems use clip counts from the brand chart instead of that wood default. Either way, buy fasteners rated for exterior treated lumber when the framing is pressure-treated.</p>
      <p>Picture-frame borders, diagonal decking, and inlay patterns burn more stock than the simple field count. If you want a framed look, add the perimeter board length and miter waste on top of the 70-board field takeoff rather than hoping leftover cuts cover it.</p>

      <h2>How this compares with 12×16 and 16×24</h2>
      <p>The <a href="/guides/deck-material-list-12x16/">12×16 list</a> uses a shorter covering width in one orientation and lands near 35 boards when boards run 12 ft across 16 ft. The square 16×16 doubles that to 70 because each of the 35 rows needs two 12 ft sticks. The <a href="/guides/deck-material-list-16x24/">16×24 list</a> primary orientation also shows 70 boards when covering the same 16 ft width with two sticks per row—but it needs more field joists because the board-run length is 24 ft instead of 16 ft.</p>
      <p>That comparison is why area scaling fails. Same covering width can share a board-row count while joist counts track the other dimension. Always re-run the calculator for the footprint you will build.</p>

      <h2>Sources</h2>
      <ul class="sources">
        <li>Check current American Wood Council (AWC) / DCA deck span tables and your decking brand’s installation guide for joist spacing and allowable spans. YardTally’s 5.5 in face width and 16 in O.C. joist figures are calculator planning defaults, not engineered design.</li>
      </ul>
  `,
  'retaining-wall-blocks-and-base': `      <div class="takeaway"><strong>Quick answer:</strong> Blocks ≈ courses × blocks per course, where <strong>courses = ceil(wall height ÷ block height)</strong> and <strong>blocks per course = ceil(wall length ÷ block length)</strong>. Example: a 20×3&nbsp;ft exposed wall with 18×6&nbsp;in face blocks needs <strong>84</strong> face blocks before waste (~89 with 5%). YardTally’s gravel trench defaults (~24&nbsp;in wide × 6&nbsp;in deep) are planning assumptions—not a code. Run the free <a href="/calculators/retaining-wall-calculator/">retaining wall calculator for block count and base gravel</a>, then refine trench stone with the <a href="/calculators/gravel-calculator/">gravel calculator for tons and cubic yards</a>.</div>

      <figure class="diagram">
        <img src="/diagrams/retaining-wall-dimensions.svg" width="960" height="540" alt="Diagram of a retaining wall section showing wall height, block face, and gravel trench width and depth" loading="lazy" />
      </figure>

      <p>Start with the <a href="/calculators/retaining-wall-calculator/">retaining wall calculator for block count and base gravel</a> using your pallet face sizes. Adjust the trench to the manufacturer sheet when it differs from YardTally’s planning defaults. Taller walls, surcharges, and soft soils need engineering—follow the block maker’s manual and local rules.</p>

      <h2>How many retaining wall blocks do I need?</h2>
      <p><strong>Blocks = ceil(wall height ÷ block height) × ceil(wall length ÷ block length), then add waste.</strong> For a straight wall with uniform rectangular face blocks: courses = ceil(H ÷ face height); blocks per course = ceil(L ÷ face length); total = courses × blocks per course.</p>
      <p>Base trench gravel volume ≈ wall length × trench width × trench depth (cu&nbsp;ft ÷ 27 = cu&nbsp;yd). YardTally’s <a href="/calculators/retaining-wall-calculator/">retaining wall calculator</a> defaults to common 18×6&nbsp;in face blocks, 5% waste, and a gravel trench about 24&nbsp;in wide by 6&nbsp;in deep unless you change those inputs. Those trench numbers are planning defaults for the tool—not a universal code. Refine aggregate tonnage with the <a href="/calculators/gravel-calculator/">gravel calculator for tons and cubic yards</a>. Material choice echoes themes in <a href="/guides/gravel-types-for-driveways/">gravel types for driveways</a>.</p>

      <h2>Block planning table</h2>
      <p>Approximate face-block counts for common 18×6&nbsp;in planning blocks (no waste—add about 5–10%).</p>
      <div class="table-scroll">
      <table>
        <caption>Approximate block counts for 18×6 in face blocks (no waste; add ~5–10%; dimensions are a common planning size)</caption>
        <thead>
          <tr><th>Wall L × H</th><th>Courses</th><th>Per course</th><th>Blocks</th><th>~With 5% waste</th></tr>
        </thead>
        <tbody>
          <tr><td>10 × 2 ft</td><td>4</td><td>7</td><td>28</td><td>~30</td></tr>
          <tr><td>20 × 2 ft</td><td>4</td><td>14</td><td>56</td><td>~59</td></tr>
          <tr><td>20 × 3 ft</td><td>6</td><td>14</td><td>84</td><td>~89</td></tr>
          <tr><td>30 × 3 ft</td><td>6</td><td>20</td><td>120</td><td>~126</td></tr>
        </tbody>
      </table>
      </div>
      <p>Curves, corners, and capped walls change counts. Cap units are often ordered as a separate linear-foot item. Confirm with the <a href="/calculators/retaining-wall-calculator/">retaining wall calculator</a> using your actual face sizes.</p>

      <h2>Worked example: 20 ft long × 3 ft exposed height</h2>
      <p>With 18&nbsp;in long × 6&nbsp;in tall face blocks (YardTally calculator defaults): courses = ceil(3 ÷ 0.5) = <strong>6</strong>; blocks per course = ceil(20 ÷ 1.5) = <strong>14</strong>; blocks = 6 × 14 = <strong>84</strong>; with 5% waste ≈ <strong>89 blocks</strong>. Face area = 20 × 3 = 60&nbsp;sq&nbsp;ft. Base gravel at the planning trench of 20&nbsp;ft × 2&nbsp;ft wide × 0.5&nbsp;ft deep = 20&nbsp;cu&nbsp;ft ≈ <strong>0.74&nbsp;cu&nbsp;yd</strong>.</p>
      <p>These figures match the retaining-wall calculator defaults for a 20×3 wall. If your manufacturer requires an extra buried course, add that course to the block count even though it doesn't show in the exposed height.</p>

      <h2>Can I use paver base under a retaining wall?</h2>
      <p><strong>Yes for a compacted gravel trench under wall blocks—people often call that “paver base”—but treat it as wall base, not a patio sand-and-gravel section.</strong> Patio paver depths differ from wall trenches. See the <a href="/guides/paver-base-gravel-and-sand-depth/">paver base gravel and sand depth</a> guide for patio layers, then follow your wall manufacturer’s manual for trench width and depth behind retained soil.</p>
      <p>Related ideas (compacted angular gravel) transfer. The assembly doesn't. Patio bedding sand isn't a substitute for wall drainage stone, and patio base thickness isn't a wall trench design. When in doubt, use the wall-system detail, not the patio worksheet.</p>

      <h2>How deep should the gravel base be?</h2>
      <p><strong>Follow the block manufacturer’s trench detail—YardTally’s planning default is about 6&nbsp;in deep × 24&nbsp;in wide of compacted gravel, not a universal code.</strong> Don't copy patio sand-bed depths behind retained soil.</p>
      <p>Excavate to stable material, place angular gravel, and compact until the first course sits level (or correctly stepped on slopes). A crooked base course telegraphs all the way to the cap. Size trench stone with the <a href="/calculators/gravel-calculator/">gravel calculator for tons and cubic yards</a> after you know trench L×W×D. For gravel selection intuition, read <a href="/guides/gravel-types-for-driveways/">gravel types for driveways</a>.</p>

      <h2>What are typical retaining wall block dimensions?</h2>
      <p><strong>Use the face length and face height on the pallet tag—many retail landscape blocks are near 18&nbsp;in long by 6&nbsp;in tall (YardTally’s planning default, not a rule).</strong> Courses = ceil(height ÷ face height). Blocks per course = ceil(length ÷ face length).</p>
      <p>Segmental landscape walls often include buried base courses, geogrid at specified elevations, drainage pipe, and clean stone behind the blocks. Those components are specified by height and soil conditions. Don't scale a short DIY patio-edge wall detail to a tall yard cut without professional design.</p>

      <h2>Drainage and geogrid—what’s required?</h2>
      <p><strong>Drain the backfill: perforated pipe in clean stone, outlet to daylight or an approved system, and free-draining backfill per the manufacturer—not clay dumped against the blocks.</strong> Water is the quiet load behind many wall failures. Geogrid type, length, and spacing come from the producer’s charts or a site-specific design—not a blog guess.</p>
      <p>Utilities, easements, and property lines also constrain walls. Call before you dig, and confirm that redirecting drainage won't send water onto a neighbor’s foundation. Patio-only thin-layer bases (not wall backfill) live in the <a href="/guides/paver-base-gravel-and-sand-depth/">paver base gravel and sand depth</a> guide.</p>

      <h2>When do I need an engineer?</h2>
      <p><strong>Call for engineered design when the wall exceeds the manufacturer’s gravity (unreinforced) chart, carries surcharge (driveway, slope, structure), sits on poor or wet soils, or your building department requires stamped drawings.</strong> Local height triggers vary—don't invent a legal cap from a blog rule of thumb.</p>
      <p>If your project exceeds the published maximum for an unreinforced stack, stop shopping blocks and get qualified help.</p>

      <h2>Step-by-step</h2>
      <p>Confirm height and permits first, then size blocks and trench with the calculator before you dig.</p>
      <ol>
        <li>Determine retained height, slope above/below, and any driveway or structure surcharge.</li>
        <li>Ask the building department whether the wall height or surcharge triggers a permit or engineering review.</li>
        <li>Select a block system and read its maximum unreinforced height tables on the current installation manual.</li>
        <li>Enter face dimensions from the pallet tag into the <a href="/calculators/retaining-wall-calculator/">retaining wall calculator</a>; adjust trench width/depth to the manufacturer sheet when it differs from YardTally defaults.</li>
        <li>Excavate trench; place and compact base gravel level (or stepped on slopes per manual).</li>
        <li>Set base course carefully. Errors compound upward.</li>
        <li>Stack with pins/lips as designed; install drainpipe and drainage stone; place geogrid when specified; backfill in lifts.</li>
      </ol>

      <h2>Tips</h2>
      <ul>
        <li>Keep underground utilities marked before digging.</li>
        <li>Compact behind the wall in thin lifts; heavy clay dumped in one lift settles for years.</li>
        <li>Outlet drains to daylight or an approved system. Trapped water raises pressure.</li>
        <li>Order extra blocks from the same production lot for color match.</li>
        <li>For low decorative seats, still use a proper compacted gravel trench; skipping base is a frequent failure mode.</li>
        <li>Dry-stack a mockup course on the driveway to confirm pattern and cap overhang before trench day.</li>
      </ul>

      <h2>Mistakes I see a lot</h2>
      <ul>
        <li>Building “as tall as the slope” without drainage or grid when the system requires them.</li>
        <li>Setting the first course on native dirt without compacted aggregate.</li>
        <li>Using rounded decorative rock as structural base.</li>
        <li>Copying patio paver base depths into a wall trench without reading the wall manual.</li>
        <li>Counting only exposed face and forgetting buried courses.</li>
        <li>Backfilling with saturated soil in one dump truck pass and calling it done.</li>
        <li>Publishing a homemade height cap as if it were local law.</li>
      </ul>

      <h2>Permits, utilities, and site checks</h2>
      <p>Many local codes treat taller retaining walls as engineered structures that need a permit, and surcharge from driveways, slopes, or buildings can trigger review earlier than a short garden edge. Call your building department before design, and schedule a utility locate before digging. Mark property lines, since walls near boundaries can raise drainage and access issues with neighbors. Where the soil is poor or the wall holds back water, a professional designer is worth the cost.</p>

      <p>When the math is close, I buy the extra unit. Leftover material beats a second delivery fee. Size the order with the <a href="/calculators/retaining-wall-calculator/">retaining wall calculator for block count and base gravel</a>.</p>

      <h2>Sources</h2>
      <ul class="sources">
        <li>Follow the current installation manual and height charts for your retaining-wall block system for trench size, drainage, geogrid, and maximum unreinforced height. YardTally’s 18×6 in face blocks and 24×6 in gravel trench figures are calculator planning defaults until that manual says otherwise.</li>
      </ul>
  `,
  'topsoil-vs-garden-soil': `      <div class="takeaway"><strong>Key takeaway:</strong> Topsoil is primarily mineral soil from the upper earth layer; bagged “garden soil” and raised-bed mixes usually blend mineral soil or composted organics for planting beds. Neither label is federally standardized in everyday retail speech, so read ingredients. Buy by cubic yards (bulk) or cubic feet (bags) after you compute volume from area × depth.</div>

      <div class="table-scroll">
      <table>
        <caption>Quick chooser: topsoil, garden soil, or potting mix</caption>
        <thead><tr><th>Product</th><th>Best for</th><th>Skip for</th></tr></thead>
        <tbody>
          <tr><td>Screened topsoil (bulk)</td><td>Grade, lawn establish, mineral fill</td><td>Pots / sealed containers</td></tr>
          <tr><td>Bagged garden / planting soil</td><td>In-ground beds, amending borders</td><td>Deep cheap fill when you only need mineral soil</td></tr>
          <tr><td>Potting mix</td><td>Containers and hanging baskets</td><td>Raising lawn grade in bulk</td></tr>
        </tbody>
      </table>
      </div>

      <h2>Is garden soil the same as topsoil?</h2>
      <p>Not really. Topsoil is mostly mineral soil from the upper earth layer. Bagged “garden soil” and raised-bed mixes usually blend mineral soil or composted organics for planting beds. Neither everyday retail label is federally standardized, so read the ingredients before you trust the front of the bag.</p>
      <p><strong>Topsoil</strong> in landscape yards often means screened mineral soil with some organic matter, used to fill low spots, establish lawns, or blend into beds. Quality varies: ask about texture (sandy loam vs clay), screening, weed seeds, and contaminants.</p>
      <p><strong>Garden soil</strong> on bag labels frequently denotes a blended product intended for in-ground beds, commonly topsoil plus compost or other organics. <strong>Raised-bed</strong> or <strong>potting</strong> mixes may be lighter, with bark, peat or coir, perlite, and compost, and may contain little true mineral topsoil.</p>
      <p>Extension sources stress matching the material to the job. Iowa State’s raised-bed FAQ discusses topsoil, compost, and sand combinations. Clemson HGIC’s soil-conditioning and raised-bed fact sheets discuss topsoil-plus-compost fills and warn that compost fractions that are too high or too low can cause problems.</p>
      <p>Estimate quantities with the <a href="/calculators/topsoil-calculator/">topsoil calculator</a>. After planting, cover beds using the <a href="/calculators/mulch-calculator/">mulch calculator</a>, depth norms in the <a href="/guides/mulch-depth-guide/">mulch depth guide</a>, and size charts in <a href="/guides/mulch-for-common-garden-beds/">mulch for common garden beds</a>. Filling boxed beds is covered in the <a href="/guides/raised-bed-soil-mix-4x4/">4×4</a>, <a href="/guides/raised-bed-soil-mix-3x6/">3×6</a>, <a href="/guides/raised-bed-soil-mix-4x8/">4×8</a>, and <a href="/guides/raised-bed-soil-mix-4x12/">4×12</a> raised bed soil mix guides.</p>

      <h2>How many cubic yards of topsoil do I need?</h2>
      <p>Multiply area in square feet by depth in feet, then divide by 27. Example: 100 sq ft at 3 inches (0.25 ft) is 25 cu ft, about 0.93 cu yd. At 2 cu ft per bag that is about thirteen bags. Bulk delivery usually wins near a yard. Lawn leveling often uses thinner lifts than deep bed fills.</p>
      <p><strong>Cu ft = length × width × (depth_inches ÷ 12).</strong></p>
      <p><strong>Cu yd = cu ft ÷ 27.</strong></p>
      <p>Deep raised beds need full volume math, not a “few bags” guess. A 4×8 bed filled 12 inches deep is 32 cu ft (about 1.2 cu yd), which is a different order of magnitude from a 2-inch top-dress on the same footprint.</p>

      <h2>Can I use topsoil in pots?</h2>
      <p>Heavy mineral topsoil often compacts and drains poorly in containers. Use a potting mix designed for pots unless a specific recipe says otherwise. Save screened topsoil for grade work, lawn establishment, and blending into in-ground beds where mineral soil continuity matters.</p>
      <p>On roofs, decks, and sealed patios, weight and drainage matter even more. Confirm structural load limits before placing deep wet soil on structures, and prefer lighter manufactured mixes when the container sits above grade.</p>

      <h2>Potting soil vs planting soil vs topsoil</h2>
      <p>Potting mix is built for containers—lighter, drains in a pot, and usually isn’t sold as a bulk grading fill. “Planting soil” and bagged garden soil are bed blends with more organics. Reserve screened top soil for grade work and lawn seedbeds where mineral continuity matters, then mulch after planting.</p>

      <h2>When to choose which product</h2>
      <p>Use screened topsoil when you need to raise grade, fill ruts, or establish a lawn seedbed where mineral soil continuity matters. Use bagged garden soil when you're amending an existing border and want convenient organic matter in small quantities. Use a raised-bed or planter mix when weight, drainage, and a manufactured blend matter more than matching native mineral soil.</p>
      <p>Compost alone is a powerful amendment but a mediocre structural fill for deep boxes: it continues to decompose and shrink, and excessive organic fractions can cause water and nutrient imbalances. Extension sheets that discuss compost percentages in beds are reacting to that reality. Likewise, “black dirt” sold cheaply without screening may be fill, not a planting medium.</p>
      <p>For lawns, thin topdressings after aeration differ from burying turf under inches of new soil. If you're seeding bare ground, coordinate soil depth with the <a href="/guides/grass-seed-per-sq-ft/">grass seed per square foot</a> guide so you don't strand seed on cloddy clay or bury it too deep.</p>

      <h2>Comparison table</h2>
      <div class="table-scroll">
      <table>
        <caption>Practical comparison of common soil products (general retail meanings; check labels)</caption>
        <thead>
          <tr><th>Product</th><th>Typical use</th><th>What to verify</th></tr>
        </thead>
        <tbody>
          <tr><td>Screened topsoil (bulk)</td><td>Fill, grade, lawn establish, mix ingredient</td><td>Texture, screening, source, drainage</td></tr>
          <tr><td>Bagged garden soil</td><td>In-ground beds, amending existing soil</td><td>Ingredient list, compost fraction, fertilizer charges</td></tr>
          <tr><td>Raised-bed / garden mix</td><td>Boxes, deep beds</td><td>Whether mineral soil is included; settling</td></tr>
          <tr><td>Potting mix</td><td>Containers</td><td>Drainage; not usually for large bulk fills</td></tr>
          <tr><td>Compost</td><td>Amendment, not always a standalone fill</td><td>Maturity, salts, feedstocks</td></tr>
        </tbody>
      </table>
      </div>

      <h2>Worked example: topping a 4×8 bed with 2 in of compost-rich garden soil</h2>
      <p>Area = 32 sq ft. Depth = 2 in → 32 × (2÷12) ≈ <strong>5.33 cu ft</strong> (about 0.20 cu yd). That might be three to four 1.5–2.0 cu ft bags depending on bag size, far less than rebuilding the same bed 12 in deep (32 cu ft). Use garden soil or compost blends for top-ups when the mineral base already exists. Use calculated topsoil/mix volumes when filling empty frames.</p>

      <h2>Step-by-step</h2>
      <ol>
        <li>Define the job: regrade a lawn, amend a border, or fill a raised bed.</li>
        <li>Measure area and target depth; convert to cubic feet and yards.</li>
        <li>Choose product type based on drainage and organic-matter needs, not color of the bag alone.</li>
        <li>Ask bulk suppliers for a sample scoop; reject foul-smelling or debris-filled loads.</li>
        <li>Order with compaction/settling waste in mind (especially fluffy compost blends).</li>
        <li>Incorporate into native soil when layering on existing ground to avoid perched water barriers.</li>
        <li>Mulch after planting to conserve moisture.</li>
      </ol>

      <h2>Tips</h2>
      <ul>
        <li>Soil-test before heavy fertilizer additions. New soil can still be off-pH.</li>
        <li>For food gardens, ask about lead testing if the site or imported soil is suspect.</li>
        <li>“Black dirt” marketing isn't a specification; texture matters more than color.</li>
        <li>Keep delivery trucks off septic fields and wet lawns.</li>
        <li>Store bagged soil elevated and covered so bags don't sit in puddles.</li>
      </ul>

      <h2>Mistakes I see a lot</h2>
      <ul>
        <li>Filling deep raised beds only with potting mix priced per small bag (cost shock).</li>
        <li>Spreading unscreened fill full of rocks under new sod.</li>
        <li>Assuming garden soil and topsoil are interchangeable in every recipe.</li>
        <li>Creating a compost bathtub with no mineral structure for roots.</li>
        <li>Ordering by “scoops” without confirming the yard’s cubic-yard definition.</li>
        <li>Using heavy topsoil as the only fill in pots and containers.</li>
      </ul>

      <h2>Bulk yards vs bagged soil</h2>
      <p>Once you know cubic yards from area × depth, compare unit price. Bulk screened topsoil is usually sold by the cubic yard delivered. Bagged garden soil is sold by the cubic foot. Near one cubic yard, short-load delivery fees can erase bulk savings, so ask the yard for the delivered price before you default to bags. Under about half a yard, bags are often simpler to stage and move.</p>
      <p>Run the same dimensions in the <a href="/calculators/topsoil-calculator/">topsoil calculator</a> for lawns and open beds, or the <a href="/calculators/raised-bed-soil-calculator/">raised bed soil calculator</a> for boxed interiors. After planting, size surface mulch separately with the <a href="/calculators/mulch-calculator/">mulch calculator</a>—mulch depth guidance lives in the <a href="/guides/mulch-depth-guide/">mulch depth for gardens</a> guide.</p>

      <h2>Lawn topdressing vs deep bed fills</h2>
      <p>Lawn leveling is usually a thin lift (often measured in fractions of an inch to a couple of inches) worked into existing turf after aeration or over bare patches. Burying crowns under a deep dump of new soil smothers grass. Deep vegetable or flower beds are the opposite problem: they need full volume math, often a foot or more of mix, where bagged potting soil priced per small bag becomes expensive fast.</p>
      <p>If you're seeding bare ground after a soil job, coordinate depth with the <a href="/guides/grass-seed-per-sq-ft/">grass seed per square foot</a> guide so seed contacts firm soil without being buried too deep. For worked fill recipes, see <a href="/guides/raised-bed-soil-mix-4x4/">4×4</a>, <a href="/guides/raised-bed-soil-mix-4x8/">4×8</a>, and <a href="/guides/raised-bed-soil-mix-4x12/">4×12</a> raised bed soil mix guides.</p>

      <h2>Testing and matching soil to the site</h2>
      <p>Before buying any bulk soil, a simple test pays off. State extension services and many labs offer low-cost soil tests that report pH, nutrients, and sometimes organic matter, and the results tell you whether you need lime, sulfur, or fertilizer. Ask the supplier whether the soil has been screened, how much organic material it contains, and whether it may include weed seeds. Inspect it by hand: it should crumble, not form a brick, and not smell sour.</p>
      <p>Also consider what is underneath. Spreading a thin layer of a very different soil over compacted clay can create a perched water layer, so many extension publications recommend loosening the existing surface and mixing the layers rather than stacking them cleanly. For lawn repairs, a modest topdressing is typically worked in. For new beds, deeper fill or blended garden soil works better. Whatever you buy, calculate the cubic yards first, then compare price per yard delivered.</p>

      <p>When the math is close, I buy the extra unit. Leftover material beats a second delivery fee.</p>

      <p>Read the ingredients. “Garden soil” on a bag isn't a federal grade—it's a blend name.</p>


      <h2>Sources</h2>
      <ul class="sources">
        <li><a href="https://yardandgarden.extension.iastate.edu/faq/what-would-be-good-soil-mix-raised-bed" rel="noopener noreferrer">Iowa State Extension – Raised bed soil mix FAQ</a></li>
        <li><a href="https://hgic.clemson.edu/factsheet/raised-beds/" rel="noopener noreferrer">Clemson HGIC – Raised beds (topsoil &amp; compost)</a></li>
        <li><a href="https://hgic.clemson.edu/factsheet/soil-conditioning-establishing-a-successful-gardening-foundation/" rel="noopener noreferrer">Clemson HGIC – Soil conditioning</a></li>
      </ul>
  `,
  'how-to-estimate-roofing-shingles': `      <div class="takeaway"><strong>Key takeaway:</strong> One roofing square covers 100&nbsp;sq&nbsp;ft of roof surface. Multiply plan length × width by the pitch area factor, divide by 100 for squares, then add about 10–15% waste. Most common asphalt products use about 3 bundles per square. Specialty laminates can need 4–5.</div>

      <h2>How do I estimate roofing shingles for a roof?</h2>

      <h2>How do I figure shingle square footage?</h2>
      <p>Roof square footage is plan length × width × the pitch area factor—not the attic floor alone. Divide that roof surface by 100 to get squares. Bundle coverage is usually about one-third of a square (≈33.3 sq ft) when the product is 3 bundles per square; IKO and GAF both define a square as 100 sq ft and call out specialty products that need 4–5 bundles instead. Read the wrapper for the coverage on your truck.</p>
      <p>One roofing square covers 100&nbsp;sq&nbsp;ft of roof surface. Multiply plan length × width by the pitch area factor, divide by 100 for squares, then add about 10–15% waste. Most common asphalt products use about 3 bundles per square. Specialty laminates can need 4–5. Bundle count is where DIY orders usually go wrong. Run the live math in the <a href="/calculators/roofing-shingles-calculator/">roofing shingles calculator</a>.</p>
      <ol>
        <li>Measure plan length and width of each roof plane (or the simple rectangle footprint for a basic gable).</li>
        <li>Find pitch as X-in-12. See <a href="/guides/how-to-measure-roof-pitch/">how to measure roof pitch</a> if you need a safe method.</li>
        <li>Multiply plan area by the pitch area factor (6/12 ≈ 1.118 per IKO’s example).</li>
        <li>Divide roof square feet by 100 to get squares.</li>
        <li>Add waste (often about 10–15% for hips, valleys, and cuts; GAF notes up to about 10% overage as a planning figure for many jobs).</li>
        <li>Multiply squares by bundles per square from the label (commonly 3; some specialty products 4–5).</li>
      </ol>

      <h2>What is a roofing square vs square feet?</h2>
      <p>A roofing square is 100&nbsp;square feet of roof surface. Contractors order by squares. Homeowners often think in square feet. Both describe the same area: 13.5 squares is 1,350&nbsp;sq&nbsp;ft of roof. IKO and GAF both define a square as 100&nbsp;sq&nbsp;ft when explaining coverage and bundles.</p>

      <h2>How many bundles of shingles in a square?</h2>
      <p>Typically three bundles per square for many asphalt products, about 33.3&nbsp;sq&nbsp;ft of coverage each. IKO notes that specialty shingles can take four or five bundles per square. GAF cites Timberline HDZ at three bundles per square and Grand Sequoia at five. Always read the bundle wrapper for the product on your truck.</p>
      <div class="table-scroll">
      <table>
        <caption>Bundle planning figures from manufacturer guidance</caption>
        <thead><tr><th>Product type (examples)</th><th>Bundles per square</th><th>Source note</th></tr></thead>
        <tbody>
          <tr><td>Many common asphalt / Timberline HDZ</td><td>3</td><td>IKO typical; GAF Timberline HDZ</td></tr>
          <tr><td>Some specialty laminates</td><td>4–5</td><td>IKO specialty range</td></tr>
          <tr><td>GAF Grand Sequoia</td><td>5</td><td>GAF square / bundle article</td></tr>
        </tbody>
      </table>
      </div>

      <h2>How does roof pitch change the shingle order?</h2>
      <p>Steeper roofs have more surface area on the same footprint. At 6/12 the area factor is about 1.118. At 8/12 it rises to about 1.202. Skipping the pitch factor under-orders every steep roof. Convert pitch with the <a href="/calculators/roof-pitch-calculator/">roof pitch calculator</a>, then finish the material takeoff here or in the shingles calculator.</p>

      <h2>Worked example: 40 × 30 ft plan at 6/12</h2>
      <p>Plan area = 1,200&nbsp;sq&nbsp;ft. Roof surface ≈ 1,200 × 1.118 = 1,342&nbsp;sq&nbsp;ft = 13.42 squares. With 10% waste → about 14.76 squares. At 3 bundles per square → about 45 bundles before starter and ridge. Complex hips and valleys often need more waste than a simple gable.</p>

      <h2>What usually bites people</h2>
      <ul>
        <li>Order starter and ridge pieces as separate line items. They aren't always included in field-shingle bundle math.</li>
        <li>Match dye lots. Buying a few extra bundles later can show a color shift.</li>
        <li>Low-slope roofs may need different underlayment or systems. Pitch drives product choice, not only quantity.</li>
      </ul>

      <h2>Common mistakes</h2>
      <ul>
        <li>Using plan area as roof area on a steep pitch.</li>
        <li>Assuming every asphalt product is 3 bundles per square.</li>
        <li>Skipping waste on cut-heavy hips and valleys.</li>
        <li>Measuring pitch along the rafter slope instead of horizontal run.</li>
      </ul>

      <p>Pitch factor first, then squares, then bundles. Skipping the factor is the classic under-order on a steep gable.</p>
      <h2>Starter, ridge, and drip edge</h2>
      <p>Field-shingle squares aren't the whole truck. Starter course along eaves, ridge cap along the peaks, and often drip edge and underlayment sit on separate lines. Manufacturer wrappers and IKO/GAF planning sheets spell out how ridge and starter relate to squares for that product line. Budget them explicitly so the “bundles per square” field-shingle math doesn't leave you short on the ridge.</p>
      <p>Waste climbs on cut-up roofs—dormers, valleys, lots of hips. A simple gable can live near 10%. Busy roofs lean toward 15%. The <a href="/calculators/roofing-shingles-calculator/">roofing shingles calculator</a> lets you set waste; don't leave it at zero to make the number look pretty.</p>
      <h2>Worked example: 30×40 gable at 6/12</h2>
      <p>Plan area = 30 × 40 = 1,200&nbsp;sq&nbsp;ft. At 6/12 the area factor is about 1.118 (IKO). Roof area ≈ 1,200 × 1.118 = 1,341.6&nbsp;sq&nbsp;ft → 13.42 squares. Add 10% waste → about 14.8 squares. At 3 bundles per square that's roughly 45 field bundles before starter and ridge. Bump waste toward 15% if the roof is cut up with dormers or valleys.</p>

      <h2>How should I stage the order on delivery day?</h2>
      <p>Count bundles off the truck against your takeoff before the driver leaves. Keep field shingles, starter, and ridge in labeled stacks so nobody opens a ridge bundle for a field course. Store them flat, covered, and off wet ground. If you're tearing off and re-roofing in sections, stage enough for one plane at a time so color lots stay consistent on faces that meet at a hip.</p>
      <p>I'd rather have two spare field bundles than a mid-afternoon hardware-store run in a different dye lot. Leftover bundles from the same lot make future repairs blend. Underlayment, ice barrier in cold eaves, nails, and drip edge still sit outside the field-shingle square math—put them on the same shopping list so the install doesn't stall for fasteners.</p>

      <h2>Sources</h2>
      <ul class="sources">
        <li><a href="https://www.iko.com/na/blog/how-many-shingles-in-a-bundle/" rel="noopener noreferrer">IKO – How many shingles in a bundle (square = 100 sq ft, bundles, 6:12 factor, waste)</a></li>
        <li><a href="https://www.gaf.com/en-us/blog/your-home/how-to-measure-a-roofing-square-3faec381-6f6f-49ff-841f-114c59108f2a" rel="noopener noreferrer">GAF – How to measure a roofing square (100 sq ft, Timberline HDZ / Grand Sequoia bundles, overage)</a></li>
      </ul>
  `,


  'concrete-slab-thickness': `      <div class="takeaway"><strong>Key takeaway:</strong> Plan most residential patio and sidewalk slabs at about 4&nbsp;inches thick. IRMCA’s exterior flatwork guide sets a 4-inch minimum and bumps to 5&nbsp;inches where delivery traffic or other heavy loads are expected. QUIKRETE lists sidewalks and patios at least 4&nbsp;inches. Thickness drives yards: a 12×12 at 4&nbsp;inches is about 1.78&nbsp;cu&nbsp;yd before waste.</div>

      <p>This page answers “how thick” and shows coverage for common footprints. It is not a structural design. Local code, soil, and load still win. For a 10×10-only bag chart, use the <a href="/guides/concrete-for-10x10-slab/">10×10 slab guide</a>. For live yards and bags on any size, open the <a href="/calculators/concrete-calculator/">concrete calculator</a>. Coverage and bags-vs-yards planning: <a href="/guides/how-much-concrete-do-i-need/">how much concrete do I need</a>. Price a patio with your plant quotes on the <a href="/calculators/concrete-slab-cost-calculator/">concrete slab cost calculator</a>. Strip footings are a different shape—use the <a href="/calculators/concrete-footing-calculator/">concrete footing calculator</a>.</p>

      <h2>What is the standard thickness for a concrete slab?</h2>

      <h2>Concrete slab thickness by use</h2>
      <p>Planning thicknesses from QUIKRETE patio/sidewalk notes and IRMCA / Michigan Concrete Association flatwork guidance—not a permit stamp. Local code and loads still win.</p>
      <div class="table-scroll">
      <table>
        <caption>Residential thickness planning (confirm local specs)</caption>
        <thead><tr><th>Use</th><th>Typical thickness</th><th>Source note</th></tr></thead>
        <tbody>
          <tr><td>Patio</td><td>≥ 4 in</td><td>QUIKRETE patio/sidewalk; IRMCA residential flatwork minimum</td></tr>
          <tr><td>Sidewalk</td><td>≥ 4 in</td><td>QUIKRETE; IRMCA / MCA flatwork guides</td></tr>
          <tr><td>Driveway (cars)</td><td>Often 4–5 in; 5 in when delivery/heavy loads expected</td><td>IRMCA bumps to 5 in for heavy residential traffic; MCA driveway guidance</td></tr>
          <tr><td>Shed pad</td><td>Often ~4 in over compacted base</td><td>Same residential flatwork starting point—check shed load and frost</td></tr>
          <tr><td>Garage floor</td><td>Often thicker or edge-thickened</td><td>Vehicle loads; confirm local detail—don’t copy a patio spec blindly</td></tr>
        </tbody>
      </table>
      </div>
      <p>For residential exterior flatwork—patios, sidewalks, many shed pads—4&nbsp;inches is the usual starting point. The Illinois Ready Mixed Concrete Association guide for residential exterior flatwork states a minimum recommended thickness of 4&nbsp;inches. Where traffic includes delivery vehicles or other heavy loads, that same guide moves the minimum to 5&nbsp;inches. QUIKRETE’s Crack Resistant mix instructions say sidewalks and patios should be at least 4&nbsp;inches thick.</p>
      <p>Driveways and garage floors often run thicker or get edge thickening. Some homeowners jump straight to 6&nbsp;inches when they expect a heavy truck or RV. That can be reasonable planning, but it is not a code stamp from this page. Ask the building department before you form anything that carries vehicles or supports a structure.</p>
      <p>Thickness is only one piece. Compacted base, joints, drainage slope, and reinforcement details matter as much as the pour depth. Skip those and a “thick enough” slab still cracks or ponds water.</p>

      <h2>How thick should a patio or sidewalk slab be?</h2>
      <p>Most DIY patio and sidewalk pours I see stick with 4&nbsp;inches over a compacted gravel or crushed-stone base. That matches IRMCA’s 4-inch residential flatwork minimum and QUIKRETE’s patio/sidewalk note. If the pad doubles as a path for delivery trucks, budget 5&nbsp;inches per IRMCA’s heavy-load line instead of guessing.</p>
      <p>Interior garage slabs and commercial work follow different rules. Do not copy a patio thickness onto a public apron or a driveway without checking the local spec. Right-of-way pours often have their own thickness tables.</p>

      <h2>How many yards for 12×12, 20×20, and 30×40 at 4 inches?</h2>
      <p>Volume is length × width × (thickness ÷ 12), then ÷ 27 for cubic yards. YardTally’s slab tool adds a default 10% waste for bags. Before waste, the common sizes look like this:</p>
      <div class="table-scroll">
      <table>
        <caption>Slab volume at 4 inches before waste (YardTally slab math)</caption>
        <thead><tr><th>Size</th><th>Cu ft</th><th>Cu yd</th><th>80 lb bags (+10% waste)</th></tr></thead>
        <tbody>
          <tr><td>12×12</td><td>48.0</td><td>1.78</td><td>89</td></tr>
          <tr><td>20×20</td><td>133.3</td><td>4.94</td><td>245</td></tr>
          <tr><td>30×40</td><td>400.0</td><td>14.82</td><td>734</td></tr>
        </tbody>
      </table>
      </div>
      <p>A 30×40 at 4&nbsp;inches is roughly fifteen yards before waste. That is ready-mix territory for almost every crew. Bag counts that high are a planning check, not a shopping list you want to mix by hand. At 6&nbsp;inches, the same 12×12 jumps to 72&nbsp;cu&nbsp;ft (2.67&nbsp;cu&nbsp;yd) before waste—about 132 of the 80&nbsp;lb bags after 10% waste in the calculator.</p>
      <p>Need a different footprint? Plug it into the <a href="/calculators/concrete-calculator/">concrete calculator</a> rather than scaling these rows by eye. Uneven thickness, thickened edges, and steps all eat extra concrete.</p>

      <h2>Does a 4-inch concrete slab need rebar?</h2>
      <p>People Also Ask this on almost every thickness SERP. Short answer: sometimes mesh or rebar is specified, sometimes fiber mixes are marketed as a mesh alternative for typical slabs, and sometimes the job is light enough that the local inspector focuses on thickness, base, and joints instead. This guide will not invent a “always” or “never” rule.</p>
      <p>QUIKRETE’s Crack Resistant Concrete Mix product literature says that mix is intended to eliminate the need for wire mesh in typical slab-on-grade applications such as driveways, floors, patios, and sidewalks—when you use that product as directed. That is a manufacturer claim for a specific mix, not a blanket pass for every 4-inch pour with plain bags.</p>
      <p>If drawings or the building department call for a rebar mat, estimate bar count with the <a href="/calculators/rebar-calculator/">rebar calculator</a>. Example planning takeoff only: a 20×20 grid at 18&nbsp;in on center is 560 linear feet before waste (about 616&nbsp;ft with 10% waste)—still subject to cover, lap, and size rules on the plans. Volume and steel are separate orders.</p>

      <h2>How do thickness and joints work together?</h2>
      <p>IRMCA’s flatwork guide ties joint spacing to slab thickness. It describes control joints spaced at intervals equal to about 2 to 2.5 times the slab thickness in inches, converted to feet—so a 4-inch slab lands near 8 to 10&nbsp;ft panels—and it wants panels kept fairly square. Joint depth is at least one-quarter of the slab thickness (about 1&nbsp;inch on a 4-inch pour). Those are association recommendations, not a substitute for the detail on your permit set.</p>
      <p>Thicker slabs can take wider joint spacing under that rule of thumb, but only if the layout still keeps panels reasonably square. Long skinny strips crack between joints no matter how deep you poured.</p>

      <h2>Worked example: 20×20 patio at 4 inches</h2>
      <p>Area = 400&nbsp;sq&nbsp;ft. Thickness = 4÷12 ≈ 0.333&nbsp;ft. Volume = 400 × 0.333 = 133.3&nbsp;cu&nbsp;ft ≈ 4.94&nbsp;cu&nbsp;yd before waste. With YardTally’s 10% waste factor → 146.7&nbsp;cu&nbsp;ft ≈ 5.43&nbsp;cu&nbsp;yd, which the calculator rounds to 245 of the 80&nbsp;lb bags or 326 of the 60&nbsp;lb bags at QUIKRETE 1101 planning yields (0.60 / 0.45&nbsp;cu&nbsp;ft). I’d price a short-load truck against that bag wall before I schedule a Saturday of mixing.</p>
      <p>Order gravel base as a second line. A 4-inch compacted base under the same footprint is roughly another 4.9&nbsp;cu&nbsp;yd before compaction allowance—use the <a href="/calculators/gravel-calculator/">gravel calculator</a>, not the concrete thickness input.</p>

      <h2>How to pick thickness and order concrete (step-by-step)</h2>
      <ol>
        <li>Decide what the slab carries (foot traffic, shed, cars, delivery trucks).</li>
        <li>Start from IRMCA/QUIKRETE planning thickness (often 4&nbsp;inches; 5&nbsp;inches for heavier residential traffic per IRMCA) and confirm with local code.</li>
        <li>Measure formed length and width; lock thickness in inches.</li>
        <li>Run length × width × (thickness ÷ 12) ÷ 27 for yards, or use the concrete calculator for bags with waste.</li>
        <li>Plan joints, base, and any rebar/mesh from drawings or product sheets—not from volume alone.</li>
      </ol>

      <h2>Tips</h2>
      <ul>
        <li>I’d rather pour 4&nbsp;inches on a well-compacted base than 6&nbsp;inches on mush. Soft fill shows up as cracks later.</li>
        <li>Slope outdoor slabs so water leaves the surface. IRMCA calls for about 1/4&nbsp;inch per foot of drainage slope on exterior flatwork.</li>
        <li>Match bag product lines on visible slabs so color does not shift mid-pour.</li>
        <li>For bag math detail, lean on the <a href="/guides/how-many-bags-of-concrete/">how many bags of concrete</a> guide instead of reinventing yields here.</li>
      </ul>

      <h2>Common mistakes</h2>
      <ul>
        <li>Treating “4 inches” as a universal driveway and garage rule without checking loads or local specs.</li>
        <li>Entering gravel depth into the concrete calculator thickness field.</li>
        <li>Skipping joints on a big rectangle and hoping thickness alone prevents cracks.</li>
        <li>Assuming every 4-inch slab can skip steel because one fiber mix markets itself that way.</li>
      </ul>

      <h2>Sources</h2>
      <ul class="sources">
        <li><a href="https://irmca.org/file/640/Concrete%20Guide%20for%20Residential%20Exterior%20Flatwork.pdf" rel="noopener noreferrer">Illinois Ready Mixed Concrete Association – Concrete guide for residential exterior flatwork (4&quot; / 5&quot; thickness, joints, slope)</a></li>
        <li><a href="https://www.quikrete.com/pdfs/data_sheet-crackresistantconcretemix.pdf" rel="noopener noreferrer">QUIKRETE Crack Resistant Concrete Mix – patio/sidewalk thickness and mesh note (product literature)</a></li>
        <li><a href="https://www.quikrete.com/pdfs/data_sheet-concrete%20mix%201101.pdf" rel="noopener noreferrer">QUIKRETE Concrete Mix (No. 1101) data sheet – bag yields</a></li>
        <li><a href="https://www.miconcrete.org/hubfs/MCA%20Driveway%20%26%20Sidewalk%202026.pdf" rel="noopener noreferrer">Michigan Concrete Association – Driveway &amp; sidewalk guidelines (4&quot; / 5&quot; thickness)</a></li>
      </ul>
  `,

  'how-much-concrete-do-i-need': `      <div class="takeaway"><strong>Key takeaway:</strong> One cubic yard covers about 81&nbsp;sq&nbsp;ft at 4&nbsp;inches thick, or about 54&nbsp;sq&nbsp;ft at 6&nbsp;inches. Three yards cover about 243&nbsp;sq&nbsp;ft at 4&nbsp;inches. Past roughly one yard, ready-mix usually beats mixing bags all day. Stay on bags? Convert with QUIKRETE 1101 yields and the bags guide.</div>

      <p>Searchers type “how much concrete do I need” when they want coverage and a yards-vs-bags decision, not only a bag chart. This page owns that planning view. For pure bag conversion tables, use <a href="/guides/how-many-bags-of-concrete/">how many bags of concrete</a>. For a live takeoff, open the <a href="/calculators/concrete-calculator/">concrete calculator</a>. Thickness norms: <a href="/guides/concrete-slab-thickness/">concrete slab thickness</a>. Price the pour with your quotes on the <a href="/calculators/concrete-slab-cost-calculator/">concrete slab cost calculator</a>. Continuous strip or pad footings: <a href="/calculators/concrete-footing-calculator/">concrete footing calculator</a>. Fixed <strong>10-yard</strong> coverage by thickness: <a href="/guides/how-many-sq-ft-10-yards-concrete/">how many sq ft does 10 yards of concrete cover</a>.</p>

      <h2>How much will 1 yard of concrete cover?</h2>
      <p>Coverage depends on thickness. One cubic yard is 27 cubic feet. At a uniform 4-inch depth (4÷12 = 1/3&nbsp;ft), area = 27 ÷ (1/3) = 81&nbsp;sq&nbsp;ft. At 6&nbsp;inches, the same yard covers 54&nbsp;sq&nbsp;ft. At 5&nbsp;inches you get about 64.8&nbsp;sq&nbsp;ft. Those are flat, even pours with no thickened edges or steps.</p>
      <p>Real slabs waste a little to form bulge, uneven subgrade, and spillage. YardTally’s slab calculator defaults to about 10% extra when it counts bags. Ready-mix plants often round tickets up to the next quarter yard anyway, so treat 81&nbsp;sq&nbsp;ft as a clean geometric ceiling, not a promise you will finish exactly flush with one ticketed yard.</p>
      <div class="table-scroll">
      <table>
        <caption>Approximate coverage per cubic yard at common thicknesses</caption>
        <thead><tr><th>Thickness</th><th>Sq ft per cu yd</th><th>Notes</th></tr></thead>
        <tbody>
          <tr><td>4"</td><td>~81</td><td>Common patio / sidewalk planning depth</td></tr>
          <tr><td>5"</td><td>~65</td><td>Heavier residential flatwork planning depth in some guides</td></tr>
          <tr><td>6"</td><td>~54</td><td>Thicker pads / some driveway planning</td></tr>
        </tbody>
      </table>
      </div>

      <h2>How much does 3 yards of concrete cover at 4 inches?</h2>
      <p>Three yards × 81&nbsp;sq&nbsp;ft ≈ 243&nbsp;sq&nbsp;ft at 4&nbsp;inches. That is a little larger than a 15×16 rectangle, or roughly a 12×20 pad. Flip the math when you already know area: yards ≈ (sq&nbsp;ft × thickness_inches ÷ 12) ÷ 27. A 243&nbsp;sq&nbsp;ft pad at 4&nbsp;inches is exactly 3.0&nbsp;cu&nbsp;yd before waste.</p>
      <p>Three yards is firmly in truck territory for most homeowners. Bag math at QUIKRETE’s 0.60&nbsp;cu&nbsp;ft per 80&nbsp;lb bag is about 45 bags per yard before waste—so three yards is on the order of 135 bags before you add contingency. I would not schedule that as a hand-mix day unless the site has no truck access at all.</p>

      <h2>Bags vs yards: when do I switch?</h2>
      <p>Bags win on small pads, pier tops, and repairs you can mix in a wheelbarrow. Ready-mix wins when volume climbs toward or past about one cubic yard, when you need a continuous pour, or when labor time costs more than the short-load fee. The plant’s minimum load charge can erase the savings on a 1.5-yard ticket, so call before you assume “truck = cheaper.”</p>
      <p>If you stay on bags, do not reinvent yields here. QUIKRETE Concrete Mix 1101 lists about 0.30 / 0.45 / 0.60&nbsp;cu&nbsp;ft for 40 / 60 / 80&nbsp;lb bags. Sakrete High-Strength publishes the same planning band for those sizes. The <a href="/guides/how-many-bags-of-concrete/">bags of concrete guide</a> walks the divide-and-round-up steps. This page stays focused on how many yards the job wants.</p>

      <h2>How do I calculate concrete for a slab?</h2>
      <p>Measure the formed length and width in feet. Convert thickness to feet (inches ÷ 12). Multiply for cubic feet. Divide by 27 for cubic yards. Add waste. Example: a 12×12 patio at 4&nbsp;inches is 12 × 12 × (4÷12) = 48&nbsp;cu&nbsp;ft ≈ 1.78&nbsp;cu&nbsp;yd before waste. With 10% waste the calculator shows about 1.96&nbsp;cu&nbsp;yd and 89 of the 80&nbsp;lb bags.</p>
      <p>Round holes are different shapes. Fence posts use the <a href="/calculators/concrete-calculator-post-holes/">post hole calculator</a>. Cardboard pier forms use the <a href="/calculators/sonotube-concrete-calculator/">Sonotube calculator</a>. Same bag yields, different volume formulas.</p>
      <ol>
        <li>Sketch the pour and mark thickness.</li>
        <li>Compute cubic feet for each rectangle (or use the matching shape calculator).</li>
        <li>Sum the pieces, convert to yards, then add about 5–10% for waste.</li>
        <li>Decide bags vs ready-mix from total yards, access, and labor.</li>
        <li>Order gravel base separately if the slab sits on stone.</li>
      </ol>

      <h2>Worked example: shed pad that feels like “about a yard”</h2>
      <p>Suppose the pad is 9×9 at 4&nbsp;inches. Volume = 81 × (4÷12) = 27&nbsp;cu&nbsp;ft = 1.00&nbsp;cu&nbsp;yd before waste. That is the geometric twin of “one yard covers 81&nbsp;sq&nbsp;ft at 4&nbsp;inches.” Add 10% and you are closer to 1.1&nbsp;yd—often a short-load conversation, or about fifty 80&nbsp;lb bags after waste using 0.60&nbsp;cu&nbsp;ft yields (27 × 1.10 ÷ 0.60 ≈ 49.5 → 50 bags). I’d rather pay for the extra tenth of a yard than finish a corner with a frantic hardware-store run.</p>

      <h2>What about cost questions on the SERP?</h2>
      <p>People Also Ask often pivots into “how much does a 20×20 slab cost?” YardTally does not invent regional price-per-yard figures. Prices swing with fuel, plant minimums, fiber or air entrainment, and weekend pours. Size the yards first with the calculator, then call two plants with the same ticket description. Thickness and reinforcement choices change the bid more than a generic internet average will admit.</p>

      <h2>Tips</h2>
      <ul>
        <li>Write thickness in inches on the sketch so nobody treats “4” as feet.</li>
        <li>If the chute cannot reach, pump fees can dwarf the concrete line item—ask early.</li>
        <li>Match the tool to the shape: slab, post hole, or Sonotube.</li>
        <li>For a fixed 10×10 chart, jump to the <a href="/guides/concrete-for-10x10-slab/">10×10 slab guide</a>.</li>
      </ul>

      <h2>Common mistakes</h2>
      <ul>
        <li>Using the 81&nbsp;sq&nbsp;ft rule at 6&nbsp;inches (that coverage is ~54&nbsp;sq&nbsp;ft).</li>
        <li>Ordering exactly the geometric yards with zero waste on a rough subgrade.</li>
        <li>Hand-mixing a three-yard pour because bag unit price looked cheaper on the shelf.</li>
        <li>Applying slab coverage rules to fence post holes or Sonotubes.</li>
      </ul>

      <h2>Sources</h2>
      <ul class="sources">
        <li><a href="https://www.quikrete.com/pdfs/data_sheet-concrete%20mix%201101.pdf" rel="noopener noreferrer">QUIKRETE Concrete Mix (No. 1101) data sheet – bag yields</a></li>
        <li><a href="https://www.sakrete.com/wp-content/uploads/2024/01/Sakrete-High-Strength-Concrete-Mix-TDS.pdf" rel="noopener noreferrer">Sakrete High Strength Concrete Mix TDS – bag yields</a></li>
        <li><a href="https://irmca.org/file/640/Concrete%20Guide%20for%20Residential%20Exterior%20Flatwork.pdf" rel="noopener noreferrer">IRMCA – Residential exterior flatwork guide (thickness context for coverage planning)</a></li>
        <li><a href="https://www.quikrete.com/calculator/main.asp" rel="noopener noreferrer">QUIKRETE – Concrete calculator</a></li>
      </ul>
  `,

  'sonotube-footing-and-depth': `      <div class="takeaway"><strong>How deep should a Sonotube be?</strong> Dig to <em>local frost depth</em> (your AHJ’s fill-in on IRC Table R301.2)—not a tube catalog length. Footings typically must extend below frost; many warm sites still keep the IRC-style 12&nbsp;in minimum below undisturbed ground when frost is shallow. A 12-inch tube needs about <strong>two 80&nbsp;lb bags per foot</strong> before waste. Confirm depth with the building department before you cut cardboard.</div>

      <p><strong>This guide vs the calculator:</strong> Use this page for frost-line depth, tube diameter sizing, and whether you need a pad or bell under the form. Use the <a href="/calculators/sonotube-concrete-calculator/">Sonotube concrete calculator</a> when you already know diameter × height × count and need live πr²h yards and bags (including mixed sizes). Quantity “how much concrete in a Sonotube?” resolves on the calculator—the old guide URL 301s there. Still need a pier count from deck size and spacing? Start with the <a href="/calculators/deck-footing-calculator/">deck footing calculator</a>. Continuous strip or pad footings under walls belong on the <a href="/calculators/concrete-footing-calculator/">concrete footing calculator</a>, not this tube page.</p>

      <h2>Quick path: deck size → pier count → tube bags</h2>
      <p><strong>1)</strong> Pick the footprint list that matches your deck (<a href="/guides/deck-material-list-12x16/">12×16 rectangle</a>, <a href="/guides/deck-material-list-16x16/">16×16 square</a>, or <a href="/guides/deck-material-list-16x24/">16×24</a>) for boards and joists. <strong>2)</strong> Run the <a href="/calculators/deck-footing-calculator/">deck footing calculator</a> for pier count and frost-depth hole size. <strong>3)</strong> Enter each tube’s inside diameter and height in the <a href="/calculators/sonotube-concrete-calculator/">Sonotube calculator</a> (or use the bags-per-foot table below). Depth is a code question—the regional frost bands later on this page are planning only.</p>

      <h2>Sonotube diameter → bags of concrete per foot</h2>
      <p>Volume per foot = π × (Ø ÷ 24)² with Ø in inches. Bags = ceil(cu ft per ft ÷ bag yield). Multiply by height and pier count, then add waste. Yields match QUIKRETE Concrete Mix No. 1101: about 0.30 / 0.375 / 0.45 / 0.60 cu ft for 40 / 50 / 60 / 80 lb. Same numbers as the calculator’s bags-per-foot chart.</p>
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
        </tbody>
      </table>
      </div>
      <p>Example: 12″ × 4 ft → 0.785 × 4 ≈ 3.14 cu ft → six 80 lb bags before waste (ceil(3.14 ÷ 0.60)). With the calculator’s default 5% waste, the same pour still rounds to six 80 lb bags. Enter diameter, height, and pier count on the <a href="/calculators/sonotube-concrete-calculator/">Sonotube calculator</a> for live totals.</p>

      <h2>Sonotube size for 4×4 and 6×6 posts</h2>
      <p><strong>Common DIY practice—not a code table and not a structural design.</strong> Local frost depth, soil bearing, tributary load, and the permit control diameter. Many backyard decks use a tube diameter larger than the post so the post base connector sits on the pier with cover around the hardware. When in doubt, follow the plan or ask the building department—don’t upsize from a forum photo.</p>
      <div class="table-scroll">
      <table>
        <caption>Sonotube Size for 4×4 &amp; 6×6 Posts — common planning diameters (practice only; confirm local code)</caption>
        <thead>
          <tr><th>Post (nominal)</th><th>Common planning tube Ø</th><th>Notes</th></tr>
        </thead>
        <tbody>
          <tr><td>4×4</td><td>often 8–12&quot;</td><td>8&quot; shows up on light loads / some handouts; 10–12&quot; is a frequent DIY choice for deck piers—verify permit</td></tr>
          <tr><td>6×6</td><td>often 10–12&quot;+</td><td>Larger tributary areas and 6×6 posts commonly want more bearing; some details go wider with a bell/pad</td></tr>
        </tbody>
      </table>
      </div>
      <p>Bags still come from inside diameter × height. A 12&quot; tube is about two 80&nbsp;lb bags per foot before waste (QUIKRETE 1101). Run live totals on the <a href="/calculators/sonotube-concrete-calculator/">Sonotube calculator</a>. Wider bearing than the tube? See <a href="/guides/sonotube-bell-spread-footing/">Sonotube bell &amp; spread footing volume</a> for frustum planning math only.</p>

      <h2>Do I need a footing under a Sonotube?</h2>
      <p>Often, no separate “footing under the tube” is required because the poured pier itself is the footing. The tube shapes the column; the concrete bears on firm soil at the bottom of the hole. Some jobs still use a wider poured bell, a Bigfoot-style base form, or a pad poured first with the tube set into plastic concrete when soil is weak or the post carries a large tributary area.</p>
      <p>Building departments care about bearing area and frost depth, not the brand printed on the cardboard. Lake County, Indiana’s deck handout (citing IRC-style deck footing language) notes posts can sit on concrete columns such as Sonotube pours, and it points readers to minimum footing sizes and frost depth. Your county’s table may differ. Pull the local deck footing sheet before you dig a grid of holes from a forum sketch.</p>
      <p>If the inspector wants a wider footing than the tube diameter, that is when a bell form or a poured pad under the tube enters the plan. Guessing is how piers heave or punch into soft fill.</p>

      <h2>How deep should a Sonotube be?</h2>
      <p>Depth is a code and frost question, not a tube-size question. QUIKRETE’s deck footing guidance says to check local minimum diameter and depth, and that footings typically must extend below the frost line so freeze–thaw cycles do not shift the support. Dig the hole to the required depth, then cut the tube to fit.</p>
      <p>QUIKRETE’s step list digs about 6&nbsp;inches deeper than the required footing depth, places and compacts about 6&nbsp;inches of gravel, then sets the cut QUIK-Tube (their cardboard form) on that base. That gravel is a leveling and drainage detail in their how-to—not a license to stop the concrete short of frost depth. The bottom of the structural concrete still needs to land where the jurisdiction says frost protection starts.</p>
      <p>The <a href="https://codes.iccsafe.org/s/IRC2024P2/chapter-3-building-planning/IRC2024P2-Pt03-Ch03-SecR301.2" rel="noopener noreferrer">2024 IRC Table R301.2</a> does <strong>not</strong> publish a national frost depth—each jurisdiction fills in the frost-line column. IRC R403.1.4 also sets a 12-inch minimum below undisturbed ground for exterior footings (whichever is deeper wins). Call your building department before you dig.</p>

      <h2>Typical frost-depth ranges by US region (planning only)</h2>
      <p><strong>These are illustrative planning bands</strong> drawn from commonly adopted local figures—not a permit depth and not a substitute for your AHJ’s Table R301.2 entry. Counties next door can differ by a foot. Confirm before you order tubes or bags.</p>
      <div class="table-scroll">
      <table>
        <caption>Frost Depth by US State/Region — illustrative planning bands only (confirm local code / IRC Table R301.2)</caption>
        <thead>
          <tr><th>US region (examples)</th><th>Typical adopted range</th><th>How to use this</th></tr>
        </thead>
        <tbody>
          <tr><td>Gulf Coast, Florida, Hawaii, low desert</td><td>~0–6 in (many warm sites use the 12 in IRC minimum)</td><td>Still verify; some counties list “NA” frost and keep the 12 in floor</td></tr>
          <tr><td>Southeast, Pacific Northwest lowlands, Arizona valleys</td><td>~12 in</td><td>Common local fill-in when frost is shallow</td></tr>
          <tr><td>Upper South, southern Plains, inland Northwest</td><td>~18–24 in</td><td>Plan tube height and gravel detail against the written number</td></tr>
          <tr><td>Mid-Atlantic, lower Midwest, central Plains, Front Range / Utah valleys</td><td>~30–36 in</td><td>Many deck permits land here—don’t stop at a 24 in tube stub</td></tr>
          <tr><td>Upper Midwest, New York, southern New England</td><td>~40–48 in</td><td>Example: several New England / Midwest codes use ~42–48 in</td></tr>
          <tr><td>Northern tier and mountain towns</td><td>~48–72 in</td><td>Example: Minnesota zones run about 42 in south / 60 in north; alpine towns can go deeper</td></tr>
        </tbody>
      </table>
      </div>
      <p>Once you have the <em>required</em> depth, enter diameter × height × pier count in the <a href="/calculators/sonotube-concrete-calculator/">Sonotube concrete calculator</a> (and use the <a href="/calculators/deck-footing-calculator/">deck footing calculator</a> when you still need a pier grid from deck size).</p>

      <h2>Do I need rebar in a Sonotube?</h2>
      <p>Maybe. Plans and local rules decide. QUIKRETE’s deck footing video/article shows consolidating the pour with a piece of rebar or a shovel to knock out air pockets after the form is partly filled—that is placement technique, not a full structural cage design. Many deck piers use vertical bars or a cage when the engineer or manufacturer hardware details call for it. This page will not invent bar counts.</p>
      <p>If the drawings show a mat or dowels into a pad, size the steel from those notes. For slab mats on a separate patio pour, use the <a href="/calculators/rebar-calculator/">rebar calculator</a>. Round pier cages are a different takeoff.</p>

      <h2>How many bags of concrete for a 4-foot Sonotube?</h2>
      <p>Use inside diameter and height. A 12-inch tube 4&nbsp;feet tall holds about 3.14&nbsp;cu&nbsp;ft before waste (π × 0.5² × 4). YardTally’s Sonotube tool adds a default 5% spillage factor → about 3.30&nbsp;cu&nbsp;ft, which lands on six 80&nbsp;lb bags or eight 60&nbsp;lb bags at 0.60 / 0.45&nbsp;cu&nbsp;ft yields. Before waste you still round to six 80&nbsp;lb bags because 3.14 ÷ 0.60 ≈ 5.2.</p>
      <div class="table-scroll">
      <table>
        <caption>Approximate bags for a 4 ft Sonotube with 5% waste (YardTally defaults)</caption>
        <thead><tr><th>Inside diameter</th><th>Cu ft (+5%)</th><th>80 lb bags</th><th>60 lb bags</th></tr></thead>
        <tbody>
          <tr><td>8"</td><td>1.47</td><td>3</td><td>4</td></tr>
          <tr><td>10"</td><td>2.29</td><td>4</td><td>6</td></tr>
          <tr><td>12"</td><td>3.30</td><td>6</td><td>8</td></tr>
        </tbody>
      </table>
      </div>
      <p>Multiply by pier count. Four 12-inch × 4&nbsp;ft piers are about 24 of the 80&nbsp;lb bags after the calculator’s waste factor, before you add any separate bell or pad volume. Full diameter × height bag charts live on the <a href="/calculators/sonotube-concrete-calculator/">Sonotube concrete calculator</a>.</p>

      <h2>Worked example: four deck piers at frost depth</h2>
      <p>Say the county wants 48&nbsp;inches to the bottom of the footing and you choose 12-inch tubes with QUIKRETE’s gravel detail under each. The concrete column height inside the tube is still about 4&nbsp;feet if the tube sits on the compacted gravel at that depth—confirm the section on your sketch so gravel does not steal structural depth. One tube ≈ 3.14&nbsp;cu&nbsp;ft; four tubes ≈ 12.6&nbsp;cu&nbsp;ft before waste (~0.47&nbsp;cu&nbsp;yd). With 5% waste ≈ 13.2&nbsp;cu&nbsp;ft → about twenty-two 80&nbsp;lb bags (ceil(13.2 ÷ 0.60)). Brace tubes plumb, place hardware before the mix sets, and keep wood posts off damp soil with the approved base connector.</p>

      <h2>How to set depth and estimate bags (step-by-step)</h2>
      <ol>
        <li>Read the local frost depth and minimum footing diameter for the deck or structure.</li>
        <li>Decide whether the tube alone provides bearing area or whether a wider bell/pad is required.</li>
        <li>Dig to the required depth; add gravel only as the product or plan details allow without shortening structural depth.</li>
        <li>Cut and brace the tube plumb on firm bearing.</li>
        <li>Run diameter × height × count through the <a href="/calculators/sonotube-concrete-calculator/">Sonotube calculator</a>, then add any separate footing volume.</li>
      </ol>

      <h2>Tips</h2>
      <ul>
        <li>Leave the cardboard in place when the maker allows it; stripping early can scar green concrete.</li>
        <li>Do not vibrate cardboard forms with a mechanical vibrator if the form maker forbids it—hand rod instead.</li>
        <li>Deck lumber lists come after the piers. Pair this page with size lists such as <a href="/guides/deck-material-list-10x10/">10×10</a>, <a href="/guides/deck-material-list-12x16/">12×16</a>, or <a href="/guides/deck-material-list-16x16/">16×16</a> when you move above grade.</li>
        <li>Dug fence holes without a tube belong on the <a href="/guides/how-much-concrete-for-fence-posts/">fence post concrete guide</a>, not here.</li>
      </ul>

      <h2>Common mistakes</h2>
      <ul>
        <li>Stopping the hole above frost because the tube was only sold in a short length.</li>
        <li>Pouring a fancy bell “just because” when the soil and permit already accept the tube diameter.</li>
        <li>Using outside diameter for bag math.</li>
        <li>Treating QUIKRETE’s consolidating-with-rebar tip as a full engineered cage.</li>
      </ul>

      <h2>Sources</h2>
      <ul class="sources">
        <li><a href="https://www.quikrete.com/athome/video-deck-footings.asp" rel="noopener noreferrer">QUIKRETE – Building deck footings (frost depth, gravel, QUIK-Tube steps)</a></li>
        <li><a href="https://codes.iccsafe.org/s/IRC2024P2/chapter-3-building-planning/IRC2024P2-Pt03-Ch03-SecR301.2" rel="noopener noreferrer">ICC – 2024 IRC R301.2 / Table R301.2 (jurisdiction fills frost line depth)</a></li>
        <li><a href="https://lakecountyin.gov/departments/planning-commission/building-department-forms-c/forms/code%20requirements%20for%20design%20and%20construction%20of%20residential%20decks.pdf" rel="noopener noreferrer">Lake County, IN – Code requirements for residential decks (Sonotube columns, frost, footing size pointers)</a></li>
        <li><a href="https://www.quikrete.com/pdfs/data_sheet-concrete%20mix%201101.pdf" rel="noopener noreferrer">QUIKRETE Concrete Mix (No. 1101) data sheet – bag yields</a></li>
        <li><a href="https://www.sonotube.com/sonotube-concrete-forms" rel="noopener noreferrer">Sonotube – Concrete forms product sizing</a></li>
      </ul>
  `,
  'lumber-weight-chart': `
      <div class="takeaway"><strong>Key takeaway:</strong> Softwood weight uses the <em>dressed</em> section, not the nominal stamp. A kiln-dried SPF 2×4 is about <strong>1.05 lb per foot</strong> (~8.4 lb for an 8-footer). Douglas fir runs heavier; wet treated southern pine can nearly double kiln-dried weight. Densities come from USDA Wood Handbook specific gravity—planning estimates, not scale tickets.</div>

      <h2>How do you calculate lumber weight?</h2>
      <p>Skip the board-foot formula when you're asking what a stick weighs. Board feet price softwood with <em>nominal</em> thickness and width. Weight cares about the wood that's actually there.</p>
      <p>Formula:</p>
      <ul>
        <li><strong>Volume (cu ft)</strong> = (actual thickness_in × actual width_in × length_ft × 12) ÷ 1728</li>
        <li><strong>Weight (lb)</strong> = volume × density_lb_per_cu_ft</li>
        <li><strong>Weight per foot</strong> = weight ÷ length_ft</li>
      </ul>
      <p>Kiln-dried planning density ≈ specific gravity × 62.4 × 1.12 (about 12% moisture), using Wood Handbook SG values. Green or freshly treated stock needs a wetter density—southern pine green is published near 53 lb/cu ft for loblolly-class material.</p>
      <p>Live inputs live on the <a href="/calculators/lumber-calculator/">lumber weight calculator</a> (same page as board feet). This guide is the softwood species chart. Pressure-treated wet vs dry stick tables: <a href="/guides/pressure-treated-lumber-weight/">pressure-treated lumber weight</a>.</p>

      <h2>What are the actual sizes for 2×4, 2×6, 2×8, and 4×4?</h2>
      <p>American Softwood Lumber Standard (PS 20) dressed sizes for common framing:</p>
      <div class="table-scroll">
      <table>
        <caption>Nominal vs actual softwood section</caption>
        <thead><tr><th>Nominal</th><th>Actual (in)</th></tr></thead>
        <tbody>
          <tr><td>2×4</td><td>1½ × 3½</td></tr>
          <tr><td>2×6</td><td>1½ × 5½</td></tr>
          <tr><td>2×8</td><td>1½ × 7¼</td></tr>
          <tr><td>2×10</td><td>1½ × 9¼</td></tr>
          <tr><td>2×12</td><td>1½ × 11¼</td></tr>
          <tr><td>4×4</td><td>3½ × 3½</td></tr>
        </tbody>
      </table>
      </div>
      <p>If you plug 2 × 4 into the weight formula, you'll overstate the stick. That's fine for board-foot billing. It's wrong for truck loading.</p>

      <h2>Which density should I use?</h2>
      <p>YardTally's presets (computed from Wood Handbook SG unless noted):</p>
      <div class="table-scroll">
      <table>
        <caption>Planning densities from USDA Wood Handbook SG</caption>
        <thead><tr><th>Preset</th><th>SG (approx.)</th><th>Density (lb/cu ft)</th><th>Notes</th></tr></thead>
        <tbody>
          <tr><td>SPF kiln-dried</td><td>0.41</td><td>28.7</td><td>SG × 62.4 × 1.12; lodgepole / mid-SPF class</td></tr>
          <tr><td>Douglas fir-larch KD</td><td>0.48</td><td>33.5</td><td>Coast DF SG at 12% MC; handbook density ~34</td></tr>
          <tr><td>Southern pine KD</td><td>0.51</td><td>35.6</td><td>Loblolly-class SG at 12% MC</td></tr>
          <tr><td>Southern pine green / wet PT</td><td>0.47 (green basis)</td><td>53</td><td>Handbook green loblolly density; wet treated often similar</td></tr>
        </tbody>
      </table>
      </div>
      <p>Species groups are blunt instruments. A spruce stud and a denser pine in the same SPF bin won't match ounce-for-ounce. Grade stamps and mill tickets beat internet averages when the load is tight.</p>

      <h2>Lumber weight per foot chart</h2>
      <p>Computed with the dressed sections above and the KD / green densities in the table. Round to two decimals for shopping; don't pretend it's a certified scale weight.</p>
      <div class="table-scroll">
      <table>
        <caption>Weight per linear foot (lb/ft), planning estimates</caption>
        <thead>
          <tr><th>Size</th><th>SPF KD</th><th>Doug fir-larch KD</th><th>Southern pine KD</th><th>SP green / wet PT</th></tr>
        </thead>
        <tbody>
          <tr><td>2×4</td><td>1.05</td><td>1.22</td><td>1.30</td><td>1.93</td></tr>
          <tr><td>2×6</td><td>1.64</td><td>1.92</td><td>2.04</td><td>3.04</td></tr>
          <tr><td>2×8</td><td>2.17</td><td>2.53</td><td>2.69</td><td>4.00</td></tr>
          <tr><td>2×10</td><td>2.76</td><td>3.23</td><td>3.43</td><td>5.11</td></tr>
          <tr><td>2×12</td><td>3.36</td><td>3.92</td><td>4.17</td><td>6.21</td></tr>
          <tr><td>4×4</td><td>2.44</td><td>2.85</td><td>3.03</td><td>4.51</td></tr>
        </tbody>
      </table>
      </div>
      <p>2×10 and 2×12 use the same dressed 1½ in thickness with 9¼ and 11¼ in widths. Multiply lb/ft by stick length for a single piece, or use the interactive <a href="/calculators/lumber-calculator/">dimensional lumber weight calculator</a> when you have mixed lengths and piece counts.</p>

      <h2>How much does a 2×4×8 weigh?</h2>

      <h2>Weight of one board (SPF KD vs wet PT)</h2>
      <p>Multiply the lb/ft chart by stick length for a single board. Same USDA Wood Handbook densities as above (SPF KD ~28.7 lb/cu ft; southern pine green / wet PT ~53 lb/cu ft). Planning estimates only—not scale tickets.</p>
      <div class="table-scroll">
      <table>
        <caption>Per-board weight (lb) — SPF kiln-dried</caption>
        <thead><tr><th>Size</th><th>8 ft</th><th>10 ft</th><th>12 ft</th><th>16 ft</th></tr></thead>
        <tbody>
          <tr><td>2×4</td><td>8.4</td><td>10.5</td><td>12.6</td><td>16.8</td></tr>
          <tr><td>2×6</td><td>13.1</td><td>16.4</td><td>19.7</td><td>26.2</td></tr>
          <tr><td>2×8</td><td>17.4</td><td>21.7</td><td>26.0</td><td>34.7</td></tr>
          <tr><td>2×10</td><td>22.1</td><td>27.6</td><td>33.1</td><td>44.2</td></tr>
          <tr><td>4×4</td><td>19.5</td><td>24.4</td><td>29.3</td><td>39.0</td></tr>
        </tbody>
      </table>
      </div>
      <div class="table-scroll">
      <table>
        <caption>Per-board weight (lb) — southern pine green / wet PT</caption>
        <thead><tr><th>Size</th><th>8 ft</th><th>10 ft</th><th>12 ft</th><th>16 ft</th></tr></thead>
        <tbody>
          <tr><td>2×4</td><td>15.4</td><td>19.3</td><td>23.2</td><td>30.9</td></tr>
          <tr><td>2×6</td><td>24.3</td><td>30.4</td><td>36.5</td><td>48.6</td></tr>
          <tr><td>2×8</td><td>32.0</td><td>40.0</td><td>48.0</td><td>64.0</td></tr>
          <tr><td>2×10</td><td>40.9</td><td>51.1</td><td>61.3</td><td>81.8</td></tr>
          <tr><td>4×4</td><td>36.1</td><td>45.1</td><td>54.1</td><td>72.2</td></tr>
        </tbody>
      </table>
      </div>
      <p>Need mixed lengths? Use the <a href="/calculators/lumber-calculator/">board weight calculator</a> (same lumber page) with the species preset that matches the rack.</p>
      <p>Same math, eight-foot length:</p>
      <div class="table-scroll">
      <table>
        <caption>Weight per 8 ft stick (lb), planning estimates</caption>
        <thead>
          <tr><th>Size</th><th>SPF KD</th><th>Doug fir-larch KD</th><th>Southern pine KD</th><th>SP green / wet PT</th></tr>
        </thead>
        <tbody>
          <tr><td>2×4×8</td><td>8.37</td><td>9.77</td><td>10.38</td><td>15.46</td></tr>
          <tr><td>2×6×8</td><td>13.15</td><td>15.35</td><td>16.32</td><td>24.29</td></tr>
          <tr><td>2×8×8</td><td>17.34</td><td>20.24</td><td>21.51</td><td>32.02</td></tr>
          <tr><td>4×4×8</td><td>19.53</td><td>22.80</td><td>24.23</td><td>36.07</td></tr>
        </tbody>
      </table>
      </div>
      <p>Worked SPF example: volume = (1.5 × 3.5 × 8 × 12) ÷ 1728 ≈ 0.292 cu ft. Times 28.7 lb/cu ft ≈ <strong>8.4 lb</strong>. Ten of those studs are about 84 lb before you count straps and scrap.</p>
      <p>Need a mixed list? Enter each size in the <a href="/calculators/lumber-calculator/">lumber calculator</a> with the species preset that matches the rack.</p>

      <h2>Kiln-dried vs green vs pressure-treated</h2>
      <p>Water is heavy. Kiln-dried framing is dried toward a service moisture content; the 12% MC factor in the SG formula is a planning stand-in, not a moisture-meter reading of your particular stick.</p>
      <p>Green lumber hasn't been dried. Pressure-treated southern pine often leaves the plant wet with retention solution. On load-out day it can feel closer to the handbook green density (~53 lb/cu ft) than to KD southern pine (~36). It will dry and lose weight in service. Your pickup truck doesn't care about next summer—it cares about today.</p>
      <p>If you're stacking treated posts for a fence, use the green/wet preset or a custom density, then compare with the <a href="/calculators/fence-calculator/">fence calculator</a> for post and rail counts. Deck framing takeoffs start on the <a href="/calculators/deck-material-calculator/">deck material calculator</a> and size lists such as <a href="/guides/deck-material-list-10x10/">10×10</a>, <a href="/guides/deck-material-list-12x16/">12×16</a>, <a href="/guides/deck-material-list-12x20/">12×20</a>, <a href="/guides/deck-material-list-16x16/">16×16</a>, and <a href="/guides/deck-material-list-16x24/">16×24</a>, then convert odd leftovers here.</p>

      <h2>Worked example: wall stud package</h2>
      <p>Say you need forty kiln-dried SPF 2×4×8s for a partition. Board feet = 40 × 5.33 ≈ 213 bf. Weight ≈ 40 × 8.37 ≈ <strong>335 lb</strong>. That's one careful trip in a half-ton if the bed is otherwise empty—or a good reason to ask the yard about delivery when you also grab plates and headers.</p>
      <p>Swap the same count to wet treated southern pine and you're nearer 40 × 15.5 ≈ <strong>620 lb</strong>. Same board-foot ticket. Completely different lift.</p>

      <h2>Common mistakes</h2>
      <ul>
        <li>Using nominal 2×4 volume for weight.</li>
        <li>Applying SPF KD density to a bunk of wet PT.</li>
        <li>Forgetting that length is in <em>feet</em> in the volume formula (12 converts the inch section to cubic inches before ÷ 1728).</li>
        <li>Expecting the chart to match a moisture-metered stick after rain.</li>
      </ul>

      <h2>Limits</h2>
      <p><strong>Planning estimates only.</strong> Species mix inside a grade stamp, exact moisture, and mill practice all move weight. Structural design uses span tables and grades—not these pound charts. Confirm treated-use categories (ground contact vs above ground) on the tag, not from density alone.</p>

      <h2>Sources</h2>
      <ul>
        <li><a href="https://www.fpl.fs.usda.gov/documnts/fplgtr/fpl_gtr190.pdf" rel="noopener noreferrer">USDA Forest Service – Wood Handbook FPL-GTR-190</a> (specific gravity and density of softwoods; KD ≈ SG × 62.4 × 1.12; green loblolly density ~53 lb/cu ft)</li>
        <li><a href="https://www.fpl.fs.usda.gov/documnts/fplgtr/fpl_gtr282.pdf" rel="noopener noreferrer">USDA Forest Service – Wood Handbook FPL-GTR-282</a> (updated Wood Handbook edition; same SG / density basis)</li>
        <li><a href="https://alsc.org/greenbook%20collection/ps20.pdf" rel="noopener noreferrer">ALSC – PS 20 American Softwood Lumber Standard</a> (dressed sizes; board measure)</li>
        <li><a href="https://www.ecfr.gov/current/title-7/subtitle-B/chapter-XI/part-1217/subpart-A/subject-group-ECFR2f9f8517fff2bc4/section-1217.4" rel="noopener noreferrer">eCFR – 7 CFR 1217.4 Board foot</a></li>
      </ul>
  `,
  'concrete-for-12x12-slab': `      <div class="takeaway"><strong>Key takeaway:</strong> A 12×12&nbsp;ft slab at 4&nbsp;inches is about 1.78&nbsp;cu&nbsp;yd (48&nbsp;cu&nbsp;ft) before waste. With YardTally’s 10% waste factor, plan on roughly 89 bags of 80&nbsp;lb mix or 118 bags of 60&nbsp;lb mix. At 6&nbsp;inches you’re near 2.67&nbsp;cu&nbsp;yd before waste (~132 / 176 bags). Gravel base is a separate order.</div>

      <p>This page owns the 12×12 footprint chart. For live yards and bags on any size, open the <a href="/calculators/concrete-calculator/">concrete calculator</a>. Price the pour with your plant or shelf quotes on the <a href="/calculators/concrete-slab-cost-calculator/">concrete slab cost calculator</a>. Smaller 10×10 pads: <a href="/guides/concrete-for-10x10-slab/">concrete for a 10×10 slab</a>. Related sizes: <a href="/guides/concrete-for-20x20-slab/">20×20</a> and <a href="/guides/concrete-for-10x10-slab/">12×20</a>.</p>
      <figure class="diagram">
        <img src="/diagrams/slab-dimensions.svg" width="960" height="540" alt="Diagram of a rectangular concrete slab showing length, width and thickness" loading="lazy" />
      </figure>

      <h2>How much concrete for a 12×12 slab at 4 inches?</h2>
      <p>You’re looking at 48&nbsp;cu&nbsp;ft—1.78&nbsp;cu&nbsp;yd—before waste. Fold in YardTally’s 10% and you’re at 52.8&nbsp;cu&nbsp;ft. That’s ceil(52.8 ÷ 0.60) = 89 bags of 80&nbsp;lb mix or ceil(52.8 ÷ 0.45) = 118 bags of 60&nbsp;lb. Those yields track QUIKRETE Concrete Mix No. 1101 and Sakrete High Strength planning numbers. Still: check the label on the bags in the cart.</p>
      <p><strong>Volume (cu&nbsp;ft) = 12 × 12 × (thickness_inches ÷ 12).</strong> Yards = cu&nbsp;ft ÷ 27. With waste: bags = ceil(cu&nbsp;ft × 1.10 ÷ yield). At 4&nbsp;inches, thickness in feet is 4÷12 ≈ 0.333&nbsp;ft, so volume = 144 × 0.333 = 48&nbsp;cu&nbsp;ft.</p>

      <h2>How much concrete for a 12×12 slab at 6 inches?</h2>
      <p>About 72&nbsp;cu&nbsp;ft or 2.67&nbsp;cu&nbsp;yd before waste. With 10% waste (79.2&nbsp;cu&nbsp;ft), expect roughly 132 bags of 80&nbsp;lb mix or 176 bags of 60&nbsp;lb mix. At that bag count, price a short-load ready-mix truck against all-day mixing if a chute can reach the pad. Most crews stop bagging somewhere past one cubic yard when access is decent.</p>

      <h2>12×12 slab chart (with 10% waste)</h2>
      <div class="table-scroll">
      <table>
        <caption>12×12 ft slab volume and approximate bags with 10% waste</caption>
        <thead><tr><th>Thickness</th><th>Cu ft</th><th>Cu yd</th><th>80 lb bags (+10%)</th><th>60 lb bags (+10%)</th></tr></thead>
        <tbody>
          <tr><td>4&quot;</td><td>48.0</td><td>1.78</td><td>~89</td><td>~118</td></tr>
          <tr><td>5&quot;</td><td>60.0</td><td>2.22</td><td>~110</td><td>~147</td></tr>
          <tr><td>6&quot;</td><td>72.0</td><td>2.67</td><td>~132</td><td>~176</td></tr>
        </tbody>
      </table>
      </div>
      <p>5&quot; row: 12 × 12 × (5÷12) = 60&nbsp;cu&nbsp;ft before waste → 66&nbsp;cu&nbsp;ft with 10% → ceil(66÷0.60)=110 of the 80&nbsp;lb bags. Same math as the calculator.</p>

      <h2>Materials vs installed cost for a 12×12 slab (planning bands only)</h2>
      <p>A 12×12 pad is 144&nbsp;sq&nbsp;ft. <strong>These dollar bands are labeled planning ranges—not local bids and not YardTally market research.</strong> Paste your plant ticket and contractor quote into the <a href="/calculators/concrete-slab-cost-calculator/">slab cost calculator</a>; that tool uses the prices you enter.</p>
      <div class="table-scroll">
      <table>
        <caption>12×12 (144 sq ft) — labeled planning cost bands (not bids)</caption>
        <thead><tr><th>Scope</th><th>Planning $/sq ft</th><th>Rough total band</th><th>What it usually covers</th></tr></thead>
        <tbody>
          <tr><td>Materials-only</td><td>~$2.50–$4.50</td><td>~$360–$650</td><td>Concrete (and sometimes base/steel if you fold those quotes in)</td></tr>
          <tr><td>Installed (contractor)</td><td>~$7–$13</td><td>~$1,000–$1,870</td><td>Labor + finish + typical job overhead; site and market move this hard</td></tr>
        </tbody>
      </table>
      </div>
      <p>Short-load fees, pumping, excavation, and thickened edges can push a “small” patio ticket past the materials band fast. I’d call two plants for today’s $/yd and minimum load before deciding bags vs truck.</p>

      <h2>How do I order concrete for a 12×12 pad?</h2>
      <p>Measure the formed length and width, lock the slab thickness, convert to cubic feet, add about 10% waste, then divide by bag yield or call for ready-mix yards. Order gravel as a second line item. Forms, joints, and any thickened edges aren’t free volume.</p>
      <ol>
        <li>Confirm finished slab size and thickness (many patios and shed pads use about 4&nbsp;inches over compacted base; heavier loads may call for thicker—confirm locally).</li>
        <li>Build and brace forms so they don’t belly out when you place concrete.</li>
        <li>Compute volume: length × width × (thickness ÷ 12). For 12×12×4&quot;, that is 48&nbsp;cu&nbsp;ft.</li>
        <li>Multiply by 1.10 for waste, then divide by 0.60 (80&nbsp;lb) or 0.45 (60&nbsp;lb) and round up, or quote ready-mix in yards (~1.96&nbsp;cu&nbsp;yd after 10% at 4&quot;).</li>
        <li>Order gravel base separately. Keep water, tools, and helpers staged before the first bag opens.</li>
      </ol>

      <h2>Worked example: 12×12×4&quot; with base</h2>
      <p>Concrete: 48&nbsp;cu&nbsp;ft (1.78&nbsp;cu&nbsp;yd) before waste → 52.8&nbsp;cu&nbsp;ft with 10% → eighty-nine 80&nbsp;lb bags. If you also place 4&nbsp;inches of compacted gravel under the slab, gravel volume before waste is also 48&nbsp;cu&nbsp;ft (1.78&nbsp;cu&nbsp;yd). With a 10% compaction allowance ≈ 1.96&nbsp;cu&nbsp;yd. Confirm density with your yard when converting to tons—use the <a href="/calculators/gravel-calculator/">gravel calculator</a>.</p>

      <h2>Bags or a short-load truck?</h2>
      <p>A 12×12 at 4&nbsp;inches with waste is already past one and a half cubic yards. That’s a long day with a wheelbarrow and bags if you’re working alone. Call the plant about short-load fees before you assume a truck is automatically more expensive. Access matters: if the chute can’t reach, bags or a trailer mixer may still win.</p>
      <p>Either way, gravel base is a separate order. Don’t fold base depth into the concrete thickness field on the calculator or you’ll buy the wrong thing twice.</p>

      <h2>Should I thicken the edges?</h2>
      <p>Many patio and shed pads keep a 4-inch field and thicken the perimeter a few inches where the load sits on frost-prone ground. That edge detail adds volume the flat L×W×D math misses. Measure the thickened strip separately (or treat the whole pad as the thicker depth if you want a simple overbuy), then convert with the <a href="/calculators/concrete-calculator/">concrete calculator</a>. Local frost depth and soil still set the real detail—this is planning math, not a footing design.</p>

      <h2>Field notes</h2>
      <ul>
        <li>Form carefully. Bowed forms steal concrete and ruin edges.</li>
        <li>Plan control joints. Local practice varies; don’t invent a spacing rule from this volume chart.</li>
        <li>Dampening the subgrade helps in hot weather. Avoid standing puddles.</li>
        <li>Order extra bags for steps or thickened edges. They aren’t in the flat 12×12 chart.</li>
      </ul>

      <h2>Skip these</h2>
      <ul>
        <li>Forgetting waste and finishing one corner short.</li>
        <li>Including gravel depth inside the concrete thickness input.</li>
        <li>Using post-hole bag charts for a rectangular patio.</li>
        <li>Pouring on uncompacted fill that later settles and cracks the slab.</li>
        <li>Treating the $2.50–$4.50 / $7–$13 bands as a contractor bid for your address.</li>
      </ul>

      <p>Round up a little. Running short on a patio corner costs more than the spare bag. Thickness norms: <a href="/guides/concrete-slab-thickness/">concrete slab thickness</a>. Coverage planning (“how far does a yard go?”): <a href="/guides/how-much-concrete-do-i-need/">how much concrete do I need</a>.</p>

      <h2>Sources</h2>
      <ul class="sources">
        <li><a href="https://www.quikrete.com/pdfs/data_sheet-concrete%20mix%201101.pdf" rel="noopener noreferrer">QUIKRETE Concrete Mix (No. 1101) data sheet – bag yields</a></li>
        <li><a href="https://www.sakrete.com/wp-content/uploads/2024/01/Sakrete-High-Strength-Concrete-Mix-TDS.pdf" rel="noopener noreferrer">Sakrete High Strength Concrete Mix TDS – bag yields</a></li>
      </ul>
  `,
  'concrete-for-20x20-slab': `      <div class="takeaway"><strong>Key takeaway:</strong> A flat 20×20 at 4&nbsp;inches is about 4.94&nbsp;cu&nbsp;yd before waste (~245 × 80&nbsp;lb bags after 10%). A <strong>two-car garage</strong> pour usually adds a thickened perimeter and steel—plan ready-mix. Smaller patio charts (10×10 / 12×12 / 12×20) live on the <a href="/guides/concrete-for-10x10-slab/">multi-size slab guide</a>.</div>

      <p>This page is the garage-scale 20×20 takeoff: yards, thickened-edge allowance, rebar stick estimate, and labeled cost bands. Live any-size math: <a href="/calculators/concrete-calculator/">concrete calculator</a>. Paste your plant ticket into the <a href="/calculators/concrete-slab-cost-calculator/">slab cost calculator</a>.</p>
      <figure class="diagram">
        <img src="/diagrams/slab-dimensions.svg" width="960" height="540" alt="Diagram of a rectangular concrete slab showing length, width and thickness" loading="lazy" />
      </figure>

      <h2>Worked example: two-car garage slab (20×20)</h2>
      <p>Assume a 20×20 ft garage floor at 4&nbsp;inches over compacted gravel, with a <strong>12 in wide × 12 in deep thickened edge</strong> around the perimeter (common DIY garage detail—confirm with local code / drawings; this is planning math only).</p>
      <ul>
        <li><strong>Flat field:</strong> 20 × 20 × (4÷12) = 133.33 cu ft ≈ 4.94 cu yd.</li>
        <li><strong>Thickened edge extra:</strong> perimeter ≈ 80 ft; cross-section beyond the 4&nbsp;in field ≈ 12 in × 8 in = 0.667 sq ft → 80 × 0.667 ≈ 53.3 cu ft ≈ 1.98 cu yd.</li>
        <li><strong>Combined before waste:</strong> ≈ 6.92 cu yd. With 10% waste ≈ <strong>7.61 cu yd</strong> ready-mix.</li>
        <li><strong>Rebar (planning):</strong> at 18 in O.C. both ways on a 20×20 mat, the <a href="/calculators/rebar-calculator/">rebar calculator</a> shows about 31 × 20 ft sticks after 10% waste for #4—replace spacing with your engineer’s note.</li>
      </ul>
      <p>Cost sketch with <em>your</em> quotes only: if ready-mix is $180/yd and you order 7.75 cu yd (rounded), concrete ≈ $1,395 before short-load, pump, base stone, steel, forms, or labor. Replace every dollar figure with your tickets in the slab cost calculator.</p>

      <h2>How much concrete for a 20×20 slab at 4 inches?</h2>
      <p>Volume = 20 × 20 × (4÷12) = 133.33&nbsp;cu&nbsp;ft ≈ 4.94&nbsp;cu&nbsp;yd before waste. With 10% waste you’re at 146.67&nbsp;cu&nbsp;ft. That’s ceil(146.67 ÷ 0.60) = 245 bags of 80&nbsp;lb mix or ceil(146.67 ÷ 0.45) = 326 bags of 60&nbsp;lb. QUIKRETE 1101 / Sakrete standard-mix yields of about 0.60 and 0.45&nbsp;cu&nbsp;ft per bag drive those counts—confirm the bag you buy.</p>
      <p>Bagging a 20×20 at 4&nbsp;inches is a multi-day ordeal and a cold-joint risk if you can’t place continuous concrete. Call the plant about short-load vs full-load fees and whether a pump or wheelbarrow run fits the site.</p>

      <h2>How much concrete for a 20×20 slab at 6 inches?</h2>
      <p>About 200&nbsp;cu&nbsp;ft or 7.41&nbsp;cu&nbsp;yd before waste. With 10% waste (220&nbsp;cu&nbsp;ft), expect roughly 367 bags of 80&nbsp;lb mix or 489 bags of 60&nbsp;lb mix. That’s a truck (or two) conversation, not a weekend bag marathon. Round the ready-mix order up to the next quarter yard when the plant bills that way—shorting a garage or large patio corner is expensive.</p>

      <h2>20×20 slab chart (with 10% waste)</h2>
      <div class="table-scroll">
      <table>
        <caption>20×20 ft slab volume and approximate bags with 10% waste</caption>
        <thead><tr><th>Thickness</th><th>Cu ft</th><th>Cu yd</th><th>80 lb bags (+10%)</th><th>60 lb bags (+10%)</th></tr></thead>
        <tbody>
          <tr><td>4&quot;</td><td>133.3</td><td>4.94</td><td>~245</td><td>~326</td></tr>
          <tr><td>5&quot;</td><td>166.7</td><td>6.17</td><td>~306</td><td>~408</td></tr>
          <tr><td>6&quot;</td><td>200.0</td><td>7.41</td><td>~367</td><td>~489</td></tr>
        </tbody>
      </table>
      </div>

      <h2>Materials vs installed cost for a 20×20 slab (planning bands only)</h2>
      <p>A 20×20 pad is 400&nbsp;sq&nbsp;ft. <strong>Dollar figures below are labeled planning ranges—not bids.</strong> The <a href="/calculators/concrete-slab-cost-calculator/">slab cost calculator</a> multiplies volume by the $/yd or $/bag <em>you</em> type in.</p>
      <div class="table-scroll">
      <table>
        <caption>20×20 (400 sq ft) — labeled planning cost bands (not bids)</caption>
        <thead><tr><th>Scope</th><th>Planning $/sq ft</th><th>Rough total band</th><th>Notes</th></tr></thead>
        <tbody>
          <tr><td>Materials-only</td><td>~$2.50–$4.50</td><td>~$1,000–$1,800</td><td>Concrete-heavy; base/steel/forms are extra unless you paste those quotes in</td></tr>
          <tr><td>Installed (contractor)</td><td>~$7–$13</td><td>~$2,800–$5,200</td><td>Access, finish, and reinforcement move this hard—get written quotes</td></tr>
        </tbody>
      </table>
      </div>
      <p>Pumping around a fence, poor truck access, or a stamped finish can sit above the installed band. Site prep (excavation, haul-off, gravel) often rivals the concrete line on a large pad—don’t bury those costs inside “$/sq ft folklore.”</p>

      <h2>How do I order concrete for a 20×20 pad?</h2>
      <ol>
        <li>Lock length, width, and thickness on the formed pad—not the rough excavation.</li>
        <li>Compute cu&nbsp;ft = L × W × (thickness_in ÷ 12); yards = cu&nbsp;ft ÷ 27.</li>
        <li>Add ~10% waste (YardTally default) for spillage and uneven subgrade.</li>
        <li>Call two batch plants for today’s $/yd, minimum load, and short-load/pump fees; paste the better ticket into the slab cost calculator.</li>
        <li>Order gravel base as a separate takeoff with the <a href="/calculators/gravel-calculator/">gravel calculator</a>.</li>
      </ol>
      <p>At 4&nbsp;inches with 10% waste you’re ordering about 5.43&nbsp;cu&nbsp;yd of concrete (146.67÷27). At 6&nbsp;inches with 10% waste you’re near 8.15&nbsp;cu&nbsp;yd. Tell the dispatcher the pour is continuous so they don’t split loads without a plan for cold joints.</p>

      <h2>Worked example: 20×20×4&quot;</h2>
      <p>Raw volume 133.33&nbsp;cu&nbsp;ft (4.94&nbsp;cu&nbsp;yd). ×1.10 → 146.67&nbsp;cu&nbsp;ft → 245 × 80&nbsp;lb bags if you stayed on bags (you won’t). Ready-mix path: ~5.43&nbsp;cu&nbsp;yd after waste. If your plant quote is $180/yd materials-only with $0 add-ons in the calculator, materials ≈ $977 before you add base, steel, forms, or labor—replace $180 with your real ticket.</p>

      <h2>Control joints and pour logistics</h2>
      <p>Large pads need a joint plan before the truck shows up. Local practice and slab use drive spacing—this volume page won’t invent a spacing rule. Stage screeds, bull floats, and finishers so you’re not chasing a truck with two people on a 400&nbsp;sq&nbsp;ft field. Hot weather shortens working time; cold weather slows set—plan accordingly.</p>

      <h2>Field notes</h2>
      <ul>
        <li>Compact the base in lifts. Soft spots telegraph through a big slab.</li>
        <li>Brace forms harder than you think. A belly on a 20&nbsp;ft run shows forever.</li>
        <li>Thickened edges and steps are extra volume—sketch them before you order.</li>
        <li>Rebar or mesh takeoffs belong on the <a href="/calculators/rebar-calculator/">rebar calculator</a> when the detail calls for steel.</li>
      </ul>

      <h2>Skip these</h2>
      <ul>
        <li>Assuming bags are “cheaper” without pricing labor and cold-joint risk.</li>
        <li>Ordering exact yards with 0% waste on an uneven grade.</li>
        <li>Mixing gravel depth into the concrete thickness field.</li>
        <li>Treating $7–$13/sq ft as a guaranteed installed price for your city.</li>
      </ul>

      <p>Thickness guide: <a href="/guides/concrete-slab-thickness/">concrete slab thickness</a>. Yard coverage tables: <a href="/guides/how-much-concrete-do-i-need/">how much concrete do I need</a> and <a href="/guides/how-many-sq-ft-10-yards-concrete/">how many sq ft 10 yards covers</a>.</p>

      
      <h2>How does a 20×20 garage compare to patio pads?</h2>
      <p>A flat 20×20 at 4&nbsp;inches (~4.94&nbsp;cu&nbsp;yd) is roughly four times a 10×10 (~1.23&nbsp;cu&nbsp;yd) and about 2.8× a 12×12 (~1.78&nbsp;cu&nbsp;yd). Patio/shed multi-size charts: <a href="/guides/concrete-for-10x10-slab/">10×10, 12×12 &amp; 12×20</a>. Garage pours usually add edge thickening and steel the smaller patio charts skip—price the full ticket with the <a href="/calculators/concrete-slab-cost-calculator/">slab cost calculator</a>.</p>
      <p>At this footprint I would not plan an all-bag pour unless access blocks a truck. Call two plants for short-load fees, then compare bag mode vs ready-mix mode with your real shelf prices. Rebar or mesh, if required, still comes from the drawings—estimate sticks with the <a href="/calculators/rebar-calculator/">rebar calculator</a> after spacing is known.</p>

      <h2>Sources</h2>
      <ul class="sources">
        <li><a href="https://www.quikrete.com/pdfs/data_sheet-concrete%20mix%201101.pdf" rel="noopener noreferrer">QUIKRETE Concrete Mix (No. 1101) data sheet – bag yields</a></li>
        <li><a href="https://www.sakrete.com/wp-content/uploads/2024/01/Sakrete-High-Strength-Concrete-Mix-TDS.pdf" rel="noopener noreferrer">Sakrete High Strength Concrete Mix TDS – bag yields</a></li>
      </ul>
  `,
  'concrete-for-12x20-slab': `      <div class="takeaway"><strong>Key takeaway:</strong> A 12×20&nbsp;ft slab at 4&nbsp;inches is about 2.96&nbsp;cu&nbsp;yd (80&nbsp;cu&nbsp;ft) before waste. With YardTally’s 10% waste factor, plan on roughly 147 bags of 80&nbsp;lb mix or 196 bags of 60&nbsp;lb mix. At 6&nbsp;inches you’re near 4.44&nbsp;cu&nbsp;yd before waste (~220 / 294 bags). That’s usually a short-load truck conversation.</div>

      <p>This page owns the 12×20 rectangle (240&nbsp;sq&nbsp;ft). Live calculator: <a href="/calculators/concrete-calculator/">concrete calculator</a>. Cost with your quotes: <a href="/calculators/concrete-slab-cost-calculator/">concrete slab cost calculator</a>. Nearby size charts: <a href="/guides/concrete-for-10x10-slab/">10×10</a>, <a href="/guides/concrete-for-10x10-slab/">12×12</a>, <a href="/guides/concrete-for-20x20-slab/">20×20</a>.</p>
      <figure class="diagram">
        <img src="/diagrams/slab-dimensions.svg" width="960" height="540" alt="Diagram of a rectangular concrete slab showing length, width and thickness" loading="lazy" />
      </figure>

      <h2>How much concrete for a 12×20 slab at 4 inches?</h2>
      <p>Volume = 12 × 20 × (4÷12) = 80&nbsp;cu&nbsp;ft ≈ 2.96&nbsp;cu&nbsp;yd before waste. With 10% waste you’re at 88&nbsp;cu&nbsp;ft. That’s ceil(88 ÷ 0.60) = 147 bags of 80&nbsp;lb mix or ceil(88 ÷ 0.45) = 196 bags of 60&nbsp;lb. Yields follow QUIKRETE 1101 / Sakrete planning numbers of about 0.60 and 0.45&nbsp;cu&nbsp;ft—read the bag you actually buy.</p>
      <p>A 12×20 is a common patio and small garage-bay size. You’re past two cubic yards with waste, so ready-mix usually wins on labor if the truck can reach. Bags still work when access is terrible—just price the labor honestly.</p>

      <h2>How much concrete for a 12×20 slab at 6 inches?</h2>
      <p>About 120&nbsp;cu&nbsp;ft or 4.44&nbsp;cu&nbsp;yd before waste. With 10% waste (132&nbsp;cu&nbsp;ft), expect roughly 220 bags of 80&nbsp;lb mix or 294 bags of 60&nbsp;lb mix. After waste you’re near 4.89&nbsp;cu&nbsp;yd of ready-mix. Ask about short-load fees before you assume bags are cheaper.</p>

      <h2>12×20 slab chart (with 10% waste)</h2>
      <div class="table-scroll">
      <table>
        <caption>12×20 ft slab volume and approximate bags with 10% waste</caption>
        <thead><tr><th>Thickness</th><th>Cu ft</th><th>Cu yd</th><th>80 lb bags (+10%)</th><th>60 lb bags (+10%)</th></tr></thead>
        <tbody>
          <tr><td>4&quot;</td><td>80.0</td><td>2.96</td><td>~147</td><td>~196</td></tr>
          <tr><td>5&quot;</td><td>100.0</td><td>3.70</td><td>~184</td><td>~245</td></tr>
          <tr><td>6&quot;</td><td>120.0</td><td>4.44</td><td>~220</td><td>~294</td></tr>
        </tbody>
      </table>
      </div>

      <h2>Materials vs installed cost for a 12×20 slab (planning bands only)</h2>
      <p>A 12×20 pad is 240&nbsp;sq&nbsp;ft. <strong>These are labeled planning ranges—not bids.</strong> Run your numbers on the <a href="/calculators/concrete-slab-cost-calculator/">slab cost calculator</a>.</p>
      <div class="table-scroll">
      <table>
        <caption>12×20 (240 sq ft) — labeled planning cost bands (not bids)</caption>
        <thead><tr><th>Scope</th><th>Planning $/sq ft</th><th>Rough total band</th><th>Notes</th></tr></thead>
        <tbody>
          <tr><td>Materials-only</td><td>~$2.50–$4.50</td><td>~$600–$1,080</td><td>Concrete line; add base/steel/forms from real quotes</td></tr>
          <tr><td>Installed (contractor)</td><td>~$7–$13</td><td>~$1,680–$3,120</td><td>Finish, access, and site prep move this—get written numbers</td></tr>
        </tbody>
      </table>
      </div>
      <p>Short-load premiums hit this size hard because you’re often above a minimum yardage but still “small” to the plant. Pumping around a house can cost more than the extra concrete on the ticket. Paste those fees into the calculator’s delivery/add-on fields.</p>

      <h2>How do I order concrete for a 12×20 pad?</h2>
      <ol>
        <li>Confirm formed 12×20 (or measure the actual form—don’t trust the sketch if forms moved).</li>
        <li>Pick thickness; many patios use ~4&nbsp;inches over compacted base—local use and code still win.</li>
        <li>Compute 12 × 20 × (thickness_in ÷ 12), add 10% waste, convert to yards or bags.</li>
        <li>Order gravel separately; estimate with the <a href="/calculators/gravel-calculator/">gravel calculator</a>.</li>
        <li>Stage tools and helpers before the truck or first bag arrives.</li>
      </ol>

      <h2>Worked example: 12×20×4&quot;</h2>
      <p>Raw volume 80&nbsp;cu&nbsp;ft (2.96&nbsp;cu&nbsp;yd). ×1.10 → 88&nbsp;cu&nbsp;ft → 147 × 80&nbsp;lb bags. Ready-mix after waste ≈ 3.26&nbsp;cu&nbsp;yd. If your plant quotes $170/yd materials-only with $75 short-load fee and $0 other add-ons, paste those into the cost calculator rather than multiplying folklore $/sq ft by 240.</p>
      <p>Same footprint at 6&nbsp;inches: 120&nbsp;cu&nbsp;ft → 132&nbsp;cu&nbsp;ft with waste → 220 × 80&nbsp;lb bags or ~4.89&nbsp;cu&nbsp;yd ready-mix. The thickness jump costs real yards—compare both on the volume tool before you lock a quote.</p>

      <h2>Orientation and access tips</h2>
      <p>A 12×20 can sit as a patio off a door, a shed pad, or a single-car bay stub. The long dimension decides chute reach. Walk the path the truck or wheelbarrows will take before you order. Soft lawn + loaded barrows = ruts and angry neighbors; plywood paths help.</p>
      <p>If you’re comparing this rectangle to a square 12×12 or a big 20×20, the formula doesn’t change—only L×W. Keep sibling charts bookmarked so you don’t re-derive bag counts from scratch every weekend.</p>

      <h2>Field notes</h2>
      <ul>
        <li>Form the long sides straight. A 20&nbsp;ft bow shows in the finished edge.</li>
        <li>Plan control joints on a large patio before the pour—local practice, not a forum default.</li>
        <li>Thickened edges add volume the flat chart misses.</li>
        <li>Damp subgrade in heat; no puddles.</li>
      </ul>

      <h2>Skip these</h2>
      <ul>
        <li>Ordering 3.00&nbsp;cu&nbsp;yd exact with zero waste on an uneven dig.</li>
        <li>Using the 12×12 bag chart for a 12×20 pad.</li>
        <li>Folding gravel depth into concrete thickness.</li>
        <li>Calling the $2.50–$4.50 / $7–$13 bands a contractor price.</li>
      </ul>

      <p>More thickness context: <a href="/guides/concrete-slab-thickness/">concrete slab thickness</a>. Coverage: <a href="/guides/how-much-concrete-do-i-need/">how much concrete do I need</a>.</p>

      
      <h2>Orientation and thickened edges on a 12×20</h2>
      <p>Length and width only matter for volume when thickness is uniform—12×20 and 20×12 are the same 240&nbsp;sq&nbsp;ft pad. Orientation still matters for forms, joints, and chute reach. If one long edge sits against a house, plan how the truck or pump will place without walking through the pour.</p>
      <p>Compare sister size pages for <a href="/guides/concrete-for-10x10-slab/">10×10</a>, <a href="/guides/concrete-for-10x10-slab/">12×12</a>, and <a href="/guides/concrete-for-20x20-slab/">20×20</a>. Live any-size math: <a href="/calculators/concrete-calculator/">concrete calculator</a>. Dollars from your quotes: <a href="/calculators/concrete-slab-cost-calculator/">slab cost calculator</a>. Thickness norms: <a href="/guides/concrete-slab-thickness/">concrete slab thickness</a>.</p>

      <h2>Sources</h2>
      <ul class="sources">
        <li><a href="https://www.quikrete.com/pdfs/data_sheet-concrete%20mix%201101.pdf" rel="noopener noreferrer">QUIKRETE Concrete Mix (No. 1101) data sheet – bag yields</a></li>
        <li><a href="https://www.sakrete.com/wp-content/uploads/2024/01/Sakrete-High-Strength-Concrete-Mix-TDS.pdf" rel="noopener noreferrer">Sakrete High Strength Concrete Mix TDS – bag yields</a></li>
      </ul>
  `,
  'paint-for-12x12-room': `      <div class="takeaway"><strong>Key takeaway:</strong> A 12×12×8&nbsp;ft room needs about <strong>334&nbsp;sq&nbsp;ft</strong> of wall paint after one door and two windows—roughly <strong>0.95&nbsp;gal for one coat</strong> or <strong>1.91&nbsp;gal for two coats</strong> at 350&nbsp;sq&nbsp;ft/gal. Ceiling is a separate 144&nbsp;sq&nbsp;ft line (~0.41 / 0.82&nbsp;gal). Behr’s published interior band is about 250–400&nbsp;sq&nbsp;ft/gal; YardTally defaults to 350.</div>

      <p>This page owns the 12×12 bedroom / office takeoff. General coverage math and more room sizes live in <a href="/guides/how-much-paint-for-a-room/">how much paint for a room</a>. Live inputs: <a href="/calculators/paint-calculator/">paint calculator</a>. Sibling size: <a href="/guides/paint-for-12x14-room/">paint for a 12×14 room</a>.</p>

      <h2>How much wall paint for a 12×12 room?</h2>
      <p>Wall area = 2 × (length + width) × height = 2 × (12 + 12) × 8 = <strong>384&nbsp;sq&nbsp;ft</strong> before openings. YardTally’s planning deductions are about 20&nbsp;sq&nbsp;ft per door and 15&nbsp;sq&nbsp;ft per window. One door + two windows ≈ 50&nbsp;sq&nbsp;ft → <strong>334&nbsp;sq&nbsp;ft paintable</strong>.</p>
      <p>Gallons = paintable × coats ÷ coverage. At 350&nbsp;sq&nbsp;ft/gal: one coat ≈ 334÷350 ≈ <strong>0.95&nbsp;gal</strong>; two coats ≈ <strong>1.91&nbsp;gal</strong>. Buy <strong>two gallons</strong> of the same tint batch for walls so touch-ups match. If your can sits near 300&nbsp;sq&nbsp;ft/gal (texture or big color change), two coats need (334×2)÷300 ≈ 2.23&nbsp;gal—round up to three.</p>

      <h2>Do I include the ceiling?</h2>
      <p>Not in the wall total. Ceiling area = 12 × 12 = <strong>144&nbsp;sq&nbsp;ft</strong>. At 350&nbsp;sq&nbsp;ft/gal that’s about <strong>0.41&nbsp;gal for one coat</strong> or <strong>0.82&nbsp;gal for two</strong>. Ceiling paint is usually a different product and sheen—order it as its own line so wall gallons stay honest.</p>

      <h2>12×12 paint chart @ 350 sq ft/gal</h2>
      <div class="table-scroll">
      <table>
        <caption>12×12×8 room — gallons at 350 sq ft/gal (1 door + 2 windows on walls)</caption>
        <thead><tr><th>Surface</th><th>Sq ft</th><th>1 coat</th><th>2 coats</th><th>Buy (same tint)</th></tr></thead>
        <tbody>
          <tr><td>Walls (paintable)</td><td>334</td><td>~0.95</td><td>~1.91</td><td>2 gal</td></tr>
          <tr><td>Ceiling</td><td>144</td><td>~0.41</td><td>~0.82</td><td>1 gal</td></tr>
          <tr><td>Walls + ceiling (same paint)</td><td>478</td><td>~1.37</td><td>~2.73</td><td>3 gal</td></tr>
        </tbody>
      </table>
      </div>
      <p>Most people don’t use the same can on walls and ceiling. Keep the rows separate unless you truly bought one product for both.</p>

      <h2>What if coverage isn’t 350?</h2>
      <div class="table-scroll">
      <table>
        <caption>334 sq ft paintable walls — gallons by label coverage and coats</caption>
        <thead><tr><th>Coverage (sq ft/gal)</th><th>1 coat</th><th>2 coats</th></tr></thead>
        <tbody>
          <tr><td>250 (Behr low end / rough)</td><td>1.34</td><td>2.67</td></tr>
          <tr><td>300</td><td>1.11</td><td>2.23</td></tr>
          <tr><td>350 (YardTally default)</td><td>0.95</td><td>1.91</td></tr>
          <tr><td>400 (smooth, primed)</td><td>0.84</td><td>1.67</td></tr>
        </tbody>
      </table>
      </div>
      <p>Behr lists about <strong>250–400&nbsp;sq&nbsp;ft per gallon per coat</strong> for several ULTRA and PREMIUM PLUS interior products. Smooth, primed drywall lands toward the high end; porous or dramatic color changes sit low. Override the calculator coverage field with the number on <em>your</em> can.</p>

      <h2>Step-by-step for a 12×12</h2>
      <ol>
        <li>Measure length, width, and ceiling height (use actual height if it’s not 8&nbsp;ft).</li>
        <li>Count doors and windows; measure odd openings (patio doors, picture windows).</li>
        <li>Wall area = 2×(L+W)×H; subtract openings; multiply by coats; divide by coverage.</li>
        <li>Ceiling = L×W × coats ÷ coverage as a separate line.</li>
        <li>Round up to whole containers from one tint batch; add primer if the label calls for it.</li>
      </ol>
      <p>Run the same numbers in the <a href="/calculators/paint-calculator/">paint calculator</a> to match Vitest math. More room sizes and bathroom notes: <a href="/guides/how-much-paint-for-a-room/">how much paint for a room</a>.</p>

      <h2>Worked example: dark-to-light refresh</h2>
      <p>Same 334&nbsp;sq&nbsp;ft walls, two finish coats, but the can’s realistic coverage for a big hue swing is closer to 300&nbsp;sq&nbsp;ft/gal. Gallons ≈ (334×2)÷300 ≈ 2.23. Buy three gallons of wall color plus the primer the label wants. Skipping primer to “save a gallon” usually costs a third finish coat instead.</p>

      <h2>Trim and doors</h2>
      <p>Don’t dump trim into the wall total. Count door faces and linear feet of trim, then use an enamel product with its own coverage. A 12×12 with one hollow-core door and typical base/case is often a quart-to-gallon enamel budget—measure rather than guess from the wall chart.</p>

      <h2>Field notes</h2>
      <ul>
        <li>Buy wall paint from one tint batch. Mid-wall color shifts are ugly.</li>
        <li>Sample pots test color; they don’t replace gallon math.</li>
        <li>Textured ceilings drink more than smooth drywall—use the low end of the label range.</li>
        <li>Closets: measure if the color differs; skip if you’re leaving them alone.</li>
      </ul>

      <h2>9 ft ceilings and closets</h2>
      <p>If the room is 12×12 with 9&nbsp;ft walls, wall area before openings becomes 2×(12+12)×9 = 432&nbsp;sq&nbsp;ft. After the same 50&nbsp;sq&nbsp;ft of openings you’re at 382&nbsp;sq&nbsp;ft paintable—about 1.09&nbsp;gal / 2.18&nbsp;gal at 350. Don’t keep the 8&nbsp;ft chart when the tape says nine. Walk-in closets sharing the bedroom color should get their own perimeter pass so you don’t under-tint the batch.</p>

      <h2>Skip these</h2>
      <ul>
        <li>Ordering “one gallon for the room” without coats or openings.</li>
        <li>Subtracting cabinets you plan to paint.</li>
        <li>Mixing ceiling sq ft into the wall calculator.</li>
        <li>Ignoring the coverage printed on the can you actually bought.</li>
      </ul>

      
      <h2>Ceiling, trim, and accent walls on a 12×12</h2>
      <p>Ceiling paint is length × width = 144&nbsp;sq&nbsp;ft for this room—buy that as a separate product. At 350&nbsp;sq&nbsp;ft/gal, one coat of ceiling is about 0.41&nbsp;gal; two coats about 0.82&nbsp;gal. Trim and doors are usually measured later in linear feet or as a small enamel budget once walls are ordered.</p>
      <p>An accent wall on the 12&nbsp;ft side (no openings) is 12 × 8 = 96&nbsp;sq&nbsp;ft. Two coats at 350 need about 0.55&nbsp;gal—one gallon of the accent tint usually covers it with touch-up left. Full room method and brand coverage bands live on <a href="/guides/how-much-paint-for-a-room/">how much paint for a room</a>. Sister size: <a href="/guides/paint-for-12x14-room/">12×14 room paint</a>.</p>

      <h2>Sources</h2>
      <ul class="sources">
        <li><a href="https://www.behr.com/consumer/how-to/interior/how-to-determine-paint-and-primer-quantity" rel="noopener noreferrer">BEHR – How to determine how much paint to buy (250–400 sq ft/gal band)</a></li>
        <li><a href="https://www.behr.com/how-to/interior/determine-how-much-interior-paint-to-buy" rel="noopener noreferrer">BEHR – Determine how much interior paint to buy</a></li>
      </ul>
  `,
  'paint-for-12x14-room': `      <div class="takeaway"><strong>Key takeaway:</strong> A 12×14×8&nbsp;ft room needs about <strong>366&nbsp;sq&nbsp;ft</strong> of wall paint after one door and two windows—roughly <strong>1.05&nbsp;gal for one coat</strong> or <strong>2.09&nbsp;gal for two coats</strong> at 350&nbsp;sq&nbsp;ft/gal. Ceiling is <strong>168&nbsp;sq&nbsp;ft</strong> (~0.48 / 0.96&nbsp;gal). Behr’s published band is about 250–400&nbsp;sq&nbsp;ft/gal; YardTally defaults to 350.</div>

      <p>This page owns the 12×14 bedroom takeoff (matches YardTally’s paint calculator default footprint). Broader coverage rules: <a href="/guides/how-much-paint-for-a-room/">how much paint for a room</a>. Live tool: <a href="/calculators/paint-calculator/">paint calculator</a>. Smaller sibling: <a href="/guides/paint-for-12x12-room/">paint for a 12×12 room</a>.</p>

      <h2>How much wall paint for a 12×14 room?</h2>
      <p>Wall area = 2 × (12 + 14) × 8 = <strong>416&nbsp;sq&nbsp;ft</strong> before openings. Subtract one door (~20) and two windows (~30) → <strong>366&nbsp;sq&nbsp;ft paintable</strong>.</p>
      <p>At 350&nbsp;sq&nbsp;ft/gal: one coat ≈ <strong>1.05&nbsp;gal</strong>; two coats ≈ <strong>2.09&nbsp;gal</strong>. Buy two gallons plus a quart when the store can match, or <strong>three gallons</strong> from one tint batch if you want leftover touch-up. These figures match the paint calculator for the same inputs.</p>

      <h2>Ceiling gallons for 12×14</h2>
      <p>Ceiling = 12 × 14 = <strong>168&nbsp;sq&nbsp;ft</strong>. At 350&nbsp;sq&nbsp;ft/gal: one coat ≈ <strong>0.48&nbsp;gal</strong>; two coats ≈ <strong>0.96&nbsp;gal</strong>. One gallon of ceiling paint usually covers two coats on a smooth 12×14 with a little left—texture or repairs can eat the spare.</p>

      <h2>12×14 paint chart @ 350 sq ft/gal</h2>
      <div class="table-scroll">
      <table>
        <caption>12×14×8 room — gallons at 350 sq ft/gal (1 door + 2 windows on walls)</caption>
        <thead><tr><th>Surface</th><th>Sq ft</th><th>1 coat</th><th>2 coats</th><th>Buy (same tint)</th></tr></thead>
        <tbody>
          <tr><td>Walls (paintable)</td><td>366</td><td>~1.05</td><td>~2.09</td><td>2–3 gal</td></tr>
          <tr><td>Ceiling</td><td>168</td><td>~0.48</td><td>~0.96</td><td>1 gal</td></tr>
          <tr><td>Walls + ceiling (same paint)</td><td>534</td><td>~1.53</td><td>~3.05</td><td>4 gal</td></tr>
        </tbody>
      </table>
      </div>

      <h2>Coverage sensitivity (366 sq ft walls)</h2>
      <div class="table-scroll">
      <table>
        <caption>366 sq ft paintable walls — gallons by coverage and coats</caption>
        <thead><tr><th>Coverage (sq ft/gal)</th><th>1 coat</th><th>2 coats</th></tr></thead>
        <tbody>
          <tr><td>250</td><td>1.46</td><td>2.93</td></tr>
          <tr><td>300</td><td>1.22</td><td>2.44</td></tr>
          <tr><td>350</td><td>1.05</td><td>2.09</td></tr>
          <tr><td>400</td><td>0.92</td><td>1.83</td></tr>
        </tbody>
      </table>
      </div>
      <p>Stay inside the product data sheet. Behr’s how-to notes about 250–400&nbsp;sq&nbsp;ft per gallon for several ULTRA / PREMIUM PLUS interior lines. A “paint and primer” label doesn’t erase surface prep when the can still calls for primer on bare drywall or stains.</p>

      <h2>Step-by-step</h2>
      <ol>
        <li>Measure 12×14 (or the real room—closets and bump-outs change the perimeter).</li>
        <li>Confirm ceiling height; vaults need plane-by-plane area, not 8&nbsp;ft assumed.</li>
        <li>Compute 2×(L+W)×H, subtract openings, apply coats ÷ coverage.</li>
        <li>Add ceiling L×W separately.</li>
        <li>Round up; keep one tint batch for all wall gallons.</li>
      </ol>
      <p>Verify with the <a href="/calculators/paint-calculator/">paint calculator</a>. Method narrative: <a href="/guides/how-much-paint-for-a-room/">how much paint for a room</a>.</p>

      <h2>Worked example: two coats + primer</h2>
      <p>Walls: 2.09&nbsp;gal finish at 350. Primer as its own pass on new drywall—treat primer coverage from that can (often similar band). Don’t subtract primer gallons from the finish total; they’re additive. I’d rather dump a partial gallon of leftover primer later than flash new drywall through a thin finish coat.</p>

      <h2>Openings that break the defaults</h2>
      <p>YardTally’s 20 / 15&nbsp;sq&nbsp;ft door / window defaults are shopping estimates. A 12×14 with a patio door and sidelights can lose 40–60&nbsp;sq&nbsp;ft on one wall alone—measure that glass and override. French doors and picture windows are the usual underbuy traps.</p>

      <h2>Field notes</h2>
      <ul>
        <li>Same-color refresh can sit near the high end of coverage; dark-to-light sits low.</li>
        <li>Eggshell/satin in bedrooms cleans better than flat in kid traffic—coverage math doesn’t change.</li>
        <li>Accent wall: width × height only; don’t run the full perimeter formula.</li>
        <li>Hall returns sharing the bedroom color: add that wall plane so you don’t under-tint.</li>
      </ul>

      <h2>Comparing 12×14 to 12×12</h2>
      <p>The 12×12 sibling has about 334&nbsp;sq&nbsp;ft paintable walls; this 12×14 has 366. That’s roughly 0.18&nbsp;gal more per coat at 350—enough to tip a tight two-gallon plan into a third gallon when you also want touch-up stock. Keep the charts separate so you don’t underbuy the longer bedroom.</p>
      <p>If one wall is shared with a hall you’ll paint the same color, add that plane’s width × height (minus the doorway already counted) so the tint desk mixes enough in one batch. Open-concept rooms that “feel like 12×14” but open into a living area need the full measured perimeter, not the bedroom label on the floor plan.</p>

      <h2>Skip these</h2>
      <ul>
        <li>Buying exactly 2.00&nbsp;gal with zero leftover on a 2.09 estimate.</li>
        <li>Using the 12×12 chart for a 12×14 room.</li>
        <li>Forgetting the second coat after a dramatic color change.</li>
        <li>Mixing trim enamel into wall latex totals.</li>
      </ul>

      
      <h2>Ceiling and openings on a 12×14</h2>
      <p>Ceiling area is 12 × 14 = 168&nbsp;sq&nbsp;ft. At 350&nbsp;sq&nbsp;ft/gal, one coat ≈ 0.48&nbsp;gal and two coats ≈ 0.96&nbsp;gal—often one gallon of ceiling paint for two light coats on smooth drywall, or two gallons when texture eats paint. Keep wall and ceiling products separate so the wall gallons above stay honest.</p>
      <p>If you have a wide patio door (~40&nbsp;sq&nbsp;ft) instead of two small windows, paintable walls drop and you may finish walls with two gallons instead of three. Override openings in the <a href="/calculators/paint-calculator/">paint calculator</a>. Coverage bands and the general formula: <a href="/guides/how-much-paint-for-a-room/">how much paint for a room</a>. Square sister room: <a href="/guides/paint-for-12x12-room/">12×12 room paint</a>.</p>

      <h2>Sources</h2>
      <ul class="sources">
        <li><a href="https://www.behr.com/consumer/how-to/interior/how-to-determine-paint-and-primer-quantity" rel="noopener noreferrer">BEHR – How to determine how much paint to buy (250–400 sq ft/gal band)</a></li>
        <li><a href="https://www.behr.com/how-to/interior/determine-how-much-interior-paint-to-buy" rel="noopener noreferrer">BEHR – Determine how much interior paint to buy</a></li>
      </ul>
  `,
  'how-many-sq-ft-10-yards-concrete': `      <div class="takeaway"><strong>Key takeaway:</strong> <strong>10 cubic yards</strong> cover about <strong>810&nbsp;sq&nbsp;ft at 4&nbsp;inches</strong> or <strong>540&nbsp;sq&nbsp;ft at 6&nbsp;inches</strong>. Use <strong>sq&nbsp;ft = 270 ÷ (thickness_inches ÷ 12)</strong>. At 3&quot; → 1,080&nbsp;sq&nbsp;ft; at 8&quot; → 405; at 12&quot; → 270. Add waste when you order—coverage tables assume full yield with no spillage.</div>

      <p><strong>Intent split:</strong> This page answers “how far do <em>10 yards</em> go?” For “how much concrete do I need?” (1&nbsp;yard / 3&nbsp;yards coverage, bags vs truck), use <a href="/guides/how-much-concrete-do-i-need/">how much concrete do I need</a>. For a sized pad (10×10, 12×12, …), use the size guides or the <a href="/calculators/concrete-calculator/">concrete calculator</a>.</p>

      <h2>How many square feet will 10 yards of concrete cover?</h2>
      <p>One cubic yard = 27&nbsp;cu&nbsp;ft. Ten yards = 270&nbsp;cu&nbsp;ft of concrete. Spread that volume at a uniform thickness:</p>
      <p><strong>Coverage (sq&nbsp;ft) = 270 ÷ (thickness_inches ÷ 12) = 270 × 12 ÷ thickness_inches.</strong></p>
      <p>Same idea as “yards × 27 ÷ depth_in_feet.” Thinner slabs stretch farther; driveway-depth slabs cover less area per yard.</p>

      <h2>10 yards coverage table</h2>
      <div class="table-scroll">
      <table>
        <caption>Area covered by 10 cubic yards at uniform thickness (0% waste)</caption>
        <thead><tr><th>Thickness</th><th>Sq ft covered</th><th>Example footprint</th></tr></thead>
        <tbody>
          <tr><td>3&quot;</td><td><strong>1,080</strong></td><td>~32.9 × 32.9 ft square</td></tr>
          <tr><td>4&quot;</td><td><strong>810</strong></td><td>~28.5 × 28.5 ft, or ~20×40.5</td></tr>
          <tr><td>5&quot;</td><td><strong>648</strong></td><td>~25.5 × 25.5 ft</td></tr>
          <tr><td>6&quot;</td><td><strong>540</strong></td><td>~23.2 × 23.2 ft, or ~18×30</td></tr>
          <tr><td>8&quot;</td><td><strong>405</strong></td><td>~20.1 × 20.1 ft</td></tr>
          <tr><td>10&quot;</td><td><strong>324</strong></td><td>~18.0 × 18.0 ft</td></tr>
          <tr><td>12&quot;</td><td><strong>270</strong></td><td>~16.4 × 16.4 ft</td></tr>
        </tbody>
      </table>
      </div>
      <p>These rows assume you place every cubic foot at the listed thickness. Real pours need waste allowance (YardTally often uses 10% on slabs)—order more than the bare coverage math when the grade is uneven.</p>

      <h2>Worked example: 10 yards at 4 inches</h2>
      <p>Depth in feet = 4÷12 = 0.333…&nbsp;ft. Area = 270 ÷ 0.333… = <strong>810&nbsp;sq&nbsp;ft</strong>. A 20×40.5 patio is about 810&nbsp;sq&nbsp;ft; a 27×30 is 810. Flip it: if you already know the footprint, yards = area × (thickness_in÷12) ÷ 27. An 810&nbsp;sq&nbsp;ft pad at 4&quot; is exactly 10&nbsp;yards before waste.</p>

      <h2>Worked example: 10 yards at 6 inches</h2>
      <p>Depth = 0.5&nbsp;ft. Area = 270 ÷ 0.5 = <strong>540&nbsp;sq&nbsp;ft</strong>. That’s a 20×27 rectangle or roughly a 23.2&nbsp;ft square. Garage slabs and heavier pads often sit at 5–6&nbsp;inches—confirm thickness with local practice and the <a href="/guides/concrete-slab-thickness/">slab thickness guide</a>, then size yards with the calculator.</p>

      <h2>What about waste?</h2>
      <p>If you need 810&nbsp;sq&nbsp;ft at 4&quot; <em>finished</em>, ordering exactly 10&nbsp;yards leaves no cushion. With 10% waste you’d order 11&nbsp;yards for the same coverage target—or accept a slightly smaller pour. Coverage tables answer “how far does this load go?”; order tickets answer “how much should I buy?” Run the footprint through the <a href="/calculators/concrete-calculator/">concrete calculator</a> when you have L×W×thickness.</p>

      <h2>Quick mental math</h2>
      <ul>
        <li>At 4&quot;: ~81&nbsp;sq&nbsp;ft per yard → ×10 = 810.</li>
        <li>At 6&quot;: ~54&nbsp;sq&nbsp;ft per yard → ×10 = 540.</li>
        <li>At 3&quot;: ~108&nbsp;sq&nbsp;ft per yard → ×10 = 1,080.</li>
      </ul>
      <p>Those per-yard figures match the 1-yard rows on <a href="/guides/how-much-concrete-do-i-need/">how much concrete do I need</a>. This page just scales them to a 10-yard truck.</p>

      <h2>Bags vs 10 yards</h2>
      <p>Ten yards is about 270&nbsp;cu&nbsp;ft. At 0.60&nbsp;cu&nbsp;ft per 80&nbsp;lb bag (QUIKRETE 1101 planning yield), that’s 270÷0.60 = 450 bags <em>before</em> waste—nobody hand-mixes that for a continuous slab. Use bags for small pads; use ready-mix when you’re talking truck yards. Price either path with your quotes on the <a href="/calculators/concrete-slab-cost-calculator/">slab cost calculator</a>.</p>

      <h2>Related size checks</h2>
      <p>Curious whether your patio fits inside a 10-yard load? A 20×20 at 4&quot; needs ~4.94&nbsp;yd before waste (~5.43 with 10%)—well under 10. A 20×40 at 4&quot; is ~9.88&nbsp;yd before waste—basically a full 10-yard pour before you add waste. Charts: <a href="/guides/concrete-for-20x20-slab/">20×20 slab</a>, <a href="/guides/concrete-for-10x10-slab/">12×20 slab</a>, <a href="/guides/concrete-for-10x10-slab/">12×12 slab</a>.</p>

      <h2>Field notes</h2>
      <ul>
        <li>Thickness must be uniform for the table to hold. Crowns and thickened edges change volume.</li>
        <li>Tell the plant the pour size so they don’t split a 10-yard order awkwardly.</li>
        <li>Hot weather and long chute runs increase waste—don’t cut the cushion.</li>
        <li>Base gravel is separate volume; don’t subtract it from the 10-yard concrete coverage.</li>
      </ul>

      <h2>Flip the question: yards from area</h2>
      <p>If you know square footage and thickness, yards = area × (thickness_in÷12) ÷ 27. Example: 600&nbsp;sq&nbsp;ft at 5&quot; → 600 × (5÷12) ÷ 27 ≈ 9.26&nbsp;cu&nbsp;yd before waste. You’re shy of a full 10-yard load; with 10% waste you’d order about 10.2&nbsp;yards. That’s when coverage tables and order tickets meet—use the table to sanity-check, then lock the ticket from L×W×D on the <a href="/calculators/concrete-calculator/">concrete calculator</a>.</p>

      <h2>Skip these</h2>
      <ul>
        <li>Using 10× thickness_in as square feet (wrong units).</li>
        <li>Assuming 10 yards covers 1,000&nbsp;sq&nbsp;ft at any thickness.</li>
        <li>Ordering 10 yards for an 810&nbsp;sq&nbsp;ft × 4&quot; pad with zero waste on a rough dig.</li>
        <li>Mixing this coverage question with fence-post bag charts.</li>
      </ul>

      
      <h2>How this differs from “how much concrete do I need?”</h2>
      <p>The <a href="/guides/how-much-concrete-do-i-need/">how much concrete do I need</a> guide starts from a job size and works toward yards and bags. This page starts from a fixed <strong>10 cubic yards</strong> and answers coverage by thickness—useful when a plant quotes a 10-yard load or you’re splitting a truck across pads. For any custom footprint, still run the <a href="/calculators/concrete-calculator/">concrete calculator</a>.</p>
      <p>Price that 10-yard ticket with your $/yd on the <a href="/calculators/concrete-slab-cost-calculator/">slab cost calculator</a> (enter length/width/thickness that match the coverage you need, or reason from yards × price directly on the quote). Size charts for common pads: <a href="/guides/concrete-for-10x10-slab/">10×10</a>, <a href="/guides/concrete-for-10x10-slab/">12×12</a>, <a href="/guides/concrete-for-10x10-slab/">12×20</a>, <a href="/guides/concrete-for-20x20-slab/">20×20</a>.</p>

      <h2>Sources</h2>
      <ul class="sources">
        <li><a href="https://www.quikrete.com/pdfs/data_sheet-concrete%20mix%201101.pdf" rel="noopener noreferrer">QUIKRETE Concrete Mix (No. 1101) data sheet – bag yields (for bags-vs-yards note)</a></li>
        <li><a href="https://www.sakrete.com/wp-content/uploads/2024/01/Sakrete-High-Strength-Concrete-Mix-TDS.pdf" rel="noopener noreferrer">Sakrete High Strength Concrete Mix TDS – bag yields</a></li>
      </ul>
  `,
  'pressure-treated-lumber-weight': `      <div class="takeaway"><strong>Key takeaway:</strong> Wet PT southern pine plans near <strong>~53&nbsp;lb/cu&nbsp;ft</strong>; dried PT often sits near <strong>~35–40&nbsp;lb/cu&nbsp;ft</strong> (southern pine KD-ish band from USDA Wood Handbook green vs KD densities). A wet 2×4 is about <strong>1.93&nbsp;lb/ft</strong> (~15.5&nbsp;lb × 8&nbsp;ft); dried mid-band (~37.5) ≈ <strong>1.37&nbsp;lb/ft</strong>. Use dressed sizes, not nominal stamps.</div>

      <p><strong>Intent split:</strong> This page owns <em>pressure-treated wet vs dry</em> weights. General SPF / Doug fir / southern pine KD charts live on the <a href="/guides/lumber-weight-chart/">lumber weight chart</a>. Live mixed lists: <a href="/calculators/lumber-calculator/">lumber calculator</a>.</p>

      <h2>How do you calculate PT lumber weight?</h2>
      <p>Weight cares about the wood that’s actually there—dressed section × density × length.</p>
      <ul>
        <li><strong>Volume (cu&nbsp;ft)</strong> = (actual thickness_in × actual width_in × length_ft × 12) ÷ 1728</li>
        <li><strong>Weight (lb)</strong> = volume × density_lb_per_cu_ft</li>
        <li><strong>lb per linear foot</strong> = (actual T × actual W ÷ 144) × density</li>
      </ul>
      <p>Dressed sizes YardTally uses: 2×4 = 1½×3½, 2×6 = 1½×5½, 2×8 = 1½×7¼, 2×10 = 1½×9¼, 2×12 = 1½×11¼, 4×4 = 3½×3½, 6×6 = 5½×5½.</p>

      <h2>Wet vs dry PT densities (planning only)</h2>
      <p>USDA Wood Handbook green loblolly / southern pine densities land near the wet-treated planning number YardTally uses (~53&nbsp;lb/cu&nbsp;ft). Kiln-dried southern pine planning density is roughly the mid-30s (YardTally’s SP KD preset ≈ 35.6&nbsp;lb/cu&nbsp;ft from SG × 62.4 × 1.12). Fresh off the treating plant, boards are heavy; after months of drying they lighten toward the KD band. <strong>These are planning estimates—not certified scale weights.</strong></p>
      <p>Tables below use <strong>wet = 53&nbsp;lb/cu&nbsp;ft</strong> and <strong>dry mid = 37.5&nbsp;lb/cu&nbsp;ft</strong> (middle of a 35–40 planning band). If your sticks still drip, use wet. If they’ve air-dried for months, use dry—or enter a custom density on the calculator.</p>

      <h2>PT weight per linear foot</h2>
      <div class="table-scroll">
      <table>
        <caption>Pressure-treated planning weight per linear foot (lb/ft)</caption>
        <thead><tr><th>Size (dressed)</th><th>Wet PT (~53 pcf)</th><th>Dry PT mid (~37.5 pcf)</th></tr></thead>
        <tbody>
          <tr><td>2×4 (1½×3½)</td><td>1.93</td><td>1.37</td></tr>
          <tr><td>2×6 (1½×5½)</td><td>3.04</td><td>2.15</td></tr>
          <tr><td>2×8 (1½×7¼)</td><td>4.00</td><td>2.83</td></tr>
          <tr><td>2×10 (1½×9¼)</td><td>5.11</td><td>3.61</td></tr>
          <tr><td>2×12 (1½×11¼)</td><td>6.21</td><td>4.39</td></tr>
          <tr><td>4×4 (3½×3½)</td><td>4.51</td><td>3.19</td></tr>
          <tr><td>6×6 (5½×5½)</td><td>11.13</td><td>7.88</td></tr>
        </tbody>
      </table>
      </div>

      <h2>PT stick weights: 8 / 10 / 12 / 16 ft</h2>
      <div class="table-scroll">
      <table>
        <caption>Wet PT (~53 pcf) — approximate lb per stick</caption>
        <thead><tr><th>Size</th><th>8 ft</th><th>10 ft</th><th>12 ft</th><th>16 ft</th></tr></thead>
        <tbody>
          <tr><td>2×4</td><td>15.5</td><td>19.3</td><td>23.2</td><td>30.9</td></tr>
          <tr><td>2×6</td><td>24.3</td><td>30.4</td><td>36.4</td><td>48.6</td></tr>
          <tr><td>2×8</td><td>32.0</td><td>40.0</td><td>48.0</td><td>64.0</td></tr>
          <tr><td>2×10</td><td>40.9</td><td>51.1</td><td>61.3</td><td>81.7</td></tr>
          <tr><td>2×12</td><td>49.7</td><td>62.1</td><td>74.5</td><td>99.4</td></tr>
          <tr><td>4×4</td><td>36.1</td><td>45.1</td><td>54.1</td><td>72.1</td></tr>
          <tr><td>6×6</td><td>89.1</td><td>111.3</td><td>133.6</td><td>178.1</td></tr>
        </tbody>
      </table>
      </div>
      <div class="table-scroll">
      <table>
        <caption>Dry PT mid (~37.5 pcf) — approximate lb per stick</caption>
        <thead><tr><th>Size</th><th>8 ft</th><th>10 ft</th><th>12 ft</th><th>16 ft</th></tr></thead>
        <tbody>
          <tr><td>2×4</td><td>10.9</td><td>13.7</td><td>16.4</td><td>21.9</td></tr>
          <tr><td>2×6</td><td>17.2</td><td>21.5</td><td>25.8</td><td>34.4</td></tr>
          <tr><td>2×8</td><td>22.7</td><td>28.3</td><td>34.0</td><td>45.3</td></tr>
          <tr><td>2×10</td><td>28.9</td><td>36.1</td><td>43.4</td><td>57.8</td></tr>
          <tr><td>2×12</td><td>35.2</td><td>43.9</td><td>52.7</td><td>70.3</td></tr>
          <tr><td>4×4</td><td>25.5</td><td>31.9</td><td>38.3</td><td>51.0</td></tr>
          <tr><td>6×6</td><td>63.0</td><td>78.8</td><td>94.5</td><td>126.0</td></tr>
        </tbody>
      </table>
      </div>

      <h2>Worked example: wet PT 2×6×12</h2>
      <p>Volume = (1.5 × 5.5 × 12 × 12) ÷ 1728 ≈ 0.688&nbsp;cu&nbsp;ft. ×53 ≈ <strong>36.4&nbsp;lb</strong> (matches 3.04&nbsp;lb/ft × 12). Same stick dried at 37.5&nbsp;pcf ≈ <strong>25.8&nbsp;lb</strong>. Ten wet 2×6×12s are roughly 364&nbsp;lb before you add the rest of the deck package—plan truck payload with wet numbers on delivery day.</p>

      <h2>Worked example: wet PT 6×6×8 post</h2>
      <p>Volume = (5.5 × 5.5 × 8 × 12) ÷ 1728 ≈ 1.681&nbsp;cu&nbsp;ft. ×53 ≈ <strong>89&nbsp;lb</strong>. Dried mid-band ≈ <strong>63&nbsp;lb</strong>. A bundle of four wet 6×6×8s is ~356&nbsp;lb—two-person lift territory even before you add hardware.</p>

      <h2>Why treated wood feels heavier</h2>
      <p>Treatment forces preservative solution into the wood. Right after treatment, moisture content is high, so the stick behaves closer to green density. As free water leaves, weight drops toward kiln-dried planning numbers. Species mix, retention level, and how the bundle was stored all move the needle—hence “planning estimate,” not a shipping certificate.</p>

      <h2>Board feet vs weight</h2>
      <p>Yards still sell softwood by the board foot using <em>nominal</em> sizes. A dressed 2×4 tallies as 2×4 for price, but weighs like 1½×3½. Don’t use board-foot volume for truck weight. Convert with the <a href="/calculators/lumber-calculator/">lumber calculator</a> (pick the wet PT / green southern pine density preset) or the species tables on the <a href="/guides/lumber-weight-chart/">lumber weight chart</a>.</p>

      <h2>Field notes</h2>
      <ul>
        <li>Use wet numbers for delivery day; dry numbers for long-term dead-load ballparks after seasoning.</li>
        <li>Ground-contact vs above-ground tags change retention—not always density enough to rewrite this chart.</li>
        <li>Keep PT out of potable-water contact and follow label/disposal rules for scraps.</li>
        <li>6×6 posts dominate pier weight estimates—don’t forget them when sizing a trailer.</li>
      </ul>

      <h2>Skip these</h2>
      <ul>
        <li>Using nominal 2×4 volume for weight (overstates).</li>
        <li>Mixing SPF KD lb/ft with wet PT on the same takeoff.</li>
        <li>Treating these tables as engineered dead loads for a sealed structural calc.</li>
        <li>Ignoring 6×6s because the softwood chart stopped at 4×4.</li>
      </ul>

      
      <h2>How this chart relates to the softwood weight guide</h2>
      <p>The <a href="/guides/lumber-weight-chart/">lumber weight chart</a> owns kiln-dried SPF / Douglas fir / southern pine planning tables. This page owns <strong>pressure-treated wet vs dry</strong> stick weights for truck loading and deck/fence takeoffs. Live piece counts and board feet still run on the <a href="/calculators/lumber-calculator/">lumber calculator</a>—flip the density preset to green / wet treated when the stock is fresh off the treating plant.</p>
      <p>Deck shopping lists that feed into these weights: <a href="/guides/deck-material-list-10x10/">12×12</a>, <a href="/guides/deck-material-list-12x16/">12×16</a>, and <a href="/guides/deck-material-list-16x24/">16×24</a>. Fence post counts belong on the <a href="/calculators/fence-calculator/">fence calculator</a>; post-hole concrete is a separate takeoff.</p>

      <h2>Sources</h2>
      <ul class="sources">
        <li><a href="https://www.fpl.fs.usda.gov/documnts/fplgtr/fpl_gtr282.pdf" rel="noopener noreferrer">USDA Forest Products Laboratory – Wood Handbook (FPL-GTR-282) – densities / specific gravity</a></li>
        <li><a href="https://www.fpl.fs.usda.gov/products/publications/specificpubs.php?topic=Wood%20Handbook" rel="noopener noreferrer">USDA FPL – Wood Handbook publication hub</a></li>
      </ul>
  `,
  'sonotube-bell-spread-footing': `      <div class="takeaway"><strong>Key takeaway:</strong> A bell / Bigfoot-style flare under a Sonotube adds concrete the straight tube math misses. Planning volume for a frustum bell is <strong>V = (πh ÷ 3)(R² + R·r + r²)</strong> with r = tube radius and R = base radius. Example: 12&quot; tube → 24&quot; base × 12&quot; tall adds about <strong>1.83&nbsp;cu&nbsp;ft</strong> before waste. This page does <em>not</em> pick structural sizes—code and plans do.</div>

      <p><strong>Where to go next:</strong> Frost depth, tube diameter, and “do I need a footing under the tube?” → <a href="/guides/sonotube-footing-and-depth/">Sonotube footing and depth</a>. Live πr²h + optional bell/pad bags → <a href="/calculators/sonotube-concrete-calculator/">Sonotube concrete calculator</a>. Pier count from deck size → <a href="/calculators/deck-footing-calculator/">deck footing calculator</a>. Rectangular strip/pad footings → <a href="/calculators/concrete-footing-calculator/">concrete footing calculator</a>.</p>

      <h2>What is a Sonotube bell or Bigfoot-style base?</h2>
      <p>A Sonotube is a cardboard cylinder form. Many deck piers pour that cylinder alone—the concrete column <em>is</em> the footing when diameter and depth meet the permit. When soil is weak or the detail wants more bearing area, crews add a wider base: a hand-dug bell, a flared plastic form (Bigfoot-style), or a round pad poured under the tube.</p>
      <p>Building departments care about bearing area and frost depth, not the brand printed on the form. QUIKRETE’s deck-footing guidance says footings typically must extend below frost. Pull the local deck footing sheet before you dig a grid from a product brochure.</p>

      <h2>How much extra concrete does a bell add?</h2>
      <p>YardTally’s Sonotube calculator treats a bell as a <strong>frustum</strong> (truncated cone) under the tube:</p>
      <p><strong>V_bell = (π × h ÷ 3) × (R² + R·r + r²)</strong></p>
      <p>where r is the tube inside radius, R is the bell base radius, and h is bell height (all in feet for cu&nbsp;ft). A circular pad under the tube is simpler: πR²h as a cylinder. Enter those dimensions on the calculator—this page shows the planning math only.</p>

      <h2>Worked example: 12″ tube with 24″ × 12″ bell</h2>
      <p>Tube radius r = 6÷12 = 0.5&nbsp;ft. Base radius R = 12÷12 = 1.0&nbsp;ft. Bell height h = 1.0&nbsp;ft.</p>
      <p>V_bell = (π × 1 ÷ 3) × (1² + 1×0.5 + 0.5²) = (π/3) × 1.75 ≈ <strong>1.83&nbsp;cu&nbsp;ft</strong> added per pier.</p>
      <p>A 12&quot; × 4&nbsp;ft tube alone is about 3.14&nbsp;cu&nbsp;ft. Tube + this bell ≈ 4.97&nbsp;cu&nbsp;ft before waste (~0.18&nbsp;cu&nbsp;yd). With the calculator’s default 5% waste ≈ 5.22&nbsp;cu&nbsp;ft → about nine 80&nbsp;lb bags at 0.60&nbsp;cu&nbsp;ft yield (ceil(5.22÷0.60)), versus six bags for the tube alone. Multiply by pier count.</p>
      <p><strong>That 24&quot; base is an example geometry for volume math—not a recommended structural size.</strong> Use the diameter and height on your plan or Bigfoot/form product sheet.</p>

      <h2>Pad vs bell vs tube-only</h2>
      <div class="table-scroll">
      <table>
        <caption>Planning shapes (volume only—not a design table)</caption>
        <thead><tr><th>Base type</th><th>What you model</th><th>When it shows up</th></tr></thead>
        <tbody>
          <tr><td>None (tube only)</td><td>πr²h cylinder</td><td>Permit accepts the tube diameter as bearing area</td></tr>
          <tr><td>Bell / flared form</td><td>Frustum under tube</td><td>Wider bearing without a full rectangular footing</td></tr>
          <tr><td>Round pad</td><td>Cylinder under tube</td><td>Poured pad first; tube set into plastic concrete</td></tr>
        </tbody>
      </table>
      </div>
      <p>Rectangular continuous footings under walls are a different shape—use the <a href="/calculators/concrete-footing-calculator/">concrete footing calculator</a>, not a Sonotube bell.</p>

      <h2>Frost heave and why depth still wins</h2>
      <p>A fancy flare doesn’t replace frost depth. If the bottom of the footing sits in the freeze zone, ice lenses can lift the pier—bell or not. The <a href="https://codes.iccsafe.org/s/IRC2024P2/chapter-3-building-planning/IRC2024P2-Pt03-Ch03-SecR301.2" rel="noopener noreferrer">2024 IRC Table R301.2</a> does not publish a national frost depth; each jurisdiction fills that column. IRC also keeps a minimum depth below undisturbed ground for exterior footings (commonly discussed with the 12-inch floor—whichever is deeper with frost wins).</p>
      <p>Regional planning bands and bags-per-foot charts live on <a href="/guides/sonotube-footing-and-depth/">Sonotube footing and depth</a>. Confirm the written number with your building department before you cut tubes.</p>

      <h2>How to estimate bags with a bell (step-by-step)</h2>
      <ol>
        <li>Read the permit for pier diameter, depth, and whether a wider base is required.</li>
        <li>If a flared form is specified, copy <em>its</em> base diameter and height—don’t invent inches from a blog.</li>
        <li>Enter tube diameter × height × count on the <a href="/calculators/sonotube-concrete-calculator/">Sonotube calculator</a>.</li>
        <li>Choose bell or pad base and enter those dimensions so volume includes the flare.</li>
        <li>Add the calculator’s waste factor; convert with QUIKRETE 1101 yields (about 0.60&nbsp;cu&nbsp;ft per 80&nbsp;lb bag).</li>
      </ol>

      <h2>Deck grid → piers → bells</h2>
      <p>Need pier count first? Run deck size and spacing through the <a href="/calculators/deck-footing-calculator/">deck footing calculator</a>, then drop each pier into the Sonotube tool with the same base detail. Lumber above grade is a separate takeoff—deck material lists don’t size footings.</p>

      <h2>Field notes</h2>
      <ul>
        <li>Brace tubes plumb before you place; a tilted bell wastes bearing area.</li>
        <li>Don’t vibrate cardboard forms if the form maker forbids it—hand rod instead.</li>
        <li>Place post bases/hardware before the mix sets hard.</li>
        <li>Leave cardboard in place when the manufacturer allows; stripping early scars green concrete.</li>
      </ul>

      <h2>Skip these</h2>
      <ul>
        <li>Pouring a bell “just because” when the permit already accepts tube diameter.</li>
        <li>Stopping above frost because the plastic form looked deep enough in the photo.</li>
        <li>Using outside tube diameter for volume.</li>
        <li>Inventing rebar cages from this volume page.</li>
      </ul>

      <p>Depth and diameter narrative: <a href="/guides/sonotube-footing-and-depth/">Sonotube footing and depth</a>. Quantity tool: <a href="/calculators/sonotube-concrete-calculator/">Sonotube calculator</a>.</p>

      <h2>Sources</h2>
      <ul class="sources">
        <li><a href="https://www.quikrete.com/athome/video-deck-footings.asp" rel="noopener noreferrer">QUIKRETE – Building deck footings (frost depth, QUIK-Tube steps)</a></li>
        <li><a href="https://codes.iccsafe.org/s/IRC2024P2/chapter-3-building-planning/IRC2024P2-Pt03-Ch03-SecR301.2" rel="noopener noreferrer">ICC – 2024 IRC R301.2 / Table R301.2 (jurisdiction fills frost line depth)</a></li>
        <li><a href="https://www.quikrete.com/pdfs/data_sheet-concrete%20mix%201101.pdf" rel="noopener noreferrer">QUIKRETE Concrete Mix (No. 1101) data sheet – bag yields</a></li>
        <li><a href="https://www.sonotube.com/sonotube-concrete-forms" rel="noopener noreferrer">Sonotube – Concrete forms product sizing</a></li>
      </ul>
  `,
};
