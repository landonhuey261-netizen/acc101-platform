// ado111 - Module 9: Multitrack Mixing & Automation
module.exports = {
  "number": 9,
  "slug": "multitrack-mixing-automation",
  "title": "Multitrack Mixing & Automation",
  "estTime": "3–4 hours",
  "objectives": [
    "Organize voice, music, and effects on tracks and buses.",
    "Set clip gain and track volume so voice stays clear.",
    "Use panning to place sounds without weakening speech.",
    "Automate volume so music ducks under speech.",
    "Mix down a session and keep the session editable."
  ],
  "sections": [
    {
      "heading": "Tracks, Clips, and Buses",
      "html": "<p>Tracks hold clips by role, and buses group related tracks for shared control. Clear organization makes mixing faster because voice, music, and effects can be balanced as groups.</p>\n<p>In practice, work in this order: create voice track;  create music track;  route to buses;  label tracks. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to mix all sounds on one unnamed track. The reliable check is simple: voice, music, and effects can be balanced by group. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Clip Gain and Track Volume",
      "html": "<p>Clip gain adjusts one clip, while track volume adjusts the whole track. Voice should remain intelligible above music, with music lowered enough that words are effortless to understand.</p>\n<p>In practice, work in this order: set clip gain;  set track volume;  lower music under voice;  listen on small speakers. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to raise voice until it clips instead of lowering music. The reliable check is simple: voice is clear and music supports without masking words. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Panning and Stereo Space",
      "html": "<p>Panning places sound left or right in stereo space. Voice usually stays centered for clarity, while music and effects can spread wider if they do not distract from speech.</p>\n<p>In practice, work in this order: center voice;  pan effects lightly;  check mono compatibility;  listen for balance. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to pan voice hard left for style. The reliable check is simple: voice stays centered and effects support the scene. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Automation and Ducking",
      "html": "<p>Automation changes volume over time, and ducking lowers music when voice speaks. Manual automation gives control for important phrases, while ducking helps long sections stay balanced.</p>\n<p>In practice, work in this order: add volume automation;  lower music under phrases;  smooth transitions;  listen for pumping. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to leave music at one level under all speech. The reliable check is simple: music lowers under speech and rises in gaps smoothly. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Mixdown and Session Safety",
      "html": "<p>Mixdown renders the multitrack session to one file. The session should remain saved so levels, edits, and effects can be revised after feedback.</p>\n<p>In practice, work in this order: save the session;  mix down to WAV;  check the mixdown;  keep session and master. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to delete the session after mixdown. The reliable check is simple: the mixdown plays correctly and the session remains editable. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Bus",
      "def": "a channel that groups tracks for shared control"
    },
    {
      "term": "Track",
      "def": "a lane holding clips of one role"
    },
    {
      "term": "Clip gain",
      "def": "level adjustment for one clip"
    },
    {
      "term": "Masking",
      "def": "one sound hiding another sound"
    },
    {
      "term": "Panning",
      "def": "placing sound between left and right channels"
    },
    {
      "term": "Mono compatibility",
      "def": "how a stereo mix sounds when combined to mono"
    },
    {
      "term": "Automation",
      "def": "level or effect changes recorded over time"
    },
    {
      "term": "Ducking",
      "def": "lowering one sound when another sound plays"
    },
    {
      "term": "Mixdown",
      "def": "rendering a multitrack session to one file"
    },
    {
      "term": "Editable session",
      "def": "a saved project that can be revised"
    }
  ],
  "video": {
    "title": "Workflow Between Adobe Premiere Pro and Adobe Audition - Adobe Audition Tutorial",
    "embedUrl": "https://www.youtube.com/embed/Q_Cg21CiHhE",
    "note": "Watch clip gain, track controls, buses, and automation change the mix over time.",
    "more": [
      {
        "title": "Adobe Audition — It Doesn't Work For Drums (Until You Do This)",
        "url": "https://www.youtube.com/watch?v=L5J9gr69EMs"
      },
      {
        "title": "How to Set Up Virtual Soundcheck on Behringer Wing + Adobe Audition",
        "url": "https://www.youtube.com/watch?v=hV-wXrMBCjY"
      },
      {
        "title": "Adobe Audition CC 2018 Tutorial",
        "url": "https://www.youtube.com/watch?v=_0OZPx4FyD4"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Audition and complete this hands-on step: build a session with voice, music, and effects tracks. Save or export the result as the saved Audition session using the file name pattern <em>ado111-m09-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Tracks, Clips, and Buses.” Step 2: Compare it with the check from the reading: voice, music, and effects can be balanced by group. Step 3: If it fails, fix the most likely cause first — mix all sounds on one unnamed track — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe Audition and complete this hands-on step: balance voice over music at three levels. Save or export the result as a mixed WAV file using the file name pattern <em>ado111-m09-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Clip Gain and Track Volume.” Step 2: Compare it with the check from the reading: voice is clear and music supports without masking words. Step 3: If it fails, fix the most likely cause first — raise voice until it clips instead of lowering music — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe Audition and complete this hands-on step: pan effects around a centered voice. Save or export the result as a stereo WAV mix using the file name pattern <em>ado111-m09-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Panning and Stereo Space.” Step 2: Compare it with the check from the reading: voice stays centered and effects support the scene. Step 3: If it fails, fix the most likely cause first — pan voice hard left for style — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe Audition and complete this hands-on step: automate music under a voice clip. Save or export the result as a mixed WAV file using the file name pattern <em>ado111-m09-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Automation and Ducking.” Step 2: Compare it with the check from the reading: music lowers under speech and rises in gaps smoothly. Step 3: If it fails, fix the most likely cause first — leave music at one level under all speech — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe Audition and complete this hands-on step: mix down a session and keep the editable session. Save or export the result as a WAV mixdown plus session using the file name pattern <em>ado111-m09-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Mixdown and Session Safety.” Step 2: Compare it with the check from the reading: the mixdown plays correctly and the session remains editable. Step 3: If it fails, fix the most likely cause first — delete the session after mixdown — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe Audition again and finish the module project: combine the five steps above into one short piece, export a cleaned WAV master plus an MP3 or encoded video export and the saved Audition session, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe Audition and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Which description best matches “Bus”?",
      "choices": [
        "a channel that groups tracks for shared control",
        "level adjustment for one clip",
        "how a stereo mix sounds when combined to mono",
        "rendering a multitrack session to one file"
      ],
      "answer": 0,
      "explanation": "Correct: (a). That description matches “Bus”: a channel that groups tracks for shared control (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to organize voice and music. Which concept is the best fit?",
      "choices": [
        "Bus",
        "Clip gain",
        "Masking",
        "Track"
      ],
      "answer": 3,
      "explanation": "Correct: (d). The best fit is “Track” because a lane holding clips of one role (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Clip gain”?",
      "choices": [
        "level adjustment for one clip",
        "placing sound between left and right channels",
        "lowering one sound when another sound plays",
        "a channel that groups tracks for shared control"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Clip gain” is correctly explained as: level adjustment for one clip (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Masking” mean in this module?",
      "choices": [
        "how a stereo mix sounds when combined to mono",
        "rendering a multitrack session to one file",
        "a lane holding clips of one role",
        "one sound hiding another sound"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Masking” means: one sound hiding another sound (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Panning”?",
      "choices": [
        "placing sound between left and right channels",
        "level or effect changes recorded over time",
        "a saved project that can be revised",
        "level adjustment for one clip"
      ],
      "answer": 0,
      "explanation": "Correct: (a). That description matches “Panning”: placing sound between left and right channels (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to check phone playback. Which concept is the best fit?",
      "choices": [
        "Mono compatibility",
        "Panning",
        "Automation",
        "Ducking"
      ],
      "answer": 0,
      "explanation": "Correct: (a). The best fit is “Mono compatibility” because how a stereo mix sounds when combined to mono (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Automation”?",
      "choices": [
        "rendering a multitrack session to one file",
        "level or effect changes recorded over time",
        "a lane holding clips of one role",
        "placing sound between left and right channels"
      ],
      "answer": 1,
      "explanation": "Correct: (b). “Automation” is correctly explained as: level or effect changes recorded over time (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Ducking” mean in this module?",
      "choices": [
        "a saved project that can be revised",
        "level adjustment for one clip",
        "how a stereo mix sounds when combined to mono",
        "lowering one sound when another sound plays"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Ducking” means: lowering one sound when another sound plays (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 9 — Multitrack Mixing & Automation: Quick Reference</h3>\n<p><strong>Core idea:</strong> Multitrack mixing balances voice, music, and effects over time.</p>\n<p><strong>Tracks, Clips, and Buses:</strong> voice, music, and effects can be balanced by group.</p>\n<p><strong>Clip Gain and Track Volume:</strong> voice is clear and music supports without masking words.</p>\n<p><strong>Panning and Stereo Space:</strong> voice stays centered and effects support the scene.</p>\n<p><strong>Automation and Ducking:</strong> music lowers under speech and rises in gaps smoothly.</p>\n<p><strong>Mixdown and Session Safety:</strong> the mixdown plays correctly and the session remains editable.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe Audition, export a cleaned WAV master plus an MP3 or encoded video export and the saved Audition session, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
