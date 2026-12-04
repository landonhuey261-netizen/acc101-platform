// cman108 - Module 10: Budgeting & Cost Control During Construction
module.exports = {
  "number": 10,
  "slug": "budgeting-and-cost-control-during-construction",
  "title": "Budgeting & Cost Control During Construction",
  "estTime": "3-4 hours",
  "objectives": [
    "Turn an estimate into a job budget by cost code.",
    "Track committed, actual, and remaining cost.",
    "Compute percent complete and cost to finish.",
    "Explain corrective action triggers.",
    "Update forecasts during construction."
  ],
  "sections": [
    {
      "heading": "The estimate becomes the budget",
      "html": "<p>After award, the estimate is reorganized into a job budget by cost code: the same codes field and accounting will use. Budget lines carry quantities, units, and dollars from the estimate. This budget is the control baseline for the job.</p>\n<p>Buyout savings or overruns against estimate lines adjust the budget transparently. The original estimate remains visible so buyout performance can be judged. Budget changes follow approved changes only.</p>"
    },
    {
      "heading": "Committed cost",
      "html": "<p>Committed cost is money obligated through subcontracts and purchase orders, whether or not yet invoiced. A job can be fully committed long before it is fully spent. Control compares budget with committed plus uncommitted remaining cost, not just invoices paid.</p>\n<p>Example: budget $100,000; subcontracts committed $70,000; remaining uncommitted work estimated $25,000. Forecast = $95,000, favorable by $5,000, even though only $30,000 has been invoiced.</p>"
    },
    {
      "heading": "Percent complete and cost to finish",
      "html": "<p>Percent complete can be measured by quantity installed, labor hours used, or cost spent against budget. Quantity-based percent complete is most reliable: 400 of 1,000 square feet installed is 40% complete. Cost to finish equals remaining quantity times current unit cost.</p>\n<p>Comparing percent complete with percent of budget spent reveals trouble early. If 40% of work is done but 55% of budget is spent, the job is overrunning unless front-loaded costs explain it.</p>"
    },
    {
      "heading": "Corrective action",
      "html": "<p>Cost control acts on forecasts, not history. Triggers such as forecast overrun beyond a threshold prompt action: re-sequence work, change crew mix, renegotiate supply, or accelerate buyout. Waiting until the budget is spent leaves nothing to correct.</p>\n<p>Actions are recorded with expected savings and checked next period. Control is a loop: measure, forecast, act, re-measure. Each cycle tightens the forecast.</p>"
    },
    {
      "heading": "Reporting",
      "html": "<p>Cost reports show budget, committed, actual, remaining, forecast, and variance by code, with notes on causes and actions. Reports go to management on a fixed cycle, weekly for field labor and monthly for full job cost. Timely reports beat perfect late ones.</p>\n<p>The final report reconciles budget, changes, and final cost. That reconciliation feeds Module 12’s lessons learned and the cost database.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "job budget",
      "def": "estimate reorganized by cost code for control"
    },
    {
      "term": "committed cost",
      "def": "cost obligated by subcontracts and orders"
    },
    {
      "term": "cost to finish",
      "def": "estimated cost of remaining work"
    },
    {
      "term": "percent complete",
      "def": "work accomplished divided by total work"
    },
    {
      "term": "forecast",
      "def": "actual plus committed and remaining cost estimate"
    },
    {
      "term": "corrective action",
      "def": "management step taken to fix a forecast problem"
    },
    {
      "term": "buyout",
      "def": "converting quotes into subcontracts and orders"
    }
  ],
  "video": {
    "title": "Construction Project Management Fundamentals (Build Show Live 2025)",
    "embedUrl": "https://www.youtube.com/embed/zZxVBhwTKqM",
    "note": "Watch for the core ideas of this module in plain language, then connect each example back to the terms and worked problems in the reading.",
    "more": [
      {
        "title": "Principle of Earned Value Management",
        "embedUrl": "https://www.youtube.com/embed/zu9yire7uMM",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "How Do I Handle Change Orders In Construction?",
        "embedUrl": "https://www.youtube.com/embed/RAoBIukV4rk",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "3 Ways to Price a Contracting Job—and When to Use Each",
        "embedUrl": "https://www.youtube.com/embed/08VMC0J9Moo",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Budget $100,000; committed $70,000; remaining uncommitted $25,000. Forecast and variance vs budget?</p>",
      "solution": "<p><strong>Answer:</strong> Forecast = $95,000. Variance = $100,000 − $95,000 = +$5,000 favorable.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Installed 400 of 1,000 sq ft. Percent complete?</p>",
      "solution": "<p><strong>Answer:</strong> 400 ÷ 1,000 = 40%.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Remaining quantity 600 sq ft at $8/sq ft. Cost to finish?</p>",
      "solution": "<p><strong>Answer:</strong> 600 × $8 = $4,800.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Budget spent 55% while work is 40% complete. What does this suggest?</p>",
      "solution": "<p><strong>Answer:</strong> Cost is running ahead of progress; investigate overrun or front-loaded costs.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Actual cost $60,000; cost to finish $45,000; budget $100,000. Forecast variance?</p>",
      "solution": "<p><strong>Answer:</strong> Forecast = $105,000. Variance = −$5,000 unfavorable.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Committed $30,000, invoiced $10,000. Uninvoiced committed amount?</p>",
      "solution": "<p><strong>Answer:</strong> $30,000 − $10,000 = $20,000.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Committed cost means:",
      "choices": [
        "Cash already paid only",
        "Profit earned",
        "Money obligated by subcontracts and orders",
        "Owner payments"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Commitments obligate cost before invoices arrive."
    },
    {
      "q": "Budget $50,000, forecast $47,000. Variance?",
      "choices": [
        "−$3,000",
        "+$3,000 unfavorable",
        "Zero",
        "+$3,000 favorable"
      ],
      "answer": 3,
      "explanation": "Correct: (d). $50,000 − $47,000 = +$3,000 favorable."
    },
    {
      "q": "Percent complete by quantity: 250 of 500 units installed.",
      "choices": [
        "50%",
        "25%",
        "75%",
        "5%"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 250 ÷ 500 = 50%."
    },
    {
      "q": "Cost to finish: remaining 200 units at $15.",
      "choices": [
        "$215",
        "$3,000",
        "$1,500",
        "$30,000"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 200 × $15 = $3,000."
    },
    {
      "q": "Cost control should act mainly on:",
      "choices": [
        "Past invoices only",
        "Bid prices",
        "Forecasts of final cost",
        "Drawings"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Forecasts allow correction before money is spent."
    },
    {
      "q": "Actual $80,000, cost to finish $30,000. Forecast?",
      "choices": [
        "$50,000",
        "$90,000",
        "$240,000",
        "$110,000"
      ],
      "answer": 3,
      "explanation": "Correct: (d). $80,000 + $30,000 = $110,000."
    },
    {
      "q": "The job budget is organized by:",
      "choices": [
        "Cost code",
        "Crew member",
        "Calendar month only",
        "Supplier name"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Cost codes align estimate, field, and accounting."
    },
    {
      "q": "Work 30% complete with 45% of budget spent suggests:",
      "choices": [
        "Guaranteed profit",
        "Possible overrun needing investigation",
        "Underrun",
        "No action ever"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Spending ahead of progress signals overrun risk."
    }
  ],
  "studyGuide": "<h3>Budgeting & Cost Control During Construction — Quick Reference</h3>\n<p><strong>Core ideas:</strong> job budget: estimate by cost code; committed cost: obligated by orders; cost to finish: remaining work cost; percent complete: done ÷ total; forecast: actual plus remaining; corrective action: fix for forecast problems</p>\n<p><strong>Self-check:</strong> Compute forecast, percent complete, and cost to finish. If you can do that without looking, you have this module. Review the worked assignment solutions, then redo one computation from this module without looking at the answer. Recall each key term and formula in your own words before taking the quiz.</p>"
};
