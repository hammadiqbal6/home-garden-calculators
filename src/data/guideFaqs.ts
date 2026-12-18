export type GuideFaq = { question: string; answer: string };

/** FAQ items rendered by the guide template (not included in guideBodies HTML). */
export const guideFaqs: Record<string, GuideFaq[]> = {
  "how-much-concrete-for-fence-posts": [
    {
      "question": "How many bags of concrete per fence post?",
      "answer": "It depends on hole diameter and depth, not post height alone. An 8-inch-wide, 2-foot-deep hole is about 0.70 cu ft—about two 80 lb bags of standard mix after rounding. A 12-inch × 3-foot hole is about 2.36 cu ft (four 80 lb bags before waste). Fast-setting labels can differ, so follow the bag you buy. Cardboard tube forms (deck piers) use the Sonotube concrete calculator instead."
    },
    {
      "question": "Should fence post holes be three times the post width?",
      "answer": "That is a common starting rule, and QUIKRETE’s setting-posts guidance uses similar proportions (about three times post width). Treat it as a planning start. Soft soil, tall privacy panels, gates, and frost heave may need a wider or deeper hole. Confirm local practice before you dig a full fence line."
    },
    {
      "question": "How deep should fence posts be set?",
      "answer": "QUIKRETE commonly describes about one-third to one-half of the above-ground post length in the ground, often with gravel under the post. Dig below the local frost line where frost heave matters. Gate and corner posts usually need more embedment or a larger hole than line posts because they take more load."
    },
    {
      "question": "Do I mix concrete or pour dry mix into the hole?",
      "answer": "Fast-setting bagged mixes are often placed dry around a braced post and then watered in place, following the bag. Many firm up in about 20–40 minutes once wetted. Structural footings and deck posts usually need mixed concrete and may require forms. Read the product label for your job."
    },
    {
      "question": "Can I use the slab concrete calculator for post holes?",
      "answer": "No. Slabs are rectangular volume (length × width × thickness). Post holes are cylinders. Use the post hole concrete calculator so diameter and depth convert correctly, then convert volume to bags. Cardboard tube forms belong on the Sonotube calculator and Sonotube calculator instead."
    }
  ],
  "mulch-depth-guide":   [
    {
      "question": "How deep should mulch be in flower beds?",
      "answer": "About 2–3 inches of organic mulch for most flower beds and gardens. UF/IFAS Florida-Friendly guidance targets about 3 inches and says not to exceed 3 inches in beds. Clemson lists 2–3 inches for many wood and bark mulches. Replenish as it decomposes rather than stacking thicker layers each year."
    },
    {
      "question": "How deep should mulch be around trees?",
      "answer": "Use a similar 2–3 inch depth in a wide ring, kept clear of the trunk flare. Mississippi State Extension says pull mulch about 2–3 inches back from the trunk. UVM’s 3-3-3 reminder: at least 3 inches clear of the trunk, no more than 3 inches deep, about 3 feet diameter—a donut, not a volcano."
    },
    {
      "question": "Is 4 inches of mulch too much?",
      "answer": "For most ornamental beds, yes. Layers deeper than about 3 inches can impede water and oxygen. UF/IFAS warns against more than 3 inches in beds. Wood-chip paths sometimes use thicker layers because they compact under foot traffic; that is a different use case than planting beds."
    },
    {
      "question": "Should I remove old mulch before adding new?",
      "answer": "Not always. If the old layer is thin and well decomposed, top-dress to restore about 2–3 inches total. If you have a thick, matted, or moldy layer, rake it out or thin it first. Light replenishment beats a full restart when depth just dips below about 2 inches."
    },
    {
      "question": "Does mulch depth change bag counts?",
      "answer": "Yes. Volume scales with depth: cubic feet = area × (depth inches ÷ 12). At 3 inches, 100 sq ft needs about 25 cu ft (~13 of the 2 cu ft bags); at 2 inches the same bed needs about 16.7 cu ft (~9 bags). Use the mulch calculator for irregular shapes, or the coverage table / common bed sizes chart for rectangles."
    }
  ],
  "how-many-bags-of-concrete": [
    {
      "question": "How many 80 lb bags of concrete are in a cubic yard?",
      "answer": "About 45 bags before waste, using a typical 0.60 cu ft yield per 80 lb bag (27 ÷ 0.60). After a 10% waste factor, plan closer to 50 bags per cubic yard of placed concrete. Confirm the yield printed on the bag—lightweight and specialty mixes can differ."
    },
    {
      "question": "How many 60 lb bags per cubic yard?",
      "answer": "About 60 bags before waste at a typical 0.45 cu ft yield (27 ÷ 0.45). After a 10% waste factor, plan closer to 66 bags per cubic yard of placed concrete. Sixty-pound bags mean more bags to lift but easier individual bags than 80 lb sacks."
    },
    {
      "question": "When should I order ready-mix instead of bags?",
      "answer": "As a practical rule of thumb, when the pour approaches or exceeds about one cubic yard, ready-mix often wins on labor and consistency if a truck can access the site. Smaller pads, repairs, and fence posts usually stay on bags. Ask the plant about short-load fees first."
    },
    {
      "question": "Do bag yields include waste?",
      "answer": "No. Manufacturer yields assume you place that volume of mixed concrete. Uneven subgrade, form bulge, and spillage routinely add 5–10%. Round up after you divide volume by bag yield. Formed Sonotube piers often need a bit less contingency than rough-dug fence holes."
    },
    {
      "question": "Which calculator should I use for bags?",
      "answer": "Use the slab concrete calculator for rectangles, the post hole calculator for fence posts, and the Sonotube calculator for cardboard forms. Each shape needs a different volume formula before you convert to bags with the yield printed on your mix."
    }
  ],
  "concrete-for-10x10-slab": [
    {
      "question": "How much concrete do I need for a 10×10 slab at 4 inches?",
      "answer": "About 33.3 cu ft or 1.23 cu yd before waste. With a 10% waste factor (YardTally default), that is about 36.7 cu ft—roughly 62 bags of 80 lb mix or 82 bags of 60 lb mix at standard 0.60 and 0.45 cu ft yields."
    },
    {
      "question": "How much for a 10×10 slab at 6 inches?",
      "answer": "About 50 cu ft or 1.85 cu yd before waste. With 10% waste, expect roughly 92 bags of 80 lb mix or 123 bags of 60 lb mix. At that size, ready-mix is often more practical if a truck can reach the pad."
    },
    {
      "question": "How much concrete for a 12×12 or 20×20 slab?",
      "answer": "At 4 inches before waste: 12×12 ≈ 1.78 cu yd (~89 of the 80 lb bags after 10% waste); 20×20 ≈ 4.94 cu yd (~245 bags). At 6 inches those pads are about 2.67 / 7.41 cu yd. Charts are on this page; use the concrete calculator for other sizes."
    },
    {
      "question": "Does the slab volume include the gravel base?",
      "answer": "No. Concrete volume is only the slab thickness. Compacted gravel or crushed-stone base is a separate order. Estimate it with a gravel calculator using base depth, not slab thickness, and compact the base in lifts before you form and pour the pad."
    },
    {
      "question": "How do I convert a 10×10 slab to bags?",
      "answer": "Compute cubic feet (10 × 10 × thickness in feet), multiply by 1.10 for a 10% waste allowance, then divide by bag yield (about 0.60 cu ft for 80 lb, 0.45 for 60 lb) and round up. Confirm yields on the QUIKRETE or Sakrete bag you buy."
    }
  ],
  "mulch-for-common-garden-beds":   [
    {
      "question": "How much mulch for a 4×8 garden bed?",
      "answer": "At 3 inches deep: 4 × 8 × 0.25 = 8 cu ft (about 0.30 cu yd), or four 2 cu ft bags. At 2 inches, the same bed needs about 5.3 cu ft (three 2 cu ft bags after rounding up). Iowa notes bags are commonly 2 or 3 cu ft."
    },
    {
      "question": "How many bags of mulch for a 20×5 bed?",
      "answer": "At 3 inches: 100 × 0.25 = 25 cu ft ≈ 0.93 cu yd, which is thirteen 2 cu ft bags or about nine 3 cu ft bags. UF/IFAS notes one cubic yard covers about 108 sq ft at 3 inches. Bulk delivery is often cheaper at this size."
    },
    {
      "question": "Should I buy bags or bulk mulch?",
      "answer": "Bags are convenient for small beds and touch-ups. Once you need roughly a cubic yard or more, bulk usually costs less per cubic foot if you can stage a delivery. Always divide cubic feet by the bag size printed on the package."
    },
    {
      "question": "How do I mulch an L-shaped bed?",
      "answer": "Split the shape into rectangles, calculate each piece, and add the volumes. The mulch calculator accepts custom length and width; run it twice and sum the results for odd layouts."
    },
    {
      "question": "Does this chart apply to tree rings?",
      "answer": "Not directly. Tree rings need a donut volume (outer circle minus trunk opening). Use the tree ring mulch calculator so you do not over-order for the trunk area you leave bare."
    }
  ],
  "gravel-types-for-driveways":   [
    {
      "question": "What gravel is best for a driveway?",
      "answer": "Angular crushed stone—dense grade / crusher run for a compacted base plus a stable angular surface course. Rounded pea gravel alone tends to roll under tires and is a poor sole driving surface. Size orders with the gravel calculator for tons and cubic yards."
    },
    {
      "question": "What is dense grade gravel?",
      "answer": "Dense grade is angular crushed stone mixed with stone dust and fines so it locks when compacted. Quarries may also call it crusher run or road base. Clean stone such as #57 has fewer fines, drains well, and may not lock as tightly for a structural base."
    },
    {
      "question": "How deep should driveway gravel be?",
      "answer": "Depth depends on soil strength and traffic. As a DIY planning assumption only, many light residential drives use several inches of compacted base plus a surface course (often landing in a broad 4–8 inch total range). Soft soils and heavier vehicles need more. Confirm with local practice; this is not a structural design."
    },
    {
      "question": "How do I convert driveway gravel to tons?",
      "answer": "Compute cubic yards (length × width × (depth inches ÷ 12) ÷ 27), then multiply by density ÷ 2,000. YardTally uses about 2,700 lb per cu yd as a mid-range planning density. Example: a 12×50 ft drive at 4 inches is about 7.41 cu yd (~10.0 tons planning) before waste. Ask your quarry for the compacted figure."
    },
    {
      "question": "Do I need sand under driveway gravel?",
      "answer": "Driveway gravel bases usually rely on crushed stone, not a mason-sand setting bed. Sand is more typical under pavers as a leveling layer over a compacted gravel base. Use the sand and paver calculators when you are building a paver drive or patio instead of loose gravel."
    }
  ],
  "how-to-measure-roof-pitch": [
    {
      "question": "What does a 6/12 roof pitch mean?",
      "answer": "It means 6 inches of vertical rise for every 12 inches of horizontal run. That is about 26.6° and an area factor near 1.118. Multiply plan (footprint) area by about 1.118 to estimate slope surface area before you convert to roofing squares."
    },
    {
      "question": "How do I measure roof pitch from the attic?",
      "answer": "Place a level against the underside of a rafter so the bubble is centered. Mark 12 inches along the level, then measure vertical rise at that mark. That rise in inches is the X in X/12. Attic measurements avoid walking the roof for many homes."
    },
    {
      "question": "Can I measure roof pitch from the ground?",
      "answer": "You can estimate with apps or geometry, but ground methods are less precise than a level-and-tape measurement on a rafter or rake. For material orders, prefer a direct rise-over-run measurement on a rafter, or the pitch stated on the drawings."
    },
    {
      "question": "Why does pitch matter for shingles?",
      "answer": "Pitch converts plan area to actual roof surface area and affects product choice. Very low slopes may need special underlayment or different roofing systems. After you know pitch, use the roofing shingles guide and calculator to estimate squares and bundles with waste."
    },
    {
      "question": "Is it safe to walk on my roof to measure pitch?",
      "answer": "Only with proper fall protection, dry conditions, and experience. Prefer attic or rake measurements whenever you can reach a rafter safely. Hire a roofing professional when the roof is steep, high, wet, or fragile. Pitch math is not worth an injury."
    }
  ],
  "grass-seed-per-sq-ft":   [
    {
      "question": "How much grass seed do I need per square foot?",
      "answer": "Convert from pounds per 1,000 sq ft. Example: 3.5 lb per 1,000 equals 0.0035 lb per sq ft (about 0.056 oz per sq ft). Rates change by species and new vs overseed. Use the lb/1,000 figure from PM 1072 or your bag—do not invent a universal oz/sq ft rule."
    },
    {
      "question": "How much grass seed per 1,000 square feet?",
      "answer": "Iowa State PM 1072 lists cool-season mixes from 1–1.5 lb per 1,000 for 100% Kentucky bluegrass up to 7–9 lb for 100% tall fescue. Blends with ryegrass or red fescue fall between those ranges. Always match the mixture on your bag."
    },
    {
      "question": "Is overseeding half the new-lawn rate?",
      "answer": "Often overseed rates are lower than bare-soil rates for the same product, but the ratio is not always exactly half. Use the overseed line on your bag. Tall fescue may need periodic interseeding with the same species when it clumps."
    },
    {
      "question": "When should I seed a cool-season lawn?",
      "answer": "PM 1072 says the best time in Iowa is mid-August through mid/late September, with late September to early October still possible in parts of the state. Late summer is preferred to spring. Avoid late May through mid-August seedings when possible."
    },
    {
      "question": "What about Bermuda or zoysia seed rates?",
      "answer": "Warm-season grasses need Southern extension guidance. Do not copy cool-season PM 1072 rates onto bermudagrass or zoysia. Many warm-season lawns are established vegetatively. Check a university extension fact sheet for your species and region."
    }
  ],
  "fertilizer-nitrogen-per-1000-sq-ft":   [
    {
      "question": "How much fertilizer per 1,000 sq ft?",
      "answer": "Product lb per 1,000 = desired lb nitrogen ÷ (N% ÷ 100). For 1 lb N with 25-0-5, use 4 lb of product per 1,000. For 10-10-10 at the same N target, use 10 lb of product per 1,000. Multiply by (lawn sq ft ÷ 1,000) for the whole yard."
    },
    {
      "question": "How much 10-10-10 per 1,000 sq ft?",
      "answer": "At 1 lb actual nitrogen per 1,000, 10-10-10 needs 10 lb of product per 1,000 because it is 10% N. That also delivers 1 lb phosphate and 1 lb potash—confirm a soil test before routine phosphate on established turf."
    },
    {
      "question": "How do I calculate fertilizer for 1 lb of nitrogen per 1,000 sq ft?",
      "answer": "Divide 1 by the nitrogen decimal. For 30-0-4, 1 ÷ 0.30 ≈ 3.3 lb of product per 1,000 sq ft. Multiply by (area ÷ 1,000) for the whole lawn."
    },
    {
      "question": "Should new seedings use a starter fertilizer?",
      "answer": "Often yes when the label and soil test support it, especially if phosphorus is recommended for establishment. Use the bag’s coverage rate or enter N% in the fertilizer calculator. Do not invent a starter rate. Coordinate with seeding rates from the grass seed guide."
    },
    {
      "question": "Can I use liquid lawn fertilizer the same way?",
      "answer": "Yes for nitrogen math if the label lists N-P-K percent by weight (or clear lb N per gallon). Convert target lb N into product pounds or gallons with the same N fraction, then follow the jug’s mixing chart for water volume."
    },
    {
      "question": "Is 1 lb N per 1,000 always correct?",
      "answer": "No. Penn State discusses about 2 lb N per 1,000 per growing season as a starting annual rate. Pennsylvania caps total N near 0.9 lb per 1,000 per application. Follow soil tests, labels, and local law."
    }
  ],
  "raised-bed-soil-mix-4x8":   [
    {
      "question": "How much soil does a 4×8 raised bed need?",
      "answer": "At 12 in deep, 32 cu ft (about 1.19 cu yd)—about 22 bags at 1.5 cu ft, 16 at 2 cu ft, or 11 at 3 cu ft. At 10 in, about 26.7 cu ft. Use interior length × width × depth."
    },
    {
      "question": "What is Mel’s Mix for a 4×8?",
      "answer": "Square Foot Gardening’s Mel’s Mix is equal volumes of blended compost, peat moss (or coir), and coarse vermiculite. On a 32 cu ft (12 in) fill that’s about 10.7 cu ft of each. University of Maine Extension documents the same equal-volume recipe for Square Foot beds."
    },
    {
      "question": "Iowa mix or Mel’s Mix—which should I use?",
      "answer": "Iowa State Extension’s mineral option is equal parts topsoil, organic matter, and coarse sand, or about 70% topsoil and 30% compost. Mel’s Mix is soilless-style. Pick one coherent recipe; don’t stack both into the same box."
    },
    {
      "question": "How much for a spring top-off on a 4×8?",
      "answer": "A 2 in top-off across 32 sq ft is about 5.3 cu ft—roughly four 1.5 cu ft bags or two 3 cu ft bags of compost-heavy mix. You’re refreshing the surface, not rebuilding the full 32 cu ft."
    },
    {
      "question": "Bags or bulk for a 4×8?",
      "answer": "At ~1.2 cu yd you’re near typical bulk break-even. Bags still win when Mel’s Mix vermiculite arrives bagged only, or when the truck can’t reach the yard."
    }
  ],
  "raised-bed-soil-mix-4x4": [
    {
      "question": "How much soil does a 4×4 raised bed need?",
      "answer": "At 12 in deep, 16 cu ft (about 0.59 cu yd)—about 11 bags at 1.5 cu ft, 8 at 2 cu ft, or 6 at 3 cu ft. At 10 in, about 13.3 cu ft (9 / 7 / 5 bags). Use interior dimensions."
    },
    {
      "question": "What’s a good bag-only mix for a patio 4×4?",
      "answer": "Iowa State Extension lists equal parts topsoil, organic matter, and coarse sand, or about 70% topsoil and 30% compost. University of Minnesota Extension describes roughly ½–⅔ topsoil with ⅓–½ compost and warns against compost-only fills."
    },
    {
      "question": "How much for a midseason top-off?",
      "answer": "Two inches over 16 sq ft is about 2.7 cu ft—two 1.5 cu ft compost bags with a little left, or one 3 cu ft bag. No bulk delivery needed."
    },
    {
      "question": "Is 6 inches deep enough for a Square Foot–style 4×4?",
      "answer": "University of Maine Extension notes a 4×4 Square Foot bed at 6 in needs about 8 cu ft of mix. That depth suits the soilless Mel’s Mix approach; herbs on hardscape often run 8–10 in when you want a bit more buffer."
    },
    {
      "question": "Bags or bulk for one 4×4?",
      "answer": "At about half a yard, bags usually win on a single patio bed. Bulk makes sense when you fill several 4×4s the same weekend."
    }
  ],
  "raised-bed-soil-mix-3x6": [
    {
      "question": "How much soil does a 3×6 raised bed need?",
      "answer": "At 12 in deep, 18 cu ft (about 0.67 cu yd)—about 12 bags at 1.5 cu ft, 9 at 2 cu ft, or 6 at 3 cu ft. At 8 in (common against walls), 12 cu ft—8 / 6 / 4 bags."
    },
    {
      "question": "Why choose 3×6 instead of 4×8?",
      "answer": "Clemson HGIC keeps beds about 3–4 ft wide for reach. A 3 ft width works against a wall or balcony rail when you can tend from only one long side. Volume is lower than a 4×8 (18 vs 32 cu ft at 12 in)."
    },
    {
      "question": "Can I use less compost than Iowa’s 30%?",
      "answer": "When amending on-grade soil, Clemson discusses compost nearer 10–20% of total media. That’s a lighter dose than Iowa’s ~30% full-fill recipe. Loosen native soil below a narrow bed and you may buy a thinner lift than the full table."
    },
    {
      "question": "How much for a balcony top-off?",
      "answer": "A 1.5 in refresh over 18 sq ft is about 2.25 cu ft—two 1.5 cu ft compost bags with a scoop left, or one 2 cu ft bag plus a leftover scoop."
    },
    {
      "question": "How deep should a 3×6 be?",
      "answer": "Alabama Extension cites about 6–12 in for drainage and rooting. Against walls or on balconies, 8–10 in is common so splash lines and wet weight stay manageable."
    }
  ],
  "raised-bed-soil-mix-4x12": [
    {
      "question": "How much soil does a 4×12 raised bed need?",
      "answer": "At 12 in deep, 48 cu ft (about 1.78 cu yd)—about 32 bags at 1.5 cu ft, 24 at 2 cu ft, or 16 at 3 cu ft. At 8 in you’re already at 32 cu ft—the same volume as a 12 in 4×8."
    },
    {
      "question": "How do I lasagna-fill a 4×12?",
      "answer": "Oregon State Extension EM 9559 describes cardboard plus alternating greens and browns. A common first-fill split is about 24 cu ft layered organics in the lower half and 24 cu ft finished Iowa-style mix on top. Budget a spring top-off as layers settle."
    },
    {
      "question": "Bags or bulk for a 4×12?",
      "answer": "Near 1.8 cu yd, bulk usually wins if you can stage a driveway pile. University of Minnesota Extension notes cubic-yard bulk is generally cheaper than bags. Bags remain the backup when trucks can’t reach the yard."
    },
    {
      "question": "How much for a spring top-off after lasagna settle?",
      "answer": "A 3 in top-off across 48 sq ft is 12 cu ft (about 0.44 cu yd)—eight 1.5 cu ft bags, six 2 cu ft bags, or four 3 cu ft bags of finished mix."
    },
    {
      "question": "Is a 4×12 harder to build than several shorter beds?",
      "answer": "UMN Extension notes shorter side boards (about 6 ft or less) warp less, and multiple smaller beds help crop rotation. A 4×12 keeps one continuous row but needs more bracing and a bulk soil plan."
    }
  ],
  "how-much-paint-for-a-room": [
    {
      "question": "How many square feet does a gallon of paint cover?",
      "answer": "BEHR says one gallon of BEHR ULTRA or PREMIUM PLUS interior paint and primer covers about 250–400 sq ft per coat. Textured, bare, or big color-change surfaces need more. YardTally defaults to 350, which sits in that range; confirm your can."
    },
    {
      "question": "How much paint do I need for a 12×12 room?",
      "answer": "With 8 ft ceilings, wall area = 2 × (12+12) × 8 = 384 sq ft before openings. After one door and two windows (~50 sq ft), about 334 sq ft remains. At 350 sq ft/gallon, two coats need roughly two gallons of the same tint batch."
    },
    {
      "question": "How much paint for a small bathroom?",
      "answer": "A typical 5×8 ft bath with 8 ft ceilings has about 170–180 sq ft of paintable walls after one door and a small window. At 350 sq ft/gallon, two coats are roughly one gallon; buy a second for color changes or touch-up."
    },
    {
      "question": "Do I include the ceiling?",
      "answer": "Not in the basic four-wall estimate. Ceiling area ≈ length × width; calculate gallons separately with the ceiling product’s coverage if you are painting it."
    },
    {
      "question": "How much do doors and windows subtract?",
      "answer": "YardTally defaults to about 20 sq ft per door and 15 sq ft per window; adjust if your units differ. On small baths, openings remove a large share of wall area."
    },
    {
      "question": "Should I buy extra?",
      "answer": "Rounding up a bit helps with touch-up and sheen matching. Buy continuous wall color from one tint batch, and store leftovers sealed and frost-free."
    }
  ],
  "paver-base-gravel-and-sand-depth": [
    {
      "question": "How deep should paver base gravel be?",
      "answer": "YardTally’s patio planning default is 4 inches of compacted gravel paver base (many DIY worksheets also use about 4–6 inches). That is a calculator assumption, not a universal standard; follow the paver manufacturer sheet. Driveway assemblies need their own depths."
    },
    {
      "question": "How much sand under pavers?",
      "answer": "YardTally’s bedding-sand default is about 1 inch under concrete pavers. Joint sand is additional and much smaller in volume. Do not thicken sand to hide a bad base; confirm the brand’s installation guide."
    },
    {
      "question": "Do I need gravel under a small walkway?",
      "answer": "A proper compacted paver base still matters on soft ground. Skimping is a leading cause of uneven walks. When in doubt, follow the manufacturer detail for that product."
    },
    {
      "question": "How do I convert inches of base to tons?",
      "answer": "First get cubic yards (area × inches÷12 ÷ 27), then ask your yard for tons per yard for that aggregate; densities vary. The gravel calculator helps with volume."
    },
    {
      "question": "What about polymeric sand?",
      "answer": "It is a joint material, not a paver base substitute. Install only when joints, temperature, and activation instructions match the product label."
    }
  ],
  "deck-material-list-12x16": [
    {
      "question": "Is this a 12×16 deck plan or a material list?",
      "answer": "A takeoff starting point for shopping, not construction plans and not a priced BOM. Verify spans with current AWC/DCA tables and the decking brand, and pull permits where required."
    },
    {
      "question": "How many deck boards for a 12×16 deck?",
      "answer": "With YardTally defaults (5.5 in effective width) and boards running 12 ft across a 16 ft width, plan on about 35 twelve-foot boards before waste. Running boards the other way needs about 54 pieces of 12 ft stock."
    },
    {
      "question": "What joist spacing should I use?",
      "answer": "YardTally defaults to 16 inches on-center as a planning assumption for many wood decks, but some decking products require 12 in O.C. Match current span tables and the decking brand; a standards homepage alone is not enough."
    },
    {
      "question": "Does this include railings and stairs?",
      "answer": "No. Add railings, guards, stairs, and landings as separate takeoffs. They can also change boundary joist and blocking needs."
    },
    {
      "question": "How many screws do I need?",
      "answer": "A simple estimate is board linear feet × screws per foot (YardTally defaults to 2). Hidden-clip systems use different counts."
    },
    {
      "question": "Can I build from this list alone?",
      "answer": "Use it for shopping ballparks. Structural design, flashing, and guards need code-compliant details and current span tables."
    }
  ],
  "deck-material-list-16x24": [
    {
      "question": "Is a 16×24 list the same as the 12×16 guide scaled up?",
      "answer": "No. Same takeoff method, different orientation math and a larger footing/beam conversation. Use the dedicated 16×24 numbers rather than multiplying the 12×16 list by area."
    },
    {
      "question": "How many deck boards for a 16×24 deck?",
      "answer": "With YardTally defaults (5.5 in face, 12 ft stock) and boards running the 24 ft direction across a 16 ft width, plan on about 70 boards before waste. Boards the other way need about 106 twelve-foot pieces."
    },
    {
      "question": "How many joists for a 16×24 deck?",
      "answer": "At YardTally’s 16 in on-center planning default, boards along 24 ft imply about 19 field joists (+2 rim). Boards along 16 ft imply about 13 field joists. Verify spacing for your decking brand and current span tables."
    },
    {
      "question": "Does this list include beams, posts, and footings?",
      "answer": "It discusses them with clear assumptions, but beam/post sizing is not a calculator output. Size members from span tables or an engineer, then estimate pier concrete with the Sonotube calculator and Sonotube calculator."
    },
    {
      "question": "How many screws do I need?",
      "answer": "About board linear feet × 2 with YardTally defaults (roughly 1,680 screws for the 70-board orientation). Hidden-clip systems use different counts."
    }
  ],
  "deck-material-list-10x10": [
    {
      "question": "Is this a 10×10 deck plan or a material list?",
      "answer": "A takeoff starting point for shopping, not construction plans and not a priced BOM. Verify spans with current AWC/DCA tables and the decking brand, and pull permits where required."
    },
    {
      "question": "How many deck boards for a 10×10 deck?",
      "answer": "With YardTally defaults (5.5 in effective width, 12 ft stock) on a square, plan on about 22 twelve-foot boards before waste. Board count is the same either orientation with these defaults."
    },
    {
      "question": "How many joists for a 10×10 deck?",
      "answer": "At YardTally’s 16 in on-center planning default, plan about 8 field joists (+2 rim in the tool). Some decking products require 12 in O.C.—match current span tables and the brand."
    },
    {
      "question": "Does this include railings and stairs?",
      "answer": "No. Add railings, guards, stairs, and landings as separate takeoffs. They can also change boundary joist and blocking needs."
    },
    {
      "question": "How many screws do I need?",
      "answer": "About board linear feet × 2 with YardTally defaults (roughly 528 screws for 22 boards × 12 ft). Hidden-clip systems use different counts."
    }
  ],
  "deck-material-list-12x12": [
    {
      "question": "Is this a 12×12 deck plan or a material list?",
      "answer": "A shopping takeoff, not construction plans and not a priced BOM. Verify spans with current AWC/DCA tables and the decking brand."
    },
    {
      "question": "How many deck boards for a 12×12 deck?",
      "answer": "With YardTally defaults (5.5 in face, 12 ft stock) on a square, plan on about 27 twelve-foot boards before waste. One board per row matches the 12 ft stock length."
    },
    {
      "question": "How many joists for a 12×12 deck?",
      "answer": "At 16 in O.C., plan about 10 field joists (+2 rim). Confirm spacing for your decking brand and current span tables; some composites need 12 in O.C."
    },
    {
      "question": "Does this include railings and stairs?",
      "answer": "No. Railings, guards, stairs, and landings are separate takeoffs and can change boundary framing."
    },
    {
      "question": "How many screws do I need?",
      "answer": "About board linear feet × 2 with YardTally defaults (roughly 648 screws for 27 × 12 ft). Hidden-clip systems differ."
    }
  ],
  "deck-material-list-12x20": [
    {
      "question": "Is a 12×20 list the same as a 12×16 scaled up?",
      "answer": "No. Same takeoff method, different orientation math and stock splices on the 20 ft run. Use the dedicated 12×20 numbers rather than multiplying the 12×16 list by area."
    },
    {
      "question": "How many deck boards for a 12×20 deck?",
      "answer": "With YardTally defaults and boards along the longer 20 ft side (covering 12 ft width), plan on about 54 twelve-foot boards before waste. Boards along 12 ft covering 20 ft need about 44 pieces."
    },
    {
      "question": "How many joists for a 12×20 deck?",
      "answer": "Boards along 20 ft imply about 16 field joists at 16 in O.C. (+2 rim). Boards along 12 ft imply about 10 field joists. Verify spacing for your decking brand and current span tables."
    },
    {
      "question": "Does this list include beams, posts, and footings?",
      "answer": "It discusses them with clear assumptions, but beam/post sizing is not a calculator output. Size members from span tables or an engineer, then estimate pier concrete with the Sonotube calculator."
    },
    {
      "question": "How many screws do I need?",
      "answer": "About board linear feet × 2 with YardTally defaults (roughly 1,296 screws for the 54-board primary orientation). Hidden-clip systems use different counts."
    }
  ],
  "deck-material-list-16x16": [
    {
      "question": "Is this a 16×16 deck plan or a material list?",
      "answer": "A takeoff starting point for shopping, not construction plans and not a priced BOM. Verify spans with current AWC/DCA tables and the decking brand."
    },
    {
      "question": "How many deck boards for a 16×16 deck?",
      "answer": "With YardTally defaults (5.5 in face, 12 ft stock) on a square, plan on about 70 twelve-foot boards before waste (35 rows × 2 boards per row)."
    },
    {
      "question": "How many joists for a 16×16 deck?",
      "answer": "At 16 in O.C., plan about 13 field joists (+2 rim). Confirm spacing for your decking brand and current span tables."
    },
    {
      "question": "Why does 16×16 show the same 70 boards as 16×24 primary?",
      "answer": "Both cover a 16 ft width with 35 rows and two 12 ft sticks per row. Joist counts differ because the board-run length is 16 ft vs 24 ft. Don't scale other sizes by area."
    },
    {
      "question": "How many screws do I need?",
      "answer": "About board linear feet × 2 with YardTally defaults (roughly 1,680 screws for 70 × 12 ft). Hidden-clip systems differ."
    }
  ],
  "retaining-wall-blocks-and-base": [
    {
      "question": "Can I use paver base under a retaining wall?",
      "answer": "People often mean compacted gravel in the wall trench when they say paver base. Treat that as wall base, not a patio section; depths differ. See the paver base guide for patio layers, and follow the wall manufacturer for the trench."
    },
    {
      "question": "How many retaining wall blocks do I need?",
      "answer": "Divide wall length by block length and height by block height, multiply, then add waste. Example: 20 ft × 3 ft with 18×6 in face blocks → 84 blocks before waste (about 89 with 5%)."
    },
    {
      "question": "What are typical retaining wall block dimensions?",
      "answer": "Use the face length and height on the pallet tag. Many retail landscape blocks are near 18×6 in on the face (YardTally’s planning default), but always enter your actual block size for course math."
    },
    {
      "question": "How deep should the gravel base be?",
      "answer": "Manufacturer manuals vary. YardTally’s calculator planning default is about 6 in deep × 24 in wide of compacted gravel, not a universal code. Do not copy patio sand-bed depths behind retained soil."
    },
    {
      "question": "When do I need an engineer?",
      "answer": "When the wall exceeds the manufacturer’s gravity-wall chart, carries surcharge (driveway, slope, structure), sits on poor soils, or your building department requires stamped drawings. Local triggers vary; ask them."
    },
    {
      "question": "Do caps count in the face-block total?",
      "answer": "Usually order caps separately by linear feet of wall. Face-block counts cover the stacked courses, not decorative cap units."
    }
  ],
  "topsoil-vs-garden-soil": [
    {
      "question": "Is garden soil the same as topsoil?",
      "answer": "Not reliably. Topsoil emphasizes mineral soil for grading and fill; bagged garden soil is often a compost blend for planting beds. Read ingredients and intended-use statements before swapping them in a recipe."
    },
    {
      "question": "How many cubic yards of topsoil do I need?",
      "answer": "Multiply area by depth in feet, then divide by 27. Example: 100 sq ft at 3 in ≈ 0.93 cu yd. A 4×8 bed filled 12 inches deep needs 32 cu ft (about 1.2 cu yd). Use the topsoil calculator for open areas and the raised bed soil calculator for boxes."
    },
    {
      "question": "Can I use topsoil in pots?",
      "answer": "Heavy mineral topsoil often compacts and drains poorly in containers. Use potting mix for pots unless a specific recipe says otherwise. Save screened topsoil for grade work, lawns, and blending into in-ground beds."
    },
    {
      "question": "Should I put topsoil over existing grass?",
      "answer": "Thick layers can smother turf. For leveling, use thin topdressings after aeration, or kill/remove grass first when installing beds. Do not bury crowns under inches of new soil."
    },
    {
      "question": "When should I buy bulk yards instead of bags?",
      "answer": "Once you need roughly a cubic yard or more and a truck can access the site, bulk screened topsoil is usually cheaper per cubic foot. Under about half a yard, bags are often simpler. Calculate volume first, then compare delivered yard price to bag totals."
    }
  ],
  "how-to-estimate-roofing-shingles": [
    {
      "question": "How do I estimate roofing shingles for a roof?",
      "answer": "Multiply plan length × width by the pitch area factor for roof surface square feet, divide by 100 for squares, add about 10–15% waste, then multiply by bundles per square from the product label. Most common asphalt products use about 3 bundles per square."
    },
    {
      "question": "What is a roofing square vs square feet?",
      "answer": "A roofing square is 100 square feet of roof surface. Both units describe the same area: 13.5 squares equals 1,350 sq ft of roof. IKO and GAF both define a square as 100 sq ft when explaining coverage and how many bundles you need."
    },
    {
      "question": "How many bundles of shingles in a square?",
      "answer": "Typically three bundles per square for many asphalt products. IKO notes specialty shingles can need four or five bundles per square. GAF cites Timberline HDZ at three bundles and Grand Sequoia at five. Always read the wrapper for the product you are buying."
    },
    {
      "question": "How does roof pitch change the shingle order?",
      "answer": "Steeper roofs have more surface on the same footprint. At 6/12 the area factor is about 1.118. At 8/12 it is about 1.202. Skipping the pitch factor under-orders every steep roof. Measure pitch first, then finish the squares and bundle math."
    },
    {
      "question": "How much waste should I add for shingles?",
      "answer": "IKO commonly discusses about 10–15% waste for cuts, hips, and valleys. GAF notes up to about 10% overage as a planning figure for many jobs. Simple gables can land near the low end. Cut-heavy roofs need more. Order starter and ridge separately."
    }
  ],
  "concrete-slab-thickness": [
    {
      "question": "What is the standard thickness for a concrete slab?",
      "answer": "For many residential patios and sidewalks, plan on about 4 inches. IRMCA\u2019s residential exterior flatwork guide sets a 4-inch minimum and 5 inches where delivery vehicles or other heavy loads are expected. QUIKRETE\u2019s Crack Resistant mix instructions also say sidewalks and patios should be at least 4 inches thick. Confirm vehicle slabs and structural work with local code."
    },
    {
      "question": "How many yards of concrete for a 30\u00d740 slab at 4 inches?",
      "answer": "About 400 cu ft or 14.82 cu yd before waste (30 \u00d7 40 \u00d7 4\u00f712). With YardTally\u2019s 10% waste factor that is about 16.3 cu yd\u2014ready-mix territory. Bag counts at that size are a planning check only; use the concrete calculator for other footprints."
    },
    {
      "question": "Does a 4-inch concrete slab need rebar?",
      "answer": "It depends on drawings, loads, and local rules. Some fiber-reinforced bagged mixes (such as QUIKRETE Crack Resistant) are marketed to reduce the need for wire mesh in typical slab-on-grade work when used as directed. That is not a blanket pass for every pour. If plans call for a rebar mat, estimate linear feet with the rebar calculator and follow the detail."
    },
    {
      "question": "How much concrete for a 12\u00d712 slab at 4 inches?",
      "answer": "About 48 cu ft or 1.78 cu yd before waste. With 10% waste, YardTally shows about 1.96 cu yd\u201489 of the 80 lb bags or 118 of the 60 lb bags at 0.60 / 0.45 cu ft yields. Run the concrete calculator for live numbers on your thickness."
    },
    {
      "question": "How much concrete for a 20\u00d720 slab at 4 inches?",
      "answer": "About 133.3 cu ft or 4.94 cu yd before waste. With 10% waste, plan on roughly 5.43 cu yd\u2014245 of the 80 lb bags at standard yields. Most crews order ready-mix at that volume if a truck can reach the pad."
    },
  ],
  "how-much-concrete-do-i-need": [
    {
      "question": "How much will 1 yard of concrete cover?",
      "answer": "About 81 sq ft at 4 inches thick, about 65 sq ft at 5 inches, and about 54 sq ft at 6 inches, for a flat even pour (27 cu ft \u00f7 thickness in feet). Add waste for uneven subgrade and form bulge. Thickened edges and steps need extra volume beyond that coverage rule."
    },
    {
      "question": "How much does 3 yards of concrete cover at 4 inches?",
      "answer": "About 243 sq ft (3 \u00d7 81). That is roughly a 12\u00d720 or 15\u00d716 rectangle before waste. Three yards is usually a ready-mix order; bag math is on the order of 135 of the 80 lb bags before contingency using a 0.60 cu ft yield."
    },
    {
      "question": "Should I buy bags or order ready-mix?",
      "answer": "Bags suit small pads and repairs. When the pour approaches or exceeds about one cubic yard\u2014or you need a continuous pour\u2014ready-mix usually wins on labor if the truck can access the site. Call about short-load fees before you assume a truck is cheaper."
    },
    {
      "question": "How do I convert yards to bags of concrete?",
      "answer": "Multiply yards by 27 for cubic feet, add waste, then divide by bag yield. QUIKRETE 1101 planning yields are about 0.60 cu ft per 80 lb bag and 0.45 per 60 lb bag. For the full chart, use the how many bags of concrete guide; this page focuses on coverage and yards."
    },
    {
      "question": "Which calculator should I use?",
      "answer": "Use the slab concrete calculator for rectangles and steps, the post hole calculator for dug fence holes, and the Sonotube calculator for cardboard pier forms. Same yields; different shapes."
    },
  ],
  "sonotube-footing-and-depth": [
    {
      "question": "Do I need a footing under a Sonotube?",
      "answer": "Often the concrete pier inside the tube is the footing, so you do not automatically pour a separate pad underneath. Weak soils, large loads, or local details may still require a wider bell or pad. Check the permit and soil bearing\u2014not forum defaults."
    },
    {
      "question": "How deep should a Sonotube be set?",
      "answer": "Deep enough that the bottom of the concrete meets local frost and footing depth rules. QUIKRETE\u2019s deck footing guidance says footings typically must extend below the frost line. The cardboard tube length follows the hole; it does not set the legal depth."
    },
    {
      "question": "How many bags of concrete for a 4-foot Sonotube?",
      "answer": "A 12-inch \u00d7 4 ft tube is about 3.14 cu ft before waste\u2014plan on six 80 lb bags (about eight 60 lb bags after YardTally\u2019s 5% waste factor). An 8-inch \u00d7 4 ft tube needs about three 80 lb bags after waste; a 10-inch needs about four. Multiply by pier count."
    },
    {
      "question": "Do I need rebar in a Sonotube?",
      "answer": "Follow the drawings and local rules. QUIKRETE shows using a piece of rebar or a shovel to consolidate the pour and remove air pockets\u2014that is placement, not a full cage design. If the plan calls for vertical bars or dowels, install what is specified."
    },
    {
      "question": "Is a Sonotube the same as a fence post hole?",
      "answer": "No. Sonotubes are cardboard forms for round piers. Dug fence holes without a tube use the post hole calculator and fence post guide. Different defaults, depths, and hardware details."
    },
  ],
  "lumber-weight-chart": [
    {
      "question": "How much does a 2×4 weigh per foot?",
      "answer": "About 1.05 lb/ft for kiln-dried SPF using the dressed 1½ × 3½ in section and Wood Handbook density (~28.7 lb/cu ft). Douglas fir-larch KD is about 1.22 lb/ft; southern pine KD about 1.30 lb/ft. Wet treated southern pine can approach ~1.9 lb/ft."
    },
    {
      "question": "How much does a 2×4×8 weigh?",
      "answer": "Roughly 8.4 lb for kiln-dried SPF, about 9.8 lb for Douglas fir-larch KD, and about 10.4 lb for southern pine KD. Green or wet pressure-treated southern pine of the same size can land near 15 lb. These are planning estimates—moisture moves the number."
    },
    {
      "question": "Why is pressure-treated lumber heavier?",
      "answer": "Treating solutions add water and chemicals. Fresh PT southern pine often behaves closer to green density (~53 lb/cu ft in the Wood Handbook for loblolly-class stock) than to kiln-dried framing. It lightens as it dries, but truck-day weight is what matters for load-out."
    },
    {
      "question": "Do I use nominal or actual size for weight?",
      "answer": "Actual (dressed) size. A 2×4 is 1½ × 3½ in, not 2 × 4. Board-foot pricing still uses nominal dimensions. Mixing the two is the usual source of “my weight chart doesn’t match the calculator” complaints."
    },
    {
      "question": "Where can I calculate a custom stick list?",
      "answer": "Use the lumber calculator (board feet and weight on the same page). Pick a species/condition preset or enter a custom density, then enter thickness, width, length, and piece count."
    },
  ],
  "concrete-for-12x12-slab": [
  {
    "question": "How much concrete do I need for a 12\u00d712 slab at 4 inches?",
    "answer": "About 48 cu ft or 1.78 cu yd before waste. With a 10% waste factor (YardTally default), that is 52.8 cu ft\u2014roughly 89 bags of 80 lb mix or 118 bags of 60 lb mix at standard 0.60 and 0.45 cu ft yields."
  },
  {
    "question": "How much for a 12\u00d712 slab at 6 inches?",
    "answer": "About 72 cu ft or 2.67 cu yd before waste. With 10% waste (79.2 cu ft), expect roughly 132 bags of 80 lb mix or 176 bags of 60 lb mix. At that size, ready-mix is often more practical if a truck can reach the pad."
  },
  {
    "question": "How much does a 12\u00d712 concrete slab cost?",
    "answer": "Use labeled planning bands only: materials-only often near $2.50\u2013$4.50 per sq ft (~$360\u2013$650 for 144 sq ft) and installed quotes commonly about $7\u2013$13 per sq ft (~$1,000\u2013$1,870). These are not bids\u2014paste your plant and contractor quotes into the concrete slab cost calculator."
  },
  {
    "question": "Does the slab volume include the gravel base?",
    "answer": "No. Concrete volume is only the slab thickness. Compacted gravel or crushed-stone base is a separate order. Estimate it with a gravel calculator using base depth, not slab thickness, and compact the base in lifts before you form and pour the pad."
  }
],
  "concrete-for-20x20-slab": [
  {
    "question": "How much concrete do I need for a 20\u00d720 slab at 4 inches?",
    "answer": "About 133.3 cu ft or 4.94 cu yd before waste. With 10% waste (146.67 cu ft), plan on roughly 245 bags of 80 lb mix or 326 bags of 60 lb mix\u2014or about 5.43 cu yd of ready-mix. Most crews use a truck at this size."
  },
  {
    "question": "How much for a 20\u00d720 slab at 6 inches?",
    "answer": "About 200 cu ft or 7.41 cu yd before waste. With 10% waste (220 cu ft), expect roughly 367 bags of 80 lb mix or 489 bags of 60 lb mix\u2014about 8.15 cu yd ready-mix after waste."
  },
  {
    "question": "How much does a 20\u00d720 concrete slab cost?",
    "answer": "Labeled planning bands only: materials-only often near $2.50\u2013$4.50 per sq ft (~$1,000\u2013$1,800 for 400 sq ft) and installed quotes commonly about $7\u2013$13 per sq ft (~$2,800\u2013$5,200). Not bids\u2014use the slab cost calculator with your plant and contractor numbers."
  },
  {
    "question": "Should I bag a 20\u00d720 slab?",
    "answer": "Usually no if a truck can reach the pad. You\u2019re past five cubic yards with waste at 4 inches\u2014continuous placement matters. Compare short-load/pump fees against bag labor before you decide."
  }
],
  "concrete-for-12x20-slab": [
  {
    "question": "How much concrete do I need for a 12\u00d720 slab at 4 inches?",
    "answer": "About 80 cu ft or 2.96 cu yd before waste. With 10% waste (88 cu ft), plan on roughly 147 bags of 80 lb mix or 196 bags of 60 lb mix\u2014or about 3.26 cu yd of ready-mix."
  },
  {
    "question": "How much for a 12\u00d720 slab at 6 inches?",
    "answer": "About 120 cu ft or 4.44 cu yd before waste. With 10% waste (132 cu ft), expect roughly 220 bags of 80 lb mix or 294 bags of 60 lb mix\u2014about 4.89 cu yd ready-mix after waste."
  },
  {
    "question": "How much does a 12\u00d720 concrete slab cost?",
    "answer": "Labeled planning bands only: materials-only often near $2.50\u2013$4.50 per sq ft (~$600\u2013$1,080 for 240 sq ft) and installed quotes commonly about $7\u2013$13 per sq ft (~$1,680\u2013$3,120). Paste real quotes into the concrete slab cost calculator."
  },
  {
    "question": "Is a 12\u00d720 slab better as bags or ready-mix?",
    "answer": "With waste you\u2019re past three cubic yards at 4 inches\u2014ready-mix usually wins if a truck or pump can reach. Compare short-load fees to bag labor before you decide."
  }
],
  "paint-for-12x12-room": [
  {
    "question": "How much paint for a 12\u00d712 room with 8 ft ceilings?",
    "answer": "About 334 sq ft of paintable wall after one door and two windows. At 350 sq ft/gal that\u2019s roughly 0.95 gal for one coat or 1.91 gal for two coats\u2014buy two gallons of the same tint. Ceiling is 144 sq ft (~0.41 / 0.82 gal) as a separate line."
  },
  {
    "question": "How many gallons for two coats in a 12\u00d712 bedroom?",
    "answer": "About 1.91 gallons of wall paint at 350 sq ft/gal on 334 sq ft paintable. Round up to two gallons from one batch. Use ~2.2\u20132.7 gallons if coverage is closer to 250\u2013300 sq ft/gal."
  },
  {
    "question": "Does one gallon cover a 12\u00d712 room?",
    "answer": "One gallon can cover one coat on ~334 sq ft at 350 sq ft/gal, but two coats need about two gallons. Texture, primer needs, and color changes can push you higher\u2014read the can."
  },
  {
    "question": "Should I include the ceiling in the wall gallons?",
    "answer": "No. Calculate ceiling as length \u00d7 width with the ceiling product\u2019s coverage. Mixing ceiling into wall math under-orders walls or over-orders the wrong sheen."
  }
],
  "paint-for-12x14-room": [
  {
    "question": "How much paint for a 12\u00d714 room with 8 ft ceilings?",
    "answer": "About 366 sq ft of paintable wall after one door and two windows. At 350 sq ft/gal that\u2019s roughly 1.05 gal for one coat or 2.09 gal for two coats. Ceiling is 168 sq ft (~0.48 / 0.96 gal) separately."
  },
  {
    "question": "How many gallons for two coats in a 12\u00d714 bedroom?",
    "answer": "About 2.09 gallons of wall paint at 350 sq ft/gal. Buy two gallons plus a quart, or three gallons from one tint batch for touch-up. At 300 sq ft/gal, two coats need about 2.44 gallons."
  },
  {
    "question": "Is the 12\u00d714 example the paint calculator default?",
    "answer": "Yes\u2014YardTally\u2019s paint calculator default room is a 14\u00d712\u00d78 layout with the same wall math (416 sq ft before openings). Change openings or coverage and the totals update with the same formula."
  },
  {
    "question": "How much ceiling paint for a 12\u00d714 room?",
    "answer": "168 sq ft. At 350 sq ft/gal that\u2019s about 0.48 gal for one coat or 0.96 gal for two\u2014usually one gallon of ceiling paint covers two smooth coats with a little spare."
  }
],
  "how-many-sq-ft-10-yards-concrete": [
  {
    "question": "How many square feet will 10 yards of concrete cover at 4 inches?",
    "answer": "About 810 sq ft at a uniform 4-inch thickness with 0% waste. Formula: 10 \u00d7 27 \u00f7 (4\u00f712) = 810. Add waste when you order for a real pad."
  },
  {
    "question": "How many sq ft does 10 yards cover at 6 inches?",
    "answer": "About 540 sq ft. At 3 inches it\u2019s 1,080 sq ft; at 8 inches, 405; at 12 inches, 270."
  },
  {
    "question": "What is the formula for 10 yards of concrete coverage?",
    "answer": "Sq ft = 10 \u00d7 27 \u00f7 (thickness_inches \u00f7 12), which simplifies to 270 \u00f7 (t/12) or 3,240 \u00f7 thickness_inches."
  },
  {
    "question": "Is this the same as the \u201chow much concrete do I need\u201d guide?",
    "answer": "No. That guide owns 1-yard / 3-yard coverage and bags-vs-truck planning. This page owns the 10-yards \u2192 square-feet table. Use the concrete calculator when you already know length \u00d7 width \u00d7 thickness."
  }
],
  "pressure-treated-lumber-weight": [
  {
    "question": "How much does a pressure-treated 2\u00d74 weigh?",
    "answer": "Wet PT planning weight is about 1.93 lb per foot\u2014roughly 15.5 lb for an 8-footer, 19.3 lb for 10 ft, 23.2 lb for 12 ft, and 30.9 lb for 16 ft at ~53 lb/cu ft. Dried mid-band (~37.5 pcf) is about 1.37 lb/ft (~11 lb for an 8-footer)."
  },
  {
    "question": "How much does a pressure-treated 6\u00d76 weigh?",
    "answer": "Wet PT ~11.13 lb/ft\u2014about 89 lb for an 8-footer, 111 lb for 10 ft, 134 lb for 12 ft, and 178 lb for 16 ft. Dried mid-band is ~7.88 lb/ft (~63 lb \u00d7 8 ft). Planning estimates from Wood Handbook densities."
  },
  {
    "question": "Why is wet PT heavier than dry?",
    "answer": "Fresh treated lumber holds more water (and preservative solution). Green southern pine handbook densities near ~53 lb/cu ft; KD southern pine planning densities sit near the mid-30s to ~40. Weight drops as the stick seasons."
  },
  {
    "question": "Is this the same as the lumber weight chart?",
    "answer": "No. The lumber weight chart owns general softwood species (SPF, Doug fir, southern pine KD). This page owns pressure-treated wet vs dry tables including 6\u00d76. Use the lumber calculator for mixed lengths."
  }
],
  "sonotube-bell-spread-footing": [
  {
    "question": "How much extra concrete does a Sonotube bell add?",
    "answer": "Model the flare as a frustum: V = (\u03c0h/3)(R\u00b2 + Rr + r\u00b2). Example geometry only: a 12\u2033 tube with a 24\u2033-diameter \u00d7 12\u2033-tall bell adds about 1.83 cu ft per pier before waste. Enter your plan\u2019s dimensions in the Sonotube calculator\u2014do not treat the example as a required size."
  },
  {
    "question": "Do I need a Bigfoot or bell under every Sonotube?",
    "answer": "No. Often the poured pier inside the tube is the footing when diameter and depth meet the permit. Weak soils, large tributary loads, or local details may still require a wider base. Check the permit and soil bearing\u2014not forum defaults."
  },
  {
    "question": "Does a bell footing stop frost heave?",
    "answer": "No. Frost protection depends on footing depth below the local frost line (and minimum code depth), not on whether the base is flared. Confirm depth with your AHJ\u2019s Table R301.2 entry."
  },
  {
    "question": "Which calculator should I use for bell volume?",
    "answer": "Use the Sonotube concrete calculator with base type set to bell or pad. For pier count from deck size, start with the deck footing calculator. Rectangular strip footings use the concrete footing calculator instead."
  }
],
};
