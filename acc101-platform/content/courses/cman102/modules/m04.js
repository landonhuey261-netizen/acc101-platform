// cman102 - Module 4: Mechanical, Electrical & Plumbing Drawings
module.exports = {
  "number": 4,
  "slug": "mechanical-electrical-and-plumbing-drawings",
  "title": "Mechanical, Electrical & Plumbing Drawings",
  "estTime": "3-4 hours",
  "objectives": [
    "Read mechanical plans for ducts, equipment, and air devices at a manager's level.",
    "Read electrical plans, panel schedules, and lighting layouts.",
    "Read plumbing plans, risers, and fixture schedules.",
    "Coordinate MEP space claims against structure and ceilings.",
    "Count devices and fixtures from plans for takeoff checks."
  ],
  "sections": [
    {
      "heading": "Mechanical drawings",
      "html": "<p>Mechanical plans show heating, ventilating, and air-conditioning systems: ducts sized by dimension, equipment located and tagged, diffusers and grilles placed in ceilings, and piping for hydronic or refrigerant lines. Equipment schedules list capacities and electrical needs, tying mechanical selections to electrical design. Sections and details reveal duct elevations where headroom is tight.</p>\n<p>Managers read mechanical plans for space and sequence. Large ducts claim ceiling space first; everything else routes around them. Equipment needs access clearances, condensate drainage, and structural support. A rooftop unit located without curb, power, or roof-opening coordination becomes three RFIs instead of one installation.</p>"
    },
    {
      "heading": "Electrical drawings",
      "html": "<p>Electrical plans show power distribution, lighting, devices, and low-voltage systems. Symbols mark receptacles, switches, lights, and panels; circuit numbers tie devices to panel schedules listing breakers and loads. One-line diagrams trace power from service entrance through distribution equipment. Lighting plans coordinate fixture types with ceiling layouts and controls.</p>\n<p>Panel schedules are the electrical takeoff backbone: each circuit lists load, breaker size, and served area. Managers verify device counts against plans, confirm panel locations have code clearances and working space, and coordinate penetrations through rated walls for firestopping. Electrical rough-in precedes drywall, so its inspections gate the finishes sequence.</p>"
    },
    {
      "heading": "Plumbing drawings",
      "html": "<p>Plumbing plans show water supply, waste and vent piping, fixtures, and equipment such as water heaters. Riser diagrams draw systems vertically, proving venting and drainage logic floor by floor. Fixture schedules specify models, flows, and connection sizes. Pipe sizes and slopes on plans govern whether drains flow quietly or back up.</p>\n<p>Plumbing coordinates early because drains need slope and structure needs sleeves. Under-slab plumbing is inspected before the pour; above-ceiling waste lines need fall that ceilings must accommodate. Managers check fixture counts against schedules and confirm chases and wall thicknesses fit the piping they hide.</p>"
    },
    {
      "heading": "The ceiling-space negotiation",
      "html": "<p>Above every ceiling, ducts, pipes, conduit, sprinklers, lights, and structure compete for the same inches. MEP coordination drawings and sections allocate that space by priority and elevation: large ducts and sloped drains first, then piping, conduit, and devices. Clash-free paper coordination prevents field rerouting that costs labor and headroom.</p>\n<p>Managers run coordination as a scheduled activity, not a hope. Trades overlay plans, resolve crossings in sections, and freeze elevations before fabrication. Shop drawings then prove each system fits the allocated space. The ceiling closes only after inspections pass for everything hidden above it.</p>"
    },
    {
      "heading": "Counting MEP work",
      "html": "<p>MEP takeoff mixes counts and lengths: fixtures and devices by each, duct by size and length, pipe and conduit by linear foot. Counts from plans are checked against schedules — every scheduled fixture should appear on a plan, and every plan symbol should appear in a schedule. Mismatches become RFIs before they become change orders.</p>\n<p>Managers also count what drawings imply: hangers, firestopping at rated penetrations, access panels, and testing. Systems are not complete when installed; they are complete when tested, balanced, and commissioned. Drawings that ignore testing access create punch-list pain.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "panel schedule",
      "def": "a table listing circuits, breakers, and loads for an electrical panel"
    },
    {
      "term": "one-line diagram",
      "def": "a simplified drawing tracing power distribution from service to panels"
    },
    {
      "term": "riser diagram",
      "def": "a vertical schematic showing piping or duct systems floor by floor"
    },
    {
      "term": "diffuser",
      "def": "a ceiling air outlet that distributes conditioned air into a room"
    },
    {
      "term": "fixture schedule",
      "def": "a table specifying plumbing fixture types, flows, and connections"
    },
    {
      "term": "firestopping",
      "def": "sealing penetrations through fire-rated assemblies to restore the rating"
    },
    {
      "term": "rough-in",
      "def": "installation of piping, duct, and wiring before walls and ceilings close"
    }
  ],
  "video": {
    "title": "IBI 300   2016 02 29 BIM Introduction and Fundamentals",
    "embedUrl": "https://www.youtube.com/embed/Fl8Y0H4n_RI",
    "note": "Watch how modeled MEP systems coordinate in shared space — the digital version of the ceiling negotiation in this module.",
    "more": [
      {
        "title": "What Are Shop Drawings in Construction? | How to Review Submittals",
        "embedUrl": "https://www.youtube.com/embed/MZYIGyoOCaw",
        "note": "See how MEP shop drawings prove fit before fabrication."
      },
      {
        "title": "How To: Reading Construction Blueprints & Plans | #1",
        "embedUrl": "https://www.youtube.com/embed/DSuP4YkaJ40",
        "note": "Notice fixture symbols on floor plans that plumbing schedules then define."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> A floor plan shows 14 receptacles, 9 switches, and 18 lights. Compute total devices and the percent that are lights.</p>",
      "solution": "<p><strong>Step 1:</strong> Total = 14 + 9 + 18 = <strong>41 devices</strong>. <strong>Step 2:</strong> Lights = 18 ÷ 41 ≈ <strong>43.9%</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> A panel schedule lists 24 circuits; 19 are used and 5 are spare. Compute used percent.</p>",
      "solution": "<p><strong>Answer:</strong> 19 ÷ 24 ≈ <strong>79.2%</strong> used. Spare capacity matters for future loads and code-compliant additions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A waste pipe needs 1/4 inch fall per foot over 32 ft. Compute total fall in inches and feet.</p>",
      "solution": "<p><strong>Step 1:</strong> Fall = 32 × 0.25 = <strong>8 inches</strong>. <strong>Step 2:</strong> In feet: 8 ÷ 12 ≈ <strong>0.67 ft</strong>. Ceiling space must absorb this fall plus pipe diameter.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Explain why large ducts and sloped drains get ceiling priority over conduit.</p>",
      "solution": "<p><strong>Answer:</strong> Ducts are bulky and drains must maintain continuous slope; neither can bend around obstacles easily. Conduit is smaller and flexible in routing, so it yields space to systems with fixed geometry.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Fixture schedule lists 12 water closets, 10 lavatories, 4 urinals. Plans show 11 water closets. State the mismatch and action.</p>",
      "solution": "<p><strong>Answer:</strong> Plans are short <strong>1 water closet</strong> against the schedule (total scheduled fixtures = 26). Issue an RFI to confirm whether the schedule or plan governs before rough-in.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Duct runs total 180 ft of 24-in. duct and 120 ft of 12-in. duct. Compute total duct length and the 24-in. share.</p>",
      "solution": "<p><strong>Step 1:</strong> Total = 180 + 120 = <strong>300 ft</strong>. <strong>Step 2:</strong> Share = 180 ÷ 300 = <strong>60%</strong>.</p>"
    }
  ],
  "quiz": [
    {
      "q": "On MEP drawings, a panel schedule lists:",
      "choices": [
        "Door hardware",
        "Circuits, breakers, and loads",
        "Footing sizes",
        "Paint colors"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Panel schedules tie devices to circuits and verify electrical capacity."
    },
    {
      "q": "Devices total 50, of which 20 are lights. Lights percent is:",
      "choices": [
        "20%",
        "50%",
        "40%",
        "25%"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 20 ÷ 50 = 40%."
    },
    {
      "q": "A riser diagram primarily shows:",
      "choices": [
        "Roof slopes",
        "Site grading",
        "Furniture layout",
        "Systems vertically, floor by floor"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Risers prove vertical logic for drainage, venting, and distribution."
    },
    {
      "q": "Waste slope 1/4 in. per foot over 40 ft gives fall of:",
      "choices": [
        "10 inches",
        "4 inches",
        "40 inches",
        "2 inches"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 40 × 0.25 = 10 inches of fall."
    },
    {
      "q": "Why must under-slab plumbing be inspected before the pour?",
      "choices": [
        "Concrete improves pipes",
        "Buried work becomes inaccessible after pouring",
        "Inspectors prefer wet concrete",
        "Slabs need no utilities"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Once covered, defects require demolition; inspection gates the pour."
    },
    {
      "q": "A panel has 30 circuits, 24 used. Spare circuits equal:",
      "choices": [
        "24",
        "30",
        "6",
        "54"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 30 − 24 = 6 spare circuits."
    },
    {
      "q": "Firestopping is required where:",
      "choices": [
        "Paint meets drywall",
        "Ducts cross open space",
        "Fixtures mount to floors",
        "Pipes penetrate fire-rated assemblies"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Penetrations must restore the assembly's fire rating."
    },
    {
      "q": "Duct lengths 150 ft and 100 ft total:",
      "choices": [
        "250 ft",
        "200 ft",
        "150 ft",
        "50 ft"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 150 + 100 = 250 ft of duct."
    }
  ],
  "studyGuide": "<h3>Mechanical, Electrical & Plumbing Drawings — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Mechanical plans size ducts and locate equipment; electrical plans tie devices to panel schedules; plumbing plans and risers prove drainage logic. Coordinate ceiling space by geometry priority, count against schedules, and inspect rough-in before closing.</p>\n<p><strong>Self-check:</strong> Compute a waste-pipe fall and reconcile a fixture count. If you can do both, you have this module.</p>\n<p><strong>Key-term check:</strong> Define each term without looking — panel schedule, one-line diagram, riser diagram, diffuser, fixture schedule, firestopping, rough-in — then connect one term to an assignment problem and explain the connection aloud in plain language. Redo one computation from the assignment from memory and verify each step before moving on.</p>"
};
