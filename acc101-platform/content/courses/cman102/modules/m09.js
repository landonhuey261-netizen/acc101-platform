// cman102 - Module 9: Quantity Takeoff from Plans
module.exports = {
  "number": 9,
  "slug": "quantity-takeoff-from-plans",
  "title": "Quantity Takeoff from Plans",
  "estTime": "3-4 hours",
  "objectives": [
    "Organize a takeoff by discipline, material, and drawing source.",
    "Measure walls, floors, ceilings, and openings from architectural plans.",
    "Take off concrete, reinforcement indicators, and steel weights from structural drawings.",
    "Deduct openings and apply waste and lap factors correctly.",
    "Cross-check quantities by ratios and second methods."
  ],
  "sections": [
    {
      "heading": "Setting up the takeoff",
      "html": "<p>Plan takeoff starts with organization: a checklist by trade or MasterFormat division, current drawings verified by index and revision, scale confirmed per sheet, and a consistent measurement order. Each quantity records its source — sheet, detail, or schedule — so reviewers audit numbers instead of trusting them. Color-marking measured items on prints prevents double-counting and omissions.</p>\n<p>Work in a fixed sequence: structure first, then enclosure, then interiors and systems, or whatever order the checklist dictates — but the same order every time. Random measuring misses items; systematic measuring finds them. The takeoff is a measurement system, not a scavenger hunt.</p>"
    },
    {
      "heading": "Architectural quantities",
      "html": "<p>Architectural takeoff measures wall lengths by type, floor areas by finish, ceiling areas, and counts of doors and windows from schedules reconciled with plans. Wall area equals length times height minus openings; net areas feed drywall, paint, and insulation quantities. Perimeter lengths feed baseboard and trim. Roof areas come from roof plans adjusted for slope where required.</p>\n<p>Openings discipline separates accurate takeoff from rough guessing. Deduct doors and windows from wall areas, add back headers and returns where materials wrap, and state deduction rules in the takeoff notes. Consistent rules let revisions update quantities predictably.</p>"
    },
    {
      "heading": "Structural quantities",
      "html": "<p>Structural takeoff computes concrete volumes from footing schedules, wall dimensions, and slab thicknesses; steel weights from designations and lengths; and masonry counts from wall areas and unit sizes. Reinforcement quantities derive from bar schedules and typical details at a manager's estimating level, with fabricator detailing confirming final weights.</p>\n<p>Each structural quantity ties to a schedule entry or detail. Footing F1 volume times its plan count gives total footing concrete. Beam weights sum designation times length. Traceability lets the team reprice instantly when a revision changes a schedule.</p>"
    },
    {
      "heading": "Waste, laps, and coverage",
      "html": "<p>Net quantities become order quantities through factors: waste for cuts and breakage, laps for membranes and reinforcement, coverage rates for paint and adhesives. Factors are stated per material in the takeoff, never buried. A reviewer should see net, factor, and order quantity as three auditable numbers.</p>\n<p>Factors vary by material and geometry. Small rooms waste more flooring than large rectangles; complex roofs waste more shingles than simple gables. Managers adjust factors from job feedback and record actual waste for the next estimate.</p>"
    },
    {
      "heading": "Cross-checks that catch errors",
      "html": "<p>Every major quantity gets a second-method check. Concrete per square foot of floor area, studs per linear foot of wall, doors per room count — ratios expose outliers instantly. Compare takeoff totals with schedule counts, prior similar projects, and budget expectations. Investigate any quantity that surprises before it prices.</p>\n<p>Revision control completes the system. When drawings revise, the takeoff updates only affected quantities, with old values struck and new sources cited. A takeoff that cannot show what changed cannot be trusted after the first revision.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "takeoff checklist",
      "def": "an ordered list ensuring every material and item is measured once"
    },
    {
      "term": "net area",
      "def": "gross area minus openings and deductions"
    },
    {
      "term": "lap",
      "def": "the overlap length where membranes, bars, or sheets join"
    },
    {
      "term": "ratio check",
      "def": "verifying a quantity against an expected proportion, such as concrete per square foot"
    },
    {
      "term": "source citation",
      "def": "the sheet, detail, or schedule recorded beside each measured quantity"
    },
    {
      "term": "color-marking",
      "def": "highlighting measured items on prints to prevent misses and double counts"
    },
    {
      "term": "order quantity",
      "def": "net quantity adjusted by waste, laps, coverage, and package rounding"
    }
  ],
  "video": {
    "title": "Structural Steel Takeoff: From Drawings to a Defensible Material List",
    "embedUrl": "https://www.youtube.com/embed/Dv-RwOBNf-Y",
    "note": "Watch source-tied quantities build a material list that survives revision comparison.",
    "more": [
      {
        "title": "How to update your take-off when drawings are revised | QSKing 2D Tutorial 4",
        "embedUrl": "https://www.youtube.com/embed/VfewiuQhOIw",
        "note": "Notice re-measuring only what changed after a revision, with scale recalibrated."
      },
      {
        "title": "How to Estimate Residential Renovation Works (Step-by-Step BOQ Masterclass)",
        "embedUrl": "https://www.youtube.com/embed/otIn2GFy1Z0",
        "note": "Follow measured quantities into priced bill items."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Wall length 36 ft, height 10 ft, openings total 42 sq ft. Compute net wall area, then drywall sheets at 32 sq ft per sheet with 10% waste (round up).</p>",
      "solution": "<p><strong>Step 1:</strong> Gross = 360; net = 360 − 42 = <strong>318 sq ft</strong>. <strong>Step 2:</strong> With waste: 318 × 1.10 = 349.8; sheets = 349.8 ÷ 32 ≈ 10.9 → <strong>11 sheets</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Footing schedule: F1 5×5×1 ft (6 count), F2 4×4×1 ft (4 count). Compute total concrete in cubic yards.</p>",
      "solution": "<p><strong>Step 1:</strong> F1 each 25 cu ft × 6 = 150; F2 each 16 × 4 = 64. Total = 214 cu ft. <strong>Step 2:</strong> Yards = 214 ÷ 27 ≈ <strong>7.93 CY</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Beams: W12x26 at 18 ft (4 count) and W18x35 at 24 ft (2 count). Compute total steel weight.</p>",
      "solution": "<p><strong>Step 1:</strong> W12x26: 26 × 18 × 4 = 1,872 lb. W18x35: 35 × 24 × 2 = 1,680 lb. <strong>Step 2:</strong> Total = <strong>3,552 lb</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Floor area 2,000 sq ft uses 74 CY of slab concrete. Compute CY per 100 sq ft as a ratio check.</p>",
      "solution": "<p><strong>Answer:</strong> 74 ÷ 20 = <strong>3.7 CY per 100 sq ft</strong>. Compare with expected thickness ratios; outliers trigger re-measurement.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Membrane runs 60 ft with 6-in. laps at 5 joints. Compute added lap length and total material length.</p>",
      "solution": "<p><strong>Step 1:</strong> Laps add 5 × 0.5 ft = <strong>2.5 ft</strong>. <strong>Step 2:</strong> Total = 60 + 2.5 = <strong>62.5 ft</strong> before end waste.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Paint area net 1,400 sq ft, coverage 350 sq ft/gal, two coats. Compute gallons.</p>",
      "solution": "<p><strong>Answer:</strong> Per coat 1,400 ÷ 350 = 4 gal; two coats = <strong>8 gallons</strong>.</p>"
    }
  ],
  "quiz": [
    {
      "q": "In plan takeoff, every quantity should record:",
      "choices": [
        "The estimator's mood",
        "Its drawing source for audit",
        "Only the total",
        "The bid date"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Source citations let reviewers verify and revisions update quantities."
    },
    {
      "q": "Wall 40×9 ft with 30 sq ft openings: net area is:",
      "choices": [
        "360 sq ft",
        "390 sq ft",
        "330 sq ft",
        "300 sq ft"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 360 − 30 = 330 sq ft net."
    },
    {
      "q": "Footings: 4 count at 2 CY each total:",
      "choices": [
        "2 CY",
        "4 CY",
        "16 CY",
        "8 CY"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Schedule volume times plan count gives the total."
    },
    {
      "q": "W10x22 beam, 15 ft long, weighs:",
      "choices": [
        "330 lb",
        "150 lb",
        "220 lb",
        "22 lb"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 22 lb/ft × 15 ft = 330 lb."
    },
    {
      "q": "Net 500 sq ft with 8% waste orders:",
      "choices": [
        "508 sq ft",
        "540 sq ft",
        "500 sq ft",
        "580 sq ft"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 500 × 1.08 = 540 sq ft."
    },
    {
      "q": "Laps: 4 joints at 0.5 ft add:",
      "choices": [
        "0.5 ft",
        "4 ft",
        "2 ft",
        "8 ft"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 4 × 0.5 = 2 ft of lap material."
    },
    {
      "q": "Concrete ratio check: 50 CY over 1,000 sq ft equals per 100 sq ft:",
      "choices": [
        "50 CY",
        "0.5 CY",
        "10 CY",
        "5 CY"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 50 ÷ 10 = 5 CY per 100 sq ft."
    },
    {
      "q": "Color-marking measured items prevents:",
      "choices": [
        "Misses and double-counting",
        "Revisions",
        "Inspections",
        "Waste"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Marked prints show at a glance what has been measured."
    }
  ],
  "studyGuide": "<h3>Quantity Takeoff from Plans — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Checklist order, verified scale, source-cited quantities. Net areas deduct openings; order quantities add stated waste, laps, and coverage. Check by ratios and update only changed quantities at revision.</p>\n<p><strong>Self-check:</strong> Compute net wall area with waste and a footing-schedule total. If both are right, you have this module.</p>\n<p><strong>Key-term check:</strong> Define each term without looking — takeoff checklist, net area, lap, ratio check, source citation, color-marking, order quantity — then connect one term to an assignment problem and explain the connection aloud in plain language. Redo one computation from the assignment from memory and verify each step before moving on.</p>"
};
