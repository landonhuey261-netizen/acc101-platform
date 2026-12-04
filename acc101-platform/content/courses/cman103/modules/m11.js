// cman103 - Module 11: Field Technology: Tablets, Drones & Reality Capture
module.exports = {
  "number": 11,
  "slug": "field-technology-tablets-drones-and-reality-capture",
  "title": "Field Technology: Tablets, Drones & Reality Capture",
  "estTime": "3-4 hours",
  "objectives": [
    "Describe tablet-based field workflows for drawings, logs, and punch lists.",
    "Explain drone mapping products: orthomosaics, elevation models, and progress records.",
    "Describe laser scanning and photogrammetry as reality-capture methods.",
    "Compute simple progress and volume comparisons from captured data.",
    "State legal, safety, and accuracy limits of field technology."
  ],
  "sections": [
    {
      "heading": "Tablets at the workface",
      "html": "<p>Tablets carry current drawings, specifications, submittals, and models to the point of work. Crews view only published revisions; superseded sheets disappear automatically. Photos, daily logs, inspections, and punch items record directly against plans with locations pinned. The field record uploads the same day instead of reconstructing from memory.</p>\n<p>Tablet workflows demand connectivity planning, device protection, and training. Offline modes cache current sets for dead zones. Managers verify sync discipline so field records reach the system while they can still change decisions.</p>"
    },
    {
      "heading": "Drones and aerial mapping",
      "html": "<p>Drones capture overlapping aerial photos processed into orthomosaic maps — geometrically corrected top-down images measurable like drawings — plus elevation models and 3D surfaces. Weekly flights document progress, verify grading, measure stockpiles, and compare as-built conditions with site plans. Ground control points tie imagery to survey coordinates for measurable accuracy.</p>\n<p>Drone work follows aviation rules, site safety plans, and privacy limits. Qualified operators, flight permissions, and weather limits govern every mission. Managers treat drone data as survey-supporting evidence whose accuracy depends on control and processing quality.</p>"
    },
    {
      "heading": "Laser scanning and photogrammetry",
      "html": "<p>Laser scanners measure millions of points to build point clouds of existing conditions: structure, MEP runs, facades. Photogrammetry derives similar models from overlapping photos. Reality capture verifies as-built geometry, supports renovation design, and checks prefabrication fit before fabrication.</p>\n<p>Point clouds compare against BIM models to find deviations: walls out of plumb, embeds misplaced, ducts sagging. Deviation reports quantify differences in inches, turning arguments into measurements. Capture accuracy and registration quality bound every conclusion.</p>"
    },
    {
      "heading": "Measuring progress from data",
      "html": "<p>Captured data quantifies progress: earthwork volumes from elevation-model differences, stockpile quantities from surfaces, percent-complete comparisons across dated flights. Overlaying site plans on orthomosaics verifies layout, logistics, and erosion controls visually.</p>\n<p>Managers validate captured quantities against ground checks. A stockpile volume is only as good as its base surface and control. Data accelerates measurement; verification keeps it honest.</p>"
    },
    {
      "heading": "Limits and responsibilities",
      "html": "<p>Technology does not replace licensed surveying, inspection, or engineering judgment where law requires them. Drone maps support decisions; surveyors establish legal boundaries and control. Scans document conditions; engineers evaluate capacity. Managers deploy technology inside professional boundaries.</p>\n<p>Safety governs field tech: drones never distract from fall, electrical, and equipment hazards, and devices never replace situational awareness. The best field technology program makes safe work easier to prove.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "orthomosaic",
      "def": "a geometrically corrected aerial image measurable like a map"
    },
    {
      "term": "ground control point",
      "def": "a surveyed marker tying aerial imagery to site coordinates"
    },
    {
      "term": "point cloud",
      "def": "millions of measured 3D points representing captured surfaces"
    },
    {
      "term": "photogrammetry",
      "def": "deriving measurements and models from overlapping photographs"
    },
    {
      "term": "reality capture",
      "def": "scanning or photographing existing conditions into measurable digital form"
    },
    {
      "term": "deviation report",
      "def": "a comparison quantifying differences between captured and modeled geometry"
    },
    {
      "term": "elevation model",
      "def": "a digital surface of ground heights used for volume calculations"
    }
  ],
  "video": {
    "title": "From Reality to Digital Twin | Drone Surveying a Construction Site in 3D",
    "embedUrl": "https://www.youtube.com/embed/Ee74Lg_EILo",
    "note": "Watch drone imagery become a measurable 3D record for progress and earthworks.",
    "more": [
      {
        "title": "Education Series | Orthomosaic Mapping",
        "embedUrl": "https://www.youtube.com/embed/tYHXOF18NR8",
        "note": "See orthomosaic products used for site measurement and overlays."
      },
      {
        "title": "Education Series | Earthwork Cut Fill",
        "embedUrl": "https://www.youtube.com/embed/CLLWkjrDD9k",
        "note": "Follow cut-fill volumes derived from elevation data."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Earthwork: planned cut 1,200 CY; drone-measured cut 1,050 CY. Compute percent complete and remaining CY.</p>",
      "solution": "<p><strong>Step 1:</strong> Complete = 1,050 ÷ 1,200 = <strong>87.5%</strong>. <strong>Step 2:</strong> Remaining = <strong>150 CY</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Stockpile base 40×25 ft, average height 6 ft (rectangular approximation). Compute cubic yards.</p>",
      "solution": "<p><strong>Answer:</strong> Volume = 40 × 25 × 6 = 6,000 cu ft; ÷ 27 ≈ <strong>222 CY</strong>. Real piles use surface models, not box approximations.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Deviation report: wall modeled at 0.00, scanned at +0.75 in. Tolerance is ±0.50 in. State compliance and excess.</p>",
      "solution": "<p><strong>Answer:</strong> Out of tolerance by 0.75 − 0.50 = <strong>0.25 in.</strong> Correct or obtain engineered acceptance before dependent work.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Flights weekly for 12 weeks document 9 flights completed. Compute documentation rate.</p>",
      "solution": "<p><strong>Answer:</strong> 9 ÷ 12 = <strong>75%</strong> of planned flights captured; gaps weaken progress comparisons.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Explain why ground control points matter for drone measurement.</p>",
      "solution": "<p><strong>Answer:</strong> Control ties imagery to survey coordinates and scale, converting pictures into measurable maps. Without control, distances and volumes carry unknown error.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Cut-fill: cut 800 CY, fill 650 CY. Compute net export (cut minus fill) assuming balanced reuse.</p>",
      "solution": "<p><strong>Answer:</strong> Net export = 800 − 650 = <strong>150 CY</strong> to haul off site, before swell/compaction adjustments.</p>"
    }
  ],
  "quiz": [
    {
      "q": "An orthomosaic is:",
      "choices": [
        "A raw photo",
        "A permit",
        "A corrected measurable aerial map",
        "A schedule"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Orthomosaics correct distortion for map-like measurement."
    },
    {
      "q": "Progress: 900 of 1,200 CY complete equals:",
      "choices": [
        "90%",
        "12%",
        "66%",
        "75%"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 900 ÷ 1,200 = 75% complete."
    },
    {
      "q": "Point clouds come from:",
      "choices": [
        "Laser scanning measurements",
        "Bid forms",
        "Schedules",
        "Specifications"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Scanners record millions of surface points."
    },
    {
      "q": "Box stockpile 30×20×5 ft in CY (approx):",
      "choices": [
        "3,000 CY",
        "111 CY",
        "55 CY",
        "300 CY"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 3,000 cu ft ÷ 27 ≈ 111 CY."
    },
    {
      "q": "Ground control points provide:",
      "choices": [
        "Paint colors",
        "Crew assignments",
        "Survey-tied scale and coordinates",
        "Permit approval"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Control makes imagery measurable and comparable."
    },
    {
      "q": "Deviation +1.0 in. with ±0.5 tolerance exceeds by:",
      "choices": [
        "1.0 in.",
        "1.5 in.",
        "0 in.",
        "0.5 in."
      ],
      "answer": 3,
      "explanation": "Correct: (d). 1.0 − 0.5 = 0.5 inch beyond tolerance."
    },
    {
      "q": "Cut 500, fill 420: net export is:",
      "choices": [
        "80 CY",
        "920 CY",
        "420 CY",
        "500 CY"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 500 − 420 = 80 CY net export."
    },
    {
      "q": "Drone data accuracy depends most on:",
      "choices": [
        "Flight speed alone",
        "Control, capture, and processing quality",
        "Photo color",
        "Battery brand"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Survey control and processing bound measurement reliability."
    }
  ],
  "studyGuide": "<h3>Field Technology: Tablets, Drones & Reality Capture — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Tablets deliver current documents and same-day records. Drones produce measurable maps and volumes with ground control. Scans verify as-built geometry. Technology supports licensed professionals; it never replaces them.</p>\n<p><strong>Self-check:</strong> Compute earthwork percent complete from captured volumes. If you can do it, you have this module.</p>\n<p><strong>Key-term check:</strong> Define each term without looking — orthomosaic, ground control point, point cloud, photogrammetry, reality capture, deviation report, elevation model — then connect one term to an assignment problem and explain the connection aloud in plain language. Redo one computation from the assignment from memory and verify each step before moving on.</p>"
};
