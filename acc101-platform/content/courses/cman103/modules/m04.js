// cman103 - Module 4: Dimensioning & Annotation
module.exports = {
  "number": 4,
  "slug": "dimensioning-and-annotation",
  "title": "Dimensioning & Annotation",
  "estTime": "3-4 hours",
  "objectives": [
    "Read dimension lines, extension lines, leaders, and notes correctly.",
    "Convert feet-inches dimensions and verify dimension strings.",
    "Explain tolerances and why critical dimensions carry explicit limits.",
    "Interpret elevation marks, slope notes, and annotation symbols.",
    "Detect dimension errors before they reach layout."
  ],
  "sections": [
    {
      "heading": "Anatomy of a dimension",
      "html": "<p>A dimension consists of extension lines from the feature, a dimension line between them with arrowheads, and the numeric value. Leaders point from notes to features. The value states true size regardless of print scale. Reading dimensions means tracing extension lines to confirm exactly which faces the number spans — face of stud, centerline, or finished surface.</p>\n<p>Reference choice changes layout. A dimension to centerline versus face differs by half a member width. Managers confirm dimension references on critical layout: grids, openings, embeds, and equipment centers.</p>"
    },
    {
      "heading": "Feet, inches, and fractions",
      "html": "<p>Construction dimensions mix feet, inches, and fractions: 12'-6 1/2\" means twelve feet, six and a half inches. Conversions divide inches by 12 for decimal feet. Layout crews work in feet-inches; calculations often convert to decimal feet or total inches. Errors cluster at conversions, so managers show conversions beside critical numbers.</p>\n<p>Dimension strings must close: segments sum to overall dimensions. A string short by 3/4 inch signals a drawing error or a misread fraction. Catching closure failures on paper prevents layout drift across a building.</p>"
    },
    {
      "heading": "Tolerances: how exact is exact",
      "html": "<p>No built work is perfectly dimensioned; tolerances state allowable variation. General tolerances in notes govern ordinary work; critical fits — embeds, equipment anchors, prefabricated connections — carry tighter explicit tolerances. Managers verify tolerance-critical dimensions with extra care and coordinate fabrication to field-verified dimensions where required.</p>\n<p>Tolerance stacking accumulates across assemblies: small variations in foundations, steel, and cladding sum at interfaces. Coordination details absorb stack with slotted holes, shims, and adjustable connections. Ignoring stack guarantees misfit at the last piece.</p>"
    },
    {
      "heading": "Elevation and slope annotation",
      "html": "<p>Elevation marks state heights from datum or finished floor: top of steel, invert, finished floor. Slope notes state pitch as ratio, percent, or inches per foot. Roof slopes read as rise over 12 inches of run; pipe slopes as fall per foot. Managers convert slope formats fluently because trades and drawings mix them.</p>\n<p>Annotation symbols — section markers, detail callouts, revision deltas, north arrows — complete the language. Each symbol is defined in the legend. Annotation literacy turns dense sheets into navigable instructions.</p>"
    },
    {
      "heading": "Notes that govern",
      "html": "<p>General notes govern every sheet; sheet notes govern their sheet; detail notes govern their detail. Notes state materials, standards, tolerances, and prohibitions such as 'do not scale.' Managers read notes hierarchically: general first, then specific, resolving conflicts by RFI.</p>\n<p>Keynotes tie numbered notes to plan locations, compressing repeated instructions. Following keynote numbers completely — like following tags to schedules — separates thorough readers from skimmers.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "extension line",
      "def": "a line projecting from a feature to its dimension line"
    },
    {
      "term": "leader",
      "def": "an arrowed line connecting a note to the feature it describes"
    },
    {
      "term": "tolerance",
      "def": "allowable variation from a stated dimension"
    },
    {
      "term": "tolerance stack",
      "def": "accumulated variation across assembled parts at an interface"
    },
    {
      "term": "elevation mark",
      "def": "a symbol stating a height from datum or finished floor"
    },
    {
      "term": "keynote",
      "def": "a numbered note keyed to plan locations"
    },
    {
      "term": "datum",
      "def": "the reference from which elevations are measured"
    }
  ],
  "video": {
    "title": "Sectional Orthographic Projection Problem No.10 - Engineering Drawing",
    "embedUrl": "https://www.youtube.com/embed/OjHuFHNyqvw",
    "note": "Watch dimensions and section lines work together to define a cut view completely.",
    "more": [
      {
        "title": "Third Angle Projection:Isometric to Orthographic Drawing Step by Step | Engineering Drawing Tutorial",
        "embedUrl": "https://www.youtube.com/embed/4f6Qm62t_a4",
        "note": "Notice dimension placement in the view where each size reads true."
      },
      {
        "title": "How To: Reading Construction Blueprints & Plans | #1",
        "embedUrl": "https://www.youtube.com/embed/DSuP4YkaJ40",
        "note": "Follow written-dimension layout for doors and windows."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Convert 9'-6\" to total inches and to decimal feet.</p>",
      "solution": "<p><strong>Step 1:</strong> Inches = 9 × 12 + 6 = <strong>114 in.</strong> <strong>Step 2:</strong> Decimal feet = 114 ÷ 12 = <strong>9.5 ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> String: 4'-0\", 3'-6\", 5'-0\", overall 12'-0\". Verify closure and state discrepancy if any.</p>",
      "solution": "<p><strong>Answer:</strong> Sum = 4 + 3.5 + 5 = <strong>12.5 ft</strong>, exceeding overall by <strong>6 inches</strong>. RFI the conflict; do not lay out from a non-closing string.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Convert 7'-9\" to inches; convert 100 inches to feet-inches.</p>",
      "solution": "<p><strong>Step 1:</strong> 7 × 12 + 9 = <strong>93 in.</strong> <strong>Step 2:</strong> 100 in. = 8 ft (96 in.) remainder 4 in. = <strong>8'-4\"</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Roof slope is 6/12. Compute rise over a 20-ft run, and slope percent.</p>",
      "solution": "<p><strong>Step 1:</strong> Rise = 20 × (6/12) = <strong>10 ft</strong>. <strong>Step 2:</strong> Percent = 6 ÷ 12 = <strong>50%</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Three parts each vary ±1/8 in. Compute worst-case stack variation.</p>",
      "solution": "<p><strong>Answer:</strong> Worst case = 3 × 1/8 = <strong>3/8 in.</strong> total variation. Interfaces need adjustment capacity at least this large.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Elevation top of steel 112.50, finished floor 100.00. Compute height above floor.</p>",
      "solution": "<p><strong>Answer:</strong> 112.50 − 100.00 = <strong>12.50 ft</strong> above finished floor.</p>"
    }
  ],
  "quiz": [
    {
      "q": "5'-6\" equals how many inches?",
      "choices": [
        "56 in.",
        "60 in.",
        "66 in.",
        "51 in."
      ],
      "answer": 2,
      "explanation": "Correct: (c). 5 × 12 + 6 = 66 inches."
    },
    {
      "q": "String 3+4+5 ft must match overall:",
      "choices": [
        "11 ft",
        "15 ft",
        "9 ft",
        "12 ft"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Segments sum to 12 ft."
    },
    {
      "q": "84 inches in feet-inches is:",
      "choices": [
        "7'-0\"",
        "8'-4\"",
        "6'-12\"",
        "7'-6\""
      ],
      "answer": 0,
      "explanation": "Correct: (a). 84 ÷ 12 = 7 ft exactly."
    },
    {
      "q": "Slope 4/12 over 15 ft run rises:",
      "choices": [
        "4 ft",
        "5 ft",
        "15 ft",
        "3 ft"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 15 × 4/12 = 5 ft rise."
    },
    {
      "q": "Tolerance stack of four ±1/16 in. parts, worst case:",
      "choices": [
        "1/16 in.",
        "1/2 in.",
        "1/4 in.",
        "4 in."
      ],
      "answer": 2,
      "explanation": "Correct: (c). 4 × 1/16 = 1/4 inch."
    },
    {
      "q": "Elevation 98.25 minus floor 95.00 equals:",
      "choices": [
        "2.25 ft",
        "4.25 ft",
        "193.25 ft",
        "3.25 ft"
      ],
      "answer": 3,
      "explanation": "Correct: (d). The height difference is 3.25 ft."
    },
    {
      "q": "A leader line connects:",
      "choices": [
        "A note to its feature",
        "Two grids",
        "Two elevations",
        "A bid to a spec"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Leaders point notes to the exact feature described."
    },
    {
      "q": "6'-3\" in decimal feet is:",
      "choices": [
        "6.3 ft",
        "6.25 ft",
        "6.03 ft",
        "63 ft"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 3 inches = 0.25 ft, totaling 6.25 ft."
    }
  ],
  "studyGuide": "<h3>Dimensioning & Annotation — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Trace extension lines to know what a dimension spans. Convert inches÷12; strings must close. Tolerances stack at interfaces. Slopes convert among ratio, percent, and inches per foot.</p>\n<p><strong>Self-check:</strong> Convert two feet-inch values and verify a string. If both are right, you have this module.</p>\n<p><strong>Key-term check:</strong> Define each term without looking — extension line, leader, tolerance, tolerance stack, elevation mark, keynote, datum — then connect one term to an assignment problem and explain the connection aloud in plain language. Redo one computation from the assignment from memory and verify each step before moving on.</p>"
};
