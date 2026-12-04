// cman103 - Module 12: Digital Project Delivery
module.exports = {
  "number": 12,
  "slug": "digital-project-delivery",
  "title": "Digital Project Delivery",
  "estTime": "3-4 hours",
  "objectives": [
    "Describe digital delivery from model-based design through digital handover.",
    "Explain digital twins at a manager's level without overstating them.",
    "Connect graphics, CAD, BIM, PM software, and field tech into one workflow.",
    "Evaluate digital readiness: standards, training, and data requirements.",
    "State honest limits of digital tools and this course."
  ],
  "sections": [
    {
      "heading": "The digital thread",
      "html": "<p>Digital delivery connects project information across phases: design models feed coordination, quantities, fabrication, field layout, progress capture, and operations data. The digital thread is continuity of trustworthy information — each phase inherits verified data instead of re-measuring and re-typing. Breaks in the thread become rework.</p>\n<p>Graphics literacy starts the thread. Teams that read drawings well model well; models feed software workflows; field tech verifies reality against intent. This course's modules form one chain from projection theory to digital handover.</p>"
    },
    {
      "heading": "Model-based construction",
      "html": "<p>Coordinated models drive fabrication, layout, and sequencing. Shop drawings derive from models; total stations lay out from model coordinates; 4D simulations rehearse sequence. Field tablets display the same published model state the office coordinated. One source of truth replaces divergent paper sets.</p>\n<p>Model-based work raises change discipline. Revisions publish through the CDE with status control; field teams build only from published states. Speed without discipline distributes errors at network velocity.</p>"
    },
    {
      "heading": "Digital twins, honestly",
      "html": "<p>A digital twin links a model to live or regularly updated operational data: sensors, maintenance records, energy performance. Twins support monitoring and planning when data stays current. A static handover model is an asset database, valuable but not a twin. Honest vocabulary prevents buying dashboards nobody maintains.</p>\n<p>Managers evaluate twin proposals by data requirements: What sensors? What update cycle? Who maintains parameters? Who acts on alerts? Without owners and budgets for data upkeep, twins decay into expensive models.</p>"
    },
    {
      "heading": "Readiness: people, standards, data",
      "html": "<p>Digital readiness combines trained people, agreed standards, and defined data requirements. BIM execution plans, naming conventions, LOD assignments, and CDE procedures align teams before modeling. Training budgets matter as much as software licenses; tools without skills produce shelfware.</p>\n<p>Owners define deliverables by use: coordination models, fabrication models, asset data. Contract language states formats, parameters, and verification. Managers price digital scope explicitly instead of assuming models appear free.</p>"
    },
    {
      "heading": "Limits and the manager's judgment",
      "html": "<p>Digital tools amplify competence and error alike. Models contain what teams put in them; sensors report what they measure; software computes what logic states. Professional judgment — design responsibility, inspection, safety leadership — remains human and licensed where law requires.</p>\n<p>This course teaches management knowledge only; it grants no college credit, degree, license, OSHA card, or certification. Digital fluency helps managers lead technology-using teams and ask verifying questions. Buildings still rise from coordinated people, verified information, and disciplined execution.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "digital thread",
      "def": "continuous trustworthy information flowing across project phases"
    },
    {
      "term": "digital twin",
      "def": "a model linked to current operational data for monitoring and planning"
    },
    {
      "term": "model-based layout",
      "def": "field positioning derived from coordinated model coordinates"
    },
    {
      "term": "published state",
      "def": "the approved model/document status authorized for use"
    },
    {
      "term": "asset database",
      "def": "handover model data supporting operations and maintenance"
    },
    {
      "term": "digital readiness",
      "def": "combined people, standards, and data capability for digital delivery"
    },
    {
      "term": "shelfware",
      "def": "purchased software unused for lack of skills or process"
    }
  ],
  "video": {
    "title": "Managing a Construction Site Using Drones: DJI Dock 3 Case Study",
    "embedUrl": "https://www.youtube.com/embed/LBbm5LFz9UU",
    "note": "Watch automated capture feed management routines — data value depends on decisions it informs.",
    "more": [
      {
        "title": "From Reality to Digital Twin | Drone Surveying a Construction Site in 3D",
        "embedUrl": "https://www.youtube.com/embed/Ee74Lg_EILo",
        "note": "Connect reality capture to twin concepts with honest update requirements."
      },
      {
        "title": "Why Every Building Is Built Twice (BIM Explained)",
        "embedUrl": "https://www.youtube.com/embed/WMt5egh2Tt0",
        "note": "Review the full BIM lifecycle this module integrates."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Map the digital thread: order these: operations asset data, orthographic design, clash coordination, field layout, quantity takeoff.</p>",
      "solution": "<p><strong>Answer:</strong> Orthographic design → clash coordination → quantity takeoff → field layout → operations asset data. Each phase inherits verified information from the previous.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Model updates: 240 elements revised; 228 verified in field. Compute verification percent and unverified count.</p>",
      "solution": "<p><strong>Step 1:</strong> Verified = 228 ÷ 240 = <strong>95%</strong>. <strong>Step 2:</strong> Unverified = <strong>12 elements</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Distinguish an asset database from a digital twin in two sentences.</p>",
      "solution": "<p><strong>Answer:</strong> An asset database is a static handover model with equipment data. A twin additionally links live or regularly updated operational data with owners acting on it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Digital budget: software $18,000, training $12,000, standards setup $6,000. Compute total and training percent.</p>",
      "solution": "<p><strong>Step 1:</strong> Total = <strong>$36,000</strong>. <strong>Step 2:</strong> Training = 12,000 ÷ 36,000 ≈ <strong>33.3%</strong>. People investment rivals tool cost.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Layout points: 150 total, 6 out of tolerance. Compute in-tolerance percent.</p>",
      "solution": "<p><strong>Answer:</strong> In tolerance = 144 ÷ 150 = <strong>96%</strong>. Out-of-tolerance points need correction before dependent work.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> State what this course grants and does not grant regarding digital credentials.</p>",
      "solution": "<p><strong>Answer:</strong> It teaches management knowledge only. It grants no college credit, degree, license, OSHA card, or certification in BIM, CAD, or construction management.</p>"
    }
  ],
  "quiz": [
    {
      "q": "The digital thread means:",
      "choices": [
        "Paper archives",
        "Email chains",
        "Verified information flowing across phases",
        "Drone batteries"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Continuity of trustworthy data prevents re-measurement and rework."
    },
    {
      "q": "Verified 190 of 200 elements equals:",
      "choices": [
        "90%",
        "100%",
        "85%",
        "95%"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 190 ÷ 200 = 95% verified."
    },
    {
      "q": "A digital twin requires:",
      "choices": [
        "Model linked to maintained operational data",
        "Only a rendering",
        "No updates",
        "Paper drawings"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Live data linkage and upkeep distinguish twins from static models."
    },
    {
      "q": "Budget total: 20k + 10k + 10k equals:",
      "choices": [
        "$30k",
        "$40k",
        "$50k",
        "$20k"
      ],
      "answer": 1,
      "explanation": "Correct: (b). The three digital-readiness items total $40,000."
    },
    {
      "q": "Field teams build only from:",
      "choices": [
        "Work-in-progress files",
        "Old prints",
        "Published approved states",
        "Sketches alone"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Status control prevents building on unapproved information."
    },
    {
      "q": "Layout: 96 of 100 points in tolerance equals:",
      "choices": [
        "90%",
        "100%",
        "86%",
        "96%"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 96 ÷ 100 = 96% in tolerance."
    },
    {
      "q": "Shelfware results from:",
      "choices": [
        "Tools without skills or process",
        "Too much training",
        "Clear standards",
        "Small teams"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Software without readiness sits unused."
    },
    {
      "q": "Unverified elements: 200 total, 190 verified. Unverified:",
      "choices": [
        "190",
        "10",
        "200",
        "390"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 200 − 190 = 10 unverified."
    }
  ],
  "studyGuide": "<h3>Digital Project Delivery — Quick Reference</h3>\n<p><strong>Core ideas:</strong> One digital thread from design through operations. Published states govern field work; twins need maintained data; readiness = people + standards + data. Judgment stays human.</p>\n<p><strong>Self-check:</strong> Order the digital thread phases. If you can do it, you are ready for the final exam.</p>\n<p><strong>Key-term check:</strong> Define each term without looking — digital thread, digital twin, model-based layout, published state, asset database, digital readiness, shelfware — then connect one term to an assignment problem and explain the connection aloud in plain language. Redo one computation from the assignment from memory and verify each step before moving on.</p>"
};
