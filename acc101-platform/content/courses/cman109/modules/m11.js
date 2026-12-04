// cman109 - Module 11: Project Cash Flow & Earned Value Basics
module.exports = {
  "number": 11,
  "slug": "project-cash-flow-and-earned-value-basics",
  "title": "Project Cash Flow & Earned Value Basics",
  "estTime": "3-4 hours",
  "objectives": [
    "Define planned value, earned value, and actual cost.",
    "Compute cost and schedule variances.",
    "Compute CPI and SPI and interpret them.",
    "Forecast final cost with a stated assumption.",
    "Connect schedule progress to cash flow."
  ],
  "sections": [
    {
      "heading": "Three numbers describe performance",
      "html": "<p>Earned value uses three dollar figures at a status date. Planned value (PV) is the budgeted cost of work scheduled. Earned value (EV) is the budgeted cost of work actually completed. Actual cost (AC) is what that completed work really cost. Comparing them separates schedule performance from cost performance.</p>\n<p>Example: PV $100,000, EV $80,000, AC $100,000. Less work is done than planned (EV below PV), and the done work cost more than its budget (AC above EV). The project is behind schedule and over budget.</p>"
    },
    {
      "heading": "Variances in dollars",
      "html": "<p>Cost variance CV = EV − AC. Schedule variance SV = EV − PV. Negative CV means over budget; negative SV means behind schedule. In the example: CV = $80,000 − $100,000 = −$20,000; SV = $80,000 − $100,000 = −$20,000.</p>\n<p>Variances are in dollars, not days. Schedule variance in dollars shows the budgeted value of work missing, which must be translated through the schedule for time impact. CPM and earned value complement each other.</p>"
    },
    {
      "heading": "Indices CPI and SPI",
      "html": "<p>Cost performance index CPI = EV ÷ AC; schedule performance index SPI = EV ÷ PV. Indices above 1.0 are favorable, below 1.0 unfavorable. Example: CPI = 80,000 ÷ 100,000 = 0.80; SPI = 80,000 ÷ 100,000 = 0.80. Each dollar spent earns 80 cents of budgeted value.</p>\n<p>Percent complete = EV ÷ BAC, where BAC is budget at completion. EV $80,000 on BAC $200,000 means 40% complete. Percent spent = AC ÷ BAC shows cash consumed.</p>"
    },
    {
      "heading": "Forecasting final cost",
      "html": "<p>A common forecast assumes current cost efficiency continues: estimate at completion EAC = BAC ÷ CPI. BAC $200,000 ÷ 0.80 = $250,000. Estimate to complete ETC = EAC − AC = $150,000. Variance at completion VAC = BAC − EAC = −$50,000.</p>\n<p>The assumption must be stated. If the overrun cause was one-time, EAC = AC + (BAC − EV) fits better: $100,000 + $120,000 = $220,000. Choosing the forecast formula is a management judgment, documented with the report.</p>"
    },
    {
      "heading": "Cash flow connection",
      "html": "<p>Earned value tracks budgeted value; cash flow tracks actual money timing with billing lag and retainage from CMAN 108. A project can show acceptable earned value while cash strains from slow payment. Both views belong in project controls reporting.</p>\n<p>Cumulative cost curves (S-curves) plot PV, EV, and AC over time. The visual gap between curves shows performance trends earlier than tables alone.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "planned value",
      "def": "budgeted cost of work scheduled"
    },
    {
      "term": "earned value",
      "def": "budgeted cost of work completed"
    },
    {
      "term": "actual cost",
      "def": "real cost of completed work"
    },
    {
      "term": "cost variance",
      "def": "EV − AC"
    },
    {
      "term": "schedule variance",
      "def": "EV − PV"
    },
    {
      "term": "CPI",
      "def": "EV ÷ AC"
    },
    {
      "term": "BAC",
      "def": "budget at completion"
    }
  ],
  "video": {
    "title": "Principle of Earned Value Management",
    "embedUrl": "https://www.youtube.com/embed/zu9yire7uMM",
    "note": "Watch for the core ideas of this module in plain language, then connect each example back to the terms and worked problems in the reading.",
    "more": [
      {
        "title": "21. Earned Value Analysis",
        "embedUrl": "https://www.youtube.com/embed/QTL0NU_S2Mc",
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
      "prompt": "<p><strong>Problem 1.</strong> PV $100,000, EV $80,000, AC $100,000. CV and SV?</p>",
      "solution": "<p><strong>Answer:</strong> CV = 80,000 − 100,000 = −$20,000. SV = 80,000 − 100,000 = −$20,000.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> EV $80,000, AC $100,000, PV $100,000. CPI and SPI?</p>",
      "solution": "<p><strong>Answer:</strong> CPI = 0.80; SPI = 0.80.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> BAC $200,000, EV $80,000. Percent complete?</p>",
      "solution": "<p><strong>Answer:</strong> 80,000 ÷ 200,000 = 40%.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> BAC $200,000, CPI 0.80. EAC assuming efficiency continues?</p>",
      "solution": "<p><strong>Answer:</strong> EAC = 200,000 ÷ 0.80 = $250,000.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> EAC $250,000, AC $100,000. ETC and VAC (BAC $200,000)?</p>",
      "solution": "<p><strong>Answer:</strong> ETC = $150,000. VAC = 200,000 − 250,000 = −$50,000.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> PV $50,000, EV $60,000, AC $55,000. CV, SV, and interpretation?</p>",
      "solution": "<p><strong>Answer:</strong> CV = +$5,000 (under budget); SV = +$10,000 (ahead of schedule).</p>"
    }
  ],
  "quiz": [
    {
      "q": "Cost variance equals:",
      "choices": [
        "EV − PV",
        "PV − AC",
        "AC − EV",
        "EV − AC"
      ],
      "answer": 3,
      "explanation": "Correct: (d). CV compares earned value with actual cost."
    },
    {
      "q": "EV $90,000, AC $75,000. CPI?",
      "choices": [
        "1.20",
        "0.83",
        "1.00",
        "15,000"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 90,000 ÷ 75,000 = 1.20."
    },
    {
      "q": "SV negative means:",
      "choices": [
        "Over budget",
        "Behind schedule",
        "Ahead of schedule",
        "Complete"
      ],
      "answer": 1,
      "explanation": "Correct: (b). EV below PV means work is behind plan."
    },
    {
      "q": "PV $120,000, EV $96,000. SPI?",
      "choices": [
        "1.25",
        "24,000",
        "0.80",
        "0.96"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 96,000 ÷ 120,000 = 0.80."
    },
    {
      "q": "BAC $500,000, EV $250,000. Percent complete?",
      "choices": [
        "25%",
        "75%",
        "10%",
        "50%"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 250,000 ÷ 500,000 = 50%."
    },
    {
      "q": "BAC $300,000, CPI 1.20. EAC = BAC ÷ CPI:",
      "choices": [
        "$250,000",
        "$360,000",
        "$300,000",
        "$240,000"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 300,000 ÷ 1.20 = $250,000."
    },
    {
      "q": "CPI below 1.0 means:",
      "choices": [
        "Ahead of schedule",
        "Work costs more than budgeted",
        "Under budget",
        "No variance"
      ],
      "answer": 1,
      "explanation": "Correct: (b). EV below AC gives CPI under 1.0."
    },
    {
      "q": "EAC $250,000, AC $100,000. ETC?",
      "choices": [
        "$350,000",
        "$50,000",
        "$150,000",
        "$100,000"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 250,000 − 100,000 = $150,000."
    }
  ],
  "studyGuide": "<h3>Project Cash Flow & Earned Value Basics — Quick Reference</h3>\n<p><strong>Core ideas:</strong> PV: budgeted cost of scheduled work; EV: budgeted cost of completed work; AC: actual cost of completed work; CV: EV − AC; SV: EV − PV; CPI: EV ÷ AC; SPI = EV ÷ PV</p>\n<p><strong>Self-check:</strong> Compute CV, SV, CPI, SPI, and a forecast. If you can do that without looking, you have this module. Review the worked assignment solutions, then redo one computation from this module without looking at the answer. Recall each key term and formula in your own words before taking the quiz.</p>"
};
