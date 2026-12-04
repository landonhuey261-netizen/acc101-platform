// ado109 - Module 12: Render Queue & First Exports
module.exports = {
  "number": 12,
  "slug": "render-queue-first-exports",
  "title": "Render Queue & First Exports",
  "estTime": "3–4 hours",
  "objectives": [
    "Add a composition to the Render Queue and set output location.",
    "Export an H.264 MP4 that matches size, frame rate, and duration.",
    "Export stills and alpha files when the brief needs transparency or review frames.",
    "Name files clearly and run a quality-control pass before delivery.",
    "Deliver motion that respects captions, flashing safety, and readable text."
  ],
  "sections": [
    {
      "heading": "Render Queue Basics",
      "html": "<p>The Render Queue renders compositions using Render Settings and an Output Module. The output path and file name should be set before rendering so the finished file is easy to find.</p>\n<p>In practice, work in this order: add comp to Render Queue;  set output path;  name the file;  start render. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to render before choosing where the file goes. The reliable check is simple: the queue item has the right comp, name, and destination. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "H.264 MP4 Delivery",
      "html": "<p>H.264 MP4 is a common delivery format for web and social video. The export should match the composition size and frame rate unless the brief asks for a different delivery size.</p>\n<p>In practice, work in this order: choose H.264;  match size and frame rate;  render;  check duration. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to export a different size without a brief reason. The reliable check is simple: the MP4 matches the brief size, rate, and duration. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Alpha and Still Exports",
      "html": "<p>A PNG still is useful for review, thumbnails, and checking a single frame. Alpha exports preserve transparency for overlays, but the format and channels must support alpha or the background becomes solid.</p>\n<p>In practice, work in this order: export a PNG still;  choose an alpha format when needed;  check transparency;  label files clearly. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to export H.264 when transparency is required. The reliable check is simple: the still is clear and alpha files show transparency correctly. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "File Naming and Quality Control",
      "html": "<p>Clear names prevent wrong-file delivery, and quality control catches black frames, missing media, clipping, unreadable text, and wrong duration. QC is part of finishing, not an optional extra.</p>\n<p>In practice, work in this order: name files by project and version;  play the export;  check picture, sound, text, and duration;  fix and re-export. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to send the first export without watching it. The reliable check is simple: the file name is clear and QC finds no defects. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Accessible Delivery",
      "html": "<p>Accessible delivery includes captions or transcripts for speech, readable text, controlled flashing, and audio peaks below clipping. These checks protect viewers and make the work usable on more platforms.</p>\n<p>In practice, work in this order: add captions or transcript notes;  check flashing;  check text size;  check audio peaks. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to treat accessibility as a final decoration. The reliable check is simple: speech is supported, flashing is controlled, and text is readable. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Render Queue",
      "def": "the panel that renders compositions to files"
    },
    {
      "term": "Output Module",
      "def": "settings that control format and file output"
    },
    {
      "term": "H.264",
      "def": "a common video codec for MP4 delivery"
    },
    {
      "term": "Codec",
      "def": "a method for compressing and playing video"
    },
    {
      "term": "Alpha channel",
      "def": "transparency information in an image or video"
    },
    {
      "term": "PNG still",
      "def": "a single-frame image export"
    },
    {
      "term": "Quality control",
      "def": "checking a deliverable for defects before sending"
    },
    {
      "term": "Version name",
      "def": "a file name that shows project and revision"
    },
    {
      "term": "Flashing safety",
      "def": "avoiding rapid flashes that can harm viewers"
    },
    {
      "term": "Accessible delivery",
      "def": "finishing work so more viewers can use it"
    }
  ],
  "video": {
    "title": "Export High-Quality Videos in After Effects (Beginner's Guide)",
    "embedUrl": "https://www.youtube.com/embed/FSHMJ2gcC0M",
    "note": "Follow the path from composition to Render Queue to a checked MP4 file.",
    "more": [
      {
        "title": "The Right Way to Export from After Effects in 2026",
        "url": "https://www.youtube.com/watch?v=DmVgmdJ8zYo"
      },
      {
        "title": "How to render and Export mp4 with H264 codec in After Effects",
        "url": "https://www.youtube.com/watch?v=HCsPr7RA9Vs"
      },
      {
        "title": "Exporting in After Effects Ep28/48 [Adobe After Effects for Beginners]",
        "url": "https://www.youtube.com/watch?v=gpoZFHU_oqk"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe After Effects and complete this hands-on step: queue your title comp and set its output path. Save or export the result as the saved .aep project using the file name pattern <em>ado109-m12-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Render Queue Basics.” Step 2: Compare it with the check from the reading: the queue item has the right comp, name, and destination. Step 3: If it fails, fix the most likely cause first — render before choosing where the file goes — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe After Effects and complete this hands-on step: export your sting as H.264 MP4. Save or export the result as a 5–10 second MP4 clip using the file name pattern <em>ado109-m12-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “H.264 MP4 Delivery.” Step 2: Compare it with the check from the reading: the MP4 matches the brief size, rate, and duration. Step 3: If it fails, fix the most likely cause first — export a different size without a brief reason — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe After Effects and complete this hands-on step: export one PNG still and one alpha overlay test. Save or export the result as a PNG still plus an alpha video file using the file name pattern <em>ado109-m12-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Alpha and Still Exports.” Step 2: Compare it with the check from the reading: the still is clear and alpha files show transparency correctly. Step 3: If it fails, fix the most likely cause first — export H.264 when transparency is required — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe After Effects and complete this hands-on step: run QC on your MP4 and write a pass or fix note. Save or export the result as a QC note plus the final MP4 using the file name pattern <em>ado109-m12-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “File Naming and Quality Control.” Step 2: Compare it with the check from the reading: the file name is clear and QC finds no defects. Step 3: If it fails, fix the most likely cause first — send the first export without watching it — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe After Effects and complete this hands-on step: prepare a final MP4 with caption notes and safe motion. Save or export the result as a final MP4 plus caption text using the file name pattern <em>ado109-m12-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Accessible Delivery.” Step 2: Compare it with the check from the reading: speech is supported, flashing is controlled, and text is readable. Step 3: If it fails, fix the most likely cause first — treat accessibility as a final decoration — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe After Effects again and finish the module project: combine the five steps above into one short piece, export a 5–10 second H.264 MP4 motion-graphics clip plus the saved .aep project, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe After Effects and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does “Render Queue” mean in this module?",
      "choices": [
        "the panel that renders compositions to files",
        "a single-frame image export",
        "avoiding rapid flashes that can harm viewers",
        "settings that control format and file output"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Render Queue” means: the panel that renders compositions to files (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Output Module”?",
      "choices": [
        "checking a deliverable for defects before sending",
        "finishing work so more viewers can use it",
        "settings that control format and file output",
        "a common video codec for MP4 delivery"
      ],
      "answer": 2,
      "explanation": "Correct: (c). That description matches “Output Module”: settings that control format and file output (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to export web video. Which concept is the best fit?",
      "choices": [
        "PNG still",
        "Quality control",
        "Version name",
        "H.264"
      ],
      "answer": 3,
      "explanation": "Correct: (d). The best fit is “H.264” because a common video codec for MP4 delivery (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Codec”?",
      "choices": [
        "a method for compressing and playing video",
        "avoiding rapid flashes that can harm viewers",
        "settings that control format and file output",
        "transparency information in an image or video"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Codec” is correctly explained as: a method for compressing and playing video (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Alpha channel” mean in this module?",
      "choices": [
        "finishing work so more viewers can use it",
        "transparency information in an image or video",
        "a common video codec for MP4 delivery",
        "a single-frame image export"
      ],
      "answer": 1,
      "explanation": "Correct: (b). “Alpha channel” means: transparency information in an image or video (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “PNG still”?",
      "choices": [
        "the panel that renders compositions to files",
        "a method for compressing and playing video",
        "a single-frame image export",
        "checking a deliverable for defects before sending"
      ],
      "answer": 2,
      "explanation": "Correct: (c). That description matches “PNG still”: a single-frame image export (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to catch black frames or clipping. Which concept is the best fit?",
      "choices": [
        "Codec",
        "Quality control",
        "Alpha channel",
        "PNG still"
      ],
      "answer": 1,
      "explanation": "Correct: (b). The best fit is “Quality control” because checking a deliverable for defects before sending (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Version name”?",
      "choices": [
        "a common video codec for MP4 delivery",
        "a single-frame image export",
        "avoiding rapid flashes that can harm viewers",
        "a file name that shows project and revision"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Version name” is correctly explained as: a file name that shows project and revision (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 12 — Render Queue & First Exports: Quick Reference</h3>\n<p><strong>Core idea:</strong> A finished export must match the brief and play cleanly outside After Effects.</p>\n<p><strong>Render Queue Basics:</strong> the queue item has the right comp, name, and destination.</p>\n<p><strong>H.264 MP4 Delivery:</strong> the MP4 matches the brief size, rate, and duration.</p>\n<p><strong>Alpha and Still Exports:</strong> the still is clear and alpha files show transparency correctly.</p>\n<p><strong>File Naming and Quality Control:</strong> the file name is clear and QC finds no defects.</p>\n<p><strong>Accessible Delivery:</strong> speech is supported, flashing is controlled, and text is readable.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe After Effects, export a 5–10 second H.264 MP4 motion-graphics clip plus the saved .aep project, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
