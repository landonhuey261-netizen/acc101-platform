// cman106 - Module 2: Loads on Structures
module.exports = {
  "number": 2,
  "slug": "loads-on-structures",
  "title": "Loads on Structures",
  "estTime": "3-4 hours",
  "objectives": [
    "Name dead, live, wind, snow, seismic, and construction loads.",
    "Distinguish point, uniform, and triangular distributed loads.",
    "Compute total load from a uniform load and its length.",
    "Explain load combinations and why engineers do not simply add maxima.",
    "Describe construction loads managers control daily."
  ],
  "sections": [
    {
      "heading": "Dead and live loads",
      "html": "<p>Dead load is the weight of the structure itself and permanent attachments: framing, floors, roofing, fixed equipment. Live load is movable or temporary: people, furniture, stored goods, vehicles. Codes assign live loads by occupancy, because a library stack room loads a floor differently than an office.</p>\n<p>Managers meet live load as storage decisions. Material stacked on a floor is live load the structure must carry today, whatever the design occupancy assumed. Knowing the floor's rated capacity before staging pallets is a management duty.</p>"
    },
    {
      "heading": "Environmental loads",
      "html": "<p>Wind pushes and pulls on surfaces, with suction on leeward and roof areas often exceeding pressure on windward faces. Snow accumulates unevenly, drifting against parapets and higher roofs. Seismic loads arise from ground motion shaking the building's mass. Rain ponding can add load where drainage fails.</p>\n<p>Environmental loads are why connections and bracing matter as much as member sizes. Wind uplift tries to peel roofs; seismic motion tries to rack frames. Managers protect load paths by enforcing anchorage and bracing details exactly as drawn.</p>"
    },
    {
      "heading": "Point and distributed loads",
      "html": "<p>A point load acts at one location, like a column on a beam. A uniform load spreads evenly, stated in pounds per foot or per square foot. Triangular loads grow from zero to a maximum, as soil or water pressure does with depth. Each shape produces different reactions and bending patterns.</p>\n<p>Converting area loads to line loads is daily manager math: a floor load in pounds per square foot times the tributary width gives pounds per foot on a beam. Tributary area — the portion of floor a member supports — is the bridge between drawings and loads.</p>"
    },
    {
      "heading": "Load combinations",
      "html": "<p>Engineers check combinations of loads acting together, with factors that reflect uncertainty. The worst case is rarely every maximum at once, because wind, snow, and full live load seldom peak together. Factored combinations in codes produce design loads larger than service loads for strength checks.</p>\n<p>Managers need the concept, not the code tables: a structure checked for combinations may still be overloaded by an unconsidered construction condition. Fresh concrete plus workers plus stacked material is a real combination the permanent design never saw.</p>"
    },
    {
      "heading": "Construction loads: the manager's loads",
      "html": "<p>During construction, structures carry loads they will never see again: formwork and wet concrete, material stockpiles, equipment, and partially braced frames. Many failures occur during construction, when the load path is incomplete. Temporary bracing and reshoring exist for exactly this period.</p>\n<p>Managers control construction loads by staging material within rated areas, sequencing bracing before loading, and keeping reshores in place. Asking 'what carries this load today?' before every major operation is the habit that prevents construction-stage failures.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "dead load",
      "def": "weight of the structure and permanent attachments"
    },
    {
      "term": "live load",
      "def": "movable or temporary load such as people and stored goods"
    },
    {
      "term": "tributary area",
      "def": "the floor or roof area supported by a given member"
    },
    {
      "term": "uniform load",
      "def": "load spread evenly, in force per foot or per square foot"
    },
    {
      "term": "point load",
      "def": "a load acting at a single location"
    },
    {
      "term": "load combination",
      "def": "a code-defined set of loads checked acting together"
    }
  ],
  "video": {
    "title": "Example 1 - Statics (Ansys FBD & Equilibrium lesson)",
    "embedUrl": "https://www.youtube.com/embed/aaYO8HXUhTc",
    "note": "Watch loads being placed on a structure diagram, then trace where each load travels to the ground.",
    "more": [
      {
        "title": "Adding and Resolving Force Vectors",
        "embedUrl": "https://www.youtube.com/embed/GDcGBFrJCcU",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "Steel Erection Safety — Fall Protection (OSHAcademy)",
        "embedUrl": "https://www.youtube.com/embed/N59eJoYEW54",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> A uniform load of 200 lb/ft acts over 20 ft. Compute total load.</p>",
      "solution": "<p><strong>Answer:</strong> 200 × 20 = <strong>4,000 lb</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> A floor load of 50 psf acts on a tributary width of 10 ft. Compute line load on the beam.</p>",
      "solution": "<p><strong>Answer:</strong> 50 × 10 = <strong>500 lb/ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A beam supports a tributary area 20 ft × 12 ft at 60 psf total load. Compute total load on the beam.</p>",
      "solution": "<p><strong>Answer:</strong> Area: 240 sq ft. Load: 240 × 60 = <strong>14,400 lb</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Dead load is 30 psf and live load is 40 psf. What is the total service load per square foot?</p>",
      "solution": "<p><strong>Answer:</strong> 30 + 40 = <strong>70 psf</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Explain in three sentences why stacked material on a floor concerns a manager.</p>",
      "solution": "<p><strong>Answer:</strong> Stacked material is live load concentrated where placed. It can exceed the floor's rated capacity even if the building's design live load is adequate on average. Staging must respect posted capacities and spread loads.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> A uniform load of 1.5 kips/ft over 16 ft: compute total load in kips.</p>",
      "solution": "<p><strong>Answer:</strong> 1.5 × 16 = <strong>24 kips</strong>.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Dead load includes which of the following?",
      "choices": [
        "The structure's own weight",
        "Occupants",
        "Snow",
        "Wind"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Dead load is permanent weight: structure and fixed attachments."
    },
    {
      "q": "Uniform load 100 lb/ft over 30 ft totals what?",
      "choices": [
        "130 lb",
        "3,000 lb",
        "300 lb",
        "30,000 lb"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 100 × 30 = 3,000 lb."
    },
    {
      "q": "A 40 psf load on 8 ft tributary width gives what line load?",
      "choices": [
        "5 lb/ft",
        "48 lb/ft",
        "320 lb/ft",
        "3,200 lb/ft"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 40 × 8 = 320 lb/ft."
    },
    {
      "q": "Wind suction is often strongest where?",
      "choices": [
        "Windward wall base",
        "Foundations",
        "Interior floors",
        "Leeward and roof surfaces"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Wind creates suction on leeward faces and roofs, lifting coverings and decks."
    },
    {
      "q": "Tributary area 10 ft × 15 ft at 50 psf carries what total?",
      "choices": [
        "7,500 lb",
        "750 lb",
        "15,000 lb",
        "75,000 lb"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 150 sq ft × 50 = 7,500 lb."
    },
    {
      "q": "Construction-stage failures often occur because what holds?",
      "choices": [
        "Loads are absent",
        "The load path is incomplete while loads are applied",
        "Concrete is too strong",
        "Codes ignore construction"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Partially braced structures carry full construction loads before the permanent system is complete."
    },
    {
      "q": "Snow drift load is highest where?",
      "choices": [
        "Mid-roof",
        "At drains",
        "Against parapets and higher walls",
        "Under eaves"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Wind piles snow against vertical obstructions, increasing local load."
    },
    {
      "q": "2 kips/ft over 12 ft totals what?",
      "choices": [
        "14 kips",
        "120 kips",
        "240 kips",
        "24 kips"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 2 × 12 = 24 kips."
    }
  ],
  "studyGuide": "<h3>Loads on Structures — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Dead load is permanent weight; live load moves and stacks. Wind, snow, seismic, and ponding loads attack connections and load paths. Point, uniform, and triangular loads convert through tributary area into member loads. Engineers check factored combinations, but managers control construction loads — stockpiles, wet concrete, incomplete bracing — where many failures actually begin.</p>\n<p><strong>Self-check:</strong> Explain each key term in plain words and work one assignment problem without looking. If you can do both, you have this module.</p>"
};
