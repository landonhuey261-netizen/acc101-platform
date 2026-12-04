// cman109 - Module 12: Delay, Recovery & Schedule Communication
module.exports = {
  "number": 12,
  "slug": "delay-recovery-and-schedule-communication",
  "title": "Delay, Recovery & Schedule Communication",
  "estTime": "3-4 hours",
  "objectives": [
    "Analyze delay impact through float and criticality.",
    "Build a recovery plan with crashing and fast-tracking.",
    "Price recovery options.",
    "Communicate schedule status clearly.",
    "Document delay causes and responses."
  ],
  "sections": [
    {
      "heading": "Delay analysis starts with the network",
      "html": "<p>Delay impact depends on criticality. Critical delays extend completion day for day; noncritical delays consume float first. Proper analysis inserts the delay into the updated network and recomputes dates, rather than assuming every delay extends the project.</p>\n<p>Causes matter: owner changes, late materials, weather, low productivity, and design issues carry different responsibilities. Contemporaneous records (daily logs, updated schedules) support cause analysis. This course teaches management knowledge only and grants no license or certification.</p>"
    },
    {
      "heading": "Recovery options",
      "html": "<p>Recovery regains time through crashing (added resources), fast-tracking (overlap), resequencing, overtime, or added shifts. Each option is priced with Module 7 slopes and Module 8 resource checks. Recovery targets critical and near-critical paths only.</p>\n<p>A recovery plan states days regained, added cost, resource needs, and risk. Partial recovery may be the economic choice: regaining 3 of 5 lost days at low cost beats regaining all 5 at extreme cost when the contract allows.</p>"
    },
    {
      "heading": "Pricing recovery",
      "html": "<p>Recovery cost includes direct crash cost plus premium time, added supervision, and expediting. It is compared with delay cost: extended overhead, liquidated damages where a contract specifies them, and owner impact. The comparison must use contract terms, not assumptions.</p>\n<p>Example: delay cost $2,000/day; recovery regains 4 days for $5,000. Delay avoided = $8,000; net benefit $3,000. Numbers make the recovery decision defensible.</p>"
    },
    {
      "heading": "Communicating schedule status",
      "html": "<p>Schedule communication reports: current forecast finish, baseline variance, critical path, float trends, causes of change, and recovery actions. Executives get milestones and variances; field teams get near-term activities and constraints. One schedule, multiple views.</p>\n<p>Reports state the data date and assumptions. A forecast without its data date cannot be judged. Narratives explain changes since the last update in plain language.</p>"
    },
    {
      "heading": "Documentation and learning",
      "html": "<p>Delay and recovery documentation preserves the record: updated schedules, logs, correspondence, and recovery decisions. At closeout, schedule performance joins cost lessons from CMAN 108: which durations, logic, and crew assumptions proved wrong.</p>\n<p>Future schedules improve when delay causes update duration and logic standards. The controls loop closes: plan, measure, recover, learn, plan better.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "delay analysis",
      "def": "measuring delay impact through the network"
    },
    {
      "term": "recovery plan",
      "def": "priced actions to regain lost time"
    },
    {
      "term": "critical delay",
      "def": "delay on the critical path extending completion"
    },
    {
      "term": "contemporaneous records",
      "def": "records made at the time of events"
    },
    {
      "term": "liquidated damages",
      "def": "contract-specified daily amount for late completion"
    },
    {
      "term": "schedule narrative",
      "def": "written explanation accompanying an update"
    },
    {
      "term": "resequencing",
      "def": "changing work order to improve flow"
    }
  ],
  "video": {
    "title": "Construction Project Management Fundamentals (Build Show Live 2025)",
    "embedUrl": "https://www.youtube.com/embed/zZxVBhwTKqM",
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
        "title": "Principle of Earned Value Management",
        "embedUrl": "https://www.youtube.com/embed/zu9yire7uMM",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Critical activity delayed 4 days, no recovery. Project extension?</p>",
      "solution": "<p><strong>Answer:</strong> 4 days.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Noncritical activity float 6 days delayed 4 days. Extension and remaining float?</p>",
      "solution": "<p><strong>Answer:</strong> Extension 0; remaining float 2 days.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Delay cost $2,000/day; recovery regains 4 days for $5,000. Net benefit?</p>",
      "solution": "<p><strong>Answer:</strong> Avoided delay cost $8,000 − $5,000 = $3,000 net benefit.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Crash options on critical path: A $600/day, B $1,000/day. Regain 3 days cheapest (A limit 2 days)?</p>",
      "solution": "<p><strong>Answer:</strong> Crash A 2 days ($1,200) + B 1 day ($1,000) = $2,200.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Forecast finish 52, baseline 48. Days to recover for on-time finish?</p>",
      "solution": "<p><strong>Answer:</strong> 52 − 48 = 4 days.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> List four items a schedule status report should state.</p>",
      "solution": "<p><strong>Answer:</strong> Data date, forecast finish, baseline variance, critical path, causes, recovery actions (any four).</p>"
    }
  ],
  "quiz": [
    {
      "q": "A critical delay of 3 days extends completion by:",
      "choices": [
        "3 days",
        "0 days",
        "6 days",
        "1 day"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Critical delays move the finish equally."
    },
    {
      "q": "Float 5 days, delay 5 days. Extension?",
      "choices": [
        "5 days",
        "0 days; path becomes critical",
        "10 days",
        "2 days"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Delay exactly consumes float."
    },
    {
      "q": "Recovery should target:",
      "choices": [
        "Completed activities",
        "Milestones",
        "Critical and near-critical paths",
        "Noncritical work only"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Only critical shortening regains time."
    },
    {
      "q": "Delay cost $1,500/day; regain 2 days for $2,000. Net?",
      "choices": [
        "Lose $1,000",
        "Save $3,000",
        "Lose $2,000",
        "Save $1,000"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Avoided $3,000 − $2,000 = $1,000 saved."
    },
    {
      "q": "Delay analysis properly:",
      "choices": [
        "Inserts delay into the updated network",
        "Assumes all delays extend finish",
        "Ignores float",
        "Uses bar charts only"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Network recomputation measures true impact."
    },
    {
      "q": "Float 2 days, delay 6 days. Extension?",
      "choices": [
        "6 days",
        "4 days",
        "0 days",
        "8 days"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 6 − 2 = 4 days."
    },
    {
      "q": "A schedule narrative should explain:",
      "choices": [
        "Only costs",
        "Crew names",
        "Changes, causes, and actions since last update",
        "Material prices"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Narratives make updates understandable."
    },
    {
      "q": "Crash A $400/day (limit 3), B $700/day. Regain 4 days cheapest cost?",
      "choices": [
        "$2,800",
        "$1,600",
        "$2,200",
        "$1,900"
      ],
      "answer": 3,
      "explanation": "Correct: (d). A 3 days $1,200 + B 1 day $700 = $1,900."
    }
  ],
  "studyGuide": "<h3>Delay, Recovery & Schedule Communication — Quick Reference</h3>\n<p><strong>Core ideas:</strong> delay analysis: network-based impact measure; recovery plan: priced time regain; critical delay: extends completion; schedule narrative: update explanation; resequencing: reordering work; contemporaneous records: records made at the time</p>\n<p><strong>Self-check:</strong> Analyze delay impact and price a recovery plan. If you can do that without looking, you have this module. Review the worked assignment solutions, then redo one computation from this module without looking at the answer. Recall each key term and formula in your own words before taking the quiz.</p>"
};
