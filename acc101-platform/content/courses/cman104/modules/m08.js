// cman104 - Module 8: Soil Origin & Classification
module.exports = {
  "number": 8,
  "slug": "soil-origin-and-classification",
  "title": "Soil Origin & Classification",
  "estTime": "3-4 hours",
  "objectives": [
    "Explain how soils form and why origin affects behavior.",
    "Distinguish gravel, sand, silt, and clay by particle size and behavior.",
    "Describe the Unified Soil Classification System in plain terms.",
    "Explain plasticity and the Atterberg limits conceptually.",
    "Describe what a geotechnical report tells a manager."
  ],
  "sections": [
    {
      "heading": "Where soil comes from",
      "html": "<p>Soil forms as rock weathers into smaller particles and is moved by water, wind, ice, or gravity. Residual soils stay where the rock broke down; transported soils were carried and deposited elsewhere. Origin shapes particle size, layering, and drainage, which is why two sites a mile apart can behave very differently.</p>\n<p>Organic soils form from decayed plant material and are weak and compressible. Fill soils are placed by people and vary wildly in quality. A manager's first soil question is always: what is actually down there, and how do we know?</p>"
    },
    {
      "heading": "Particle sizes: gravel to clay",
      "html": "<p>Soils are grouped by particle size. Gravel and sand are coarse-grained: visible particles that drain freely and gain strength from friction. Silt and clay are fine-grained: silt feels smooth and drains slowly, while clay particles are tiny, plate-like, and stick together when wet.</p>\n<p>Behavior follows size. Sands compact well and settle quickly; clays compress slowly, swell and shrink with moisture, and can settle for years. Mixtures are common, so classification names both the main material and the fines that influence it.</p>"
    },
    {
      "heading": "Classification systems",
      "html": "<p>The Unified Soil Classification System (USCS) groups soils by grain size and plasticity using letter symbols such as GW for well-graded gravel or CL for lean clay. Highway work often uses the AASHTO system, which ranks soils for road support. Both systems exist so engineers can predict behavior from simple tests.</p>\n<p>Classification is a prediction tool, not a guarantee. Two soils with the same symbol can still differ in strength and moisture. Managers use classification to understand the geotechnical report and to sanity-check excavation behavior, compaction effort, and foundation choices.</p>"
    },
    {
      "heading": "Plasticity and water",
      "html": "<p>Fine-grained soils change consistency with water content: hard when dry, plastic in a middle range, and liquid when very wet. The Atterberg limits mark those transitions — liquid limit, plastic limit, and the plasticity index between them. A high plasticity index warns of large volume change and difficult compaction.</p>\n<p>Water is the manager's constant soil concern. Wet clay loses strength and sticks to equipment; dry clay is hard to compact. Rain during earthwork can turn a workable site into a pumping, rutting problem in hours, which is why drainage and weather planning belong in every earthwork plan.</p>"
    },
    {
      "heading": "The geotechnical report",
      "html": "<p>A geotechnical report records borings, groundwater, laboratory tests, and foundation recommendations. It tells the manager bearing values, settlement expectations, excavation concerns, and whether fill or deep foundations are advised. The report is based on samples at specific locations, so conditions between borings are inferred.</p>\n<p>Managers read the report before bidding and again before mobilizing. If excavation reveals soil unlike the report — soft pockets, buried debris, high water — work should pause for the geotechnical engineer. Building on surprises is how small soil problems become structural ones.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "residual soil",
      "def": "soil formed in place by weathering of underlying rock"
    },
    {
      "term": "USCS",
      "def": "Unified Soil Classification System based on grain size and plasticity"
    },
    {
      "term": "plasticity index",
      "def": "the moisture range over which a soil behaves plastically"
    },
    {
      "term": "Atterberg limits",
      "def": "moisture contents marking consistency changes in fine soils"
    },
    {
      "term": "bearing value",
      "def": "the soil pressure a foundation may safely apply"
    },
    {
      "term": "geotechnical report",
      "def": "the engineer's record of borings, tests, and foundation advice"
    }
  ],
  "video": {
    "title": "Soil Testing for New Home Foundation",
    "embedUrl": "https://www.youtube.com/embed/OtLgLtV07WM",
    "note": "Watch how soil is sampled and described in the field, then match each observation to the classification ideas in the reading.",
    "more": [
      {
        "title": "Classifying Soil Texture Using the Mason Jar Soil Test",
        "embedUrl": "https://www.youtube.com/embed/PJSNn3fl5kg",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "Dirt Types & Their Influence on Grading",
        "embedUrl": "https://www.youtube.com/embed/ROwDMXUFcn4",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> A soil sample weighs 120 lb wet and 100 lb dry. Compute its moisture content as a percent of dry weight.</p>",
      "solution": "<p><strong>Answer:</strong> Water weight: 120 − 100 = 20 lb. Moisture content: 20 ÷ 100 × 100 = <strong>20%</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> A sample has a liquid limit of 45 and a plastic limit of 20. Compute the plasticity index.</p>",
      "solution": "<p><strong>Answer:</strong> PI = 45 − 20 = <strong>25</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Classify in words: a soil that is mostly sand with some clay fines. What behavior should a manager expect?</p>",
      "solution": "<p><strong>Answer:</strong> It is a <strong>clayey sand</strong>. Expect sand-like drainage reduced by clay fines, with more moisture sensitivity and compaction care than clean sand.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Borings are spaced 100 ft apart along a 400 ft building line, including both ends. How many borings is that?</p>",
      "solution": "<p><strong>Answer:</strong> Intervals: 400 ÷ 100 = 4. Borings: 4 + 1 = <strong>5 borings</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Explain in three sentences why clay settles slowly under load.</p>",
      "solution": "<p><strong>Answer:</strong> Clay particles are tiny and water escapes slowly from between them. Load squeezes water out gradually, so compression continues over time. Settlement can therefore continue long after construction ends.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> A 50 lb dry sample contains 15 lb of gravel-sized particles. What percent is gravel?</p>",
      "solution": "<p><strong>Answer:</strong> 15 ÷ 50 × 100 = <strong>30%</strong>.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Clay differs from sand mainly because clay particles do what?",
      "choices": [
        "Are tiny, plate-like, and cohesive when wet",
        "Drain freely",
        "Are always stronger",
        "Never settle"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Clay's tiny plate-like particles stick together and change volume with moisture."
    },
    {
      "q": "Moisture content: wet 132 lb, dry 110 lb. The moisture content is what?",
      "choices": [
        "15%",
        "20%",
        "22%",
        "25%"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Water = 22 lb; 22 ÷ 110 × 100 = 20%."
    },
    {
      "q": "Plasticity index equals what?",
      "choices": [
        "Liquid limit + plastic limit",
        "Plastic limit − liquid limit",
        "Liquid limit − plastic limit",
        "Dry weight ÷ wet weight"
      ],
      "answer": 2,
      "explanation": "Correct: (c). PI is the liquid limit minus the plastic limit."
    },
    {
      "q": "In USCS symbols, CL indicates what?",
      "choices": [
        "Clean gravel",
        "Coarse sand",
        "Crushed limestone",
        "Lean clay"
      ],
      "answer": 3,
      "explanation": "Correct: (d). C stands for clay and L for low plasticity: lean clay."
    },
    {
      "q": "Organic soils are generally considered what for foundations?",
      "choices": [
        "Weak and compressible",
        "Excellent",
        "Equal to rock",
        "Good when wet"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Organic soils compress and decay, making them poor foundation material."
    },
    {
      "q": "A sample is 40% gravel by weight. In a 200 lb sample, gravel weighs what?",
      "choices": [
        "40 lb",
        "80 lb",
        "60 lb",
        "100 lb"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 200 × 0.40 = 80 lb."
    },
    {
      "q": "What does a geotechnical report mainly provide?",
      "choices": [
        "Paint colors",
        "Crew schedules",
        "Borings, tests, and foundation recommendations",
        "Material prices"
      ],
      "answer": 2,
      "explanation": "Correct: (c). The report documents subsurface findings and engineering recommendations."
    },
    {
      "q": "High plasticity index warns a manager about what?",
      "choices": [
        "Fast drainage",
        "High strength",
        "No moisture effect",
        "Large volume change and difficult compaction"
      ],
      "answer": 3,
      "explanation": "Correct: (d). High PI soils change volume greatly with moisture and compact poorly outside a narrow range."
    }
  ],
  "studyGuide": "<h3>Soil Origin & Classification — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Soils form by weathering and transport, and origin shapes behavior. Gravel and sand are coarse and free-draining; silt and clay are fine, with clay swelling, shrinking, and settling slowly. The USCS classifies soils by grain size and plasticity, and the Atterberg limits describe how fine soils change with moisture. Geotechnical reports turn borings and tests into foundation advice — and surprises in excavation should pause work for the engineer.</p>\n<p><strong>Self-check:</strong> Explain each key term in plain words and work one assignment problem without looking. If you can do both, you have this module.</p>"
};
