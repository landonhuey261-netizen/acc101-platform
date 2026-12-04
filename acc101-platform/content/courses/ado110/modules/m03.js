// ado110 - Module 3: Rotoscoping Basics
module.exports = {
  "number": 3,
  "slug": "rotoscoping-basics",
  "title": "Rotoscoping Basics",
  "estTime": "3–4 hours",
  "objectives": [
    "Choose rotoscoping when keying cannot isolate the subject.",
    "Define foreground and background with Roto Brush strokes.",
    "Propagate the selection and correct drift frame by frame.",
    "Refine hair and soft edges, then freeze the roto result.",
    "Use roto mattes for backgrounds, effects, and text-behind-subject shots."
  ],
  "sections": [
    {
      "heading": "When to Rotoscope",
      "html": "<p>Rotoscoping separates a subject frame by frame or with assisted propagation. It fits normal footage without a green screen, but complex hair, motion blur, and occlusions still need patience.</p>\n<p>In practice, work in this order: inspect footage;  choose roto or keying;  pick a clear base frame;  plan corrections. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to rotoscope a clean green-screen shot that keys easily. The reliable check is simple: the method matches the footage. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Roto Brush Selection",
      "html": "<p>Roto Brush strokes tell After Effects what is foreground and what is background. Short, clear strokes inside the subject work better than painting every edge pixel by hand.</p>\n<p>In practice, work in this order: open the layer;  paint foreground strokes;  subtract background strokes;  check the boundary. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to paint only the exact edge and skip interior strokes. The reliable check is simple: the segmentation boundary follows the subject. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Propagation and Correction",
      "html": "<p>Propagation carries the selection forward through time. When the boundary drifts, correcting early frames prevents errors from spreading through the whole shot.</p>\n<p>In practice, work in this order: propagate a few frames;  inspect drift;  correct strokes;  continue in small steps. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to propagate the whole clip before checking drift. The reliable check is simple: the boundary stays on the subject through the shot. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Refine Edge and Freeze",
      "html": "<p>Refine Edge helps with hair and semi-transparent borders that a hard segmentation misses. Freezing stores the computed matte so playback and rendering stay stable.</p>\n<p>In practice, work in this order: refine hair areas;  adjust feather and chatter;  freeze the result;  preview edges. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to freeze before checking hair detail. The reliable check is simple: hair edges look natural and the matte is frozen. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Roto Cleanup and Use",
      "html": "<p>A finished roto matte can place text behind a subject, replace a background, or apply effects only to the subject. Cleanup checks chatter, holes, and edge color before the shot is delivered.</p>\n<p>In practice, work in this order: place the matte in the comp;  add the effect or background;  check chatter;  export a test. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to deliver without playing the matte in motion. The reliable check is simple: the subject isolation holds in motion without chatter. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Rotoscoping",
      "def": "isolating a moving subject by creating a changing matte"
    },
    {
      "term": "Base frame",
      "def": "the frame where the first roto selection is defined"
    },
    {
      "term": "Roto Brush",
      "def": "a tool that segments foreground from background"
    },
    {
      "term": "Segmentation boundary",
      "def": "the computed edge between foreground and background"
    },
    {
      "term": "Propagation",
      "def": "carrying a roto selection through time"
    },
    {
      "term": "Drift",
      "def": "a matte boundary sliding off the subject"
    },
    {
      "term": "Refine Edge",
      "def": "a tool for improving hair and soft matte borders"
    },
    {
      "term": "Freeze",
      "def": "storing computed roto data for stable playback"
    },
    {
      "term": "Text behind subject",
      "def": "placing text between background and isolated foreground"
    },
    {
      "term": "Chatter",
      "def": "flickering matte edges in motion"
    }
  ],
  "video": {
    "title": "Learn How to Rotoscope in After Effects in Under Four Minutes | Adobe Video x @filmriot",
    "embedUrl": "https://www.youtube.com/embed/eoOIrdb_0ko",
    "note": "Watch the base frame, propagation, correction, and freeze steps in order.",
    "more": [
      {
        "title": "ROTOSCOPE BASICS | After Effects (Full Tutorial)",
        "url": "https://www.youtube.com/watch?v=u2MSzsw1g7I"
      },
      {
        "title": "Animated Glowing Lines Effect in Adobe After Effects",
        "url": "https://www.youtube.com/watch?v=vqW2PBcAHHU"
      },
      {
        "title": "After Effects: Advanced Green Screen Tutorial",
        "url": "https://www.youtube.com/watch?v=mbMpTWTXKJU"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe After Effects and complete this hands-on step: choose a base frame for a moving subject and mark problem frames. Save or export the result as the saved .aep project using the file name pattern <em>ado110-m03-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “When to Rotoscope.” Step 2: Compare it with the check from the reading: the method matches the footage. Step 3: If it fails, fix the most likely cause first — rotoscope a clean green-screen shot that keys easily — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe After Effects and complete this hands-on step: create a Roto Brush selection on one clear frame. Save or export the result as a PNG still of the selection using the file name pattern <em>ado110-m03-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Roto Brush Selection.” Step 2: Compare it with the check from the reading: the segmentation boundary follows the subject. Step 3: If it fails, fix the most likely cause first — paint only the exact edge and skip interior strokes — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe After Effects and complete this hands-on step: propagate a selection for 2 seconds and correct drift. Save or export the result as an MP4 clip of the isolated subject using the file name pattern <em>ado110-m03-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Propagation and Correction.” Step 2: Compare it with the check from the reading: the boundary stays on the subject through the shot. Step 3: If it fails, fix the most likely cause first — propagate the whole clip before checking drift — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe After Effects and complete this hands-on step: refine hair edges and freeze a short roto shot. Save or export the result as an MP4 clip of the refined subject using the file name pattern <em>ado110-m03-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Refine Edge and Freeze.” Step 2: Compare it with the check from the reading: hair edges look natural and the matte is frozen. Step 3: If it fails, fix the most likely cause first — freeze before checking hair detail — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe After Effects and complete this hands-on step: place animated text behind a rotoscoped subject. Save or export the result as an MP4 composite clip using the file name pattern <em>ado110-m03-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Roto Cleanup and Use.” Step 2: Compare it with the check from the reading: the subject isolation holds in motion without chatter. Step 3: If it fails, fix the most likely cause first — deliver without playing the matte in motion — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe After Effects again and finish the module project: combine the five steps above into one short piece, export a finished VFX/composite shot as an H.264 MP4 plus the saved .aep project, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe After Effects and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Which choice correctly explains “Rotoscoping”?",
      "choices": [
        "a tool for improving hair and soft matte borders",
        "flickering matte edges in motion",
        "isolating a moving subject by creating a changing matte",
        "a tool that segments foreground from background"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Rotoscoping” is correctly explained as: isolating a moving subject by creating a changing matte (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Base frame” mean in this module?",
      "choices": [
        "storing computed roto data for stable playback",
        "isolating a moving subject by creating a changing matte",
        "the frame where the first roto selection is defined",
        "the computed edge between foreground and background"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Base frame” means: the frame where the first roto selection is defined (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Roto Brush”?",
      "choices": [
        "placing text between background and isolated foreground",
        "the frame where the first roto selection is defined",
        "carrying a roto selection through time",
        "a tool that segments foreground from background"
      ],
      "answer": 3,
      "explanation": "Correct: (d). That description matches “Roto Brush”: a tool that segments foreground from background (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to check a roto selection. Which concept is the best fit?",
      "choices": [
        "Base frame",
        "Roto Brush",
        "Propagation",
        "Segmentation boundary"
      ],
      "answer": 3,
      "explanation": "Correct: (d). The best fit is “Segmentation boundary” because the computed edge between foreground and background (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Propagation”?",
      "choices": [
        "isolating a moving subject by creating a changing matte",
        "the computed edge between foreground and background",
        "carrying a roto selection through time",
        "a tool for improving hair and soft matte borders"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Propagation” is correctly explained as: carrying a roto selection through time (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Drift” mean in this module?",
      "choices": [
        "the frame where the first roto selection is defined",
        "a matte boundary sliding off the subject",
        "carrying a roto selection through time",
        "storing computed roto data for stable playback"
      ],
      "answer": 1,
      "explanation": "Correct: (b). “Drift” means: a matte boundary sliding off the subject (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Refine Edge”?",
      "choices": [
        "a tool for improving hair and soft matte borders",
        "a tool that segments foreground from background",
        "a matte boundary sliding off the subject",
        "placing text between background and isolated foreground"
      ],
      "answer": 0,
      "explanation": "Correct: (a). That description matches “Refine Edge”: a tool for improving hair and soft matte borders (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to lock a finished roto matte. Which concept is the best fit?",
      "choices": [
        "Freeze",
        "Rotoscoping",
        "Base frame",
        "Roto Brush"
      ],
      "answer": 0,
      "explanation": "Correct: (a). The best fit is “Freeze” because storing computed roto data for stable playback (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 3 — Rotoscoping Basics: Quick Reference</h3>\n<p><strong>Core idea:</strong> Rotoscoping isolates a moving subject when no clean screen exists.</p>\n<p><strong>When to Rotoscope:</strong> the method matches the footage.</p>\n<p><strong>Roto Brush Selection:</strong> the segmentation boundary follows the subject.</p>\n<p><strong>Propagation and Correction:</strong> the boundary stays on the subject through the shot.</p>\n<p><strong>Refine Edge and Freeze:</strong> hair edges look natural and the matte is frozen.</p>\n<p><strong>Roto Cleanup and Use:</strong> the subject isolation holds in motion without chatter.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe After Effects, export a finished VFX/composite shot as an H.264 MP4 plus the saved .aep project, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
