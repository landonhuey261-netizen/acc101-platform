// cman106 - Module 12: Reading Structural Drawings as a Manager
module.exports = {
  "number": 12,
  "slug": "reading-structural-drawings-as-a-manager",
  "title": "Reading Structural Drawings as a Manager",
  "estTime": "3-4 hours",
  "objectives": [
    "Navigate structural drawing sets: plans, sections, details, schedules.",
    "Read column, beam, and footing schedules.",
    "Trace a load path on drawings from roof to foundation.",
    "Describe shop drawings and their approval workflow.",
    "Explain field verification: dimensions, embeds, and tolerances."
  ],
  "sections": [
    {
      "heading": "The structural set",
      "html": "<p>Structural drawings include general notes, foundation plans, framing plans for each level, sections, details, and schedules. Plans show layout and member sizes; sections cut through assemblies; details enlarge connections. General notes carry materials, loads, and special requirements that govern everything else.</p>\n<p>Managers read the set as a system. A beam size on a plan means little without its connection detail and the note specifying steel grade. Reviewing notes first prevents the common error of building the picture while missing the requirements.</p>"
    },
    {
      "heading": "Schedules: columns, beams, footings",
      "html": "<p>Schedules tabulate repetitive elements: column sizes and reinforcement by level, beam marks with sections and studs, footing sizes with reinforcement. A mark on the plan points to its schedule row. Changes to schedules ripple across every marked element.</p>\n<p>Managers verify delivered material against schedules, not memory. Column size changes at a level transition are easy to miss in the field. Highlighting schedule changes in revisions protects erection and pours.</p>"
    },
    {
      "heading": "Tracing load paths",
      "html": "<p>Load path tracing follows force from roof to soil: deck to joists, joists to beams, beams to girders, girders to columns, columns to footings, footings to soil. Every transfer needs a connection detailed somewhere in the set. A break in the chain is a question for the engineer.</p>\n<p>Managers trace load paths when reviewing changes, staging loads, or investigating distress. If a proposed opening interrupts a path, the change needs engineering. The tracing habit converts drawings from pictures into structure.</p>"
    },
    {
      "heading": "Shop drawings and approvals",
      "html": "<p>Fabricators and suppliers produce shop drawings detailing how they will build what the structural drawings require: steel connections, joist layouts, truss designs, reinforcing placement. The engineer reviews them for conformance; approval does not transfer design responsibility. Fabrication waits for approved shop drawings.</p>\n<p>Managers track shop drawing submittals like material submittals: submitted, reviewed, approved, released. Field work built from unapproved shop drawings risks rejection. Deviations discovered in review are cheap; deviations discovered in erected steel are not.</p>"
    },
    {
      "heading": "Field verification",
      "html": "<p>Verification compares built work with drawings: grid dimensions, member sizes, embed locations, anchor bolt patterns, elevations. Tolerances in specifications define acceptable deviation. Survey checks and templates catch misplacement before concrete or connections lock it in.</p>\n<p>Managers document verification with measurements, not checkmarks alone. Embed and anchor surveys after placement confirm positions while correction is possible. The drawing set, marked with verified field dimensions, becomes part of the as-built record.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "general notes",
      "def": "drawing notes stating materials, loads, and governing requirements"
    },
    {
      "term": "schedule",
      "def": "a table listing repetitive elements and their properties"
    },
    {
      "term": "shop drawing",
      "def": "a fabricator's detailed drawing for approval before fabrication"
    },
    {
      "term": "load path",
      "def": "the route forces travel from load to foundation"
    },
    {
      "term": "embed",
      "def": "an item cast into concrete for later connection"
    },
    {
      "term": "piece mark",
      "def": "an identifier linking a member to drawings and schedules"
    }
  ],
  "video": {
    "title": "How to Read Structural Steel Drawings: A Practical 7-Step Workflow",
    "embedUrl": "https://www.youtube.com/embed/tFxZCUBqaMw",
    "note": "Watch structural drawings being navigated, then trace one load path from roof to footing.",
    "more": [
      {
        "title": "Plan Reading for Plumbers: Architectural and Structural Pages",
        "embedUrl": "https://www.youtube.com/embed/L55wmEdOY7c",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "Reading Construction Drawings: 10 Minute Crash Course",
        "embedUrl": "https://www.youtube.com/embed/A3v3ik3kmks",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> A column schedule lists C1 at 16 in. × 16 in. for levels 1–2 and 14 in. × 14 in. above. A level 3 column arrives at 16 in. square. State the manager's call.</p>",
      "solution": "<p><strong>Answer:</strong> <strong>Hold installation and verify.</strong> The schedule requires 14 in. at level 3; a 16 in. column does not match the schedule and needs engineer direction before erection.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Grid spacing is 25 ft; four bays run along a building. Compute total length.</p>",
      "solution": "<p><strong>Answer:</strong> 4 × 25 = <strong>100 ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> An anchor bolt pattern is 12 in. × 12 in. on a base plate 18 in. × 18 in. How much edge distance remains on each side if centered?</p>",
      "solution": "<p><strong>Answer:</strong> (18 − 12) ÷ 2 = <strong>3 in.</strong> per side.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Trace in four steps the load path for a roof load reaching soil through a steel frame.</p>",
      "solution": "<p><strong>Answer:</strong> Roof deck to joists; joists to beams/girders; girders to columns; columns through base plates and footings to soil.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> A footing schedule calls for 6 ft × 6 ft; the formed footing measures 5.5 ft × 6 ft. Compute area shortfall percent.</p>",
      "solution": "<p><strong>Answer:</strong> Required: 36 sq ft. Formed: 33 sq ft. Shortfall: 3 ÷ 36 × 100 = <strong>8.3%</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Explain in three sentences why fabrication waits for approved shop drawings.</p>",
      "solution": "<p><strong>Answer:</strong> Shop drawings translate design into fabrication detail. Engineer review catches nonconformance before steel is cut. Building from unapproved drawings risks rejected work.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Structural general notes primarily provide what?",
      "choices": [
        "Materials, loads, and governing requirements",
        "Paint colors",
        "Crew schedules",
        "Delivery dates"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Notes govern materials and requirements for the whole structural set."
    },
    {
      "q": "Four bays at 30 ft give what building length?",
      "choices": [
        "90 ft",
        "120 ft",
        "150 ft",
        "240 ft"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 4 × 30 = 120 ft."
    },
    {
      "q": "A column mark on a plan points the reader to what?",
      "choices": [
        "The paint schedule",
        "The door schedule",
        "The schedule row for that column",
        "Site plan"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Marks reference schedule entries defining size and reinforcement."
    },
    {
      "q": "Shop drawing approval primarily confirms what?",
      "choices": [
        "Design responsibility transfers",
        "Lowest price",
        "Fastest delivery",
        "Conformance with structural drawings"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Review checks conformance; design responsibility stays with the engineer."
    },
    {
      "q": "Base plate 20 in., bolt pattern 14 in. centered. Edge distance per side is what?",
      "choices": [
        "3 in.",
        "2 in.",
        "6 in.",
        "7 in."
      ],
      "answer": 0,
      "explanation": "Correct: (a). (20 − 14) ÷ 2 = 3 in."
    },
    {
      "q": "Load path tracing is used to do what?",
      "choices": [
        "Price steel",
        "Follow forces from load to foundation",
        "Schedule pours",
        "Select paint"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Tracing verifies every transfer and connection in the chain."
    },
    {
      "q": "Footing formed 4 ft × 5 ft vs scheduled 5 ft × 5 ft. Area shortfall is what?",
      "choices": [
        "10%",
        "25%",
        "20%",
        "5%"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Formed 20 vs 25 sq ft: 5 ÷ 25 × 100 = 20% short."
    },
    {
      "q": "Embed locations are verified before concrete because what?",
      "choices": [
        "They are heavy",
        "They rust",
        "Forms hide notes",
        "Concrete fixes them permanently"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Misplaced embeds require costly correction after placement."
    }
  ],
  "studyGuide": "<h3>Reading Structural Drawings as a Manager — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Structural sets combine notes, plans, sections, details, and schedules into one governing system. Marks point to schedule rows, and schedule changes ripple everywhere. Load path tracing follows forces roof to soil and exposes breaks needing engineering. Shop drawings are approved before fabrication, and field verification with real measurements — grids, embeds, anchor patterns — closes the loop between drawings and built work.</p>\n<p><strong>Self-check:</strong> Explain each key term in plain words and work one assignment problem without looking. If you can do both, you have this module.</p>"
};
