// cman105 - Module 9: Grading & Site Utilities Layout
module.exports = {
  "number": 9,
  "slug": "grading-and-site-utilities-layout",
  "title": "Grading & Site Utilities Layout",
  "estTime": "3-4 hours",
  "objectives": [
    "Read a grading plan for finished elevations and drainage direction.",
    "Compute grade elevations along a sloped line.",
    "Explain pipe slope, invert elevations, and cover.",
    "Describe layout for storm, sanitary, and water utilities.",
    "Explain trench safety and inspection basics for utility work."
  ],
  "sections": [
    {
      "heading": "Reading the grading plan",
      "html": "<p>Grading plans show existing and proposed contours, spot elevations, and drainage structures. Proposed contours that bend uphill around a building show water being directed away. Finished floor elevations, pad elevations, and swale inverts tie the whole site together vertically.</p>\n<p>Managers read grading plans by following water. Every roof, pad, and parking lot must drain somewhere legal and safe. If a plan ponds water at a door or sends it to a neighbor, the time to say so is before earthwork, not after paving.</p>"
    },
    {
      "heading": "Grade arithmetic",
      "html": "<p>Elevation along a uniform slope changes linearly: elevation at distance d equals starting elevation plus slope times d, with sign for rise or fall. A swale starting at 100.00 ft falling 1% drops 0.01 ft per foot, reaching 99.50 ft at 50 ft. Pipe inverts follow the same arithmetic.</p>\n<p>Most grading errors are arithmetic or sign errors. Managers recompute a few elevations on every plan and stake set. A fall drawn as a rise builds a pond where a drain was promised.</p>"
    },
    {
      "heading": "Pipe slope, invert, and cover",
      "html": "<p>Pipe slope is invert drop divided by pipe length, often expressed in percent or feet per hundred feet. Invert is the inside bottom of the pipe where flow runs. Cover is the soil depth above the pipe, protecting it from loads and frost. All three must satisfy the design simultaneously.</p>\n<p>Sanitary and storm pipes need enough slope to flow but not so much that structures become excessively deep. Layout sets invert stakes at structures and checks pipe grade during installation with levels or lasers. A pipe laid flat or back-sloped fails inspection and function alike.</p>"
    },
    {
      "heading": "Utility layout and conflicts",
      "html": "<p>Site utilities — water, sanitary, storm, electric, gas, communications — share crowded corridors. Layout stakes each line from control, and crossing points are checked for vertical separation. Existing utilities are located and potholed where crossings are tight, because drawings of old utilities are often approximate.</p>\n<p>Managers sequence utility installation from deepest to shallowest where possible, so trenches do not undermine finished lines. Coordination drawings overlay all utilities to find conflicts on paper. Field changes to avoid conflicts need design approval, not trench-side improvisation.</p>"
    },
    {
      "heading": "Trench safety and inspection",
      "html": "<p>Excavations can collapse without warning, so trench protective systems — sloping, shoring, or shielding — are required by safety rules based on depth and soil. A competent person inspects excavations daily and after rain. Utility work also needs bedding, backfill in lifts, and compaction testing before pavement covers it.</p>\n<p>Managers never trade trench safety for schedule. Protective systems, safe access, and spoil placement are planned with the layout, not added after digging. Inspections of pipe grade, bedding, and joints happen before backfill hides them.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "finished grade",
      "def": "the final ground or pavement elevation after construction"
    },
    {
      "term": "invert",
      "def": "the inside bottom elevation of a pipe"
    },
    {
      "term": "cover",
      "def": "soil depth above a buried pipe"
    },
    {
      "term": "pipe slope",
      "def": "invert drop divided by pipe length"
    },
    {
      "term": "potholing",
      "def": "excavating small holes to confirm existing utility locations"
    },
    {
      "term": "bedding",
      "def": "prepared material supporting a pipe in its trench"
    }
  ],
  "video": {
    "title": "How to Read a Grading Plan",
    "embedUrl": "https://www.youtube.com/embed/HlSyS3I0dXY",
    "note": "Watch a grading plan translated to stakes, then verify one pipe slope with the arithmetic.",
    "more": [
      {
        "title": "Earthwork & Excavation",
        "embedUrl": "https://www.youtube.com/embed/kFt3ZcbPXA8",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "How to Read a Site Plan",
        "embedUrl": "https://www.youtube.com/embed/zzJJCKZHf3I",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> A swale starts at 105.00 ft and falls 2% for 80 ft. Compute end elevation.</p>",
      "solution": "<p><strong>Answer:</strong> Drop: 0.02 × 80 = 1.60 ft. End: 105.00 − 1.60 = <strong>103.40 ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> A pipe drops from invert 98.50 ft to 97.90 ft over 60 ft. Compute slope percent.</p>",
      "solution": "<p><strong>Answer:</strong> Drop: 0.60 ft. Slope: 0.60 ÷ 60 × 100 = <strong>1%</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Ground elevation is 102.00 ft; pipe top is at 98.50 ft. Compute cover.</p>",
      "solution": "<p><strong>Answer:</strong> 102.00 − 98.50 = <strong>3.50 ft</strong> of cover.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A pipe at 0.5% slope runs 200 ft. How much does the invert drop?</p>",
      "solution": "<p><strong>Answer:</strong> 0.005 × 200 = <strong>1.00 ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Starting invert 90.00 ft, slope 1.5%, length 120 ft. Compute ending invert.</p>",
      "solution": "<p><strong>Answer:</strong> Drop: 0.015 × 120 = 1.80 ft. Ending invert: 90.00 − 1.80 = <strong>88.20 ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Explain in three sentences why utilities are usually installed deepest first.</p>",
      "solution": "<p><strong>Answer:</strong> Deeper trenches dug later would undermine shallower finished lines. Installing deep lines first lets shallower work cross above without disturbing them. The sequence reduces rework and damage.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Pipe slope equals what?",
      "choices": [
        "Invert drop ÷ length",
        "Length ÷ drop",
        "Cover ÷ length",
        "Depth × length"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Slope is the invert drop divided by the pipe length."
    },
    {
      "q": "Invert falls 1.2 ft over 120 ft. Slope is what?",
      "choices": [
        "0.5%",
        "1%",
        "2%",
        "10%"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 1.2 ÷ 120 × 100 = 1%."
    },
    {
      "q": "A grade starts at 200.00 ft, rises 3% for 50 ft. End elevation is what?",
      "choices": [
        "198.50 ft",
        "200.00 ft",
        "201.50 ft",
        "203.00 ft"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Rise: 0.03 × 50 = 1.50 ft; 200.00 + 1.50 = 201.50 ft."
    },
    {
      "q": "Cover over a pipe protects it mainly from what?",
      "choices": [
        "Sunlight",
        "Noise",
        "Paint",
        "Loads and frost"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Soil cover shields pipe from surface loads and freezing depth."
    },
    {
      "q": "Pipe at 2% over 75 ft drops how much?",
      "choices": [
        "1.5 ft",
        "0.75 ft",
        "3 ft",
        "7.5 ft"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 0.02 × 75 = 1.5 ft."
    },
    {
      "q": "Potholing is used to do what?",
      "choices": [
        "Set grades",
        "Confirm existing utility locations",
        "Compact soil",
        "Test concrete"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Potholes expose utilities so their true position and depth are known."
    },
    {
      "q": "Invert 85.00 ft, slope 1%, length 90 ft. Ending invert is what?",
      "choices": [
        "85.00 ft",
        "85.90 ft",
        "84.10 ft",
        "86.00 ft"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Drop: 0.01 × 90 = 0.90 ft; 85.00 − 0.90 = 84.10 ft."
    },
    {
      "q": "Trench protective systems are required primarily to prevent what?",
      "choices": [
        "Water entry",
        "Pipe damage",
        "Delays",
        "Cave-ins injuring workers"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Shoring, sloping, and shielding protect workers from excavation collapse."
    }
  ],
  "studyGuide": "<h3>Grading & Site Utilities Layout — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Grading plans direct water with contours, spot elevations, and structure inverts. Grade arithmetic is linear: elevation changes by slope times distance, with careful signs. Pipe slope is invert drop over length, and cover must protect pipe from loads and frost at the same time. Utilities are coordinated on paper, potholed at conflicts, installed deepest first, and inspected before backfill — with trench protection planned from the start.</p>\n<p><strong>Self-check:</strong> Explain each key term in plain words and work one assignment problem without looking. If you can do both, you have this module.</p>"
};
