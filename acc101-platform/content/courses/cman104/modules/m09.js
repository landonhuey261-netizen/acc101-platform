// cman104 - Module 9: Soil Compaction & Bearing Capacity
module.exports = {
  "number": 9,
  "slug": "soil-compaction-and-bearing-capacity",
  "title": "Soil Compaction & Bearing Capacity",
  "estTime": "3-4 hours",
  "objectives": [
    "Explain why compaction improves soil performance.",
    "Describe moisture-density relationships and optimum moisture.",
    "Compute percent compaction from field and laboratory densities.",
    "Explain bearing capacity and settlement in plain terms.",
    "Describe common field density tests and lift practices."
  ],
  "sections": [
    {
      "heading": "Why we compact",
      "html": "<p>Loose soil contains air voids that compress under load, causing settlement. Compaction squeezes particles together, increasing density, strength, and stability while reducing future settlement and water entry. Roads, slabs, and foundations all assume the soil beneath was compacted to a specified density.</p>\n<p>Compaction is done in layers called lifts, each thin enough for the equipment to densify fully. Thick lifts compact at the top and stay loose below, creating hidden weak zones. Managers confirm lift thickness and equipment match the soil type before work begins.</p>"
    },
    {
      "heading": "Moisture and density",
      "html": "<p>For a given compactive effort, soil reaches a maximum dry density at an optimum moisture content. Too dry, and particles resist rearrangement; too wet, and water fills voids and the soil pumps under rollers. Laboratory tests such as the Proctor test establish the maximum density and optimum moisture for each soil.</p>\n<p>Field crews aim near optimum moisture, adjusting with water or drying as weather dictates. Rain, hot sun, and changing soil sources all shift the target during a shift. Managers who watch moisture as closely as roller passes get passing densities without rework.</p>"
    },
    {
      "heading": "Percent compaction",
      "html": "<p>Percent compaction compares field dry density with the laboratory maximum: field density divided by lab maximum, times 100. Specifications commonly require values such as 95% under structures or pavements, with the exact requirement set by the project documents. A failing area is reworked and retested, not averaged away.</p>\n<p>Dry density must be computed from wet density and moisture content. For example, a wet density of 132 lb/cu ft at 10% moisture gives a dry density of 132 ÷ 1.10 = 120 lb/cu ft. Managers check that test reports show moisture, wet density, dry density, and the lab reference used.</p>"
    },
    {
      "heading": "Bearing capacity and settlement",
      "html": "<p>Bearing capacity is the soil pressure a foundation can apply without shear failure or excessive settlement. Allowable bearing pressure from the geotechnical report already includes safety margin, so foundations are sized so applied pressure stays at or below it. Pressure equals load divided by footing area.</p>\n<p>Settlement matters as much as failure. Uniform settlement may be tolerable; differential settlement — one part sinking more than another — cracks walls and misaligns doors. Compaction, proper footing sizing, and avoiding soft pockets all aim at keeping settlement small and even.</p>"
    },
    {
      "heading": "Field testing and proof rolling",
      "html": "<p>Field density is commonly measured by nuclear gauge or sand-cone methods, each comparing in-place density and moisture with the lab reference. Tests are located to represent the work, with extra tests where soil or effort changed. Proof rolling — driving loaded equipment over the surface — reveals soft spots that point tests might miss.</p>\n<p>Records tie each test to a location, lift, and date. When a test fails, the area is scarified, moisture-adjusted, recompacted, and retested before covering. Managers protect the schedule by testing early in each lift, not after the next lift buries a problem.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "lift",
      "def": "a layer of soil placed and compacted at one time"
    },
    {
      "term": "optimum moisture",
      "def": "the moisture content giving maximum dry density for a given effort"
    },
    {
      "term": "percent compaction",
      "def": "field dry density divided by laboratory maximum, times 100"
    },
    {
      "term": "bearing capacity",
      "def": "soil pressure a foundation can apply without failure or excess settlement"
    },
    {
      "term": "differential settlement",
      "def": "uneven sinking of different parts of a structure"
    },
    {
      "term": "proof rolling",
      "def": "driving loaded equipment over soil to reveal soft spots"
    }
  ],
  "video": {
    "title": "Earthwork & Excavation",
    "embedUrl": "https://www.youtube.com/embed/kFt3ZcbPXA8",
    "note": "Watch how earthwork is placed and checked, then connect each pass of equipment to density and moisture control.",
    "more": [
      {
        "title": "Soil Testing for New Home Foundation",
        "embedUrl": "https://www.youtube.com/embed/OtLgLtV07WM",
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
      "prompt": "<p><strong>Problem 1.</strong> Lab maximum dry density is 125 lb/cu ft; field dry density is 120 lb/cu ft. Compute percent compaction.</p>",
      "solution": "<p><strong>Answer:</strong> 120 ÷ 125 × 100 = <strong>96%</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> A wet density of 143 lb/cu ft is measured at 10% moisture. Compute dry density.</p>",
      "solution": "<p><strong>Answer:</strong> Dry density = 143 ÷ 1.10 = <strong>130 lb/cu ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A footing carries 60,000 lb on 20 sq ft. Compute soil pressure.</p>",
      "solution": "<p><strong>Answer:</strong> 60,000 ÷ 20 = <strong>3,000 psf</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Allowable bearing pressure is 2,500 psf. A column load is 50,000 lb. What footing area is required?</p>",
      "solution": "<p><strong>Answer:</strong> Area = 50,000 ÷ 2,500 = <strong>20 sq ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Explain in three sentences why a lift that is too thick fails density tests at depth.</p>",
      "solution": "<p><strong>Answer:</strong> Compactive energy fades with depth, so the bottom of a thick lift stays loose. Surface tests may pass while deeper soil remains weak. Thinner lifts let equipment densify the full layer.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Field dry density is 114 lb/cu ft; lab maximum is 120 lb/cu ft; specification requires 95%. Does the test pass?</p>",
      "solution": "<p><strong>Answer:</strong> Percent: 114 ÷ 120 × 100 = <strong>95%</strong>. Yes, it exactly meets the 95% requirement.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Percent compaction is computed how?",
      "choices": [
        "Field dry density ÷ lab maximum × 100",
        "Lab ÷ field × 100",
        "Wet ÷ dry × 100",
        "Load ÷ area"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Percent compaction compares field dry density with the laboratory maximum dry density."
    },
    {
      "q": "Field 117, lab maximum 130. Percent compaction is what?",
      "choices": [
        "85%",
        "90%",
        "95%",
        "111%"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 117 ÷ 130 × 100 = 90%."
    },
    {
      "q": "Soil pressure from 40,000 lb on 16 sq ft is what?",
      "choices": [
        "1,600 psf",
        "2,000 psf",
        "2,500 psf",
        "4,000 psf"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 40,000 ÷ 16 = 2,500 psf."
    },
    {
      "q": "At optimum moisture, soil reaches what?",
      "choices": [
        "Lowest density",
        "Zero strength",
        "Saturation",
        "Maximum dry density for that effort"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Optimum moisture gives the highest dry density for a given compactive effort."
    },
    {
      "q": "Differential settlement is dangerous mainly because it does what?",
      "choices": [
        "Cracks and distorts the structure unevenly",
        "Raises the building",
        "Improves drainage",
        "Adds strength"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Uneven sinking bends and cracks the structure, unlike uniform settlement."
    },
    {
      "q": "Wet density 121 lb/cu ft at 10% moisture gives dry density of what?",
      "choices": [
        "111 lb/cu ft",
        "110 lb/cu ft",
        "121 lb/cu ft",
        "133 lb/cu ft"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 121 ÷ 1.10 = 110 lb/cu ft."
    },
    {
      "q": "A column of 75,000 lb on soil allowing 3,000 psf needs what footing area?",
      "choices": [
        "15 sq ft",
        "20 sq ft",
        "25 sq ft",
        "30 sq ft"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 75,000 ÷ 3,000 = 25 sq ft."
    },
    {
      "q": "Proof rolling is used to do what?",
      "choices": [
        "Measure moisture",
        "Replace density tests",
        "Compact deep lifts",
        "Reveal soft spots over an area"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Proof rolling loads the surface to expose soft areas that point tests may miss."
    }
  ],
  "studyGuide": "<h3>Soil Compaction & Bearing Capacity — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Compaction removes air voids in lifts, raising density, strength, and stability. Each soil has an optimum moisture for maximum dry density, found by laboratory testing. Percent compaction is field dry density divided by the lab maximum, and dry density comes from wet density divided by one plus moisture. Bearing pressure is load divided by footing area and must stay within the geotechnical allowable, while differential settlement is the failure mode managers work hardest to prevent.</p>\n<p><strong>Self-check:</strong> Explain each key term in plain words and work one assignment problem without looking. If you can do both, you have this module.</p>"
};
