// ado111 - Module 10: Podcast & Voice Workflows
module.exports = {
  "number": 10,
  "slug": "podcast-voice-workflows",
  "title": "Podcast & Voice Workflows",
  "estTime": "3–4 hours",
  "objectives": [
    "Prepare a voice session with script, levels, and room tone.",
    "Edit voice for clear pacing without removing humanity.",
    "Build a repeatable voice repair chain in the right order.",
    "Assemble intro, voice, music, and outro with consistent loudness.",
    "Follow delivery specs for voice files, noise floor, and loudness."
  ],
  "sections": [
    {
      "heading": "Voice Recording Checklist",
      "html": "<p>A voice checklist prevents avoidable repair: quiet room, tested levels, room tone, and a marked script. Preparation makes editing faster because takes are consistent.</p>\n<p>In practice, work in this order: prepare script;  test levels;  record room tone;  record takes. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to record before testing levels or room noise. The reliable check is simple: takes are consistent and repair needs are low. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Editing Voice for Pacing",
      "html": "<p>Voice editing removes mistakes and distracting pauses while keeping breath and emphasis. Pacing should feel like a person speaking clearly, not a machine rushing through words.</p>\n<p>In practice, work in this order: cut mistakes;  tighten long pauses;  keep breaths;  listen for rhythm. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to cut every pause and breath. The reliable check is simple: speech is clear, paced, and human. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Voice Repair Chain",
      "html": "<p>A repeatable chain might reduce steady noise, repair clicks, apply EQ, compress gently, de-ess, limit, and match loudness. Saving the chain as a starting point speeds work while still requiring listening checks.</p>\n<p>In practice, work in this order: repair noise;  EQ and compress;  de-ess and limit;  match loudness. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to apply a saved chain without listening. The reliable check is simple: the chain improves voice without artifacts. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Podcast Assembly",
      "html": "<p>Podcast assembly orders segments, balances music under voice, and matches loudness across the episode. Chapter markers and a transcript support listeners and accessibility.</p>\n<p>In practice, work in this order: arrange segments;  duck music;  match loudness;  add markers and transcript notes. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to assemble segments at different loudness levels. The reliable check is simple: segments flow with consistent loudness and clear structure. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Audiobook and Voice Delivery Specs",
      "html": "<p>Voice delivery specs may require sample rate, bit depth, peak ceiling, loudness or RMS range, and low noise floor. Meeting specs requires measuring the final file, not guessing from the session.</p>\n<p>In practice, work in this order: read specs;  measure noise and loudness;  adjust processing;  verify the export. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to deliver by ear without measuring specs. The reliable check is simple: the final file meets stated technical specs. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Script",
      "def": "written words prepared for recording"
    },
    {
      "term": "Checklist",
      "def": "a prepared list of setup steps"
    },
    {
      "term": "Episode pacing",
      "def": "the rhythm and speed of speech across an episode"
    },
    {
      "term": "Emphasis",
      "def": "stress that highlights important words"
    },
    {
      "term": "Repair chain",
      "def": "an ordered set of audio repair effects"
    },
    {
      "term": "Starting preset",
      "def": "saved settings used as a first draft"
    },
    {
      "term": "Chapter marker",
      "def": "a labeled point marking a segment"
    },
    {
      "term": "Transcript",
      "def": "written text of spoken audio"
    },
    {
      "term": "Noise floor",
      "def": "the background noise level in a recording"
    },
    {
      "term": "RMS range",
      "def": "an average level range required by some specs"
    }
  ],
  "video": {
    "title": "How to Edit Audiobooks in Adobe Audition 2025 for ACX (Audible) Standards",
    "embedUrl": "https://www.youtube.com/embed/AEQWnaBKXZk",
    "note": "Follow a voice file from raw take to loudness-matched delivery.",
    "more": [
      {
        "title": "How to Process Audio Files for Podcasts & YouTube: Adobe Audition and Descript Tutorial",
        "url": "https://www.youtube.com/watch?v=mRroLfuf3lo"
      },
      {
        "title": "The Effects Every ACX Narrator Should Master",
        "url": "https://www.youtube.com/watch?v=0GhG4lHkIHo"
      },
      {
        "title": "How To Process Your Audio For Voice Over",
        "url": "https://www.youtube.com/watch?v=mAimsZsQ6oE"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Audition and complete this hands-on step: record a short script with a checklist. Save or export the result as a WAV voice recording using the file name pattern <em>ado111-m10-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Voice Recording Checklist.” Step 2: Compare it with the check from the reading: takes are consistent and repair needs are low. Step 3: If it fails, fix the most likely cause first — record before testing levels or room noise — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe Audition and complete this hands-on step: edit a 1-minute voice clip for pacing. Save or export the result as an edited WAV file using the file name pattern <em>ado111-m10-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Editing Voice for Pacing.” Step 2: Compare it with the check from the reading: speech is clear, paced, and human. Step 3: If it fails, fix the most likely cause first — cut every pause and breath — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe Audition and complete this hands-on step: build and save a voice repair chain. Save or export the result as a processed WAV file using the file name pattern <em>ado111-m10-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Voice Repair Chain.” Step 2: Compare it with the check from the reading: the chain improves voice without artifacts. Step 3: If it fails, fix the most likely cause first — apply a saved chain without listening — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe Audition and complete this hands-on step: assemble a 2-minute podcast segment. Save or export the result as a podcast WAV plus MP3 using the file name pattern <em>ado111-m10-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Podcast Assembly.” Step 2: Compare it with the check from the reading: segments flow with consistent loudness and clear structure. Step 3: If it fails, fix the most likely cause first — assemble segments at different loudness levels — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe Audition and complete this hands-on step: prepare a voice file to a written spec. Save or export the result as a spec-checked WAV file using the file name pattern <em>ado111-m10-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Audiobook and Voice Delivery Specs.” Step 2: Compare it with the check from the reading: the final file meets stated technical specs. Step 3: If it fails, fix the most likely cause first — deliver by ear without measuring specs — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe Audition again and finish the module project: combine the five steps above into one short piece, export a cleaned WAV master plus an MP3 or encoded video export and the saved Audition session, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe Audition and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "A learner needs to record consistent takes. Which concept is the best fit?",
      "choices": [
        "Script",
        "Checklist",
        "Episode pacing",
        "Emphasis"
      ],
      "answer": 0,
      "explanation": "Correct: (a). The best fit is “Script” because written words prepared for recording (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Checklist”?",
      "choices": [
        "a prepared list of setup steps",
        "an ordered set of audio repair effects",
        "written text of spoken audio",
        "written words prepared for recording"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Checklist” is correctly explained as: a prepared list of setup steps (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Episode pacing” mean in this module?",
      "choices": [
        "saved settings used as a first draft",
        "the background noise level in a recording",
        "the rhythm and speed of speech across an episode",
        "a prepared list of setup steps"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Episode pacing” means: the rhythm and speed of speech across an episode (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Emphasis”?",
      "choices": [
        "a labeled point marking a segment",
        "stress that highlights important words",
        "an average level range required by some specs",
        "the rhythm and speed of speech across an episode"
      ],
      "answer": 1,
      "explanation": "Correct: (b). That description matches “Emphasis”: stress that highlights important words (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to process voice consistently. Which concept is the best fit?",
      "choices": [
        "Starting preset",
        "Chapter marker",
        "Repair chain",
        "Transcript"
      ],
      "answer": 2,
      "explanation": "Correct: (c). The best fit is “Repair chain” because an ordered set of audio repair effects (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Starting preset”?",
      "choices": [
        "the background noise level in a recording",
        "a prepared list of setup steps",
        "saved settings used as a first draft",
        "an ordered set of audio repair effects"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Starting preset” is correctly explained as: saved settings used as a first draft (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Chapter marker” mean in this module?",
      "choices": [
        "an average level range required by some specs",
        "the rhythm and speed of speech across an episode",
        "a labeled point marking a segment",
        "saved settings used as a first draft"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Chapter marker” means: a labeled point marking a segment (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Transcript”?",
      "choices": [
        "written words prepared for recording",
        "stress that highlights important words",
        "a labeled point marking a segment",
        "written text of spoken audio"
      ],
      "answer": 3,
      "explanation": "Correct: (d). That description matches “Transcript”: written text of spoken audio (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 10 — Podcast & Voice Workflows: Quick Reference</h3>\n<p><strong>Core idea:</strong> Voice workflows combine recording, repair, pacing, loudness, and accessible delivery.</p>\n<p><strong>Voice Recording Checklist:</strong> takes are consistent and repair needs are low.</p>\n<p><strong>Editing Voice for Pacing:</strong> speech is clear, paced, and human.</p>\n<p><strong>Voice Repair Chain:</strong> the chain improves voice without artifacts.</p>\n<p><strong>Podcast Assembly:</strong> segments flow with consistent loudness and clear structure.</p>\n<p><strong>Audiobook and Voice Delivery Specs:</strong> the final file meets stated technical specs.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe Audition, export a cleaned WAV master plus an MP3 or encoded video export and the saved Audition session, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
