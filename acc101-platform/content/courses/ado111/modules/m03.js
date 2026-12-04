// ado111 - Module 3: Editing: Cuts, Fades & Silence
module.exports = {
  "number": 3,
  "slug": "editing-cuts-fades-silence",
  "title": "Editing: Cuts, Fades & Silence",
  "estTime": "3–4 hours",
  "objectives": [
    "Cut mistakes and long pauses without chopping natural speech.",
    "Use fades and crossfades to prevent clicks and smooth joins.",
    "Handle silence, breaths, and mouth clicks with restraint.",
    "Use markers and ranges to organize edits and exports.",
    "Listen through edits at normal volume before processing."
  ],
  "sections": [
    {
      "heading": "Cutting Mistakes and Pauses",
      "html": "<p>Good cuts remove errors while preserving breath and rhythm. Cutting every pause can make speech sound rushed, so pacing should still feel human after editing.</p>\n<p>In practice, work in this order: mark mistakes;  cut cleanly;  keep natural breaths;  listen through joins. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to remove every pause until speech sounds robotic. The reliable check is simple: mistakes are gone and speech rhythm remains natural. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Fades and Crossfades",
      "html": "<p>Fades raise or lower volume at clip edges, and crossfades overlap two clips so one fades out while the other fades in. Short fades prevent clicks at edit points.</p>\n<p>In practice, work in this order: add edge fades;  create a crossfade;  listen for clicks;  adjust length. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to join clips with hard cuts that click. The reliable check is simple: joins are smooth with no clicks. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Silence, Breaths, and Mouth Clicks",
      "html": "<p>Breaths are part of natural speech, but loud breaths and mouth clicks distract listeners. Reducing problem sounds lightly keeps speech human while removing distractions.</p>\n<p>In practice, work in this order: find loud breaths;  reduce clicks;  keep natural breaths;  listen at normal volume. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to delete every breath. The reliable check is simple: speech sounds clean but still human. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Markers and Ranges",
      "html": "<p>Markers label important moments such as chapters, mistakes, or export ranges. Ranges define exact selections for processing or exporting part of a file.</p>\n<p>In practice, work in this order: add markers;  name them;  select a range;  export the range. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to search the waveform by memory for every edit. The reliable check is simple: markers identify edits and ranges export correctly. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Editing QC Listen",
      "html": "<p>A full listen catches clicks, chopped words, and pacing problems that waveforms hide. Editing should pass this listen before EQ or compression makes flaws harder to judge.</p>\n<p>In practice, work in this order: listen start to finish;  note defects;  fix joins;  listen again. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to process first and listen later. The reliable check is simple: the edit plays cleanly with no chopped words. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Cut",
      "def": "removing a section of audio"
    },
    {
      "term": "Pacing",
      "def": "the rhythm and speed of edited speech"
    },
    {
      "term": "Fade",
      "def": "a gradual volume change at a clip edge"
    },
    {
      "term": "Crossfade",
      "def": "overlapping fade-out and fade-in between clips"
    },
    {
      "term": "Mouth click",
      "def": "a small click sound made by the mouth"
    },
    {
      "term": "Breath",
      "def": "audible inhalation between phrases"
    },
    {
      "term": "Marker",
      "def": "a labeled point in audio time"
    },
    {
      "term": "Range",
      "def": "a selected span of audio"
    },
    {
      "term": "QC listen",
      "def": "a full playback check for defects"
    },
    {
      "term": "Chopped word",
      "def": "a word cut off by a bad edit"
    }
  ],
  "video": {
    "title": "Adobe Audition: Add Tracks in the Multitrack",
    "embedUrl": "https://www.youtube.com/embed/o5ZnswFOUmI",
    "note": "Listen for clicks, breaths, and pacing changes at each edit point.",
    "more": [
      {
        "title": "How to Get Started with Multitrack in Adobe Audition - with Useful Keyboard Shortcuts",
        "url": "https://www.youtube.com/watch?v=KTcM-KGd_EA"
      },
      {
        "title": "How to Quickly Remove Wind Noise with Premiere Pro - EASY Beginner Tutorial - Step By Step",
        "url": "https://www.youtube.com/watch?v=x2k-idFaDtQ"
      },
      {
        "title": "How to Improve Audio Quality - Adobe Audition Tutorial",
        "url": "https://www.youtube.com/watch?v=Sgi_1-mQN4w"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Audition and complete this hands-on step: edit a voice clip by removing one mistake and one long pause. Save or export the result as an edited WAV file using the file name pattern <em>ado111-m03-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Cutting Mistakes and Pauses.” Step 2: Compare it with the check from the reading: mistakes are gone and speech rhythm remains natural. Step 3: If it fails, fix the most likely cause first — remove every pause until speech sounds robotic — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe Audition and complete this hands-on step: join two voice clips with a short crossfade. Save or export the result as an edited WAV file using the file name pattern <em>ado111-m03-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Fades and Crossfades.” Step 2: Compare it with the check from the reading: joins are smooth with no clicks. Step 3: If it fails, fix the most likely cause first — join clips with hard cuts that click — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe Audition and complete this hands-on step: reduce one loud breath and one mouth click. Save or export the result as a cleaned WAV file using the file name pattern <em>ado111-m03-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Silence, Breaths, and Mouth Clicks.” Step 2: Compare it with the check from the reading: speech sounds clean but still human. Step 3: If it fails, fix the most likely cause first — delete every breath — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe Audition and complete this hands-on step: mark three edit points and export one range. Save or export the result as a WAV range export using the file name pattern <em>ado111-m03-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Markers and Ranges.” Step 2: Compare it with the check from the reading: markers identify edits and ranges export correctly. Step 3: If it fails, fix the most likely cause first — search the waveform by memory for every edit — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe Audition and complete this hands-on step: perform a QC listen and fix one edit defect. Save or export the result as a corrected WAV file using the file name pattern <em>ado111-m03-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Editing QC Listen.” Step 2: Compare it with the check from the reading: the edit plays cleanly with no chopped words. Step 3: If it fails, fix the most likely cause first — process first and listen later — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe Audition again and finish the module project: combine the five steps above into one short piece, export a cleaned WAV master plus an MP3 or encoded video export and the saved Audition session, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe Audition and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Which choice correctly explains “Cut”?",
      "choices": [
        "a labeled point in audio time",
        "a word cut off by a bad edit",
        "removing a section of audio",
        "a gradual volume change at a clip edge"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Cut” is correctly explained as: removing a section of audio (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Pacing” mean in this module?",
      "choices": [
        "a selected span of audio",
        "removing a section of audio",
        "the rhythm and speed of edited speech",
        "overlapping fade-out and fade-in between clips"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Pacing” means: the rhythm and speed of edited speech (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Fade”?",
      "choices": [
        "a full playback check for defects",
        "a gradual volume change at a clip edge",
        "the rhythm and speed of edited speech",
        "a small click sound made by the mouth"
      ],
      "answer": 1,
      "explanation": "Correct: (b). That description matches “Fade”: a gradual volume change at a clip edge (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to join clips smoothly. Which concept is the best fit?",
      "choices": [
        "Pacing",
        "Fade",
        "Mouth click",
        "Crossfade"
      ],
      "answer": 3,
      "explanation": "Correct: (d). The best fit is “Crossfade” because overlapping fade-out and fade-in between clips (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Mouth click”?",
      "choices": [
        "removing a section of audio",
        "overlapping fade-out and fade-in between clips",
        "a small click sound made by the mouth",
        "a labeled point in audio time"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Mouth click” is correctly explained as: a small click sound made by the mouth (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Breath” mean in this module?",
      "choices": [
        "the rhythm and speed of edited speech",
        "a small click sound made by the mouth",
        "audible inhalation between phrases",
        "a selected span of audio"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Breath” means: audible inhalation between phrases (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Marker”?",
      "choices": [
        "a gradual volume change at a clip edge",
        "audible inhalation between phrases",
        "a full playback check for defects",
        "a labeled point in audio time"
      ],
      "answer": 3,
      "explanation": "Correct: (d). That description matches “Marker”: a labeled point in audio time (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to process or export part of a file. Which concept is the best fit?",
      "choices": [
        "Cut",
        "Pacing",
        "Fade",
        "Range"
      ],
      "answer": 3,
      "explanation": "Correct: (d). The best fit is “Range” because a selected span of audio (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 3 — Editing: Cuts, Fades & Silence: Quick Reference</h3>\n<p><strong>Core idea:</strong> Editing shapes pacing by removing mistakes and smoothing joins.</p>\n<p><strong>Cutting Mistakes and Pauses:</strong> mistakes are gone and speech rhythm remains natural.</p>\n<p><strong>Fades and Crossfades:</strong> joins are smooth with no clicks.</p>\n<p><strong>Silence, Breaths, and Mouth Clicks:</strong> speech sounds clean but still human.</p>\n<p><strong>Markers and Ranges:</strong> markers identify edits and ranges export correctly.</p>\n<p><strong>Editing QC Listen:</strong> the edit plays cleanly with no chopped words.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe Audition, export a cleaned WAV master plus an MP3 or encoded video export and the saved Audition session, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
