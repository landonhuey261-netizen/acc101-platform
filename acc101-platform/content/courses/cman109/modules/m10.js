// cman109 - Module 10: Schedule Updates & Progress Measurement
module.exports = {
  "number": 10,
  "slug": "schedule-updates-and-progress-measurement",
  "title": "Schedule Updates & Progress Measurement",
  "estTime": "3-4 hours",
  "objectives": [
    "Status activities with actual starts, finishes, and remaining durations.",
    "Compute percent complete by duration and quantity.",
    "Forecast finish from remaining critical work.",
    "Compare progress with the baseline.",
    "Explain update discipline and data dates."
  ],
  "sections": [
    {
      "heading": "Updates use a data date",
      "html": "<p>Schedule updates status progress as of a data date: actual starts and finishes before it, remaining work after it. Activities in progress carry actual start plus remaining duration. The data date line separates history from forecast.</p>\n<p>Status must be factual: percent complete from installed quantities or remaining duration from field judgment, not optimistic guesses. Inaccurate status produces confident but false forecasts.</p>"
    },
    {
      "heading": "Percent complete",
      "html": "<p>Percent complete can be measured by quantity installed, duration elapsed, or cost earned. Quantity-based measurement is most reliable: 300 of 1,000 units installed is 30% complete. Duration percent (elapsed ÷ total) misleads when work is front- or back-loaded.</p>\n<p>Remaining duration is often the better status input: the field estimates days still needed, and percent complete derives from it. Either way, remaining work drives the forecast finish.</p>"
    },
    {
      "heading": "Forecasting from updates",
      "html": "<p>After statusing, CPM recomputes remaining dates. Forecast finish equals the data date plus remaining critical path duration (in continuous terms, the recomputed project EF). Float is recalculated so slippage shows immediately.</p>\n<p>Example: data date at time 20; remaining critical work totals 15 days. Forecast finish = 35. Against a baseline finish of 32, the project forecasts 3 days late while recovery is still possible.</p>"
    },
    {
      "heading": "Baseline comparison",
      "html": "<p>Baseline comparison shows variance: activities starting or finishing later than baseline, float erosion, and finish variance. Variance analysis asks why: late materials, low output, added scope, or weather. Causes guide recovery choices.</p>\n<p>The baseline never changes except through approved revisions. Rebaselining to hide slippage destroys the control record. Approved scope changes revise the baseline transparently.</p>"
    },
    {
      "heading": "Update discipline",
      "html": "<p>Updates occur on a fixed cycle, commonly weekly for field progress and monthly for formal reporting. Each update statuses every activity, reviews logic for changes, and records causes of variance. Skipped cycles let small slips grow into unrecoverable delays.</p>\n<p>Update narratives accompany the numbers: what changed, why, and what action follows. A schedule without narrative forces readers to guess at causes.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "data date",
      "def": "the date through which progress is statused"
    },
    {
      "term": "remaining duration",
      "def": "time still needed to finish an activity"
    },
    {
      "term": "percent complete",
      "def": "work accomplished divided by total work"
    },
    {
      "term": "forecast finish",
      "def": "recomputed completion from remaining work"
    },
    {
      "term": "finish variance",
      "def": "forecast finish minus baseline finish"
    },
    {
      "term": "baseline",
      "def": "approved original schedule"
    },
    {
      "term": "status",
      "def": "recording actual progress on activities"
    }
  ],
  "video": {
    "title": "6.5 Develop Schedule | PMBOK Video Course",
    "embedUrl": "https://www.youtube.com/embed/ceDrty63cug",
    "note": "Watch for the core ideas of this module in plain language, then connect each example back to the terms and worked problems in the reading.",
    "more": [
      {
        "title": "Principle of Earned Value Management",
        "embedUrl": "https://www.youtube.com/embed/zu9yire7uMM",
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
      "prompt": "<p><strong>Problem 1.</strong> Installed 300 of 1,000 units. Percent complete?</p>",
      "solution": "<p><strong>Answer:</strong> 300 ÷ 1,000 = 30%.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Data date time 20, remaining critical duration 15. Forecast finish?</p>",
      "solution": "<p><strong>Answer:</strong> 20 + 15 = 35.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Baseline finish 32, forecast 35. Finish variance?</p>",
      "solution": "<p><strong>Answer:</strong> 35 − 32 = 3 days late.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Activity duration 10, elapsed 6, remaining duration field-estimated 5. Duration percent vs realistic percent?</p>",
      "solution": "<p><strong>Answer:</strong> Elapsed percent = 60%, but remaining 5 implies total 11 and about 55% complete; remaining duration governs.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Quantity 800, installed 600. Remaining quantity and percent complete?</p>",
      "solution": "<p><strong>Answer:</strong> Remaining 200; percent complete = 75%.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Remaining critical work 12 days from data date 40. Baseline finish 50. Forecast and variance?</p>",
      "solution": "<p><strong>Answer:</strong> Forecast = 52; variance = 2 days late.</p>"
    }
  ],
  "quiz": [
    {
      "q": "The data date separates:",
      "choices": [
        "Cost from time",
        "Crews from materials",
        "Actual progress from forecast work",
        "Baseline from budget"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Status is recorded through the data date."
    },
    {
      "q": "Installed 450 of 900 units. Percent complete?",
      "choices": [
        "45%",
        "90%",
        "5%",
        "50%"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 450 ÷ 900 = 50%."
    },
    {
      "q": "Data date 30, remaining critical 10. Forecast finish?",
      "choices": [
        "40",
        "20",
        "30",
        "300"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 30 + 10 = 40."
    },
    {
      "q": "Forecast 48 vs baseline 45. Finish variance?",
      "choices": [
        "3 days early",
        "3 days late",
        "0",
        "93 days"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 48 − 45 = 3 days late."
    },
    {
      "q": "Remaining duration is estimated by:",
      "choices": [
        "Baseline dates",
        "Original duration only",
        "Field judgment of work still needed",
        "Owner preference"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Remaining duration drives the forecast."
    },
    {
      "q": "Rebaselining to hide slippage:",
      "choices": [
        "Improves accuracy",
        "Is required weekly",
        "Adds float",
        "Destroys the control record"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Baselines change only through approved revisions."
    },
    {
      "q": "Quantity percent complete is preferred because:",
      "choices": [
        "It measures physical work installed",
        "It is always higher",
        "It ignores quantities",
        "It needs no field data"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Installed quantities reflect real progress."
    },
    {
      "q": "Float erosion across updates signals:",
      "choices": [
        "Improving schedule",
        "Growing delay risk",
        "Extra resources",
        "Lower cost"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Shrinking float warns of coming criticality."
    }
  ],
  "studyGuide": "<h3>Schedule Updates & Progress Measurement — Quick Reference</h3>\n<p><strong>Core ideas:</strong> data date: status cutoff date; remaining duration: work time still needed; percent complete: done ÷ total; forecast finish: data date + remaining critical work; finish variance: forecast − baseline; baseline: approved original plan</p>\n<p><strong>Self-check:</strong> Status progress and forecast the finish. If you can do that without looking, you have this module. Review the worked assignment solutions, then redo one computation from this module without looking at the answer. Recall each key term and formula in your own words before taking the quiz.</p>"
};
