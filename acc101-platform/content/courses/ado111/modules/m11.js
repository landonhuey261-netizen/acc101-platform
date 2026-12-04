// ado111 - Module 11: Media Encoder: Presets & Queues
module.exports = {
  "number": 11,
  "slug": "media-encoder-presets-queues",
  "title": "Media Encoder: Presets & Queues",
  "estTime": "3–4 hours",
  "objectives": [
    "Use the Queue, Preset Browser, and Encoding panels correctly.",
    "Choose H.264 presets and bitrate for quality and file size.",
    "Save custom presets and use watch folders for repeated exports.",
    "Create multiple outputs and stitched files from queued media.",
    "Diagnose encoding failures and verify encoded files."
  ],
  "sections": [
    {
      "heading": "Media Encoder Tour",
      "html": "<p>Media Encoder queues items for encoding, presets store output settings, and the Encoding panel shows progress. Separating queue, preset, and output path prevents wrong-format deliveries.</p>\n<p>In practice, work in this order: add an item to the queue;  choose a preset;  set output path;  start encoding. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to encode before checking preset and output path. The reliable check is simple: the queue item has the right preset, name, and destination. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "H.264 Presets and Bitrate",
      "html": "<p>Bitrate controls how much data is used each second; higher bitrate usually improves quality and increases file size. Presets are starting points that should match resolution, frame rate, and platform needs.</p>\n<p>In practice, work in this order: choose an H.264 preset;  check bitrate;  estimate file size;  encode a test. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to use maximum bitrate for every file. The reliable check is simple: quality and file size fit the delivery need. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Custom Presets and Watch Folders",
      "html": "<p>Custom presets store repeated delivery settings so exports stay consistent. Watch folders encode files placed into them, which helps repeated batches but requires careful preset and destination checks.</p>\n<p>In practice, work in this order: save a custom preset;  test it;  set a watch folder;  verify output. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to use a watch folder without testing its preset. The reliable check is simple: repeated exports use the same correct settings. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Multiple Outputs and Stitching",
      "html": "<p>One source can produce several outputs for different platforms. Stitching combines multiple source files into one encoded output when a single deliverable is required.</p>\n<p>In practice, work in this order: add outputs;  set platform presets;  stitch sources if needed;  verify each file. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to assume one preset fits every platform. The reliable check is simple: each output matches its platform need. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Encoding QC and Failures",
      "html": "<p>Encoding failures can come from missing media, unsupported settings, disk space, or corrupted sources. QC plays the encoded file outside the encoder to confirm picture, sound, captions, and duration.</p>\n<p>In practice, work in this order: read the failure message;  check source and disk;  re-encode;  play the output. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to send an encoded file without playing it. The reliable check is simple: the output plays correctly and failures are explained. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Queue",
      "def": "a list of items waiting to encode"
    },
    {
      "term": "Preset",
      "def": "saved export settings for a delivery target"
    },
    {
      "term": "Bitrate",
      "def": "data used per second in an encoded file"
    },
    {
      "term": "H.264",
      "def": "a common video codec for MP4 delivery"
    },
    {
      "term": "Saved export preset",
      "def": "a user-saved Media Encoder setting"
    },
    {
      "term": "Watch folder",
      "def": "a folder that automatically encodes added files"
    },
    {
      "term": "Multiple outputs",
      "def": "several encoded files made from one source"
    },
    {
      "term": "Stitching",
      "def": "combining multiple sources into one output"
    },
    {
      "term": "Encoding failure",
      "def": "an error that stops media conversion"
    },
    {
      "term": "Playback QC",
      "def": "playing an encoded file to verify it"
    }
  ],
  "video": {
    "title": "Adobe Media Encoder - Lesson 13 - Bitrate Settings Overview",
    "embedUrl": "https://www.youtube.com/embed/UqG9FIqhZTM",
    "note": "Watch queue items, presets, output paths, and encoding progress work together.",
    "more": [
      {
        "title": "How to Create Stitched Clips in Adobe Media Encoder",
        "url": "https://www.youtube.com/watch?v=rnU0pMbYEZk"
      },
      {
        "title": "Adobe Media Encoder - Lesson 52 - Renaming, Duplicating and Deleting Presets",
        "url": "https://www.youtube.com/watch?v=Yd_97XalE9s"
      },
      {
        "title": "Adobe Media Encoder - Lesson 22 - Removing Items from Queue",
        "url": "https://www.youtube.com/watch?v=wQMq7h_zWow"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Audition and complete this hands-on step: queue one video file with a chosen preset. Save or export the result as an encoded MP4 file using the file name pattern <em>ado111-m11-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Media Encoder Tour.” Step 2: Compare it with the check from the reading: the queue item has the right preset, name, and destination. Step 3: If it fails, fix the most likely cause first — encode before checking preset and output path — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe Audition and complete this hands-on step: encode the same clip at two bitrates and compare. Save or export the result as two MP4 test files using the file name pattern <em>ado111-m11-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “H.264 Presets and Bitrate.” Step 2: Compare it with the check from the reading: quality and file size fit the delivery need. Step 3: If it fails, fix the most likely cause first — use maximum bitrate for every file — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe Audition and complete this hands-on step: create a custom preset and encode two files with it. Save or export the result as two encoded files using the file name pattern <em>ado111-m11-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Custom Presets and Watch Folders.” Step 2: Compare it with the check from the reading: repeated exports use the same correct settings. Step 3: If it fails, fix the most likely cause first — use a watch folder without testing its preset — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe Audition and complete this hands-on step: encode one clip for web and vertical delivery. Save or export the result as two encoded files using the file name pattern <em>ado111-m11-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Multiple Outputs and Stitching.” Step 2: Compare it with the check from the reading: each output matches its platform need. Step 3: If it fails, fix the most likely cause first — assume one preset fits every platform — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe Audition and complete this hands-on step: encode a file and run playback QC. Save or export the result as a QC-checked encoded file using the file name pattern <em>ado111-m11-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Encoding QC and Failures.” Step 2: Compare it with the check from the reading: the output plays correctly and failures are explained. Step 3: If it fails, fix the most likely cause first — send an encoded file without playing it — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe Audition again and finish the module project: combine the five steps above into one short piece, export a cleaned WAV master plus an MP3 or encoded video export and the saved Audition session, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe Audition and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Which choice correctly explains “Queue”?",
      "choices": [
        "a list of items waiting to encode",
        "a user-saved Media Encoder setting",
        "combining multiple sources into one output",
        "a common video codec for MP4 delivery"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Queue” is correctly explained as: a list of items waiting to encode (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Preset” mean in this module?",
      "choices": [
        "a folder that automatically encodes added files",
        "an error that stops media conversion",
        "saved export settings for a delivery target",
        "a user-saved Media Encoder setting"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Preset” means: saved export settings for a delivery target (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Bitrate”?",
      "choices": [
        "data used per second in an encoded file",
        "several encoded files made from one source",
        "playing an encoded file to verify it",
        "a folder that automatically encodes added files"
      ],
      "answer": 0,
      "explanation": "Correct: (a). That description matches “Bitrate”: data used per second in an encoded file (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to encode web video. Which concept is the best fit?",
      "choices": [
        "Watch folder",
        "Multiple outputs",
        "Stitching",
        "H.264"
      ],
      "answer": 3,
      "explanation": "Correct: (d). The best fit is “H.264” because a common video codec for MP4 delivery (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Saved export preset”?",
      "choices": [
        "an error that stops media conversion",
        "saved export settings for a delivery target",
        "a user-saved Media Encoder setting",
        "combining multiple sources into one output"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Saved export preset” is correctly explained as: a user-saved Media Encoder setting (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Watch folder” mean in this module?",
      "choices": [
        "a folder that automatically encodes added files",
        "playing an encoded file to verify it",
        "data used per second in an encoded file",
        "an error that stops media conversion"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Watch folder” means: a folder that automatically encodes added files (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Multiple outputs”?",
      "choices": [
        "a list of items waiting to encode",
        "several encoded files made from one source",
        "a common video codec for MP4 delivery",
        "playing an encoded file to verify it"
      ],
      "answer": 1,
      "explanation": "Correct: (b). That description matches “Multiple outputs”: several encoded files made from one source (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to make one deliverable. Which concept is the best fit?",
      "choices": [
        "H.264",
        "Saved export preset",
        "Watch folder",
        "Stitching"
      ],
      "answer": 3,
      "explanation": "Correct: (d). The best fit is “Stitching” because combining multiple sources into one output (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 11 — Media Encoder: Presets & Queues: Quick Reference</h3>\n<p><strong>Core idea:</strong> Media Encoder turns finished media into delivery files with presets and queues.</p>\n<p><strong>Media Encoder Tour:</strong> the queue item has the right preset, name, and destination.</p>\n<p><strong>H.264 Presets and Bitrate:</strong> quality and file size fit the delivery need.</p>\n<p><strong>Custom Presets and Watch Folders:</strong> repeated exports use the same correct settings.</p>\n<p><strong>Multiple Outputs and Stitching:</strong> each output matches its platform need.</p>\n<p><strong>Encoding QC and Failures:</strong> the output plays correctly and failures are explained.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe Audition, export a cleaned WAV master plus an MP3 or encoded video export and the saved Audition session, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
