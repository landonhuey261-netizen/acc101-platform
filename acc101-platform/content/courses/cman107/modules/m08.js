// cman107 - Module 8: Material & Equipment Costs
module.exports = {
  "number": 8,
  "slug": "material-and-equipment-costs",
  "title": "Material & Equipment Costs",
  "estTime": "3-4 hours",
  "objectives": [
    "Build a material unit cost with delivery, waste, and tax where applicable.",
    "Distinguish owned-equipment cost from rental cost.",
    "Compute equipment cost per unit of work.",
    "Explain standby and idle equipment cost.",
    "Compare supplier quotes on equal terms."
  ],
  "sections": [
    {
      "heading": "Material cost is more than the invoice price",
      "html": "<p>A material unit cost includes the purchase price plus delivery, unloading, storage, waste, and sales tax where the contractor must pay it. Lumber priced at $500 per thousand board feet costs more per usable board foot after waste and delivery. Building the full unit cost prevents slow leaks in the estimate.</p>\n<p>Quotes must be compared on equal terms: same grade, same delivery point, same payment terms. A low quote that excludes delivery is not low. The estimator normalizes quotes before choosing one.</p>"
    },
    {
      "heading": "Waste and yield",
      "html": "<p>Waste converts purchased quantity into installed quantity. If 10% of flooring is cut away, the cost per installed square foot is the purchase cost divided by 0.90. A $4.50 purchase cost becomes $5.00 per installed square foot. Yield math keeps waste visible instead of burying it.</p>\n<p>Some materials gain instead of lose: concrete waste is added quantity, while paint coverage already reflects application loss. The estimator states whether waste is in the quantity or in the unit price, never in both.</p>"
    },
    {
      "heading": "Owned equipment cost",
      "html": "<p>Owned equipment carries ownership cost (depreciation, interest, insurance, storage) plus operating cost (fuel, maintenance, repairs, tires). The hourly rate spreads ownership over expected working hours and adds operating cost per hour. A machine used few hours per year has a high hourly ownership cost.</p>\n<p>Rental equipment converts ownership into a rental rate plus delivery, fuel, and damage waiver. Renting suits short or specialized needs; owning suits steady use. The estimate uses whichever the plan actually calls for.</p>"
    },
    {
      "heading": "Equipment cost per unit",
      "html": "<p>Equipment cost per unit equals hourly equipment cost divided by hourly output. A loader at $90 per hour moving 30 cubic yards per hour costs $3 per cubic yard. Combined with crew labor, this builds the full unit cost of the work item.</p>\n<p>Standby time matters: equipment waiting on other work still costs ownership or rent. The estimate includes expected standby or states that the rate assumes continuous use. Idle iron is a real cost even when it is not producing.</p>"
    },
    {
      "heading": "Escalation and quote validity",
      "html": "<p>Material prices move between bid day and purchase day. Supplier quotes carry validity dates, and the estimate should note them. On long jobs, escalation allowances protect against price increases the contractor cannot control.</p>\n<p>Buying early locks price but adds storage and financing cost. The estimator weighs escalation risk against carrying cost and states the assumption. Surprises in either direction start with unstated assumptions.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "delivered cost",
      "def": "purchase price plus delivery and related charges"
    },
    {
      "term": "yield",
      "def": "installed quantity obtained from purchased quantity"
    },
    {
      "term": "ownership cost",
      "def": "depreciation, interest, insurance, and storage for owned equipment"
    },
    {
      "term": "operating cost",
      "def": "fuel, maintenance, and repairs while equipment works"
    },
    {
      "term": "standby cost",
      "def": "cost of equipment waiting rather than producing"
    },
    {
      "term": "escalation",
      "def": "price increase over time"
    },
    {
      "term": "quote validity",
      "def": "the period a supplier price remains firm"
    }
  ],
  "video": {
    "title": "3 Ways to Price a Contracting Job—and When to Use Each",
    "embedUrl": "https://www.youtube.com/embed/08VMC0J9Moo",
    "note": "Watch for the core ideas of this module in plain language, then connect each example back to the terms and worked problems in the reading.",
    "more": [
      {
        "title": "ScopeTakeoff.com Startup Guide | Trade Estimating Software",
        "embedUrl": "https://www.youtube.com/embed/j6Csn5DpeZw",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "Structural Steel Takeoff: From Drawings to a Defensible Material List",
        "embedUrl": "https://www.youtube.com/embed/Dv-RwOBNf-Y",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "Markup vs Margin for Contractors: Price an $800 Job Correctly",
        "embedUrl": "https://www.youtube.com/embed/NmXqEHm2UEk",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Flooring purchase cost $4.50/sq ft, waste 10%. Cost per installed square foot?</p>",
      "solution": "<p><strong>Answer:</strong> $4.50 ÷ 0.90 = $5.00 per installed square foot.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> A loader costs $90/hr and moves 30 cubic yards/hr. Equipment cost per cubic yard?</p>",
      "solution": "<p><strong>Answer:</strong> $90 ÷ 30 = $3 per cubic yard.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Material: 100 units at $12, delivery $150, waste 5% on units. Total material cost before tax?</p>",
      "solution": "<p><strong>Answer:</strong> Units with waste: 100 × 1.05 = 105. Cost = 105 × $12 + $150 = $1,260 + $150 = $1,410.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Rental excavator: $2,000/week rent, $300 delivery, fuel $400. Weekly equipment cost?</p>",
      "solution": "<p><strong>Answer:</strong> $2,000 + $300 + $400 = $2,700 per week.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Owned machine: ownership $40/hr, operating $35/hr. Hourly rate and cost for 20 hours?</p>",
      "solution": "<p><strong>Answer:</strong> Rate = $75/hr. Cost = 20 × $75 = $1,500.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Quote A: $1,000 delivered. Quote B: $950 plus $100 delivery. Which is lower and by how much?</p>",
      "solution": "<p><strong>Answer:</strong> Quote A at $1,000 delivered is lower; Quote B totals $1,050, a $50 difference.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Delivered cost includes:",
      "choices": [
        "Purchase price plus delivery charges",
        "Only the invoice price",
        "Labor to install",
        "Profit"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Delivery is part of what the material truly costs."
    },
    {
      "q": "Purchase cost $9 per unit with 10% waste. Cost per installed unit?",
      "choices": [
        "$9.90",
        "$10",
        "$8.10",
        "$9"
      ],
      "answer": 1,
      "explanation": "Correct: (b). $9 ÷ 0.90 = $10 per installed unit."
    },
    {
      "q": "Equipment at $120/hr producing 40 units/hr costs per unit:",
      "choices": [
        "$120",
        "$4,800",
        "$3",
        "$0.33"
      ],
      "answer": 2,
      "explanation": "Correct: (c). $120 ÷ 40 = $3 per unit."
    },
    {
      "q": "Ownership cost includes:",
      "choices": [
        "Fuel only",
        "Operator wages",
        "Material waste",
        "Depreciation and insurance"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Ownership covers depreciation, interest, insurance, and storage."
    },
    {
      "q": "Standby cost is:",
      "choices": [
        "Cost of equipment waiting, not producing",
        "Overtime premium",
        "Material delivery",
        "Bid bond premium"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Idle equipment still incurs rent or ownership cost."
    },
    {
      "q": "Two quotes: $500 delivered vs $470 plus $50 delivery. Lower quote?",
      "choices": [
        "$470 plus delivery",
        "$500 delivered",
        "They are equal",
        "Cannot tell"
      ],
      "answer": 1,
      "explanation": "Correct: (b). $470 + $50 = $520, so $500 delivered is lower."
    },
    {
      "q": "Escalation allowance protects against:",
      "choices": [
        "Crew shortages",
        "Drawing errors",
        "Price increases between bid and purchase",
        "Weather only"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Escalation covers market price movement over time."
    },
    {
      "q": "Fuel and repairs are part of:",
      "choices": [
        "Ownership cost",
        "Labor burden",
        "Profit",
        "Operating cost"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Operating cost covers fuel, maintenance, and repairs."
    }
  ],
  "studyGuide": "<h3>Material & Equipment Costs — Quick Reference</h3>\n<p><strong>Core ideas:</strong> delivered cost: price plus delivery; yield: installed from purchased quantity; ownership cost: depreciation, interest, insurance; operating cost: fuel and repairs; standby cost: idle equipment cost; escalation: price growth over time</p>\n<p><strong>Self-check:</strong> Build a delivered material cost and an equipment cost per unit. If you can do that without looking, you have this module. Review the worked assignment solutions, then redo one computation from this module without looking at the answer. Recall each key term and formula in your own words before taking the quiz.</p>"
};
