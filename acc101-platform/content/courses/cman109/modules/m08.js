// cman109 - Module 8: Resource Leveling
module.exports = {
  "number": 8,
  "slug": "resource-leveling",
  "title": "Resource Leveling",
  "estTime": "3-4 hours",
  "objectives": [
    "Identify resource overallocation from a histogram.",
    "Distinguish resource smoothing from leveling.",
    "Delay activities within float to resolve conflicts.",
    "Compute project extension when delay exceeds float.",
    "Recheck critical path after leveling."
  ],
  "sections": [
    {
      "heading": "Logic schedules can overload resources",
      "html": "<p>A logic-only schedule may assign one crew or crane to two activities at once. Resource histograms show demand per day against capacity. Periods where demand exceeds capacity are overallocations that must be resolved before the schedule is realistic.</p>\n<p>Example: one electrician crew is assigned to two activities on days 3–4, demanding 16 hours against 8 available. The schedule is logically valid but resource-impossible. Leveling fixes the impossibility.</p>"
    },
    {
      "heading": "Smoothing within float",
      "html": "<p>Resource smoothing adjusts activities only within their float, so the project finish does not move. Noncritical activities shift to fill valleys and shave peaks. Smoothing is tried first because it costs no time.</p>\n<p>If an overloaded activity has 3 days of float, delaying it up to 3 days keeps the finish. Smoothing preserves the critical path and the completion date.</p>"
    },
    {
      "heading": "Leveling beyond float",
      "html": "<p>Resource leveling delays activities until resources are available, even beyond float. Delay beyond float extends the project by the excess: extension = delay − float. A 5-day delay on an activity with 2 days float extends completion by 3 days.</p>\n<p>Leveling changes dates only; work content and logic stay. After leveling, the critical path is recomputed because delayed activities may become critical. The leveled finish is the honest finish given resources.</p>"
    },
    {
      "heading": "Leveling priorities",
      "html": "<p>When activities compete for a resource, priority goes to critical activities, then to activities with least float, then by management priority. Lower-priority work waits. Priority rules should be stated so leveling results are explainable and repeatable.</p>\n<p>Alternatives to delay include adding resources, overtime, splitting activities, or resequencing. Leveling presents the time cost of current resources so management can buy capacity knowingly if the date matters more.</p>"
    },
    {
      "heading": "Resource calendars",
      "html": "<p>Capacity comes from resource calendars: working days, hours, holidays, and shared assignments across projects. Leveling against unrealistic calendars produces unrealistic schedules. Calendars are maintained with the same care as logic.</p>\n<p>Equipment constraints level the same way as labor: one crane, one crew, one inspection slot. Any scarce resource can drive the schedule once leveling is applied.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "overallocation",
      "def": "resource demand exceeding capacity"
    },
    {
      "term": "resource histogram",
      "def": "chart of resource demand over time"
    },
    {
      "term": "resource smoothing",
      "def": "adjusting within float without moving finish"
    },
    {
      "term": "resource leveling",
      "def": "delaying work until resources are available"
    },
    {
      "term": "resource calendar",
      "def": "when a resource can work"
    },
    {
      "term": "priority rule",
      "def": "order for resolving resource conflicts"
    },
    {
      "term": "capacity",
      "def": "available resource amount per period"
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
      "prompt": "<p><strong>Problem 1.</strong> Demand 16 hr/day, capacity 8 hr/day. Overallocation amount?</p>",
      "solution": "<p><strong>Answer:</strong> 16 − 8 = 8 hours per day overallocated.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Activity float 3 days; leveling delays it 2 days. Project extension?</p>",
      "solution": "<p><strong>Answer:</strong> None; delay is within float (smoothing).</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Activity float 2 days; delay needed 5 days. Project extension?</p>",
      "solution": "<p><strong>Answer:</strong> 5 − 2 = 3 days.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Demand profile days 1–4: 4, 8, 12, 8 workers; capacity 8. Which day is overallocated and by how much?</p>",
      "solution": "<p><strong>Answer:</strong> Day 3 by 4 workers.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Two activities compete; one is critical, one has 4 days float. Which gets the resource first?</p>",
      "solution": "<p><strong>Answer:</strong> The critical activity; the floated activity waits.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Delay 6 days on float 6 days. Extension and new float?</p>",
      "solution": "<p><strong>Answer:</strong> Extension 0; float becomes 0 and the path turns critical.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Overallocation means:",
      "choices": [
        "Demand exceeds capacity",
        "Float is zero",
        "Logic is missing",
        "Cost is high"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Histograms expose demand above capacity."
    },
    {
      "q": "Smoothing adjusts activities:",
      "choices": [
        "Beyond float always",
        "Within float, finish unchanged",
        "By adding crews",
        "By deleting work"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Smoothing preserves the completion date."
    },
    {
      "q": "Delay 4 days, float 1 day. Extension?",
      "choices": [
        "4 days",
        "0 days",
        "3 days",
        "5 days"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 4 − 1 = 3 days."
    },
    {
      "q": "Leveling changes:",
      "choices": [
        "Scope",
        "Durations of completed work",
        "Quantities",
        "Dates, not work content or logic"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Leveling reschedules work to match resources."
    },
    {
      "q": "Capacity 10, demand 14. Overallocation?",
      "choices": [
        "4",
        "24",
        "10",
        "0"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 14 − 10 = 4."
    },
    {
      "q": "Priority in conflicts goes first to:",
      "choices": [
        "Longest activities",
        "Critical activities",
        "Cheapest activities",
        "Last activities"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Critical work drives the finish date."
    },
    {
      "q": "Delay 2 days within float 5 days extends project by:",
      "choices": [
        "2 days",
        "5 days",
        "0 days",
        "7 days"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Delays inside float do not move completion."
    },
    {
      "q": "After leveling, always:",
      "choices": [
        "Delete the baseline",
        "Ignore resources",
        "Add milestones",
        "Recheck the critical path"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Delayed paths may become critical."
    }
  ],
  "studyGuide": "<h3>Resource Leveling — Quick Reference</h3>\n<p><strong>Core ideas:</strong> overallocation: demand above capacity; smoothing: adjust within float; leveling: delay until resources free; extension: delay − float; resource calendar: resource availability; priority rule: conflict resolution order</p>\n<p><strong>Self-check:</strong> Resolve overallocations and compute extensions. If you can do that without looking, you have this module. Review the worked assignment solutions, then redo one computation from this module without looking at the answer. Recall each key term and formula in your own words before taking the quiz.</p>"
};
