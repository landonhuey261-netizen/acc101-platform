// cman105 - Module 8: Roadway Layout & Curves
module.exports = {
  "number": 8,
  "slug": "roadway-layout-and-curves",
  "title": "Roadway Layout & Curves",
  "estTime": "3-4 hours",
  "objectives": [
    "Describe stationing and centerline layout for roads.",
    "Explain horizontal curves in plain terms: radius, tangent, and arc.",
    "Compute station distances and curve lengths for simple cases.",
    "Describe superelevation and why curves are banked.",
    "Explain grade stakes and slope staking for road earthwork."
  ],
  "sections": [
    {
      "heading": "Stationing: the road's address system",
      "html": "<p>Roads are located by stations: distance along the centerline from a starting point, written as station 12+50 meaning 1,250 ft from the origin. Cross-sections, utilities, and structures are all referenced by station and offset. The system lets every crew describe the same place the same way.</p>\n<p>Managers read stationing fluently because schedules, quantities, and inspections all speak it. Work reported 'near the creek' cannot be verified; work at station 14+00 can. Layout stakes carry station and offset so field crews build what the plans describe.</p>"
    },
    {
      "heading": "Horizontal curves",
      "html": "<p>Where roads turn, circular curves connect straight tangents. Key elements include the radius, the point of curvature where the curve begins, and the point of tangency where it ends. Larger radii make gentler curves suited to higher speeds.</p>\n<p>Curve layout stakes points along the arc from control, checking with chord measurements. Managers verify curve data — radius, length, and stationing — against the plans before staking. A transposed radius builds a road that meets neither tangent correctly.</p>"
    },
    {
      "heading": "Curve length arithmetic",
      "html": "<p>Curve length equals radius times the central angle in radians, or proportionally: a 90-degree curve has length (90/360) × 2πR. For a 200 ft radius, a quarter circle is about 314 ft. Stationing along the curve advances by arc length, so curve length converts directly to station differences.</p>\n<p>Simple checks catch layout blunders. If the point of tangency station minus the point of curvature station does not equal the computed curve length, something is wrong. Managers run this subtraction before crews stake a curve.</p>"
    },
    {
      "heading": "Superelevation and grades",
      "html": "<p>Curves are banked — superelevated — so vehicles are pressed into the road rather than thrown outward. Vertical alignment uses grades and vertical curves to smooth hill crests and sags. Both are staked from profile elevations computed at each station.</p>\n<p>Superelevation transitions must be built gradually and checked with levels. A curve banked the wrong way is worse than none. Managers verify cross-slope at several stations, not just the curve midpoint.</p>"
    },
    {
      "heading": "Slope stakes and grade control",
      "html": "<p>Slope stakes mark where cut or fill slopes meet existing ground, telling operators where earthwork begins and ends. Grade stakes and hubs give finished elevations for subgrade and pavement layers. Machine control systems now guide blades by satellite and models, but stakes remain the independent check.</p>\n<p>Managers verify machine models against staked control before trusting automated grading. A wrong model grades a wrong road very efficiently. Periodic level checks on finished subgrade protect pavement thickness and drainage.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "station",
      "def": "distance along a centerline from an origin, written like 12+50"
    },
    {
      "term": "point of curvature",
      "def": "the point where a circular curve begins"
    },
    {
      "term": "point of tangency",
      "def": "the point where a circular curve ends"
    },
    {
      "term": "superelevation",
      "def": "banking of a roadway curve to counteract turning forces"
    },
    {
      "term": "slope stake",
      "def": "a stake marking where a cut or fill slope meets ground"
    },
    {
      "term": "offset",
      "def": "perpendicular distance from a centerline or reference line"
    }
  ],
  "video": {
    "title": "How to Read a Grading Plan",
    "embedUrl": "https://www.youtube.com/embed/HlSyS3I0dXY",
    "note": "Watch grading stakes guide earthwork, then connect stationing to where each stake belongs.",
    "more": [
      {
        "title": "Earthwork & Excavation",
        "embedUrl": "https://www.youtube.com/embed/kFt3ZcbPXA8",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "How does land surveying work?",
        "embedUrl": "https://www.youtube.com/embed/SPCewaAfqPA",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Station 12+50 is how many feet from the origin?</p>",
      "solution": "<p><strong>Answer:</strong> 12 × 100 + 50 = <strong>1,250 ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Distance between station 8+25 and station 11+75 is what?</p>",
      "solution": "<p><strong>Answer:</strong> 11+75 = 1,175 ft; 8+25 = 825 ft. Difference: 1,175 − 825 = <strong>350 ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A curve has radius 300 ft and central angle 90°. Compute curve length using π ≈ 3.1416.</p>",
      "solution": "<p><strong>Answer:</strong> Length = (90/360) × 2πR = 0.25 × 2 × 3.1416 × 300 = <strong>471.2 ft</strong> (approximately).</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> PC at station 10+00, curve length 250 ft. What is the PT station?</p>",
      "solution": "<p><strong>Answer:</strong> 10+00 = 1,000 ft. 1,000 + 250 = 1,250 ft = <strong>station 12+50</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> A road 24 ft wide is superelevated at 4%. How much higher is the outside edge than the inside edge?</p>",
      "solution": "<p><strong>Answer:</strong> 0.04 × 24 = <strong>0.96 ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Explain in three sentences why stationing beats landmarks for locating road work.</p>",
      "solution": "<p><strong>Answer:</strong> Stations give every location a unique, measurable address. Quantities, inspections, and schedules can all reference the same point. Landmarks are vague and disappear as construction changes the site.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Station 5+75 means what distance from origin?",
      "choices": [
        "575 ft",
        "75 ft",
        "5,075 ft",
        "5.75 ft"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 5 × 100 + 75 = 575 ft."
    },
    {
      "q": "Distance from station 3+00 to station 7+50 is what?",
      "choices": [
        "350 ft",
        "450 ft",
        "750 ft",
        "1,050 ft"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 750 − 300 = 450 ft."
    },
    {
      "q": "A 180° curve of radius 100 ft has length about what?",
      "choices": [
        "157 ft",
        "628 ft",
        "314 ft",
        "100 ft"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Half circle: πR = 3.1416 × 100 ≈ 314 ft."
    },
    {
      "q": "PC at 20+00 with 180 ft curve length gives PT at what?",
      "choices": [
        "22+00",
        "20+18",
        "38+00",
        "21+80"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 2,000 + 180 = 2,180 ft = station 21+80."
    },
    {
      "q": "Superelevation primarily does what?",
      "choices": [
        "Banks curves against turning forces",
        "Drains water",
        "Shortens curves",
        "Replaces grading"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Banking presses vehicles into the pavement through curves."
    },
    {
      "q": "A 20 ft wide road at 5% superelevation rises how much across?",
      "choices": [
        "0.5 ft",
        "1.0 ft",
        "2.0 ft",
        "5.0 ft"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 0.05 × 20 = 1.0 ft."
    },
    {
      "q": "Slope stakes mark what?",
      "choices": [
        "Property lines",
        "Pavement joints",
        "Where cut or fill slopes meet existing ground",
        "Utility depths"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Slope stakes show operators the limits of earthwork slopes."
    },
    {
      "q": "Curve length 400 ft, PC at 15+25. PT station is what?",
      "choices": [
        "55+25",
        "15+65",
        "11+25",
        "19+25"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 1,525 + 400 = 1,925 ft = station 19+25."
    }
  ],
  "studyGuide": "<h3>Roadway Layout & Curves — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Roads are addressed by stations — 12+50 means 1,250 ft from origin — with offsets locating work beside the centerline. Circular curves connect tangents between PC and PT, and curve length from radius and central angle must match station differences. Superelevation banks curves, vertical grades smooth the profile, and slope stakes plus grade checks keep earthwork and machine grading honest.</p>\n<p><strong>Self-check:</strong> Explain each key term in plain words and work one assignment problem without looking. If you can do both, you have this module.</p>"
};
