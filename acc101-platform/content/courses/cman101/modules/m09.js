// cman101 - Module 9: Quantity Takeoff & Material Ordering Basics
module.exports = {
  "number": 9,
  "slug": "quantity-takeoff-and-material-ordering-basics",
  "title": "Quantity Takeoff & Material Ordering Basics",
  "estTime": "3-4 hours",
  "objectives": [
    "Define quantity takeoff and explain how it differs from estimating and bidding.",
    "Measure lengths, areas, volumes, and counts from simple dimensions.",
    "Apply waste, lap, and coverage factors to order quantities.",
    "Convert between units: square feet to squares, cubic feet to cubic yards, and inches to feet.",
    "Explain how takeoff errors become cost and schedule errors."
  ],
  "sections": [
    {
      "heading": "Takeoff, estimate, bid: three different steps",
      "html": "<p>A quantity takeoff measures how much work and material a project requires: linear feet of wall, square feet of roofing, cubic yards of concrete, counts of doors and fixtures. An estimate attaches prices — material, labor, equipment, overhead — to those quantities. A bid is the price offered to the owner. Confusing the steps causes trouble: a correct takeoff can still lose money if priced wrong, and a careful price cannot save a takeoff that missed a floor.</p>\n<p>Takeoff discipline is systematic. Work from a checklist organized by material or trade, measure each item once in a logical order, record the drawing source for every number, and check totals by a second method. The goal is a quantity another person can audit: every number traceable to a dimension, a count, or a stated assumption.</p>"
    },
    {
      "heading": "The four measurements",
      "html": "<p>Almost every takeoff reduces to four measurements. Length (linear feet) covers pipe, conduit, trim, and footing runs. Area (square feet) covers flooring, roofing, drywall, and paint. Volume (cubic yards) covers concrete and earthwork. Count (each) covers doors, windows, fixtures, and devices. Choosing the right measurement matches how the material is bought and installed.</p>\n<p>Geometry does the work. Rectangle area is length times width; wall area is length times height minus openings; volume is area times thickness. Composite shapes split into rectangles and triangles. Managers keep units attached to every number — feet, inches, square feet — because unit slips are the most common takeoff error beginners make.</p>"
    },
    {
      "heading": "From measured quantity to order quantity",
      "html": "<p>Measured quantity is the net amount in the finished building. Order quantity adds what construction consumes: cutting waste, laps, overlaps, breakage, and package rounding. Roofing adds laps and starter courses; flooring adds cut waste at edges; paint divides area by coverage per gallon. Each material has a factor, and the takeoff states it explicitly instead of hiding it in a rounded guess.</p>\n<p>Package sizes finish the conversion. Concrete orders round up to deliverable increments; lumber orders round to available lengths; tile orders round to full boxes plus spares for future repairs. Ordering exact net quantities guarantees shortages, emergency deliveries, and idle crews — the most expensive way to buy material.</p>"
    },
    {
      "heading": "Units and conversions",
      "html": "<p>Construction mixes units relentlessly: inches and feet on drawings, square feet and squares (100 square feet) in roofing, cubic feet and cubic yards in concrete, board feet in lumber. Conversions must be deliberate. Inches become feet by dividing by 12. Cubic feet become cubic yards by dividing by 27. Square feet become roofing squares by dividing by 100.</p>\n<p>A reliable habit is writing the conversion beside the number: 120 cubic feet ÷ 27 = 4.44 cubic yards. Reviewers can then catch a wrong divisor instantly. Software performs conversions automatically, but managers who understand them catch software input errors — a thickness entered in inches where feet were expected — before orders are placed.</p>"
    },
    {
      "heading": "How takeoff errors hurt",
      "html": "<p>Takeoff errors become money errors twice. Undercounting material stops work while replacements ship at rush prices. Overcounting ties up cash, crowds storage, and leaves paid-for surplus. Errors also corrupt schedules: labor planned from wrong quantities misstates crew needs and durations. On bid day, a missed scope item converts directly into a loss the contractor must absorb.</p>\n<p>Defenses are procedural. Use checklists so nothing is skipped. Measure in consistent order and mark drawings as items are taken off. Cross-check big quantities by ratio — concrete per square foot, studs per wall length — and investigate outliers. Keep assumptions written beside numbers so revisions update quantities instead of orphaning them.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "quantity takeoff",
      "def": "measuring lengths, areas, volumes, and counts of work and material from the documents"
    },
    {
      "term": "estimate",
      "def": "pricing the takeoff quantities with material, labor, equipment, and overhead costs"
    },
    {
      "term": "net quantity",
      "def": "the exact amount of material in the finished work before waste and rounding"
    },
    {
      "term": "coverage",
      "def": "the area one unit of material covers, such as square feet per gallon of paint"
    },
    {
      "term": "square (roofing)",
      "def": "100 square feet of roof area"
    },
    {
      "term": "waste factor",
      "def": "the percent added to net quantity for cuts, laps, breakage, and spillage"
    },
    {
      "term": "bid",
      "def": "the price offered to the owner for the defined scope of work"
    }
  ],
  "video": {
    "title": "Structural Steel Takeoff: From Drawings to a Defensible Material List",
    "embedUrl": "https://www.youtube.com/embed/Dv-RwOBNf-Y",
    "note": "Watch how each quantity is tied to a drawing source — the audit trail this module requires for every number.",
    "more": [
      {
        "title": "How to update your take-off when drawings are revised | QSKing 2D Tutorial 4",
        "embedUrl": "https://www.youtube.com/embed/VfewiuQhOIw",
        "note": "Notice the scale-calibration check before measuring; wrong scale means wrong quantities."
      },
      {
        "title": "How to Estimate Residential Renovation Works (Step-by-Step BOQ Masterclass)",
        "embedUrl": "https://www.youtube.com/embed/otIn2GFy1Z0",
        "note": "Follow the step from measured quantities to priced bill items."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> A wall is 24 ft long and 9 ft high, with one door opening 3 ft by 7 ft. Compute net wall area for drywall, then add 10% waste.</p>",
      "solution": "<p><strong>Step 1:</strong> Gross area = 24 × 9 = 216 sq ft. Door = 3 × 7 = 21 sq ft. Net = 216 − 21 = <strong>195 sq ft</strong>. <strong>Step 2:</strong> With waste: 195 × 1.10 = <strong>214.5 sq ft</strong> to order before sheet rounding.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> A roof measures 1,850 square feet. Convert to roofing squares, then add 12% for laps and waste.</p>",
      "solution": "<p><strong>Step 1:</strong> Squares = 1,850 ÷ 100 = <strong>18.5 squares</strong>. <strong>Step 2:</strong> With 12%: 18.5 × 1.12 = <strong>20.72 squares</strong>, ordered as 21 squares after rounding up.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Paint covers 350 sq ft per gallon. A room needs 1,050 sq ft of paint for one coat. How many gallons for two coats?</p>",
      "solution": "<p><strong>Step 1:</strong> Per coat = 1,050 ÷ 350 = 3 gallons. <strong>Step 2:</strong> Two coats = 3 × 2 = <strong>6 gallons</strong>. Coverage conversions divide area by coverage rate, then multiply by coats.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Studs are spaced 16 inches on center along a 32-ft wall. Compute the number of spaces and the stud count including both end studs (ignore openings).</p>",
      "solution": "<p><strong>Step 1:</strong> Wall length in inches = 32 × 12 = 384 in. Spaces = 384 ÷ 16 = <strong>24 spaces</strong>. <strong>Step 2:</strong> Studs = spaces + 1 = <strong>25 studs</strong> including both ends.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Flooring is sold in boxes covering 20 sq ft each. Net floor area is 430 sq ft with 8% waste. How many boxes must be ordered?</p>",
      "solution": "<p><strong>Step 1:</strong> Order area = 430 × 1.08 = 464.4 sq ft. <strong>Step 2:</strong> Boxes = 464.4 ÷ 20 = 23.22, round up to <strong>24 boxes</strong>. Partial boxes cannot be ordered, so always round up.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Explain the difference between takeoff, estimate, and bid using a concrete slab as the example.</p>",
      "solution": "<p><strong>Answer:</strong> Takeoff: the slab needs 37 CY of concrete plus reinforcement and formwork quantities. Estimate: those quantities priced with material, labor, equipment, and overhead. Bid: the total price offered to the owner for the defined scope. Each step builds on the previous one.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does a quantity takeoff produce?",
      "choices": [
        "Measured lengths, areas, volumes, and counts",
        "The final bid price",
        "A building permit",
        "A construction schedule"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Takeoff measures how much; estimating prices it; the bid offers the price."
    },
    {
      "q": "A wall 20 ft by 8 ft has a 3 ft by 7 ft door. Net area is:",
      "choices": [
        "160 sq ft",
        "139 sq ft",
        "181 sq ft",
        "121 sq ft"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Gross 160 sq ft minus door 21 sq ft equals 139 sq ft net."
    },
    {
      "q": "2,400 square feet of roof equals how many roofing squares?",
      "choices": [
        "240 squares",
        "2.4 squares",
        "24 squares",
        "120 squares"
      ],
      "answer": 2,
      "explanation": "Correct: (c). One square is 100 sq ft, so 2,400 ÷ 100 = 24 squares."
    },
    {
      "q": "Net material is 200 units with a 5% waste factor. Order quantity before package rounding is:",
      "choices": [
        "205 units",
        "195 units",
        "250 units",
        "210 units"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 200 × 1.05 = 210 units."
    },
    {
      "q": "Paint covers 400 sq ft per gallon. One coat on 1,200 sq ft needs:",
      "choices": [
        "3 gallons",
        "2 gallons",
        "4 gallons",
        "6 gallons"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 1,200 ÷ 400 = 3 gallons for one coat."
    },
    {
      "q": "Studs at 16 in. on center along a 16-ft wall: spaces and studs (with ends) are:",
      "choices": [
        "16 spaces, 17 studs",
        "12 spaces, 13 studs",
        "12 spaces, 12 studs",
        "8 spaces, 9 studs"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 16 ft = 192 in.; 192 ÷ 16 = 12 spaces; studs = 12 + 1 = 13."
    },
    {
      "q": "Boxes cover 25 sq ft each; order area is 510 sq ft. Boxes needed:",
      "choices": [
        "20 boxes",
        "25 boxes",
        "21 boxes",
        "20.4 boxes"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 510 ÷ 25 = 20.4, which rounds up to 21 whole boxes."
    },
    {
      "q": "Why record the drawing source beside each takeoff number?",
      "choices": [
        "To make the spreadsheet longer",
        "To avoid measuring",
        "To replace the estimate",
        "So quantities can be audited and updated when drawings revise"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Traceable quantities let reviewers verify numbers and let revisions update only what changed."
    }
  ],
  "studyGuide": "<h3>Quantity Takeoff & Material Ordering Basics — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Takeoff measures; estimate prices; bid offers. Four measurements: length, area, volume, count. Order quantity = net × (1 + waste), then round up to packages. Conversions: inches÷12, cubic feet÷27, square feet÷100 for roofing squares. Record the source of every number.</p>\n<p><strong>Self-check:</strong> Compute net wall area with an opening, convert roof area to squares, and round a box order. If all three are right, you have this module.</p>\n<p><strong>Key-term check:</strong> Define each term without looking — quantity takeoff, estimate, net quantity, coverage, square (roofing), waste factor, bid — then connect one term to an assignment problem and explain the connection aloud in plain language. Redo one computation from the assignment from memory and verify each step before moving on.</p>"
};
