// cman105 - Module 6: Volume & Earthwork Calculations
module.exports = {
  "number": 6,
  "slug": "volume-and-earthwork-calculations",
  "title": "Volume & Earthwork Calculations",
  "estTime": "3-4 hours",
  "objectives": [
    "Compute volumes with the average-end-area method.",
    "Distinguish bank, loose, and compacted cubic yards.",
    "Apply swell and shrinkage factors to earthwork quantities.",
    "Explain cut, fill, and balance in site grading.",
    "Describe how quantities are checked in the field."
  ],
  "sections": [
    {
      "heading": "Cut, fill, and balance",
      "html": "<p>Earthwork moves soil from cut areas to fill areas. A balanced site uses its own cut to build its fills, minimizing imported or exported material. Designers adjust grading to approach balance, but soil type, compaction, and unsuitable material often prevent perfect balance.</p>\n<p>Managers track cut and fill separately because they cost differently. Excavating, hauling, placing, and compacting each have production rates and prices. A single net number hides where the money goes.</p>"
    },
    {
      "heading": "Average-end-area volumes",
      "html": "<p>The average-end-area method computes volume between two cross-sections: average their areas, multiply by the distance between them. Volume = (A₁ + A₂) ÷ 2 × L. Dividing by 27 converts cubic feet to cubic yards. The method suits roads, trenches, and graded strips with regular sections.</p>\n<p>Accuracy improves with closer sections where ground changes quickly. Managers check that sections represent the ground, especially at breaks in slope. Modern software integrates surfaces directly, but the average-end-area check remains a fast way to audit a quantity.</p>"
    },
    {
      "heading": "Bank, loose, and compacted yards",
      "html": "<p>Soil changes volume as it is handled. Bank cubic yards measure soil in place. Loose cubic yards measure it after excavation, when it has swelled. Compacted cubic yards measure it after placement and compaction, when it usually occupies less than bank volume. Contracts must state which measure is paid.</p>\n<p>Confusing measures creates instant disputes. A truck holds loose yards; the ground held bank yards; the finished fill is compacted yards. Managers convert with project factors and state the basis on every quantity report.</p>"
    },
    {
      "heading": "Swell and shrinkage",
      "html": "<p>Swell is the percent increase from bank to loose volume; shrinkage is the percent decrease from bank to compacted volume. If 1,000 bank yards swell 25%, trucks haul 1,250 loose yards. If the same soil shrinks 10% when compacted, it builds 900 compacted yards of fill.</p>\n<p>Factors come from soil type and testing, not habit. Clay swells and shrinks more than sand. Managers verify factors against field measurements early in the job and adjust haul plans before fleets are committed.</p>"
    },
    {
      "heading": "Checking quantities in the field",
      "html": "<p>Field checks compare surveyed cross-sections or surfaces before and after work. Truck counts estimate loose volume; density tests confirm compaction but not quantity. The reliable check is measurement: original ground, finished grade, and the volume between them.</p>\n<p>Managers survey original ground before disturbance, because it cannot be recreated later. Progress quantities tied to surveyed surfaces prevent end-of-job arguments. Photos and daily haul records support, but never replace, measurement.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "average-end-area method",
      "def": "volume from averaging two section areas times their spacing"
    },
    {
      "term": "bank cubic yard",
      "def": "soil volume measured in place before excavation"
    },
    {
      "term": "loose cubic yard",
      "def": "soil volume after excavation and swell"
    },
    {
      "term": "compacted cubic yard",
      "def": "soil volume after placement and compaction"
    },
    {
      "term": "swell",
      "def": "percent volume increase from bank to loose soil"
    },
    {
      "term": "shrinkage",
      "def": "percent volume decrease from bank to compacted soil"
    }
  ],
  "video": {
    "title": "Earthwork & Excavation",
    "embedUrl": "https://www.youtube.com/embed/kFt3ZcbPXA8",
    "note": "Watch earthwork being moved and graded, then track one load through bank, loose, and compacted measures.",
    "more": [
      {
        "title": "How to Read a Grading Plan",
        "embedUrl": "https://www.youtube.com/embed/HlSyS3I0dXY",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "Dirt Types & Their Influence on Grading",
        "embedUrl": "https://www.youtube.com/embed/ROwDMXUFcn4",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Sections of 100 sq ft and 140 sq ft are 50 ft apart. Compute volume in cubic yards.</p>",
      "solution": "<p><strong>Answer:</strong> Average area: (100 + 140) ÷ 2 = 120 sq ft. Volume: 120 × 50 = 6,000 cu ft. Convert: 6,000 ÷ 27 = <strong>222.2 CY</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> 800 bank CY swell 20%. How many loose CY are hauled?</p>",
      "solution": "<p><strong>Answer:</strong> 800 × 1.20 = <strong>960 loose CY</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> 1,000 bank CY shrink 10% when compacted. How much compacted fill results?</p>",
      "solution": "<p><strong>Answer:</strong> 1,000 × 0.90 = <strong>900 compacted CY</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A trench 200 ft long has average cross-section 12 sq ft. Compute excavation in CY.</p>",
      "solution": "<p><strong>Answer:</strong> 200 × 12 = 2,400 cu ft. 2,400 ÷ 27 = <strong>88.9 CY</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> A site cuts 5,000 bank CY and needs 4,200 compacted CY of fill. Shrinkage is 10%. Is cut sufficient? Show work.</p>",
      "solution": "<p><strong>Answer:</strong> Compacted yield: 5,000 × 0.90 = 4,500 CY. Need is 4,200 CY, so <strong>yes</strong>, with 300 compacted CY to spare.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Sections 80 and 120 sq ft, 27 ft apart. Compute CY.</p>",
      "solution": "<p><strong>Answer:</strong> Average: 100 sq ft. Volume: 100 × 27 = 2,700 cu ft. 2,700 ÷ 27 = <strong>100 CY</strong>.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Average-end-area volume equals what?",
      "choices": [
        "(A₁+A₂)÷2×L",
        "(A₁+A₂)×L",
        "A₁×A₂×L",
        "(A₁−A₂)×L"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Average the two end areas, then multiply by the distance between them."
    },
    {
      "q": "Sections 60 and 100 sq ft, 54 ft apart. Volume in CY is what?",
      "choices": [
        "320 CY",
        "160 CY",
        "4,320 CY",
        "8,640 CY"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Average 80 × 54 = 4,320 cu ft; 4,320 ÷ 27 = 160 CY."
    },
    {
      "q": "500 bank CY swell 25%. Loose volume is what?",
      "choices": [
        "400 CY",
        "525 CY",
        "625 CY",
        "750 CY"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 500 × 1.25 = 625 loose CY."
    },
    {
      "q": "2,000 bank CY shrink 15%. Compacted volume is what?",
      "choices": [
        "1,850 CY",
        "2,000 CY",
        "2,300 CY",
        "1,700 CY"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 2,000 × 0.85 = 1,700 compacted CY."
    },
    {
      "q": "Trucks carry soil measured as what?",
      "choices": [
        "Loose yards",
        "Bank yards",
        "Compacted yards",
        "Square yards"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Excavated soil in a truck has swelled, so it is measured loose."
    },
    {
      "q": "A trench 100 ft × 3 ft wide × 4 ft deep holds what volume?",
      "choices": [
        "120 CY",
        "44.4 CY",
        "400 CY",
        "1,200 CY"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 100 × 3 × 4 = 1,200 cu ft; 1,200 ÷ 27 = 44.4 CY."
    },
    {
      "q": "A balanced site is one where what holds?",
      "choices": [
        "No soil moves",
        "Trucks are banned",
        "Cut supplies the fill needed",
        "Soil never compacts"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Balance means onsite cut, adjusted for shrinkage, meets fill demand."
    },
    {
      "q": "Original ground must be surveyed before disturbance because what?",
      "choices": [
        "It is faster",
        "Trucks need it",
        "It sets datums",
        "It cannot be recreated after grading"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Once ground is moved, the original surface exists only in the survey record."
    }
  ],
  "studyGuide": "<h3>Volume & Earthwork Calculations — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Earthwork quantities use average-end-area volumes: average section areas times spacing, converted at 27 cubic feet per cubic yard. Bank, loose, and compacted yards measure the same soil in different states, linked by swell and shrinkage factors from the actual soil. Balanced sites match cut yield to fill need. Surveyed original ground and finished surfaces — not truck counts — prove quantities.</p>\n<p><strong>Self-check:</strong> Explain each key term in plain words and work one assignment problem without looking. If you can do both, you have this module.</p>"
};
