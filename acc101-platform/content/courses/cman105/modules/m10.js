// cman105 - Module 10: Field Engineering Calculations
module.exports = {
  "number": 10,
  "slug": "field-engineering-calculations",
  "title": "Field Engineering Calculations",
  "estTime": "3-4 hours",
  "objectives": [
    "Convert between feet, inches, and decimal feet accurately.",
    "Compute areas and volumes for common field shapes.",
    "Use slope and grade conversions between percent, ratio, and degrees conceptually.",
    "Check layout dimensions with coordinate differences.",
    "Describe rounding, units, and significant figures in field math."
  ],
  "sections": [
    {
      "heading": "Units without tears",
      "html": "<p>Field math mixes feet, inches, and decimal feet. One foot contains 12 inches, so 3 inches is 0.25 ft and 5 ft 6 in. is 5.50 ft. Most layout blunders involving units come from treating 5.6 ft as 5 ft 6 in. — it is actually 5 ft 7.2 in.</p>\n<p>Managers standardize: survey data in decimal feet, architectural dimensions in feet and inches, and conversions shown in calculations. Writing units on every number prevents the silent errors that unitless arithmetic invites.</p>"
    },
    {
      "heading": "Areas and volumes in the field",
      "html": "<p>Rectangle area is length times width; triangle area is half base times height; circle area is πr². Volumes multiply area by thickness or length. These three shapes cover most field quantities: slabs, footings, trenches, and stockpiles approximated as prisms.</p>\n<p>Irregular areas are divided into rectangles and triangles, measured, and summed. The habit of sketching the shape and labeling dimensions catches missing pieces. Managers estimate independently before accepting software quantities, because software computes exactly what it was told, right or wrong.</p>"
    },
    {
      "heading": "Slope conversions",
      "html": "<p>Slope can be stated as percent, as a ratio such as 1:12, or as an angle. Percent equals rise over run times 100; a 1:12 slope is about 8.33%. Angle conversion uses tangent: slope percent = tan(angle) × 100. Each form suits different documents, so managers convert rather than guess.</p>\n<p>Ramps, roofs, and pipes each have customary slope languages. Converting correctly keeps a roof pitch from being built as a ramp grade. The safe habit: convert everything to percent for comparison, then convert back for layout.</p>"
    },
    {
      "heading": "Coordinate checks",
      "html": "<p>Coordinate differences give distances and directions between any two points: distance = √(ΔN² + ΔE²). Layout crews compute expected distances between staked points and measure them in the field as checks. Agreement within tolerance proves both points; disagreement locates the error.</p>\n<p>Managers ask for check distances on critical layout: building diagonals, column grids, and utility crossings. A coordinate list without field checks is data, not proof. Independent measurement converts data into confidence.</p>"
    },
    {
      "heading": "Rounding and significant figures",
      "html": "<p>Field numbers carry limited precision. Elevations to hundredths of a foot suit grading; layout dimensions may need thousandths. Rounding intermediate steps compounds error, so calculations keep extra digits until the final answer. Reporting more decimals than the measurement supports creates false confidence.</p>\n<p>Managers match reported precision to the instrument and tolerance. A tape reading to 1/16 inch does not justify thousandths of a foot. Honest precision keeps checks meaningful: agreement within real tolerance matters, not agreement in invented digits.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "decimal feet",
      "def": "feet expressed with decimal fractions instead of inches"
    },
    {
      "term": "significant figures",
      "def": "digits that carry real measurement precision"
    },
    {
      "term": "tangent",
      "def": "the ratio of opposite to adjacent sides in a right triangle"
    },
    {
      "term": "coordinate difference",
      "def": "the change in northing or easting between two points"
    },
    {
      "term": "prism",
      "def": "a solid with constant cross-section along its length"
    },
    {
      "term": "tolerance",
      "def": "allowed variation from a specified dimension"
    }
  ],
  "video": {
    "title": "How does land surveying work?",
    "embedUrl": "https://www.youtube.com/embed/SPCewaAfqPA",
    "note": "Watch field measurements being checked, then redo each conversion with units written out.",
    "more": [
      {
        "title": "The 3-4-5 Method",
        "embedUrl": "https://www.youtube.com/embed/NgVb-As5JHk",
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
      "prompt": "<p><strong>Problem 1.</strong> Convert 7 ft 9 in. to decimal feet.</p>",
      "solution": "<p><strong>Answer:</strong> 9 in. = 9 ÷ 12 = 0.75 ft. Total: <strong>7.75 ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Convert 4.35 ft to feet and inches.</p>",
      "solution": "<p><strong>Answer:</strong> 0.35 × 12 = 4.2 in. So 4.35 ft = <strong>4 ft 4.2 in.</strong></p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A triangle has base 20 ft and height 9 ft. Compute area.</p>",
      "solution": "<p><strong>Answer:</strong> ½ × 20 × 9 = <strong>90 sq ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A circular pad has radius 10 ft. Compute area using π ≈ 3.1416.</p>",
      "solution": "<p><strong>Answer:</strong> π × 10² = 3.1416 × 100 = <strong>314.16 sq ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Points differ by ΔN 45 ft and ΔE 60 ft. Compute distance.</p>",
      "solution": "<p><strong>Answer:</strong> √(45² + 60²) = √(2,025 + 3,600) = √5,625 = <strong>75 ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Convert a 1:20 slope to percent.</p>",
      "solution": "<p><strong>Answer:</strong> 1 ÷ 20 × 100 = <strong>5%</strong>.</p>"
    }
  ],
  "quiz": [
    {
      "q": "6 ft 3 in. in decimal feet is what?",
      "choices": [
        "6.25 ft",
        "6.03 ft",
        "6.30 ft",
        "6.75 ft"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 3 in. = 0.25 ft, so 6.25 ft."
    },
    {
      "q": "0.5 ft equals how many inches?",
      "choices": [
        "5 in.",
        "6 in.",
        "10 in.",
        "12 in."
      ],
      "answer": 1,
      "explanation": "Correct: (b). 0.5 × 12 = 6 inches."
    },
    {
      "q": "Triangle base 14 ft, height 6 ft. Area is what?",
      "choices": [
        "20 sq ft",
        "84 sq ft",
        "42 sq ft",
        "168 sq ft"
      ],
      "answer": 2,
      "explanation": "Correct: (c). ½ × 14 × 6 = 42 sq ft."
    },
    {
      "q": "ΔN 8 ft, ΔE 15 ft. Distance is what?",
      "choices": [
        "23 ft",
        "120 ft",
        "7 ft",
        "17 ft"
      ],
      "answer": 3,
      "explanation": "Correct: (d). √(64 + 225) = √289 = 17 ft."
    },
    {
      "q": "A 1:10 slope in percent is what?",
      "choices": [
        "10%",
        "1%",
        "5%",
        "20%"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 1 ÷ 10 × 100 = 10%."
    },
    {
      "q": "Circle radius 5 ft: area is about what?",
      "choices": [
        "15.7 sq ft",
        "78.5 sq ft",
        "31.4 sq ft",
        "157 sq ft"
      ],
      "answer": 1,
      "explanation": "Correct: (b). π × 25 ≈ 78.5 sq ft."
    },
    {
      "q": "5.6 ft equals what in feet and inches?",
      "choices": [
        "5 ft 6 in.",
        "5 ft 0.6 in.",
        "5 ft 7.2 in.",
        "6 ft 0 in."
      ],
      "answer": 2,
      "explanation": "Correct: (c). 0.6 × 12 = 7.2 in., so 5 ft 7.2 in."
    },
    {
      "q": "Keeping extra digits until the final step prevents what?",
      "choices": [
        "Slow work",
        "Unit errors",
        "Instrument error",
        "Compounding rounding error"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Early rounding accumulates through chained calculations."
    }
  ],
  "studyGuide": "<h3>Field Engineering Calculations — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Field math stands on clean units: inches divide by 12 for decimal feet, and 5.6 ft is 5 ft 7.2 in., not 5 ft 6 in. Areas and volumes build from rectangles, triangles, and circles, sketched before computing. Slopes convert among percent, ratio, and angle through rise over run. Coordinate differences check staked distances, and honest rounding keeps precision claims real.</p>\n<p><strong>Self-check:</strong> Explain each key term in plain words and work one assignment problem without looking. If you can do both, you have this module.</p>"
};
