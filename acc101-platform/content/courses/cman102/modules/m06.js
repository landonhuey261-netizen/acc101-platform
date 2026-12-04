// cman102 - Module 6: Building Codes & Code Analysis
module.exports = {
  "number": 6,
  "slug": "building-codes-and-code-analysis",
  "title": "Building Codes & Code Analysis",
  "estTime": "3-4 hours",
  "objectives": [
    "Explain occupancy classification and construction type at a manager's level.",
    "Describe how code analysis on drawings summarizes compliance strategy.",
    "Explain egress, fire separation, and accessibility as code drivers.",
    "Compute occupant load and exit width basics from given factors.",
    "State why code analysis belongs to designers and officials, not field improvisation."
  ],
  "sections": [
    {
      "heading": "How codes organize buildings",
      "html": "<p>Building codes classify projects by occupancy — how the building is used — and construction type — how fire-resistant its structure is. A school, a warehouse, and apartments face different hazards, so codes demand different exits, separations, and systems for each. Occupancy and construction type together determine allowable height and area, sprinkler requirements, and separation distances.</p>\n<p>Managers need the vocabulary, not the license to design. Recognizing that a change of occupancy — warehouse to assembly, for example — triggers new code obligations prevents owners from assuming any use fits any building. Code analysis is design work performed by qualified designers and verified by officials.</p>"
    },
    {
      "heading": "The code analysis on drawings",
      "html": "<p>Drawing sets carry a code analysis summary, often on the general sheets: occupancy groups, construction type, sprinkler status, occupant loads, exit counts and widths, fire separations, and accessibility provisions. This summary is the project's compliance map. Plan reviewers check the design against it; inspectors verify the built work matches it.</p>\n<p>Managers read code analysis to protect it. A corridor narrowed in the field, a rated wall penetrated without firestopping, or an exit door swung the wrong way breaks the compliance map. Field changes touching exits, separations, or accessibility require designer and official approval, never crew judgment.</p>"
    },
    {
      "heading": "Egress: getting people out",
      "html": "<p>Egress rules ensure occupants can exit safely during fire or emergency: enough exits, wide enough paths, limited travel distance, illuminated signs, and doors that open correctly. Occupant load — people expected in a space — drives exit width calculations using code factors. Assembly spaces with crowds need more exit capacity than storage rooms with few occupants.</p>\n<p>Managers protect egress during construction as well as in design. Temporary exits, clear corridors, and unblocked stairs keep workers and occupants safe while work proceeds. A blocked exit during renovation is a life-safety failure, not housekeeping.</p>"
    },
    {
      "heading": "Fire separation and accessibility",
      "html": "<p>Fire separations divide buildings into compartments with rated walls, floors, and opening protectives, slowing fire spread and protecting exits. Ratings are stated in hours and verified by labels, assemblies, and inspections. Accessibility requirements ensure people with disabilities can enter, circulate, and use facilities: accessible routes, door clearances, toilet rooms, and signage.</p>\n<p>Both systems fail through small breaches: an unsealed pipe penetration voids a rated wall; a threshold too high blocks a wheelchair route. Managers schedule rated-assembly inspections before covering, verify labels, and treat accessibility dimensions as governing, not approximate.</p>"
    },
    {
      "heading": "The manager's code role",
      "html": "<p>The manager's code role is stewardship: build what was permitted, protect compliance features during construction, call inspections, and route changes through designers and officials. This course teaches management knowledge only; it grants no college credit, degree, license, OSHA card, or certification, and it does not qualify anyone to perform code analysis or approve compliance.</p>\n<p>Code literacy still pays. Managers who understand occupant load, separations, and egress ask better questions, spot risky field changes, and schedule inspections intelligently. Respect for the compliance map keeps projects legal and occupants safe.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "occupancy classification",
      "def": "the code category describing how a building is used and its hazards"
    },
    {
      "term": "construction type",
      "def": "the code category describing a building's structural fire resistance"
    },
    {
      "term": "occupant load",
      "def": "the number of people a space is expected to hold for egress calculations"
    },
    {
      "term": "egress",
      "def": "the system of exits and paths allowing safe evacuation"
    },
    {
      "term": "fire separation",
      "def": "rated walls, floors, and protectives dividing a building to slow fire spread"
    },
    {
      "term": "code analysis",
      "def": "the drawing summary stating occupancy, type, exits, separations, and compliance strategy"
    },
    {
      "term": "accessible route",
      "def": "a continuous unobstructed path usable by people with disabilities"
    }
  ],
  "video": {
    "title": "How To: Reading Construction Blueprints & Plans | #1",
    "embedUrl": "https://www.youtube.com/embed/DSuP4YkaJ40",
    "note": "Watch for code-driven features on plans — exits, rated walls, and accessible clearances — as the presenter reads sheets.",
    "more": [
      {
        "title": "How to Read Construction Plans?",
        "embedUrl": "https://www.youtube.com/embed/NJCCPQ9H8c0",
        "note": "Locate the general sheets where code analysis summaries typically appear."
      },
      {
        "title": "CSI MasterFormat® Simply Explained: All 50 Divisions",
        "embedUrl": "https://www.youtube.com/embed/pEfaNmLQoGA",
        "note": "Connect fire-protection divisions to the separations code analysis requires."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> A classroom of 900 sq ft uses an occupant-load factor of 20 sq ft per person. Compute occupant load.</p>",
      "solution": "<p><strong>Answer:</strong> Load = 900 ÷ 20 = <strong>45 occupants</strong>. Exit capacity is then checked against this load by the designer.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Exit width factor is 0.2 inches per occupant. For 150 occupants, compute required total exit width in inches and feet.</p>",
      "solution": "<p><strong>Step 1:</strong> Width = 150 × 0.2 = <strong>30 inches</strong>. <strong>Step 2:</strong> Feet = 30 ÷ 12 = <strong>2.5 ft</strong> total, distributed among required exits per code rules.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> An assembly room is 3,000 sq ft at 15 sq ft per person. Compute occupant load, then exit width at 0.2 in. per occupant.</p>",
      "solution": "<p><strong>Step 1:</strong> Load = 3,000 ÷ 15 = <strong>200 occupants</strong>. <strong>Step 2:</strong> Width = 200 × 0.2 = <strong>40 inches</strong> total required exit width.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Explain why converting a warehouse to a restaurant triggers new code review.</p>",
      "solution": "<p><strong>Answer:</strong> Occupancy changes the hazard and occupant load: assembly/dining crowds need more exits, separations, plumbing, and accessibility than storage. The compliance map must be redesigned and re-permitted.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> A rated wall has 6 penetrations; 4 are firestopped and labeled, 2 are open. Compute percent compliant and state the required action.</p>",
      "solution": "<p><strong>Step 1:</strong> Compliant = 4 ÷ 6 ≈ <strong>66.7%</strong>. <strong>Step 2:</strong> Firestop and label the 2 open penetrations and re-inspect before covering; the wall's rating is void while breaches remain.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> State the manager's correct response when a crew wants to narrow a corridor to gain room area.</p>",
      "solution": "<p><strong>Answer:</strong> Stop and route through the designer and building official. Corridor width is an egress requirement in the code analysis; field narrowing breaks compliance and endangers occupants.</p>"
    }
  ],
  "quiz": [
    {
      "q": "In code analysis, occupant load is computed as:",
      "choices": [
        "Area times factor",
        "Area divided by load factor",
        "Exits times width",
        "Height divided by area"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Occupant load equals floor area divided by the code's area-per-person factor."
    },
    {
      "q": "A 600 sq ft office at 100 sq ft per person has occupant load:",
      "choices": [
        "60",
        "16",
        "6",
        "600"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 600 ÷ 100 = 6 occupants."
    },
    {
      "q": "Exit width at 0.2 in. per occupant for 100 occupants is:",
      "choices": [
        "2 inches",
        "200 inches",
        "10 inches",
        "20 inches"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 100 × 0.2 = 20 inches of total exit width."
    },
    {
      "q": "Construction type primarily describes:",
      "choices": [
        "Structural fire resistance",
        "Paint durability",
        "Parking count",
        "Roof color"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Construction type classifies how fire-resistant the building's structure is."
    },
    {
      "q": "A 1,500 sq ft space at 15 sq ft per person holds:",
      "choices": [
        "15 occupants",
        "100 occupants",
        "150 occupants",
        "225 occupants"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 1,500 ÷ 15 = 100 occupants."
    },
    {
      "q": "An unsealed penetration through a rated wall:",
      "choices": [
        "Improves ventilation legally",
        "Has no effect",
        "Voids the wall's fire rating until firestopped",
        "Counts as an exit"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Breaches must be firestopped and inspected to restore the separation."
    },
    {
      "q": "Rated penetrations: 9 of 12 compliant. Percent compliant is:",
      "choices": [
        "9%",
        "12%",
        "90%",
        "75%"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 9 ÷ 12 = 75% compliant; the rest must be corrected."
    },
    {
      "q": "Who performs code analysis and approves compliance?",
      "choices": [
        "Qualified designers and building officials",
        "Trade crews",
        "Material suppliers",
        "This course"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Designers analyze and officials verify; managers steward the permitted compliance map."
    }
  ],
  "studyGuide": "<h3>Building Codes & Code Analysis — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Occupancy plus construction type drive allowable size, exits, and separations. Occupant load = area ÷ factor; exit width = load × factor. Protect egress, ratings, and accessible routes; route changes through designers and officials.</p>\n<p><strong>Self-check:</strong> Compute an occupant load and its exit width. If both are right, you have this module.</p>\n<p><strong>Key-term check:</strong> Define each term without looking — occupancy classification, construction type, occupant load, egress, fire separation, code analysis, accessible route — then connect one term to an assignment problem and explain the connection aloud in plain language. Redo one computation from the assignment from memory and verify each step before moving on.</p>"
};
