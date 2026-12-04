// cman105 - Module 3: Leveling & Elevations
module.exports = {
  "number": 3,
  "slug": "leveling-and-elevations",
  "title": "Leveling & Elevations",
  "estTime": "3-4 hours",
  "objectives": [
    "Explain backsight, foresight, height of instrument, and turning points.",
    "Compute elevations with the height-of-instrument method.",
    "Run and check a simple level loop for misclosure.",
    "Describe rod reading and common leveling blunders.",
    "Explain how elevations control grading, floors, and utilities."
  ],
  "sections": [
    {
      "heading": "The idea of leveling",
      "html": "<p>Leveling determines elevation differences by sighting a graduated rod through a level instrument. The instrument creates a horizontal line of sight; rod readings where that line crosses the rod convert directly into elevation differences. It is simple, precise, and still the backbone of construction elevation control.</p>\n<p>Elevations decide whether water drains, floors meet, and pipes flow. A tenth of a foot can reverse a shallow pipe slope or pond water at a door. Managers treat elevation control with the same care as property lines.</p>"
    },
    {
      "heading": "Backsight, foresight, and height of instrument",
      "html": "<p>A backsight (BS) is a rod reading on a point of known elevation. Adding it to that elevation gives the height of instrument (HI) — the elevation of the line of sight. A foresight (FS) is a reading on a point whose elevation is wanted: elevation = HI − FS. Turning points transfer the HI forward when the instrument must move.</p>\n<p>The arithmetic is short enough to check mentally, which is its strength. HI = known elevation + BS. New elevation = HI − FS. Every leveling computation in this course uses those two steps, repeated carefully.</p>"
    },
    {
      "heading": "Loops and misclosure",
      "html": "<p>A level loop starts and ends on the same benchmark, or runs between two known benchmarks. The difference between computed and known closing elevation is the misclosure. Small misclosure within tolerance can be distributed; large misclosure means a blunder and the work is rerun.</p>\n<p>Loops turn leveling from hopeful to proved. Managers require loop closure before elevations are used for layout, and they keep the field notes. A loop that closes within tolerance is evidence; a single open run is an opinion.</p>"
    },
    {
      "heading": "Reading the rod and avoiding blunders",
      "html": "<p>Rods are read where the instrument's crosshair crosses the graduations. Common blunders include reading the wrong foot mark, transposing digits in notes, holding the rod off plumb, and moving a turning point between shots. Each produces errors that loops and repeat readings catch.</p>\n<p>Rod plumbing matters: a tilted rod reads high. Crews use rod levels and steady turning points — a firm, marked spot that does not move between the foresight and the next backsight. Managers watch technique, because careful arithmetic cannot rescue careless readings.</p>"
    },
    {
      "heading": "Elevations at work",
      "html": "<p>Finished floor elevations, road grades, pipe inverts, and pond outlets all come from leveling. Layout crews set grade stakes and hubs from benchmarks, then check with a second run or a different benchmark. Digital levels and laser levels speed the work but obey the same arithmetic.</p>\n<p>When elevations disagree with drawings, work stops for clarification rather than field improvisation. A floor set low or a pipe laid flat cannot be argued into compliance. Managers protect benchmarks, require checks, and document the elevations actually built.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "backsight",
      "def": "a rod reading on a point of known elevation"
    },
    {
      "term": "foresight",
      "def": "a rod reading on a point whose elevation is sought"
    },
    {
      "term": "height of instrument",
      "def": "elevation of the level's line of sight: known elevation + backsight"
    },
    {
      "term": "turning point",
      "def": "a firm point used to transfer elevation when the instrument moves"
    },
    {
      "term": "misclosure",
      "def": "difference between computed and known closing elevation"
    },
    {
      "term": "invert",
      "def": "the inside bottom elevation of a pipe"
    }
  ],
  "video": {
    "title": "How to Use a Laser Level for Beginners",
    "embedUrl": "https://www.youtube.com/embed/qsmbw_9wiDQ",
    "note": "Watch a level being used to transfer elevation, then recompute each shot with the HI method.",
    "more": [
      {
        "title": "How does land surveying work?",
        "embedUrl": "https://www.youtube.com/embed/SPCewaAfqPA",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "How to Read a Grading Plan",
        "embedUrl": "https://www.youtube.com/embed/HlSyS3I0dXY",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Benchmark elevation 100.00 ft, BS 4.25 ft. Compute HI.</p>",
      "solution": "<p><strong>Answer:</strong> HI = 100.00 + 4.25 = <strong>104.25 ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> HI is 104.25 ft; FS on a hub is 3.75 ft. Compute hub elevation.</p>",
      "solution": "<p><strong>Answer:</strong> 104.25 − 3.75 = <strong>100.50 ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> From benchmark 250.00 ft, BS 5.10 ft, FS 2.60 ft to a turning point, then BS 4.80 ft and FS 6.30 ft to a stake. Compute stake elevation.</p>",
      "solution": "<p><strong>Answer:</strong> HI₁ = 250.00 + 5.10 = 255.10. TP = 255.10 − 2.60 = 252.50. HI₂ = 252.50 + 4.80 = 257.30. Stake = 257.30 − 6.30 = <strong>251.00 ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A loop from benchmark 300.00 ft returns a computed 299.97 ft. State misclosure and a reasonable call.</p>",
      "solution": "<p><strong>Answer:</strong> Misclosure = 299.97 − 300.00 = <strong>−0.03 ft</strong>. If within project tolerance, distribute or accept per the surveyor's procedure; if tolerance is tighter, rerun the loop.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> A rod tilted from plumb reads 5.20 ft where a plumb reading would be 5.10 ft. What error results in the computed elevation?</p>",
      "solution": "<p><strong>Answer:</strong> The foresight is overstated by 0.10 ft, so elevation = HI − FS is <strong>0.10 ft too low</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> HI 512.40 ft; a floor hub must be at 510.00 ft. What rod reading sets it?</p>",
      "solution": "<p><strong>Answer:</strong> Rod reading = HI − elevation = 512.40 − 510.00 = <strong>2.40 ft</strong>.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Height of instrument equals what?",
      "choices": [
        "Benchmark elevation + BS",
        "Benchmark − BS",
        "FS − BS",
        "BS + FS"
      ],
      "answer": 0,
      "explanation": "Correct: (a). HI is the known elevation plus the backsight reading."
    },
    {
      "q": "HI 205.50 ft, FS 4.50 ft. Point elevation is what?",
      "choices": [
        "205.50 ft",
        "201.00 ft",
        "210.00 ft",
        "209.50 ft"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 205.50 − 4.50 = 201.00 ft."
    },
    {
      "q": "Benchmark 100.00, BS 3.20, FS 5.70. Elevation is what?",
      "choices": [
        "100.00 ft",
        "102.50 ft",
        "97.50 ft",
        "108.90 ft"
      ],
      "answer": 2,
      "explanation": "Correct: (c). HI = 103.20; 103.20 − 5.70 = 97.50 ft."
    },
    {
      "q": "A turning point must be what?",
      "choices": [
        "Soft soil",
        "The highest point",
        "A property corner",
        "Firm and unmoving between shots"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Turning points transfer elevation, so they must not move between foresight and backsight."
    },
    {
      "q": "A loop misclosure of 0.50 ft most likely indicates what?",
      "choices": [
        "A blunder requiring a rerun",
        "Good work",
        "Datum change",
        "Rod color error"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Half a foot is far beyond leveling tolerance and signals a blunder."
    },
    {
      "q": "HI 88.20 ft; target elevation 86.00 ft. Required rod reading is what?",
      "choices": [
        "1.20 ft",
        "2.20 ft",
        "3.20 ft",
        "174.20 ft"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 88.20 − 86.00 = 2.20 ft."
    },
    {
      "q": "BS 6.00 on elevation 400.00; FS 1.50. Elevation is what?",
      "choices": [
        "394.50 ft",
        "400.00 ft",
        "404.50 ft",
        "407.50 ft"
      ],
      "answer": 2,
      "explanation": "Correct: (c). HI = 406.00; 406.00 − 1.50 = 404.50 ft."
    },
    {
      "q": "A tilted rod reading causes computed elevation to be what?",
      "choices": [
        "Too high",
        "Exact",
        "Unaffected",
        "Too low"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Tilt makes the rod reading larger, so HI − FS understates elevation."
    }
  ],
  "studyGuide": "<h3>Leveling & Elevations — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Leveling transfers elevation with two steps: HI equals known elevation plus backsight, and new elevation equals HI minus foresight. Turning points carry the line forward, and loops prove the work by closing on known benchmarks within tolerance. Rod plumbing and careful notes prevent blunders. Elevations control drainage, floors, and pipe flow, so checks come before layout, never after concrete.</p>\n<p><strong>Self-check:</strong> Explain each key term in plain words and work one assignment problem without looking. If you can do both, you have this module.</p>"
};
