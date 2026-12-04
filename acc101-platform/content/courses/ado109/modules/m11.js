// ado109 - Module 11: Audio in After Effects & Sync Basics
module.exports = {
  "number": 11,
  "slug": "audio-sync-after-effects",
  "title": "Audio in After Effects & Sync Basics",
  "estTime": "3–4 hours",
  "objectives": [
    "Import audio and read its waveform for timing cues.",
    "Set audio levels so peaks stay clear and below clipping.",
    "Sync keyframes to beats without making motion frantic.",
    "Time text to speech and support it with captions.",
    "Check audio in preview and in the exported file."
  ],
  "sections": [
    {
      "heading": "Importing Audio and Waveforms",
      "html": "<p>An audio waveform shows loud and quiet moments over time. Peaks can mark beats or stressed words, giving visual animation clear sync points.</p>\n<p>In practice, work in this order: import audio;  show the waveform;  find peaks;  place markers. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to animate without listening to the audio. The reliable check is simple: markers sit on the beats or stressed words. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Audio Levels and Safe Peaks",
      "html": "<p>Audio Levels control how loud a layer plays. Peaks that hit clipping distort, so levels should leave headroom and still keep speech clear above music or effects.</p>\n<p>In practice, work in this order: open Audio Levels;  watch meters;  lower peaks;  check speech clarity. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to push levels until meters clip. The reliable check is simple: peaks stay below clipping and speech remains clear. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Syncing Motion to Beats",
      "html": "<p>Beat sync places visual hits on musical accents. A few clear hits feel energetic, while syncing every tiny sound can make motion nervous and tiring.</p>\n<p>In practice, work in this order: mark beats;  place keyframes on accents;  ease between hits;  preview energy. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to sync every small noise. The reliable check is simple: visual hits land on clear accents and motion stays calm. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Speech Timing and Captions",
      "html": "<p>Speech timing decides when words should appear and how long they should stay. Captions or a transcript carry the meaning for viewers who cannot hear the audio, and on-screen text should not fight the captions for attention.</p>\n<p>In practice, work in this order: listen to speech;  time text to phrases;  write captions;  check reading time. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to show all text at once while speech continues. The reliable check is simple: text follows phrases and captions carry the speech. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Audio Preview and Export Checks",
      "html": "<p>Preview audio can differ from the exported file if levels, work area, or output settings are wrong. The exported MP4 must be played outside After Effects to confirm sound, sync, and duration.</p>\n<p>In practice, work in this order: preview with audio;  set the work area;  export;  play the MP4 outside the app. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to trust the timeline without playing the export. The reliable check is simple: the exported file has correct sound, sync, and duration. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Waveform",
      "def": "a visual graph of audio loudness over time"
    },
    {
      "term": "Marker",
      "def": "a labeled point in time used for sync or notes"
    },
    {
      "term": "Audio Levels",
      "def": "controls for layer loudness and stereo balance"
    },
    {
      "term": "Clipping",
      "def": "distortion when audio exceeds the maximum level"
    },
    {
      "term": "Beat sync",
      "def": "timing visual hits to musical accents"
    },
    {
      "term": "Accent",
      "def": "a stressed beat or word"
    },
    {
      "term": "Speech timing",
      "def": "matching visual timing to spoken phrases"
    },
    {
      "term": "Transcript",
      "def": "a written record of spoken words"
    },
    {
      "term": "Work area",
      "def": "the timeline range chosen for preview or render"
    },
    {
      "term": "Output check",
      "def": "playing the exported file to verify it"
    }
  ],
  "video": {
    "title": "Audio Dialogue Mixing Basics // Adobe Audition",
    "embedUrl": "https://www.youtube.com/embed/vbb7zHd21lU",
    "note": "Listen for beats and speech timing while watching where markers and keyframes land.",
    "more": [
      {
        "title": "Getting Started with Adobe Audition - Complete Beginner Tutorial",
        "url": "https://www.youtube.com/watch?v=sBwKEBVeH-w"
      },
      {
        "title": "Learn How to Use Adobe Audition in 8 minutes!",
        "url": "https://www.youtube.com/watch?v=mUD5blawjyE"
      },
      {
        "title": "Workflow Between Adobe Premiere Pro and Adobe Audition - Adobe Audition Tutorial",
        "url": "https://www.youtube.com/watch?v=Q_Cg21CiHhE"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe After Effects and complete this hands-on step: import a short voice clip and mark three stressed words. Save or export the result as the saved .aep project using the file name pattern <em>ado109-m11-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Importing Audio and Waveforms.” Step 2: Compare it with the check from the reading: markers sit on the beats or stressed words. Step 3: If it fails, fix the most likely cause first — animate without listening to the audio — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe After Effects and complete this hands-on step: balance a voice clip over quiet music. Save or export the result as a 5-second MP4 clip using the file name pattern <em>ado109-m11-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Audio Levels and Safe Peaks.” Step 2: Compare it with the check from the reading: peaks stay below clipping and speech remains clear. Step 3: If it fails, fix the most likely cause first — push levels until meters clip — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe After Effects and complete this hands-on step: sync three icon pops to three beats. Save or export the result as a 4-second MP4 clip using the file name pattern <em>ado109-m11-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Syncing Motion to Beats.” Step 2: Compare it with the check from the reading: visual hits land on clear accents and motion stays calm. Step 3: If it fails, fix the most likely cause first — sync every small noise — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe After Effects and complete this hands-on step: time a title to a spoken sentence and write its caption line. Save or export the result as a 5-second MP4 clip plus caption text using the file name pattern <em>ado109-m11-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Speech Timing and Captions.” Step 2: Compare it with the check from the reading: text follows phrases and captions carry the speech. Step 3: If it fails, fix the most likely cause first — show all text at once while speech continues — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe After Effects and complete this hands-on step: export a synced clip and verify it in a media player. Save or export the result as a 5-second MP4 clip using the file name pattern <em>ado109-m11-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Audio Preview and Export Checks.” Step 2: Compare it with the check from the reading: the exported file has correct sound, sync, and duration. Step 3: If it fails, fix the most likely cause first — trust the timeline without playing the export — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe After Effects again and finish the module project: combine the five steps above into one short piece, export a 5–10 second H.264 MP4 motion-graphics clip plus the saved .aep project, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe After Effects and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Which choice correctly explains “Waveform”?",
      "choices": [
        "timing visual hits to musical accents",
        "a written record of spoken words",
        "distortion when audio exceeds the maximum level",
        "a visual graph of audio loudness over time"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Waveform” is correctly explained as: a visual graph of audio loudness over time (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Marker” mean in this module?",
      "choices": [
        "a stressed beat or word",
        "the timeline range chosen for preview or render",
        "a labeled point in time used for sync or notes",
        "timing visual hits to musical accents"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Marker” means: a labeled point in time used for sync or notes (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Audio Levels”?",
      "choices": [
        "matching visual timing to spoken phrases",
        "controls for layer loudness and stereo balance",
        "playing the exported file to verify it",
        "a stressed beat or word"
      ],
      "answer": 1,
      "explanation": "Correct: (b). That description matches “Audio Levels”: controls for layer loudness and stereo balance (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to avoid distorted peaks. Which concept is the best fit?",
      "choices": [
        "Accent",
        "Speech timing",
        "Clipping",
        "Transcript"
      ],
      "answer": 2,
      "explanation": "Correct: (c). The best fit is “Clipping” because distortion when audio exceeds the maximum level (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Beat sync”?",
      "choices": [
        "timing visual hits to musical accents",
        "the timeline range chosen for preview or render",
        "a labeled point in time used for sync or notes",
        "a written record of spoken words"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Beat sync” is correctly explained as: timing visual hits to musical accents (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Accent” mean in this module?",
      "choices": [
        "playing the exported file to verify it",
        "controls for layer loudness and stereo balance",
        "a stressed beat or word",
        "the timeline range chosen for preview or render"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Accent” means: a stressed beat or word (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Speech timing”?",
      "choices": [
        "a visual graph of audio loudness over time",
        "distortion when audio exceeds the maximum level",
        "matching visual timing to spoken phrases",
        "playing the exported file to verify it"
      ],
      "answer": 2,
      "explanation": "Correct: (c). That description matches “Speech timing”: matching visual timing to spoken phrases (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to support viewers who cannot hear audio. Which concept is the best fit?",
      "choices": [
        "Transcript",
        "Clipping",
        "Beat sync",
        "Accent"
      ],
      "answer": 0,
      "explanation": "Correct: (a). The best fit is “Transcript” because a written record of spoken words (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 11 — Audio in After Effects & Sync Basics: Quick Reference</h3>\n<p><strong>Core idea:</strong> Audio timing can drive cuts, beats, and readable motion.</p>\n<p><strong>Importing Audio and Waveforms:</strong> markers sit on the beats or stressed words.</p>\n<p><strong>Audio Levels and Safe Peaks:</strong> peaks stay below clipping and speech remains clear.</p>\n<p><strong>Syncing Motion to Beats:</strong> visual hits land on clear accents and motion stays calm.</p>\n<p><strong>Speech Timing and Captions:</strong> text follows phrases and captions carry the speech.</p>\n<p><strong>Audio Preview and Export Checks:</strong> the exported file has correct sound, sync, and duration.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe After Effects, export a 5–10 second H.264 MP4 motion-graphics clip plus the saved .aep project, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
