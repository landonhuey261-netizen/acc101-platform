// cman109 - Module 1: Why Schedules Matter
module.exports = {
  "number": 1,
  "slug": "why-schedules-matter",
  "title": "Why Schedules Matter",
  "estTime": "3-4 hours",
  "objectives": [
    "Explain what a construction schedule does.",
    "Distinguish a bar chart from a logic network.",
    "Name schedule users and their decisions.",
    "Explain how schedules connect time, cost, and resources.",
    "Describe consequences of weak scheduling."
  ],
  "sections": [
    {
      "heading": "A schedule is a plan in time",
      "html": "<p>A construction schedule states what work happens, in what order, with what resources, and by when. It turns the estimate’s quantities and crews into a time plan. Without it, trades arrive before predecessor work is ready and materials arrive after crews need them.</p>\n<p>The schedule is also a communication tool. Owner, designer, contractor, and subcontractors read the same plan and coordinate decisions. A schedule nobody updates communicates only history.</p>"
    },
    {
      "heading": "Bar charts and networks",
      "html": "<p>A bar chart (Gantt chart) shows activities as bars across a calendar. It is easy to read but hides logic: bars can overlap without showing whether one activity actually depends on another. A logic network shows dependencies explicitly with arrows between activities.</p>\n<p>Modern schedules combine both: logic drives the dates, and the bar chart displays them. Changing a duration in a logic-driven schedule recalculates dependent dates. Dragging bars without logic creates a picture, not a plan.</p>"
    },
    {
      "heading": "Who uses the schedule",
      "html": "<p>The owner uses the schedule to plan occupancy, financing, and move-in. The contractor uses it to staff crews, order materials, and sequence subcontractors. Designers use it to time submittals and inspections. Each user needs the schedule at a different level of detail.</p>\n<p>Milestones serve executives; detailed activities serve field supervision. A good schedule contains both views from one logic model, so summaries never contradict details.</p>"
    },
    {
      "heading": "Time, cost, and resources together",
      "html": "<p>Every schedule decision spends money: overtime, extra crews, and extended supervision all carry cost. Resource limits also constrain time: one crane cannot serve two picks at once. Scheduling balances time, cost, and resources rather than optimizing one alone.</p>\n<p>The estimate and schedule must agree. Crew sizes in the estimate set durations in the schedule; schedule extensions add time-related overhead to cost. CMAN 107 and 108 pricing meets CMAN 109 timing here.</p>"
    },
    {
      "heading": "What weak scheduling costs",
      "html": "<p>Weak schedules produce idle crews, stacked trades, late materials, and surprise delays discovered too late to recover cheaply. Delay costs compound through extended overhead and disrupted follow-on work. Early warning is the schedule’s main financial value.</p>\n<p>A maintained schedule gives early warning while recovery is still cheap: resequencing, adding a crew, or expediting one delivery. Late discovery leaves only expensive options.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "schedule",
      "def": "a time plan of activities, logic, resources, and dates"
    },
    {
      "term": "bar chart",
      "def": "activities shown as bars across a calendar"
    },
    {
      "term": "logic network",
      "def": "activities linked by dependency arrows"
    },
    {
      "term": "milestone",
      "def": "a significant event with zero duration"
    },
    {
      "term": "baseline schedule",
      "def": "the approved original plan used for comparison"
    },
    {
      "term": "resource",
      "def": "crew, equipment, or material needed for work"
    },
    {
      "term": "critical activity",
      "def": "an activity whose delay delays project completion"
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
        "title": "Construction Project Management Fundamentals (Build Show Live 2025)",
        "embedUrl": "https://www.youtube.com/embed/zZxVBhwTKqM",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "PM Basics: The WBS Chart Explained in 3 Minutes (Work Breakdown Structure)",
        "embedUrl": "https://www.youtube.com/embed/IZg9XeE2w1I",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> A milestone has what duration? Explain in one sentence.</p>",
      "solution": "<p><strong>Answer:</strong> Zero duration; a milestone marks an event, not work.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Activity A must finish before B starts. A bar chart shows B starting during A. What is wrong?</p>",
      "solution": "<p><strong>Answer:</strong> The bar chart violates the dependency; B cannot start until A finishes in a logic-driven schedule.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A job needs 10 crew-days of work. With 2 crews working in parallel on separate areas, ideal duration?</p>",
      "solution": "<p><strong>Answer:</strong> 10 crew-days ÷ 2 crews = 5 days, if work can truly split without interference.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Name three schedule users and one decision each makes from it.</p>",
      "solution": "<p><strong>Answer:</strong> Owner: move-in planning. Contractor: crew staffing. Designer: submittal timing (any three).</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> A schedule extension of 10 days at $500/day job overhead adds what cost?</p>",
      "solution": "<p><strong>Answer:</strong> 10 × $500 = $5,000.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Why must estimate crew sizes and schedule durations agree?</p>",
      "solution": "<p><strong>Answer:</strong> Durations come from quantities divided by crew output; mismatched crews make both cost and time wrong.</p>"
    }
  ],
  "quiz": [
    {
      "q": "A milestone duration is:",
      "choices": [
        "One day",
        "Zero",
        "One week",
        "Equal to the project"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Milestones mark events and consume no time."
    },
    {
      "q": "A logic network primarily shows:",
      "choices": [
        "Material prices",
        "Crew wages",
        "Dependencies between activities",
        "Owner payments"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Arrows in a network express predecessor-successor logic."
    },
    {
      "q": "Work totaling 12 crew-days with 3 parallel crews ideally takes:",
      "choices": [
        "36 days",
        "12 days",
        "3 days",
        "4 days"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 12 ÷ 3 = 4 days if work splits cleanly."
    },
    {
      "q": "The baseline schedule is:",
      "choices": [
        "The approved original plan for comparison",
        "The latest update",
        "A bar chart only",
        "The estimate"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Progress is measured against the baseline."
    },
    {
      "q": "A 6-day extension at $400/day overhead adds:",
      "choices": [
        "$400",
        "$2,400",
        "$2,000",
        "$4,800"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 6 × $400 = $2,400."
    },
    {
      "q": "Bar charts are weakest at showing:",
      "choices": [
        "Calendar dates",
        "Activity names",
        "Logic dependencies",
        "Durations"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Bars display time but hide dependency logic."
    },
    {
      "q": "Early schedule warning mainly allows:",
      "choices": [
        "Higher prices",
        "Fewer crews always",
        "No updates",
        "Cheaper recovery options"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Early action costs less than late recovery."
    },
    {
      "q": "A critical activity is one whose delay:",
      "choices": [
        "Delays project completion",
        "Never matters",
        "Only affects cost",
        "Affects only itself"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Critical activities drive the finish date."
    }
  ],
  "studyGuide": "<h3>Why Schedules Matter — Quick Reference</h3>\n<p><strong>Core ideas:</strong> schedule: time plan with logic and resources; bar chart: bars across a calendar; logic network: dependency arrows; milestone: zero-duration event; baseline: approved original plan; critical activity: delay delays completion</p>\n<p><strong>Self-check:</strong> Explain bar charts versus logic networks and name schedule users. If you can do that without looking, you have this module. Review the worked assignment solutions, then redo one computation from this module without looking at the answer. Recall each key term and formula in your own words before taking the quiz.</p>"
};
