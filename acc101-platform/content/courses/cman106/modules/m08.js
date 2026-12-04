// cman106 - Module 8: Trusses & Open-Web Joists
module.exports = {
  "number": 8,
  "slug": "trusses-and-open-web-joists",
  "title": "Trusses & Open-Web Joists",
  "estTime": "3-4 hours",
  "objectives": [
    "Explain how trusses carry loads through axial member forces.",
    "Distinguish chords, webs, tension, and compression members.",
    "Describe method of joints and method of sections conceptually.",
    "Explain open-web joist bearing, bridging, and handling rules.",
    "Describe truss damage and alteration rules for managers."
  ],
  "sections": [
    {
      "heading": "How trusses work",
      "html": "<p>A truss is a framework of triangles. Loads applied at joints travel through members as pure tension or compression, letting long spans carry loads with little material. Top chords typically compress, bottom chords tension, and web members alternate depending on truss type and load position.</p>\n<p>Triangulation is the secret: triangles do not change shape without changing member lengths. Rectangular panels rack; triangulated panels hold. Managers see trusses as systems — removing or cutting one member breaks the geometry that makes the system work.</p>"
    },
    {
      "heading": "Members and joints",
      "html": "<p>Chords are the top and bottom horizontal members; webs connect them diagonally and vertically. Joints join members with gusset plates, bolts, or welds. Loads should arrive at joints; loads applied mid-member bend members never designed for bending.</p>\n<p>Hanging equipment from a single chord between joints is a classic field error. Managers route added loads to panel points with engineer approval. Joist and truss shop drawings show exactly where loads may land.</p>"
    },
    {
      "heading": "Analyzing truss forces",
      "html": "<p>The method of joints balances forces at one joint at a time using equilibrium. The method of sections cuts the truss and balances one side. Both rest on the same equilibrium rules from Module 1. Managers need the concept: member forces are computable, and they change when loads move.</p>\n<p>Force patterns explain truss shapes. Parallel-chord trusses deepen where moment is high; pitched trusses follow roof slopes. Recognizing tension members (bottom chords, many diagonals) tells managers which members fail by yielding and which by buckling.</p>"
    },
    {
      "heading": "Open-web steel joists",
      "html": "<p>Open-web joists are standardized trusses for floors and roofs, identified by depth and chord sizes. They bear on walls or beams with specified bearing lengths and are bridged to keep them upright and share loads. Deck fastening braces top chords once installed.</p>\n<p>Joists are fragile until bridged and decked. Bundles are handled to prevent chord damage, and erection follows bridging requirements before loads are applied. Managers enforce handling rules because a bent chord is a capacity loss, not a cosmetic flaw.</p>"
    },
    {
      "heading": "Damage and alteration rules",
      "html": "<p>Trusses must never be cut, notched, or drilled in the field without engineering approval. Damaged members are reported, not straightened by guesswork. Added loads — rooftop units, hanging conveyors — require analysis of the whole truss, not just the member touched.</p>\n<p>Managers photograph truss damage and tag affected areas. Temporary shoring may be needed before assessment. The rule is simple: trusses are engineered systems, and every alteration is an engineering decision.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "chord",
      "def": "the top or bottom main member of a truss"
    },
    {
      "term": "web member",
      "def": "a diagonal or vertical member connecting truss chords"
    },
    {
      "term": "panel point",
      "def": "a joint where truss members meet"
    },
    {
      "term": "method of joints",
      "def": "truss analysis balancing forces joint by joint"
    },
    {
      "term": "method of sections",
      "def": "truss analysis balancing one cut portion of a truss"
    },
    {
      "term": "bridging",
      "def": "bracing that keeps joists upright and shares loads"
    }
  ],
  "video": {
    "title": "How To Install Roof Trusses — Beginners Guide",
    "embedUrl": "https://www.youtube.com/embed/ZnZUZ8Yp9MA",
    "note": "Watch trusses being set and braced, then identify chords, webs, and panel points.",
    "more": [
      {
        "title": "5.3 The Method of Joints - Video Lecture - JPM",
        "embedUrl": "https://www.youtube.com/embed/B8SEG7xPI-o",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "House Framing Basics: Types, Terms & Components",
        "embedUrl": "https://www.youtube.com/embed/QuUcP0gNHoU",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> A truss spans 40 ft with panel points every 5 ft. How many panels are there?</p>",
      "solution": "<p><strong>Answer:</strong> 40 ÷ 5 = <strong>8 panels</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> A truss carries a uniform load of 200 lb/ft over 30 ft. Compute total load and each reaction (simple span).</p>",
      "solution": "<p><strong>Answer:</strong> Total: 200 × 30 = 6,000 lb. Each reaction: 6,000 ÷ 2 = <strong>3,000 lb</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> At a joint, vertical forces: a 1,000 lb downward load and a diagonal member at 45° must balance vertically. Compute diagonal force magnitude. Use sin 45° ≈ 0.707.</p>",
      "solution": "<p><strong>Answer:</strong> Diagonal vertical component = F × 0.707 = 1,000, so F = 1,000 ÷ 0.707 ≈ <strong>1,414 lb</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Joists span 24 ft at 2 ft spacing across a 48 ft wide bay. How many joists are needed including both edges?</p>",
      "solution": "<p><strong>Answer:</strong> Spaces: 48 ÷ 2 = 24. Joists: 24 + 1 = <strong>25 joists</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Explain in three sentences why loads belong at panel points.</p>",
      "solution": "<p><strong>Answer:</strong> Truss members are designed for axial force only. A load between joints bends the member, adding stress it was not designed for. Panel-point loading keeps forces axial as analyzed.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> A bottom chord carries 30 kips tension on 3 sq in. Compute tensile stress.</p>",
      "solution": "<p><strong>Answer:</strong> 30,000 ÷ 3 = <strong>10,000 psi</strong>.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Truss members primarily carry what kind of force?",
      "choices": [
        "Axial tension or compression",
        "Bending",
        "Torsion",
        "Shear only"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Triangulated members work axially when loads land at joints."
    },
    {
      "q": "Bottom chords of a simple roof truss typically carry what?",
      "choices": [
        "Compression",
        "Tension",
        "No force",
        "Moment"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Sagging bending puts bottom chords in tension."
    },
    {
      "q": "A 60 ft truss with 6 ft panels has how many panels?",
      "choices": [
        "6",
        "12",
        "10",
        "60"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 60 ÷ 6 = 10 panels."
    },
    {
      "q": "Uniform 300 lb/ft over 40 ft: each reaction is what?",
      "choices": [
        "3,000 lb",
        "12,000 lb",
        "24,000 lb",
        "6,000 lb"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Total 12,000 lb; half is 6,000 lb per support."
    },
    {
      "q": "Diagonal at 45° balancing 2,000 lb vertical carries about what force? (sin 45° ≈ 0.707)",
      "choices": [
        "2,828 lb",
        "1,414 lb",
        "2,000 lb",
        "4,000 lb"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 2,000 ÷ 0.707 ≈ 2,828 lb."
    },
    {
      "q": "Joist bridging serves to do what?",
      "choices": [
        "Add load",
        "Keep joists upright and share loads",
        "Replace deck",
        "Shorten spans"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Bridging stabilizes joists and distributes concentrated loads."
    },
    {
      "q": "Cutting a truss web member in the field is what?",
      "choices": [
        "Routine",
        "Required for ducts",
        "Prohibited without engineering approval",
        "Harmless"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Truss alterations are engineering decisions; cutting breaks the load path."
    },
    {
      "q": "Tension 45 kips on 3 sq in. gives what stress?",
      "choices": [
        "10 ksi",
        "20 ksi",
        "45 ksi",
        "15 ksi"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 45 ÷ 3 = 15 ksi."
    }
  ],
  "studyGuide": "<h3>Trusses & Open-Web Joists — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Trusses use triangulation to carry loads as axial tension and compression in chords and webs. Loads belong at panel points; mid-member loads bend members never designed for it. Joints and sections methods apply equilibrium to find member forces. Open-web joists need bearing, bridging, and careful handling, and no truss member is ever cut without engineering approval.</p>\n<p><strong>Self-check:</strong> Explain each key term in plain words and work one assignment problem without looking. If you can do both, you have this module.</p>"
};
