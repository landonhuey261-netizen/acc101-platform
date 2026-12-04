// ado111 - Module 6: EQ & Tone Shaping
module.exports = {
  "number": 6,
  "slug": "eq-tone-shaping",
  "title": "EQ & Tone Shaping",
  "estTime": "3–4 hours",
  "objectives": [
    "Use parametric EQ bands to cut or boost chosen frequencies.",
    "Use filters to remove rumble or harsh high noise.",
    "Balance presence for clarity without harshness.",
    "Place EQ in a repair chain without boosting noise.",
    "Adapt EQ to the voice and microphone instead of copying settings blindly."
  ],
  "sections": [
    {
      "heading": "Parametric EQ Basics",
      "html": "<p>Parametric EQ lets you choose frequency, gain, and width for each band. Cutting problem frequencies usually sounds more natural than boosting everything else.</p>\n<p>In practice, work in this order: choose a band;  set frequency;  cut or boost lightly;  compare bypass. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to boost every band for clarity. The reliable check is simple: tone improves without harshness or muddiness. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "High-Pass and Low-Pass Filters",
      "html": "<p>High-pass filters reduce low rumble, and low-pass filters reduce high hiss or harshness. Filter cutoffs should be set by listening so voice body and clarity remain.</p>\n<p>In practice, work in this order: set high-pass for rumble;  set low-pass only if needed;  listen to voice body;  stop before thinness. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to filter until voice loses body and clarity. The reliable check is simple: noise drops and voice remains full and clear. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Presence, Clarity, and Harshness",
      "html": "<p>Presence frequencies help speech clarity, but too much creates harshness and listening fatigue. Small boosts and careful cuts keep words clear at normal volume.</p>\n<p>In practice, work in this order: find clarity range;  boost lightly;  check harsh S sounds;  compare at normal volume. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to boost presence until speech hurts. The reliable check is simple: words are clear without harshness. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "EQ Before or After Repair",
      "html": "<p>EQ can boost hiss or rumble if placed before noise repair. A safer order repairs steady noise first, then shapes tone, then controls dynamics and loudness.</p>\n<p>In practice, work in this order: repair noise;  apply EQ;  add dynamics;  check noise again. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to boost highs before removing hiss. The reliable check is simple: tone is shaped and noise does not return. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "EQ for Different Voices",
      "html": "<p>Voices and microphones differ, so copied EQ settings may not fit. Listening for rumble, muddiness, boxiness, and harshness gives a better starting point than preset numbers alone.</p>\n<p>In practice, work in this order: listen for problems;  adjust one band;  compare bypass;  save a starting preset. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to copy radio-voice settings to every speaker. The reliable check is simple: EQ fits the actual voice and microphone. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Parametric EQ",
      "def": "an equalizer with adjustable frequency, gain, and width"
    },
    {
      "term": "Gain",
      "def": "how much a frequency band is boosted or cut"
    },
    {
      "term": "Low-pass filter",
      "def": "a filter that reduces high frequencies"
    },
    {
      "term": "Cutoff",
      "def": "the frequency where a filter begins reducing sound"
    },
    {
      "term": "Presence",
      "def": "frequency range that helps speech clarity"
    },
    {
      "term": "Harshness",
      "def": "unpleasant sharpness in audio tone"
    },
    {
      "term": "Effect chain",
      "def": "the ordered set of effects applied to audio"
    },
    {
      "term": "Bypass",
      "def": "temporarily disabling an effect to compare sound"
    },
    {
      "term": "Preset",
      "def": "a saved set of effect settings"
    },
    {
      "term": "Boxiness",
      "def": "a hollow midrange tone in recordings"
    }
  ],
  "video": {
    "title": "Parametric EQ vs FFT Filter - Adobe Audition Tutorial",
    "embedUrl": "https://www.youtube.com/embed/bGYr5Htr3SQ",
    "note": "Listen for rumble, muddiness, harshness, and clarity as EQ bands move.",
    "more": [
      {
        "title": "How To Get A Deep Radio Voice in Adobe Audition (2026 Settings)",
        "url": "https://www.youtube.com/watch?v=Wp30jDBsN3E"
      },
      {
        "title": "How To Mix Vocals in Adobe Audition 2026 (Vocal Chain Breakdown)",
        "url": "https://www.youtube.com/watch?v=-hoK-0SLgJM"
      },
      {
        "title": "Audio Dialogue Mixing Basics // Adobe Audition",
        "url": "https://www.youtube.com/watch?v=vbb7zHd21lU"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Audition and complete this hands-on step: shape a voice with one cut and one gentle boost. Save or export the result as an EQ-processed WAV file using the file name pattern <em>ado111-m06-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Parametric EQ Basics.” Step 2: Compare it with the check from the reading: tone improves without harshness or muddiness. Step 3: If it fails, fix the most likely cause first — boost every band for clarity — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe Audition and complete this hands-on step: clean rumble and hiss with filters. Save or export the result as a filtered WAV file using the file name pattern <em>ado111-m06-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “High-Pass and Low-Pass Filters.” Step 2: Compare it with the check from the reading: noise drops and voice remains full and clear. Step 3: If it fails, fix the most likely cause first — filter until voice loses body and clarity — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe Audition and complete this hands-on step: add gentle presence to a dull voice. Save or export the result as a processed WAV file using the file name pattern <em>ado111-m06-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Presence, Clarity, and Harshness.” Step 2: Compare it with the check from the reading: words are clear without harshness. Step 3: If it fails, fix the most likely cause first — boost presence until speech hurts — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe Audition and complete this hands-on step: process a clip in repair, EQ, dynamics order. Save or export the result as a processed WAV file using the file name pattern <em>ado111-m06-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “EQ Before or After Repair.” Step 2: Compare it with the check from the reading: tone is shaped and noise does not return. Step 3: If it fails, fix the most likely cause first — boost highs before removing hiss — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe Audition and complete this hands-on step: create two EQ settings for two different voices. Save or export the result as two processed WAV files using the file name pattern <em>ado111-m06-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “EQ for Different Voices.” Step 2: Compare it with the check from the reading: EQ fits the actual voice and microphone. Step 3: If it fails, fix the most likely cause first — copy radio-voice settings to every speaker — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe Audition again and finish the module project: combine the five steps above into one short piece, export a cleaned WAV master plus an MP3 or encoded video export and the saved Audition session, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe Audition and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "A learner needs to shape voice tone. Which concept is the best fit?",
      "choices": [
        "Low-pass filter",
        "Cutoff",
        "Presence",
        "Parametric EQ"
      ],
      "answer": 3,
      "explanation": "Correct: (d). The best fit is “Parametric EQ” because an equalizer with adjustable frequency, gain, and width (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Gain”?",
      "choices": [
        "an equalizer with adjustable frequency, gain, and width",
        "the frequency where a filter begins reducing sound",
        "the ordered set of effects applied to audio",
        "how much a frequency band is boosted or cut"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Gain” is correctly explained as: how much a frequency band is boosted or cut (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Low-pass filter” mean in this module?",
      "choices": [
        "how much a frequency band is boosted or cut",
        "frequency range that helps speech clarity",
        "temporarily disabling an effect to compare sound",
        "a filter that reduces high frequencies"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Low-pass filter” means: a filter that reduces high frequencies (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Cutoff”?",
      "choices": [
        "a filter that reduces high frequencies",
        "unpleasant sharpness in audio tone",
        "a saved set of effect settings",
        "the frequency where a filter begins reducing sound"
      ],
      "answer": 3,
      "explanation": "Correct: (d). That description matches “Cutoff”: the frequency where a filter begins reducing sound (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to make words clearer. Which concept is the best fit?",
      "choices": [
        "Parametric EQ",
        "Gain",
        "Presence",
        "Low-pass filter"
      ],
      "answer": 2,
      "explanation": "Correct: (c). The best fit is “Presence” because frequency range that helps speech clarity (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Harshness”?",
      "choices": [
        "unpleasant sharpness in audio tone",
        "frequency range that helps speech clarity",
        "temporarily disabling an effect to compare sound",
        "an equalizer with adjustable frequency, gain, and width"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Harshness” is correctly explained as: unpleasant sharpness in audio tone (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Effect chain” mean in this module?",
      "choices": [
        "the ordered set of effects applied to audio",
        "unpleasant sharpness in audio tone",
        "a saved set of effect settings",
        "how much a frequency band is boosted or cut"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Effect chain” means: the ordered set of effects applied to audio (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Bypass”?",
      "choices": [
        "the ordered set of effects applied to audio",
        "a hollow midrange tone in recordings",
        "a filter that reduces high frequencies",
        "temporarily disabling an effect to compare sound"
      ],
      "answer": 3,
      "explanation": "Correct: (d). That description matches “Bypass”: temporarily disabling an effect to compare sound (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 6 — EQ & Tone Shaping: Quick Reference</h3>\n<p><strong>Core idea:</strong> EQ shapes tone by boosting or cutting frequency ranges.</p>\n<p><strong>Parametric EQ Basics:</strong> tone improves without harshness or muddiness.</p>\n<p><strong>High-Pass and Low-Pass Filters:</strong> noise drops and voice remains full and clear.</p>\n<p><strong>Presence, Clarity, and Harshness:</strong> words are clear without harshness.</p>\n<p><strong>EQ Before or After Repair:</strong> tone is shaped and noise does not return.</p>\n<p><strong>EQ for Different Voices:</strong> EQ fits the actual voice and microphone.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe Audition, export a cleaned WAV master plus an MP3 or encoded video export and the saved Audition session, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
