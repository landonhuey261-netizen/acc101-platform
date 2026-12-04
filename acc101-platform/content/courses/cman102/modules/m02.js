// cman102 - Module 2: Reading Architectural Plans
module.exports = {
  "number": 2,
  "slug": "reading-architectural-plans",
  "title": "Reading Architectural Plans",
  "estTime": "3-4 hours",
  "objectives": [
    "Explain what floor plans, elevations, sections, and roof plans each show.",
    "Read dimensions, door and window tags, and room names on a floor plan.",
    "Follow callouts from plans to details, sections, and schedules.",
    "Compute room areas and wall lengths from plan dimensions.",
    "Describe reflected ceiling plans and finish information."
  ],
  "sections": [
    {
      "heading": "The floor plan: a horizontal slice",
      "html": "<p>A floor plan is a horizontal cut through the building, conventionally about four feet above the floor, viewed from above. Walls appear as thick lines, doors as swings, windows as breaks with glazing lines, and rooms carry names and numbers. Dimensions string along walls locate openings and partitions precisely. The plan answers where everything sits on that floor.</p>\n<p>Reading a plan means building a mental walkthrough. Start at an entry, follow circulation through rooms, note door swings that might collide, and check that dimensions close — strings that sum to overall dimensions. Tags on doors and windows point to schedules; wall-type tags point to assembly details. The plan is a map with hyperlinks drawn in ink.</p>"
    },
    {
      "heading": "Elevations and sections",
      "html": "<p>Elevations show building faces straight-on: heights, materials, window patterns, and roof profiles as seen from outside. Sections cut vertically through the building, revealing floor-to-floor heights, structure, stairs, and assemblies that plans cannot show. A section marker on the plan tells where the cut occurs and which direction the view faces.</p>\n<p>Plans, elevations, and sections must agree. A window centered on the plan must appear at the same location and height in elevation and section. Managers cross-check the three views for every opening and level change, because disagreements discovered on paper cost an RFI, while disagreements discovered in framing cost rework.</p>"
    },
    {
      "heading": "Dimensions and grids",
      "html": "<p>Dimensions govern; scaled measurements only approximate. Written dimensions locate walls, openings, and grids to fractions of an inch, and the rule 'do not scale drawings' protects against print distortion. Grid lines — lettered one direction, numbered the other — give every element an address: column C-4, wall at grid B. Grids coordinate architectural, structural, and MEP drawings to the same skeleton.</p>\n<p>Dimension strings reward arithmetic checks. Segments along a wall should sum to the overall dimension; a mismatch signals a drawing error worth an RFI before layout. Managers verify a few critical strings on every plan as a habit, the way pilots run checklists — quickly, routinely, and without exception.</p>"
    },
    {
      "heading": "Tags, schedules, and callouts",
      "html": "<p>Tags compress information. A door tag such as 104A points to the door schedule for size, rating, and hardware. Window tags point to window schedules and elevations. Detail callouts — a circle split between detail number and sheet number — send the reader to enlarged drawings. Section and elevation markers work the same way. Following callouts completely is the difference between reading a plan and skimming it.</p>\n<p>Schedules collect repeated items into tables: doors, windows, finishes, equipment. A finish schedule states floor, wall, and ceiling materials room by room. Managers price and order from schedules, then verify counts against plans, because a schedule-plan mismatch is a classic source of missing doors and wrong hardware.</p>"
    },
    {
      "heading": "Roof and ceiling plans",
      "html": "<p>The roof plan shows slopes, drains, ridges, and rooftop equipment from above, coordinating structure, drainage, and flashing details. The reflected ceiling plan mirrors the floor plan upward, showing ceilings, lights, diffusers, and sprinklers as if reflected in a mirror on the floor. Ceiling plans coordinate the crowded space above ceilings where ducts, lights, and structure compete.</p>\n<p>Both plans prevent expensive surprises. Roof drainage checked on paper prevents ponding over structure never designed for it. Ceiling coordination checked on paper prevents lights landing inside duct runs. Managers review these plans with MEP drawings overlaid, hunting conflicts while they are still lines.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "floor plan",
      "def": "a horizontal cut view from above showing walls, doors, windows, and room layout"
    },
    {
      "term": "elevation",
      "def": "a straight-on view of a building face showing heights and materials"
    },
    {
      "term": "section",
      "def": "a vertical cut view revealing heights, structure, and assemblies"
    },
    {
      "term": "grid line",
      "def": "a reference line giving elements a shared address across disciplines"
    },
    {
      "term": "callout",
      "def": "a marker directing the reader to a detail, section, or schedule elsewhere"
    },
    {
      "term": "reflected ceiling plan",
      "def": "a ceiling layout drawn as if reflected onto the floor plan"
    },
    {
      "term": "dimension string",
      "def": "a chain of segment dimensions that should sum to an overall dimension"
    }
  ],
  "video": {
    "title": "How To: Reading Construction Blueprints & Plans | #1",
    "embedUrl": "https://www.youtube.com/embed/DSuP4YkaJ40",
    "note": "Follow the walk from site plan to floor plan to elevations, noting door and window layout checks.",
    "more": [
      {
        "title": "How to Read Construction Plans?",
        "embedUrl": "https://www.youtube.com/embed/NJCCPQ9H8c0",
        "note": "Compare the step-by-step orientation with the plan-reading sequence in this module."
      },
      {
        "title": "How to Read Footing and Column Layout Plan | Structural Drawing Reading for Site Engineers",
        "embedUrl": "https://www.youtube.com/embed/bCf4br89Gjo",
        "note": "Preview Module 3: grids and schedules carry from architectural plans into structural plans."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> A room measures 14 ft by 11 ft on the plan. Compute its floor area and its perimeter for baseboard (ignore door openings).</p>",
      "solution": "<p><strong>Step 1:</strong> Area = 14 × 11 = <strong>154 sq ft</strong>. <strong>Step 2:</strong> Perimeter = 2 × (14 + 11) = <strong>50 ft</strong> of baseboard before door deductions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> A dimension string reads 6'-0\", 4'-6\", 5'-6\", and 4'-0\" along a wall whose overall dimension is 20'-0\". Verify the string.</p>",
      "solution": "<p><strong>Answer:</strong> Sum = 6 + 4.5 + 5.5 + 4 = <strong>20 ft</strong>, matching the overall dimension. The string closes, so layout can proceed from these dimensions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Explain how you find a door's fire rating starting from the floor plan.</p>",
      "solution": "<p><strong>Answer:</strong> Read the door tag on the plan, find that tag in the door schedule for size and rating, then check the hardware schedule and specification section for the required set. The plan locates the door; schedules and specs define its performance.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A corridor is 48 ft long and 6 ft wide. Compute its area, then the flooring boxes needed at 24 sq ft per box with no waste.</p>",
      "solution": "<p><strong>Step 1:</strong> Area = 48 × 6 = <strong>288 sq ft</strong>. <strong>Step 2:</strong> Boxes = 288 ÷ 24 = <strong>12 boxes</strong> before waste and rounding.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> A dimension string sums to 19'-6\" but the overall reads 20'-0\". State the discrepancy and the correct action.</p>",
      "solution": "<p><strong>Answer:</strong> The string is short by <strong>6 inches</strong>. Do not adjust in the field; issue an RFI citing the sheet and string so the designer corrects the governing dimension in writing.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Distinguish an elevation from a section in two sentences, naming what each reveals that the other hides.</p>",
      "solution": "<p><strong>Answer:</strong> An elevation views a face from outside, showing heights and materials but hiding interior structure. A section cuts through the building, revealing floor heights, stairs, and assemblies that elevations cannot show.</p>"
    }
  ],
  "quiz": [
    {
      "q": "On architectural plans, a floor plan is best described as:",
      "choices": [
        "A vertical cut",
        "A horizontal cut viewed from above",
        "A straight-on exterior view",
        "A reflected ceiling view"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Floor plans slice horizontally and look down, showing walls, openings, and room layout."
    },
    {
      "q": "A room 12 ft by 10 ft has a floor area of:",
      "choices": [
        "22 sq ft",
        "240 sq ft",
        "120 sq ft",
        "100 sq ft"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 12 × 10 = 120 square feet."
    },
    {
      "q": "Written dimensions disagree with a scaled measurement. Which governs?",
      "choices": [
        "The scaled measurement",
        "Whichever is larger",
        "The specification",
        "The written dimension"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Written dimensions govern because prints distort; scaling is only an approximation."
    },
    {
      "q": "Segments 5 ft, 7 ft, and 8 ft should sum to an overall of:",
      "choices": [
        "20 ft",
        "19 ft",
        "21 ft",
        "15 ft"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 5 + 7 + 8 = 20 ft; strings must close to the overall dimension."
    },
    {
      "q": "A door tag on the plan directs you to:",
      "choices": [
        "The roof plan",
        "The door schedule",
        "The structural notes",
        "The civil survey"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Tags point to schedules carrying size, rating, and hardware for that door."
    },
    {
      "q": "Corridor 36 ft by 5 ft needs flooring boxes at 20 sq ft each, no waste:",
      "choices": [
        "8 boxes",
        "18 boxes",
        "9 boxes",
        "7 boxes"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Area = 180 sq ft; 180 ÷ 20 = 9 boxes."
    },
    {
      "q": "Grid lines primarily provide:",
      "choices": [
        "Paint colors",
        "Permit approval",
        "Material pricing",
        "A shared address system across disciplines"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Grids locate columns and walls identically on architectural, structural, and MEP sheets."
    },
    {
      "q": "A reflected ceiling plan shows:",
      "choices": [
        "Ceilings, lights, and diffusers as reflected onto the floor",
        "Foundation sizes",
        "Roof slopes only",
        "Site grading"
      ],
      "answer": 0,
      "explanation": "Correct: (a). The RCP coordinates ceiling elements with the plan below them."
    }
  ],
  "studyGuide": "<h3>Reading Architectural Plans — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Plans slice horizontally, elevations face straight on, sections cut vertically. Written dimensions govern; strings must close. Tags lead to schedules; callouts lead to details. Grids address every element. Cross-check plan, elevation, and section before building.</p>\n<p><strong>Self-check:</strong> Verify a dimension string and trace a door tag to its rating. If you can do both, you have this module.</p>\n<p><strong>Key-term check:</strong> Define each term without looking — floor plan, elevation, section, grid line, callout, reflected ceiling plan, dimension string — then connect one term to an assignment problem and explain the connection aloud in plain language. Redo one computation from the assignment from memory and verify each step before moving on.</p>"
};
