// cman105 - Module 2: Distance & Angle Measurement
module.exports = {
  "number": 2,
  "slug": "distance-and-angle-measurement",
  "title": "Distance & Angle Measurement",
  "estTime": "3-4 hours",
  "objectives": [
    "Describe taping, electronic distance measurement, and total station basics.",
    "Explain horizontal angles, bearings, and azimuths in plain terms.",
    "Correct a taped distance for slope using right-triangle math.",
    "Compute a missing side with the Pythagorean theorem.",
    "Describe common measurement errors and field checks."
  ],
  "sections": [
    {
      "heading": "Measuring distance",
      "html": "<p>Distance can be measured by tape, by electronic distance measurement (EDM) using light or radio signals, or by satellite positioning. Tapes remain common for short layout because they are simple and direct. EDM and total stations measure long distances quickly and precisely when set up correctly.</p>\n<p>Every method has conditions. Tapes sag, stretch, and follow slope; EDM needs a clear line to a reflector; satellite signals struggle under trees and structures. Managers match the method to the tolerance the work requires and confirm checks were made.</p>"
    },
    {
      "heading": "Slope distance versus horizontal distance",
      "html": "<p>Plans show horizontal distances, but a tape laid on sloping ground measures slope distance, which is longer. The horizontal distance is found with the Pythagorean theorem: horizontal² + vertical² = slope². On gentle slopes the correction is small; on steep ground it decides whether layout fits.</p>\n<p>Crews either hold the tape level in steps or measure slope distance and elevation difference and compute the horizontal. Managers verify which distance a field number represents before using it. Treating a slope distance as horizontal stretches every layout dimension downhill.</p>"
    },
    {
      "heading": "Angles: bearings and azimuths",
      "html": "<p>Angles give direction. An azimuth is measured clockwise from north, from 0 to 360 degrees. A bearing gives direction as an angle from north or south toward east or west, such as N 45° E. Total stations measure horizontal and vertical angles to compute positions from a known setup.</p>\n<p>Direction errors rotate whole layouts. A bearing read in the wrong quadrant places work on the wrong side of a line. Managers confirm angle conventions on drawings and require backsight checks so orientation is proved, not assumed.</p>"
    },
    {
      "heading": "The total station in manager terms",
      "html": "<p>A total station combines angle measurement and EDM in one instrument. Set over a known point and sighted on another known point (the backsight), it can locate or stake any point by angle and distance. Coordinates flow from the instrument to data collectors and layout software.</p>\n<p>The instrument is only as good as its setup. Centering over the point, leveling, entering correct instrument and target heights, and backsighting known control are the steps that make results trustworthy. Managers ask for setup checks and closure on a third point for critical layout.</p>"
    },
    {
      "heading": "Errors and checks",
      "html": "<p>Distance errors come from sag, tension, temperature, slope, and misreading. Angle errors come from poor centering, wrong backsights, and instrument misadjustment. Most are preventable with procedure: measure twice, close traverses, and compare against known distances.</p>\n<p>A practical check is measuring a known baseline before layout. If the instrument reproduces the known distance and direction, confidence is earned. Managers record instrument checks in daily logs so later questions have answers.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "EDM",
      "def": "electronic distance measurement using light or radio signals"
    },
    {
      "term": "azimuth",
      "def": "direction measured clockwise from north, 0 to 360 degrees"
    },
    {
      "term": "bearing",
      "def": "direction stated as an angle from north or south toward east or west"
    },
    {
      "term": "backsight",
      "def": "a sighting on a known point to orient an instrument"
    },
    {
      "term": "slope distance",
      "def": "distance measured along the ground surface"
    },
    {
      "term": "total station",
      "def": "an instrument combining angle and distance measurement"
    }
  ],
  "video": {
    "title": "How does land surveying work?",
    "embedUrl": "https://www.youtube.com/embed/SPCewaAfqPA",
    "note": "Watch how angles and distances combine to locate points, then work the slope correction by hand.",
    "more": [
      {
        "title": "How to Use a Laser Level for Beginners",
        "embedUrl": "https://www.youtube.com/embed/qsmbw_9wiDQ",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "The 3-4-5 Method",
        "embedUrl": "https://www.youtube.com/embed/NgVb-As5JHk",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Slope distance is 50 ft with a vertical difference of 30 ft. Compute horizontal distance.</p>",
      "solution": "<p><strong>Answer:</strong> Horizontal = √(50² − 30²) = √(2,500 − 900) = √1,600 = <strong>40 ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> A tape measures 100 ft on a slope rising 6 ft. Compute the horizontal distance to two decimals.</p>",
      "solution": "<p><strong>Answer:</strong> Horizontal = √(100² − 6²) = √(10,000 − 36) = √9,964 ≈ <strong>99.82 ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Convert azimuth 135° to a bearing.</p>",
      "solution": "<p><strong>Answer:</strong> 135° is in the southeast quadrant: 180 − 135 = 45, so the bearing is <strong>S 45° E</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A right triangle has legs 9 ft and 12 ft. Find the hypotenuse.</p>",
      "solution": "<p><strong>Answer:</strong> √(9² + 12²) = √(81 + 144) = √225 = <strong>15 ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Explain in three sentences why a total station setup needs a backsight.</p>",
      "solution": "<p><strong>Answer:</strong> The backsight orients the instrument to known direction. Without it, angles have no reference and coordinates rotate arbitrarily. A backsight on known control proves orientation before layout begins.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Horizontal distance is 80 ft and vertical difference is 60 ft. What slope distance should a tape show?</p>",
      "solution": "<p><strong>Answer:</strong> Slope = √(80² + 60²) = √(6,400 + 3,600) = √10,000 = <strong>100 ft</strong>.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Plans normally show which distance?",
      "choices": [
        "Horizontal distance",
        "Slope distance",
        "Tape length",
        "Vertical distance"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Drawings are drawn in plan view, so dimensions are horizontal distances."
    },
    {
      "q": "Slope 25 ft, vertical 7 ft. Horizontal distance is what?",
      "choices": [
        "18 ft",
        "24 ft",
        "25 ft",
        "32 ft"
      ],
      "answer": 1,
      "explanation": "Correct: (b). √(25² − 7²) = √(625 − 49) = √576 = 24 ft."
    },
    {
      "q": "Azimuth 90° points in which direction?",
      "choices": [
        "North",
        "South",
        "East",
        "West"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Azimuths run clockwise from north, so 90° is due east."
    },
    {
      "q": "Bearing N 30° E equals which azimuth?",
      "choices": [
        "150°",
        "210°",
        "330°",
        "30°"
      ],
      "answer": 3,
      "explanation": "Correct: (d). N 30° E is 30° clockwise from north, an azimuth of 30°."
    },
    {
      "q": "Legs 5 ft and 12 ft give a hypotenuse of what?",
      "choices": [
        "13 ft",
        "15 ft",
        "17 ft",
        "60 ft"
      ],
      "answer": 0,
      "explanation": "Correct: (a). √(25 + 144) = √169 = 13 ft."
    },
    {
      "q": "A backsight serves to do what?",
      "choices": [
        "Measure elevation",
        "Orient the instrument to known direction",
        "Shorten distance",
        "Level the tripod"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Sighting a known point sets the instrument's directional reference."
    },
    {
      "q": "Slope distance 100 ft, horizontal 96 ft. Vertical difference is what?",
      "choices": [
        "4 ft",
        "14 ft",
        "28 ft",
        "40 ft"
      ],
      "answer": 2,
      "explanation": "Correct: (c). √(100² − 96²) = √(10,000 − 9,216) = √784 = 28 ft."
    },
    {
      "q": "Tape sag causes measured distance to be what?",
      "choices": [
        "Shorter than true",
        "Exact",
        "Vertical",
        "Longer than the straight-line distance"
      ],
      "answer": 3,
      "explanation": "Correct: (d). A sagging tape follows a curve longer than the straight distance between points."
    }
  ],
  "studyGuide": "<h3>Distance & Angle Measurement — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Distance is measured by tape, EDM, or satellite methods, each with conditions. Plans use horizontal distance, so slope measurements are corrected with the Pythagorean theorem. Azimuths run clockwise from north while bearings reference north or south toward east or west. Total stations combine angles and distances but depend on careful setup and backsights. Known-baseline checks prove instruments before critical layout.</p>\n<p><strong>Self-check:</strong> Explain each key term in plain words and work one assignment problem without looking. If you can do both, you have this module.</p>"
};
