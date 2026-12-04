// cman106 - Module 11: Concrete Structural Systems
module.exports = {
  "number": 11,
  "slug": "concrete-structural-systems",
  "title": "Concrete Structural Systems",
  "estTime": "3-4 hours",
  "objectives": [
    "Explain reinforced concrete: why steel is added and where.",
    "Describe one-way and two-way slab behavior in plain terms.",
    "Explain columns, walls, and frames in concrete buildings.",
    "Describe post-tensioning conceptually and its field cautions.",
    "Explain cover, curing, and cracking control for durability."
  ],
  "sections": [
    {
      "heading": "Reinforced concrete teamwork",
      "html": "<p>Concrete is strong in compression and weak in tension; steel bars supply the tension strength. In a beam, bars near the bottom carry tension from bending while concrete above carries compression. Bond between steel and concrete makes them act together.</p>\n<p>Bar placement is therefore structural, not approximate. Bars too high in a slab or too low in a beam lose the lever arm the design counted on. Managers verify bar position, cover, laps, and supports before every pour.</p>"
    },
    {
      "heading": "Slabs: one-way and two-way",
      "html": "<p>One-way slabs span mainly in one direction between supports, with main reinforcement running that way. Two-way slabs span in both directions, sharing load between intersecting reinforcement. Flat plates carry loads directly to columns, where punching shear around columns needs careful detailing.</p>\n<p>Slab thickness controls deflection and vibration as much as strength. Managers watch reshoring and construction loads on young slabs, because flat plates are sensitive to early overloading. Cracks radiating from columns deserve prompt engineering attention.</p>"
    },
    {
      "heading": "Columns, walls, and frames",
      "html": "<p>Concrete columns carry axial load with spiral or tie reinforcement confining the concrete. Shear walls resist lateral loads as vertical cantilevers. Frames of beams and columns resist loads through rigid joints cast monolithically. Continuity is concrete's gift: cast together, members share loads as one system.</p>\n<p>Continuity also means changes propagate. Cutting a concrete beam or wall alters load paths beyond the cut. Managers route every coring and cutting request through engineering, with scanning to locate reinforcement before drilling.</p>"
    },
    {
      "heading": "Post-tensioning in plain terms",
      "html": "<p>Post-tensioned concrete uses high-strength steel tendons tensioned after the concrete hardens, squeezing the member into compression. The squeeze counters tension from loads, allowing longer spans and thinner slabs. Tendons run in ducts or sheathing with anchors at ends.</p>\n<p>Field cautions are serious: tendons store enormous energy, and cutting one can be violent. Managers enforce no-cut zones, tendon location records, and stressing inspection. Post-tensioned slabs are never cored without locating tendons first.</p>"
    },
    {
      "heading": "Cover, curing, and durability",
      "html": "<p>Concrete cover protects reinforcement from corrosion and fire. Curing keeps moisture in young concrete so strength and durability develop. Crack control through reinforcement spacing, joints, and curing limits water entry. Durability is designed and then either delivered or lost in the field.</p>\n<p>Managers verify cover with chairs and spacers, start curing immediately, and protect fresh concrete from freezing and rapid drying. Honeycombing, low cover, and skipped curing are durability defects that shorten service life invisibly.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "reinforced concrete",
      "def": "concrete with embedded steel bars carrying tension"
    },
    {
      "term": "cover",
      "def": "concrete thickness protecting reinforcement"
    },
    {
      "term": "two-way slab",
      "def": "a slab spanning and reinforced in both directions"
    },
    {
      "term": "punching shear",
      "def": "failure mode where a column pushes through a slab"
    },
    {
      "term": "post-tensioning",
      "def": "tensioning steel tendons after concrete hardens to compress members"
    },
    {
      "term": "shear wall",
      "def": "a concrete wall resisting lateral loads"
    }
  ],
  "video": {
    "title": "Reinforced Concrete Frame",
    "embedUrl": "https://www.youtube.com/embed/JVJSAiaFCpk",
    "note": "Watch a reinforced concrete frame explained, then locate tension steel in each member.",
    "more": [
      {
        "title": "Rebar Tying Methods | How To Tie Rebar | Reinforcement Ties",
        "embedUrl": "https://www.youtube.com/embed/uLoJLm8rqHw",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "How to Prep, Form & Pour a Concrete Slab for beginners — Start to Finish",
        "embedUrl": "https://www.youtube.com/embed/3vz7s0COJV0",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> A slab 20 ft × 30 ft × 6 in. thick: compute concrete volume in CY.</p>",
      "solution": "<p><strong>Answer:</strong> 20 × 30 × 0.5 = 300 cu ft. 300 ÷ 27 = <strong>11.1 CY</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Bars at 12 in. spacing cross a 15 ft slab width. How many bars including edges?</p>",
      "solution": "<p><strong>Answer:</strong> 180 ÷ 12 = 15 spaces; 15 + 1 = <strong>16 bars</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A column 16 in. × 16 in. carries 256 kips. Compute average compressive stress.</p>",
      "solution": "<p><strong>Answer:</strong> Area: 256 sq in. Stress: 256,000 ÷ 256 = <strong>1,000 psi</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Required cover is 1.5 in.; bars sit on 1.0 in. chairs. How much cover is missing?</p>",
      "solution": "<p><strong>Answer:</strong> 1.5 − 1.0 = <strong>0.5 in.</strong> short.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Explain in three sentences why tendons must be located before coring a post-tensioned slab.</p>",
      "solution": "<p><strong>Answer:</strong> Tendons carry high tension and store energy. Cutting one can release force violently and destroy slab capacity. Scanning locates tendons so cores avoid them.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> A beam 12 in. wide × 24 in. deep × 20 ft long: compute CY.</p>",
      "solution": "<p><strong>Answer:</strong> 1 × 2 × 20 = 40 cu ft. 40 ÷ 27 = <strong>1.48 CY</strong>.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Steel bars in a concrete beam primarily carry what?",
      "choices": [
        "Tension",
        "Compression",
        "Shear only",
        "Dead load only"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Concrete carries compression; bars carry the tension concrete cannot."
    },
    {
      "q": "Slab 10 ft × 10 ft × 6 in. needs how many CY?",
      "choices": [
        "3.7 CY",
        "1.85 CY",
        "5 CY",
        "18.5 CY"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 10 × 10 × 0.5 = 50 cu ft; 50 ÷ 27 = 1.85 CY."
    },
    {
      "q": "Concrete cover protects reinforcement from what?",
      "choices": [
        "Sunlight",
        "Vibration",
        "Corrosion and fire",
        "Paint"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Cover shields steel from moisture-driven corrosion and heat."
    },
    {
      "q": "Bars every 8 in. across 16 ft, including edges: how many?",
      "choices": [
        "24",
        "32",
        "48",
        "25"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 192 ÷ 8 = 24 spaces; 24 + 1 = 25 bars."
    },
    {
      "q": "Punching shear concerns which location?",
      "choices": [
        "Around columns in flat slabs",
        "Midspan",
        "Beam ends",
        "Footings only"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Columns can punch through flat plates without proper detailing."
    },
    {
      "q": "Post-tensioning improves slabs by doing what?",
      "choices": [
        "Adding weight",
        "Squeezing concrete into compression",
        "Removing steel",
        "Increasing thickness"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Tensioned tendons precompress concrete against load tension."
    },
    {
      "q": "Column 12 in. × 12 in. carrying 144 kips: average stress is what?",
      "choices": [
        "500 psi",
        "1,440 psi",
        "1,000 psi",
        "12,000 psi"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 144,000 ÷ 144 = 1,000 psi."
    },
    {
      "q": "Curing concrete mainly ensures what?",
      "choices": [
        "Color",
        "Faster stripping",
        "Less cover",
        "Strength and durability development"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Moist curing lets hydration continue to full strength."
    }
  ],
  "studyGuide": "<h3>Concrete Structural Systems — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Reinforced concrete pairs concrete's compression strength with steel's tension strength, bonded into one system. Slabs span one or two ways, flat plates demand punching-shear care at columns, and shear walls resist lateral loads. Post-tensioning squeezes members for longer spans and demands strict no-cut discipline. Cover, curing, and bar placement decide whether designed durability is actually delivered.</p>\n<p><strong>Self-check:</strong> Explain each key term in plain words and work one assignment problem without looking. If you can do both, you have this module.</p>"
};
