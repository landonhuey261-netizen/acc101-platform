// ado110 - Module 12: Delivery, Accessibility & Project Handoff
module.exports = {
  "number": 12,
  "slug": "delivery-accessibility-handoff",
  "title": "Delivery, Accessibility & Project Handoff",
  "estTime": "3–4 hours",
  "objectives": [
    "Read delivery specs for size, frame rate, codec, and audio.",
    "Choose alpha, intermediate, and delivery formats for the right job.",
    "Finish shots with captions, flashing control, and safe audio.",
    "Package projects so another editor can open them later.",
    "Review finished shots honestly and choose the next skill to improve."
  ],
  "sections": [
    {
      "heading": "Delivery Specs",
      "html": "<p>Delivery specs define the file the client or platform expects. Size, frame rate, codec, duration, and audio requirements should be checked before rendering, not after a rejected upload.</p>\n<p>In practice, work in this order: read specs;  set comp and export settings;  render;  verify the file. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to render first and read specs later. The reliable check is simple: the export matches every listed spec. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Alpha, ProRes, and H.264 Choices",
      "html": "<p>Alpha formats preserve transparency for overlays, intermediate formats protect quality for editing, and H.264 MP4 is common for final web delivery. Using a delivery codec as an editing intermediate can reduce quality.</p>\n<p>In practice, work in this order: decide the job;  choose alpha or delivery format;  render;  label the file. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to send H.264 when transparency is required. The reliable check is simple: the format matches transparency and quality needs. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Captions, Flashing, and Audio Safety",
      "html": "<p>Speech needs captions or a transcript, flashing must be controlled, and audio peaks must stay below clipping. These are delivery requirements, not decoration, because they protect viewers and platform acceptance.</p>\n<p>In practice, work in this order: add captions or transcript;  check flashing;  check peaks;  re-export if needed. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to treat safety checks as optional polish. The reliable check is simple: speech is supported and motion and audio are safe. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Project Handoff and Archiving",
      "html": "<p>A handoff project needs collected media, clear names, fonts or font notes, and version information. Missing media and unnamed comps make future revisions slow and risky.</p>\n<p>In practice, work in this order: collect files;  name comps;  note fonts and plugins;  archive exports with sources. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to send only an .aep with missing media. The reliable check is simple: another editor can open the project without missing-media warnings. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Portfolio Shot Review",
      "html": "<p>A portfolio review names what works, what fails, and what to practice next. Honest review turns finished shots into learning instead of hiding defects behind effects.</p>\n<p>In practice, work in this order: watch the shot;  list strengths;  list defects;  choose one next practice. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to call every shot finished without review. The reliable check is simple: the review names one strength, one defect, and one next step. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Delivery spec",
      "def": "required technical settings for a finished file"
    },
    {
      "term": "Codec",
      "def": "a compression method for video or audio"
    },
    {
      "term": "Intermediate format",
      "def": "a high-quality format used between production steps"
    },
    {
      "term": "Alpha format",
      "def": "a format that preserves transparency"
    },
    {
      "term": "Flashing safety",
      "def": "avoiding rapid flashes that can harm viewers"
    },
    {
      "term": "Audio peak",
      "def": "the loudest moment in an audio signal"
    },
    {
      "term": "Collect files",
      "def": "gathering project media into one folder"
    },
    {
      "term": "Archive",
      "def": "a stored copy of project and deliverables"
    },
    {
      "term": "Portfolio review",
      "def": "evaluating finished work for strengths and defects"
    },
    {
      "term": "Defect",
      "def": "a visible or audible flaw in finished work"
    }
  ],
  "video": {
    "title": "How To Export Videos in After Effects",
    "embedUrl": "https://www.youtube.com/embed/1gaTz-05VWA",
    "note": "Follow export choices, alpha needs, and final playback checks before handoff.",
    "more": [
      {
        "title": "How to Export Transparent Video in After Effects",
        "url": "https://www.youtube.com/watch?v=A1RD2TS37Kc"
      },
      {
        "title": "How to Export a GIF from After Effects (Free in Pack Manager)",
        "url": "https://www.youtube.com/watch?v=5SzlnCDpdoQ"
      },
      {
        "title": "How to Render in After Effects (Best Export Settings + HandBrake Compression Tutorial)",
        "url": "https://www.youtube.com/watch?v=6S7cNl4svHs"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe After Effects and complete this hands-on step: render a shot to a written spec sheet. Save or export the result as an MP4 matching the spec using the file name pattern <em>ado110-m12-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Delivery Specs.” Step 2: Compare it with the check from the reading: the export matches every listed spec. Step 3: If it fails, fix the most likely cause first — render first and read specs later — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe After Effects and complete this hands-on step: export one alpha overlay and one H.264 delivery file. Save or export the result as an alpha file plus an MP4 using the file name pattern <em>ado110-m12-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Alpha, ProRes, and H.264 Choices.” Step 2: Compare it with the check from the reading: the format matches transparency and quality needs. Step 3: If it fails, fix the most likely cause first — send H.264 when transparency is required — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe After Effects and complete this hands-on step: prepare a final shot with caption notes and safe levels. Save or export the result as a final MP4 plus caption text using the file name pattern <em>ado110-m12-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Captions, Flashing, and Audio Safety.” Step 2: Compare it with the check from the reading: speech is supported and motion and audio are safe. Step 3: If it fails, fix the most likely cause first — treat safety checks as optional polish — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe After Effects and complete this hands-on step: collect a practice project into one handoff folder. Save or export the result as a collected project folder using the file name pattern <em>ado110-m12-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Project Handoff and Archiving.” Step 2: Compare it with the check from the reading: another editor can open the project without missing-media warnings. Step 3: If it fails, fix the most likely cause first — send only an .aep with missing media — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe After Effects and complete this hands-on step: write a review for your best composite shot. Save or export the result as a written review plus final MP4 using the file name pattern <em>ado110-m12-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Portfolio Shot Review.” Step 2: Compare it with the check from the reading: the review names one strength, one defect, and one next step. Step 3: If it fails, fix the most likely cause first — call every shot finished without review — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe After Effects again and finish the module project: combine the five steps above into one short piece, export a finished VFX/composite shot as an H.264 MP4 plus the saved .aep project, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe After Effects and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does “Delivery spec” mean in this module?",
      "choices": [
        "the loudest moment in an audio signal",
        "required technical settings for a finished file",
        "evaluating finished work for strengths and defects",
        "a compression method for video or audio"
      ],
      "answer": 1,
      "explanation": "Correct: (b). “Delivery spec” means: required technical settings for a finished file (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Codec”?",
      "choices": [
        "gathering project media into one folder",
        "a visible or audible flaw in finished work",
        "a compression method for video or audio",
        "a high-quality format used between production steps"
      ],
      "answer": 2,
      "explanation": "Correct: (c). That description matches “Codec”: a compression method for video or audio (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to protect quality before delivery. Which concept is the best fit?",
      "choices": [
        "Audio peak",
        "Intermediate format",
        "Collect files",
        "Archive"
      ],
      "answer": 1,
      "explanation": "Correct: (b). The best fit is “Intermediate format” because a high-quality format used between production steps (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Alpha format”?",
      "choices": [
        "evaluating finished work for strengths and defects",
        "a compression method for video or audio",
        "avoiding rapid flashes that can harm viewers",
        "a format that preserves transparency"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Alpha format” is correctly explained as: a format that preserves transparency (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Flashing safety” mean in this module?",
      "choices": [
        "a visible or audible flaw in finished work",
        "a high-quality format used between production steps",
        "the loudest moment in an audio signal",
        "avoiding rapid flashes that can harm viewers"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Flashing safety” means: avoiding rapid flashes that can harm viewers (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Audio peak”?",
      "choices": [
        "required technical settings for a finished file",
        "a format that preserves transparency",
        "gathering project media into one folder",
        "the loudest moment in an audio signal"
      ],
      "answer": 3,
      "explanation": "Correct: (d). That description matches “Audio peak”: the loudest moment in an audio signal (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to prepare a handoff. Which concept is the best fit?",
      "choices": [
        "Alpha format",
        "Flashing safety",
        "Audio peak",
        "Collect files"
      ],
      "answer": 3,
      "explanation": "Correct: (d). The best fit is “Collect files” because gathering project media into one folder (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Archive”?",
      "choices": [
        "a high-quality format used between production steps",
        "the loudest moment in an audio signal",
        "a stored copy of project and deliverables",
        "evaluating finished work for strengths and defects"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Archive” is correctly explained as: a stored copy of project and deliverables (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 12 — Delivery, Accessibility & Project Handoff: Quick Reference</h3>\n<p><strong>Core idea:</strong> Delivery is part of the craft: the right file, safe motion, and a project others can open.</p>\n<p><strong>Delivery Specs:</strong> the export matches every listed spec.</p>\n<p><strong>Alpha, ProRes, and H.264 Choices:</strong> the format matches transparency and quality needs.</p>\n<p><strong>Captions, Flashing, and Audio Safety:</strong> speech is supported and motion and audio are safe.</p>\n<p><strong>Project Handoff and Archiving:</strong> another editor can open the project without missing-media warnings.</p>\n<p><strong>Portfolio Shot Review:</strong> the review names one strength, one defect, and one next step.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe After Effects, export a finished VFX/composite shot as an H.264 MP4 plus the saved .aep project, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
