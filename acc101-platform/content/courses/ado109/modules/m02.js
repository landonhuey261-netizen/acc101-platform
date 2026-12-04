// ado109 - Module 2: Layers, Transforms & Anchor Points
module.exports = {
  "number": 2,
  "slug": "layers-transforms-anchor-points",
  "title": "Layers, Transforms & Anchor Points",
  "estTime": "3–4 hours",
  "objectives": [
    "Explain how layer order controls what appears in front.",
    "Move and resize layers with Position and Scale.",
    "Rotate layers and fade them with Opacity.",
    "Move the anchor point so rotation and scale pivot correctly.",
    "Use transform shortcuts and reset values to recover from mistakes."
  ],
  "sections": [
    {
      "heading": "Layer Order",
      "html": "<p>In After Effects, layers higher in the Timeline appear in front of layers below them. A title placed below a background solid will be hidden even if its animation is correct.</p>\n<p>In practice, work in this order: place backgrounds low;  place titles high;  check visibility switches. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to assume a hidden layer is broken when it is only covered. The reliable check is simple: the front-to-back order matches the intended picture. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Position and Scale",
      "html": "<p>Position sets where a layer sits in the frame, and Scale sets its size as a percentage. Scaling a small image far above 100 percent can make it soft, so source size matters before animation begins.</p>\n<p>In practice, work in this order: select the layer;  set Position;  set Scale;  check sharpness at full resolution. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to scale a tiny logo to 400 percent and expect it to stay sharp. The reliable check is simple: the layer is placed correctly and still looks sharp at 100 percent preview. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Rotation and Opacity",
      "html": "<p>Rotation turns a layer around its anchor point, and Opacity controls how see-through it is. A fade is usually an Opacity change from 0 to 100 percent, while a spin is a Rotation change measured in degrees.</p>\n<p>In practice, work in this order: set Rotation for turns;  set Opacity for fades;  preview the change. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to use Scale when the brief asks for a fade. The reliable check is simple: the layer turns or fades exactly as the brief describes. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Anchor Point Control",
      "html": "<p>The anchor point is the pivot for rotation and scaling. If a door graphic must swing from its hinge, the anchor point belongs on the hinge, not in the center of the door.</p>\n<p>In practice, work in this order: select Pan Behind;  move the anchor point;  test rotation;  adjust until the pivot feels natural. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to rotate a layer before checking where its pivot sits. The reliable check is simple: the layer rotates around the intended hinge or center. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Transform Shortcuts and Resetting",
      "html": "<p>Keyboard shortcuts open transform properties quickly: P for Position, S for Scale, R for Rotation, T for Opacity, and A for Anchor Point. Resetting a property returns it to its default when an experiment goes wrong.</p>\n<p>In practice, work in this order: press the shortcut;  adjust the value;  reset if the result is wrong;  save after the fix. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to drag random values without knowing which property changed. The reliable check is simple: you can name the property you changed and reset it cleanly. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Layer order",
      "def": "the stacking order that decides which layer appears in front"
    },
    {
      "term": "Visibility switch",
      "def": "the eye control that shows or hides a layer"
    },
    {
      "term": "Position",
      "def": "the X and Y location of a layer in the composition"
    },
    {
      "term": "Scale",
      "def": "the size of a layer shown as a percentage"
    },
    {
      "term": "Rotation",
      "def": "the angle a layer turns around its anchor point"
    },
    {
      "term": "Opacity",
      "def": "how solid or transparent a layer appears"
    },
    {
      "term": "Anchor point",
      "def": "the pivot point used for rotation and scaling"
    },
    {
      "term": "Pan Behind tool",
      "def": "the tool used to move a layer anchor point"
    },
    {
      "term": "Transform",
      "def": "the group of properties that position, scale, rotate, and fade a layer"
    },
    {
      "term": "Reset",
      "def": "returning a property to its default value"
    }
  ],
  "video": {
    "title": "How to Animate in After Effects CC!",
    "embedUrl": "https://www.youtube.com/embed/X0YaeKYaChY",
    "note": "Notice how Position, Scale, Rotation, Opacity, and Anchor Point change the same layer in different ways.",
    "more": [
      {
        "title": "After Effects: The Ultimate Guide for Beginners | 2026",
        "url": "https://www.youtube.com/watch?v=5_EUK_k2q5A"
      },
      {
        "title": "Learn Adobe After Effects In 1 Hour (Complete Beginner Course 2026)",
        "url": "https://www.youtube.com/watch?v=DWcGNub-yqk"
      },
      {
        "title": "After Effects Beginner Tutorial: Guru Lesson 1",
        "url": "https://www.youtube.com/watch?v=7I-NkmJi4Oo"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe After Effects and complete this hands-on step: build a background, shape, and title stack in the correct order. Save or export the result as a PNG still of the layer stack using the file name pattern <em>ado109-m02-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Layer Order.” Step 2: Compare it with the check from the reading: the front-to-back order matches the intended picture. Step 3: If it fails, fix the most likely cause first — assume a hidden layer is broken when it is only covered — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe After Effects and complete this hands-on step: place a logo in the lower-right corner at a readable size. Save or export the result as a PNG still showing placement using the file name pattern <em>ado109-m02-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Position and Scale.” Step 2: Compare it with the check from the reading: the layer is placed correctly and still looks sharp at 100 percent preview. Step 3: If it fails, fix the most likely cause first — scale a tiny logo to 400 percent and expect it to stay sharp — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe After Effects and complete this hands-on step: make a badge rotate 15 degrees and fade in. Save or export the result as a 3-second MP4 clip using the file name pattern <em>ado109-m02-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Rotation and Opacity.” Step 2: Compare it with the check from the reading: the layer turns or fades exactly as the brief describes. Step 3: If it fails, fix the most likely cause first — use Scale when the brief asks for a fade — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe After Effects and complete this hands-on step: move a shape anchor point to one corner and rotate it like a swinging sign. Save or export the result as a 3-second MP4 clip using the file name pattern <em>ado109-m02-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Anchor Point Control.” Step 2: Compare it with the check from the reading: the layer rotates around the intended hinge or center. Step 3: If it fails, fix the most likely cause first — rotate a layer before checking where its pivot sits — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe After Effects and complete this hands-on step: reset a rotated, faded layer and rebuild it with shortcuts only. Save or export the result as the saved .aep project using the file name pattern <em>ado109-m02-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Transform Shortcuts and Resetting.” Step 2: Compare it with the check from the reading: you can name the property you changed and reset it cleanly. Step 3: If it fails, fix the most likely cause first — drag random values without knowing which property changed — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe After Effects again and finish the module project: combine the five steps above into one short piece, export a 5–10 second H.264 MP4 motion-graphics clip plus the saved .aep project, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe After Effects and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "A learner needs to decide what covers what. Which concept is the best fit?",
      "choices": [
        "Scale",
        "Layer order",
        "Rotation",
        "Opacity"
      ],
      "answer": 1,
      "explanation": "Correct: (b). The best fit is “Layer order” because the stacking order that decides which layer appears in front (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Visibility switch”?",
      "choices": [
        "the eye control that shows or hides a layer",
        "the pivot point used for rotation and scaling",
        "returning a property to its default value",
        "the X and Y location of a layer in the composition"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Visibility switch” is correctly explained as: the eye control that shows or hides a layer (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Position” mean in this module?",
      "choices": [
        "the X and Y location of a layer in the composition",
        "the tool used to move a layer anchor point",
        "the stacking order that decides which layer appears in front",
        "the size of a layer shown as a percentage"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Position” means: the X and Y location of a layer in the composition (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Scale”?",
      "choices": [
        "the group of properties that position, scale, rotate, and fade a layer",
        "the eye control that shows or hides a layer",
        "the size of a layer shown as a percentage",
        "the angle a layer turns around its anchor point"
      ],
      "answer": 2,
      "explanation": "Correct: (c). That description matches “Scale”: the size of a layer shown as a percentage (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to spin a layer. Which concept is the best fit?",
      "choices": [
        "Visibility switch",
        "Position",
        "Rotation",
        "Scale"
      ],
      "answer": 2,
      "explanation": "Correct: (c). The best fit is “Rotation” because the angle a layer turns around its anchor point (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Opacity”?",
      "choices": [
        "the stacking order that decides which layer appears in front",
        "the size of a layer shown as a percentage",
        "how solid or transparent a layer appears",
        "the pivot point used for rotation and scaling"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Opacity” is correctly explained as: how solid or transparent a layer appears (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Anchor point” mean in this module?",
      "choices": [
        "the pivot point used for rotation and scaling",
        "the eye control that shows or hides a layer",
        "the angle a layer turns around its anchor point",
        "the tool used to move a layer anchor point"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Anchor point” means: the pivot point used for rotation and scaling (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Pan Behind tool”?",
      "choices": [
        "the tool used to move a layer anchor point",
        "the X and Y location of a layer in the composition",
        "how solid or transparent a layer appears",
        "the group of properties that position, scale, rotate, and fade a layer"
      ],
      "answer": 0,
      "explanation": "Correct: (a). That description matches “Pan Behind tool”: the tool used to move a layer anchor point (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 2 — Layers, Transforms & Anchor Points: Quick Reference</h3>\n<p><strong>Core idea:</strong> Transform properties move layers, and the anchor point decides where rotation and scale pivot.</p>\n<p><strong>Layer Order:</strong> the front-to-back order matches the intended picture.</p>\n<p><strong>Position and Scale:</strong> the layer is placed correctly and still looks sharp at 100 percent preview.</p>\n<p><strong>Rotation and Opacity:</strong> the layer turns or fades exactly as the brief describes.</p>\n<p><strong>Anchor Point Control:</strong> the layer rotates around the intended hinge or center.</p>\n<p><strong>Transform Shortcuts and Resetting:</strong> you can name the property you changed and reset it cleanly.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe After Effects, export a 5–10 second H.264 MP4 motion-graphics clip plus the saved .aep project, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
