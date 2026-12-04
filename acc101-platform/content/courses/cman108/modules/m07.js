// cman108 - Module 7: Cost Indices & Historical Data
module.exports = {
  "number": 7,
  "slug": "cost-indices-and-historical-data",
  "title": "Cost Indices & Historical Data",
  "estTime": "3-4 hours",
  "objectives": [
    "Adjust historical cost with a cost index ratio.",
    "Explain what a cost index measures.",
    "Normalize historical job costs for comparison.",
    "Use historical unit prices with stated adjustments.",
    "Recognize limits of historical data."
  ],
  "sections": [
    {
      "heading": "Historical costs need time adjustment",
      "html": "<p>A building that cost $2,000,000 five years ago would cost more today because labor and material prices moved. Cost indices track that movement. Adjusting by the ratio of current index to historical index brings old cost to current dollars.</p>\n<p>Formula: adjusted cost = historical cost × (current index ÷ historical index). If the index rose from 200 to 240, the ratio is 1.20, and $2,000,000 becomes $2,400,000. The index must match the cost type and region.</p>"
    },
    {
      "heading": "What indices measure",
      "html": "<p>Construction cost indices combine labor, material, and equipment price movements for a defined basket of work. Different indices track different baskets: building cost, heavy construction, or specific trades. Choosing the wrong index misadjusts the estimate.</p>\n<p>Indices are averages. A specific material such as lumber can move far from the average. Estimators use trade-specific data where a single material dominates cost.</p>"
    },
    {
      "heading": "Normalizing past jobs",
      "html": "<p>Historical job costs become useful data after normalization: adjust for time with indices, for location with location factors, and for scope differences such as added systems. Normalized unit prices then support conceptual and detailed estimates.</p>\n<p>Normalization notes travel with the data: date, location, building type, quality, and exclusions. A unit price without its context invites misuse. Cost databases are only as good as their documentation.</p>"
    },
    {
      "heading": "Using history in detailed estimates",
      "html": "<p>Detailed estimates borrow labor units and unit prices from history, adjusted for current rates and conditions. A past labor unit of 0.10 hours per square foot may hold while the wage rate updates. Separating quantity-based data (hours) from price-based data (dollars) keeps history durable.</p>\n<p>Hours age slowly; dollars age quickly. Databases that store hours and quantities separately from prices remain useful across inflation cycles. That separation is a hallmark of professional cost data.</p>"
    },
    {
      "heading": "Limits of historical data",
      "html": "<p>History cannot price what it never built. New systems, codes, or methods lack historical rates and need crew analysis or vendor pricing. Outliers also distort averages: one troubled job should not set the rate for all future work.</p>\n<p>The estimator reviews historical data critically, removing abnormal jobs or noting their conditions. Data informs judgment; it does not replace it.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "cost index",
      "def": "a number tracking price movement for a basket of work"
    },
    {
      "term": "index ratio",
      "def": "current index divided by historical index"
    },
    {
      "term": "normalization",
      "def": "adjusting past costs for time, place, and scope"
    },
    {
      "term": "location factor",
      "def": "multiplier adjusting cost between regions"
    },
    {
      "term": "cost database",
      "def": "organized record of past costs and rates"
    },
    {
      "term": "outlier",
      "def": "an abnormal data point that distorts averages"
    },
    {
      "term": "current dollars",
      "def": "cost expressed at today’s price level"
    }
  ],
  "video": {
    "title": "ScopeTakeoff.com Startup Guide | Trade Estimating Software",
    "embedUrl": "https://www.youtube.com/embed/j6Csn5DpeZw",
    "note": "Watch for the core ideas of this module in plain language, then connect each example back to the terms and worked problems in the reading.",
    "more": [
      {
        "title": "3 Ways to Price a Contracting Job—and When to Use Each",
        "embedUrl": "https://www.youtube.com/embed/08VMC0J9Moo",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "Structural Steel Takeoff: From Drawings to a Defensible Material List",
        "embedUrl": "https://www.youtube.com/embed/Dv-RwOBNf-Y",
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
      "prompt": "<p><strong>Problem 1.</strong> Historical cost $1,000,000 at index 200; current index 250. Adjusted cost?</p>",
      "solution": "<p><strong>Answer:</strong> $1,000,000 × (250 ÷ 200) = $1,250,000.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Index ratio for current 180 over historical 150?</p>",
      "solution": "<p><strong>Answer:</strong> 180 ÷ 150 = 1.20.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Historical unit price $50 at index 160; current index 200. Adjusted unit price?</p>",
      "solution": "<p><strong>Answer:</strong> $50 × (200 ÷ 160) = $62.50.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Adjusted cost $600,000 with location factor 0.95. Located cost?</p>",
      "solution": "<p><strong>Answer:</strong> $600,000 × 0.95 = $570,000.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Past job: 500 labor hours for 5,000 sq ft. Labor unit?</p>",
      "solution": "<p><strong>Answer:</strong> 500 ÷ 5,000 = 0.10 hours per square foot.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Historical cost $800,000, index ratio 1.15, location factor 1.10. Adjusted and located cost?</p>",
      "solution": "<p><strong>Answer:</strong> $800,000 × 1.15 = $920,000; × 1.10 = $1,012,000.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Adjusted cost formula is:",
      "choices": [
        "Historical cost + index",
        "Historical cost ÷ index only",
        "Index × location only",
        "Historical cost × (current index ÷ historical index)"
      ],
      "answer": 3,
      "explanation": "Correct: (d). The index ratio moves cost to current dollars."
    },
    {
      "q": "Historical $500,000, indices 200 to 220. Adjusted?",
      "choices": [
        "$550,000",
        "$520,000",
        "$600,000",
        "$500,000"
      ],
      "answer": 0,
      "explanation": "Correct: (a). $500,000 × 1.10 = $550,000."
    },
    {
      "q": "Index ratio 240 ÷ 200 equals:",
      "choices": [
        "0.83",
        "1.20",
        "40",
        "1.02"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 240 ÷ 200 = 1.20."
    },
    {
      "q": "Normalization adjusts past costs for:",
      "choices": [
        "Crew names",
        "Weather only",
        "Time, location, and scope",
        "Bid deadlines"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Normalization makes unlike jobs comparable."
    },
    {
      "q": "Unit price $40 at index 100, current 125. Adjusted?",
      "choices": [
        "$45",
        "$32",
        "$65",
        "$50"
      ],
      "answer": 3,
      "explanation": "Correct: (d). $40 × 1.25 = $50."
    },
    {
      "q": "Labor hours data ages more slowly than dollar data because:",
      "choices": [
        "Hours reflect methods; dollars reflect prices",
        "Hours are secret",
        "Dollars never change",
        "Indices ignore labor"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Productivity changes slowly; prices move faster."
    },
    {
      "q": "An outlier in cost data should be:",
      "choices": [
        "Always averaged in",
        "Reviewed and noted or removed",
        "Hidden",
        "Doubled"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Abnormal jobs distort rates if used blindly."
    },
    {
      "q": "Location factor 1.20 on $100,000 gives:",
      "choices": [
        "$83,333",
        "$102,000",
        "$120,000",
        "$100,000"
      ],
      "answer": 2,
      "explanation": "Correct: (c). $100,000 × 1.20 = $120,000."
    }
  ],
  "studyGuide": "<h3>Cost Indices & Historical Data — Quick Reference</h3>\n<p><strong>Core ideas:</strong> cost index: tracks price movement; index ratio: current ÷ historical index; normalization: adjust for time, place, scope; location factor: regional cost multiplier; cost database: documented past costs; outlier: abnormal data point</p>\n<p><strong>Self-check:</strong> Adjust a historical cost by index ratio and location factor. If you can do that without looking, you have this module. Review the worked assignment solutions, then redo one computation from this module without looking at the answer. Recall each key term and formula in your own words before taking the quiz.</p>"
};
