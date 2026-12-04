// cman108 - Module 6: Conceptual Estimating Methods
module.exports = {
  "number": 6,
  "slug": "conceptual-estimating-methods",
  "title": "Conceptual Estimating Methods",
  "estTime": "3-4 hours",
  "objectives": [
    "Estimate cost from cost per square foot.",
    "Use parametric cost drivers correctly.",
    "Build an assembly estimate.",
    "State the accuracy limits of conceptual estimates.",
    "Adjust conceptual estimates for size and location factors."
  ],
  "sections": [
    {
      "heading": "Early estimates use early information",
      "html": "<p>Conceptual estimates are made when design is incomplete: a floor area, a building type, and a quality level may be all that exists. Methods match the information: cost per square foot, parametric drivers, and assembly pricing. Their purpose is budgeting and feasibility, not bidding.</p>\n<p>Accuracy is limited by design definition. A conceptual estimate should carry a range and stated assumptions. Presenting an early number as precise misleads owners and traps the design team.</p>"
    },
    {
      "heading": "Cost per square foot",
      "html": "<p>Cost per square foot multiplies building area by a historical unit cost for similar buildings. A 10,000-square-foot building at $250 per square foot estimates $2,500,000. The rate must match building type, quality, and date, adjusted by indices from Module 7.</p>\n<p>Area definition matters: gross area, rentable area, and footprint give different answers. The estimate states which area the rate uses. Comparing rates built on different area definitions is a classic conceptual error.</p>"
    },
    {
      "heading": "Parametric estimating",
      "html": "<p>Parametric methods tie cost to a measurable driver: cost per bed for a hospital, per seat for a theater, per parking space for a garage. A 200-space garage at $20,000 per space estimates $4,000,000. Drivers work when the driver truly drives cost.</p>\n<p>Multiple drivers can cross-check each other. Cost per square foot and cost per space should tell similar stories. When they diverge, the design or the data needs a closer look.</p>"
    },
    {
      "heading": "Assembly estimating",
      "html": "<p>Assembly estimates price building systems: foundation assembly, wall assembly, roof assembly, each per square foot of building or wall area. Assemblies add detail as design develops, bridging conceptual and detailed estimates. A wall assembly might combine framing, sheathing, insulation, and finish into one rate.</p>\n<p>Assemblies expose choices: two wall assemblies can be compared for cost and performance early. That comparison feeds value engineering in Module 8 while change is still cheap.</p>"
    },
    {
      "heading": "Ranges, factors, and honesty",
      "html": "<p>Conceptual estimates apply size, location, and time factors to historical rates, then present a range. A point estimate of $2,500,000 might be reported as $2,250,000 to $2,750,000. The range communicates uncertainty honestly.</p>\n<p>As design advances, the estimate is updated and the range narrows. Tracking estimate history shows whether cost growth comes from scope, market, or estimating error. That record protects everyone’s credibility.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "conceptual estimate",
      "def": "early cost prediction from limited design information"
    },
    {
      "term": "cost per square foot",
      "def": "total cost divided by building area"
    },
    {
      "term": "parametric driver",
      "def": "a measurable feature that drives cost, such as beds or spaces"
    },
    {
      "term": "assembly",
      "def": "a priced building system combining several components"
    },
    {
      "term": "gross area",
      "def": "total floor area measured to outside walls"
    },
    {
      "term": "estimate range",
      "def": "low-to-high band expressing uncertainty"
    },
    {
      "term": "feasibility",
      "def": "whether a project can be built within available funds"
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
      "prompt": "<p><strong>Problem 1.</strong> Building 8,000 sq ft at $300/sq ft. Conceptual estimate?</p>",
      "solution": "<p><strong>Answer:</strong> 8,000 × $300 = $2,400,000.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Garage 150 spaces at $18,000 per space. Estimate?</p>",
      "solution": "<p><strong>Answer:</strong> 150 × $18,000 = $2,700,000.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Estimate $2,400,000 with a ±10% range. Low and high?</p>",
      "solution": "<p><strong>Answer:</strong> Low $2,160,000; high $2,640,000.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Wall assembly $45/sq ft of wall, wall area 4,000 sq ft. Assembly cost?</p>",
      "solution": "<p><strong>Answer:</strong> 4,000 × $45 = $180,000.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Historical rate $200/sq ft, location factor 1.10. Adjusted rate?</p>",
      "solution": "<p><strong>Answer:</strong> $200 × 1.10 = $220 per square foot.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Building cost $3,000,000, area 12,000 sq ft. Cost per square foot?</p>",
      "solution": "<p><strong>Answer:</strong> $3,000,000 ÷ 12,000 = $250 per square foot.</p>"
    }
  ],
  "quiz": [
    {
      "q": "A conceptual estimate is mainly used for:",
      "choices": [
        "Final bidding",
        "Payroll",
        "Budgeting and feasibility",
        "Change pricing"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Early estimates test whether a project fits funds."
    },
    {
      "q": "10,000 sq ft at $200/sq ft estimates:",
      "choices": [
        "$200,000",
        "$20,000,000",
        "$2,200,000",
        "$2,000,000"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 10,000 × $200 = $2,000,000."
    },
    {
      "q": "Cost per hospital bed is an example of:",
      "choices": [
        "A parametric driver",
        "A labor unit",
        "An assembly",
        "Retainage"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Beds drive hospital cost parametrically."
    },
    {
      "q": "An assembly estimate prices:",
      "choices": [
        "Single nails",
        "Building systems combining components",
        "Crew wages only",
        "Owner financing"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Assemblies bundle system components into one rate."
    },
    {
      "q": "Estimate $1,000,000 ±10% gives a high end of:",
      "choices": [
        "$900,000",
        "$1,010,000",
        "$1,100,000",
        "$2,000,000"
      ],
      "answer": 2,
      "explanation": "Correct: (c). $1,000,000 × 1.10 = $1,100,000."
    },
    {
      "q": "Location factor 1.05 on a $400/sq ft rate gives:",
      "choices": [
        "$405/sq ft",
        "$380/sq ft",
        "$440/sq ft",
        "$420/sq ft"
      ],
      "answer": 3,
      "explanation": "Correct: (d). $400 × 1.05 = $420."
    },
    {
      "q": "Cost $1,800,000 for 9,000 sq ft is per square foot:",
      "choices": [
        "$200",
        "$180",
        "$220",
        "$2,000"
      ],
      "answer": 0,
      "explanation": "Correct: (a). $1,800,000 ÷ 9,000 = $200."
    },
    {
      "q": "Presenting a range with a conceptual estimate:",
      "choices": [
        "Guarantees the price",
        "Communicates uncertainty honestly",
        "Replaces design",
        "Sets the bid"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Ranges reflect limited early information."
    }
  ],
  "studyGuide": "<h3>Conceptual Estimating Methods — Quick Reference</h3>\n<p><strong>Core ideas:</strong> conceptual estimate: early estimate from limited design; cost per square foot: cost ÷ area; parametric driver: cost-driving measure; assembly: priced building system; estimate range: low-high uncertainty band; feasibility: buildable within funds</p>\n<p><strong>Self-check:</strong> Estimate by square foot, driver, and assembly, with a range. If you can do that without looking, you have this module. Review the worked assignment solutions, then redo one computation from this module without looking at the answer. Recall each key term and formula in your own words before taking the quiz.</p>"
};
