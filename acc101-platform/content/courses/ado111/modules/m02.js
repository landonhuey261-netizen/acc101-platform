// ado111 - Module 2: Recording Clean Audio
module.exports = {
  "number": 2,
  "slug": "recording-clean-audio",
  "title": "Recording Clean Audio",
  "estTime": "3–4 hours",
  "objectives": [
    "Place the microphone for clear voice and low room noise.",
    "Set recording levels with headroom below clipping.",
    "Reduce room noise before recording instead of relying on repair.",
    "Prevent plosives and harsh sibilance during recording.",
    "Choose takes and back up recordings before editing."
  ],
  "sections": [
    {
      "heading": "Microphone Choice and Placement",
      "html": "<p>Microphone distance changes tone and room sound. A close, slightly off-axis microphone usually gives clearer voice and less room echo than a distant microphone across a hard room.</p>\n<p>In practice, work in this order: place the mic close;  angle it slightly off-axis;  record a test;  listen for room echo. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to record from across a reflective room. The reliable check is simple: voice is clear and room echo is low. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Recording Levels and Headroom",
      "html": "<p>Recording levels should be strong but leave headroom for loud moments. Peaks around -12 to -6 dBFS during recording leave room for emphasis without clipping distortion.</p>\n<p>In practice, work in this order: set input gain;  speak at performance level;  watch peaks;  leave headroom. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to record so loud that peaks clip. The reliable check is simple: peaks stay below clipping with headroom. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Room Noise and Quiet Takes",
      "html": "<p>Fans, traffic, computer noise, and hard walls enter every take. Quieting the room and recording a few seconds of room tone gives repair tools a cleaner starting point.</p>\n<p>In practice, work in this order: silence fans;  close doors;  record room tone;  record the take. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to plan to fix loud room noise later. The reliable check is simple: the take starts quiet and room tone is captured. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Plosives, Sibilance, and Mouth Noise",
      "html": "<p>Plosives are bursts from P and B sounds, and sibilance is harsh S energy. Slight off-axis placement, a pop filter, and steady distance reduce these problems before repair.</p>\n<p>In practice, work in this order: angle the mic;  use a pop filter if available;  keep distance steady;  record problem words. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to speak straight into the mic at very close range. The reliable check is simple: P sounds are controlled and S sounds are not harsh. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Take Selection and Backups",
      "html": "<p>A good take has clear words, safe levels, and low noise. Backing up raw recordings before editing protects the session if a destructive edit goes wrong.</p>\n<p>In practice, work in this order: listen to takes;  mark the best take;  copy raw files;  save the session. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to edit the only raw recording without a backup. The reliable check is simple: the best take is marked and raw files are backed up. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Off-axis",
      "def": "speaking slightly across the microphone rather than straight into it"
    },
    {
      "term": "Room echo",
      "def": "reflected sound that makes recordings hollow"
    },
    {
      "term": "Headroom",
      "def": "space between peaks and clipping"
    },
    {
      "term": "dBFS",
      "def": "decibels relative to digital full scale"
    },
    {
      "term": "Room tone",
      "def": "the background sound of a recording space"
    },
    {
      "term": "Noise floor",
      "def": "the level of background noise in a recording"
    },
    {
      "term": "Plosive",
      "def": "a burst of air from P or B sounds"
    },
    {
      "term": "Sibilance",
      "def": "harsh high-frequency S sound energy"
    },
    {
      "term": "Take",
      "def": "one recorded attempt at a performance"
    },
    {
      "term": "Backup",
      "def": "a safe copy of important files"
    }
  ],
  "video": {
    "title": "Make Your Audio and Voice Sound Better – Audition CC Tutorial",
    "embedUrl": "https://www.youtube.com/embed/uHDuhRRyyOc",
    "note": "Listen for level, room noise, and microphone distance before effects are added.",
    "more": [
      {
        "title": "How to make voice sound better in Adobe Audition (2026)",
        "url": "https://www.youtube.com/watch?v=2-7GXlcXbI4"
      },
      {
        "title": "How To Process Your Audio For Voice Over",
        "url": "https://www.youtube.com/watch?v=mAimsZsQ6oE"
      },
      {
        "title": "The Effects Every ACX Narrator Should Master",
        "url": "https://www.youtube.com/watch?v=0GhG4lHkIHo"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Audition and complete this hands-on step: record the same sentence near and far from the mic. Save or export the result as two WAV test files using the file name pattern <em>ado111-m02-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Microphone Choice and Placement.” Step 2: Compare it with the check from the reading: voice is clear and room echo is low. Step 3: If it fails, fix the most likely cause first — record from across a reflective room — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe Audition and complete this hands-on step: record a loud and soft sentence with safe peaks. Save or export the result as a WAV recording using the file name pattern <em>ado111-m02-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Recording Levels and Headroom.” Step 2: Compare it with the check from the reading: peaks stay below clipping with headroom. Step 3: If it fails, fix the most likely cause first — record so loud that peaks clip — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe Audition and complete this hands-on step: record 5 seconds of room tone and a clean voice take. Save or export the result as a WAV take with room tone using the file name pattern <em>ado111-m02-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Room Noise and Quiet Takes.” Step 2: Compare it with the check from the reading: the take starts quiet and room tone is captured. Step 3: If it fails, fix the most likely cause first — plan to fix loud room noise later — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe Audition and complete this hands-on step: record a sentence with many P and S sounds. Save or export the result as a WAV voice test using the file name pattern <em>ado111-m02-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Plosives, Sibilance, and Mouth Noise.” Step 2: Compare it with the check from the reading: P sounds are controlled and S sounds are not harsh. Step 3: If it fails, fix the most likely cause first — speak straight into the mic at very close range — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe Audition and complete this hands-on step: record three takes and mark the best one. Save or export the result as a session with marked takes using the file name pattern <em>ado111-m02-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Take Selection and Backups.” Step 2: Compare it with the check from the reading: the best take is marked and raw files are backed up. Step 3: If it fails, fix the most likely cause first — edit the only raw recording without a backup — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe Audition again and finish the module project: combine the five steps above into one short piece, export a cleaned WAV master plus an MP3 or encoded video export and the saved Audition session, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe Audition and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "A learner needs to reduce harsh plosives. Which concept is the best fit?",
      "choices": [
        "dBFS",
        "Room tone",
        "Off-axis",
        "Noise floor"
      ],
      "answer": 2,
      "explanation": "Correct: (c). The best fit is “Off-axis” because speaking slightly across the microphone rather than straight into it (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Room echo”?",
      "choices": [
        "reflected sound that makes recordings hollow",
        "a burst of air from P or B sounds",
        "a safe copy of important files",
        "space between peaks and clipping"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Room echo” is correctly explained as: reflected sound that makes recordings hollow (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Headroom” mean in this module?",
      "choices": [
        "space between peaks and clipping",
        "harsh high-frequency S sound energy",
        "speaking slightly across the microphone rather than straight into it",
        "decibels relative to digital full scale"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Headroom” means: space between peaks and clipping (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “dBFS”?",
      "choices": [
        "one recorded attempt at a performance",
        "decibels relative to digital full scale",
        "reflected sound that makes recordings hollow",
        "the background sound of a recording space"
      ],
      "answer": 1,
      "explanation": "Correct: (b). That description matches “dBFS”: decibels relative to digital full scale (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to help noise repair. Which concept is the best fit?",
      "choices": [
        "Room echo",
        "Headroom",
        "dBFS",
        "Room tone"
      ],
      "answer": 3,
      "explanation": "Correct: (d). The best fit is “Room tone” because the background sound of a recording space (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Noise floor”?",
      "choices": [
        "speaking slightly across the microphone rather than straight into it",
        "decibels relative to digital full scale",
        "the level of background noise in a recording",
        "a burst of air from P or B sounds"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Noise floor” is correctly explained as: the level of background noise in a recording (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Plosive” mean in this module?",
      "choices": [
        "reflected sound that makes recordings hollow",
        "the background sound of a recording space",
        "harsh high-frequency S sound energy",
        "a burst of air from P or B sounds"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Plosive” means: a burst of air from P or B sounds (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Sibilance”?",
      "choices": [
        "space between peaks and clipping",
        "the level of background noise in a recording",
        "harsh high-frequency S sound energy",
        "one recorded attempt at a performance"
      ],
      "answer": 2,
      "explanation": "Correct: (c). That description matches “Sibilance”: harsh high-frequency S sound energy (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 2 — Recording Clean Audio: Quick Reference</h3>\n<p><strong>Core idea:</strong> Clean recording prevents repair work that software cannot fully undo.</p>\n<p><strong>Microphone Choice and Placement:</strong> voice is clear and room echo is low.</p>\n<p><strong>Recording Levels and Headroom:</strong> peaks stay below clipping with headroom.</p>\n<p><strong>Room Noise and Quiet Takes:</strong> the take starts quiet and room tone is captured.</p>\n<p><strong>Plosives, Sibilance, and Mouth Noise:</strong> P sounds are controlled and S sounds are not harsh.</p>\n<p><strong>Take Selection and Backups:</strong> the best take is marked and raw files are backed up.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe Audition, export a cleaned WAV master plus an MP3 or encoded video export and the saved Audition session, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
