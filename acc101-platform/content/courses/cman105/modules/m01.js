// cman105 - Module 1: Surveying Fundamentals
module.exports = {
  "number": 1,
  "slug": "surveying-fundamentals",
  "title": "Surveying Fundamentals",
  "estTime": "3-4 hours",
  "objectives": [
    "Explain what surveying does for a construction project.",
    "Distinguish control, topographic, boundary, and construction surveys.",
    "Describe datums, benchmarks, and coordinate systems in plain terms.",
    "Explain accuracy versus precision with a field example.",
    "Describe how survey errors are prevented and checked."
  ],
  "sections": [
    {
      "heading": "Why projects start with surveying",
      "html": "<p>Surveying measures the position, elevation, and shape of land and structures. Before design, it records existing conditions; during construction, it places work in the right location; after construction, it proves what was built. Every later trade depends on these measurements being right.</p>\n<p>A small survey error early becomes a large construction error later. A building corner placed a foot off can violate setbacks, misalign utilities, and force expensive corrections. Managers treat survey control as project infrastructure, protected like any other critical system.</p>"
    },
    {
      "heading": "Kinds of surveys",
      "html": "<p>Boundary surveys establish legal property lines. Topographic surveys map elevations and features such as trees, utilities, and structures. Control surveys establish accurate reference points that other work ties into. Construction layout uses those references to stake buildings, roads, and utilities for building.</p>\n<p>Each survey answers a different question, and using the wrong one causes trouble. A topographic map does not prove a property line, and a boundary survey does not give grading elevations. Managers confirm which survey they hold and what decisions it can support.</p>"
    },
    {
      "heading": "Datums and benchmarks",
      "html": "<p>A datum is the reference system for positions and elevations. Horizontal datums define coordinates such as northing and easting; vertical datums define elevation zero, often tied to mean sea level. A benchmark is a marked point with a known elevation used to start and check leveling work.</p>\n<p>Mixing datums is a classic blunder. Elevations from one datum cannot be compared with another without conversion. Managers confirm the datum stated on the drawings, protect benchmarks from disturbance, and require a check shot on a second benchmark before layout begins.</p>"
    },
    {
      "heading": "Accuracy and precision",
      "html": "<p>Precision describes how closely repeated measurements agree with each other. Accuracy describes how close a measurement is to the true value. A crew can be precise but inaccurate if it measures carefully from a wrong starting point — every shot agrees, and every shot is wrong.</p>\n<p>Good practice pursues both: careful technique for precision, and independent checks against known control for accuracy. Managers ask how layout was checked, not just how it was measured. Closing a level loop back to the starting benchmark is the simplest accuracy proof.</p>"
    },
    {
      "heading": "Preventing and catching errors",
      "html": "<p>Survey errors come in three kinds: blunders (reading the wrong mark), systematic errors (a misadjusted instrument), and random errors (small unavoidable scatter). Blunders are the dangerous ones because they are large and often consistent. Redundant measurements and closure checks catch them.</p>\n<p>Simple habits prevent most problems: read backs, record immediately, check closures, and verify against a second known point. Managers protect control points with flagging and offsets, and re-establish disturbed points from original control rather than guessing. Survey records filed daily make disputes solvable.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "datum",
      "def": "the reference system defining positions or elevations"
    },
    {
      "term": "benchmark",
      "def": "a marked point of known elevation used for leveling"
    },
    {
      "term": "control point",
      "def": "an accurately located reference point for layout work"
    },
    {
      "term": "topographic survey",
      "def": "a survey mapping elevations and surface features"
    },
    {
      "term": "accuracy",
      "def": "closeness of a measurement to the true value"
    },
    {
      "term": "precision",
      "def": "closeness of repeated measurements to each other"
    }
  ],
  "video": {
    "title": "How does land surveying work?",
    "embedUrl": "https://www.youtube.com/embed/SPCewaAfqPA",
    "note": "Watch how surveying establishes position and elevation, then connect each tool to the survey types in the reading.",
    "more": [
      {
        "title": "How to Read a Site Plan",
        "embedUrl": "https://www.youtube.com/embed/zzJJCKZHf3I",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "How to Use a Laser Level for Beginners",
        "embedUrl": "https://www.youtube.com/embed/qsmbw_9wiDQ",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> A benchmark elevation is 100.00 ft. A point measures 2.35 ft higher. What is its elevation?</p>",
      "solution": "<p><strong>Answer:</strong> 100.00 + 2.35 = <strong>102.35 ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Two measurements of a line read 50.02 ft and 50.04 ft; the true length is 50.50 ft. Are the measurements precise, accurate, or both? Explain.</p>",
      "solution": "<p><strong>Answer:</strong> They are <strong>precise but not accurate</strong>: they agree within 0.02 ft, yet both miss the true length by about half a foot, suggesting a wrong starting point or instrument issue.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A level loop starts at elevation 200.00 ft and closes at 200.03 ft. What is the misclosure?</p>",
      "solution": "<p><strong>Answer:</strong> 200.03 − 200.00 = <strong>0.03 ft</strong> misclosure.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Coordinates change from northing 1,000 to 1,060 and easting 2,000 to 2,080. Compute the straight-line distance.</p>",
      "solution": "<p><strong>Answer:</strong> ΔN = 60, ΔE = 80. Distance = √(60² + 80²) = √(3,600 + 6,400) = √10,000 = <strong>100 ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Explain in three sentences why a topographic survey cannot prove a property line.</p>",
      "solution": "<p><strong>Answer:</strong> Topographic surveys map physical features and elevations, not legal boundaries. Property lines come from deeds, monuments, and boundary survey analysis. Only a boundary survey by a licensed surveyor establishes the legal line.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> A point is 3.20 ft below a benchmark at 150.00 ft. What is its elevation?</p>",
      "solution": "<p><strong>Answer:</strong> 150.00 − 3.20 = <strong>146.80 ft</strong>.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What is a benchmark?",
      "choices": [
        "A marked point of known elevation",
        "A property corner",
        "A type of total station",
        "A grading plan"
      ],
      "answer": 0,
      "explanation": "Correct: (a). A benchmark is a reference point whose elevation is known and used for leveling."
    },
    {
      "q": "Precise but inaccurate measurements are best described how?",
      "choices": [
        "They scatter widely around truth",
        "They agree with each other but miss the true value",
        "They are always correct",
        "They need no checks"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Precision is agreement among repeats; accuracy is closeness to truth."
    },
    {
      "q": "ΔN = 30 ft and ΔE = 40 ft. The distance is what?",
      "choices": [
        "35 ft",
        "70 ft",
        "50 ft",
        "120 ft"
      ],
      "answer": 2,
      "explanation": "Correct: (c). √(30² + 40²) = √(900 + 1,600) = √2,500 = 50 ft."
    },
    {
      "q": "Which survey establishes legal property lines?",
      "choices": [
        "Topographic",
        "Construction layout",
        "Control only",
        "Boundary"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Boundary surveys determine legal property lines from records and monuments."
    },
    {
      "q": "A level loop closes 0.04 ft from its start. This difference is called what?",
      "choices": [
        "Misclosure",
        "Backsight",
        "Datum",
        "Offset"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Misclosure is the difference between starting and closing elevations on the same point."
    },
    {
      "q": "Point elevation: benchmark 500.00 ft, point 1.75 ft lower. Elevation is what?",
      "choices": [
        "500.00 ft",
        "498.25 ft",
        "501.75 ft",
        "502.50 ft"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 500.00 − 1.75 = 498.25 ft."
    },
    {
      "q": "Mixing vertical datums without conversion causes what?",
      "choices": [
        "Better accuracy",
        "Faster layout",
        "Elevations that cannot be compared correctly",
        "No effect"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Different datums have different zeros, so unconverted elevations mislead every comparison."
    },
    {
      "q": "Which error type is a misread rod mark?",
      "choices": [
        "Random",
        "Systematic",
        "Closure",
        "Blunder"
      ],
      "answer": 3,
      "explanation": "Correct: (d). A blunder is a human mistake such as reading or recording the wrong value."
    }
  ],
  "studyGuide": "<h3>Surveying Fundamentals — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Surveying establishes position and elevation for design, construction, and verification. Boundary, topographic, control, and layout surveys answer different questions and are not interchangeable. Datums define the reference system, benchmarks anchor elevations, and accuracy requires independent checks against known control — precision alone can still be wrong. Closure checks and protected control points catch blunders before they become construction errors.</p>\n<p><strong>Self-check:</strong> Explain each key term in plain words and work one assignment problem without looking. If you can do both, you have this module.</p>"
};
