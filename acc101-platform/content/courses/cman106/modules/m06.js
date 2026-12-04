// cman106 - Module 6: Deflection & Serviceability
module.exports = {
  "number": 6,
  "slug": "deflection-and-serviceability",
  "title": "Deflection & Serviceability",
  "estTime": "3-4 hours",
  "objectives": [
    "Explain deflection and why limits exist beyond strength.",
    "State common deflection limits in plain terms.",
    "Explain how span, load, and stiffness affect deflection.",
    "Describe vibration, cracking, and ponding as serviceability issues.",
    "Explain camber and why beams are built with upward curve."
  ],
  "sections": [
    {
      "heading": "Deflection: bending you can measure",
      "html": "<p>Deflection is how far a member moves under load, usually downward at midspan. All beams deflect; the question is how much is acceptable. Excess deflection cracks finishes, binds doors, ponds water, and alarms occupants even when strength is adequate.</p>\n<p>Deflection limits are commonly expressed as span divided by a number, such as L/360 for floors. A 20 ft floor span (240 in.) at L/360 may deflect 240 ÷ 360 = 0.67 in. Managers use the ratio to judge whether reported sag is within design expectations.</p>"
    },
    {
      "heading": "What controls deflection",
      "html": "<p>Deflection grows with load and dramatically with span — for uniform load it follows span to the fourth power. It shrinks with stiffness: deeper members deflect far less because depth raises the moment of inertia rapidly. Doubling depth cuts deflection roughly eightfold for a rectangular section.</p>\n<p>The span effect explains floor complaints. A joist span stretched a few feet beyond design deflects far more than intuition suggests. Managers treat span changes and added loads as serviceability questions for the engineer, not carpentry adjustments.</p>"
    },
    {
      "heading": "Vibration and feel",
      "html": "<p>Floors can meet deflection limits yet feel bouncy if vibration is poorly damped. Footfalls excite floors; light, long-span floors respond more. Gymnasiums, dance floors, and sensitive equipment areas need vibration checks beyond static deflection.</p>\n<p>Managers field vibration complaints with facts: span, framing, loads, and where the motion is felt. Adding mass, stiffness, or damping are engineering remedies. Blocking and bridging installed as drawn help floors share loads and feel solid.</p>"
    },
    {
      "heading": "Cracking, ponding, and drainage",
      "html": "<p>Deflection interacts with water. A roof that deflects under rain load ponds more water, which adds load, which adds deflection — a feedback loop that can overload flat roofs. Scuppers, drains, and tapered insulation exist to break the loop.</p>\n<p>Cracks in finishes often trace to deflection of supporting members rather than material defects. Managers investigate patterns: cracks at midspan of long spans suggest movement. Documenting crack locations against framing plans guides the engineer's diagnosis.</p>"
    },
    {
      "heading": "Camber: building in the correction",
      "html": "<p>Camber is a deliberate upward curve built into beams and joists so that under dead load they settle toward level. Steel joists and glulam beams are commonly cambered. Camber does not add strength; it manages geometry so floors and roofs sit at intended elevations.</p>\n<p>Managers verify camber orientation during erection — a cambered member installed upside down doubles the sag. Ponding checks after roofing confirm drainage works with real deflections. Serviceability is verified in the field, not assumed from drawings.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "deflection",
      "def": "displacement of a member under load"
    },
    {
      "term": "serviceability",
      "def": "performance in use: deflection, vibration, cracking, drainage"
    },
    {
      "term": "camber",
      "def": "a built-in upward curve offsetting load deflection"
    },
    {
      "term": "moment of inertia",
      "def": "a section property measuring bending stiffness efficiency"
    },
    {
      "term": "ponding",
      "def": "water accumulating on a roof from deflection or poor drainage"
    },
    {
      "term": "L/360",
      "def": "a deflection limit of span divided by 360"
    }
  ],
  "video": {
    "title": "Understanding Shear Force and Bending Moment Diagrams",
    "embedUrl": "https://www.youtube.com/embed/C-FEVzI8oe8",
    "note": "Watch deflection discussed with bending, then compute an L/360 limit for a real span.",
    "more": [
      {
        "title": "An Introduction to Stress and Strain",
        "embedUrl": "https://www.youtube.com/embed/aQf6Q8t1FQE",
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
      "prompt": "<p><strong>Problem 1.</strong> A floor span is 24 ft. Compute the L/360 deflection limit in inches.</p>",
      "solution": "<p><strong>Answer:</strong> Span: 24 × 12 = 288 in. Limit: 288 ÷ 360 = <strong>0.80 in.</strong></p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> A beam deflects 0.5 in. on a 20 ft span. Express deflection as span divided by a number.</p>",
      "solution": "<p><strong>Answer:</strong> Span: 240 in. 240 ÷ 0.5 = 480, so deflection is <strong>L/480</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Span increases from 10 ft to 20 ft under uniform load. Deflection multiplies by what factor (span to the fourth power)?</p>",
      "solution": "<p><strong>Answer:</strong> (20/10)⁴ = <strong>16 times</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A roof span of 30 ft has an L/240 limit. Compute allowed deflection in inches.</p>",
      "solution": "<p><strong>Answer:</strong> 360 ÷ 240 = <strong>1.50 in.</strong></p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Explain in three sentences how ponding can overload a flat roof.</p>",
      "solution": "<p><strong>Answer:</strong> Deflection collects rainwater in low areas. The ponded water adds load, increasing deflection further. The cycle can grow until drains or structure intervene.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> A cambered joist has 0.75 in. camber and deflects 0.75 in. under dead load. What is its net position?</p>",
      "solution": "<p><strong>Answer:</strong> 0.75 − 0.75 = <strong>0 in.</strong> — level under dead load, as intended.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Deflection limits are commonly expressed as what?",
      "choices": [
        "Span divided by a number",
        "Load per foot",
        "Stress ratio",
        "Weight limit"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Limits like L/360 relate allowed movement to span."
    },
    {
      "q": "Span 18 ft at L/360 allows what deflection?",
      "choices": [
        "0.36 in.",
        "0.60 in.",
        "1.80 in.",
        "3.60 in."
      ],
      "answer": 1,
      "explanation": "Correct: (b). 216 ÷ 360 = 0.60 in."
    },
    {
      "q": "Deflection 0.4 in. on a 16 ft span equals what ratio?",
      "choices": [
        "L/192",
        "L/240",
        "L/480",
        "L/640"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 192 ÷ 0.4 = 480, so L/480."
    },
    {
      "q": "Under uniform load, deflection grows with span to what power?",
      "choices": [
        "First",
        "Second",
        "Third",
        "Fourth"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Uniform-load deflection follows L⁴, making span increases severe."
    },
    {
      "q": "Camber is installed to do what?",
      "choices": [
        "Offset dead-load deflection toward level",
        "Add strength",
        "Reduce span",
        "Replace bracing"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Camber pre-curves members upward so loads bring them level."
    },
    {
      "q": "Span 36 ft at L/240 allows what deflection?",
      "choices": [
        "0.9 in.",
        "1.8 in.",
        "1.2 in.",
        "3.6 in."
      ],
      "answer": 1,
      "explanation": "Correct: (b). 432 ÷ 240 = 1.8 in."
    },
    {
      "q": "A bouncy floor with adequate strength has what kind of problem?",
      "choices": [
        "Strength",
        "Foundation",
        "Serviceability (vibration)",
        "Fire"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Vibration and feel are serviceability issues beyond strength."
    },
    {
      "q": "Installing a cambered joist upside down does what?",
      "choices": [
        "Improves drainage",
        "Adds camber",
        "No effect",
        "Doubles effective sag"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Reversed camber adds to deflection instead of offsetting it."
    }
  ],
  "studyGuide": "<h3>Deflection & Serviceability — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Deflection limits like L/360 keep floors and roofs usable, not just unbroken. Deflection follows span to the fourth power under uniform load and drops sharply with member depth. Vibration, finish cracking, and ponding are serviceability failures managers diagnose with span and framing facts. Camber pre-curves members toward level — installed the right way up.</p>\n<p><strong>Self-check:</strong> Explain each key term in plain words and work one assignment problem without looking. If you can do both, you have this module.</p>"
};
