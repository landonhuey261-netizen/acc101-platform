// cman107 - Module 4: Quantity Takeoff: Masonry, Metals & Wood
module.exports = {
  "number": 4,
  "slug": "quantity-takeoff-masonry-metals-and-wood",
  "title": "Quantity Takeoff: Masonry, Metals & Wood",
  "estTime": "3-4 hours",
  "objectives": [
    "Compute wall area and deduct openings.",
    "Estimate brick and block counts from wall area.",
    "Compute steel weight from length and weight per foot.",
    "Compute board feet for lumber.",
    "Count studs and framing members from spacing."
  ],
  "sections": [
    {
      "heading": "Wall area is the starting point",
      "html": "<p>Masonry takeoff begins with wall area: length times height, minus openings such as doors and windows. A wall 50 feet long and 10 feet high has 500 square feet gross. Two windows of 20 square feet each reduce the net area to 460 square feet. Net area drives unit counts and labor.</p>\n<p>Deducting openings matters because brick, block, mortar, and labor all follow net area. Small openings are sometimes ignored by convention, but the convention must be stated. When in doubt, deduct and note it so a checker can follow the math.</p>"
    },
    {
      "heading": "From area to brick and block counts",
      "html": "<p>Unit counts come from units per square foot. A standard concrete block with mortar joints covers about 0.89 square feet, so roughly 1.125 blocks are needed per square foot of wall. A 460-square-foot wall therefore needs about 518 blocks before waste. Brick counts work the same way with their own coverage rate.</p>\n<p>Waste and breakage allowances are added after the neat count, commonly 5 percent for block and more for brick cuts. Ordering to the neat count leaves the crew short at the last wall. Round up to full pallets or bundles as suppliers require.</p>"
    },
    {
      "heading": "Steel is priced by weight",
      "html": "<p>Structural steel takeoff lists each member by designation and length, then multiplies length by weight per foot. A W10x22 beam weighs 22 pounds per foot, so a 20-foot beam weighs 440 pounds. Summing all members gives total pounds, converted to tons by dividing by 2,000.</p>\n<p>Connections, plates, and bolts add weight that member lists miss. Estimators add a connection allowance percentage based on the framing type. The takeoff should show member weight and allowance separately so the fabricator quote can be compared line by line.</p>"
    },
    {
      "heading": "Lumber and board feet",
      "html": "<p>Lumber volume is measured in board feet: thickness in inches times width in inches times length in feet, divided by 12. A 2x6 board 10 feet long contains 2 × 6 × 10 ÷ 12 = 10 board feet. Board feet let the estimator price mixed sizes on one basis.</p>\n<p>Framing takeoff also counts pieces. Studs at 16 inches on center need one stud per 1.33 feet of wall, plus extras at corners and openings. Counting pieces and board feet together gives both the order list and the price basis.</p>"
    },
    {
      "heading": "Waste and cutting allowances",
      "html": "<p>Wood framing loses material to cuts, defects, and layout waste, so a waste factor is added to piece counts. Masonry loses units to breakage and cuts at openings. Steel loses little to waste but gains weight at connections. Each material has its own allowance logic.</p>\n<p>Allowances should match how the material is bought. Lumber is bought in standard lengths, so short offcuts may be unusable. Block arrives on pallets. Matching the allowance to purchasing units keeps the estimate realistic.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "net wall area",
      "def": "wall area after deducting openings"
    },
    {
      "term": "board foot",
      "def": "lumber volume unit: thickness × width × length in feet ÷ 12"
    },
    {
      "term": "on center",
      "def": "spacing measured from center to center of members"
    },
    {
      "term": "connection allowance",
      "def": "added steel weight for plates, angles, and bolts"
    },
    {
      "term": "ton",
      "def": "2,000 pounds"
    },
    {
      "term": "waste factor",
      "def": "percentage added for cuts, breakage, and defects"
    },
    {
      "term": "pallet",
      "def": "a bundled shipping unit for masonry units"
    }
  ],
  "video": {
    "title": "Structural Steel Takeoff: From Drawings to a Defensible Material List",
    "embedUrl": "https://www.youtube.com/embed/Dv-RwOBNf-Y",
    "note": "Watch for the core ideas of this module in plain language, then connect each example back to the terms and worked problems in the reading.",
    "more": [
      {
        "title": "Episode 55 | Quantities for Carbon: Areas, Volumes and Counts from IFC",
        "embedUrl": "https://www.youtube.com/embed/Otafjq42FQo",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "How to update your take-off when drawings are revised",
        "embedUrl": "https://www.youtube.com/embed/VfewiuQhOIw",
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
      "prompt": "<p><strong>Problem 1.</strong> A wall is 50 ft × 10 ft with two 20-square-foot windows. Find net area.</p>",
      "solution": "<p><strong>Answer:</strong> Gross = 500 sq ft. Net = 500 − 40 = 460 square feet.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> At 1.125 blocks per square foot, how many blocks for 460 square feet before waste?</p>",
      "solution": "<p><strong>Answer:</strong> 460 × 1.125 = 517.5, so 518 blocks.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Add 5% waste to 518 blocks and round up.</p>",
      "solution": "<p><strong>Answer:</strong> 518 × 1.05 = 543.9, so order 544 blocks.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A W10x22 beam is 20 ft long. Find its weight in pounds and tons.</p>",
      "solution": "<p><strong>Answer:</strong> 22 lb/ft × 20 ft = 440 lb. Tons = 440 ÷ 2,000 = 0.22 tons.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Compute board feet for a 2x6 that is 10 ft long.</p>",
      "solution": "<p><strong>Answer:</strong> 2 × 6 × 10 ÷ 12 = 10 board feet.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Studs at 16 inches on center along a 24-ft wall: how many spaces and studs minimum?</p>",
      "solution": "<p><strong>Answer:</strong> 24 ft ÷ 1.33 ft ≈ 18 spaces, so 19 studs including both ends, before corner extras.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Net wall area means:",
      "choices": [
        "Area after deducting openings",
        "Area including all openings",
        "Wall thickness times height",
        "Floor area only"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Openings do not receive masonry, so they are deducted from gross area."
    },
    {
      "q": "A wall 40 ft × 8 ft has one 24-square-foot door. Net area?",
      "choices": [
        "320 square feet",
        "296 square feet",
        "344 square feet",
        "280 square feet"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 320 − 24 = 296 square feet."
    },
    {
      "q": "A beam weighing 30 lb/ft and 15 ft long weighs:",
      "choices": [
        "45 pounds",
        "300 pounds",
        "450 pounds",
        "900 pounds"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 30 × 15 = 450 pounds."
    },
    {
      "q": "Board feet in a 2x4 that is 12 ft long?",
      "choices": [
        "6 board feet",
        "12 board feet",
        "24 board feet",
        "8 board feet"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 2 × 4 × 12 ÷ 12 = 8 board feet."
    },
    {
      "q": "4,000 pounds of steel equals:",
      "choices": [
        "2 tons",
        "4 tons",
        "0.5 tons",
        "20 tons"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 4,000 ÷ 2,000 = 2 tons."
    },
    {
      "q": "Why add a connection allowance to steel takeoff?",
      "choices": [
        "Steel shrinks when cut",
        "Plates and bolts add weight beyond members",
        "Drawings omit beams",
        "To round to tons"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Connections add real weight that member lengths alone do not capture."
    },
    {
      "q": "Blocks needed: 200 sq ft at 1.125 per sq ft, before waste.",
      "choices": [
        "200 blocks",
        "250 blocks",
        "225 blocks",
        "180 blocks"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 200 × 1.125 = 225 blocks."
    },
    {
      "q": "Studs spaced 16 inches on center are spaced how far apart in feet?",
      "choices": [
        "0.5 feet",
        "2 feet",
        "16 feet",
        "About 1.33 feet"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 16 inches ÷ 12 = 1.33 feet."
    }
  ],
  "studyGuide": "<h3>Quantity Takeoff: Masonry, Metals & Wood — Quick Reference</h3>\n<p><strong>Core ideas:</strong> net wall area: area minus openings; board foot: thickness × width × length ÷ 12; on center: center-to-center spacing; connection allowance: added weight for steel connections; ton: 2,000 pounds; waste factor: allowance for cuts and breakage</p>\n<p><strong>Self-check:</strong> Compute net wall area, block count, steel weight, and board feet. If you can do that without looking, you have this module. Review the worked assignment solutions, then redo one computation from this module without looking at the answer. Recall each key term and formula in your own words before taking the quiz.</p>"
};
