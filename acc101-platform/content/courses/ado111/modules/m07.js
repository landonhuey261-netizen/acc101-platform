// ado111 - Module 7: Compression, Limiting & De-essing
module.exports = {
  "number": 7,
  "slug": "compression-limiting-deessing",
  "title": "Compression, Limiting & De-essing",
  "estTime": "3–4 hours",
  "objectives": [
    "Use compression to reduce loud peaks and raise quiet detail.",
    "Set ratio, attack, and release for natural speech control.",
    "Use limiting to catch peaks below a safe ceiling.",
    "Reduce harsh S sounds with de-essing.",
    "Order EQ, compression, de-essing, and limiting for clean speech."
  ],
  "sections": [
    {
      "heading": "Compression Basics",
      "html": "<p>Compression lowers signal above a threshold, reducing the gap between loud and quiet parts. Gentle compression makes speech steadier without making it sound squashed.</p>\n<p>In practice, work in this order: set threshold;  choose ratio;  listen for pumping;  add makeup gain carefully. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to compress until speech pumps and breathes unnaturally. The reliable check is simple: speech is steadier and still natural. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Ratio, Attack, and Release",
      "html": "<p>Ratio controls how strongly peaks are reduced, attack controls how fast compression reacts, and release controls how quickly it lets go. Speech needs settings that catch peaks without chopping word starts.</p>\n<p>In practice, work in this order: set ratio;  set attack;  set release;  listen to word starts. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to use instant attack on every word start. The reliable check is simple: peaks are controlled and word starts remain clear. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Limiting and Ceiling Safety",
      "html": "<p>A limiter prevents peaks from passing a ceiling, protecting delivery from clipping. Limiting should catch occasional peaks, not crush the whole file into constant loudness.</p>\n<p>In practice, work in this order: set ceiling below clipping;  catch peaks;  check distortion;  leave loudness for final stage. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to limit until every moment hits the ceiling. The reliable check is simple: peaks are safe and speech still has dynamics. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "De-essing Sibilance",
      "html": "<p>A de-esser reduces harsh sibilance when S sounds exceed a chosen range. Careful settings tame harshness without turning S sounds into lisp-like th sounds.</p>\n<p>In practice, work in this order: find harsh S sounds;  set de-esser range;  reduce lightly;  listen for lisping. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to de-ess until S sounds become th sounds. The reliable check is simple: S sounds are controlled and speech remains clear. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Dynamics Chain Order",
      "html": "<p>A common speech chain repairs noise, shapes EQ, compresses gently, de-esses if needed, then limits peaks. Order matters because each stage changes what the next stage hears.</p>\n<p>In practice, work in this order: repair noise;  EQ lightly;  compress;  de-ess and limit;  check loudness. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to limit first and repair later. The reliable check is simple: speech is clean, steady, and peak-safe. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Compression",
      "def": "reducing loud parts to control dynamic range"
    },
    {
      "term": "Threshold",
      "def": "the level where compression begins"
    },
    {
      "term": "Ratio",
      "def": "how strongly compression reduces signal above threshold"
    },
    {
      "term": "Attack",
      "def": "how fast compression reacts"
    },
    {
      "term": "Limiter",
      "def": "an effect that prevents peaks from passing a ceiling"
    },
    {
      "term": "Ceiling",
      "def": "the maximum level a limiter allows"
    },
    {
      "term": "De-esser",
      "def": "an effect that reduces harsh sibilance"
    },
    {
      "term": "Lisping artifact",
      "def": "speech distortion from excessive de-essing"
    },
    {
      "term": "Dynamics",
      "def": "processing that controls level changes"
    },
    {
      "term": "Makeup gain",
      "def": "gain added after compression to restore level"
    }
  ],
  "video": {
    "title": "Fix Bad Audio in 60 Seconds | Adobe Audition Settings",
    "embedUrl": "https://www.youtube.com/embed/8v8ZhGxLUL4",
    "note": "Listen for loud peaks, quiet words, pumping, and harsh S sounds.",
    "more": [
      {
        "title": "Adobe Audition — It Doesn't Work For Drums (Until You Do This)",
        "url": "https://www.youtube.com/watch?v=L5J9gr69EMs"
      },
      {
        "title": "How to Edit Audiobooks in Adobe Audition 2025 for ACX (Audible) Standards",
        "url": "https://www.youtube.com/watch?v=AEQWnaBKXZk"
      },
      {
        "title": "How to adjust RMS & Loudness in Adobe Audition for Voiceover and Audiobooks | Tips from a PRO VO",
        "url": "https://www.youtube.com/watch?v=FBQ328sX0w0"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Audition and complete this hands-on step: compress a voice clip with uneven levels. Save or export the result as a compressed WAV file using the file name pattern <em>ado111-m07-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Compression Basics.” Step 2: Compare it with the check from the reading: speech is steadier and still natural. Step 3: If it fails, fix the most likely cause first — compress until speech pumps and breathes unnaturally — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe Audition and complete this hands-on step: tune compression on a sentence with strong starts. Save or export the result as a compressed WAV file using the file name pattern <em>ado111-m07-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Ratio, Attack, and Release.” Step 2: Compare it with the check from the reading: peaks are controlled and word starts remain clear. Step 3: If it fails, fix the most likely cause first — use instant attack on every word start — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe Audition and complete this hands-on step: limit a voice clip to a safe ceiling. Save or export the result as a limited WAV file using the file name pattern <em>ado111-m07-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Limiting and Ceiling Safety.” Step 2: Compare it with the check from the reading: peaks are safe and speech still has dynamics. Step 3: If it fails, fix the most likely cause first — limit until every moment hits the ceiling — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe Audition and complete this hands-on step: de-ess a sentence with harsh S sounds. Save or export the result as a de-essed WAV file using the file name pattern <em>ado111-m07-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “De-essing Sibilance.” Step 2: Compare it with the check from the reading: S sounds are controlled and speech remains clear. Step 3: If it fails, fix the most likely cause first — de-ess until S sounds become th sounds — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe Audition and complete this hands-on step: build a full speech dynamics chain. Save or export the result as a processed WAV file using the file name pattern <em>ado111-m07-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Dynamics Chain Order.” Step 2: Compare it with the check from the reading: speech is clean, steady, and peak-safe. Step 3: If it fails, fix the most likely cause first — limit first and repair later — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe Audition again and finish the module project: combine the five steps above into one short piece, export a cleaned WAV master plus an MP3 or encoded video export and the saved Audition session, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe Audition and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Which choice correctly explains “Compression”?",
      "choices": [
        "how fast compression reacts",
        "an effect that reduces harsh sibilance",
        "reducing loud parts to control dynamic range",
        "gain added after compression to restore level"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Compression” is correctly explained as: reducing loud parts to control dynamic range (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Threshold” mean in this module?",
      "choices": [
        "an effect that prevents peaks from passing a ceiling",
        "the level where compression begins",
        "speech distortion from excessive de-essing",
        "reducing loud parts to control dynamic range"
      ],
      "answer": 1,
      "explanation": "Correct: (b). “Threshold” means: the level where compression begins (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Ratio”?",
      "choices": [
        "the maximum level a limiter allows",
        "processing that controls level changes",
        "how strongly compression reduces signal above threshold",
        "the level where compression begins"
      ],
      "answer": 2,
      "explanation": "Correct: (c). That description matches “Ratio”: how strongly compression reduces signal above threshold (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to protect word starts. Which concept is the best fit?",
      "choices": [
        "Attack",
        "Compression",
        "Threshold",
        "Ratio"
      ],
      "answer": 0,
      "explanation": "Correct: (a). The best fit is “Attack” because how fast compression reacts (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Limiter”?",
      "choices": [
        "speech distortion from excessive de-essing",
        "reducing loud parts to control dynamic range",
        "an effect that prevents peaks from passing a ceiling",
        "how fast compression reacts"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Limiter” is correctly explained as: an effect that prevents peaks from passing a ceiling (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Ceiling” mean in this module?",
      "choices": [
        "processing that controls level changes",
        "the level where compression begins",
        "an effect that prevents peaks from passing a ceiling",
        "the maximum level a limiter allows"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Ceiling” means: the maximum level a limiter allows (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “De-esser”?",
      "choices": [
        "gain added after compression to restore level",
        "an effect that reduces harsh sibilance",
        "how strongly compression reduces signal above threshold",
        "the maximum level a limiter allows"
      ],
      "answer": 1,
      "explanation": "Correct: (b). That description matches “De-esser”: an effect that reduces harsh sibilance (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to spot over-de-essing. Which concept is the best fit?",
      "choices": [
        "Limiter",
        "Ceiling",
        "Lisping artifact",
        "De-esser"
      ],
      "answer": 2,
      "explanation": "Correct: (c). The best fit is “Lisping artifact” because speech distortion from excessive de-essing (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 7 — Compression, Limiting & De-essing: Quick Reference</h3>\n<p><strong>Core idea:</strong> Dynamics control level differences so speech stays clear and safe.</p>\n<p><strong>Compression Basics:</strong> speech is steadier and still natural.</p>\n<p><strong>Ratio, Attack, and Release:</strong> peaks are controlled and word starts remain clear.</p>\n<p><strong>Limiting and Ceiling Safety:</strong> peaks are safe and speech still has dynamics.</p>\n<p><strong>De-essing Sibilance:</strong> S sounds are controlled and speech remains clear.</p>\n<p><strong>Dynamics Chain Order:</strong> speech is clean, steady, and peak-safe.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe Audition, export a cleaned WAV master plus an MP3 or encoded video export and the saved Audition session, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
