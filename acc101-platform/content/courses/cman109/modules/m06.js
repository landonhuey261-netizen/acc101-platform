// cman109 - Module 6: Crew Analysis & Productivity in Schedules
module.exports = {
  "number": 6,
  "slug": "crew-analysis-and-productivity-in-schedules",
  "title": "Crew Analysis & Productivity in Schedules",
  "estTime": "3-4 hours",
  "objectives": [
    "Convert quantities and crew output into durations.",
    "Resize crews to meet duration targets.",
    "Adjust durations for productivity factors.",
    "Balance crew size, duration, and cost.",
    "Check schedule durations against estimate crews."
  ],
  "sections": [
    {
      "heading": "Durations come from crews",
      "html": "<p>Schedule durations are crew decisions: duration = quantity ÷ daily output of the assigned crew. Doubling crew output halves duration only when work can split without interference. The estimate’s crew analysis supplies the output rates the schedule uses.</p>\n<p>Example: 600 square feet of wall at crew output 100 per day takes 6 days. A second identical crew on a separate wall section could finish in 3 days if both sections are available and materials support both crews.</p>"
    },
    {
      "heading": "Sizing crews to target durations",
      "html": "<p>Crew sizing runs the formula backward: required daily output = quantity ÷ target duration. To finish 600 square feet in 4 days requires 150 per day. If one crew produces 100, the plan needs a larger crew, a second crew, or a longer duration.</p>\n<p>Crew sizing must respect work-face limits. Ten workers in a small room produce less per worker. Productivity factors from CMAN 108 adjust output for congestion and conditions before sizing.</p>"
    },
    {
      "heading": "Productivity factors in schedules",
      "html": "<p>Adjusted output = base output × efficiency factor; duration = quantity ÷ adjusted output. Base 100/day at 0.80 efficiency gives 80/day, stretching 400 units from 4 days to 5 days. Schedule durations built on unadjusted output promise dates crews cannot meet.</p>\n<p>Overtime changes both output and cost: more hours at premium pay with declining hourly productivity. Schedule recovery through overtime must model both effects honestly.</p>"
    },
    {
      "heading": "Crew continuity",
      "html": "<p>Crews work best moving continuously from area to area without idle gaps. Scheduling crew continuity (as in linear or line-of-balance thinking) sequences repetitive work so crews flow. Gaps waste paid crew time or force demobilization and remobilization.</p>\n<p>Continuity can lengthen individual activity windows while reducing total cost. The schedule balances finish date against crew efficiency rather than minimizing every duration.</p>"
    },
    {
      "heading": "Checking durations",
      "html": "<p>Duration checks compare schedule durations with estimate labor hours: labor hours ÷ (crew size × hours per day) should equal duration. Mismatches reveal inconsistent crews between estimate and schedule. Both documents must be corrected to one crew plan.</p>\n<p>Field output records update the rates. Actual daily output by crew and condition refines future durations, closing the controls loop.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "crew output",
      "def": "quantity a crew produces per day"
    },
    {
      "term": "duration",
      "def": "quantity divided by crew output"
    },
    {
      "term": "efficiency factor",
      "def": "multiplier correcting base output"
    },
    {
      "term": "work face",
      "def": "area available for a crew to work"
    },
    {
      "term": "crew continuity",
      "def": "keeping crews moving without idle gaps"
    },
    {
      "term": "required output",
      "def": "quantity divided by target duration"
    },
    {
      "term": "remobilization",
      "def": "bringing a crew or equipment back after leaving"
    }
  ],
  "video": {
    "title": "Resource Leveling in Project Management (With a Real Example)",
    "embedUrl": "https://www.youtube.com/embed/qybOkQu96to",
    "note": "Watch for the core ideas of this module in plain language, then connect each example back to the terms and worked problems in the reading.",
    "more": [
      {
        "title": "6.5 Develop Schedule | PMBOK Video Course",
        "embedUrl": "https://www.youtube.com/embed/ceDrty63cug",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "How to Determine the Critical Path and Project Duration? Learn the Critical Path Method with Example",
        "embedUrl": "https://www.youtube.com/embed/aCoMEmJUSmU",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "Construction Project Management Fundamentals (Build Show Live 2025)",
        "embedUrl": "https://www.youtube.com/embed/zZxVBhwTKqM",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Quantity 600 units, crew output 100/day. Duration?</p>",
      "solution": "<p><strong>Answer:</strong> 600 ÷ 100 = 6 days.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Finish 600 units in 4 days. Required daily output?</p>",
      "solution": "<p><strong>Answer:</strong> 600 ÷ 4 = 150 units per day.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Base output 120/day, efficiency 0.75. Adjusted output and duration for 450 units?</p>",
      "solution": "<p><strong>Answer:</strong> Adjusted = 90/day. Duration = 450 ÷ 90 = 5 days.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Labor hours 320, crew of 5 at 8 hr/day. Duration?</p>",
      "solution": "<p><strong>Answer:</strong> Crew provides 40 hr/day. 320 ÷ 40 = 8 days.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Two crews each 50/day work parallel areas, quantity 400. Duration?</p>",
      "solution": "<p><strong>Answer:</strong> Combined 100/day. 400 ÷ 100 = 4 days.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> One crew 60/day needs 10 days for 600 units. Output needed for 6 days?</p>",
      "solution": "<p><strong>Answer:</strong> 600 ÷ 6 = 100 units per day.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Quantity 900, output 150/day. Duration?",
      "choices": [
        "0.17 days",
        "60 days",
        "6 days",
        "15 days"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 900 ÷ 150 = 6 days."
    },
    {
      "q": "Target 5 days for 500 units requires output:",
      "choices": [
        "2,500/day",
        "50/day",
        "5/day",
        "100/day"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 500 ÷ 5 = 100 per day."
    },
    {
      "q": "Base output 80/day × 0.75 efficiency =",
      "choices": [
        "60/day",
        "107/day",
        "80/day",
        "20/day"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 80 × 0.75 = 60 per day."
    },
    {
      "q": "Labor 480 hours, crew 6 × 8 hr/day. Duration?",
      "choices": [
        "80 days",
        "10 days",
        "6 days",
        "48 days"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 480 ÷ 48 = 10 days."
    },
    {
      "q": "Crew continuity mainly avoids:",
      "choices": [
        "All overtime",
        "Float",
        "Idle gaps between work areas",
        "Logic ties"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Continuous flow keeps crews productive."
    },
    {
      "q": "Quantity 360 at adjusted output 60/day:",
      "choices": [
        "0.17 days",
        "60 days",
        "12 days",
        "6 days"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 360 ÷ 60 = 6 days."
    },
    {
      "q": "Work-face limits mean larger crews may:",
      "choices": [
        "Produce less per worker",
        "Always double output",
        "Cost nothing",
        "Remove logic"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Congestion reduces per-worker productivity."
    },
    {
      "q": "Estimate-schedule duration mismatch signals:",
      "choices": [
        "Perfect planning",
        "Inconsistent crew assumptions",
        "Extra float",
        "Lower cost"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Crews must agree across estimate and schedule."
    }
  ],
  "studyGuide": "<h3>Crew Analysis & Productivity in Schedules — Quick Reference</h3>\n<p><strong>Core ideas:</strong> crew output: quantity per day; duration: quantity ÷ output; efficiency factor: output multiplier; required output: quantity ÷ target duration; crew continuity: no idle gaps; work face: available work area</p>\n<p><strong>Self-check:</strong> Size crews and durations from quantities and output. If you can do that without looking, you have this module. Review the worked assignment solutions, then redo one computation from this module without looking at the answer. Recall each key term and formula in your own words before taking the quiz.</p>"
};
