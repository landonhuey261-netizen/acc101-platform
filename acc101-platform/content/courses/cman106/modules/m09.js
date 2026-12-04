// cman106 - Module 9: Wood Structural Systems
module.exports = {
  "number": 9,
  "slug": "wood-structural-systems",
  "title": "Wood Structural Systems",
  "estTime": "3-4 hours",
  "objectives": [
    "Describe wood framing systems: studs, joists, rafters, and trusses.",
    "Explain load paths through wood floors and roofs.",
    "Describe wood connections: nails, screws, bolts, and hangers.",
    "Explain wood behavior: grain direction, moisture, and duration of load.",
    "Describe inspection points for wood framing."
  ],
  "sections": [
    {
      "heading": "Wood framing systems",
      "html": "<p>Wood buildings frame with studs in walls, joists in floors, rafters or trusses in roofs, and sheathing tying planes together. Platform framing builds floor by floor, each level providing a work platform. Load paths run from roof to walls to floors to foundation through bearing and connections.</p>\n<p>Continuity is everything. A joist must bear on a wall or hanger; a wall must bear on a floor or foundation. Managers trace load paths during framing inspection, because a member ending in air is a defect no finish can hide.</p>"
    },
    {
      "heading": "Floors and roofs in wood",
      "html": "<p>Floor joists span between walls or beams, with subfloor distributing loads and bridging stiffening the system. Roof rafters form pitched planes tied by ceiling joists against outward thrust; trusses replace rafters where long clear spans are needed. Sheathing braces members and resists lateral loads as diaphragms.</p>\n<p>Span tables govern joist and rafter sizes by species, grade, spacing, and load. Managers verify size, spacing, and bearing against drawings. Substituting smaller members or wider spacing quietly removes capacity.</p>"
    },
    {
      "heading": "Connections in wood",
      "html": "<p>Nails, screws, bolts, and metal hangers connect wood members. Hangers carry joists into beams with specified nails in every hole — missing nails mean missing capacity. Bolts clamp members and need proper edge distances so wood does not split.</p>\n<p>Connection failures outnumber member failures in wood construction. Managers inspect hanger nails, bolt placement, and bearing lengths before covering. The correct fastener in the correct hole is structural work, not hardware trivia.</p>"
    },
    {
      "heading": "Grain, moisture, and duration",
      "html": "<p>Wood is strong along the grain and weak across it; loads applied perpendicular to grain crush fibers at bearings. Moisture reduces strength and stiffness, and long-duration loads creep more than short ones. Design values account for these effects through adjustment factors.</p>\n<p>Field implications are direct: bearing areas must be full, wet lumber behaves differently, and permanent storage loads differ from brief construction loads. Managers keep structural wood dry and report crushed bearing or split members for engineering review.</p>"
    },
    {
      "heading": "Inspection points",
      "html": "<p>Framing inspection checks member sizes, spacing, spans, bearing, bracing, and connections. Wall bracing and diaphragm nailing resist wind and seismic loads and are verified before sheathing covers them. Truss bracing follows the truss drawings, not habit.</p>\n<p>Managers schedule framing inspection before insulation and drywall hide the system. Photographs of connections and bracing support the record. Corrections in open framing cost minutes; corrections behind finishes cost demolition.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "stud",
      "def": "a vertical wall framing member"
    },
    {
      "term": "joist",
      "def": "a horizontal member supporting a floor or ceiling"
    },
    {
      "term": "rafter",
      "def": "a sloped member supporting a pitched roof"
    },
    {
      "term": "diaphragm",
      "def": "a sheathed plane resisting lateral loads"
    },
    {
      "term": "hanger",
      "def": "a metal connector supporting a joist end"
    },
    {
      "term": "bearing",
      "def": "the contact length where a member rests on support"
    }
  ],
  "video": {
    "title": "House Framing Basics: Types, Terms & Components",
    "embedUrl": "https://www.youtube.com/embed/QuUcP0gNHoU",
    "note": "Watch wood framing assembled, then trace the load path from roof to foundation.",
    "more": [
      {
        "title": "Wood Framing Basics — Carpentry 101",
        "embedUrl": "https://www.youtube.com/embed/09PUheqVX9A",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "How To Install Roof Trusses — Beginners Guide",
        "embedUrl": "https://www.youtube.com/embed/ZnZUZ8Yp9MA",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Joists at 16 in. spacing cross a 20 ft wide floor. How many joists including both edges?</p>",
      "solution": "<p><strong>Answer:</strong> Width: 240 in. Spaces: 240 ÷ 16 = 15. Joists: 15 + 1 = <strong>16 joists</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> A joist carries 50 psf over a tributary width of 16 in. (1.333 ft). Compute line load.</p>",
      "solution": "<p><strong>Answer:</strong> 50 × 1.333 ≈ <strong>66.7 lb/ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A joist spans 12 ft with uniform load 66.7 lb/ft. Compute maximum moment.</p>",
      "solution": "<p><strong>Answer:</strong> M = wL²/8 = 66.7 × 144 ÷ 8 ≈ <strong>1,200 lb-ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A hanger requires 10 nails; the crew installed 6. What percent of specified nails is missing?</p>",
      "solution": "<p><strong>Answer:</strong> Missing: 4. Percent: 4 ÷ 10 × 100 = <strong>40%</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> A joist reaction of 800 lb bears on 1.5 in. width × 3 in. length. Compute bearing stress.</p>",
      "solution": "<p><strong>Answer:</strong> Area: 4.5 sq in. Stress: 800 ÷ 4.5 ≈ <strong>178 psi</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Explain in three sentences why ceiling joists tie rafter feet.</p>",
      "solution": "<p><strong>Answer:</strong> Rafters push outward at walls under roof load. Ceiling joists tie the rafter feet together, resisting that thrust. Without ties, walls spread and the roof sags.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Joists at 24 in. spacing across 24 ft need how many joists including edges?",
      "choices": [
        "13",
        "12",
        "24",
        "25"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 288 ÷ 24 = 12 spaces; 12 + 1 = 13 joists."
    },
    {
      "q": "A diaphragm in wood framing resists what?",
      "choices": [
        "Gravity only",
        "Lateral loads in its plane",
        "Moisture",
        "Fire"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Sheathed diaphragms transfer wind and seismic loads to walls."
    },
    {
      "q": "50 psf on 2 ft tributary width gives what line load?",
      "choices": [
        "25 lb/ft",
        "52 lb/ft",
        "100 lb/ft",
        "200 lb/ft"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 50 × 2 = 100 lb/ft."
    },
    {
      "q": "Missing hanger nails cause what?",
      "choices": [
        "No effect",
        "Better drainage",
        "Higher strength",
        "Reduced connection capacity"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Hanger capacity depends on every specified nail being installed."
    },
    {
      "q": "Wood is weakest in which direction?",
      "choices": [
        "Across (perpendicular to) the grain",
        "Along the grain",
        "At 45 degrees",
        "In tension only"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Cross-grain bearing crushes fibers at far lower stress."
    },
    {
      "q": "Moment for w = 100 lb/ft, L = 10 ft is what?",
      "choices": [
        "250 lb-ft",
        "1,250 lb-ft",
        "500 lb-ft",
        "1,000 lb-ft"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 100 × 100 ÷ 8 = 1,250 lb-ft."
    },
    {
      "q": "Bearing 1,200 lb on 6 sq in. gives what stress?",
      "choices": [
        "100 psi",
        "400 psi",
        "200 psi",
        "600 psi"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 1,200 ÷ 6 = 200 psi."
    },
    {
      "q": "Platform framing builds how?",
      "choices": [
        "Roof first",
        "Walls only",
        "Foundation last",
        "Floor by floor, each level a platform"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Each floor platform supports the walls and framing above it."
    }
  ],
  "studyGuide": "<h3>Wood Structural Systems — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Wood systems frame with studs, joists, rafters or trusses, and sheathing diaphragms, with load paths running continuously to the foundation. Span tables tie member size to species, grade, and spacing. Connections — hangers fully nailed, bolts correctly placed, full bearing — fail more often than members. Grain direction, moisture, and load duration adjust wood strength, and framing inspection verifies the system before finishes hide it.</p>\n<p><strong>Self-check:</strong> Explain each key term in plain words and work one assignment problem without looking. If you can do both, you have this module.</p>"
};
