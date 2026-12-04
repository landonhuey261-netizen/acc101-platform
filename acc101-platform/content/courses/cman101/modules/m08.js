// cman101 - Module 8: Foundations & Structural Systems Overview
module.exports = {
  "number": 8,
  "slug": "foundations-and-structural-systems-overview",
  "title": "Foundations & Structural Systems Overview",
  "estTime": "3-4 hours",
  "objectives": [
    "Explain how foundations transfer building loads to the soil.",
    "Distinguish shallow foundations (spread footings, slabs) from deep foundations (piles, piers).",
    "Describe the main structural systems: wood frame, steel frame, concrete frame, and masonry bearing wall.",
    "Trace a load path from roof to soil in plain language.",
    "Explain why soil investigation precedes foundation design."
  ],
  "sections": [
    {
      "heading": "What foundations do",
      "html": "<p>A foundation has one job: collect the building's loads — weight, wind, snow, and occupancy — and spread them into the soil at pressures the soil can safely carry. Soil is weaker than concrete or steel, so foundations widen the contact area until pressure drops to an allowable level. A foundation that is too small settles unevenly, cracking walls and jamming doors throughout the building above.</p>\n<p>Foundations also resist uplift, sliding, frost heave, and water. Footings sit below frost depth in cold climates so freezing soil cannot lift them. Drainage and waterproofing keep water from weakening soil or entering basements. The manager's concern is sequence and verification: excavation to correct depth, bearing soil confirmed, reinforcement placed and inspected before concrete covers it.</p>"
    },
    {
      "heading": "Shallow foundations",
      "html": "<p>Shallow foundations bear near the surface on competent soil. Spread footings widen under walls and columns. Slab-on-grade foundations combine floor and footing in one pour, common for houses and warehouses. Mat or raft foundations spread load over the whole footprint when soil is weak or loads are heavy. Shallow systems are economical when soil near the surface can carry the building.</p>\n<p>Each shallow type has management implications. Slabs demand precise grading, vapor barriers, and under-slab utility coordination because everything under the slab becomes inaccessible after the pour. Footings demand excavation inspection and formwork checks. The manager sequences utility rough-in, inspection, and pour as one tightly coordinated operation.</p>"
    },
    {
      "heading": "Deep foundations",
      "html": "<p>When surface soil is weak, compressible, or variable, deep foundations carry loads down to stronger strata. Piles are driven or drilled columns of steel, concrete, or timber; piers and caissons are larger drilled shafts, sometimes belled at the bottom. Pile caps and grade beams tie deep elements together and distribute building loads into them.</p>\n<p>Deep work changes the site: heavy rigs, vibration or spoil management, load testing, and specialized inspection. Managers verify pile locations, depths, and test results meticulously because deep elements are buried forever once caps are cast. A mislocated pile discovered late can require redesign of the cap — an expensive lesson in layout discipline.</p>"
    },
    {
      "heading": "Structural systems above ground",
      "html": "<p>Above the foundation, buildings stand through structural systems. Wood frame uses studs, joists, and trusses for houses and small buildings. Steel frame uses columns and beams for long spans and tall buildings, with decks and connections completing the system. Concrete frame casts columns, beams, and slabs monolithically or assembles precast pieces. Masonry bearing walls carry loads in the walls themselves, common in low-rise schools and warehouses.</p>\n<p>Every system must also resist lateral loads — wind and earthquake forces that push sideways. Braced frames, shear walls, and moment frames provide that resistance, and floor and roof diaphragms tie the building together. Managers need not design these systems, but must recognize their elements on drawings and protect their connections during construction.</p>"
    },
    {
      "heading": "Load paths and soil investigation",
      "html": "<p>A load path is the chain by which forces travel to the ground: roof to trusses, trusses to walls, walls to footings, footings to soil. Every link must exist and connect. Cutting a joist for a duct or removing a bearing wall without support breaks the chain, which is why structural changes require engineering review, never field improvisation.</p>\n<p>Soil investigation — borings and laboratory tests by geotechnical engineers — tells designers what the ground can carry and where groundwater sits. Foundation type, depth, and size all flow from that report. Managers read the geotechnical report before bidding excavation, because rock, water, or contaminated soil discovered mid-dig becomes a delay and a claim.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "spread footing",
      "def": "a widened concrete base under a wall or column that spreads load over more soil"
    },
    {
      "term": "slab-on-grade",
      "def": "a concrete slab cast on prepared ground serving as both floor and foundation"
    },
    {
      "term": "pile",
      "def": "a deep foundation element driven or drilled to carry loads to stronger soil or rock"
    },
    {
      "term": "load path",
      "def": "the continuous chain of elements carrying forces from the building into the soil"
    },
    {
      "term": "bearing capacity",
      "def": "the pressure soil can safely support without excessive settlement"
    },
    {
      "term": "geotechnical report",
      "def": "the soil investigation documenting subsurface conditions and foundation recommendations"
    },
    {
      "term": "diaphragm",
      "def": "a floor or roof plane that ties the structure together and transfers lateral loads"
    }
  ],
  "video": {
    "title": "The Types of Footings and Foundations Explained Insights of a Structural Engineer",
    "embedUrl": "https://www.youtube.com/embed/4YGfI0Pdpng",
    "note": "Watch for how soil type drives the choice between shallow footings and deep piles.",
    "more": [
      {
        "title": "How to Read Footing and Column Layout Plan | Structural Drawing Reading for Site Engineers",
        "embedUrl": "https://www.youtube.com/embed/bCf4br89Gjo",
        "note": "Connect the foundation types to the footing schedules and grid lines you will read in CMAN 102."
      },
      {
        "title": "Types of Foundation || Foundation Engineering",
        "embedUrl": "https://www.youtube.com/embed/AFLuAKGhanw",
        "note": "Review friction versus end-bearing piles for the deep foundation section."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> A column carries 60,000 lb. Soil allowable bearing is 2,000 lb per square foot. Compute the minimum footing area, then give a square footing size that satisfies it.</p>",
      "solution": "<p><strong>Step 1:</strong> Required area = 60,000 ÷ 2,000 = <strong>30 square feet</strong>. <strong>Step 2:</strong> A square footing needs side √30 ≈ 5.48 ft, so use <strong>5.5 ft × 5.5 ft</strong> (30.25 sq ft) or larger. Real design adds footing weight and safety factors; this is the concept check.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Trace the load path for snow on a wood-frame house roof, naming each link to the soil.</p>",
      "solution": "<p><strong>Answer:</strong> Snow loads the roof deck and trusses; trusses bear on wall top plates; studs carry load to the bottom plate and floor system; foundation walls carry it to strip footings; footings spread it into the soil. Every link must connect for the path to work.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A wall footing is 2 ft wide and carries 3,000 lb per linear foot. Compute the soil pressure under the footing.</p>",
      "solution": "<p><strong>Answer:</strong> Pressure = load ÷ width = 3,000 ÷ 2 = <strong>1,500 lb per square foot</strong>. Compare with allowable bearing: if soil allows 2,000 psf, the footing is adequate on pressure; if soil allows only 1,200 psf, the footing must widen.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Explain when a designer chooses piles instead of spread footings, giving two soil-related reasons.</p>",
      "solution": "<p><strong>Answer:</strong> Piles are chosen when surface soil is too weak or compressible to carry loads without excessive settlement, or when a weak layer overlies strong strata at depth that piles can reach. High water, variable soils, or heavy loads can also push the decision deep.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> A slab-on-grade warehouse floor is 100 ft by 60 ft. Compute its area and the concrete volume at 6 inches (0.5 ft) thick, in cubic yards.</p>",
      "solution": "<p><strong>Step 1:</strong> Area = 100 × 60 = <strong>6,000 sq ft</strong>. <strong>Step 2:</strong> Volume = 6,000 × 0.5 = 3,000 cubic feet; ÷ 27 ≈ <strong>111.1 CY</strong> before waste. Under-slab utilities and inspections must finish before this pour.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> A carpenter wants to cut a floor joist to pass a duct. State the correct management response and why.</p>",
      "solution": "<p><strong>Answer:</strong> Stop and route the question for engineering review. Joists are load-path links; cutting one without designed reinforcement can overstress neighbors and fail inspection. Approved details — such as framed openings or rerouted ducts — keep the chain intact.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What is the primary job of a foundation?",
      "choices": [
        "To spread building loads into soil at safe pressures",
        "To insulate the building",
        "To provide finished flooring",
        "To store materials"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Foundations collect loads and distribute them over enough soil area to prevent excessive settlement."
    },
    {
      "q": "A column load is 40,000 lb and allowable bearing is 2,000 psf. Minimum footing area is:",
      "choices": [
        "10 sq ft",
        "20 sq ft",
        "40 sq ft",
        "80 sq ft"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 40,000 ÷ 2,000 = 20 square feet of bearing area required."
    },
    {
      "q": "Which is a deep foundation?",
      "choices": [
        "Slab-on-grade",
        "Spread footing",
        "Drilled pier",
        "Mat foundation"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Piers and piles carry loads to deeper strong strata; slabs, spread footings, and mats bear near the surface."
    },
    {
      "q": "A 2-ft-wide footing carries 4,000 lb per linear foot. Soil pressure is:",
      "choices": [
        "8,000 psf",
        "1,000 psf",
        "4,000 psf",
        "2,000 psf"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 4,000 ÷ 2 = 2,000 pounds per square foot."
    },
    {
      "q": "What does a geotechnical report provide?",
      "choices": [
        "Soil conditions and foundation recommendations",
        "Paint colors",
        "Bid prices",
        "Furniture layouts"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Borings and tests establish bearing, groundwater, and foundation guidance before design and bidding."
    },
    {
      "q": "A 50 ft by 40 ft slab, 0.5 ft thick, needs how many cubic yards (exact)?",
      "choices": [
        "1,000 CY",
        "37.0 CY",
        "74.1 CY",
        "100 CY"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Volume = 50 × 40 × 0.5 = 1,000 cubic feet; 1,000 ÷ 27 ≈ 37.0 cubic yards."
    },
    {
      "q": "Why must joists not be cut without engineering review?",
      "choices": [
        "Joists are decorative",
        "Inspectors dislike ducts",
        "Cutting breaks the load path and can overstress the structure",
        "Joists carry no load"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Structural members form a continuous load path; unauthorized cuts interrupt it and risk failure."
    },
    {
      "q": "Footings are placed below frost depth mainly to prevent:",
      "choices": [
        "Waterproofing failure",
        "Termite damage",
        "Paint peeling",
        "Frost heave lifting the foundation"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Freezing soil expands and can heave shallow footings; bearing below frost depth avoids that movement."
    }
  ],
  "studyGuide": "<h3>Foundations & Structural Systems Overview — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Foundations spread loads to soil at safe pressure: area = load ÷ allowable bearing. Shallow systems (spread footings, slabs, mats) suit competent surface soil; piles and piers reach deep strength. Load paths must stay continuous from roof to soil, and geotechnical reports guide every foundation decision.</p>\n<p><strong>Self-check:</strong> Size a footing from load and bearing, and trace a roof load to the soil. If you can do both, you have this module.</p>\n<p><strong>Key-term check:</strong> Define each term without looking — spread footing, slab-on-grade, pile, load path, bearing capacity, geotechnical report, diaphragm — then connect one term to an assignment problem and explain the connection aloud in plain language. Redo one computation from the assignment from memory and verify each step before moving on.</p>"
};
