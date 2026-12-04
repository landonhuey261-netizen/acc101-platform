// cman107 - Module 5: Quantity Takeoff: Finishes & Specialties
module.exports = {
  "number": 5,
  "slug": "quantity-takeoff-finishes-and-specialties",
  "title": "Quantity Takeoff: Finishes & Specialties",
  "estTime": "3-4 hours",
  "objectives": [
    "Compute flooring and ceiling areas with waste.",
    "Estimate paint quantities from coverage rates.",
    "Count doors, hardware sets, and specialty items.",
    "Convert areas between square feet and square yards.",
    "Explain why finish takeoff needs room-by-room care."
  ],
  "sections": [
    {
      "heading": "Finishes are measured room by room",
      "html": "<p>Finish takeoff works room by room because each space has its own flooring, ceiling, wall finish, and trim. A room schedule from the drawings lists finishes per room, and the estimator measures each room against that schedule. Missing one room in a schedule is a classic finish takeoff error.</p>\n<p>Room-by-room measurement also exposes transitions: where carpet meets tile, thresholds and trim change. Those small items carry labor out of proportion to their material cost. Listing them per room keeps them visible.</p>"
    },
    {
      "heading": "Flooring areas and waste",
      "html": "<p>Flooring is measured in square feet, then converted to square yards for carpet by dividing by 9. A 12-by-15-foot room has 180 square feet, or 20 square yards. Pattern matching, seams, and cuts add waste, often 5 to 15 percent depending on layout.</p>\n<p>Hard flooring waste comes from cuts at walls and defects. The estimator notes whether waste covers cuts only or also pattern repeat. Ordering exactly net area almost never covers a real room.</p>"
    },
    {
      "heading": "Paint and coatings by coverage",
      "html": "<p>Paint quantity equals paintable area divided by coverage per gallon, times the number of coats. Walls of 800 square feet at 400 square feet per gallon need 2 gallons per coat, or 4 gallons for two coats. Ceilings and trim are computed separately because products differ.</p>\n<p>Surface condition changes coverage: rough block drinks more paint than smooth drywall. The estimator adjusts coverage for substrate and states the rate used. A checker can then test the assumption instead of guessing.</p>"
    },
    {
      "heading": "Doors, hardware, and specialties",
      "html": "<p>Doors are counted by type from the door schedule: size, material, rating, and hardware set. Each opening needs a leaf, frame, and hardware, and each is priced as a set or by component. Specialties such as toilet partitions, lockers, and signage are counted from plans and schedules the same way.</p>\n<p>Counts must reconcile with the plans. If the schedule lists 12 doors but the plan shows 13 openings, the estimator asks a question before bidding. Count mismatches found during takeoff are cheap; found during construction they are change orders.</p>"
    },
    {
      "heading": "Ceilings and wall finishes",
      "html": "<p>Acoustical ceilings are measured in square feet of ceiling area, with grid and tile priced together or separately. Wall finishes such as drywall are measured by wall area, often converted to sheets: a 4-by-8 sheet covers 32 square feet. Sheet counts include waste for cuts and damage.</p>\n<p>Finish quantities interact: ceiling height sets wall area, and wall area sets paint. Changing one dimension during an addendum ripples through several finish lines. The addendum log from Module 2 keeps those ripples tracked.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "room finish schedule",
      "def": "a list of finishes required in each room"
    },
    {
      "term": "coverage rate",
      "def": "area one gallon or unit covers, such as 400 square feet per gallon"
    },
    {
      "term": "square yard",
      "def": "9 square feet"
    },
    {
      "term": "hardware set",
      "def": "the hinges, lock, closer, and accessories for one door"
    },
    {
      "term": "specialties",
      "def": "items such as partitions, lockers, and signage"
    },
    {
      "term": "substrate",
      "def": "the surface receiving a finish"
    },
    {
      "term": "sheet count",
      "def": "number of panels needed, such as drywall sheets"
    }
  ],
  "video": {
    "title": "Episode 55 | Quantities for Carbon: Areas, Volumes and Counts from IFC",
    "embedUrl": "https://www.youtube.com/embed/Otafjq42FQo",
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
        "title": "Construction Project Management Fundamentals (Build Show Live 2025)",
        "embedUrl": "https://www.youtube.com/embed/zZxVBhwTKqM",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> A room is 12 ft × 15 ft. Find square feet and square yards of flooring.</p>",
      "solution": "<p><strong>Answer:</strong> 180 square feet. Square yards = 180 ÷ 9 = 20 square yards.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Add 10% waste to 20 square yards of carpet. How many square yards to order?</p>",
      "solution": "<p><strong>Answer:</strong> 20 × 1.10 = 22 square yards.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Walls total 1,200 sq ft. Paint covers 400 sq ft per gallon, two coats. Gallons needed?</p>",
      "solution": "<p><strong>Answer:</strong> Per coat: 1,200 ÷ 400 = 3 gallons. Two coats: 3 × 2 = 6 gallons.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Drywall area is 960 sq ft. Sheets cover 32 sq ft each. How many sheets before waste?</p>",
      "solution": "<p><strong>Answer:</strong> 960 ÷ 32 = 30 sheets.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> A door schedule lists 14 doors; the plan shows 15 openings. What should the estimator do and why?</p>",
      "solution": "<p><strong>Answer:</strong> Ask a written question before bidding, because the count mismatch changes material and labor cost.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Ceiling area is 2,700 sq ft at $3 per sq ft installed. Extension?</p>",
      "solution": "<p><strong>Answer:</strong> 2,700 × $3 = $8,100.</p>"
    }
  ],
  "quiz": [
    {
      "q": "How many square feet are in one square yard?",
      "choices": [
        "3",
        "9",
        "12",
        "27"
      ],
      "answer": 1,
      "explanation": "Correct: (b). One square yard is 3 ft × 3 ft = 9 square feet."
    },
    {
      "q": "A 9 ft × 12 ft room needs how many square yards of carpet before waste?",
      "choices": [
        "108 square yards",
        "21 square yards",
        "12 square yards",
        "9 square yards"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 108 sq ft ÷ 9 = 12 square yards."
    },
    {
      "q": "Paint: 800 sq ft, coverage 400 sq ft per gallon, one coat. Gallons?",
      "choices": [
        "4",
        "1",
        "8",
        "2"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 800 ÷ 400 = 2 gallons."
    },
    {
      "q": "A room finish schedule is used to:",
      "choices": [
        "List required finishes room by room",
        "Price steel connections",
        "Set crew wages",
        "Approve payments"
      ],
      "answer": 0,
      "explanation": "Correct: (a). The schedule ties each room to its floor, wall, and ceiling finishes."
    },
    {
      "q": "Drywall sheets needed for 640 sq ft at 32 sq ft per sheet?",
      "choices": [
        "16 sheets",
        "20 sheets",
        "32 sheets",
        "10 sheets"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 640 ÷ 32 = 20 sheets."
    },
    {
      "q": "Why is pattern-matching carpet waste higher than plain carpet waste?",
      "choices": [
        "Carpet is heavier",
        "Rooms get smaller",
        "Cuts must align the pattern, wasting more material",
        "Paint coverage drops"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Aligning patterns forces larger cuts and more offcuts."
    },
    {
      "q": "A hardware set includes:",
      "choices": [
        "All doors on a floor",
        "Only the door leaf",
        "The door frame only",
        "Hinges, lock, and accessories for one door"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Hardware is specified and priced per opening as a set."
    },
    {
      "q": "Two coats on 400 sq ft at 400 sq ft per gallon need:",
      "choices": [
        "2 gallons total",
        "1 gallon total",
        "4 gallons total",
        "8 gallons total"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 1 gallon per coat × 2 coats = 2 gallons."
    }
  ],
  "studyGuide": "<h3>Quantity Takeoff: Finishes & Specialties — Quick Reference</h3>\n<p><strong>Core ideas:</strong> coverage rate: area covered per gallon; square yard: 9 square feet; hardware set: hardware for one door opening; room finish schedule: finishes listed per room; substrate: surface receiving finish; sheet count: panels needed for an area</p>\n<p><strong>Self-check:</strong> Convert square feet to square yards and compute paint and sheet counts. If you can do that without looking, you have this module. Review the worked assignment solutions, then redo one computation from this module without looking at the answer. Recall each key term and formula in your own words before taking the quiz.</p>"
};
