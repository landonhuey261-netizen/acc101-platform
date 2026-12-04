// cman109 - Module 3: Activities, Durations & Logic
module.exports = {
  "number": 3,
  "slug": "activities-durations-and-logic",
  "title": "Activities, Durations & Logic",
  "estTime": "3-4 hours",
  "objectives": [
    "Define activities from work packages.",
    "Estimate durations from quantity and output.",
    "Apply finish-to-start logic correctly.",
    "Identify predecessors and successors.",
    "Avoid dangling activities and logic loops."
  ],
  "sections": [
    {
      "heading": "Activities are steps with duration",
      "html": "<p>An activity is a step of work with a duration, resources, and logic ties. Activities use verb phrases: \"excavate footings,\" \"erect steel,\" \"install ductwork.\" Each activity should be measurable so progress can be reported honestly.</p>\n<p>Activity size balances control and effort. Activities of a few days to a few weeks suit most construction schedules. Very long activities hide progress; hundreds of tiny activities bury management in updates.</p>"
    },
    {
      "heading": "Durations from quantity and output",
      "html": "<p>Duration equals quantity divided by crew output per day, using the crew planned in the estimate. Excavating 300 cubic yards at 100 per day takes 3 days. Durations should reflect realistic output with adjustment factors for conditions.</p>\n<p>Durations are working time, converted to calendar dates through work calendars that exclude weekends and holidays as applicable. A 5-workday activity starting Monday finishes Friday on a standard calendar.</p>"
    },
    {
      "heading": "Logic ties sequence the work",
      "html": "<p>Finish-to-start is the most common tie: the successor starts after the predecessor finishes. Foundations finish before framing starts. Other ties (start-to-start, finish-to-finish) and lags appear in Module 9.</p>\n<p>Every activity except the first needs a predecessor, and every activity except the last needs a successor. Activities missing ties are dangling: they float in time and corrupt float calculations.</p>"
    },
    {
      "heading": "Building the network",
      "html": "<p>Network building proceeds activity by activity: list activities, assign predecessors, estimate durations, then compute dates. Logic should reflect real construction sequence and resource reality, not wishful overlap. False logic creates false critical paths.</p>\n<p>Review the network for loops (circular logic), dangling ends, and activities tied only by dates instead of logic. Date constraints should be rare and justified, as Module 9 explains.</p>"
    },
    {
      "heading": "Durations and resources agree",
      "html": "<p>An activity’s duration assumes a crew. If resources change, duration changes. Schedules that assign the same crew to overlapping activities double-book the resource; Module 8 resolves those conflicts through leveling.</p>\n<p>Keeping estimate crews, schedule durations, and resource assignments consistent is the core discipline of project controls. Any one changing without the others breaks the plan.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "activity",
      "def": "a step of work with duration and logic ties"
    },
    {
      "term": "duration",
      "def": "working time needed to complete an activity"
    },
    {
      "term": "predecessor",
      "def": "an activity that must occur before another"
    },
    {
      "term": "successor",
      "def": "an activity that follows another"
    },
    {
      "term": "finish-to-start",
      "def": "successor starts after predecessor finishes"
    },
    {
      "term": "dangling activity",
      "def": "an activity missing predecessor or successor ties"
    },
    {
      "term": "work calendar",
      "def": "schedule of working and nonworking days"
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
        "title": "How to Create a Work Breakdown Structure: A WBS Masterclass",
        "embedUrl": "https://www.youtube.com/embed/PyR2VLP3xnA",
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
      "prompt": "<p><strong>Problem 1.</strong> Excavate 300 cubic yards at 100/day. Duration?</p>",
      "solution": "<p><strong>Answer:</strong> 300 ÷ 100 = 3 days.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Install 1,200 sq ft at 200/day. Duration?</p>",
      "solution": "<p><strong>Answer:</strong> 1,200 ÷ 200 = 6 days.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Activity B has predecessor A (finish-to-start). A finishes end of day 5. Earliest B can start (continuous time)?</p>",
      "solution": "<p><strong>Answer:</strong> At time 5, immediately after A finishes.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A 5-workday activity starts Monday on a Mon-Fri calendar. Finish day?</p>",
      "solution": "<p><strong>Answer:</strong> Friday of the same week.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Quantity 800 units, crew output 80/day, efficiency factor 0.80. Duration?</p>",
      "solution": "<p><strong>Answer:</strong> Adjusted output = 64/day. Duration = 800 ÷ 64 = 12.5 days.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> An activity has no successor and is not the project finish. What is it called and why is it a problem?</p>",
      "solution": "<p><strong>Answer:</strong> A dangling activity; it corrupts float and date calculations.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Duration from quantity 500 and output 100/day is:",
      "choices": [
        "0.2 days",
        "50 days",
        "600 days",
        "5 days"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 500 ÷ 100 = 5 days."
    },
    {
      "q": "Finish-to-start means the successor:",
      "choices": [
        "Starts after the predecessor finishes",
        "Starts with the predecessor",
        "Finishes with the predecessor",
        "Ignores the predecessor"
      ],
      "answer": 0,
      "explanation": "Correct: (a). FS ties sequence work end to start."
    },
    {
      "q": "A dangling activity lacks:",
      "choices": [
        "A crew",
        "A predecessor or successor tie",
        "A name",
        "A duration"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Missing ties leave activities floating in time."
    },
    {
      "q": "Output 40/day, quantity 240. Duration?",
      "choices": [
        "0.17 days",
        "24 days",
        "6 days",
        "280 days"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 240 ÷ 40 = 6 days."
    },
    {
      "q": "A predecessor is an activity that:",
      "choices": [
        "Follows another",
        "Has no duration",
        "Costs the most",
        "Must occur before another"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Predecessors come first in logic."
    },
    {
      "q": "Work calendars convert durations to:",
      "choices": [
        "Calendar dates",
        "Costs",
        "Quantities",
        "Crews"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Calendars map workdays onto dates."
    },
    {
      "q": "Adjusted output: base 100/day × 0.90. Duration for 270 units?",
      "choices": [
        "2.7 days",
        "3 days",
        "27 days",
        "9 days"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Output 90/day; 270 ÷ 90 = 3 days."
    },
    {
      "q": "Circular logic in a network is called:",
      "choices": [
        "Float",
        "A lag",
        "A loop",
        "A milestone"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Loops make date calculation impossible."
    }
  ],
  "studyGuide": "<h3>Activities, Durations & Logic — Quick Reference</h3>\n<p><strong>Core ideas:</strong> activity: step with duration and ties; duration: quantity ÷ output; predecessor: comes before; successor: comes after; finish-to-start: successor after predecessor finishes; dangling activity: missing logic tie</p>\n<p><strong>Self-check:</strong> Compute durations and apply finish-to-start logic. If you can do that without looking, you have this module. Review the worked assignment solutions, then redo one computation from this module without looking at the answer. Recall each key term and formula in your own words before taking the quiz.</p>"
};
