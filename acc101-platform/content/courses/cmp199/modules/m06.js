// cmp199 - Module 6: A+ Core 2 Review: Software Troubleshooting & Operational Procedures
module.exports = {
  "number": 6,
  "slug": "aplus-core2-troubleshooting-review",
  "title": "A+ Core 2 Review: Software Troubleshooting & Operational Procedures",
  "estTime": "3–4 hours",
  "objectives": [
    "Match Windows symptoms to first actions: slow, crashing, not booting, blue screens.",
    "Compare full, incremental, and differential backups by restore effort.",
    "Recite the change-management and incident-response sequences.",
    "Apply safety rules: ESD, unplugging, PSU and chemical hazards.",
    "Describe professional conduct: privacy, plain language, follow-up."
  ],
  "sections": [
    {
      "heading": "Windows Troubleshooting Patterns",
      "html": "<p>Slow machine: Task Manager, disk space, startup programs, malware scan. Crashing app: restart, update, reinstall, check Event Viewer. Will not boot: Safe Mode, roll back the driver, Startup Repair, System Restore. Blue screen: note the stop code and ask what changed. Symptom-to-action mapping is the whole game.</p>\n<p><strong>System Restore.</strong> A Windows feature returning system files and settings to an earlier restore point. </p>\n<p><strong>Startup Repair.</strong> A Windows recovery tool fixing problems that prevent booting. </p>\n<p><strong>Stop code.</strong> The error identifier shown on a blue screen, pointing at the failing component. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Slow–Task Manager; crash–update and logs; no boot–Safe Mode; blue screen–stop code and what changed.</div></p>\n"
    },
    {
      "heading": "Backups Compared",
      "html": "<p>Full backups are slow to run and fast to restore. Incrementals are fast to run and slow to restore, needing the full plus every incremental. Differentials sit between: full plus the latest differential. Test the restore, and keep a copy off site. Backup questions test the restore chain, so count the pieces.</p>\n<p><strong>Full backup.</strong> A backup of all selected data; slow to run, fastest to restore. </p>\n<p><strong>Incremental backup.</strong> A backup of changes since the last backup; restore needs the full plus each incremental. </p>\n<p><strong>Differential backup.</strong> A backup of changes since the last full; restore needs the full plus the latest differential. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Full: slow run, fast restore. Incremental: fast run, long restore chain. Differential: between.</div></p>\n"
    },
    {
      "heading": "Change Management and Incidents",
      "html": "<p>Change management runs: request, approve, plan, test, schedule outside business hours, implement, document. Incident response runs: identify, contain, eradicate, recover, learn. Both sequences appear as “what next?” questions. Professional process is not bureaucracy in the exam’s eyes — it is the correct answer.</p>\n<p><strong>Change management.</strong> The controlled process for requesting, approving, testing, and documenting changes. </p>\n<p><strong>Incident response.</strong> The sequence identify, contain, eradicate, recover, learn. </p>\n<p><strong>ESD.</strong> Electrostatic discharge, which can damage components; prevented with straps and mats. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Change: request, approve, plan, test, schedule, implement, document. Incident: identify, contain, eradicate, recover, learn.</div></p>\n"
    },
    {
      "heading": "Safety and Professionalism",
      "html": "<p>Ground yourself with an ESD strap and mat; unplug before opening a case; never open a PSU; consult the MSDS for chemicals; recycle e-waste properly. Professionally: use plain language, respect privacy, never browse a user’s files, and follow up after the fix. Conduct questions have one answer that respects the user and the rules.</p>\n<p><strong>MSDS.</strong> The material safety data sheet describing a chemical’s hazards and handling. </p>\n<p><strong>Ticketing.</strong> Recording support requests and work in a tracking system. </p>\n<p><strong>Documentation.</strong> Written records of findings, actions, and outcomes for future reference. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> ESD strap, unplug first, never open a PSU. Respect privacy and follow up.</div></p>\n"
    },
    {
      "heading": "Module Recap and Exam Tactics",
      "html": "<p>Core 2 judgement questions ask what a professional does next. Choose containment before cleanup, process before improvisation, and the user’s privacy over curiosity. Ticketing and documentation close the loop: if it is not documented, the next technician starts blind. The exam rewards the technician you would want fixing your own machine.</p>\n<p><strong>Rollback.</strong> Reversing a change, such as a driver update, to restore a working state. </p>\n<p><strong>E-waste.</strong> Discarded electronic equipment, recycled through proper channels. </p>\n<p><strong>Follow-up.</strong> Checking with the user after a fix that the problem stayed solved. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Contain, follow process, document. Be the technician you would want to hire.</div></p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "System Restore",
      "def": "A Windows feature returning system files and settings to an earlier restore point."
    },
    {
      "term": "Startup Repair",
      "def": "A Windows recovery tool fixing problems that prevent booting."
    },
    {
      "term": "Stop code",
      "def": "The error identifier shown on a blue screen, pointing at the failing component."
    },
    {
      "term": "Full backup",
      "def": "A backup of all selected data; slow to run, fastest to restore."
    },
    {
      "term": "Incremental backup",
      "def": "A backup of changes since the last backup; restore needs the full plus each incremental."
    },
    {
      "term": "Differential backup",
      "def": "A backup of changes since the last full; restore needs the full plus the latest differential."
    },
    {
      "term": "Change management",
      "def": "The controlled process for requesting, approving, testing, and documenting changes."
    },
    {
      "term": "Incident response",
      "def": "The sequence identify, contain, eradicate, recover, learn."
    },
    {
      "term": "ESD",
      "def": "Electrostatic discharge, which can damage components; prevented with straps and mats."
    },
    {
      "term": "MSDS",
      "def": "The material safety data sheet describing a chemical’s hazards and handling."
    },
    {
      "term": "Ticketing",
      "def": "Recording support requests and work in a tracking system."
    },
    {
      "term": "Documentation",
      "def": "Written records of findings, actions, and outcomes for future reference."
    },
    {
      "term": "Rollback",
      "def": "Reversing a change, such as a driver update, to restore a working state."
    },
    {
      "term": "E-waste",
      "def": "Discarded electronic equipment, recycled through proper channels."
    },
    {
      "term": "Follow-up",
      "def": "Checking with the user after a fix that the problem stayed solved."
    }
  ],
  "video": {
    "title": "Troubleshooting Windows - CompTIA A+ 220-1202 - 3.1",
    "embedUrl": "https://www.youtube.com/embed/qIenQsBAg2U",
    "note": "Windows troubleshooting and change-management reviews. Practise the sequences aloud.",
    "more": [
      {
        "title": "Troubleshooting Security Issues - CompTIA A+ 220-1202 - 3.4",
        "url": "https://www.youtube.com/watch?v=OCLOLvwgdMY"
      },
      {
        "title": "Change Management - CompTIA A+ 220-1202 - 4.2",
        "url": "https://www.youtube.com/watch?v=AhcQlR73Bo4"
      },
      {
        "title": "Windows Command Line Tools - CompTIA A+ 220-1202 - 1.5",
        "url": "https://www.youtube.com/watch?v=iLgAwxmTSzI"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In your own words, explain what “System Restore” means and why it matters in this module. Use one example from the module.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: System Restore — A Windows feature returning system files and settings to an earlier restore point. Step 2: It matters because it supports this objective: Match Windows symptoms to first actions: slow, crashing, not booting, blue screens. Step 3: A good answer names the term correctly, explains it in plain words, and gives one real example from the module sections.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Compare “Startup Repair” and “Stop code”. How are they different, and when would you use each one?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Startup Repair — A Windows recovery tool fixing problems that prevent booting. Step 2: Stop code — The error identifier shown on a blue screen, pointing at the failing component. Step 3: A good answer states both definitions accurately and gives one situation where each one is the right choice.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A full backup runs Sunday. Incrementals run Monday, Tuesday, Wednesday. The disk fails Thursday. How many backup pieces must be restored, and in what order?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Pieces needed: Sunday full + Monday + Tuesday + Wednesday incrementals = 4 pieces. Step 2: Restore the full first, then each incremental in date order. Step 3: A differential scheme would need only 2 pieces: the full plus Wednesday’s differential.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A classmate says they do not understand this module's main idea: “Compare full, incremental, and differential backups by restore effort.” Explain it to them in three short sentences, in plain words.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Start with the plain idea — Compare full, incremental, and differential backups by restore effort. Step 2: Give one concrete example from the module sections. Step 3: End with what the classmate should be able to do or spot after learning it. A good answer uses no jargon without explaining it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Write a short scenario (3–4 sentences) in which someone gets “Differential backup” wrong, and explain what the correct understanding or action would be.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: The scenario shows the mistake clearly. Step 2: The correct view is: Differential backup — A backup of changes since the last full; restore needs the full plus the latest differential. Step 3: The fix follows from that definition and from the module's accuracy and safety rules. A good answer names the mistake, the correct fact, and the correct action.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> What is the single most important accuracy or safety point in this module, and what could go wrong if someone ignores it?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Name the point — it comes from this module's objectives: Describe professional conduct: privacy, plain language, follow-up. Step 2: Explain why it matters in plain words. Step 3: Describe one realistic consequence of ignoring it, and the correct habit instead. A good answer is specific to this module, not a general statement about being careful.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does the term “System Restore” mean?",
      "choices": [
        "A Windows feature returning system files and settings to an earlier restore point.",
        "Written records of findings, actions, and outcomes for future reference.",
        "The sequence identify, contain, eradicate, recover, learn.",
        "A backup of changes since the last backup; restore needs the full plus each incremental."
      ],
      "answer": 0,
      "explanation": "Correct: (a). System Restore means: A Windows feature returning system files and settings to an earlier restore point. (b) is the definition of Documentation, not of System Restore. (c) is the definition of Incident response, not of System Restore. (d) is the definition of Incremental backup, not of System Restore."
    },
    {
      "q": "Which term means: A backup of changes since the last backup; restore needs the full plus each incremental.",
      "choices": [
        "Incremental backup",
        "Differential backup",
        "MSDS",
        "Full backup"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Incremental backup is the term for: A backup of changes since the last backup; restore needs the full plus each incremental. (b) Differential backup means A backup of changes since the last full; restore needs the full plus the latest differential. (c) MSDS means The material safety data sheet describing a chemical’s hazards and handling. (d) Full backup means A backup of all selected data; slow to run, fastest to restore."
    },
    {
      "q": "Which of the following is TRUE about ESD?",
      "choices": [
        "Electrostatic discharge, which can damage components; prevented with straps and mats.",
        "A backup of changes since the last full; restore needs the full plus the latest differential.",
        "The controlled process for requesting, approving, testing, and documenting changes.",
        "The sequence identify, contain, eradicate, recover, learn."
      ],
      "answer": 0,
      "explanation": "Correct: (a). ESD: Electrostatic discharge, which can damage components; prevented with straps and mats. (b) describes Differential backup, not ESD. (c) describes Change management, not ESD. (d) describes Incident response, not ESD."
    },
    {
      "q": "Which term means: The error identifier shown on a blue screen, pointing at the failing component.",
      "choices": [
        "Differential backup",
        "Stop code",
        "System Restore",
        "Follow-up"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Stop code is the term for: The error identifier shown on a blue screen, pointing at the failing component. (a) Differential backup means A backup of changes since the last full; restore needs the full plus the latest differential. (c) System Restore means A Windows feature returning system files and settings to an earlier restore point. (d) Follow-up means Checking with the user after a fix that the problem stayed solved."
    },
    {
      "q": "What does the term “Documentation” mean?",
      "choices": [
        "Written records of findings, actions, and outcomes for future reference.",
        "The material safety data sheet describing a chemical’s hazards and handling.",
        "The sequence identify, contain, eradicate, recover, learn.",
        "The controlled process for requesting, approving, testing, and documenting changes."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Documentation means: Written records of findings, actions, and outcomes for future reference. (b) is the definition of MSDS, not of Documentation. (c) is the definition of Incident response, not of Documentation. (d) is the definition of Change management, not of Documentation."
    },
    {
      "q": "Which of the following is TRUE about Change management?",
      "choices": [
        "Recording support requests and work in a tracking system.",
        "A backup of changes since the last backup; restore needs the full plus each incremental.",
        "The controlled process for requesting, approving, testing, and documenting changes.",
        "A Windows recovery tool fixing problems that prevent booting."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Change management: The controlled process for requesting, approving, testing, and documenting changes. (a) describes Ticketing, not Change management. (b) describes Incremental backup, not Change management. (d) describes Startup Repair, not Change management."
    },
    {
      "q": "A PC blue-screens after a driver update. What is the best first move?",
      "choices": [
        "Replace the motherboard",
        "Note the stop code and roll back the driver",
        "Format the drive",
        "Buy more RAM"
      ],
      "answer": 1,
      "explanation": "Correct: (b). The stop code identifies the fault and the recent change is the prime suspect; rolling back the driver reverses it. (a) is wrong: hardware replacement ignores the timing clue. (c) is wrong: formatting destroys data unnecessarily. (d) is wrong: RAM does not fix a bad driver."
    },
    {
      "q": "During a repair you notice a user’s personal photos open on screen. Professional conduct requires:",
      "choices": [
        "Looking through them for context",
        "Respecting privacy: do not browse the user’s files, and continue the repair",
        "Copying them as a backup without asking",
        "Mentioning them to colleagues"
      ],
      "answer": 1,
      "explanation": "Correct: (b). A technician never browses a user’s files. (a) is wrong: curiosity is not a work need. (c) is wrong: copying personal files without consent violates privacy. (d) is wrong: discussing a user’s private material is unprofessional."
    }
  ],
  "studyGuide": "\n<h3>Module 6 — A+ Core 2 Review: Software Troubleshooting & Operational Procedures: Quick Reference</h3>\n<p><strong>Core idea:</strong> Match Windows symptoms to first actions: slow, crashing, not booting, blue screens.</p>\n<p><strong>Key terms:</strong> System Restore · Startup Repair · Stop code · Full backup · Incremental backup · Differential backup · Change management · Incident response.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Match Windows symptoms to first actions: slow, crashing, not booting, blue screens.</li>\n<li>Compare full, incremental, and differential backups by restore effort.</li>\n<li>Recite the change-management and incident-response sequences.</li>\n</ul>\n<p><strong>Watch out:</strong> Contain first, follow process, document everything — judgement is what Core 2 grades.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
