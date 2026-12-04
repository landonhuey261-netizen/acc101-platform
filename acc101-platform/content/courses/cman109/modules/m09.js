// cman109 - Module 9: Lags, Constraints & Overlapping Activities
module.exports = {
  "number": 9,
  "slug": "lags-constraints-and-overlapping-activities",
  "title": "Lags, Constraints & Overlapping Activities",
  "estTime": "3-4 hours",
  "objectives": [
    "Apply start-to-start and finish-to-finish ties with lags.",
    "Compute dates with lags.",
    "Explain constraint types and their risks.",
    "Model overlapping activities honestly.",
    "Avoid logic abuse that hides the critical path."
  ],
  "sections": [
    {
      "heading": "Lags offset logic ties",
      "html": "<p>A lag delays the effect of a logic tie. Finish-to-start with a 3-day lag means the successor starts 3 days after the predecessor finishes, such as concrete curing before loading. Lags model real waiting time, not hidden work.</p>\n<p>Start-to-start ties let a successor start after the predecessor starts, plus lag: framing finishes can start 2 days after framing starts in another area. Finish-to-finish ties align finishes. Each tie type models a real physical relationship.</p>"
    },
    {
      "heading": "Computing with lags",
      "html": "<p>With continuous time: FS+lag: successor ES = predecessor EF + lag. SS+lag: successor ES = predecessor ES + lag. FF+lag: successor EF = predecessor EF + lag, so successor ES = predecessor EF + lag − successor duration. The largest resulting ES governs when several ties apply.</p>\n<p>Example: A duration 6, ES 0. B duration 4 with SS+2 from A: B ES = 0 + 2 = 2, EF = 6. C with FS+3 after A: C ES = 6 + 3 = 9. Lag math is simple once tie types are named.</p>"
    },
    {
      "heading": "Constraints pin dates",
      "html": "<p>Constraints force dates regardless of logic: must-start-on, finish-no-later-than, and similar. Legitimate constraints reflect real external limits, such as permit availability or owner occupancy. Every constraint should carry a written justification.</p>\n<p>Constraints can create negative float and hide logic problems. A schedule full of constraints is a set of opinions, not a logic model. Prefer logic and lags; reserve constraints for genuine external facts.</p>"
    },
    {
      "heading": "Overlapping activities",
      "html": "<p>Overlapping (fast-tracking) starts successor work before predecessor work fully finishes, typically by area or system. SS and FF ties with lags model overlaps. Overlap saves time but risks rework if predecessor work changes.</p>\n<p>Honest overlap divides work into areas so the overlap is physical: finishes start in Area 1 while framing continues in Area 2. Blanket overlap of whole activities usually overstates the saving.</p>"
    },
    {
      "heading": "Logic abuse warnings",
      "html": "<p>Warning signs include excessive lags hiding missing activities, constraints on many activities, and ties that exist only to force a desired date. Such schedules compute a critical path that reflects manipulation, not construction reality.</p>\n<p>Curing time, inspection waits, and delivery leads are better modeled as activities or explicit lags with notes. Transparency lets reviewers test the schedule.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "lag",
      "def": "delay applied to a logic tie"
    },
    {
      "term": "start-to-start",
      "def": "successor starts after predecessor starts"
    },
    {
      "term": "finish-to-finish",
      "def": "successor finishes after predecessor finishes"
    },
    {
      "term": "constraint",
      "def": "a forced date overriding logic"
    },
    {
      "term": "negative float",
      "def": "float below zero indicating an impossible date"
    },
    {
      "term": "overlap",
      "def": "successor work starting before predecessor completion"
    },
    {
      "term": "lead",
      "def": "negative lag allowing early start"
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
      "prompt": "<p><strong>Problem 1.</strong> A EF 6; B follows FS+3. B ES?</p>",
      "solution": "<p><strong>Answer:</strong> 6 + 3 = 9.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> A ES 0 duration 6; B SS+2 from A, duration 4. B ES and EF?</p>",
      "solution": "<p><strong>Answer:</strong> B ES = 2; EF = 2 + 4 = 6.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A EF 10; B FF+0 from A, duration 4. B ES?</p>",
      "solution": "<p><strong>Answer:</strong> B EF = 10; ES = 10 − 4 = 6.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> B has ties: FS from A EF 5, and SS+4 from C ES 3. B ES?</p>",
      "solution": "<p><strong>Answer:</strong> FS gives 5; SS gives 7. B ES = max(5,7) = 7.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Curing lag FS+7 after pour EF 12. Successor ES?</p>",
      "solution": "<p><strong>Answer:</strong> 12 + 7 = 19.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> A constraint forces finish at day 20 but logic computes day 23. Float indication?</p>",
      "solution": "<p><strong>Answer:</strong> Negative float of −3 days; the date is impossible under current logic.</p>"
    }
  ],
  "quiz": [
    {
      "q": "FS+2 after predecessor EF 8 gives successor ES:",
      "choices": [
        "6",
        "10",
        "8",
        "16"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 8 + 2 = 10."
    },
    {
      "q": "SS+3 from predecessor ES 5 gives successor ES:",
      "choices": [
        "2",
        "5",
        "8",
        "15"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 5 + 3 = 8."
    },
    {
      "q": "FF+0: predecessor EF 12, successor duration 5. Successor ES?",
      "choices": [
        "12",
        "17",
        "5",
        "7"
      ],
      "answer": 3,
      "explanation": "Correct: (d). EF 12 − duration 5 = ES 7."
    },
    {
      "q": "Constraints should be:",
      "choices": [
        "Rare and justified by external facts",
        "On every activity",
        "Used to force dates",
        "Hidden"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Constraints override logic and need justification."
    },
    {
      "q": "Negative float indicates:",
      "choices": [
        "Extra flexibility",
        "Logic finish later than a constrained date",
        "Zero duration",
        "A milestone"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Negative float flags an impossible imposed date."
    },
    {
      "q": "A curing wait is best modeled as:",
      "choices": [
        "A hidden constraint",
        "Deleted logic",
        "A lag or explicit activity with a note",
        "Extra float"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Transparent waits can be reviewed."
    },
    {
      "q": "Ties give ES candidates 4 and 9. Governing ES?",
      "choices": [
        "4",
        "13",
        "5",
        "9"
      ],
      "answer": 3,
      "explanation": "Correct: (d). The largest ES governs."
    },
    {
      "q": "Overlapping by area mainly:",
      "choices": [
        "Makes fast-tracking physically realistic",
        "Removes risk",
        "Deletes logic",
        "Adds float"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Area-based overlap reflects real workfaces."
    }
  ],
  "studyGuide": "<h3>Lags, Constraints & Overlapping Activities — Quick Reference</h3>\n<p><strong>Core ideas:</strong> lag: offset on a logic tie; start-to-start: starts tied together; finish-to-finish: finishes tied together; constraint: forced date; negative float: impossible imposed date; overlap: work starting before predecessor ends</p>\n<p><strong>Self-check:</strong> Compute dates with FS, SS, and FF lags. If you can do that without looking, you have this module. Review the worked assignment solutions, then redo one computation from this module without looking at the answer. Recall each key term and formula in your own words before taking the quiz.</p>"
};
