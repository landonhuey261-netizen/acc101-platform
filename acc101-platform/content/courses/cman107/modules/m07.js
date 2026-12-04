// cman107 - Module 7: Labor Unit Costs
module.exports = {
  "number": 7,
  "slug": "labor-unit-costs",
  "title": "Labor Unit Costs",
  "estTime": "3-4 hours",
  "objectives": [
    "Compute a burdened labor rate from wage and burden percent.",
    "Price labor from labor units and quantities.",
    "Blend crew rates into a composite rate.",
    "Account for overtime premium in labor cost.",
    "Check labor cost against crew duration."
  ],
  "sections": [
    {
      "heading": "From wage to burdened rate",
      "html": "<p>The wage on a paycheck is only part of labor cost. Employers also pay payroll taxes, workers’ compensation insurance, and benefits such as health coverage and retirement. These added costs are called labor burden, often expressed as a percentage of wages.</p>\n<p>A worker paid $30 per hour with 40% burden costs the company $30 × 1.40 = $42 per hour. Estimating with the bare wage understates every labor line. The burdened rate is the only honest basis for pricing.</p>"
    },
    {
      "heading": "Labor units price the work",
      "html": "<p>A labor unit states hours per unit of work, such as 0.08 hours per square foot of drywall. Labor cost per unit equals the labor unit times the burdened rate. At $42 per hour, 0.08 hours costs $3.36 per square foot. Multiplying by quantity extends the line.</p>\n<p>Labor units come from company history, published data adjusted to the firm, or crew analysis from Module 6. The source matters less than consistency: the unit, the rate, and the quantity must describe the same crew and conditions.</p>"
    },
    {
      "heading": "Composite crew rates",
      "html": "<p>Crews mix pay levels: a foreman, journeymen, apprentices, and laborers. The composite rate is total crew cost per hour divided by total crew members, or kept as a crew-hour rate. Pricing by crew-hour avoids pretending every worker costs the same.</p>\n<p>Example: one foreman at $50, two carpenters at $42, and one laborer at $28 burdened give a crew cost of $162 per hour for four workers. The composite rate is $162 ÷ 4 = $40.50 per worker-hour. Either form prices the same work if used consistently.</p>"
    },
    {
      "heading": "Overtime premium",
      "html": "<p>Hours beyond the standard week are paid at premium rates, commonly time-and-a-half. The premium half is added cost with no added output beyond the hour worked. If a schedule needs 50-hour weeks, the estimate must carry premium cost on the extra 10 hours.</p>\n<p>Premium also interacts with productivity: tired crews produce less per hour. A careful estimate prices both the premium rate and a productivity adjustment. Ignoring either one understates labor cost on compressed schedules.</p>"
    },
    {
      "heading": "Verifying labor cost",
      "html": "<p>Labor lines verify two ways: hours from labor units, and duration from crew output. Total labor hours divided by crew size and hours per day should match the scheduled duration. A mismatch means the unit, the crew, or the duration is wrong.</p>\n<p>Payroll records after the job provide the final check. Comparing estimated hours with paid hours by cost code shows exactly which labor units to correct. That feedback is the estimator’s most valuable data.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "labor burden",
      "def": "payroll taxes, insurance, and benefits added to wages"
    },
    {
      "term": "burdened rate",
      "def": "wage plus burden, the true hourly labor cost"
    },
    {
      "term": "composite rate",
      "def": "average hourly cost across a mixed crew"
    },
    {
      "term": "overtime premium",
      "def": "extra pay above straight time, such as the half in time-and-a-half"
    },
    {
      "term": "cost code",
      "def": "a numbered category used to track actual costs"
    },
    {
      "term": "labor unit",
      "def": "hours required per unit of work"
    },
    {
      "term": "straight time",
      "def": "hours paid at the base rate"
    }
  ],
  "video": {
    "title": "Construction Subcontractor Bidding: Margin vs Markup",
    "embedUrl": "https://www.youtube.com/embed/sXkFGPt9akU",
    "note": "Watch for the core ideas of this module in plain language, then connect each example back to the terms and worked problems in the reading.",
    "more": [
      {
        "title": "3 Ways to Price a Contracting Job—and When to Use Each",
        "embedUrl": "https://www.youtube.com/embed/08VMC0J9Moo",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "Overhead and profit for insurance claims - markup vs. margin",
        "embedUrl": "https://www.youtube.com/embed/IRAqea55N5o",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "ScopeTakeoff.com Startup Guide | Trade Estimating Software",
        "embedUrl": "https://www.youtube.com/embed/j6Csn5DpeZw",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Wage $30/hr, burden 40%. Burdened rate?</p>",
      "solution": "<p><strong>Answer:</strong> $30 × 1.40 = $42 per hour.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Labor unit 0.08 hr/sq ft at $42/hr. Labor cost per square foot?</p>",
      "solution": "<p><strong>Answer:</strong> 0.08 × $42 = $3.36 per square foot.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Extend $3.36 per sq ft over 1,000 sq ft.</p>",
      "solution": "<p><strong>Answer:</strong> 1,000 × $3.36 = $3,360.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Crew: $50 + $42 + $42 + $28 per hour. Crew hourly cost and composite rate?</p>",
      "solution": "<p><strong>Answer:</strong> Crew cost = $162/hr. Composite = $162 ÷ 4 = $40.50 per worker-hour.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> A worker at $40/hr burdened works 10 overtime hours at time-and-a-half. Overtime cost for those hours?</p>",
      "solution": "<p><strong>Answer:</strong> Rate = $40 × 1.5 = $60/hr. Cost = 10 × $60 = $600.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Wage $25/hr, burden 32%. Burdened rate and cost of 100 hours?</p>",
      "solution": "<p><strong>Answer:</strong> Rate = $25 × 1.32 = $33/hr. Cost = 100 × $33 = $3,300.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Wage $20/hr with 50% burden gives a burdened rate of:",
      "choices": [
        "$20/hr",
        "$25/hr",
        "$40/hr",
        "$30/hr"
      ],
      "answer": 3,
      "explanation": "Correct: (d). $20 × 1.50 = $30 per hour."
    },
    {
      "q": "Labor unit 0.1 hr/unit at $50/hr costs per unit:",
      "choices": [
        "$5",
        "$0.50",
        "$50",
        "$500"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 0.1 × $50 = $5 per unit."
    },
    {
      "q": "Labor burden includes:",
      "choices": [
        "Concrete and steel",
        "Payroll taxes, insurance, and benefits",
        "Equipment fuel",
        "Office rent"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Burden is the employer cost added to wages."
    },
    {
      "q": "A crew costs $200/hr with 5 workers. Composite rate?",
      "choices": [
        "$200 per worker-hour",
        "$25 per worker-hour",
        "$40 per worker-hour",
        "$1,000 per worker-hour"
      ],
      "answer": 2,
      "explanation": "Correct: (c). $200 ÷ 5 = $40 per worker-hour."
    },
    {
      "q": "Time-and-a-half on a $30/hr rate pays:",
      "choices": [
        "$30/hr",
        "$15/hr",
        "$60/hr",
        "$45/hr"
      ],
      "answer": 3,
      "explanation": "Correct: (d). $30 × 1.5 = $45 per hour."
    },
    {
      "q": "Labor cost for 200 hours at $35/hr burdened?",
      "choices": [
        "$7,000",
        "$700",
        "$3,500",
        "$70,000"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 200 × $35 = $7,000."
    },
    {
      "q": "Why price labor at the burdened rate instead of the wage?",
      "choices": [
        "Wages are secret",
        "The company actually pays wage plus burden",
        "Burden is profit",
        "Drawings require it"
      ],
      "answer": 1,
      "explanation": "Correct: (b). True labor cost includes taxes, insurance, and benefits."
    },
    {
      "q": "Labor unit 0.05 hr/sq ft, quantity 2,000 sq ft. Hours?",
      "choices": [
        "40 hours",
        "1,000 hours",
        "100 hours",
        "10 hours"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 0.05 × 2,000 = 100 hours."
    }
  ],
  "studyGuide": "<h3>Labor Unit Costs — Quick Reference</h3>\n<p><strong>Core ideas:</strong> labor burden: taxes, insurance, benefits on wages; burdened rate: wage plus burden; composite rate: average crew hourly cost; overtime premium: pay above straight time; labor unit: hours per unit of work; cost code: category tracking actual cost</p>\n<p><strong>Self-check:</strong> Compute a burdened rate and price labor from a labor unit. If you can do that without looking, you have this module. Review the worked assignment solutions, then redo one computation from this module without looking at the answer. Recall each key term and formula in your own words before taking the quiz.</p>"
};
