// cman106 - Module 10: Steel Structural Systems
module.exports = {
  "number": 10,
  "slug": "steel-structural-systems",
  "title": "Steel Structural Systems",
  "estTime": "3-4 hours",
  "objectives": [
    "Describe steel frame systems: beams, columns, deck, and bracing.",
    "Explain moment frames versus braced frames in plain terms.",
    "Describe bolted and welded steel connections and their inspection.",
    "Explain composite steel-concrete floors.",
    "Describe erection stability and field change rules for steel."
  ],
  "sections": [
    {
      "heading": "The steel frame",
      "html": "<p>Steel frames combine columns, beams, girders, deck, and bracing into a skeleton. Beams carry floors to girders; girders carry to columns; columns carry to foundations. Metal deck spans between beams and, with concrete, forms the floor surface and diaphragm.</p>\n<p>Member designations encode depth and weight, letting managers verify deliveries against drawings. A beam one size light is a capacity change, not a substitution. Piece marks tie each member to its erection location and mill certificate.</p>"
    },
    {
      "heading": "Resisting lateral loads",
      "html": "<p>Wind and seismic loads need a lateral system. Braced frames use diagonal members to form vertical trusses. Moment frames resist through rigid beam-column connections that bend. Shear walls and cores provide another path. Every building needs a complete lateral path to the foundation in both directions.</p>\n<p>Managers protect lateral systems during construction and renovation. Removing bracing for access or cutting moment connections changes the building's wind and seismic behavior. Temporary removal requires engineered alternatives, sequenced and documented.</p>"
    },
    {
      "heading": "Connections: bolts and welds",
      "html": "<p>Bolted connections use bearing or slip-critical behavior; slip-critical bolts are tensioned to clamp plies and verified by inspection methods. Welded connections fuse members and require qualified welders, approved procedures, and visual or ultrasonic inspection depending on criticality.</p>\n<p>Connection inspection is scheduled work. Managers confirm bolt tension verification, weld inspection reports, and repair procedures before connections are covered by fireproofing or finishes. A connection that cannot be inspected later must be verified now.</p>"
    },
    {
      "heading": "Composite floors",
      "html": "<p>Composite decks bond steel deck and concrete with shear studs so the slab helps the beam carry bending. The concrete flange adds strength and stiffness beyond the steel alone. Stud placement and welding quality decide whether composite action is real.</p>\n<p>Managers verify stud count and weld inspection before concrete covers them. Deck fastening patterns brace beams during construction and act as diaphragm in service. Composite action is an engineered partnership; missing studs break it silently.</p>"
    },
    {
      "heading": "Erection and field changes",
      "html": "<p>Steel erection proceeds with temporary bracing until the frame is plumbed, bolted, and braced as a system. Column splices, base plates, and anchor bolts transfer loads to foundations and are surveyed for position. Field changes — new holes, cut members, added loads — require engineering approval.</p>\n<p>Managers enforce erection plans and exclusion zones under picks. Plumbness is verified before final bolting locks geometry. The frame's stability at every stage, not just completion, is the manager's responsibility to confirm with the erector.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "girder",
      "def": "a main beam supporting other beams"
    },
    {
      "term": "braced frame",
      "def": "a frame using diagonals to resist lateral loads"
    },
    {
      "term": "moment frame",
      "def": "a frame resisting lateral loads through rigid connections"
    },
    {
      "term": "slip-critical connection",
      "def": "a bolted connection relying on clamping friction"
    },
    {
      "term": "shear stud",
      "def": "a welded stud bonding concrete slab to steel beam"
    },
    {
      "term": "composite action",
      "def": "combined bending resistance of steel and concrete acting together"
    }
  ],
  "video": {
    "title": "How to Read Structural Steel Drawings: A Practical 7-Step Workflow",
    "embedUrl": "https://www.youtube.com/embed/tFxZCUBqaMw",
    "note": "Watch steel connections explained, then list what inspection proves each one.",
    "more": [
      {
        "title": "How a TC Bolt Works",
        "embedUrl": "https://www.youtube.com/embed/3atVsn-4M1o",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "Steel Erection Safety — Fall Protection (OSHAcademy)",
        "embedUrl": "https://www.youtube.com/embed/N59eJoYEW54",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> A beam weighs 50 lb/ft over 30 ft. Compute its weight and each end reaction from self-weight alone.</p>",
      "solution": "<p><strong>Answer:</strong> Weight: 50 × 30 = <strong>1,500 lb</strong>. Each reaction: 1,500 ÷ 2 = <strong>750 lb</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> A column carries 200 kips from floors above plus 10 kips of roof. Compute total axial load.</p>",
      "solution": "<p><strong>Answer:</strong> 200 + 10 = <strong>210 kips</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Studs are spaced 12 in. along a 24 ft beam. How many studs in one row including ends?</p>",
      "solution": "<p><strong>Answer:</strong> 24 ft = 288 in. Spaces: 288 ÷ 12 = 24. Studs: 24 + 1 = <strong>25 studs</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A braced bay is 20 ft wide and 12 ft tall. Compute diagonal length.</p>",
      "solution": "<p><strong>Answer:</strong> √(20² + 12²) = √(400 + 144) = √544 ≈ <strong>23.3 ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Explain in three sentences why bracing cannot be removed for equipment access without engineering review.</p>",
      "solution": "<p><strong>Answer:</strong> Bracing carries wind and seismic loads to the foundation. Removing it breaks the lateral load path. An engineered temporary alternative must replace its function first.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> A beam reaction is 40 kips. Two bolts share it equally in a simple model. What load does each bolt carry?</p>",
      "solution": "<p><strong>Answer:</strong> 40 ÷ 2 = <strong>20 kips</strong> per bolt.</p>"
    }
  ],
  "quiz": [
    {
      "q": "A girder differs from a beam because it does what?",
      "choices": [
        "Supports other beams",
        "Carries only itself",
        "Is always wood",
        "Carries no load"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Girders are main beams receiving loads from secondary beams."
    },
    {
      "q": "Moment frames resist lateral loads through what?",
      "choices": [
        "Diagonals",
        "Rigid beam-column connections",
        "Deck only",
        "Foundations"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Moment frames use connection rigidity and member bending."
    },
    {
      "q": "Shear studs in composite floors serve to do what?",
      "choices": [
        "Decorate beams",
        "Replace deck",
        "Bond slab to beam for composite action",
        "Carry columns"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Studs transfer horizontal shear so slab and beam act together."
    },
    {
      "q": "Beam 40 lb/ft, 25 ft long: weight is what?",
      "choices": [
        "500 lb",
        "1,250 lb",
        "2,000 lb",
        "1,000 lb"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 40 × 25 = 1,000 lb."
    },
    {
      "q": "Braced bay 30 ft wide, 40 ft tall: diagonal is what?",
      "choices": [
        "50 ft",
        "60 ft",
        "70 ft",
        "120 ft"
      ],
      "answer": 0,
      "explanation": "Correct: (a). √(900 + 1,600) = √2,500 = 50 ft."
    },
    {
      "q": "Slip-critical bolts work by what mechanism?",
      "choices": [
        "Bearing on hole walls",
        "Clamping friction between plies",
        "Welding",
        "Adhesive"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Tensioned bolts clamp plies so friction carries the load."
    },
    {
      "q": "Studs every 6 in. over 10 ft, one row including ends: how many?",
      "choices": [
        "20",
        "24",
        "21",
        "40"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 120 ÷ 6 = 20 spaces; 20 + 1 = 21 studs."
    },
    {
      "q": "Steel piece marks help managers verify what?",
      "choices": [
        "Paint color",
        "Crew assignments",
        "Weather",
        "Member identity, location, and certificates"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Marks tie members to drawings and mill certificates."
    }
  ],
  "studyGuide": "<h3>Steel Structural Systems — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Steel frames route loads through beams, girders, and columns to foundations, with deck forming floors and diaphragms. Braced and moment frames provide lateral resistance that managers never remove casually. Bolted and welded connections require scheduled verification before covering. Composite floors depend on shear studs inspected before concrete. Erection stability at every stage is planned, braced, and surveyed.</p>\n<p><strong>Self-check:</strong> Explain each key term in plain words and work one assignment problem without looking. If you can do both, you have this module.</p>"
};
