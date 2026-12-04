// cman103 - Module 7: What BIM Is
module.exports = {
  "number": 7,
  "slug": "what-bim-is",
  "title": "What BIM Is",
  "estTime": "3-4 hours",
  "objectives": [
    "Define BIM as geometry plus data managed through a collaborative process.",
    "Distinguish BIM models from 3D CAD geometry.",
    "Explain parametric objects, levels of development, and common data environments.",
    "Describe BIM uses across design, construction, and operations.",
    "State honest limits: models support decisions; professionals remain responsible."
  ],
  "sections": [
    {
      "heading": "Geometry plus information",
      "html": "<p>Building information modeling (BIM) creates a digital representation of a facility where elements carry data: a wall knows its layers, rating, and quantity; a pump knows its capacity and maintenance needs. Geometry shows where things are; information states what they are. Clicking an element retrieves its properties, turning the model into a database shaped like a building.</p>\n<p>BIM is also a process: disciplines model in shared coordinates, exchange files through a common data environment, and coordinate on a schedule. Software alone is not BIM. A beautiful 3D model without data, coordination, or version discipline is visualization, not building information modeling.</p>"
    },
    {
      "heading": "Parametric objects",
      "html": "<p>BIM objects are parametric: change a wall height and its area, materials, and hosted doors update consistently. Plans, sections, schedules, and quantities derive from the same model, so one edit propagates everywhere. This single-source behavior prevents the classic CAD inconsistency where plan and section disagree.</p>\n<p>Parametric power demands modeling discipline. Objects modeled at wrong levels, with wrong types, or without required parameters produce confident wrong outputs. Managers verify model standards — naming, levels, parameters — before trusting derived drawings or quantities.</p>"
    },
    {
      "heading": "Levels of development",
      "html": "<p>Level of development (LOD) states how complete model elements are for a given use, from conceptual massing to fabrication-ready detail. LOD prevents two errors: demanding fabrication detail during concept design, and trusting concept models for construction. BIM execution plans assign LOD by element and phase.</p>\n<p>Higher LOD costs modeling time. Managers match LOD to decisions: coordination needs accurate sizes and clearances; procurement needs reliable quantities; operations need asset data. Modeling everything to maximum detail wastes budget without improving outcomes.</p>"
    },
    {
      "heading": "Common data environments",
      "html": "<p>A common data environment (CDE) is the controlled repository where models, drawings, and documents are stored with version, status, and access rules. Work-in-progress, shared, published, and archived states prevent teams from building on unapproved files. The CDE is document control evolved for models.</p>\n<p>Federated models combine discipline models into one coordinated whole for clash detection and review while each discipline retains ownership. Federation schedules, coordinate systems, and file formats — including open formats such as IFC — are agreed in the BIM execution plan.</p>"
    },
    {
      "heading": "Uses and limits",
      "html": "<p>BIM supports design coordination, quantity takeoff, scheduling (4D), cost linking (5D), fabrication, logistics, and facility operations. Owners increasingly require models at handover for maintenance. Each use needs defined data requirements; a model built only for drawings rarely serves operations without added parameters.</p>\n<p>Models do not design, approve, or build. Designers remain responsible for engineering; officials approve compliance; builders verify field conditions. This course teaches management knowledge only and grants no license or certification. BIM literacy helps managers ask better questions of model-based teams.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "BIM",
      "def": "building information modeling: geometry plus data managed collaboratively"
    },
    {
      "term": "parametric object",
      "def": "a model element whose properties and dependents update when edited"
    },
    {
      "term": "level of development",
      "def": "the defined completeness of model elements for a stated use"
    },
    {
      "term": "common data environment",
      "def": "the controlled repository managing model and document versions and status"
    },
    {
      "term": "federated model",
      "def": "discipline models combined for coordination while retaining ownership"
    },
    {
      "term": "IFC",
      "def": "an open file format for exchanging model data between software"
    },
    {
      "term": "BIM execution plan",
      "def": "the project agreement defining modeling standards, uses, and exchanges"
    }
  ],
  "video": {
    "title": "Why Every Building Is Built Twice (BIM Explained)",
    "embedUrl": "https://www.youtube.com/embed/WMt5egh2Tt0",
    "note": "Watch LOD, federation, clash detection, and data environments introduced as one system.",
    "more": [
      {
        "title": "How Building Information Modelling is Redefining Construction",
        "embedUrl": "https://www.youtube.com/embed/y93w93FYUro",
        "note": "Focus on information attached to elements beyond geometry."
      },
      {
        "title": "IBI 300   2016 02 29 BIM Introduction and Fundamentals",
        "embedUrl": "https://www.youtube.com/embed/Fl8Y0H4n_RI",
        "note": "Review geometry-plus-data fundamentals and collaboration needs."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> A model wall is 40 ft long × 10 ft high. Compute its area; height increases to 12 ft. Compute new area and percent increase.</p>",
      "solution": "<p><strong>Step 1:</strong> Original = 400 sq ft. New = 40 × 12 = <strong>480 sq ft</strong>. <strong>Step 2:</strong> Increase = 80 ÷ 400 = <strong>20%</strong>. Parametric quantities update with geometry.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Distinguish a 3D CAD model from a BIM model in two sentences.</p>",
      "solution": "<p><strong>Answer:</strong> 3D CAD stores geometry lines and surfaces. BIM stores intelligent objects carrying materials, ratings, quantities, and relationships that update views and schedules parametrically.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A federated model combines 5 discipline models; coordination reviews find 36 clashes, 27 resolved. Compute resolved percent and open count.</p>",
      "solution": "<p><strong>Step 1:</strong> Resolved = 27 ÷ 36 = <strong>75%</strong>. <strong>Step 2:</strong> Open = 36 − 27 = <strong>9 clashes</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Explain why maximum LOD everywhere wastes money.</p>",
      "solution": "<p><strong>Answer:</strong> Detail costs modeling time and maintenance. Elements need only the completeness their decisions require — coordination sizes early, fabrication detail later, asset data at handover.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Model doors: 48 total; schedule auto-counts 48; plans show 47 tags. State agreement status and action.</p>",
      "solution": "<p><strong>Answer:</strong> Model and schedule agree; plan tags miss <strong>1 door</strong>. Investigate the untagged modeled door before procurement — derived views must reconcile.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> List four CDE status states and their purpose.</p>",
      "solution": "<p><strong>Answer:</strong> Work-in-progress (discipline development), shared (coordination), published (approved for use), archived (superseded record). Status prevents building on unapproved files.</p>"
    }
  ],
  "quiz": [
    {
      "q": "BIM elements differ from CAD geometry because they:",
      "choices": [
        "Are always colored",
        "Cannot be dimensioned",
        "Carry data and parametric behavior",
        "Exist only on paper"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Information and parametric updates define BIM objects."
    },
    {
      "q": "Wall 30×9 ft area is:",
      "choices": [
        "39 sq ft",
        "90 sq ft",
        "540 sq ft",
        "270 sq ft"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 30 × 9 = 270 sq ft."
    },
    {
      "q": "LOD primarily controls:",
      "choices": [
        "Element completeness for a stated use",
        "Bid price",
        "Crew size",
        "Permit fees"
      ],
      "answer": 0,
      "explanation": "Correct: (a). LOD matches detail to decisions without over-modeling."
    },
    {
      "q": "Clashes resolved 40 of 50 equals:",
      "choices": [
        "40%",
        "80%",
        "50%",
        "90%"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 40 ÷ 50 = 80% resolved."
    },
    {
      "q": "A federated model is:",
      "choices": [
        "One discipline's file",
        "A paper set",
        "Discipline models combined for coordination",
        "A rendering"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Federation overlays owned models for clash review."
    },
    {
      "q": "Wall area grows 400 to 440 sq ft. Increase is:",
      "choices": [
        "40%",
        "4%",
        "44%",
        "10%"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 40 ÷ 400 = 10% increase."
    },
    {
      "q": "Published status in a CDE means:",
      "choices": [
        "Approved for use",
        "Draft only",
        "Deleted",
        "Unreviewed"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Published files are authorized for coordination or construction use."
    },
    {
      "q": "Open clashes: 50 total, 40 resolved. Open equals:",
      "choices": [
        "40",
        "10",
        "50",
        "90"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 50 − 40 = 10 open clashes."
    }
  ],
  "studyGuide": "<h3>What BIM Is — Quick Reference</h3>\n<p><strong>Core ideas:</strong> BIM = geometry + data + collaborative process. Parametric objects update views and quantities. LOD matches completeness to use; CDEs control status; federation coordinates disciplines.</p>\n<p><strong>Self-check:</strong> Explain CAD versus BIM without looking. If you can, you have this module.</p>\n<p><strong>Key-term check:</strong> Define each term without looking — BIM, parametric object, level of development, common data environment, federated model, IFC, BIM execution plan — then connect one term to an assignment problem and explain the connection aloud in plain language. Redo one computation from the assignment from memory and verify each step before moving on.</p>"
};
