// ado103 - Module 9: Actions, Batch & Automation
module.exports = {
  "number": 9,
  "slug": "actions-automation",
  "title": "Actions, Batch & Automation",
  "estTime": "3–4 hours",
  "objectives": [
    "Record Actions for repetitive Photoshop steps.",
    "Batch process image sets safely on copies.",
    "Use droplets and scripts concepts appropriately.",
    "Automate exports with consistent settings.",
    "Protect originals during automation."
  ],
  "sections": [
    {
      "heading": "Why Automate",
      "html": "<p>Repetitive resizing, watermarking, and format conversions waste creative time and invite inconsistency. Actions record steps for replay across files. Batch processing applies actions to folders. Automation multiplies both efficiency and errors: test on copies first.</p>\n<p>Automate mechanical steps, never judgment steps. Retouching decisions vary per photo; resizing repeats identically. Know the boundary.</p>"
    },
    {
      "heading": "Recording Actions",
      "html": "<p>Record actions with clear names and logical steps. Include save/export steps carefully so batches do not overwrite originals. Insert stops for manual judgment points. Test actions on single files before folders.</p>\n<p>Actions record settings literally; different image sizes may need conditional logic or separate actions. Document action purposes and required starting conditions.</p>"
    },
    {
      "heading": "Batch Safety",
      "html": "<p>Batch always on copies in dedicated folders. Verify first outputs before processing hundreds. Overwrite settings demand extreme care. Keep originals read-only or separate so automation cannot destroy sources.</p>\n<p>Check batch logs and spot-check outputs across the set. Automation errors repeat perfectly; early detection saves rework.</p>"
    },
    {
      "heading": "Export Automation",
      "html": "<p>Export presets and actions standardize web/print outputs: dimensions, profiles, sharpening, naming. Consistent exports build client trust. Update presets when platform requirements change; outdated automation produces outdated deliverables.</p>\n<p>Droplets turn actions into drag-and-drop tools for collaborators. Share droplets with instructions and test files.</p>"
    },
    {
      "heading": "Automation Limits",
      "html": "<p>Automation cannot judge composition, retouching honesty, or color believability. Human review samples every batch.</p>\n<p>Creative work remains manual where judgment matters. Efficiency serves quality, not replaces it.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Action",
      "def": "Recorded sequence of Photoshop steps."
    },
    {
      "term": "Batch",
      "def": "Applying actions to many files."
    },
    {
      "term": "Droplet",
      "def": "Drag-and-drop automation file."
    },
    {
      "term": "Preset",
      "def": "Saved settings for consistent output."
    },
    {
      "term": "Stop",
      "def": "Action pause for manual judgment."
    },
    {
      "term": "Overwrite",
      "def": "Replacing files during processing."
    },
    {
      "term": "Spot-check",
      "def": "Sampling outputs for errors."
    },
    {
      "term": "Conditional",
      "def": "Logic branching by file conditions."
    },
    {
      "term": "Mechanical step",
      "def": "Repeatable operation needing no judgment."
    },
    {
      "term": "Test file",
      "def": "Copy used to verify automation safely."
    }
  ],
  "video": {
    "title": "Smart Objects in Photoshop - Day 16",
    "embedUrl": "https://www.youtube.com/embed/y3SEdmqRAG0",
    "note": "Watch reusable Smart workflows, then record an export action on copies.",
    "more": [
      {
        "title": "Exporting Images in Photoshop - Day 28",
        "embedUrl": "https://www.youtube.com/embed/8HwUwsHb9Pc",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      },
      {
        "title": "Opening, Editing & Saving in Photoshop - Day 2",
        "embedUrl": "https://www.youtube.com/embed/yYm2SN0IOaU",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      },
      {
        "title": "Exploring File Formats in Photoshop - Day 3",
        "embedUrl": "https://www.youtube.com/embed/lLQ3miK4GQE",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Photoshop. Record Action named WebExport1200 resizing copies to 1200 wide, sRGB, JPEG export. Test on one copy. Self-check: original unchanged, export correct.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: action works on copy; original safe. Fix overwrite risks before batching.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe Photoshop. Batch the action on five practice copies in BatchTest folder. Self-check: all five exports correct dimensions.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: batch consistency proven; spot-checks pass. The app cannot grade automation — output inspection judges.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe Photoshop. Add a Stop in action for manual crop judgment. Test. Self-check: batch pauses for decision. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: judgment boundary respected. Automate mechanics only.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe Photoshop. Create droplet from action and test drag-and-drop on copy. Self-check: droplet output matches action output. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: droplet reliable; instructions noted. Keep test files.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe Photoshop. Document action purpose, starting conditions, and output folder on Notes layer. Save. Self-check: another person could run it safely.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: documentation complete. Update when requirements change.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe Photoshop. Back up actions/presets with project. Self-check: backup action loads. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: backup verified; originals never batched directly.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Automation multiplies errors because mistakes:",
      "choices": [
        "Repeat perfectly across batches",
        "Vanish",
        "License files",
        "Improve judgment"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Identical repetition spreads flaws. (b) is wrong: errors persist. (c) is wrong: rights are legal. (d) is wrong: judgment stays human."
    },
    {
      "q": "Batch processing must run on:",
      "choices": [
        "Originals",
        "Masters flattened",
        "Copies in dedicated folders",
        "Prints"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Copies protect sources. (a) is wrong: originals risk destruction. (b) is wrong: flattening destroys layers. (d) is wrong: prints cannot process."
    },
    {
      "q": "Judgment steps like retouching decisions should:",
      "choices": [
        "Always automate",
        "Remain manual; automate mechanical steps",
        "Be deleted",
        "Use droplets only"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Decisions vary per image. (a) is wrong: automation lacks judgment. (c) is wrong: steps remain needed. (d) is wrong: droplets suit mechanics."
    },
    {
      "q": "Action Stops help by:",
      "choices": [
        "Speeding batches",
        "Deleting files",
        "Setting profiles",
        "Pausing for manual decisions"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Human input interrupts automation. (a) is wrong: stops slow intentionally. (b) is wrong: files persist. (c) is wrong: profiles are color."
    },
    {
      "q": "Spot-checking batches catches:",
      "choices": [
        "Licenses",
        "Font issues only",
        "Repeated automation errors early",
        "Monitor faults"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Sampling reveals systematic flaws. (a) is wrong: rights need logs. (b) is wrong: visual errors matter too. (d) is wrong: hardware is separate."
    },
    {
      "q": "Export presets build trust through:",
      "choices": [
        "Consistent dimensions, profiles, naming",
        "Random sizes",
        "Flattened masters",
        "Deleted originals"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Consistency signals professionalism. (b) is wrong: randomness harms delivery. (c) is wrong: masters stay layered. (d) is wrong: originals preserved."
    },
    {
      "q": "Actions record settings literally, so varying image sizes may need:",
      "choices": [
        "Blind batching",
        "Flattening",
        "Reprinting",
        "Separate actions or conditional logic"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Conditions govern applicability. (a) is wrong: blind runs err. (b) is wrong: layers persist. (c) is wrong: printing follows approval."
    },
    {
      "q": "Droplets help collaborators by:",
      "choices": [
        "Licensing work",
        "Providing drag-and-drop automation with instructions",
        "Grading files",
        "Replacing masters"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Accessible automation aids teams. (a) is wrong: rights are legal. (c) is wrong: apps do not grade creative files. (d) is wrong: masters remain sources."
    }
  ],
  "studyGuide": "\n<h3>Module 9 — Actions, Batch & Automation: Quick Reference</h3>\n<p><strong>Core idea:</strong> Automate mechanical steps on copies, test early, and keep judgment manual.</p>\n<p><strong>Key terms:</strong> Action · Batch · Droplet · Preset · Stop · Overwrite · Spot-check · Conditional.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Test actions on single copies first.</li>\n<li>Batch copies only.</li>\n<li>Spot-check every batch.</li>\n</ul>\n<p><strong>Watch out:</strong> Overwrite settings can destroy folders; verify destinations twice.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking, then open the Adobe app and repeat the module's hands-on steps on a practice copy. The app cannot grade your creative file — use the assignment checklists to judge it yourself. If you can do both, you have this module.</p>\n"
};
