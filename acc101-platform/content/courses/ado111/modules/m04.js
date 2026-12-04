// ado111 - Module 4: Noise Reduction & Restoration
module.exports = {
  "number": 4,
  "slug": "noise-reduction-restoration",
  "title": "Noise Reduction & Restoration",
  "estTime": "3–4 hours",
  "objectives": [
    "Name the noise type before choosing a repair effect.",
    "Use a noise print for steady background noise.",
    "Choose targeted restoration effects for specific problems.",
    "Use high-pass filtering to reduce wind and rumble.",
    "Repair in a sensible order and stop before artifacts appear."
  ],
  "sections": [
    {
      "heading": "Identify the Noise First",
      "html": "<p>Steady hiss, hum, wind rumble, clicks, and room echo need different tools. Identifying the noise prevents using a strong broadband reducer on a problem that needs a filter or spectral repair.</p>\n<p>In practice, work in this order: listen to noise-only sections;  name the noise;  choose the tool;  test lightly. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to apply maximum noise reduction to every problem. The reliable check is simple: the repair tool matches the noise type. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Noise Print Reduction",
      "html": "<p>Noise Reduction learns from a noise-only selection called a noise print. It works best on steady noise and should be applied lightly so voice does not turn watery or metallic.</p>\n<p>In practice, work in this order: select noise only;  capture noise print;  apply reduction lightly;  compare voice quality. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to capture a noise print from speech. The reliable check is simple: steady noise drops and voice remains natural. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "DeNoise, DeHum, and DeClick",
      "html": "<p>DeNoise reduces broadband noise with a simple control, DeHum targets electrical hum, and click tools target short pops. Targeted tools preserve voice better than one heavy setting for every defect.</p>\n<p>In practice, work in this order: match effect to defect;  adjust lightly;  compare before and after;  keep voice natural. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to use one heavy effect for hum, clicks, and hiss. The reliable check is simple: each defect is reduced by its matching tool. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Wind and Rumble Control",
      "html": "<p>Wind and handling rumble live mostly in low frequencies. A high-pass filter reduces those lows while preserving most voice clarity when set carefully.</p>\n<p>In practice, work in this order: add a high-pass filter;  raise cutoff slowly;  listen to voice body;  stop before thinness. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to cut lows until voice becomes thin. The reliable check is simple: rumble drops and voice keeps body. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Repair Order and Restraint",
      "html": "<p>A sensible order is analyze, reduce steady noise, repair clicks, shape tone, then set loudness. Each step should be checked because stacked repairs can create artifacts that are harder to remove later.</p>\n<p>In practice, work in this order: analyze first;  repair steady noise;  fix clicks;  check artifacts after each step. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to stack every repair at maximum strength. The reliable check is simple: noise is lower and voice has no new artifacts. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Hiss",
      "def": "steady high-frequency background noise"
    },
    {
      "term": "Hum",
      "def": "low electrical buzz in audio"
    },
    {
      "term": "Noise print",
      "def": "a sample of noise used to guide reduction"
    },
    {
      "term": "Watery artifact",
      "def": "unnatural swirling sound from over-processing"
    },
    {
      "term": "DeHum",
      "def": "an effect that reduces electrical hum"
    },
    {
      "term": "DeClick",
      "def": "processing that reduces short click sounds"
    },
    {
      "term": "High-pass filter",
      "def": "a filter that reduces low frequencies"
    },
    {
      "term": "Rumble",
      "def": "low-frequency noise from wind or handling"
    },
    {
      "term": "Artifact",
      "def": "an unwanted sound created by processing"
    },
    {
      "term": "Repair order",
      "def": "the sequence used to fix audio problems"
    }
  ],
  "video": {
    "title": "How to Reduce Noise and Restore Audio in Adobe Audition",
    "embedUrl": "https://www.youtube.com/embed/w7GNBosIWnQ",
    "note": "Compare steady hiss, hum, wind, and clicks before choosing a repair tool.",
    "more": [
      {
        "title": "How to Remove Noise - Wind Noise, Mouth Clicks, Background Noise & Static - Adobe Audition Tutorial",
        "url": "https://www.youtube.com/watch?v=n4FHoi1cs_s"
      },
      {
        "title": "Noise Reduction and Restoration // Adobe Audition Tutorial",
        "url": "https://www.youtube.com/watch?v=54VsPQBlOpY"
      },
      {
        "title": "Best Audio Quality for YouTube Videos| How to Remove Noise اردو हिंदी 2021",
        "url": "https://www.youtube.com/watch?v=OtvyT0NkTuI"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Audition and complete this hands-on step: identify hiss, hum, and clicks in a practice clip. Save or export the result as a repaired WAV file using the file name pattern <em>ado111-m04-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Identify the Noise First.” Step 2: Compare it with the check from the reading: the repair tool matches the noise type. Step 3: If it fails, fix the most likely cause first — apply maximum noise reduction to every problem — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe Audition and complete this hands-on step: reduce steady hiss with a noise print. Save or export the result as a cleaned WAV file using the file name pattern <em>ado111-m04-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Noise Print Reduction.” Step 2: Compare it with the check from the reading: steady noise drops and voice remains natural. Step 3: If it fails, fix the most likely cause first — capture a noise print from speech — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe Audition and complete this hands-on step: repair hum and clicks with targeted effects. Save or export the result as a repaired WAV file using the file name pattern <em>ado111-m04-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “DeNoise, DeHum, and DeClick.” Step 2: Compare it with the check from the reading: each defect is reduced by its matching tool. Step 3: If it fails, fix the most likely cause first — use one heavy effect for hum, clicks, and hiss — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe Audition and complete this hands-on step: reduce wind rumble with a high-pass filter. Save or export the result as a cleaned WAV file using the file name pattern <em>ado111-m04-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Wind and Rumble Control.” Step 2: Compare it with the check from the reading: rumble drops and voice keeps body. Step 3: If it fails, fix the most likely cause first — cut lows until voice becomes thin — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe Audition and complete this hands-on step: repair a clip in order and document each step. Save or export the result as a repaired WAV file using the file name pattern <em>ado111-m04-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Repair Order and Restraint.” Step 2: Compare it with the check from the reading: noise is lower and voice has no new artifacts. Step 3: If it fails, fix the most likely cause first — stack every repair at maximum strength — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe Audition again and finish the module project: combine the five steps above into one short piece, export a cleaned WAV master plus an MP3 or encoded video export and the saved Audition session, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe Audition and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does “Hiss” mean in this module?",
      "choices": [
        "steady high-frequency background noise",
        "low-frequency noise from wind or handling",
        "unnatural swirling sound from over-processing",
        "a filter that reduces low frequencies"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Hiss” means: steady high-frequency background noise (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Hum”?",
      "choices": [
        "low electrical buzz in audio",
        "an unwanted sound created by processing",
        "an effect that reduces electrical hum",
        "low-frequency noise from wind or handling"
      ],
      "answer": 0,
      "explanation": "Correct: (a). That description matches “Hum”: low electrical buzz in audio (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to reduce steady hiss. Which concept is the best fit?",
      "choices": [
        "Hum",
        "Noise print",
        "Watery artifact",
        "DeHum"
      ],
      "answer": 1,
      "explanation": "Correct: (b). The best fit is “Noise print” because a sample of noise used to guide reduction (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Watery artifact”?",
      "choices": [
        "steady high-frequency background noise",
        "a filter that reduces low frequencies",
        "unnatural swirling sound from over-processing",
        "the sequence used to fix audio problems"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Watery artifact” is correctly explained as: unnatural swirling sound from over-processing (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “DeHum” mean in this module?",
      "choices": [
        "low electrical buzz in audio",
        "an effect that reduces electrical hum",
        "low-frequency noise from wind or handling",
        "steady high-frequency background noise"
      ],
      "answer": 1,
      "explanation": "Correct: (b). “DeHum” means: an effect that reduces electrical hum (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “DeClick”?",
      "choices": [
        "processing that reduces short click sounds",
        "a sample of noise used to guide reduction",
        "an unwanted sound created by processing",
        "low electrical buzz in audio"
      ],
      "answer": 0,
      "explanation": "Correct: (a). That description matches “DeClick”: processing that reduces short click sounds (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to remove rumble. Which concept is the best fit?",
      "choices": [
        "Hiss",
        "Hum",
        "High-pass filter",
        "Noise print"
      ],
      "answer": 2,
      "explanation": "Correct: (c). The best fit is “High-pass filter” because a filter that reduces low frequencies (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Rumble”?",
      "choices": [
        "an effect that reduces electrical hum",
        "low-frequency noise from wind or handling",
        "steady high-frequency background noise",
        "unnatural swirling sound from over-processing"
      ],
      "answer": 1,
      "explanation": "Correct: (b). “Rumble” is correctly explained as: low-frequency noise from wind or handling (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 4 — Noise Reduction & Restoration: Quick Reference</h3>\n<p><strong>Core idea:</strong> Noise repair works best when the noise is identified before processing.</p>\n<p><strong>Identify the Noise First:</strong> the repair tool matches the noise type.</p>\n<p><strong>Noise Print Reduction:</strong> steady noise drops and voice remains natural.</p>\n<p><strong>DeNoise, DeHum, and DeClick:</strong> each defect is reduced by its matching tool.</p>\n<p><strong>Wind and Rumble Control:</strong> rumble drops and voice keeps body.</p>\n<p><strong>Repair Order and Restraint:</strong> noise is lower and voice has no new artifacts.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe Audition, export a cleaned WAV master plus an MP3 or encoded video export and the saved Audition session, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
