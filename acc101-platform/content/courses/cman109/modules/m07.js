// cman109 - Module 7: Time-Cost Relationships
module.exports = {
  "number": 7,
  "slug": "time-cost-relationships",
  "title": "Time-Cost Relationships",
  "estTime": "3-4 hours",
  "objectives": [
    "Compute a crash cost slope.",
    "Distinguish direct from indirect cost behavior.",
    "Choose cheapest critical activities to crash.",
    "Find the least-cost duration tradeoff.",
    "Recheck the critical path after crashing."
  ],
  "sections": [
    {
      "heading": "Shortening time usually raises direct cost",
      "html": "<p>Crashing shortens an activity by adding resources: overtime, extra crews, or faster equipment. Direct cost rises as duration falls. Each activity has a normal duration/cost and a crash duration/cost beyond which more resources cannot help.</p>\n<p>The crash cost slope states cost per day saved: slope = (crash cost − normal cost) ÷ (normal duration − crash duration). An activity costing $10,000 at 10 days and $14,000 at 6 days has slope ($4,000 ÷ 4) = $1,000 per day saved.</p>"
    },
    {
      "heading": "Indirect cost falls as time shortens",
      "html": "<p>Indirect (time-related) costs such as supervision, trailers, and temporary utilities accrue per day. Shortening the project reduces indirect cost. Total cost = direct + indirect. The least-cost duration balances rising direct cost against falling indirect cost.</p>\n<p>Example: indirect cost $800/day. Saving 5 days saves $4,000 indirect. Crashing that costs $3,000 to save those days nets $1,000 savings. Crashing costing $5,000 loses $1,000 despite finishing earlier.</p>"
    },
    {
      "heading": "Crash only the critical path",
      "html": "<p>Shortening noncritical activities does not shorten the project. Effective crashing selects the critical activity (or combination) with the lowest slope per day saved. After each crash step, the critical path is recomputed because new paths may become critical.</p>\n<p>When two critical paths run in parallel, both must be shortened together, possibly by crashing a common activity or one activity on each path. The cheapest combination per day saved governs.</p>"
    },
    {
      "heading": "Step-by-step crashing",
      "html": "<p>Crashing proceeds one step at a time: identify critical path, compute slopes, crash the cheapest option by one day (or to its limit), recompute dates and paths, repeat. Stopping rules include reaching the target date, hitting crash limits, or total cost beginning to rise.</p>\n<p>Each step’s economics are recorded. Management sees the price of each day saved and can choose the duration knowingly rather than demanding the fastest schedule at any cost.</p>"
    },
    {
      "heading": "Fast-tracking as an alternative",
      "html": "<p>Fast-tracking overlaps activities normally sequenced, such as starting finishes before all framing completes in separate areas. It can save time without direct crash cost but adds coordination risk and possible rework. Lags and overlapping logic in Module 9 model fast-tracking.</p>\n<p>Crashing and fast-tracking combine in recovery plans. Both change risk, not just dates. Honest plans state the added risk beside the days saved.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "crashing",
      "def": "shortening activities by adding resources"
    },
    {
      "term": "crash cost slope",
      "def": "added cost per day saved"
    },
    {
      "term": "normal duration",
      "def": "duration at normal resources and cost"
    },
    {
      "term": "crash duration",
      "def": "shortest feasible duration"
    },
    {
      "term": "indirect cost",
      "def": "time-related cost accruing per day"
    },
    {
      "term": "direct cost",
      "def": "cost of the work itself"
    },
    {
      "term": "fast-tracking",
      "def": "overlapping normally sequential activities"
    }
  ],
  "video": {
    "title": "6.5 Develop Schedule | PMBOK Video Course",
    "embedUrl": "https://www.youtube.com/embed/ceDrty63cug",
    "note": "Watch for the core ideas of this module in plain language, then connect each example back to the terms and worked problems in the reading.",
    "more": [
      {
        "title": "How to Determine the Critical Path and Project Duration? Learn the Critical Path Method with Example",
        "embedUrl": "https://www.youtube.com/embed/aCoMEmJUSmU",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "Resource Leveling in Project Management (With a Real Example)",
        "embedUrl": "https://www.youtube.com/embed/qybOkQu96to",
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
      "prompt": "<p><strong>Problem 1.</strong> Normal: 10 days, $10,000. Crash: 6 days, $14,000. Cost slope per day saved?</p>",
      "solution": "<p><strong>Answer:</strong> ($14,000 − $10,000) ÷ (10 − 6) = $1,000 per day.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Indirect cost $800/day. Saving 5 days saves indirect cost of?</p>",
      "solution": "<p><strong>Answer:</strong> 5 × $800 = $4,000.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Crashing costs $3,000 to save 5 days; indirect saving $4,000. Net effect?</p>",
      "solution": "<p><strong>Answer:</strong> Net saving = $4,000 − $3,000 = $1,000.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Critical activities slopes: A $500/day, B $900/day. Cheapest first crash choice?</p>",
      "solution": "<p><strong>Answer:</strong> Crash A first at $500 per day saved.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Normal 8 days $6,000; crash 5 days $7,500. Slope?</p>",
      "solution": "<p><strong>Answer:</strong> ($7,500 − $6,000) ÷ 3 = $500 per day.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Two parallel critical paths must both shorten. Options: common activity $1,200/day, or separate activities $700 + $600/day. Cheapest?</p>",
      "solution": "<p><strong>Answer:</strong> Separate activities total $1,300/day; common activity at $1,200/day is cheaper.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Cost slope formula is:",
      "choices": [
        "Normal cost ÷ duration",
        "Crash cost × days",
        "Indirect ÷ direct",
        "(Crash cost − normal cost) ÷ days saved"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Slope prices each day saved."
    },
    {
      "q": "Normal $20,000/10 days, crash $26,000/7 days. Slope?",
      "choices": [
        "$2,000/day",
        "$600/day",
        "$6,000/day",
        "$2,600/day"
      ],
      "answer": 0,
      "explanation": "Correct: (a). $6,000 ÷ 3 = $2,000 per day."
    },
    {
      "q": "Indirect cost generally:",
      "choices": [
        "Rises as duration shortens",
        "Falls as duration shortens",
        "Never changes",
        "Equals direct cost"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Time-related costs accrue per day."
    },
    {
      "q": "Crashing should target:",
      "choices": [
        "Noncritical activities",
        "Milestones",
        "Critical activities",
        "Completed work"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Only critical shortening moves the finish."
    },
    {
      "q": "Indirect $500/day, save 4 days, crash cost $1,500. Net?",
      "choices": [
        "Lose $500",
        "Save $2,000",
        "Lose $1,500",
        "Save $500"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Indirect saving $2,000 − $1,500 = $500 saved."
    },
    {
      "q": "After each crash step, the scheduler must:",
      "choices": [
        "Recompute the critical path",
        "Stop updating",
        "Remove float",
        "Add constraints"
      ],
      "answer": 0,
      "explanation": "Correct: (a). New paths may become critical."
    },
    {
      "q": "Fast-tracking saves time by:",
      "choices": [
        "Adding float",
        "Overlapping sequential activities",
        "Removing logic entirely",
        "Extending durations"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Overlap replaces strict sequence with managed risk."
    },
    {
      "q": "Normal $9,000/9 days, crash $12,000/6 days. Slope?",
      "choices": [
        "$3,000/day",
        "$500/day",
        "$1,000/day",
        "$12,000/day"
      ],
      "answer": 2,
      "explanation": "Correct: (c). $3,000 ÷ 3 = $1,000 per day."
    }
  ],
  "studyGuide": "<h3>Time-Cost Relationships — Quick Reference</h3>\n<p><strong>Core ideas:</strong> crashing: adding resources to shorten; cost slope: added cost per day saved; indirect cost: per-day time cost; direct cost: work cost; fast-tracking: overlapping activities; crash duration: shortest feasible duration</p>\n<p><strong>Self-check:</strong> Compute cost slopes and least-cost crash choices. If you can do that without looking, you have this module. Review the worked assignment solutions, then redo one computation from this module without looking at the answer. Recall each key term and formula in your own words before taking the quiz.</p>"
};
