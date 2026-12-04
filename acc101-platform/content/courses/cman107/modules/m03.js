// cman107 - Module 3: Quantity Takeoff: Earthwork & Concrete
module.exports = {
  "number": 3,
  "slug": "quantity-takeoff-earthwork-and-concrete",
  "title": "Quantity Takeoff: Earthwork & Concrete",
  "estTime": "3-4 hours",
  "objectives": [
    "Convert cubic feet to cubic yards correctly.",
    "Compute excavation and backfill volumes.",
    "Compute slab, footing, and wall concrete volumes.",
    "Apply waste and overbreak allowances sensibly.",
    "Check a takeoff with a second method."
  ],
  "sections": [
    {
      "heading": "Units make or break earthwork math",
      "html": "<p>Earthwork and concrete are usually measured in cubic yards, while drawings dimension lengths in feet and inches. The bridge between them is simple: one cubic yard equals 27 cubic feet. Every volume computed in cubic feet must be divided by 27 before it is priced per cubic yard.</p>\n<p>Unit discipline prevents the classic tenfold error. A slab 20 feet by 30 feet by 0.5 feet thick holds 300 cubic feet. Dividing by 27 gives about 11.1 cubic yards. Pricing 300 as cubic yards would overstate concrete cost by roughly twenty-seven times.</p>"
    },
    {
      "heading": "Excavation volume step by step",
      "html": "<p>Excavation volume is length times width times depth for a rectangular dig. A trench 100 feet long, 3 feet wide, and 4 feet deep contains 1,200 cubic feet, or about 44.4 cubic yards. Sloped sides and working space increase the real dig beyond the neat rectangle, so the estimator states the assumption.</p>\n<p>Soil also changes volume when dug: loose soil bulks larger than bank soil in the ground. Hauling is priced on loose volume while excavation is often measured in bank volume. Naming which volume is used keeps truck counts and disposal prices honest.</p>"
    },
    {
      "heading": "Concrete slabs, footings, and walls",
      "html": "<p>Slab volume is area times thickness, footing volume is length times width times depth, and wall volume is length times height times thickness. A footing 60 feet long, 2 feet wide, and 1 foot deep holds 120 cubic feet, or about 4.4 cubic yards. Consistent formulas make checking fast.</p>\n<p>Openings and embeds are usually ignored in small concrete takeoffs unless they are large, because concrete fills around them. Large blockouts, however, should be deducted. The rule is materiality: deduct what changes the order quantity.</p>"
    },
    {
      "heading": "Waste, overbreak, and ordering",
      "html": "<p>Concrete is ordered in whole or half cubic yards, and some is always lost to spillage, pump priming, and uneven subgrade. Estimators add a waste allowance, often 5 to 10 percent, then round up to the order increment. Ordering exactly the neat volume almost guarantees a short load.</p>\n<p>Earthwork has a similar idea called overbreak: the dig ends up slightly larger than drawn. A modest allowance protects the budget. Allowances should be visible lines in the takeoff, not hidden inside a rounded quantity nobody can audit.</p>"
    },
    {
      "heading": "Checking the takeoff",
      "html": "<p>A second-method check catches most takeoff errors. Compute slab concrete by area times thickness, then sanity-check with cubic yards per 100 square feet: a 6-inch slab needs about 1.85 cubic yards per 100 square feet. If the two answers disagree, one of them is wrong.</p>\n<p>Checks also include comparing related quantities. Formwork area should roughly match the concrete it shapes, and rebar weight should be plausible per cubic yard. When related numbers tell the same story, the takeoff is probably right.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "cubic yard",
      "def": "a volume unit equal to 27 cubic feet"
    },
    {
      "term": "bank volume",
      "def": "soil volume measured in its undisturbed state"
    },
    {
      "term": "loose volume",
      "def": "soil volume after digging, larger due to bulking"
    },
    {
      "term": "waste allowance",
      "def": "extra quantity added for loss, spillage, or overbreak"
    },
    {
      "term": "formwork",
      "def": "temporary molds that shape wet concrete"
    },
    {
      "term": "subgrade",
      "def": "the prepared soil surface under a slab or footing"
    },
    {
      "term": "extension",
      "def": "quantity multiplied by unit price"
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
        "title": "ScopeTakeoff.com Startup Guide | Trade Estimating Software",
        "embedUrl": "https://www.youtube.com/embed/j6Csn5DpeZw",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "How to update your take-off when drawings are revised",
        "embedUrl": "https://www.youtube.com/embed/VfewiuQhOIw",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> A slab is 20 ft × 30 ft × 0.5 ft thick. Compute cubic feet and cubic yards.</p>",
      "solution": "<p><strong>Answer:</strong> Volume = 20 × 30 × 0.5 = 300 cubic feet. Cubic yards = 300 ÷ 27 ≈ 11.1 cubic yards.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> A trench is 100 ft long, 3 ft wide, 4 ft deep. How many cubic yards of excavation?</p>",
      "solution": "<p><strong>Answer:</strong> 100 × 3 × 4 = 1,200 cubic feet. 1,200 ÷ 27 ≈ 44.4 cubic yards.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A footing needs 4.4 cubic yards neat. Add 10% waste and round up to the nearest half yard for ordering.</p>",
      "solution": "<p><strong>Answer:</strong> 4.4 × 1.10 = 4.84 cubic yards, so order 5.0 cubic yards.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Concrete costs $150 per cubic yard. Price 11.1 cubic yards.</p>",
      "solution": "<p><strong>Answer:</strong> 11.1 × $150 = $1,665.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> A wall is 40 ft long, 8 ft high, 0.5 ft thick. Find cubic yards.</p>",
      "solution": "<p><strong>Answer:</strong> 40 × 8 × 0.5 = 160 cubic feet. 160 ÷ 27 ≈ 5.9 cubic yards.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Excavation is 270 cubic feet. Convert to cubic yards and price at $20 per cubic yard.</p>",
      "solution": "<p><strong>Answer:</strong> 270 ÷ 27 = 10 cubic yards. 10 × $20 = $200.</p>"
    }
  ],
  "quiz": [
    {
      "q": "One cubic yard equals how many cubic feet?",
      "choices": [
        "9",
        "12",
        "36",
        "27"
      ],
      "answer": 3,
      "explanation": "Correct: (d). A cubic yard is 3 ft × 3 ft × 3 ft = 27 cubic feet."
    },
    {
      "q": "A slab 10 ft × 10 ft × 1 ft thick holds how many cubic yards?",
      "choices": [
        "About 3.7",
        "10",
        "27",
        "100"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 100 cubic feet ÷ 27 ≈ 3.7 cubic yards."
    },
    {
      "q": "Soil that has been dug and bulks larger is measured as:",
      "choices": [
        "Bank volume",
        "Loose volume",
        "Compacted volume only",
        "Net volume"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Digging loosens soil, so hauled volume exceeds bank volume."
    },
    {
      "q": "Neat concrete is 20 cubic yards. With 5% waste, the order quantity before rounding is:",
      "choices": [
        "20.5 cubic yards",
        "25 cubic yards",
        "21 cubic yards",
        "19 cubic yards"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 20 × 1.05 = 21 cubic yards."
    },
    {
      "q": "A footing 30 ft × 2 ft × 1 ft contains how many cubic feet?",
      "choices": [
        "30",
        "90",
        "120",
        "60"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 30 × 2 × 1 = 60 cubic feet."
    },
    {
      "q": "Why add a waste allowance to concrete?",
      "choices": [
        "Spillage and uneven subgrade use extra material",
        "To increase profit secretly",
        "Because drawings are always wrong",
        "To avoid measuring"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Real placement loses some concrete, so the allowance prevents short loads."
    },
    {
      "q": "Excavation of 540 cubic feet equals:",
      "choices": [
        "54 cubic yards",
        "20 cubic yards",
        "2 cubic yards",
        "540 cubic yards"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 540 ÷ 27 = 20 cubic yards."
    },
    {
      "q": "A second-method check on a slab takeoff mainly helps to:",
      "choices": [
        "Replace the drawings",
        "Set the bid price",
        "Catch arithmetic or unit errors",
        "Choose the crew"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Computing the same quantity two ways exposes mistakes before pricing."
    }
  ],
  "studyGuide": "<h3>Quantity Takeoff: Earthwork & Concrete — Quick Reference</h3>\n<p><strong>Core ideas:</strong> cubic yard: 27 cubic feet; bank volume: undisturbed soil volume; loose volume: dug soil volume after bulking; waste allowance: extra for loss and overbreak; formwork: molds shaping wet concrete; subgrade: prepared soil under concrete</p>\n<p><strong>Self-check:</strong> Convert cubic feet to cubic yards and compute a slab, footing, and trench volume. If you can do that without looking, you have this module. Review the worked assignment solutions, then redo one computation from this module without looking at the answer. Recall each key term and formula in your own words before taking the quiz.</p>"
};
