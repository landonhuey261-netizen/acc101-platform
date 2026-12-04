// cman103 - Module 10: Project Management Software
module.exports = {
  "number": 10,
  "slug": "project-management-software",
  "title": "Project Management Software",
  "estTime": "3-4 hours",
  "objectives": [
    "Describe core PM software functions: documents, RFIs, submittals, schedules, and costs.",
    "Explain ball-in-court workflows and audit trails in digital systems.",
    "Compare paper logs with software logs for speed and accountability.",
    "Compute aging and throughput metrics from system reports.",
    "Explain data discipline: garbage in, garbage out applies to software."
  ],
  "sections": [
    {
      "heading": "What PM software does",
      "html": "<p>Construction project management software centralizes documents, drawings, RFIs, submittals, daily logs, schedules, budgets, and change records in one system. Each item carries status, responsible party, due dates, and history. Field and office see the same current information instead of divergent email threads.</p>\n<p>Core value is traceability. Every action timestamps its author; every revision supersedes visibly; every overdue item flags automatically. The system becomes the project's memory with search, replacing binders and inboxes.</p>"
    },
    {
      "heading": "Workflows and ball in court",
      "html": "<p>Workflows route items through defined steps: RFI submitted, reviewed, answered, closed; submittal prepared, reviewed, approved, released. Ball-in-court tracking names who must act next and for how long they have held it. Escalations trigger before need dates, not after failures.</p>\n<p>Workflow design mirrors contract procedures. Software configured against the contract creates unauthorized shortcuts; configured with it, the system enforces notice periods, approval chains, and record retention automatically.</p>"
    },
    {
      "heading": "Schedules and costs in software",
      "html": "<p>Scheduling modules build logic networks, critical paths, and look-aheads; cost modules track budgets, commitments, change orders, and forecasts. Integration links schedule slippage to cost exposure and submittal need dates. Dashboards surface exceptions: overdue submittals gating fabrication, cost codes trending over budget.</p>\n<p>Software computes; managers decide. Critical-path math is exact given logic and durations, but logic quality is human. Garbage logic produces confident wrong dates faster than paper ever could.</p>"
    },
    {
      "heading": "Field mobility",
      "html": "<p>Mobile apps put drawings, punch lists, photos, and logs on tablets and phones at the workface. Crews view current sheets, superseded versions blocked; inspectors record deficiencies with photos pinned to plans. Offline sync handles dead zones, uploading when connectivity returns.</p>\n<p>Mobility closes the office-field gap that paper created. A revision published at 9 a.m. reaches foremen before lunch instead of next week. Speed raises the premium on publishing discipline: wrong files now distribute wrong faster.</p>"
    },
    {
      "heading": "Data discipline and limits",
      "html": "<p>Software amplifies discipline or chaos equally. Consistent naming, complete fields, and timely updates produce trustworthy reports; partial entries produce dashboards nobody believes. Managers audit data quality weekly, treating system hygiene as production work.</p>\n<p>Software never replaces judgment, contracts, or site presence. It records decisions; people make them. Teams that configure systems around clear procedures gain speed; teams that buy software to avoid procedures gain expensive confusion.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "workflow",
      "def": "a defined sequence of steps and approvals an item follows in software"
    },
    {
      "term": "ball in court",
      "def": "the party currently responsible for the next action"
    },
    {
      "term": "audit trail",
      "def": "the timestamped history of actions on a record"
    },
    {
      "term": "dashboard",
      "def": "a summary display surfacing status, exceptions, and trends"
    },
    {
      "term": "critical path",
      "def": "the longest logic chain determining earliest project completion"
    },
    {
      "term": "commitment",
      "def": "a contracted cost obligation such as a subcontract or purchase order"
    },
    {
      "term": "sync",
      "def": "transferring field data to the central system when connected"
    }
  ],
  "video": {
    "title": "Odoo Real Estate ERP   Drawing Register, RFI, Submittals and Transmittals   Prime Ledger",
    "embedUrl": "https://www.youtube.com/embed/Ur7kTxdjl6U",
    "note": "Watch registers, RFI workflows, and transmittal controls operate as one system.",
    "more": [
      {
        "title": "How to Run Construction Meetings That End in Decisions",
        "embedUrl": "https://www.youtube.com/embed/Jb_9Sn3Z5hY",
        "note": "Connect meeting action tracking to software ball-in-court discipline."
      },
      {
        "title": "What Are Shop Drawings in Construction? | How to Review Submittals",
        "embedUrl": "https://www.youtube.com/embed/MZYIGyoOCaw",
        "note": "See submittal review statuses that software logs enforce."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> System report: 120 RFIs, 102 closed. Compute closed percent and open count.</p>",
      "solution": "<p><strong>Step 1:</strong> Closed = 102 ÷ 120 = <strong>85%</strong>. <strong>Step 2:</strong> Open = <strong>18 RFIs</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Average RFI response: responses took 4, 6, 5, 9, 6 days. Compute mean response time.</p>",
      "solution": "<p><strong>Answer:</strong> Sum = 30; mean = 30 ÷ 5 = <strong>6 days</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Budget $500,000; commitments $420,000; actual cost $310,000. Compute uncommitted budget and percent spent of budget.</p>",
      "solution": "<p><strong>Step 1:</strong> Uncommitted = 500,000 − 420,000 = <strong>$80,000</strong>. <strong>Step 2:</strong> Spent = 310,000 ÷ 500,000 = <strong>62%</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Explain ball-in-court value with one example.</p>",
      "solution": "<p><strong>Answer:</strong> Ball-in-court names the current action owner and hold time — e.g., 'Designer holds RFI 14 for 6 days' — enabling targeted escalation before need dates fail.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Punch items: 240 total, 180 closed, 20 overdue. Compute closed percent and overdue share of open.</p>",
      "solution": "<p><strong>Step 1:</strong> Closed = 180 ÷ 240 = <strong>75%</strong>. Open = 60. <strong>Step 2:</strong> Overdue share = 20 ÷ 60 ≈ <strong>33.3%</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> State two data-discipline rules that keep dashboards trustworthy.</p>",
      "solution": "<p><strong>Answer:</strong> Complete required fields at entry (owner, due date, status) and update records the same day actions occur. Partial or stale data produces reports nobody can act on.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Ball-in-court tracking primarily prevents:",
      "choices": [
        "All delays",
        "Inspections",
        "Ownerless items stalling invisibly",
        "Revisions"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Named ownership with hold time enables escalation."
    },
    {
      "q": "Closed 90 of 120 items equals:",
      "choices": [
        "90%",
        "120%",
        "65%",
        "75%"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 90 ÷ 120 = 75% closed."
    },
    {
      "q": "Mean of 3, 5, 7, 9 days is:",
      "choices": [
        "6 days",
        "5 days",
        "7 days",
        "24 days"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Sum 24 ÷ 4 = 6 days."
    },
    {
      "q": "Budget 400k, commitments 300k. Uncommitted is:",
      "choices": [
        "$300k",
        "$100k",
        "$700k",
        "$400k"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 400,000 − 300,000 = $100,000 uncommitted."
    },
    {
      "q": "Audit trails provide:",
      "choices": [
        "Bid prices",
        "Soil data",
        "Timestamped action history",
        "Crew schedules"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Every action records author and time."
    },
    {
      "q": "Punch closed 150 of 200 equals:",
      "choices": [
        "150%",
        "50%",
        "85%",
        "75%"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 150 ÷ 200 = 75% closed."
    },
    {
      "q": "Critical path determines:",
      "choices": [
        "Earliest project completion",
        "Paint colors",
        "Permit fees",
        "Submittal counts"
      ],
      "answer": 0,
      "explanation": "Correct: (a). The longest logic chain sets the finish date."
    },
    {
      "q": "Open items: 200 total, 150 closed. Open equals:",
      "choices": [
        "150",
        "50",
        "200",
        "350"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 200 − 150 = 50 open."
    }
  ],
  "studyGuide": "<h3>Project Management Software — Quick Reference</h3>\n<p><strong>Core ideas:</strong> One system for documents, workflows, schedules, and costs. Ball-in-court plus audit trails create accountability. Software computes; managers decide; data discipline decides whether reports deserve trust.</p>\n<p><strong>Self-check:</strong> Compute a closure percent and a mean response time. If both are right, you have this module.</p>\n<p><strong>Key-term check:</strong> Define each term without looking — workflow, ball in court, audit trail, dashboard, critical path, commitment, sync — then connect one term to an assignment problem and explain the connection aloud in plain language. Redo one computation from the assignment from memory and verify each step before moving on.</p>"
};
