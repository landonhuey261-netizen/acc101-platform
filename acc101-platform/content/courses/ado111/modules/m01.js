// ado111 - Module 1: Audition Tour: Waveform vs Multitrack
module.exports = {
  "number": 1,
  "slug": "audition-tour-waveform-multitrack",
  "title": "Audition Tour: Waveform vs Multitrack",
  "estTime": "3–4 hours",
  "objectives": [
    "Choose Waveform for file repair and Multitrack for arranging clips.",
    "Use Files, Editor, Effects Rack, and meters without guessing.",
    "Choose sample rate and bit depth for clean recording and delivery.",
    "Explain which edits change the file and which only change playback.",
    "Save sessions, masters, and exports in a clear folder structure."
  ],
  "sections": [
    {
      "heading": "Two Editors, Two Jobs",
      "html": "<p>The Waveform Editor edits one audio file directly, which suits repair and destructive cleanup. The Multitrack Editor arranges clips on tracks with non-destructive edits, which suits podcasts, voice plus music, and video sound.</p>\n<p>In practice, work in this order: open a file in Waveform;  open a session in Multitrack;  compare editing behavior;  choose by job. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to repair a single file by rebuilding a whole multitrack session. The reliable check is simple: the editor matches whether the job is file repair or clip arrangement. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Panels, Meters, and Workspaces",
      "html": "<p>The Files panel manages media, the Editor shows the waveform or multitrack, the Effects Rack holds processing, and meters show levels. Workspaces arrange panels for recording, editing, or mixing tasks.</p>\n<p>In practice, work in this order: open the Files panel;  select a clip;  add an effect in the rack;  watch meters. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to adjust effects without watching meters. The reliable check is simple: you can name the panel controlling each change. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Sample Rate and Bit Depth",
      "html": "<p>Sample rate is how often audio is measured each second, and bit depth is how finely each sample stores level. Common voice work uses 48 kHz for video and 44.1 kHz for music, with 24-bit recording giving useful headroom.</p>\n<p>In practice, work in this order: choose sample rate;  choose bit depth;  record a test;  save a WAV master. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to record at a rate that conflicts with the video project. The reliable check is simple: sample rate matches the project and the WAV master is saved. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Destructive and Non-Destructive Edits",
      "html": "<p>Waveform edits can change the file when saved, while multitrack clip edits usually leave source files intact. Knowing the difference protects originals and makes revisions safer.</p>\n<p>In practice, work in this order: edit a copy in Waveform;  trim a clip in Multitrack;  compare source files;  keep originals safe. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to overwrite the only original recording. The reliable check is simple: originals remain safe and edits can be revised. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Saving Sessions and Masters",
      "html": "<p>A session stores arrangement and settings, a WAV master preserves quality, and an MP3 or encoded file is for delivery. Keeping these separate prevents sending a low-quality delivery file when a master is needed later.</p>\n<p>In practice, work in this order: save the session;  export a WAV master;  export a delivery file;  name versions clearly. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to keep only an MP3 and delete the master. The reliable check is simple: session, WAV master, and delivery file are saved separately. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Waveform Editor",
      "def": "the editor for direct work on one audio file"
    },
    {
      "term": "Multitrack Editor",
      "def": "the editor for arranging clips on multiple tracks"
    },
    {
      "term": "Effects Rack",
      "def": "the panel where audio effects are stacked and adjusted"
    },
    {
      "term": "Meter",
      "def": "a display showing audio level and peaks"
    },
    {
      "term": "Sample rate",
      "def": "how many audio samples are captured each second"
    },
    {
      "term": "Bit depth",
      "def": "how finely each sample stores audio level"
    },
    {
      "term": "Destructive edit",
      "def": "an edit that changes the saved audio file"
    },
    {
      "term": "Non-destructive edit",
      "def": "an edit that changes playback without changing the source file"
    },
    {
      "term": "Master",
      "def": "a high-quality final audio file kept for future use"
    },
    {
      "term": "Session",
      "def": "a project file storing tracks, edits, and settings"
    }
  ],
  "video": {
    "title": "Getting Started with Adobe Audition - Complete Beginner Tutorial",
    "embedUrl": "https://www.youtube.com/embed/sBwKEBVeH-w",
    "note": "Watch how the same audio behaves differently in Waveform and Multitrack editors.",
    "more": [
      {
        "title": "Learn How to Use Adobe Audition in 8 minutes!",
        "url": "https://www.youtube.com/watch?v=mUD5blawjyE"
      },
      {
        "title": "How to Record, Edit & Process Voice Audio in Adobe Audition",
        "url": "https://www.youtube.com/watch?v=x0frwvV0-FI"
      },
      {
        "title": "Adobe Audition CC 2018 Tutorial",
        "url": "https://www.youtube.com/watch?v=_0OZPx4FyD4"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Audition and complete this hands-on step: open one voice file in Waveform and place it in a Multitrack session. Save or export the result as the saved Audition session using the file name pattern <em>ado111-m01-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Two Editors, Two Jobs.” Step 2: Compare it with the check from the reading: the editor matches whether the job is file repair or clip arrangement. Step 3: If it fails, fix the most likely cause first — repair a single file by rebuilding a whole multitrack session — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe Audition and complete this hands-on step: set up an editing workspace and label your panels by task. Save or export the result as the saved Audition session using the file name pattern <em>ado111-m01-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Panels, Meters, and Workspaces.” Step 2: Compare it with the check from the reading: you can name the panel controlling each change. Step 3: If it fails, fix the most likely cause first — adjust effects without watching meters — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe Audition and complete this hands-on step: record a 10-second test at 48 kHz and save it as WAV. Save or export the result as a WAV test file using the file name pattern <em>ado111-m01-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Sample Rate and Bit Depth.” Step 2: Compare it with the check from the reading: sample rate matches the project and the WAV master is saved. Step 3: If it fails, fix the most likely cause first — record at a rate that conflicts with the video project — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe Audition and complete this hands-on step: make a destructive edit on a copy and a non-destructive trim in a session. Save or export the result as a copied WAV plus the saved session using the file name pattern <em>ado111-m01-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Destructive and Non-Destructive Edits.” Step 2: Compare it with the check from the reading: originals remain safe and edits can be revised. Step 3: If it fails, fix the most likely cause first — overwrite the only original recording — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe Audition and complete this hands-on step: save a session with a WAV master and MP3 delivery file. Save or export the result as a session, WAV master, and MP3 using the file name pattern <em>ado111-m01-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Saving Sessions and Masters.” Step 2: Compare it with the check from the reading: session, WAV master, and delivery file are saved separately. Step 3: If it fails, fix the most likely cause first — keep only an MP3 and delete the master — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe Audition again and finish the module project: combine the five steps above into one short piece, export a cleaned WAV master plus an MP3 or encoded video export and the saved Audition session, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe Audition and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Which description best matches “Waveform Editor”?",
      "choices": [
        "the editor for direct work on one audio file",
        "how many audio samples are captured each second",
        "an edit that changes playback without changing the source file",
        "a display showing audio level and peaks"
      ],
      "answer": 0,
      "explanation": "Correct: (a). That description matches “Waveform Editor”: the editor for direct work on one audio file (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to mix voice with music. Which concept is the best fit?",
      "choices": [
        "Meter",
        "Sample rate",
        "Bit depth",
        "Multitrack Editor"
      ],
      "answer": 3,
      "explanation": "Correct: (d). The best fit is “Multitrack Editor” because the editor for arranging clips on multiple tracks (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Effects Rack”?",
      "choices": [
        "an edit that changes the saved audio file",
        "a project file storing tracks, edits, and settings",
        "how finely each sample stores audio level",
        "the panel where audio effects are stacked and adjusted"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Effects Rack” is correctly explained as: the panel where audio effects are stacked and adjusted (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Meter” mean in this module?",
      "choices": [
        "an edit that changes playback without changing the source file",
        "a display showing audio level and peaks",
        "the editor for direct work on one audio file",
        "an edit that changes the saved audio file"
      ],
      "answer": 1,
      "explanation": "Correct: (b). “Meter” means: a display showing audio level and peaks (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Sample rate”?",
      "choices": [
        "how many audio samples are captured each second",
        "a high-quality final audio file kept for future use",
        "the editor for arranging clips on multiple tracks",
        "an edit that changes playback without changing the source file"
      ],
      "answer": 0,
      "explanation": "Correct: (a). That description matches “Sample rate”: how many audio samples are captured each second (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to record with headroom. Which concept is the best fit?",
      "choices": [
        "Multitrack Editor",
        "Effects Rack",
        "Meter",
        "Bit depth"
      ],
      "answer": 3,
      "explanation": "Correct: (d). The best fit is “Bit depth” because how finely each sample stores audio level (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Destructive edit”?",
      "choices": [
        "the editor for direct work on one audio file",
        "a display showing audio level and peaks",
        "a project file storing tracks, edits, and settings",
        "an edit that changes the saved audio file"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Destructive edit” is correctly explained as: an edit that changes the saved audio file (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Non-destructive edit” mean in this module?",
      "choices": [
        "an edit that changes playback without changing the source file",
        "the editor for arranging clips on multiple tracks",
        "how many audio samples are captured each second",
        "the editor for direct work on one audio file"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Non-destructive edit” means: an edit that changes playback without changing the source file (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 1 — Audition Tour: Waveform vs Multitrack: Quick Reference</h3>\n<p><strong>Core idea:</strong> Waveform editing changes one file; multitrack editing arranges many clips in a session.</p>\n<p><strong>Two Editors, Two Jobs:</strong> the editor matches whether the job is file repair or clip arrangement.</p>\n<p><strong>Panels, Meters, and Workspaces:</strong> you can name the panel controlling each change.</p>\n<p><strong>Sample Rate and Bit Depth:</strong> sample rate matches the project and the WAV master is saved.</p>\n<p><strong>Destructive and Non-Destructive Edits:</strong> originals remain safe and edits can be revised.</p>\n<p><strong>Saving Sessions and Masters:</strong> session, WAV master, and delivery file are saved separately.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe Audition, export a cleaned WAV master plus an MP3 or encoded video export and the saved Audition session, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
