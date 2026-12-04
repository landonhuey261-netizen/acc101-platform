// cman108 - Module 11: Change Order Pricing
module.exports = {
  "number": 11,
  "slug": "change-order-pricing",
  "title": "Change Order Pricing",
  "estTime": "3-4 hours",
  "objectives": [
    "Price added work from direct cost plus contract markup.",
    "Price deleted work as a credit correctly.",
    "Include time impact in change pricing.",
    "Document change pricing for review.",
    "Distinguish markup on own work from markup on sub work."
  ],
  "sections": [
    {
      "heading": "A change is a small estimate",
      "html": "<p>Change order pricing follows the same build-up as a bid: quantities, labor at burdened rates, materials, equipment, and subcontract quotes, plus the markup the contract allows. The change is priced before work proceeds whenever possible, with written approval.</p>\n<p>Scope definition comes first: what is added, what is deleted, and what stays. Pricing an undefined change invites disputes. The change description should let a reviewer rebuild the price.</p>"
    },
    {
      "heading": "Markup on changes",
      "html": "<p>Contracts often set markup percentages for changes, sometimes different for the contractor’s own work versus subcontracted work. Markup applies to direct cost of the change. A $10,000 direct-cost change at 15% markup prices at $11,500.</p>\n<p>Markup on subcontracted changes may be tiered: the sub marks up its cost, then the general contractor marks up the sub price at the contract rate. Each tier must follow the contract, not habit.</p>"
    },
    {
      "heading": "Credits for deleted work",
      "html": "<p>Deleted work credits the owner at the value of the work removed, typically direct cost saved plus associated markup per contract terms. If $8,000 of direct cost is deleted and markup was 15%, the credit is $9,200 where the contract credits markup as well.</p>\n<p>Credits must reflect real savings: materials already purchased or work already performed reduce the credit. Restocking fees and partial work are documented. Honest credits preserve owner trust for future changes.</p>"
    },
    {
      "heading": "Time impact",
      "html": "<p>Changes can extend the schedule, adding time-related job overhead. The change price should address added days and daily overhead where the contract allows. A change adding 5 days at $800 per day of job overhead carries $4,000 of time cost.</p>\n<p>Schedule impact is analyzed, not assumed: added work on non-critical activities may not extend completion. Pricing time that the schedule does not need overstates the change. Module 109’s scheduling tools support this analysis.</p>"
    },
    {
      "heading": "Documentation and approval",
      "html": "<p>Change pricing files include the scope description, takeoff, quotes, markup calculation, and time analysis. Approval signatures precede the work except under formal directives to proceed. Undocumented changes become payment disputes.</p>\n<p>A change log tracks each change: number, description, price, days, and status. The log reconciles the contract sum from original to current, so everyone shares one number.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "change order",
      "def": "written amendment adjusting scope, price, or time"
    },
    {
      "term": "direct cost",
      "def": "labor, material, equipment, and sub cost of the change"
    },
    {
      "term": "credit",
      "def": "price reduction for deleted work"
    },
    {
      "term": "time impact",
      "def": "schedule extension caused by a change"
    },
    {
      "term": "change log",
      "def": "record of all changes and contract sum adjustments"
    },
    {
      "term": "directive",
      "def": "written instruction to proceed before price agreement"
    },
    {
      "term": "tiered markup",
      "def": "markup applied at sub and general contractor levels"
    }
  ],
  "video": {
    "title": "How Do I Handle Change Orders In Construction?",
    "embedUrl": "https://www.youtube.com/embed/RAoBIukV4rk",
    "note": "Watch for the core ideas of this module in plain language, then connect each example back to the terms and worked problems in the reading.",
    "more": [
      {
        "title": "Construction Subcontractor Bidding: Margin vs Markup",
        "embedUrl": "https://www.youtube.com/embed/sXkFGPt9akU",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "3 Ways to Price a Contracting Job—and When to Use Each",
        "embedUrl": "https://www.youtube.com/embed/08VMC0J9Moo",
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
      "prompt": "<p><strong>Problem 1.</strong> Change direct cost $10,000, markup 15%. Change price?</p>",
      "solution": "<p><strong>Answer:</strong> $10,000 × 1.15 = $11,500.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Deleted work direct cost $8,000, contract credits cost plus 15% markup. Credit?</p>",
      "solution": "<p><strong>Answer:</strong> $8,000 × 1.15 = $9,200 credit.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Sub change $20,000; GC markup on sub work 10%. GC change price?</p>",
      "solution": "<p><strong>Answer:</strong> $20,000 × 1.10 = $22,000.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Change adds 5 days at $800/day job overhead. Time cost?</p>",
      "solution": "<p><strong>Answer:</strong> 5 × $800 = $4,000.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Labor 20 hr at $45, materials $600, equipment $200. Direct cost?</p>",
      "solution": "<p><strong>Answer:</strong> Labor $900 + $600 + $200 = $1,700.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Direct cost $1,700 with 10% markup. Change price?</p>",
      "solution": "<p><strong>Answer:</strong> $1,700 × 1.10 = $1,870.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Change direct cost $5,000 at 20% markup prices:",
      "choices": [
        "$5,200",
        "$4,000",
        "$25,000",
        "$6,000"
      ],
      "answer": 3,
      "explanation": "Correct: (d). $5,000 × 1.20 = $6,000."
    },
    {
      "q": "A credit for deleted work represents:",
      "choices": [
        "Value of work removed",
        "Added profit",
        "A penalty",
        "Retainage"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Credits reduce the contract sum for deleted scope."
    },
    {
      "q": "Sub price $10,000, GC markup 5% on sub work. Price to owner?",
      "choices": [
        "$10,050",
        "$10,500",
        "$9,500",
        "$15,000"
      ],
      "answer": 1,
      "explanation": "Correct: (b). $10,000 × 1.05 = $10,500."
    },
    {
      "q": "Time impact pricing covers:",
      "choices": [
        "Material waste only",
        "Bid bonds",
        "Added job overhead from extension",
        "Crew vacations"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Extensions add supervision and facility cost."
    },
    {
      "q": "Labor $1,200 + materials $800 + equipment $0. Direct cost?",
      "choices": [
        "$400",
        "$2,400",
        "$1,200",
        "$2,000"
      ],
      "answer": 3,
      "explanation": "Correct: (d). $1,200 + $800 = $2,000."
    },
    {
      "q": "Change approval should generally occur:",
      "choices": [
        "Before the changed work proceeds",
        "After final payment",
        "Never in writing",
        "Only verbally"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Written approval before work prevents disputes."
    },
    {
      "q": "Deleted direct cost $4,000, credit includes 10% markup. Credit?",
      "choices": [
        "$4,000",
        "$4,400",
        "$3,600",
        "$400"
      ],
      "answer": 1,
      "explanation": "Correct: (b). $4,000 × 1.10 = $4,400 credit."
    },
    {
      "q": "A change log tracks:",
      "choices": [
        "Crew hours only",
        "Weather",
        "Changes and the adjusted contract sum",
        "Drawings only"
      ],
      "answer": 2,
      "explanation": "Correct: (c). The log reconciles original to current contract sum."
    }
  ],
  "studyGuide": "<h3>Change Order Pricing — Quick Reference</h3>\n<p><strong>Core ideas:</strong> change order: written scope/price/time amendment; direct cost: change labor/material/equipment/sub cost; credit: reduction for deleted work; time impact: extension cost; change log: record of changes; tiered markup: sub plus GC markup</p>\n<p><strong>Self-check:</strong> Price a change with markup, credit, and time impact. If you can do that without looking, you have this module. Review the worked assignment solutions, then redo one computation from this module without looking at the answer. Recall each key term and formula in your own words before taking the quiz.</p>"
};
