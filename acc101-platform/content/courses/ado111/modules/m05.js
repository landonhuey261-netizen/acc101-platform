// ado111 - Module 5: Spectral Repair & Diagnostics
module.exports = {
  "number": 5,
  "slug": "spectral-repair-diagnostics",
  "title": "Spectral Repair & Diagnostics",
  "estTime": "3–4 hours",
  "objectives": [
    "Read the spectral display to locate sounds by time and frequency.",
    "Remove small unwanted sounds with spectral selection tools.",
    "Use diagnostics to find clicks, clipping, and silence problems.",
    "Use declipping carefully and recognize unrecoverable distortion.",
    "Use amplitude statistics to judge peaks, RMS, and loudness."
  ],
  "sections": [
    {
      "heading": "Spectral Frequency Display",
      "html": "<p>The Spectral Frequency Display shows time across the screen and frequency from low to high. Bright shapes reveal clicks, tones, and noise bursts that are hard to find in a waveform alone.</p>\n<p>In practice, work in this order: open spectral display;  find the defect shape;  select it;  repair lightly. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to repair by waveform only when the defect is frequency-specific. The reliable check is simple: the defect shape is located before repair. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Spot Healing and Sound Removal",
      "html": "<p>Spectral selections can isolate a cough, beep, or click by time and frequency. Repair should replace the defect with surrounding sound so speech does not gain holes or chirps.</p>\n<p>In practice, work in this order: select the defect;  apply repair;  listen for holes;  undo if speech is damaged. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to delete a wide spectral area through speech. The reliable check is simple: the defect is gone and speech remains continuous. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Diagnostics Panel",
      "html": "<p>Diagnostics scan audio for problems such as clicks, clipping, and excessive silence. Scan results guide repair but still need listening checks because not every flagged sound is a defect.</p>\n<p>In practice, work in this order: run diagnostics;  review findings;  repair true defects;  listen after repair. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to repair every flagged item without listening. The reliable check is simple: true defects are fixed and natural sounds remain. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "DeClipper and Distortion Limits",
      "html": "<p>DeClipper can soften some clipped peaks, but severely clipped audio has lost information. Prevention through headroom is better than repair after distortion is recorded.</p>\n<p>In practice, work in this order: inspect clipped peaks;  apply declipping lightly;  compare distortion;  re-record if severe. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to expect declipping to restore fully clipped speech. The reliable check is simple: mild clipping improves and severe distortion is recognized. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Loudness and Amplitude Statistics",
      "html": "<p>Amplitude statistics report peak level, RMS, and loudness measures. These numbers help decide normalization and loudness targets without guessing from waveform height alone.</p>\n<p>In practice, work in this order: open amplitude statistics;  read peak and loudness;  choose a target;  verify after processing. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to judge loudness only by waveform height. The reliable check is simple: peak and loudness numbers support the delivery decision. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Spectral display",
      "def": "a view showing audio by time and frequency"
    },
    {
      "term": "Frequency",
      "def": "how high or low a sound is"
    },
    {
      "term": "Spot healing",
      "def": "repairing a small selected sound defect"
    },
    {
      "term": "Spectral selection",
      "def": "selecting audio by time and frequency"
    },
    {
      "term": "Diagnostics",
      "def": "tools that scan audio for defects"
    },
    {
      "term": "Clipping",
      "def": "distortion when audio exceeds maximum level"
    },
    {
      "term": "DeClipper",
      "def": "an effect that reduces clipping distortion"
    },
    {
      "term": "Distortion",
      "def": "harsh sound from overloaded audio"
    },
    {
      "term": "RMS",
      "def": "an average level measure related to perceived loudness"
    },
    {
      "term": "Peak level",
      "def": "the highest audio level reached"
    }
  ],
  "video": {
    "title": "Remove ANY Background Noise from Your Audio File!",
    "embedUrl": "https://www.youtube.com/embed/OugDk2rJzWc",
    "note": "Watch sounds appear as shapes in frequency space before they are repaired.",
    "more": [
      {
        "title": "How to Quickly Remove Wind Noise with Premiere Pro - EASY Beginner Tutorial - Step By Step",
        "url": "https://www.youtube.com/watch?v=x2k-idFaDtQ"
      },
      {
        "title": "How to Improve Audio Quality - Adobe Audition Tutorial",
        "url": "https://www.youtube.com/watch?v=Sgi_1-mQN4w"
      },
      {
        "title": "The Effects Every ACX Narrator Should Master",
        "url": "https://www.youtube.com/watch?v=0GhG4lHkIHo"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Audition and complete this hands-on step: locate a click or tone in the spectral display. Save or export the result as a repaired WAV file using the file name pattern <em>ado111-m05-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Spectral Frequency Display.” Step 2: Compare it with the check from the reading: the defect shape is located before repair. Step 3: If it fails, fix the most likely cause first — repair by waveform only when the defect is frequency-specific — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe Audition and complete this hands-on step: remove one beep or click with spectral repair. Save or export the result as a repaired WAV file using the file name pattern <em>ado111-m05-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Spot Healing and Sound Removal.” Step 2: Compare it with the check from the reading: the defect is gone and speech remains continuous. Step 3: If it fails, fix the most likely cause first — delete a wide spectral area through speech — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe Audition and complete this hands-on step: scan a clip and repair one flagged click. Save or export the result as a repaired WAV file using the file name pattern <em>ado111-m05-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Diagnostics Panel.” Step 2: Compare it with the check from the reading: true defects are fixed and natural sounds remain. Step 3: If it fails, fix the most likely cause first — repair every flagged item without listening — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe Audition and complete this hands-on step: test declipping on a mildly clipped clip. Save or export the result as a repaired WAV file using the file name pattern <em>ado111-m05-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “DeClipper and Distortion Limits.” Step 2: Compare it with the check from the reading: mild clipping improves and severe distortion is recognized. Step 3: If it fails, fix the most likely cause first — expect declipping to restore fully clipped speech — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe Audition and complete this hands-on step: measure a voice clip and record its peak and loudness. Save or export the result as a measured WAV file using the file name pattern <em>ado111-m05-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Audition. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Loudness and Amplitude Statistics.” Step 2: Compare it with the check from the reading: peak and loudness numbers support the delivery decision. Step 3: If it fails, fix the most likely cause first — judge loudness only by waveform height — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe Audition again and finish the module project: combine the five steps above into one short piece, export a cleaned WAV master plus an MP3 or encoded video export and the saved Audition session, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe Audition and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Which description best matches “Spectral display”?",
      "choices": [
        "an average level measure related to perceived loudness",
        "a view showing audio by time and frequency",
        "how high or low a sound is",
        "tools that scan audio for defects"
      ],
      "answer": 1,
      "explanation": "Correct: (b). That description matches “Spectral display”: a view showing audio by time and frequency (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to locate noise in a spectrum. Which concept is the best fit?",
      "choices": [
        "Spot healing",
        "Spectral selection",
        "Diagnostics",
        "Frequency"
      ],
      "answer": 3,
      "explanation": "Correct: (d). The best fit is “Frequency” because how high or low a sound is (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Spot healing”?",
      "choices": [
        "a view showing audio by time and frequency",
        "selecting audio by time and frequency",
        "an effect that reduces clipping distortion",
        "repairing a small selected sound defect"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Spot healing” is correctly explained as: repairing a small selected sound defect (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Spectral selection” mean in this module?",
      "choices": [
        "how high or low a sound is",
        "tools that scan audio for defects",
        "selecting audio by time and frequency",
        "harsh sound from overloaded audio"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Spectral selection” means: selecting audio by time and frequency (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Diagnostics”?",
      "choices": [
        "tools that scan audio for defects",
        "repairing a small selected sound defect",
        "distortion when audio exceeds maximum level",
        "an average level measure related to perceived loudness"
      ],
      "answer": 0,
      "explanation": "Correct: (a). That description matches “Diagnostics”: tools that scan audio for defects (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to find distorted peaks. Which concept is the best fit?",
      "choices": [
        "Spectral display",
        "Frequency",
        "Clipping",
        "Spot healing"
      ],
      "answer": 2,
      "explanation": "Correct: (c). The best fit is “Clipping” because distortion when audio exceeds maximum level (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “DeClipper”?",
      "choices": [
        "an effect that reduces clipping distortion",
        "tools that scan audio for defects",
        "harsh sound from overloaded audio",
        "a view showing audio by time and frequency"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “DeClipper” is correctly explained as: an effect that reduces clipping distortion (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Distortion” mean in this module?",
      "choices": [
        "distortion when audio exceeds maximum level",
        "an average level measure related to perceived loudness",
        "harsh sound from overloaded audio",
        "how high or low a sound is"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Distortion” means: harsh sound from overloaded audio (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 5 — Spectral Repair & Diagnostics: Quick Reference</h3>\n<p><strong>Core idea:</strong> Spectral tools let you see sounds by frequency and repair small defects precisely.</p>\n<p><strong>Spectral Frequency Display:</strong> the defect shape is located before repair.</p>\n<p><strong>Spot Healing and Sound Removal:</strong> the defect is gone and speech remains continuous.</p>\n<p><strong>Diagnostics Panel:</strong> true defects are fixed and natural sounds remain.</p>\n<p><strong>DeClipper and Distortion Limits:</strong> mild clipping improves and severe distortion is recognized.</p>\n<p><strong>Loudness and Amplitude Statistics:</strong> peak and loudness numbers support the delivery decision.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe Audition, export a cleaned WAV master plus an MP3 or encoded video export and the saved Audition session, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
