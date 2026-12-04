// cman105 - Module 5: Topographic Surveying
module.exports = {
  "number": 5,
  "slug": "topographic-surveying",
  "title": "Topographic Surveying",
  "estTime": "3-4 hours",
  "objectives": [
    "Explain what a topographic survey shows and how it is used.",
    "Read contour lines for slope, drainage, and high or low points.",
    "Compute slope percent between two elevations.",
    "Describe spot elevations, breaklines, and surface models.",
    "Explain how topo data feeds grading and earthwork design."
  ],
  "sections": [
    {
      "heading": "What topography records",
      "html": "<p>A topographic survey records elevations and features: ground shape, buildings, roads, utilities, trees, and drainage paths. Designers use it to fit buildings to land, plan drainage, and compute earthwork. Construction teams use it to verify existing conditions before bidding and mobilizing.</p>\n<p>Topo is a snapshot with a date. Sites change with seasons, neighbors' work, and early construction. Managers confirm the survey date and scope, and order updates when conditions have visibly changed since the survey.</p>"
    },
    {
      "heading": "Reading contours",
      "html": "<p>Contour lines connect points of equal elevation. Closely spaced contours mean steep ground; widely spaced contours mean gentle slopes. Contours form V shapes pointing uphill where they cross valleys and streams, and closed loops mark hills or depressions.</p>\n<p>Reading contours is reading water. Water flows perpendicular to contours, downhill. Managers trace drainage paths on the topo before approving grading, because every grading plan is an argument about where water will go.</p>"
    },
    {
      "heading": "Slope percent and grade",
      "html": "<p>Slope percent equals elevation change divided by horizontal distance, times 100. A rise of 2 ft over 50 ft is a 4% slope. Grades are also stated as ratios or in feet per hundred feet, but percent is the common construction language for ramps, roads, and drainage.</p>\n<p>Slope computations must use horizontal distance, not slope distance. On gentle construction grades the difference is tiny, but the habit matters. Managers check critical slopes — accessible routes, pipe runs, swales — with the same two-step arithmetic.</p>"
    },
    {
      "heading": "Spot elevations and breaklines",
      "html": "<p>Spot elevations mark exact heights at key points: corners, inlets, thresholds, and utility crossings. Breaklines define sharp surface changes such as curb tops, ditch bottoms, and ridge lines so models do not smooth them away. Together they describe a surface a computer can grade against.</p>\n<p>Missing breaklines produce pretty models and wrong quantities. A ditch modeled without its bottom line becomes a gentle swale on screen and a drainage failure in the field. Managers ask how features were captured, not just how many points were shot.</p>"
    },
    {
      "heading": "From topo to earthwork",
      "html": "<p>Designers compare the existing surface from topo with the proposed surface to compute cut and fill. The accuracy of earthwork quantities cannot exceed the accuracy of the topo beneath them. Dense, well-distributed shots with correct breaklines give quantities worth pricing.</p>\n<p>Managers protect earthwork budgets by verifying topo against field checks at mobilization: a few independent elevations on known features confirm the model. Discrepancies found before mass grading are survey corrections; found after, they are claims.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "contour line",
      "def": "a line connecting points of equal elevation"
    },
    {
      "term": "spot elevation",
      "def": "an exact elevation marked at a specific point"
    },
    {
      "term": "breakline",
      "def": "a line defining a sharp change in surface slope"
    },
    {
      "term": "slope percent",
      "def": "elevation change divided by horizontal distance, times 100"
    },
    {
      "term": "existing surface",
      "def": "the ground model built from topographic survey data"
    },
    {
      "term": "swale",
      "def": "a shallow channel that directs surface drainage"
    }
  ],
  "video": {
    "title": "How to Read a Grading Plan",
    "embedUrl": "https://www.youtube.com/embed/HlSyS3I0dXY",
    "note": "Watch a grading plan being read, then trace water flow across its contours.",
    "more": [
      {
        "title": "How does land surveying work?",
        "embedUrl": "https://www.youtube.com/embed/SPCewaAfqPA",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "How to Read a Site Plan",
        "embedUrl": "https://www.youtube.com/embed/zzJJCKZHf3I",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Elevation rises from 100.0 ft to 103.0 ft over 60 ft horizontal. Compute slope percent.</p>",
      "solution": "<p><strong>Answer:</strong> Rise = 3.0 ft. Slope = 3.0 ÷ 60 × 100 = <strong>5%</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> A ramp rises 1.5 ft at a 5% slope. What horizontal length is required?</p>",
      "solution": "<p><strong>Answer:</strong> Length = 1.5 ÷ 0.05 = <strong>30 ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Contours are 2 ft apart in elevation and 20 ft apart horizontally. Compute slope percent.</p>",
      "solution": "<p><strong>Answer:</strong> 2 ÷ 20 × 100 = <strong>10%</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A swale falls from 210.5 ft to 209.5 ft over 100 ft. Compute slope percent and direction of flow.</p>",
      "solution": "<p><strong>Answer:</strong> Fall = 1.0 ft. Slope = 1.0 ÷ 100 × 100 = <strong>1%</strong>, flowing from the 210.5 ft end toward the 209.5 ft end.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Explain in three sentences how contour spacing shows steepness.</p>",
      "solution": "<p><strong>Answer:</strong> Each contour step represents the same elevation change. When contours crowd together, that change happens over a short horizontal distance. Short distance for the same rise means steeper ground.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> A driveway must fall 2% over 40 ft. How much elevation drop is needed?</p>",
      "solution": "<p><strong>Answer:</strong> Drop = 0.02 × 40 = <strong>0.8 ft</strong>.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Closely spaced contours indicate what?",
      "choices": [
        "Steep ground",
        "Flat ground",
        "Water",
        "A building"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Equal elevation steps over short horizontal distances mean steep slopes."
    },
    {
      "q": "Rise 4 ft over 80 ft gives what slope?",
      "choices": [
        "2%",
        "5%",
        "4%",
        "8%"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 4 ÷ 80 × 100 = 5%."
    },
    {
      "q": "Water flows across contours in which direction?",
      "choices": [
        "Along contours",
        "Uphill",
        "Perpendicular to contours, downhill",
        "Only in pipes"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Flow follows the steepest descent, perpendicular to contour lines."
    },
    {
      "q": "A 2% slope over 150 ft drops how much?",
      "choices": [
        "1.5 ft",
        "7.5 ft",
        "30 ft",
        "3 ft"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 0.02 × 150 = 3 ft."
    },
    {
      "q": "Breaklines in a surface model serve to do what?",
      "choices": [
        "Preserve sharp slope changes like ditch bottoms",
        "Add color",
        "Remove points",
        "Set datums"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Breaklines keep curbs, ridges, and ditch lines from being smoothed away."
    },
    {
      "q": "Contours 5 ft apart vertically and 100 ft apart horizontally give what slope?",
      "choices": [
        "2%",
        "5%",
        "10%",
        "20%"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 5 ÷ 100 × 100 = 5%."
    },
    {
      "q": "A closed contour loop with higher values inside marks what?",
      "choices": [
        "A depression",
        "A road",
        "A hill",
        "A property line"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Rising values toward the center describe a hill."
    },
    {
      "q": "Earthwork quantities are limited mainly by what?",
      "choices": [
        "Truck size",
        "Weather",
        "Crew size",
        "Accuracy of the topographic surface"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Cut and fill compare surfaces, so topo accuracy caps quantity accuracy."
    }
  ],
  "studyGuide": "<h3>Topographic Surveying — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Topographic surveys record elevations and features for design and verification. Contours show slope by spacing and drainage by shape, with water flowing perpendicular downhill. Slope percent is elevation change over horizontal distance times 100. Spot elevations and breaklines keep models honest, and earthwork quantities can never be better than the topo surface beneath them.</p>\n<p><strong>Self-check:</strong> Explain each key term in plain words and work one assignment problem without looking. If you can do both, you have this module.</p>"
};
