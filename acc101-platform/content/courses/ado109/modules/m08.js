// ado109 - Module 8: Effects, Presets & Adjustment Layers
module.exports = {
  "number": 8,
  "slug": "effects-presets-adjustment",
  "title": "Effects, Presets & Adjustment Layers",
  "estTime": "3–4 hours",
  "objectives": [
    "Explain why effect order matters.",
    "Use blur and glow with restraint so text stays readable.",
    "Apply effects to many layers with an adjustment layer.",
    "Apply and save presets without surrendering control.",
    "Use blending modes to combine layers creatively."
  ],
  "sections": [
    {
      "heading": "Effect Stack Order",
      "html": "<p>Effects apply from top to bottom in the stack. Blurring before a glow gives a different result from glowing before a blur, so order is a creative decision, not a random list.</p>\n<p>In practice, work in this order: add effects;  read the stack top to bottom;  reorder one effect;  preview the change. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to stack effects without checking order. The reliable check is simple: you can explain why the top effect runs first. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Blur, Glow, and Stylize Basics",
      "html": "<p>Blur softens detail, and glow spreads bright areas. Both can make titles feel polished, but heavy settings reduce readability and can look muddy at small sizes.</p>\n<p>In practice, work in this order: add a small blur;  add glow lightly;  check text at small size;  reduce if muddy. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to push glow until letters lose their edges. The reliable check is simple: the effect is visible and text remains readable. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Adjustment Layers",
      "html": "<p>An adjustment layer applies its effects to layers below it. This is ideal for a final color or grain pass because one change updates the whole scene without editing every layer.</p>\n<p>In practice, work in this order: create an adjustment layer;  add the effect;  place it above the scene;  preview the whole comp. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to copy the same effect onto every layer by hand. The reliable check is simple: one adjustment change updates the full scene. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Animation Presets",
      "html": "<p>Animation presets store effect and keyframe setups for reuse. A preset is a starting point; timing, easing, and readability still need checking after it is applied.</p>\n<p>In practice, work in this order: apply a preset;  preview timing;  adjust easing;  save a custom version. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to ship a preset without checking readability. The reliable check is simple: the preset result matches the brief after adjustment. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Blending Modes",
      "html": "<p>Blending modes change how a layer mixes with layers below it, such as Screen for light glows or Multiply for darkening. The mode should serve the picture, not hide weak contrast or unreadable text.</p>\n<p>In practice, work in this order: try Screen for glow;  try Multiply for shade;  compare normal mode;  keep the clearest result. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to use a blend mode to rescue unreadable text. The reliable check is simple: the blend improves the image without harming readability. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Effect stack",
      "def": "the ordered list of effects on a layer"
    },
    {
      "term": "Effect order",
      "def": "the sequence in which effects are applied"
    },
    {
      "term": "Gaussian Blur",
      "def": "an effect that softens image detail"
    },
    {
      "term": "Glow",
      "def": "an effect that spreads bright areas"
    },
    {
      "term": "Adjustment layer",
      "def": "a layer whose effects apply to layers below it"
    },
    {
      "term": "Color pass",
      "def": "a final adjustment to overall color and contrast"
    },
    {
      "term": "Animation preset",
      "def": "a saved effect and keyframe setup for reuse"
    },
    {
      "term": "Custom preset",
      "def": "a preset you save from your own settings"
    },
    {
      "term": "Blending mode",
      "def": "a rule for how a layer mixes with layers below"
    },
    {
      "term": "Screen mode",
      "def": "a blend mode that lightens using bright areas"
    }
  ],
  "video": {
    "title": "Layer Control of After Effects | Class 08 | MZ Academy",
    "embedUrl": "https://www.youtube.com/embed/OeJxYWCYq5Y",
    "note": "Watch how one effect stack changes when the order or adjustment layer changes.",
    "more": [
      {
        "title": "Interactive Animation Minimal Ui Style In After Effects  Step By Step Tutorial",
        "url": "https://www.youtube.com/watch?v=00hCDh5XVPw"
      },
      {
        "title": "How to Create SaaS UI Animation in After Effects (Full Tutorial + Free Assets)",
        "url": "https://www.youtube.com/watch?v=EeIa-pAZH1A"
      },
      {
        "title": "How to Animate VIRAL Reels in After Effects | Full Tutorial",
        "url": "https://www.youtube.com/watch?v=h3qSbrtT1aU"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe After Effects and complete this hands-on step: build a glow title and test two effect orders. Save or export the result as two PNG stills comparing order using the file name pattern <em>ado109-m08-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Effect Stack Order.” Step 2: Compare it with the check from the reading: you can explain why the top effect runs first. Step 3: If it fails, fix the most likely cause first — stack effects without checking order — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe After Effects and complete this hands-on step: add a soft glow to a title without hiding letter shapes. Save or export the result as a PNG still of the title using the file name pattern <em>ado109-m08-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Blur, Glow, and Stylize Basics.” Step 2: Compare it with the check from the reading: the effect is visible and text remains readable. Step 3: If it fails, fix the most likely cause first — push glow until letters lose their edges — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe After Effects and complete this hands-on step: add a gentle color adjustment over a finished title scene. Save or export the result as a PNG still of the graded scene using the file name pattern <em>ado109-m08-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Adjustment Layers.” Step 2: Compare it with the check from the reading: one adjustment change updates the full scene. Step 3: If it fails, fix the most likely cause first — copy the same effect onto every layer by hand — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe After Effects and complete this hands-on step: apply a text preset and adjust it to your title. Save or export the result as a 4-second MP4 clip using the file name pattern <em>ado109-m08-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Animation Presets.” Step 2: Compare it with the check from the reading: the preset result matches the brief after adjustment. Step 3: If it fails, fix the most likely cause first — ship a preset without checking readability — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe After Effects and complete this hands-on step: blend a light texture over a background with Screen mode. Save or export the result as a PNG still of the blended scene using the file name pattern <em>ado109-m08-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Blending Modes.” Step 2: Compare it with the check from the reading: the blend improves the image without harming readability. Step 3: If it fails, fix the most likely cause first — use a blend mode to rescue unreadable text — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe After Effects again and finish the module project: combine the five steps above into one short piece, export a 5–10 second H.264 MP4 motion-graphics clip plus the saved .aep project, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe After Effects and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does “Effect stack” mean in this module?",
      "choices": [
        "the ordered list of effects on a layer",
        "the sequence in which effects are applied",
        "a layer whose effects apply to layers below it",
        "a preset you save from your own settings"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Effect stack” means: the ordered list of effects on a layer (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Effect order”?",
      "choices": [
        "an effect that softens image detail",
        "the sequence in which effects are applied",
        "a final adjustment to overall color and contrast",
        "a rule for how a layer mixes with layers below"
      ],
      "answer": 1,
      "explanation": "Correct: (b). That description matches “Effect order”: the sequence in which effects are applied (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to soften a background. Which concept is the best fit?",
      "choices": [
        "Effect stack",
        "Effect order",
        "Glow",
        "Gaussian Blur"
      ],
      "answer": 3,
      "explanation": "Correct: (d). The best fit is “Gaussian Blur” because an effect that softens image detail (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Glow”?",
      "choices": [
        "a layer whose effects apply to layers below it",
        "a preset you save from your own settings",
        "the ordered list of effects on a layer",
        "an effect that spreads bright areas"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Glow” is correctly explained as: an effect that spreads bright areas (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Adjustment layer” mean in this module?",
      "choices": [
        "a layer whose effects apply to layers below it",
        "a final adjustment to overall color and contrast",
        "a rule for how a layer mixes with layers below",
        "the sequence in which effects are applied"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Adjustment layer” means: a layer whose effects apply to layers below it (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Color pass”?",
      "choices": [
        "a saved effect and keyframe setup for reuse",
        "a blend mode that lightens using bright areas",
        "an effect that softens image detail",
        "a final adjustment to overall color and contrast"
      ],
      "answer": 3,
      "explanation": "Correct: (d). That description matches “Color pass”: a final adjustment to overall color and contrast (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to reuse a title animation. Which concept is the best fit?",
      "choices": [
        "Adjustment layer",
        "Color pass",
        "Animation preset",
        "Custom preset"
      ],
      "answer": 2,
      "explanation": "Correct: (c). The best fit is “Animation preset” because a saved effect and keyframe setup for reuse (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Custom preset”?",
      "choices": [
        "a preset you save from your own settings",
        "a rule for how a layer mixes with layers below",
        "the sequence in which effects are applied",
        "a layer whose effects apply to layers below it"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Custom preset” is correctly explained as: a preset you save from your own settings (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 8 — Effects, Presets & Adjustment Layers: Quick Reference</h3>\n<p><strong>Core idea:</strong> Effects change pixels, and effect order changes the result.</p>\n<p><strong>Effect Stack Order:</strong> you can explain why the top effect runs first.</p>\n<p><strong>Blur, Glow, and Stylize Basics:</strong> the effect is visible and text remains readable.</p>\n<p><strong>Adjustment Layers:</strong> one adjustment change updates the full scene.</p>\n<p><strong>Animation Presets:</strong> the preset result matches the brief after adjustment.</p>\n<p><strong>Blending Modes:</strong> the blend improves the image without harming readability.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe After Effects, export a 5–10 second H.264 MP4 motion-graphics clip plus the saved .aep project, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
