// cman109 - Module 4: Critical Path Method Basics
module.exports = {
  "number": 4,
  "slug": "critical-path-method-basics",
  "title": "Critical Path Method Basics",
  "estTime": "3-4 hours",
  "objectives": [
    "Run a forward pass to find early dates.",
    "Run a backward pass to find late dates.",
    "Determine project duration from the network.",
    "Identify the critical path.",
    "Use the max/min rules at merges and bursts."
  ],
  "sections": [
    {
      "heading": "CPM computes dates from logic",
      "html": "<p>The critical path method (CPM) computes earliest and latest dates for every activity from durations and logic. This course uses continuous time: the first activity starts at time 0, early finish equals early start plus duration, and successors start at the largest predecessor early finish.</p>\n<p>CPM answers two questions: how long will the project take, and which activities control that duration? The controlling chain is the critical path, the longest path through the network.</p>"
    },
    {
      "heading": "The forward pass",
      "html": "<p>The forward pass moves left to right. Early start (ES) of the first activity is 0. Early finish EF = ES + duration. At a merge, where several predecessors feed one activity, ES equals the maximum predecessor EF, because the activity must wait for all of them.</p>\n<p>Example: A (3 days) feeds B (4) and C (2); both feed D (5). A: ES 0, EF 3. B: ES 3, EF 7. C: ES 3, EF 5. D waits for both: ES = max(7, 5) = 7, EF = 12. Project duration through D is 12.</p>"
    },
    {
      "heading": "The backward pass",
      "html": "<p>The backward pass moves right to left from the project finish. Late finish (LF) of the last activity equals project duration. Late start LS = LF − duration. At a burst, where one activity feeds several successors, LF equals the minimum successor LS, because the activity must finish before the earliest successor needs it.</p>\n<p>Continuing the example: D LF 12, LS 7. B LF 7, LS 3. C LF 7, LS 5. A feeds B (LS 3) and C (LS 5), so A LF = min(3, 5) = 3, LS 0. Late dates show how far activities can slip.</p>"
    },
    {
      "heading": "Finding the critical path",
      "html": "<p>The critical path is the longest continuous chain of activities from start to finish; its length equals project duration. In the example, A-B-D totals 3 + 4 + 5 = 12, while A-C-D totals 3 + 2 + 5 = 10. A-B-D is critical.</p>\n<p>Critical activities have zero total float (Module 5). Delaying any critical activity delays the project by the same amount unless recovery action is taken.</p>"
    },
    {
      "heading": "Why CPM beats guessing",
      "html": "<p>CPM replaces opinion about what is urgent with computed dates. Managers focus on critical and near-critical activities instead of treating all work as equally urgent. Updates rerun the passes so the critical path reflects current progress.</p>\n<p>CPM depends on honest logic and durations. Garbage logic produces a precise-looking but false critical path. The method is only as good as the network fed into it.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "critical path method",
      "def": "computing early/late dates and the longest path"
    },
    {
      "term": "forward pass",
      "def": "left-to-right calculation of early dates"
    },
    {
      "term": "backward pass",
      "def": "right-to-left calculation of late dates"
    },
    {
      "term": "early start",
      "def": "earliest an activity can start"
    },
    {
      "term": "early finish",
      "def": "early start plus duration"
    },
    {
      "term": "late finish",
      "def": "latest an activity can finish without delaying the project"
    },
    {
      "term": "critical path",
      "def": "longest path determining project duration"
    }
  ],
  "video": {
    "title": "How to Determine the Critical Path and Project Duration? Learn the Critical Path Method with Example",
    "embedUrl": "https://www.youtube.com/embed/aCoMEmJUSmU",
    "note": "Watch for the core ideas of this module in plain language, then connect each example back to the terms and worked problems in the reading.",
    "more": [
      {
        "title": "Sch18   Critical Path 6",
        "embedUrl": "https://www.youtube.com/embed/1pTb3_PN1P8",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "6.5 Develop Schedule | PMBOK Video Course",
        "embedUrl": "https://www.youtube.com/embed/ceDrty63cug",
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
      "prompt": "<p><strong>Problem 1.</strong> A(3) then B(4). Forward pass: ES/EF of A and B?</p>",
      "solution": "<p><strong>Answer:</strong> A: ES 0, EF 3. B: ES 3, EF 7.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> A(3) feeds B(4) and C(2); both feed D(5). ES of D?</p>",
      "solution": "<p><strong>Answer:</strong> B EF 7, C EF 5. D ES = max(7,5) = 7.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Project duration for the network above (through D)?</p>",
      "solution": "<p><strong>Answer:</strong> D EF = 7 + 5 = 12.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Backward pass: D LF 12, duration 5. LS of D?</p>",
      "solution": "<p><strong>Answer:</strong> LS = 12 − 5 = 7.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> C duration 2, LF 7. LS of C?</p>",
      "solution": "<p><strong>Answer:</strong> LS = 7 − 2 = 5.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Paths: A-B-D = 12, A-C-D = 10. Critical path and project duration?</p>",
      "solution": "<p><strong>Answer:</strong> A-B-D is critical; duration 12.</p>"
    }
  ],
  "quiz": [
    {
      "q": "EF equals:",
      "choices": [
        "ES + duration",
        "ES − duration",
        "LS + duration",
        "Duration ÷ 2"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Early finish is early start plus duration."
    },
    {
      "q": "At a merge, successor ES equals:",
      "choices": [
        "Minimum predecessor EF",
        "Maximum predecessor EF",
        "Average EF",
        "Zero"
      ],
      "answer": 1,
      "explanation": "Correct: (b). The successor waits for all predecessors."
    },
    {
      "q": "A(2) then B(3) then C(4). Project duration?",
      "choices": [
        "24",
        "4",
        "9",
        "5"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 2 + 3 + 4 = 9."
    },
    {
      "q": "At a burst, predecessor LF equals:",
      "choices": [
        "Maximum successor LS",
        "Project duration",
        "Zero",
        "Minimum successor LS"
      ],
      "answer": 3,
      "explanation": "Correct: (d). It must finish before the earliest successor starts."
    },
    {
      "q": "LS equals:",
      "choices": [
        "LF − duration",
        "LF + duration",
        "ES + duration",
        "EF − ES"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Late start is late finish minus duration."
    },
    {
      "q": "Paths of 14, 11, and 9 days. Critical path length?",
      "choices": [
        "11 days",
        "14 days",
        "34 days",
        "9 days"
      ],
      "answer": 1,
      "explanation": "Correct: (b). The longest path controls duration."
    },
    {
      "q": "B EF 8, C EF 6 both feed D. D ES?",
      "choices": [
        "6",
        "14",
        "8",
        "2"
      ],
      "answer": 2,
      "explanation": "Correct: (c). D ES = max(8, 6) = 8."
    },
    {
      "q": "Delaying a critical activity by 2 days, without recovery, delays the project by:",
      "choices": [
        "0 days",
        "4 days",
        "1 day",
        "2 days"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Critical delays move the finish equally."
    }
  ],
  "studyGuide": "<h3>Critical Path Method Basics — Quick Reference</h3>\n<p><strong>Core ideas:</strong> forward pass: early dates left to right; backward pass: late dates right to left; EF: ES + duration; LS: LF − duration; merge rule: ES = max predecessor EF; critical path: longest path</p>\n<p><strong>Self-check:</strong> Run forward and backward passes on a small network. If you can do that without looking, you have this module. Review the worked assignment solutions, then redo one computation from this module without looking at the answer. Recall each key term and formula in your own words before taking the quiz.</p>"
};
