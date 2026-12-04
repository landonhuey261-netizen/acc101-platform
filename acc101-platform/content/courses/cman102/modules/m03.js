// cman102 - Module 3: Structural & Civil Drawings
module.exports = {
  "number": 3,
  "slug": "structural-and-civil-drawings",
  "title": "Structural & Civil Drawings",
  "estTime": "3-4 hours",
  "objectives": [
    "Read foundation plans, footing schedules, and framing plans.",
    "Interpret structural notes, typical details, and reinforcement callouts at a manager's level.",
    "Read civil site, grading, and utility drawings for elevations and slopes.",
    "Compute footing concrete and excavation quantities from structural dimensions.",
    "Explain how structural and civil drawings coordinate with architectural grids."
  ],
  "sections": [
    {
      "heading": "Foundation plans and schedules",
      "html": "<p>The foundation plan shows footings, piers, grade beams, and foundation walls located on the project grids. Footing marks such as F1 and F2 refer to a footing schedule listing size, thickness, and reinforcement for each type. Column marks tie to a column schedule. Reading the plan with its schedules together converts marks into buildable, orderable elements.</p>\n<p>General notes govern the whole structural set: concrete strengths, reinforcement grades, cover requirements, and inspection duties. Managers read notes before plans, because notes define the rules every detail follows. A footing poured to plan dimensions with the wrong concrete strength still fails its purpose.</p>"
    },
    {
      "heading": "Framing plans and structural details",
      "html": "<p>Framing plans show beams, joists, trusses, decks, and bracing at each level, with member marks referencing schedules or steel designations. Sections and details enlarge connections: bearing conditions, anchorage, reinforcement laps, and embed locations. The manager's task is verification — confirming member sizes, spans, and connection details match across plan, schedule, and detail before fabrication.</p>\n<p>Steel designations carry information: a W18x35 weighs 35 pounds per foot, letting managers check takeoff weights quickly. Wood and concrete members carry sizes and spacing similarly. Recognizing designations turns framing plans into quantities without guesswork.</p>"
    },
    {
      "heading": "Civil drawings: site, grading, utilities",
      "html": "<p>Civil drawings shape the land. The site plan locates the building, parking, and drives. Grading plans use contour lines and spot elevations to show existing and proposed ground, directing water away from the building. Utility plans route water, sewer, storm, and electrical services with sizes, slopes, and invert elevations — the inside-bottom elevation that governs gravity flow.</p>\n<p>Slope arithmetic is the civil reader's core skill. A pipe falling 1 foot over 100 feet slopes at 1 percent. Managers verify slopes and inverts because a sewer laid flat or backward fails expensively after burial. Erosion control and paving details complete the civil package.</p>"
    },
    {
      "heading": "Elevations, datums, and benchmarks",
      "html": "<p>Civil and structural drawings speak in elevations: finished floor elevation, top of footing, invert elevations, all tied to a datum and site benchmarks. Architectural dimensions use relative heights; civil elevations use absolute values from the survey. Managers reconcile the two systems at the building line, confirming finished floor sits correctly above surrounding grades and utility inverts.</p>\n<p>Elevation errors compound silently. A footing cast 6 inches high shifts every floor, stair, and utility connection above it. Managers check benchmark ties, form elevations, and pour-day grades with the same rigor as plan dimensions.</p>"
    },
    {
      "heading": "Coordination across disciplines",
      "html": "<p>Structural and civil drawings share grids and datums with architecture by design. Column grids align with wall layouts; foundation steps follow grade changes; utility penetrations pass through foundations at sleeved locations shown on structural details. Coordination failures appear as beams through ducts, footings over utilities, and doors swinging into grade beams.</p>\n<p>Managers overlay disciplines mentally and on paper, hunting interferences before excavation. Sleeves, embeds, and blockouts are placed from coordinated drawings, never improvised in formwork. The cheapest coordination meeting is the one held before concrete arrives.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "footing schedule",
      "def": "a table listing size, thickness, and reinforcement for each footing mark"
    },
    {
      "term": "framing plan",
      "def": "a plan showing beams, joists, trusses, and bracing at a given level"
    },
    {
      "term": "invert elevation",
      "def": "the elevation of the inside bottom of a pipe, governing gravity flow"
    },
    {
      "term": "contour line",
      "def": "a line connecting points of equal ground elevation on a grading plan"
    },
    {
      "term": "datum",
      "def": "the reference elevation from which all project elevations are measured"
    },
    {
      "term": "sleeve",
      "def": "a formed opening through concrete for a future pipe or conduit"
    },
    {
      "term": "cover",
      "def": "the concrete thickness protecting reinforcement from exposure and fire"
    }
  ],
  "video": {
    "title": "How to Read Footing and Column Layout Plan | Structural Drawing Reading for Site Engineers",
    "embedUrl": "https://www.youtube.com/embed/bCf4br89Gjo",
    "note": "Watch the order of reading: general notes first, then grids, schedules, and sections.",
    "more": [
      {
        "title": "The Types of Footings and Foundations Explained Insights of a Structural Engineer",
        "embedUrl": "https://www.youtube.com/embed/4YGfI0Pdpng",
        "note": "Connect footing schedule entries to the foundation types they represent."
      },
      {
        "title": "Education Series | Earthwork Cut Fill",
        "embedUrl": "https://www.youtube.com/embed/CLLWkjrDD9k",
        "note": "See how grading quantities follow from the elevations civil drawings establish."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Footing F1 is 6 ft by 6 ft by 1.5 ft thick. Compute concrete per footing and for 8 identical footings, in cubic yards.</p>",
      "solution": "<p><strong>Step 1:</strong> Each = 6 × 6 × 1.5 = 54 cu ft = <strong>2 CY</strong>. <strong>Step 2:</strong> Eight footings = 8 × 2 = <strong>16 CY</strong> before waste.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> A sewer runs 120 ft with 1.2 ft of fall. Compute the slope percent and the fall per 10 ft.</p>",
      "solution": "<p><strong>Step 1:</strong> Slope = 1.2 ÷ 120 = 0.01 = <strong>1%</strong>. <strong>Step 2:</strong> Fall per 10 ft = 10 × 0.01 = <strong>0.1 ft</strong> (about 1.2 inches).</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A W18x35 beam is 24 ft long. Compute its weight, then the total for 5 beams.</p>",
      "solution": "<p><strong>Step 1:</strong> Each = 35 lb/ft × 24 ft = <strong>840 lb</strong>. <strong>Step 2:</strong> Five beams = 5 × 840 = <strong>4,200 lb</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Finished floor elevation is 102.50 and top of footing is 98.00. Compute the vertical distance between them.</p>",
      "solution": "<p><strong>Answer:</strong> 102.50 − 98.00 = <strong>4.50 ft</strong>. Foundation wall height and backfill quantities derive from such elevation differences.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Excavation for a footing trench is 40 ft long, 3 ft wide, 4 ft deep. Compute cubic yards of excavation.</p>",
      "solution": "<p><strong>Answer:</strong> Volume = 40 × 3 × 4 = 480 cu ft; ÷ 27 ≈ <strong>17.8 CY</strong>. Working space and swell factors would increase hauling quantities in practice.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Explain why structural general notes are read before the foundation plan.</p>",
      "solution": "<p><strong>Answer:</strong> Notes set concrete strengths, reinforcement rules, cover, and inspection duties that every plan and detail assumes. Reading plans first risks pricing and building to dimensions while missing governing material and quality rules.</p>"
    }
  ],
  "quiz": [
    {
      "q": "On structural drawings, footing mark F2 is defined in:",
      "choices": [
        "The door schedule",
        "The footing schedule",
        "The finish schedule",
        "The civil survey"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Schedules convert marks into sizes, thicknesses, and reinforcement."
    },
    {
      "q": "A footing 5×5×1 ft contains how many cubic yards?",
      "choices": [
        "25 CY",
        "9.3 CY",
        "0.93 CY",
        "5 CY"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 25 cubic feet ÷ 27 ≈ 0.93 cubic yards."
    },
    {
      "q": "Invert elevation matters because it governs:",
      "choices": [
        "Paint coverage",
        "Roof slope",
        "Window height",
        "Gravity flow in pipes"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Pipe inverts set fall direction and slope for drainage systems."
    },
    {
      "q": "A pipe falls 2 ft over 200 ft. Its slope is:",
      "choices": [
        "1%",
        "2%",
        "0.5%",
        "10%"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 2 ÷ 200 = 1% slope."
    },
    {
      "q": "A W24x55 beam 20 ft long weighs:",
      "choices": [
        "480 lb",
        "1,100 lb",
        "55 lb",
        "2,400 lb"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 55 lb/ft × 20 ft = 1,100 lb."
    },
    {
      "q": "Contour lines on a grading plan connect:",
      "choices": [
        "Property lines",
        "Utility routes",
        "Points of equal elevation",
        "Grid lines"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Contours map ground shape by equal-elevation lines."
    },
    {
      "q": "Finished floor 105.00 minus grade 103.25 equals:",
      "choices": [
        "2.25 ft",
        "1.25 ft",
        "8.25 ft",
        "1.75 ft"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 105.00 − 103.25 = 1.75 ft of elevation difference."
    },
    {
      "q": "Sleeves through foundations exist to:",
      "choices": [
        "Provide planned openings for pipes and conduits",
        "Support beams",
        "Store materials",
        "Mark grids"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Coordinated sleeves prevent destructive coring after concrete cures."
    }
  ],
  "studyGuide": "<h3>Structural & Civil Drawings — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Read notes, then plans with schedules. Steel designations state weight per foot. Civil slopes: fall ÷ run. Elevations tie to datum and benchmarks; inverts govern drainage. Coordinate sleeves and embeds before concrete.</p>\n<p><strong>Self-check:</strong> Compute a footing volume and a pipe slope. If both are right, you have this module.</p>\n<p><strong>Key-term check:</strong> Define each term without looking — footing schedule, framing plan, invert elevation, contour line, datum, sleeve, cover — then connect one term to an assignment problem and explain the connection aloud in plain language. Redo one computation from the assignment from memory and verify each step before moving on.</p>"
};
