// ado110 - Module 11: Advanced Mattes & Cleanup
module.exports = {
  "number": 11,
  "slug": "advanced-mattes-cleanup",
  "title": "Advanced Mattes & Cleanup",
  "estTime": "3–4 hours",
  "objectives": [
    "Refine matte edges for hair, blur, and semi-transparent areas.",
    "Use garbage mattes and holdouts to exclude problem areas.",
    "Remove wires and objects with masks, clones, and clean plates.",
    "Balance noise reduction, grain, and sharpening for believable detail.",
    "Run final QC on edges, color, motion, and delivery settings."
  ],
  "sections": [
    {
      "heading": "Matte Edge Refinement",
      "html": "<p>Matte edges need different treatment for hair, motion blur, and glass. Feather, choke, and contrast adjustments should be judged in motion and at full resolution.</p>\n<p>In practice, work in this order: inspect edges full size;  adjust feather;  adjust choke;  play in motion. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to judge edges only at low preview resolution. The reliable check is simple: edges hold in motion without halos or crunch. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Garbage Mattes and Holdouts",
      "html": "<p>Garbage mattes remove screen edges, rigs, and unwanted objects before fine keying. Holdout mattes protect areas that should not be keyed, such as green clothing details.</p>\n<p>In practice, work in this order: draw garbage mattes;  protect holdout areas;  key the remainder;  check joins. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to key the whole frame including rigs and screen edges. The reliable check is simple: problem areas are excluded and joins are invisible. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Wire, Rig, and Object Removal",
      "html": "<p>Object removal works best with a clean plate or careful patching. Moving cameras and changing light make removal harder, so the patch must track and match grain.</p>\n<p>In practice, work in this order: find a clean plate;  mask the object;  patch or clone;  match grain and motion. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to paint one still patch over moving footage. The reliable check is simple: the removal holds in motion without smearing. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Noise, Grain, and Sharpening Cleanup",
      "html": "<p>Noise reduction can smear detail, while sharpening can create halos. Cleanup balances these tools and adds matching grain so repaired areas do not look plastic.</p>\n<p>In practice, work in this order: reduce noise lightly;  sharpen carefully;  add matching grain;  check faces. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to denoise until skin becomes plastic. The reliable check is simple: detail remains natural and repaired areas match grain. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Final Composite QC",
      "html": "<p>Final QC plays the shot full size and checks edges, color, tracking, audio, captions, and flashing safety. A shot is finished only when the exported file passes, not when the timeline looks good.</p>\n<p>In practice, work in this order: play full size;  check edges and tracking;  check color and audio;  export and recheck. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to deliver from the timeline without export QC. The reliable check is simple: the exported shot passes picture, sound, and safety checks. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Choke",
      "def": "shrinking a matte edge to remove fringe"
    },
    {
      "term": "Halo",
      "def": "a bright or dark fringe around a matte edge"
    },
    {
      "term": "Garbage matte",
      "def": "a rough mask excluding unwanted areas"
    },
    {
      "term": "Holdout matte",
      "def": "a matte protecting an area from keying"
    },
    {
      "term": "Clean plate",
      "def": "background footage without the unwanted object"
    },
    {
      "term": "Patch",
      "def": "replacement pixels used to cover an unwanted area"
    },
    {
      "term": "Noise reduction",
      "def": "reducing unwanted image noise"
    },
    {
      "term": "Sharpening",
      "def": "increasing edge contrast to suggest detail"
    },
    {
      "term": "Composite QC",
      "def": "final checking of a finished shot"
    },
    {
      "term": "Delivery check",
      "def": "verifying the exported file against the brief"
    }
  ],
  "video": {
    "title": "Why YOU Need Mattes in After Effects",
    "embedUrl": "https://www.youtube.com/embed/VWkS1vcs0Wk",
    "note": "Watch matte edges, spill, and cleanup passes turn a rough composite into a finished shot.",
    "more": [
      {
        "title": "After Effects Tutorial - 22 - Videos as Mattes",
        "url": "https://www.youtube.com/watch?v=5Y0B_qY-5Qg"
      },
      {
        "title": "Expressions and Expression Linked Controls in After Effects - BASIC TUTORIAL",
        "url": "https://www.youtube.com/watch?v=hQlY0XKlBh4"
      },
      {
        "title": "Motion Graphics 101 - Lesson 12 B - Color Grading",
        "url": "https://www.youtube.com/watch?v=o8PmVVteiXI"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe After Effects and complete this hands-on step: refine a keyed edge with hair and motion blur. Save or export the result as an MP4 clip of the refined edge using the file name pattern <em>ado110-m11-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Matte Edge Refinement.” Step 2: Compare it with the check from the reading: edges hold in motion without halos or crunch. Step 3: If it fails, fix the most likely cause first — judge edges only at low preview resolution — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe After Effects and complete this hands-on step: garbage-matte a screen edge before keying. Save or export the result as a PNG still of the cleaned key using the file name pattern <em>ado110-m11-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Garbage Mattes and Holdouts.” Step 2: Compare it with the check from the reading: problem areas are excluded and joins are invisible. Step 3: If it fails, fix the most likely cause first — key the whole frame including rigs and screen edges — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe After Effects and complete this hands-on step: remove a small marker from a tracked shot. Save or export the result as an MP4 cleaned clip using the file name pattern <em>ado110-m11-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Wire, Rig, and Object Removal.” Step 2: Compare it with the check from the reading: the removal holds in motion without smearing. Step 3: If it fails, fix the most likely cause first — paint one still patch over moving footage — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe After Effects and complete this hands-on step: clean a noisy composite and add matching grain. Save or export the result as an MP4 cleaned clip using the file name pattern <em>ado110-m11-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Noise, Grain, and Sharpening Cleanup.” Step 2: Compare it with the check from the reading: detail remains natural and repaired areas match grain. Step 3: If it fails, fix the most likely cause first — denoise until skin becomes plastic — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe After Effects and complete this hands-on step: run QC on a composite and fix one defect. Save or export the result as a QC note plus final MP4 using the file name pattern <em>ado110-m11-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Final Composite QC.” Step 2: Compare it with the check from the reading: the exported shot passes picture, sound, and safety checks. Step 3: If it fails, fix the most likely cause first — deliver from the timeline without export QC — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe After Effects again and finish the module project: combine the five steps above into one short piece, export a finished VFX/composite shot as an H.264 MP4 plus the saved .aep project, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe After Effects and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Which choice correctly explains “Choke”?",
      "choices": [
        "shrinking a matte edge to remove fringe",
        "background footage without the unwanted object",
        "increasing edge contrast to suggest detail",
        "a matte protecting an area from keying"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Choke” is correctly explained as: shrinking a matte edge to remove fringe (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Halo” mean in this module?",
      "choices": [
        "a bright or dark fringe around a matte edge",
        "replacement pixels used to cover an unwanted area",
        "final checking of a finished shot",
        "background footage without the unwanted object"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Halo” means: a bright or dark fringe around a matte edge (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Garbage matte”?",
      "choices": [
        "reducing unwanted image noise",
        "verifying the exported file against the brief",
        "a rough mask excluding unwanted areas",
        "replacement pixels used to cover an unwanted area"
      ],
      "answer": 2,
      "explanation": "Correct: (c). That description matches “Garbage matte”: a rough mask excluding unwanted areas (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to protect green clothing detail. Which concept is the best fit?",
      "choices": [
        "Patch",
        "Noise reduction",
        "Sharpening",
        "Holdout matte"
      ],
      "answer": 3,
      "explanation": "Correct: (d). The best fit is “Holdout matte” because a matte protecting an area from keying (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Clean plate”?",
      "choices": [
        "final checking of a finished shot",
        "a bright or dark fringe around a matte edge",
        "background footage without the unwanted object",
        "increasing edge contrast to suggest detail"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Clean plate” is correctly explained as: background footage without the unwanted object (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Patch” mean in this module?",
      "choices": [
        "verifying the exported file against the brief",
        "replacement pixels used to cover an unwanted area",
        "a rough mask excluding unwanted areas",
        "final checking of a finished shot"
      ],
      "answer": 1,
      "explanation": "Correct: (b). “Patch” means: replacement pixels used to cover an unwanted area (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Noise reduction”?",
      "choices": [
        "reducing unwanted image noise",
        "shrinking a matte edge to remove fringe",
        "a matte protecting an area from keying",
        "verifying the exported file against the brief"
      ],
      "answer": 0,
      "explanation": "Correct: (a). That description matches “Noise reduction”: reducing unwanted image noise (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to restore perceived sharpness. Which concept is the best fit?",
      "choices": [
        "Sharpening",
        "Holdout matte",
        "Clean plate",
        "Patch"
      ],
      "answer": 0,
      "explanation": "Correct: (a). The best fit is “Sharpening” because increasing edge contrast to suggest detail (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 11 — Advanced Mattes & Cleanup: Quick Reference</h3>\n<p><strong>Core idea:</strong> Cleanup removes the traces that make composites look unfinished.</p>\n<p><strong>Matte Edge Refinement:</strong> edges hold in motion without halos or crunch.</p>\n<p><strong>Garbage Mattes and Holdouts:</strong> problem areas are excluded and joins are invisible.</p>\n<p><strong>Wire, Rig, and Object Removal:</strong> the removal holds in motion without smearing.</p>\n<p><strong>Noise, Grain, and Sharpening Cleanup:</strong> detail remains natural and repaired areas match grain.</p>\n<p><strong>Final Composite QC:</strong> the exported shot passes picture, sound, and safety checks.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe After Effects, export a finished VFX/composite shot as an H.264 MP4 plus the saved .aep project, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
