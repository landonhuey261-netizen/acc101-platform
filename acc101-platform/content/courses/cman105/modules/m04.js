// cman105 - Module 4: Traversing & Control Points
module.exports = {
  "number": 4,
  "slug": "traversing-and-control-points",
  "title": "Traversing & Control Points",
  "estTime": "3-4 hours",
  "objectives": [
    "Explain what a traverse is and why it closes.",
    "Compute latitudes and departures for a simple traverse leg.",
    "Describe angular and linear closure checks.",
    "Explain how control networks support layout.",
    "Describe protecting and re-establishing control points."
  ],
  "sections": [
    {
      "heading": "What a traverse is",
      "html": "<p>A traverse is a connected series of measured lines between points. Surveyors measure angles and distances along the series to compute coordinates for each point. Traverses establish control around a site so layout can start from nearby, trusted points.</p>\n<p>Closed traverses return to their starting point or end on known control, which exposes errors. Open traverses have no such check and are avoided for control work. Managers ask whether site control is closed and adjusted before layout relies on it.</p>"
    },
    {
      "heading": "Latitudes and departures",
      "html": "<p>Each traverse leg has a north-south component called latitude and an east-west component called departure. Latitude = distance × cos(azimuth); departure = distance × sin(azimuth). Adding latitudes and departures to starting coordinates gives the next point's coordinates.</p>\n<p>For a closed traverse, latitudes should sum to zero and departures should sum to zero. Nonzero sums reveal misclosure. This arithmetic is the engine under coordinate layout, and managers who can follow it can audit a coordinate list instead of trusting it blindly.</p>"
    },
    {
      "heading": "Closure: angles and distances",
      "html": "<p>Angular closure compares measured interior angles with the geometric sum for the figure. Linear closure compares computed end coordinates with known coordinates. Precision is often expressed as a ratio, such as 1:10,000, meaning one unit of error per 10,000 units measured.</p>\n<p>Closure standards depend on the work: boundary and control work demand tighter ratios than rough grading layout. Managers confirm the required standard in the specifications and review the closure report. Adjusted coordinates — with misclosure distributed by accepted methods — become the official control.</p>"
    },
    {
      "heading": "Control networks on a site",
      "html": "<p>Site control usually combines primary points tied to project datums with secondary points near the work. Points are set where they will survive construction: outside excavation limits, protected from equipment, and visible for instrument setups. Coordinates and elevations are published in a control list the whole team uses.</p>\n<p>One control list prevents competing versions of truth. When a point is disturbed, it is re-established from remaining control and the list is updated. Managers treat control like utilities: locate before digging, protect during work, and never move a point to make layout easier.</p>"
    },
    {
      "heading": "From control to layout",
      "html": "<p>Layout instruments set up on control points and backsight other control to orient. Staked points are then checked from a second setup or against independent measurements. This redundancy is what separates layout from guessing with expensive equipment.</p>\n<p>Managers schedule control verification at mobilization and after major earthwork phases. Points near haul roads and stockpiles die young; planned protection and periodic checks keep the network alive for the whole project.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "traverse",
      "def": "a connected series of measured lines between points"
    },
    {
      "term": "latitude",
      "def": "the north-south component of a traverse leg"
    },
    {
      "term": "departure",
      "def": "the east-west component of a traverse leg"
    },
    {
      "term": "closure",
      "def": "agreement of computed results with known starting values"
    },
    {
      "term": "control network",
      "def": "a set of coordinated reference points supporting layout"
    },
    {
      "term": "adjusted coordinates",
      "def": "coordinates after misclosure is distributed by accepted methods"
    }
  ],
  "video": {
    "title": "How does land surveying work?",
    "embedUrl": "https://www.youtube.com/embed/SPCewaAfqPA",
    "note": "Watch control being established before layout, then trace how coordinates move from point to point.",
    "more": [
      {
        "title": "How to Read a Site Plan",
        "embedUrl": "https://www.youtube.com/embed/zzJJCKZHf3I",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "How to Build a Pole Barn Shop — Building Layout with Batter Boards and String",
        "embedUrl": "https://www.youtube.com/embed/sXNf8dbR8R8",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> A leg runs 100 ft at azimuth 90°. Compute latitude and departure.</p>",
      "solution": "<p><strong>Answer:</strong> Latitude = 100 × cos 90° = <strong>0 ft</strong>. Departure = 100 × sin 90° = <strong>100 ft</strong> (due east).</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> A leg runs 50 ft at azimuth 0°. Compute latitude and departure.</p>",
      "solution": "<p><strong>Answer:</strong> Latitude = 50 × cos 0° = <strong>50 ft</strong>. Departure = 50 × sin 0° = <strong>0 ft</strong> (due north).</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Starting at N 1000, E 1000, apply latitude −30 and departure +40. Give new coordinates.</p>",
      "solution": "<p><strong>Answer:</strong> N = 1000 − 30 = <strong>970</strong>. E = 1000 + 40 = <strong>1040</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A closed traverse miscloses by 0.20 ft over a total length of 2,000 ft. Express precision as a ratio.</p>",
      "solution": "<p><strong>Answer:</strong> 2,000 ÷ 0.20 = 10,000, so precision is <strong>1:10,000</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> A leg runs 100 ft at azimuth 180°. Compute latitude and departure.</p>",
      "solution": "<p><strong>Answer:</strong> Latitude = 100 × cos 180° = <strong>−100 ft</strong>. Departure = 100 × sin 180° = <strong>0 ft</strong> (due south).</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Explain in three sentences why open traverses are avoided for control.</p>",
      "solution": "<p><strong>Answer:</strong> An open traverse never checks against known coordinates. Errors accumulate without detection. Closed traverses expose misclosure so it can be judged and adjusted.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Latitude of a leg is computed how?",
      "choices": [
        "Distance × cos(azimuth)",
        "Distance × sin(azimuth)",
        "Distance ÷ azimuth",
        "Azimuth × 2"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Latitude is the north-south component: distance times cosine of azimuth."
    },
    {
      "q": "A leg of 200 ft at azimuth 270° has departure of what?",
      "choices": [
        "200 ft",
        "−200 ft",
        "0 ft",
        "−100 ft"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Departure = 200 × sin 270° = −200 ft (due west)."
    },
    {
      "q": "Start N 500, E 500; latitude +60, departure −20. New coordinates are what?",
      "choices": [
        "N 440, E 520",
        "N 560, E 520",
        "N 560, E 480",
        "N 500, E 480"
      ],
      "answer": 2,
      "explanation": "Correct: (c). N = 500 + 60 = 560; E = 500 − 20 = 480."
    },
    {
      "q": "Misclosure 0.10 ft over 1,000 ft gives precision of what?",
      "choices": [
        "1:100",
        "1:1,000",
        "1:100,000",
        "1:10,000"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 1,000 ÷ 0.10 = 10,000, or 1:10,000."
    },
    {
      "q": "For a closed traverse, latitudes should sum to what?",
      "choices": [
        "Zero",
        "100",
        "The perimeter",
        "The starting northing"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Returning to the start means north-south components cancel to zero."
    },
    {
      "q": "Azimuth 45°, distance 100 ft. Latitude is about what?",
      "choices": [
        "50 ft",
        "70.7 ft",
        "100 ft",
        "141 ft"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 100 × cos 45° = 70.7 ft."
    },
    {
      "q": "Adjusted coordinates are produced by doing what?",
      "choices": [
        "Deleting points",
        "Rounding to feet",
        "Distributing misclosure by accepted methods",
        "Ignoring closure"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Adjustment distributes small misclosure so coordinates close exactly."
    },
    {
      "q": "Control points should be set where?",
      "choices": [
        "In haul roads",
        "Inside excavations",
        "Only at corners",
        "Where they survive construction and serve setups"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Durable, accessible locations keep control usable through the project."
    }
  ],
  "studyGuide": "<h3>Traversing & Control Points — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Traverses connect measured legs into coordinate control. Latitude equals distance times cosine of azimuth and departure equals distance times sine; closed traverses sum both to zero. Angular and linear closure, expressed as precision ratios, prove the work before adjustment. Site control networks publish one coordinate list, protect points from construction, and re-establish disturbed points from surviving control.</p>\n<p><strong>Self-check:</strong> Explain each key term in plain words and work one assignment problem without looking. If you can do both, you have this module.</p>"
};
