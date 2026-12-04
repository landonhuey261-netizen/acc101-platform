// cman108 - Module 1: Unit Price Development
module.exports = {
  "number": 1,
  "slug": "unit-price-development",
  "title": "Unit Price Development",
  "estTime": "3-4 hours",
  "objectives": [
    "Build a unit price from labor, material, equipment, and subcontract parts.",
    "Extend a unit price by quantity.",
    "Explain what belongs inside and outside a unit price.",
    "Adjust a unit price when one component changes.",
    "Check a unit price against crew output."
  ],
  "sections": [
    {
      "heading": "A unit price is a small estimate",
      "html": "<p>A unit price states the cost for one unit of work, such as one square foot of wall or one cubic yard of concrete. It is built from the same families as a full estimate: labor, material, equipment, and subcontract cost for that single unit. Good unit prices make large estimates fast because quantity times unit price extends each line.</p>\n<p>The unit must match the takeoff unit exactly. If takeoff measures wall in square feet, the unit price must be per square foot, not per linear foot. Unit mismatches are a quiet source of large errors.</p>"
    },
    {
      "heading": "Labor inside the unit price",
      "html": "<p>Labor cost per unit equals the labor unit (hours per unit) times the burdened labor rate. If drywall takes 0.05 hours per square foot at $40 per hour, labor is $2.00 per square foot. Crew analysis can supply the labor unit when history is thin.</p>\n<p>Labor inside a unit price should reflect the crew and conditions expected. A unit price built from ideal conditions will underprice congested or overtime work. Module 2 adjusts for those conditions explicitly.</p>"
    },
    {
      "heading": "Material and equipment inside the unit price",
      "html": "<p>Material cost per unit includes delivered cost adjusted for waste or yield. Equipment cost per unit equals hourly equipment cost divided by hourly output. Adding labor, material, and equipment gives the direct unit cost before overhead and profit unless the price is defined as fully loaded.</p>\n<p>State clearly whether a unit price is direct cost only or includes overhead and profit. Mixing loaded and unloaded unit prices in one estimate double-counts markup on some lines and misses it on others.</p>"
    },
    {
      "heading": "Extending and updating unit prices",
      "html": "<p>Extension is quantity multiplied by unit price: 2,000 square feet at $6.50 per square foot equals $13,000. When a component changes, rebuild only that component. If material rises from $3.00 to $3.60 per unit, the unit price rises by $0.60 before any percentage markup is reapplied.</p>\n<p>Keep unit price build-ups in the estimate file, not just the final number. A reviewer can then test each component. A bare unit price with no build-up cannot be checked or updated with confidence.</p>"
    },
    {
      "heading": "Checking unit prices",
      "html": "<p>A unit price checks against crew output: crew hourly cost divided by hourly output should equal the labor-plus-equipment part of the unit price. It also checks against history: similar past unit prices, adjusted for time and conditions, should be in the same range.</p>\n<p>Large gaps demand explanation. Either the new price reflects genuinely different conditions, or an error hides in a component. Finding that error before bid day is the purpose of the check.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "unit price",
      "def": "cost for one unit of a stated work item"
    },
    {
      "term": "labor unit",
      "def": "labor hours required per unit of work"
    },
    {
      "term": "direct unit cost",
      "def": "labor, material, equipment, and subcontract cost per unit before markup"
    },
    {
      "term": "extension",
      "def": "quantity multiplied by unit price"
    },
    {
      "term": "loaded price",
      "def": "a price that already includes overhead and profit"
    },
    {
      "term": "build-up",
      "def": "the component calculation behind a unit price"
    },
    {
      "term": "yield",
      "def": "installed quantity obtained from purchased quantity"
    }
  ],
  "video": {
    "title": "3 Ways to Price a Contracting Job—and When to Use Each",
    "embedUrl": "https://www.youtube.com/embed/08VMC0J9Moo",
    "note": "Watch for the core ideas of this module in plain language, then connect each example back to the terms and worked problems in the reading.",
    "more": [
      {
        "title": "Markup vs Margin for Contractors: Price an $800 Job Correctly",
        "embedUrl": "https://www.youtube.com/embed/NmXqEHm2UEk",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "ScopeTakeoff.com Startup Guide | Trade Estimating Software",
        "embedUrl": "https://www.youtube.com/embed/j6Csn5DpeZw",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "Construction Subcontractor Bidding: Margin vs Markup",
        "embedUrl": "https://www.youtube.com/embed/sXkFGPt9akU",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Labor unit 0.05 hr/sq ft at $40/hr. Labor cost per square foot?</p>",
      "solution": "<p><strong>Answer:</strong> 0.05 × $40 = $2.00 per square foot.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Unit price parts: labor $2.00, material $3.50, equipment $0.50. Direct unit cost?</p>",
      "solution": "<p><strong>Answer:</strong> $2.00 + $3.50 + $0.50 = $6.00 per unit.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Extend $6.00 per sq ft over 2,000 sq ft.</p>",
      "solution": "<p><strong>Answer:</strong> 2,000 × $6.00 = $12,000.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Material in a $6.00 unit price rises by $0.60. New direct unit cost before markup?</p>",
      "solution": "<p><strong>Answer:</strong> $6.00 + $0.60 = $6.60 per unit.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Crew cost $240/hr, output 40 units/hr. Labor-plus-equipment cost per unit?</p>",
      "solution": "<p><strong>Answer:</strong> $240 ÷ 40 = $6.00 per unit.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> A unit price is $10 direct. Add 10% markup. Loaded unit price?</p>",
      "solution": "<p><strong>Answer:</strong> $10 × 1.10 = $11.00 per unit.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Labor unit 0.04 hr/unit at $50/hr gives labor cost per unit of:",
      "choices": [
        "$0.80",
        "$2.00",
        "$12.50",
        "$200"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 0.04 × $50 = $2.00 per unit."
    },
    {
      "q": "Unit price parts labor $3, material $4, equipment $1. Direct unit cost?",
      "choices": [
        "$12",
        "$7",
        "$8",
        "$3"
      ],
      "answer": 2,
      "explanation": "Correct: (c). $3 + $4 + $1 = $8."
    },
    {
      "q": "Extend $8 per unit over 500 units:",
      "choices": [
        "$508",
        "$62.50",
        "$8,000",
        "$4,000"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 500 × $8 = $4,000."
    },
    {
      "q": "A loaded unit price means it already includes:",
      "choices": [
        "Overhead and profit",
        "Only material",
        "Only labor",
        "No cost at all"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Loaded prices carry markup; direct prices do not."
    },
    {
      "q": "Equipment $90/hr at output 30 units/hr costs per unit:",
      "choices": [
        "$2,700",
        "$3",
        "$90",
        "$0.33"
      ],
      "answer": 1,
      "explanation": "Correct: (b). $90 ÷ 30 = $3 per unit."
    },
    {
      "q": "If material rises $0.25 per unit in a $5.00 direct unit price, the new direct price is:",
      "choices": [
        "$4.75",
        "$5.00",
        "$5.25",
        "$6.25"
      ],
      "answer": 2,
      "explanation": "Correct: (c). $5.00 + $0.25 = $5.25 before markup."
    },
    {
      "q": "The takeoff unit and unit-price unit must:",
      "choices": [
        "Differ to save time",
        "Both be dollars",
        "Be ignored",
        "Match exactly"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Mismatched units produce wrong extensions."
    },
    {
      "q": "Crew $320/hr producing 80 units/hr implies crew cost per unit of:",
      "choices": [
        "$4",
        "$25,600",
        "$320",
        "$0.25"
      ],
      "answer": 0,
      "explanation": "Correct: (a). $320 ÷ 80 = $4 per unit."
    }
  ],
  "studyGuide": "<h3>Unit Price Development — Quick Reference</h3>\n<p><strong>Core ideas:</strong> unit price: cost for one unit of work; labor unit: hours per unit; direct unit cost: cost per unit before markup; extension: quantity × unit price; loaded price: price including overhead and profit; build-up: components behind a price</p>\n<p><strong>Self-check:</strong> Build a unit price from labor, material, and equipment, then extend it. If you can do that without looking, you have this module. Review the worked assignment solutions, then redo one computation from this module without looking at the answer. Recall each key term and formula in your own words before taking the quiz.</p>"
};
