// cman102 - Module 7: Drawing Scales, Symbols & Abbreviations
module.exports = {
  "number": 7,
  "slug": "drawing-scales-symbols-and-abbreviations",
  "title": "Drawing Scales, Symbols & Abbreviations",
  "estTime": "3-4 hours",
  "objectives": [
    "Convert between drawing measurements and real dimensions using architectural scales.",
    "Explain why written dimensions govern over scaled measurements.",
    "Read common plan symbols for doors, windows, fixtures, and materials.",
    "Expand frequent construction abbreviations correctly.",
    "Verify scale by checking a known dimension before measuring."
  ],
  "sections": [
    {
      "heading": "What scale means",
      "html": "<p>Scale is the ratio between drawing size and real size. At 1/4 inch equals 1 foot, every quarter inch on paper represents a foot of building; a 3-inch line measures 12 feet. Architectural scales shrink buildings to fit sheets while preserving proportion. Civil drawings often use engineer scales such as 1 inch equals 20 feet for site work.</p>\n<p>Scale appears in the title block and beside each drawing, because one sheet may carry plans at one scale and details at larger scales. Details use bigger scales — 1 1/2 inches per foot or full size — to show small assemblies clearly. Readers confirm the scale of the view in front of them, never assuming the sheet's main scale applies everywhere.</p>"
    },
    {
      "heading": "Measuring with scale, safely",
      "html": "<p>Scaled measurement estimates dimensions the drawings did not write out, useful for takeoff checks and rough layout. The safe procedure verifies scale first: measure a written dimension on the print and confirm the scale reproduces it. Prints stretch, PDFs zoom, and half-size sets halve every scale; verification catches all three before numbers go wrong.</p>\n<p>Written dimensions always govern. Where a dimension is written, scaling is forbidden as a substitute — 'do not scale drawings' appears in notes for this reason. Managers scale only for undimensioned checks, label scaled values as approximate, and RFI any critical dimension the drawings omit.</p>"
    },
    {
      "heading": "Scale arithmetic",
      "html": "<p>Scale conversion is multiplication. Real feet equal measured inches divided by scale inches per foot. At 1/8 inch per foot, a 2-inch measurement equals 16 feet. At 1/4 inch per foot, the same 2 inches equal 8 feet. Area conversions square the factor: misreading scale by two multiplies area error by four, which is why verification precedes takeoff.</p>\n<p>Digital takeoff software calibrates scale from a known dimension on each sheet, the electronic version of the verification habit. Managers still spot-check calibrated sheets against written dimensions, because one wrong calibration quietly corrupts every quantity on that sheet.</p>"
    },
    {
      "heading": "Symbols: the drawing shorthand",
      "html": "<p>Symbols compress repeated information. Door swings show hinge side and opening direction. Window symbols show operation type. Plumbing fixtures, electrical devices, structural connections, and material hatching each have graphic shorthand defined in the set's legend. Line types carry meaning too: solid for visible edges, dashed for hidden or overhead items, centerlines for symmetry and grids.</p>\n<p>Legends are firm-specific, so readers learn each set's legend instead of assuming universal symbols. The general sheets define symbols, abbreviations, and line weights for the project. Five minutes with the legend prevents hours of misreading.</p>"
    },
    {
      "heading": "Abbreviations without guessing",
      "html": "<p>Abbreviations save space: TYP for typical, AFF for above finished floor, OC for on center, NTS for not to scale, SIM for similar, EQ for equal spacing. Context disambiguates overlaps — CL can mean centerline or closet depending on location — and the abbreviation list on the general sheets settles disputes. Managers expand abbreviations aloud in meetings until the team shares the vocabulary.</p>\n<p>Guessing abbreviations causes real errors: AFF misread as a dimension reference misplaces devices by feet. The discipline mirrors scale discipline: verify against the set's own definitions, and ask when an abbreviation is undefined.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "architectural scale",
      "def": "a ratio such as 1/4 inch equals 1 foot shrinking buildings to fit sheets"
    },
    {
      "term": "do not scale",
      "def": "the rule that written dimensions govern over measurements taken from prints"
    },
    {
      "term": "legend",
      "def": "the key defining symbols, line types, and abbreviations used in a set"
    },
    {
      "term": "AFF",
      "def": "above finished floor, a height reference for devices and fixtures"
    },
    {
      "term": "on center",
      "def": "spacing measured from the center of one member to the center of the next"
    },
    {
      "term": "NTS",
      "def": "not to scale, marking drawings whose proportions are unreliable"
    },
    {
      "term": "calibration",
      "def": "setting digital measurement scale from a known written dimension"
    }
  ],
  "video": {
    "title": "How to update your take-off when drawings are revised | QSKing 2D Tutorial 4",
    "embedUrl": "https://www.youtube.com/embed/VfewiuQhOIw",
    "note": "Watch the scale-calibration check against written dimensions before any measuring begins.",
    "more": [
      {
        "title": "How to Read Construction Plans?",
        "embedUrl": "https://www.youtube.com/embed/NJCCPQ9H8c0",
        "note": "Notice scale and legend checks in the opening orientation steps."
      },
      {
        "title": "How To: Reading Construction Blueprints & Plans | #1",
        "embedUrl": "https://www.youtube.com/embed/DSuP4YkaJ40",
        "note": "Follow dimension reading for window and door layout from written numbers."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> At 1/4 in. = 1 ft, a wall measures 5 inches on the print. Compute its real length.</p>",
      "solution": "<p><strong>Answer:</strong> Real length = 5 ÷ 0.25 = <strong>20 ft</strong>. Each printed inch represents 4 ft at this scale.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> At 1/8 in. = 1 ft, a room measures 2.5 in. by 2 in. Compute real dimensions and area.</p>",
      "solution": "<p><strong>Step 1:</strong> Length = 2.5 ÷ 0.125 = 20 ft; width = 2 ÷ 0.125 = 16 ft. <strong>Step 2:</strong> Area = 20 × 16 = <strong>320 sq ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A written dimension says 24 ft. On the print it measures 3 inches. What scale is the print actually at, in inches per foot?</p>",
      "solution": "<p><strong>Answer:</strong> Scale = 3 ÷ 24 = <strong>1/8 in. per foot</strong>. Verification against a written dimension reveals true scale regardless of the title block claim.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Expand these abbreviations: TYP, AFF, OC, NTS, SIM.</p>",
      "solution": "<p><strong>Answer:</strong> TYP = typical; AFF = above finished floor; OC = on center; NTS = not to scale; SIM = similar. Confirm against the set's abbreviation list, which governs.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> At 3/16 in. = 1 ft, compute real length for a 4.5-inch measurement.</p>",
      "solution": "<p><strong>Answer:</strong> 3/16 = 0.1875 in. per ft. Length = 4.5 ÷ 0.1875 = <strong>24 ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Explain why an area takeoff doubles its error when scale is misread by a factor of two in length.</p>",
      "solution": "<p><strong>Answer:</strong> Area multiplies length by width, so a 2× length error becomes 2 × 2 = <strong>4× area error</strong>. Scale verification before takeoff prevents quadrupled quantity mistakes.</p>"
    }
  ],
  "quiz": [
    {
      "q": "At 1/4 in. = 1 ft, a 6-inch measurement equals:",
      "choices": [
        "12 ft",
        "24 ft",
        "6 ft",
        "48 ft"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 6 ÷ 0.25 = 24 ft."
    },
    {
      "q": "Written dimensions versus scaled measurements: which governs?",
      "choices": [
        "Scaled",
        "Larger value",
        "Written",
        "Smaller value"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Written dimensions govern because prints distort and PDFs rescale."
    },
    {
      "q": "At 1/8 in. = 1 ft, 4 inches equals:",
      "choices": [
        "16 ft",
        "8 ft",
        "64 ft",
        "32 ft"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 4 ÷ 0.125 = 32 ft."
    },
    {
      "q": "AFF means:",
      "choices": [
        "Above finished floor",
        "Average floor finish",
        "Approved for fabrication",
        "Air flow factor"
      ],
      "answer": 0,
      "explanation": "Correct: (a). AFF heights reference finished floor elevation."
    },
    {
      "q": "A 20-ft written dimension measures 2.5 in. Print scale is:",
      "choices": [
        "1/4 in. per ft",
        "1/8 in. per ft",
        "1/2 in. per ft",
        "1 in. per ft"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 2.5 ÷ 20 = 0.125 = 1/8 inch per foot."
    },
    {
      "q": "NTS on a detail means:",
      "choices": [
        "New to scale",
        "North to south",
        "Not to scale; do not measure proportions",
        "No tolerance stated"
      ],
      "answer": 2,
      "explanation": "Correct: (c). NTS drawings show relationships, not measurable proportions."
    },
    {
      "q": "Room measures 3 in. by 2 in. at 1/4 in. = 1 ft. Real area is:",
      "choices": [
        "48 sq ft",
        "24 sq ft",
        "192 sq ft",
        "96 sq ft"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Dimensions are 12 ft by 8 ft; area = 96 sq ft."
    },
    {
      "q": "Before scaling any sheet, the reader should:",
      "choices": [
        "Verify scale against a written dimension",
        "Order materials",
        "Ignore the title block",
        "Use half-size prints"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Verification catches stretched prints and wrong calibrations before quantities go wrong."
    }
  ],
  "studyGuide": "<h3>Drawing Scales, Symbols & Abbreviations — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Real feet = measured inches ÷ scale inches per foot. Verify scale against written dimensions; written dimensions govern. Learn each set's legend and abbreviations — TYP, AFF, OC, NTS — instead of guessing.</p>\n<p><strong>Self-check:</strong> Convert two scaled measurements and expand five abbreviations. If you can do both, you have this module.</p>\n<p><strong>Key-term check:</strong> Define each term without looking — architectural scale, do not scale, legend, AFF, on center, NTS, calibration — then connect one term to an assignment problem and explain the connection aloud in plain language. Redo one computation from the assignment from memory and verify each step before moving on.</p>"
};
