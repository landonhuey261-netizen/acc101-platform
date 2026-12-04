// ado111 - Module 12: Export Formats, Captions & Delivery
module.exports = {
  "number": 12,
  "slug": "export-formats-captions-delivery",
  "title": "Export Formats, Captions & Delivery",
  "estTime": "3–4 hours",
  "objectives": [
    "Choose WAV for masters and MP3 or AAC for delivery when size matters.",
    "Choose video formats and settings for web, social, and archive delivery.",
    "Add captions or transcripts so speech remains accessible.",
    "Use metadata and version names so deliverables are findable.",
    "Run final QC on format, loudness, captions, and playback."
  ],
  "sections": [
    {
      "heading": "Audio Formats: WAV, MP3, and AAC",
      "html": "<p>WAV preserves quality for masters and editing, while MP3 and AAC reduce file size for delivery. Lossy files should not replace masters because repeated encoding reduces quality.</p>\n<p>In practice, work in this order: keep a WAV master;  export MP3 or AAC for delivery;  label formats;  archive the master. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to edit from an MP3 when a WAV master exists. The reliable check is simple: the master is lossless and delivery files are labeled. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Video Delivery Formats",
      "html": "<p>Web delivery commonly uses H.264 MP4, while archives may keep higher-quality masters. Resolution, frame rate, bitrate, and audio settings should follow the platform or client spec.</p>\n<p>In practice, work in this order: read the spec;  choose format;  set bitrate and audio;  verify playback. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to archive only a small web MP4. The reliable check is simple: delivery and archive files serve different needs. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Captions and Transcripts",
      "html": "<p>Captions display speech and important sounds with timing, while transcripts provide the text in document form. Accurate captions support deaf and hard-of-hearing viewers and help search and review.</p>\n<p>In practice, work in this order: write caption text;  time captions;  check names and numbers;  export caption file. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to rely on unchecked automatic captions for names and numbers. The reliable check is simple: captions are accurate, timed, and readable. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Metadata, Naming, and Versions",
      "html": "<p>Clear file names and metadata prevent wrong-version delivery. Names should identify project, format, loudness or platform target, and version without relying on memory.</p>\n<p>In practice, work in this order: name files clearly;  add metadata;  keep versions separate;  archive finals. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to send final_final2 files with no version logic. The reliable check is simple: the correct deliverable is identifiable at a glance. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Final Delivery QC",
      "html": "<p>Final QC verifies the actual deliverable: format, duration, loudness, peaks, captions, and playback on a normal player. A file is finished only when the delivered copy passes, not when the session looks correct.</p>\n<p>In practice, work in this order: play the deliverable;  measure loudness;  check captions;  confirm format and duration. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to deliver from session settings without checking the file. The reliable check is simple: the delivered file passes technical and accessibility checks. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Lossless",
      "def": "audio stored without discarding quality data"
    },
    {
      "term": "Lossy",
      "def": "audio compressed by discarding some data"
    },
    {
      "term": "Archive master",
      "def": "a high-quality file kept for future use"
    },
    {
      "term": "Web delivery",
      "def": "a file optimized for online playback"
    },
    {
      "term": "Caption file",
      "def": "a timed text file for speech and sounds"
    },
    {
      "term": "Automatic captions",
      "def": "machine-generated captions that need review"
    },
    {
      "term": "Metadata",
      "def": "information stored with a file such as title or description"
    },
    {
      "term": "Version",
      "def": "a numbered revision of a file"
    },
    {
      "term": "Final QC",
      "def": "last verification of the actual deliverable"
    },
    {
      "term": "Deliverable",
      "def": "the final file sent to a client or platform"
    }
  ],
  "video": {
    "title": "Adobe Media Encoder - Lesson 58 - Starting Encoding Queue when Idle",
    "embedUrl": "https://www.youtube.com/embed/NG9KE3i57DA",
    "note": "Follow format, captions, loudness, and file checks through final delivery.",
    "more": [
      {
        "title": "Adobe Media Encoder - Lesson 60 - Changing Media Cache Settings",
        "url": "https://www.youtube.com/watch?v=sgDWEzYLiQI"
      },
      {
        "title": "The Right Way to Export from After Effects in 2026",
        "url": "https://www.youtube.com/watch?v=DmVgmdJ8zYo"
      },
      {
        "title": "How to render and Export mp4 with H264 codec in After Effects",
        "url": "https://www.youtube.com/watch?v=HCsPr7RA9Vs"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Audition and complete this hands-on step: export WAV and MP3 versions of one voice clip. Save or export the result as a WAV master plus MP3 using the file name pattern <em>ado111-m12-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Audio Formats: WAV, MP3, and AAC.” Step 2: Compare it with the check from the reading: the master is lossless and delivery files are labeled. Step 3: If it fails, fix the most likely cause first — edit from an MP3 when a WAV master exists — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe Audition and complete this hands-on step: export web MP4 and archive master versions. Save or export the result as two video files using the file name pattern <em>ado111-m12-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Video Delivery Formats.” Step 2: Compare it with the check from the reading: delivery and archive files serve different needs. Step 3: If it fails, fix the most likely cause first — archive only a small web MP4 — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe Audition and complete this hands-on step: caption a 30-second spoken clip. Save or export the result as a caption file plus encoded video using the file name pattern <em>ado111-m12-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Captions and Transcripts.” Step 2: Compare it with the check from the reading: captions are accurate, timed, and readable. Step 3: If it fails, fix the most likely cause first — rely on unchecked automatic captions for names and numbers — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe Audition and complete this hands-on step: rename exports with project, format, and version. Save or export the result as renamed delivery files using the file name pattern <em>ado111-m12-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Metadata, Naming, and Versions.” Step 2: Compare it with the check from the reading: the correct deliverable is identifiable at a glance. Step 3: If it fails, fix the most likely cause first — send final_final2 files with no version logic — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe Audition and complete this hands-on step: run final QC on an encoded video with captions. Save or export the result as a QC note plus final file using the file name pattern <em>ado111-m12-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Final Delivery QC.” Step 2: Compare it with the check from the reading: the delivered file passes technical and accessibility checks. Step 3: If it fails, fix the most likely cause first — deliver from session settings without checking the file — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe Audition again and finish the module project: combine the five steps above into one short piece, export a cleaned WAV master plus an MP3 or encoded video export and the saved Audition session, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe Audition and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does “Lossless” mean in this module?",
      "choices": [
        "audio stored without discarding quality data",
        "machine-generated captions that need review",
        "last verification of the actual deliverable",
        "audio compressed by discarding some data"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Lossless” means: audio stored without discarding quality data (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Lossy”?",
      "choices": [
        "information stored with a file such as title or description",
        "the final file sent to a client or platform",
        "audio compressed by discarding some data",
        "a high-quality file kept for future use"
      ],
      "answer": 2,
      "explanation": "Correct: (c). That description matches “Lossy”: audio compressed by discarding some data (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to protect future edits. Which concept is the best fit?",
      "choices": [
        "Archive master",
        "Automatic captions",
        "Metadata",
        "Version"
      ],
      "answer": 0,
      "explanation": "Correct: (a). The best fit is “Archive master” because a high-quality file kept for future use (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Web delivery”?",
      "choices": [
        "last verification of the actual deliverable",
        "audio compressed by discarding some data",
        "a timed text file for speech and sounds",
        "a file optimized for online playback"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Web delivery” is correctly explained as: a file optimized for online playback (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Caption file” mean in this module?",
      "choices": [
        "a timed text file for speech and sounds",
        "the final file sent to a client or platform",
        "a high-quality file kept for future use",
        "machine-generated captions that need review"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Caption file” means: a timed text file for speech and sounds (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Automatic captions”?",
      "choices": [
        "audio stored without discarding quality data",
        "a file optimized for online playback",
        "information stored with a file such as title or description",
        "machine-generated captions that need review"
      ],
      "answer": 3,
      "explanation": "Correct: (d). That description matches “Automatic captions”: machine-generated captions that need review (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to identify deliverables. Which concept is the best fit?",
      "choices": [
        "Web delivery",
        "Caption file",
        "Metadata",
        "Automatic captions"
      ],
      "answer": 2,
      "explanation": "Correct: (c). The best fit is “Metadata” because information stored with a file such as title or description (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Version”?",
      "choices": [
        "a high-quality file kept for future use",
        "machine-generated captions that need review",
        "a numbered revision of a file",
        "last verification of the actual deliverable"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Version” is correctly explained as: a numbered revision of a file (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 12 — Export Formats, Captions & Delivery: Quick Reference</h3>\n<p><strong>Core idea:</strong> Delivery formats must match platform, accessibility, and archive needs.</p>\n<p><strong>Audio Formats: WAV, MP3, and AAC:</strong> the master is lossless and delivery files are labeled.</p>\n<p><strong>Video Delivery Formats:</strong> delivery and archive files serve different needs.</p>\n<p><strong>Captions and Transcripts:</strong> captions are accurate, timed, and readable.</p>\n<p><strong>Metadata, Naming, and Versions:</strong> the correct deliverable is identifiable at a glance.</p>\n<p><strong>Final Delivery QC:</strong> the delivered file passes technical and accessibility checks.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe Audition, export a cleaned WAV master plus an MP3 or encoded video export and the saved Audition session, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
