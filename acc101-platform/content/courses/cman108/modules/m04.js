// cman108 - Module 4: Markup vs Margin
module.exports = {
  "number": 4,
  "slug": "markup-vs-margin",
  "title": "Markup vs Margin",
  "estTime": "3-4 hours",
  "objectives": [
    "Define markup and margin with correct formulas.",
    "Convert between markup percent and margin percent.",
    "Price a job to a target margin.",
    "Compute profit dollars from price and cost.",
    "Spot the classic markup-margin error."
  ],
  "sections": [
    {
      "heading": "Two percentages, two bases",
      "html": "<p>Markup measures profit against cost: markup percent equals profit divided by cost. Margin measures profit against price: margin percent equals profit divided by price. Because price is larger than cost, the same profit dollars produce a smaller margin percent than markup percent.</p>\n<p>Example: cost $8,000, price $10,000, profit $2,000. Markup = $2,000 ÷ $8,000 = 25%. Margin = $2,000 ÷ $10,000 = 20%. Both describe the same job; confusing them misprices every bid.</p>"
    },
    {
      "heading": "Pricing to a target margin",
      "html": "<p>To achieve a target margin, divide cost by one minus the margin: price = cost ÷ (1 − margin). For cost $8,000 and a 20% margin, price = $8,000 ÷ 0.80 = $10,000. Profit is $2,000, and $2,000 ÷ $10,000 confirms the 20% margin.</p>\n<p>Adding 20% markup instead gives $9,600, whose margin is only $1,600 ÷ $9,600 ≈ 16.7%. The firm that thinks it earned 20% actually earned about 16.7%. Repeated across many jobs, that gap erases planned profit.</p>"
    },
    {
      "heading": "Converting between markup and margin",
      "html": "<p>Margin converts to markup by dividing margin by one minus margin. A 20% margin needs 0.20 ÷ 0.80 = 25% markup. Markup converts to margin by dividing markup by one plus markup: 25% markup gives 0.25 ÷ 1.25 = 20% margin.</p>\n<p>Useful anchors: 10% margin needs about 11.1% markup; 25% margin needs about 33.3% markup; 50% margin needs 100% markup (double the cost). The required markup always exceeds the target margin.</p>"
    },
    {
      "heading": "Where the error hides",
      "html": "<p>The error hides in phrases like \"add 20% for profit\" without naming the base. It also hides when overhead recovery is computed as a margin on sales but applied as a markup on cost. Estimate summaries should label every percentage as markup on cost or margin on price.</p>\n<p>Change order markups in contracts are usually markups on cost. Applying a margin formula where the contract specifies markup overstates the change price and creates disputes. Read the contract language before pricing.</p>"
    },
    {
      "heading": "Checking the math",
      "html": "<p>Every priced job can be checked two ways: profit ÷ cost for markup and profit ÷ price for margin. If the two percentages come out equal, an error exists unless profit is zero. A quick check takes seconds and protects the entire bid.</p>\n<p>Financial statements report margin on revenue, while estimators often think in markup on cost. Fluency in both languages lets estimating and accounting describe the same job without contradiction.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "markup",
      "def": "profit divided by cost"
    },
    {
      "term": "margin",
      "def": "profit divided by price"
    },
    {
      "term": "target margin",
      "def": "the margin percent the price must achieve"
    },
    {
      "term": "price formula",
      "def": "price = cost ÷ (1 − margin)"
    },
    {
      "term": "profit",
      "def": "price minus cost"
    },
    {
      "term": "gross profit",
      "def": "price minus direct job cost"
    },
    {
      "term": "base",
      "def": "the denominator a percentage is measured against"
    }
  ],
  "video": {
    "title": "Markup vs Margin for Contractors: Price an $800 Job Correctly",
    "embedUrl": "https://www.youtube.com/embed/NmXqEHm2UEk",
    "note": "Watch for the core ideas of this module in plain language, then connect each example back to the terms and worked problems in the reading.",
    "more": [
      {
        "title": "Construction Subcontractor Bidding: Margin vs Markup",
        "embedUrl": "https://www.youtube.com/embed/sXkFGPt9akU",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "Overhead and profit for insurance claims - markup vs. margin",
        "embedUrl": "https://www.youtube.com/embed/IRAqea55N5o",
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
      "prompt": "<p><strong>Problem 1.</strong> Cost $8,000, price $10,000. Profit, markup percent, margin percent?</p>",
      "solution": "<p><strong>Answer:</strong> Profit $2,000. Markup = 2,000 ÷ 8,000 = 25%. Margin = 2,000 ÷ 10,000 = 20%.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Cost $5,000, target margin 20%. Price?</p>",
      "solution": "<p><strong>Answer:</strong> $5,000 ÷ 0.80 = $6,250.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Cost $12,000, markup 25%. Price and margin?</p>",
      "solution": "<p><strong>Answer:</strong> Price = $12,000 × 1.25 = $15,000. Margin = $3,000 ÷ $15,000 = 20%.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Convert a 25% margin to required markup.</p>",
      "solution": "<p><strong>Answer:</strong> 0.25 ÷ 0.75 ≈ 33.3% markup.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Cost $4,000 with 20% markup. Price and actual margin?</p>",
      "solution": "<p><strong>Answer:</strong> Price $4,800. Margin = $800 ÷ $4,800 ≈ 16.7%.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Price $20,000, margin 30%. Cost and profit?</p>",
      "solution": "<p><strong>Answer:</strong> Profit = 0.30 × $20,000 = $6,000. Cost = $14,000.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Markup percent equals:",
      "choices": [
        "Profit ÷ cost",
        "Profit ÷ price",
        "Cost ÷ price",
        "Price ÷ cost"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Markup measures profit against cost."
    },
    {
      "q": "Cost $10,000, target margin 20%. Price?",
      "choices": [
        "$12,000",
        "$12,500",
        "$10,200",
        "$15,000"
      ],
      "answer": 1,
      "explanation": "Correct: (b). $10,000 ÷ 0.80 = $12,500."
    },
    {
      "q": "Cost $6,000, price $7,500. Margin?",
      "choices": [
        "25%",
        "15%",
        "20%",
        "30%"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Profit $1,500 ÷ $7,500 = 20%."
    },
    {
      "q": "A 50% margin requires markup of:",
      "choices": [
        "50%",
        "75%",
        "25%",
        "100%"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 0.50 ÷ 0.50 = 100% markup."
    },
    {
      "q": "Cost $2,000 with 10% markup gives margin of about:",
      "choices": [
        "9.1%",
        "10%",
        "11.1%",
        "20%"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Price $2,200; $200 ÷ $2,200 ≈ 9.1%."
    },
    {
      "q": "Price formula for target margin is:",
      "choices": [
        "Cost × (1 + margin)",
        "Cost ÷ (1 − margin)",
        "Cost × margin",
        "Price ÷ cost"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Price = cost ÷ (1 − margin)."
    },
    {
      "q": "Cost $15,000, price $20,000. Markup?",
      "choices": [
        "25%",
        "20%",
        "About 33.3%",
        "50%"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Profit $5,000 ÷ $15,000 ≈ 33.3%."
    },
    {
      "q": "Margin percent equals:",
      "choices": [
        "Profit ÷ cost",
        "Cost ÷ profit",
        "Price ÷ profit",
        "Profit ÷ price"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Margin measures profit against price."
    }
  ],
  "studyGuide": "<h3>Markup vs Margin — Quick Reference</h3>\n<p><strong>Core ideas:</strong> markup: profit ÷ cost; margin: profit ÷ price; price formula: cost ÷ (1 − margin); profit: price − cost; target margin: margin the price must hit; base: denominator of a percent</p>\n<p><strong>Self-check:</strong> Price to a target margin and convert between markup and margin. If you can do that without looking, you have this module. Review the worked assignment solutions, then redo one computation from this module without looking at the answer. Recall each key term and formula in your own words before taking the quiz.</p>"
};
