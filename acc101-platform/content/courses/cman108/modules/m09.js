// cman108 - Module 9: Cost Variance Analysis
module.exports = {
  "number": 9,
  "slug": "cost-variance-analysis",
  "title": "Cost Variance Analysis",
  "estTime": "3-4 hours",
  "objectives": [
    "Compute cost variance in dollars and percent.",
    "Distinguish favorable from unfavorable variance.",
    "Explain common causes of variance.",
    "Compute forecast cost from variance trends.",
    "Use variance to correct future estimates."
  ],
  "sections": [
    {
      "heading": "Variance compares budget with actual",
      "html": "<p>Cost variance measures the difference between budgeted cost and actual cost for work performed. In this course’s budget-versus-actual convention, variance = budget − actual. Positive variance means the work cost less than budget (favorable); negative means it cost more (unfavorable).</p>\n<p>Example: budgeted $50,000, actual $55,000. Variance = $50,000 − $55,000 = −$5,000, unfavorable. Percent variance = −$5,000 ÷ $50,000 = −10%. Dollar and percent views together show size and severity.</p>"
    },
    {
      "heading": "Variance by cost code",
      "html": "<p>Variance is tracked by cost code so problems localize. Concrete may run favorable while labor runs unfavorable; the total can hide both. Code-level variance points management at the crew, material, or estimate assumption that needs attention.</p>\n<p>Small variances within a tolerance band need no action. Thresholds, such as investigating variances beyond 5% or a set dollar amount, focus effort where it pays.</p>"
    },
    {
      "heading": "Causes of variance",
      "html": "<p>Variances come from quantity differences, price differences, productivity differences, scope changes, and estimating errors. A material variance may reflect waste; a labor variance may reflect output below the estimate. Diagnosis separates one-time causes from trends.</p>\n<p>Price and quantity effects can be split: paying more per unit is a price variance; using more units is a quantity variance. The split tells whether purchasing or field performance needs correction.</p>"
    },
    {
      "heading": "Forecasting from variance",
      "html": "<p>Forecast cost at completion equals actual cost to date plus estimated cost to finish remaining work. If completed work ran 10% over budget and the cause continues, remaining work is forecast at the same overrun rate. If the cause was one-time, remaining work returns to budget rates.</p>\n<p>Example: budget $200,000; half the work done at actual $110,000 versus budget $100,000. Remaining budget $100,000 forecast at 10% over = $110,000. Forecast total = $220,000. The assumption must be stated.</p>"
    },
    {
      "heading": "Variance feeds estimating",
      "html": "<p>Final variances by cost code update labor units, waste factors, and prices for future estimates. A repeated unfavorable labor variance means the labor unit is wrong, not that crews keep failing. Correcting the unit fixes every future bid.</p>\n<p>Variance review is therefore both control and learning. Jobs that end without variance review waste their most valuable estimating data.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "cost variance",
      "def": "budget minus actual cost in this course convention"
    },
    {
      "term": "favorable variance",
      "def": "actual cost below budget"
    },
    {
      "term": "unfavorable variance",
      "def": "actual cost above budget"
    },
    {
      "term": "percent variance",
      "def": "variance divided by budget"
    },
    {
      "term": "forecast at completion",
      "def": "actual cost plus estimated cost to finish"
    },
    {
      "term": "price variance",
      "def": "variance from paying different unit prices"
    },
    {
      "term": "quantity variance",
      "def": "variance from using different quantities"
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
        "title": "Construction Project Management Fundamentals (Build Show Live 2025)",
        "embedUrl": "https://www.youtube.com/embed/zZxVBhwTKqM",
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
      "prompt": "<p><strong>Problem 1.</strong> Budget $50,000, actual $55,000. Variance dollars and percent (budget − actual)?</p>",
      "solution": "<p><strong>Answer:</strong> Variance = −$5,000. Percent = −$5,000 ÷ $50,000 = −10% (unfavorable).</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Budget $80,000, actual $72,000. Variance and favorability?</p>",
      "solution": "<p><strong>Answer:</strong> Variance = +$8,000, favorable (under budget).</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Budget $120,000, actual $126,000. Percent variance?</p>",
      "solution": "<p><strong>Answer:</strong> Variance −$6,000; −$6,000 ÷ $120,000 = −5%.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Half of a $200,000 budget is done: budget $100,000, actual $110,000. Forecast total if overrun rate continues?</p>",
      "solution": "<p><strong>Answer:</strong> Remaining $100,000 × 1.10 = $110,000. Forecast = $110,000 + $110,000 = $220,000.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Material budget: 100 units × $10 = $1,000. Actual: 110 units × $10 = $1,100. Price or quantity variance?</p>",
      "solution": "<p><strong>Answer:</strong> Quantity variance: 10 extra units × $10 = $100 unfavorable; price unchanged.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Actual cost to date $90,000; estimated cost to finish $70,000. Forecast at completion?</p>",
      "solution": "<p><strong>Answer:</strong> $90,000 + $70,000 = $160,000.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Budget $40,000, actual $36,000. Variance (budget − actual)?",
      "choices": [
        "−$4,000 unfavorable",
        "+$4,000 favorable",
        "+$4,000 unfavorable",
        "Zero"
      ],
      "answer": 1,
      "explanation": "Correct: (b). $40,000 − $36,000 = +$4,000, under budget."
    },
    {
      "q": "Budget $60,000, actual $66,000. Percent variance?",
      "choices": [
        "+10%",
        "−6%",
        "−10%",
        "+6%"
      ],
      "answer": 2,
      "explanation": "Correct: (c). −$6,000 ÷ $60,000 = −10%."
    },
    {
      "q": "An unfavorable variance means:",
      "choices": [
        "Work finished early",
        "Budget was too high",
        "Profit rose",
        "Actual cost exceeded budget"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Unfavorable means cost ran over budget."
    },
    {
      "q": "Forecast at completion equals:",
      "choices": [
        "Actual to date + cost to finish",
        "Budget × variance",
        "Actual × 2",
        "Budget − actual only"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Forecast adds remaining cost to actual cost."
    },
    {
      "q": "Using more units than budgeted at the same price is:",
      "choices": [
        "Price variance",
        "Quantity variance",
        "Schedule variance",
        "Markup variance"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Extra units at constant price create quantity variance."
    },
    {
      "q": "Budget $25,000, actual $25,000. Variance?",
      "choices": [
        "+$25,000",
        "−$25,000",
        "Zero",
        "10%"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Budget minus actual equals zero."
    },
    {
      "q": "Tracking variance by cost code mainly:",
      "choices": [
        "Hides overruns",
        "Sets bid prices",
        "Pays invoices",
        "Localizes problems to specific work"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Code-level detail shows where action is needed."
    },
    {
      "q": "Actual $45,000, cost to finish $55,000. Forecast?",
      "choices": [
        "$100,000",
        "$10,000",
        "$90,000",
        "$110,000"
      ],
      "answer": 0,
      "explanation": "Correct: (a). $45,000 + $55,000 = $100,000."
    }
  ],
  "studyGuide": "<h3>Cost Variance Analysis — Quick Reference</h3>\n<p><strong>Core ideas:</strong> cost variance: budget − actual; favorable: under budget; unfavorable: over budget; percent variance: variance ÷ budget; forecast at completion: actual + cost to finish; quantity variance: from using more units</p>\n<p><strong>Self-check:</strong> Compute variance dollars and percent and forecast final cost. If you can do that without looking, you have this module. Review the worked assignment solutions, then redo one computation from this module without looking at the answer. Recall each key term and formula in your own words before taking the quiz.</p>"
};
