// ado111 - Module 8: Loudness, LUFS & Normalization
module.exports = {
  "number": 8,
  "slug": "loudness-lufs-normalization",
  "title": "Loudness, LUFS & Normalization",
  "estTime": "3–4 hours",
  "objectives": [
    "Distinguish peak level, RMS, and LUFS loudness.",
    "Use peak and loudness normalization for the right job.",
    "Match loudness to podcast, video, and broadcast-style targets.",
    "Match loudness across episodes or clips for consistent playback.",
    "Check loudness without monitoring at unsafe levels."
  ],
  "sections": [
    {
      "heading": "Peak, RMS, and LUFS",
      "html": "<p>Peak level shows the highest moment, RMS relates to average level, and LUFS measures perceived loudness over time. A file can peak safely yet sound quiet if its average loudness is low.</p>\n<p>In practice, work in this order: read peak level;  read loudness;  compare files;  choose a target. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to judge loudness by peaks alone. The reliable check is simple: peak and loudness readings agree with the delivery goal. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Normalization Types",
      "html": "<p>Peak normalization raises audio so the highest peak reaches a target. Loudness normalization adjusts overall perceived loudness, which better matches platform playback.</p>\n<p>In practice, work in this order: choose peak or loudness normalization;  set target;  measure again;  check peaks. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to peak-normalize and assume loudness matches. The reliable check is simple: the chosen normalization matches the delivery need. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Platform Loudness Targets",
      "html": "<p>Different platforms expect different loudness, and players may turn loud files down. Podcast speech often targets around -16 LUFS mono or -19 to -16 LUFS depending on guidance, while online video commonly sits near -14 LUFS; always follow the stated delivery spec.</p>\n<p>In practice, work in this order: read the spec;  measure loudness;  adjust gain or limiting;  verify true peak. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to make every file as loud as possible. The reliable check is simple: loudness and true peak match the stated spec. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Match Loudness Across Files",
      "html": "<p>Match Loudness analyzes several files and adjusts them toward a shared target. Consistent loudness prevents listeners from reaching for volume between clips.</p>\n<p>In practice, work in this order: select files;  analyze loudness;  apply matching;  spot-check peaks. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to normalize each file by peak only. The reliable check is simple: clips play at consistent loudness without clipping. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Loudness QC and Hearing Safety",
      "html": "<p>Loudness QC should use meters and moderate monitor levels. Sudden peaks and long loud monitoring can harm hearing, so safe levels and breaks are part of professional audio work.</p>\n<p>In practice, work in this order: set monitor level safely;  measure loudness;  check peaks;  take listening breaks. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to monitor loudly for hours to judge detail. The reliable check is simple: loudness is verified at safe monitor levels. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "LUFS",
      "def": "a loudness unit measuring perceived loudness over time"
    },
    {
      "term": "True peak",
      "def": "the highest reconstructed peak level in playback"
    },
    {
      "term": "Peak normalization",
      "def": "raising audio so the highest peak reaches a target"
    },
    {
      "term": "Loudness normalization",
      "def": "adjusting audio to a perceived loudness target"
    },
    {
      "term": "Loudness delivery target",
      "def": "required loudness and peak settings for a platform"
    },
    {
      "term": "dBTP",
      "def": "decibels true peak"
    },
    {
      "term": "Match Loudness",
      "def": "a tool that adjusts files toward a shared loudness target"
    },
    {
      "term": "Consistency",
      "def": "similar perceived level across files"
    },
    {
      "term": "Monitor level",
      "def": "playback volume used while editing"
    },
    {
      "term": "Hearing safety",
      "def": "practices that prevent hearing damage from loud sound"
    }
  ],
  "video": {
    "title": "How to set your LOUDNESS using Adobe Audition (Simple) // Loudness Tutorial for Video",
    "embedUrl": "https://www.youtube.com/embed/K63rsXimA94",
    "note": "Watch peak meters and loudness readings tell different stories.",
    "more": [
      {
        "title": "How to adjust RMS & Loudness in Adobe Audition for Voiceover and Audiobooks | Tips from a PRO VO",
        "url": "https://www.youtube.com/watch?v=FBQ328sX0w0"
      },
      {
        "title": "Audio Levels in Premiere Pro 2026 | LUFS & Loudness Normalization Explained",
        "url": "https://www.youtube.com/watch?v=sDzNPlyKk4g"
      },
      {
        "title": "How to Process Audio Files for Podcasts & YouTube: Adobe Audition and Descript Tutorial",
        "url": "https://www.youtube.com/watch?v=mRroLfuf3lo"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Audition and complete this hands-on step: measure peak and LUFS on two voice clips. Save or export the result as a measured WAV file using the file name pattern <em>ado111-m08-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Peak, RMS, and LUFS.” Step 2: Compare it with the check from the reading: peak and loudness readings agree with the delivery goal. Step 3: If it fails, fix the most likely cause first — judge loudness by peaks alone — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe Audition and complete this hands-on step: loudness-normalize a voice clip to a stated target. Save or export the result as a normalized WAV file using the file name pattern <em>ado111-m08-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Normalization Types.” Step 2: Compare it with the check from the reading: the chosen normalization matches the delivery need. Step 3: If it fails, fix the most likely cause first — peak-normalize and assume loudness matches — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe Audition and complete this hands-on step: match a clip to -16 LUFS with true peak below -1 dBTP. Save or export the result as a loudness-matched WAV file using the file name pattern <em>ado111-m08-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Platform Loudness Targets.” Step 2: Compare it with the check from the reading: loudness and true peak match the stated spec. Step 3: If it fails, fix the most likely cause first — make every file as loud as possible — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe Audition and complete this hands-on step: match loudness across three short clips. Save or export the result as three matched WAV files using the file name pattern <em>ado111-m08-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Match Loudness Across Files.” Step 2: Compare it with the check from the reading: clips play at consistent loudness without clipping. Step 3: If it fails, fix the most likely cause first — normalize each file by peak only — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe Audition and complete this hands-on step: run loudness QC at a safe monitor level. Save or export the result as a QC note plus matched WAV using the file name pattern <em>ado111-m08-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Loudness QC and Hearing Safety.” Step 2: Compare it with the check from the reading: loudness is verified at safe monitor levels. Step 3: If it fails, fix the most likely cause first — monitor loudly for hours to judge detail — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe Audition again and finish the module project: combine the five steps above into one short piece, export a cleaned WAV master plus an MP3 or encoded video export and the saved Audition session, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe Audition and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does “LUFS” mean in this module?",
      "choices": [
        "a loudness unit measuring perceived loudness over time",
        "the highest reconstructed peak level in playback",
        "required loudness and peak settings for a platform",
        "similar perceived level across files"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “LUFS” means: a loudness unit measuring perceived loudness over time (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “True peak”?",
      "choices": [
        "raising audio so the highest peak reaches a target",
        "decibels true peak",
        "the highest reconstructed peak level in playback",
        "playback volume used while editing"
      ],
      "answer": 2,
      "explanation": "Correct: (c). That description matches “True peak”: the highest reconstructed peak level in playback (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to set maximum peak. Which concept is the best fit?",
      "choices": [
        "Peak normalization",
        "LUFS",
        "True peak",
        "Loudness normalization"
      ],
      "answer": 0,
      "explanation": "Correct: (a). The best fit is “Peak normalization” because raising audio so the highest peak reaches a target (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Loudness normalization”?",
      "choices": [
        "required loudness and peak settings for a platform",
        "adjusting audio to a perceived loudness target",
        "similar perceived level across files",
        "a loudness unit measuring perceived loudness over time"
      ],
      "answer": 1,
      "explanation": "Correct: (b). “Loudness normalization” is correctly explained as: adjusting audio to a perceived loudness target (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Loudness delivery target” mean in this module?",
      "choices": [
        "required loudness and peak settings for a platform",
        "decibels true peak",
        "playback volume used while editing",
        "the highest reconstructed peak level in playback"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Loudness delivery target” means: required loudness and peak settings for a platform (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “dBTP”?",
      "choices": [
        "a tool that adjusts files toward a shared loudness target",
        "decibels true peak",
        "practices that prevent hearing damage from loud sound",
        "raising audio so the highest peak reaches a target"
      ],
      "answer": 1,
      "explanation": "Correct: (b). That description matches “dBTP”: decibels true peak (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to even out episodes. Which concept is the best fit?",
      "choices": [
        "Match Loudness",
        "Loudness delivery target",
        "dBTP",
        "Consistency"
      ],
      "answer": 0,
      "explanation": "Correct: (a). The best fit is “Match Loudness” because a tool that adjusts files toward a shared loudness target (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Consistency”?",
      "choices": [
        "playback volume used while editing",
        "the highest reconstructed peak level in playback",
        "similar perceived level across files",
        "required loudness and peak settings for a platform"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Consistency” is correctly explained as: similar perceived level across files (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 8 — Loudness, LUFS & Normalization: Quick Reference</h3>\n<p><strong>Core idea:</strong> Loudness targets make audio play at a consistent level across platforms.</p>\n<p><strong>Peak, RMS, and LUFS:</strong> peak and loudness readings agree with the delivery goal.</p>\n<p><strong>Normalization Types:</strong> the chosen normalization matches the delivery need.</p>\n<p><strong>Platform Loudness Targets:</strong> loudness and true peak match the stated spec.</p>\n<p><strong>Match Loudness Across Files:</strong> clips play at consistent loudness without clipping.</p>\n<p><strong>Loudness QC and Hearing Safety:</strong> loudness is verified at safe monitor levels.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe Audition, export a cleaned WAV master plus an MP3 or encoded video export and the saved Audition session, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
