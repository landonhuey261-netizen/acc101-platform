// cman103 - Module 8: BIM Models & Clash Detection
module.exports = {
  "number": 8,
  "slug": "bim-models-and-clash-detection",
  "title": "BIM Models & Clash Detection",
  "estTime": "3-4 hours",
  "objectives": [
    "Explain hard, soft, and workflow clashes in federated models.",
    "Describe the coordination cycle: model, federate, detect, assign, resolve, re-check.",
    "Prioritize clashes by cost, schedule, and clearance impact.",
    "Compute clash resolution rates and coordination progress.",
    "Explain why clash-free models still need field verification."
  ],
  "sections": [
    {
      "heading": "What counts as a clash",
      "html": "<p>A hard clash occurs when two elements occupy the same space: a duct through a beam. A soft clash violates required clearance: equipment without service access, a valve behind a wall. Workflow clashes involve sequence and access: work that cannot be installed in the modeled order. Detection software flags geometry intersections; managers judge which flags matter.</p>\n<p>Not every flagged intersection is an error. Intentional penetrations with sleeves, connections, and supports intersect by design. Clash rules filter known intersections so teams focus on true conflicts. Rule quality determines whether clash reports guide work or bury it in noise.</p>"
    },
    {
      "heading": "The coordination cycle",
      "html": "<p>Coordination runs in cycles. Disciplines model to agreed LOD and coordinates. Models federate on schedule. Detection runs clash tests by system pairs. Issues are assigned to owners with due dates. Disciplines remodel, models re-federate, and tests re-run until priority clashes clear. Each cycle freezes a coordinated state for fabrication or construction release.</p>\n<p>Cycle discipline beats heroic single reviews. Weekly federation with tracked issues steadily burns down conflicts; monthly chaos meetings rediscover them. Managers protect cycle dates like inspection dates.</p>"
    },
    {
      "heading": "Prioritizing clashes",
      "html": "<p>Clashes rank by consequence. Structural penetrations, egress violations, and fabrication-blocking conflicts outrank minor clearance preferences. Cost of late discovery guides priority: clashes in prefabricated systems and congested shafts deserve earliest resolution. Issue logs record priority, owner, and status so burn-down is visible.</p>\n<p>Resolution follows geometry priority: structure and sloped systems move least; flexible systems route around. Designers approve resolutions touching design intent; coordinators never silently redesign structure or egress to clear a duct.</p>"
    },
    {
      "heading": "Clearances and access",
      "html": "<p>Soft-clash detection models clearance zones around equipment, valves, dampers, and electrical panels. Code working spaces, filter pull space, and coil access become transparent volumes that other systems must not invade. Buildings fail operations when maintenance access is modeled away.</p>\n<p>Managers review clearances with operations in mind: Can filters slide out? Can valves be reached? Can panels open? Models that answer yes protect decades of serviceability.</p>"
    },
    {
      "heading": "From clash-free to built",
      "html": "<p>Clash-free models reduce field conflicts but do not eliminate field verification. Existing conditions differ, tolerances accumulate, and installation deviates. Layout from coordinated models, field dimension checks, and inspection remain essential. The model coordinates intent; the field proves reality.</p>\n<p>Field-discovered conflicts feed back into models as record updates. Closing the loop keeps the model trustworthy for later phases and operations. Coordination is a lifecycle habit, not a preconstruction event.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "hard clash",
      "def": "two elements occupying the same space"
    },
    {
      "term": "soft clash",
      "def": "violation of required clearance or access space"
    },
    {
      "term": "clash test",
      "def": "a rule-based check for intersections between selected systems"
    },
    {
      "term": "issue log",
      "def": "the tracked list of coordination issues with owners and status"
    },
    {
      "term": "burn-down",
      "def": "the declining count of open issues across coordination cycles"
    },
    {
      "term": "clearance zone",
      "def": "a modeled volume reserved for access or code working space"
    },
    {
      "term": "coordination freeze",
      "def": "a locked model state released for fabrication or construction"
    }
  ],
  "video": {
    "title": "How Building Information Modelling is Redefining Construction",
    "embedUrl": "https://www.youtube.com/embed/y93w93FYUro",
    "note": "Watch coordination and clash detection presented as delay prevention before site work.",
    "more": [
      {
        "title": "Why Every Building Is Built Twice (BIM Explained)",
        "embedUrl": "https://www.youtube.com/embed/WMt5egh2Tt0",
        "note": "Follow the coordination cycle and federated-model workflow."
      },
      {
        "title": "IBI 300   2016 02 29 BIM Introduction and Fundamentals",
        "embedUrl": "https://www.youtube.com/embed/Fl8Y0H4n_RI",
        "note": "Review model slicing and coordination fundamentals."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Classify: (a) duct through beam, (b) valve without hand access, (c) prefabricated panel cannot enter shaft in modeled sequence.</p>",
      "solution": "<p><strong>Answer:</strong> (a) Hard clash. (b) Soft/clearance clash. (c) Workflow clash. Each needs different resolution ownership.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Cycle 1 finds 120 clashes; Cycle 2 finds 75; Cycle 3 finds 30. Compute total reduction percent from Cycle 1 to Cycle 3.</p>",
      "solution": "<p><strong>Step 1:</strong> Reduction = 120 − 30 = 90. <strong>Step 2:</strong> Percent = 90 ÷ 120 = <strong>75% reduction</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Issue log: 84 issues, 63 closed. Compute closed percent and open count.</p>",
      "solution": "<p><strong>Step 1:</strong> Closed = 63 ÷ 84 = <strong>75%</strong>. <strong>Step 2:</strong> Open = <strong>21 issues</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Prioritize three clashes: paint color overlap flag, duct through structural beam, minor conduit clearance preference. Order them and justify.</p>",
      "solution": "<p><strong>Answer:</strong> Beam penetration first (structural/design), conduit clearance second (access), paint flag last (likely rule noise). Consequence and fabrication impact set priority.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Clearance zone needs 36 in.; available space is 30 in. Compute shortfall and percent short.</p>",
      "solution": "<p><strong>Step 1:</strong> Shortfall = 36 − 30 = <strong>6 in.</strong> <strong>Step 2:</strong> Percent short = 6 ÷ 36 ≈ <strong>16.7%</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Explain why clash-free models still require field verification.</p>",
      "solution": "<p><strong>Answer:</strong> Existing conditions, tolerances, and installation variance differ from modeled intent. Layout checks and inspections prove built work matches coordinated models.</p>"
    }
  ],
  "quiz": [
    {
      "q": "A duct occupying beam space is a:",
      "choices": [
        "Soft clash",
        "Workflow clash",
        "Hard clash",
        "Clearance zone"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Same-space occupation defines hard clashes."
    },
    {
      "q": "Clashes fall 100 to 25. Reduction percent is:",
      "choices": [
        "25%",
        "100%",
        "50%",
        "75%"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 75 ÷ 100 = 75% reduction."
    },
    {
      "q": "Closed 48 of 64 issues equals:",
      "choices": [
        "75%",
        "48%",
        "64%",
        "90%"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 48 ÷ 64 = 75% closed."
    },
    {
      "q": "Soft clashes concern:",
      "choices": [
        "Same-space overlap only",
        "Clearance and access violations",
        "Bid prices",
        "Paint colors"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Soft clashes invade required working or service space."
    },
    {
      "q": "Clearance needs 42 in., available 35 in. Shortfall:",
      "choices": [
        "35 in.",
        "42 in.",
        "7 in.",
        "77 in."
      ],
      "answer": 2,
      "explanation": "Correct: (c). 42 − 35 = 7 inches short."
    },
    {
      "q": "Clash resolution touching structure requires:",
      "choices": [
        "Coordinator redesign alone",
        "Crew vote",
        "No review",
        "Designer approval"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Design intent changes belong to designers."
    },
    {
      "q": "Open issues: 64 total, 48 closed. Open equals:",
      "choices": [
        "16",
        "48",
        "64",
        "112"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 64 − 48 = 16 open."
    },
    {
      "q": "Intentional sleeved penetrations in clash reports should be:",
      "choices": [
        "Treated as structural failures",
        "Filtered by clash rules as designed intersections",
        "Hidden from logs",
        "Built without sleeves"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Rules exclude designed intersections to focus on true conflicts."
    }
  ],
  "studyGuide": "<h3>BIM Models & Clash Detection — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Hard = same space, soft = clearance, workflow = sequence. Coordinate in cycles: federate, detect, assign, resolve, re-check. Prioritize by consequence; verify in the field anyway.</p>\n<p><strong>Self-check:</strong> Classify three clashes and compute a burn-down percent. If you can do both, you have this module.</p>\n<p><strong>Key-term check:</strong> Define each term without looking — hard clash, soft clash, clash test, issue log, burn-down, clearance zone, coordination freeze — then connect one term to an assignment problem and explain the connection aloud in plain language. Redo one computation from the assignment from memory and verify each step before moving on.</p>"
};
