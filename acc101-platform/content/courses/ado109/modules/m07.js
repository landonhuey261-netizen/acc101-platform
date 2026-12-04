// ado109 - Module 7: Masks & Track Mattes
module.exports = {
  "number": 7,
  "slug": "masks-track-mattes",
  "title": "Masks & Track Mattes",
  "estTime": "3–4 hours",
  "objectives": [
    "Draw masks to hide or reveal part of a layer.",
    "Soften, grow, shrink, or invert a mask edge.",
    "Combine masks and animate mask paths for reveals.",
    "Use alpha and luma mattes to borrow transparency from another layer.",
    "Use Set Matte and cleanup steps when mattes get complex."
  ],
  "sections": [
    {
      "heading": "Mask Basics",
      "html": "<p>A mask is a path on a layer that limits where the layer shows. With a layer selected, shape and pen tools create masks; without a selected layer, they create shape layers instead.</p>\n<p>In practice, work in this order: select the layer;  draw the mask;  check the visible area;  adjust the path. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to draw with no layer selected and wonder why a shape layer appeared. The reliable check is simple: only the intended part of the layer is visible. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Feather, Expansion, and Inversion",
      "html": "<p>Mask Feather softens an edge, Mask Expansion grows or shrinks the masked area, and Inverted flips which side shows. These controls fix hard edges and small leaks without redrawing the whole path.</p>\n<p>In practice, work in this order: adjust feather;  adjust expansion;  toggle inverted if needed;  preview edges. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to redraw the mask for every small edge problem. The reliable check is simple: the edge softness and visible side match the brief. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Mask Modes and Animated Masks",
      "html": "<p>Multiple masks can add, subtract, intersect, or lighten areas depending on mask mode. Animating Mask Path creates wipes and reveals, such as a title uncovered by a moving rectangle.</p>\n<p>In practice, work in this order: add masks;  set modes;  keyframe Mask Path;  preview the reveal. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to expect two masks to combine without checking modes. The reliable check is simple: the combined mask shows the intended area. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Alpha and Luma Track Mattes",
      "html": "<p>A track matte uses another layer to decide transparency. Alpha mattes use transparency, while luma mattes use brightness, so white areas show and black areas hide in a luma matte.</p>\n<p>In practice, work in this order: place the matte layer;  set Alpha or Luma Matte;  check the result;  invert if needed. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to use a luma matte when the source has clean alpha but no useful brightness. The reliable check is simple: the borrowed transparency matches the intended window. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Set Matte and Matte Cleanup",
      "html": "<p>Set Matte lets a layer take transparency from a chosen layer without strict stacking order. Cleanup means checking edges, inverted states, and stray pixels before delivery so the matte does not leak.</p>\n<p>In practice, work in this order: apply Set Matte;  choose the source layer;  inspect edges;  fix leaks. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to stack many mattes without checking which layer controls transparency. The reliable check is simple: the matte source is clear and edges are clean. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Mask",
      "def": "a path that limits where a layer is visible"
    },
    {
      "term": "Mask path",
      "def": "the editable outline of a mask"
    },
    {
      "term": "Mask Feather",
      "def": "softness applied to a mask edge"
    },
    {
      "term": "Mask Expansion",
      "def": "growing or shrinking a mask area"
    },
    {
      "term": "Mask mode",
      "def": "the rule for combining multiple masks"
    },
    {
      "term": "Animated mask",
      "def": "a mask whose path changes over time"
    },
    {
      "term": "Track matte",
      "def": "using one layer to control another layer transparency"
    },
    {
      "term": "Luma matte",
      "def": "a matte based on brightness"
    },
    {
      "term": "Set Matte",
      "def": "an effect that takes transparency from a chosen layer"
    },
    {
      "term": "Matte leak",
      "def": "unwanted visible pixels outside the intended matte area"
    }
  ],
  "video": {
    "title": "Masks & Track Mattes in After Effects | Beginner Tutorial (Episode 2)",
    "embedUrl": "https://www.youtube.com/embed/Cf2SySFKaY4",
    "note": "Compare a mask drawn on a layer with a matte borrowed from another layer.",
    "more": [
      {
        "title": "A Guide to After Effects Masks",
        "url": "https://www.youtube.com/watch?v=E0ruESAnQ7s"
      },
      {
        "title": "Understanding Mattes In After Effects",
        "url": "https://www.youtube.com/watch?v=Y6w7qk_zC7Q"
      },
      {
        "title": "Track Matte In After Effects",
        "url": "https://www.youtube.com/watch?v=rNfW9ewvRpY"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe After Effects and complete this hands-on step: mask a photo into a circle badge. Save or export the result as a PNG still of the masked photo using the file name pattern <em>ado109-m07-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Mask Basics.” Step 2: Compare it with the check from the reading: only the intended part of the layer is visible. Step 3: If it fails, fix the most likely cause first — draw with no layer selected and wonder why a shape layer appeared — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe After Effects and complete this hands-on step: soften a vignette mask and invert it to darken the edges. Save or export the result as a PNG still of the vignette using the file name pattern <em>ado109-m07-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Feather, Expansion, and Inversion.” Step 2: Compare it with the check from the reading: the edge softness and visible side match the brief. Step 3: If it fails, fix the most likely cause first — redraw the mask for every small edge problem — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe After Effects and complete this hands-on step: animate a rectangle mask to reveal a title. Save or export the result as a 3-second MP4 clip using the file name pattern <em>ado109-m07-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Mask Modes and Animated Masks.” Step 2: Compare it with the check from the reading: the combined mask shows the intended area. Step 3: If it fails, fix the most likely cause first — expect two masks to combine without checking modes — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe After Effects and complete this hands-on step: put video inside moving text with an alpha matte. Save or export the result as a 4-second MP4 clip using the file name pattern <em>ado109-m07-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Alpha and Luma Track Mattes.” Step 2: Compare it with the check from the reading: the borrowed transparency matches the intended window. Step 3: If it fails, fix the most likely cause first — use a luma matte when the source has clean alpha but no useful brightness — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe After Effects and complete this hands-on step: rebuild a text-window effect with Set Matte. Save or export the result as a 4-second MP4 clip using the file name pattern <em>ado109-m07-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Set Matte and Matte Cleanup.” Step 2: Compare it with the check from the reading: the matte source is clear and edges are clean. Step 3: If it fails, fix the most likely cause first — stack many mattes without checking which layer controls transparency — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe After Effects again and finish the module project: combine the five steps above into one short piece, export a 5–10 second H.264 MP4 motion-graphics clip plus the saved .aep project, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe After Effects and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Which choice correctly explains “Mask”?",
      "choices": [
        "growing or shrinking a mask area",
        "using one layer to control another layer transparency",
        "unwanted visible pixels outside the intended matte area",
        "a path that limits where a layer is visible"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Mask” is correctly explained as: a path that limits where a layer is visible (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Mask path” mean in this module?",
      "choices": [
        "the rule for combining multiple masks",
        "the editable outline of a mask",
        "a matte based on brightness",
        "a path that limits where a layer is visible"
      ],
      "answer": 1,
      "explanation": "Correct: (b). “Mask path” means: the editable outline of a mask (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Mask Feather”?",
      "choices": [
        "a mask whose path changes over time",
        "softness applied to a mask edge",
        "an effect that takes transparency from a chosen layer",
        "the editable outline of a mask"
      ],
      "answer": 1,
      "explanation": "Correct: (b). That description matches “Mask Feather”: softness applied to a mask edge (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to fix a small mask leak. Which concept is the best fit?",
      "choices": [
        "Mask Expansion",
        "Mask",
        "Mask path",
        "Mask Feather"
      ],
      "answer": 0,
      "explanation": "Correct: (a). The best fit is “Mask Expansion” because growing or shrinking a mask area (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Mask mode”?",
      "choices": [
        "the rule for combining multiple masks",
        "a matte based on brightness",
        "a path that limits where a layer is visible",
        "growing or shrinking a mask area"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Mask mode” is correctly explained as: the rule for combining multiple masks (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Animated mask” mean in this module?",
      "choices": [
        "an effect that takes transparency from a chosen layer",
        "a mask whose path changes over time",
        "the editable outline of a mask",
        "the rule for combining multiple masks"
      ],
      "answer": 1,
      "explanation": "Correct: (b). “Animated mask” means: a mask whose path changes over time (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Track matte”?",
      "choices": [
        "using one layer to control another layer transparency",
        "unwanted visible pixels outside the intended matte area",
        "softness applied to a mask edge",
        "a mask whose path changes over time"
      ],
      "answer": 0,
      "explanation": "Correct: (a). That description matches “Track matte”: using one layer to control another layer transparency (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to use white areas as the visible window. Which concept is the best fit?",
      "choices": [
        "Luma matte",
        "Mask mode",
        "Animated mask",
        "Track matte"
      ],
      "answer": 0,
      "explanation": "Correct: (a). The best fit is “Luma matte” because a matte based on brightness (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 7 — Masks & Track Mattes: Quick Reference</h3>\n<p><strong>Core idea:</strong> Masks and mattes control where a layer is visible.</p>\n<p><strong>Mask Basics:</strong> only the intended part of the layer is visible.</p>\n<p><strong>Feather, Expansion, and Inversion:</strong> the edge softness and visible side match the brief.</p>\n<p><strong>Mask Modes and Animated Masks:</strong> the combined mask shows the intended area.</p>\n<p><strong>Alpha and Luma Track Mattes:</strong> the borrowed transparency matches the intended window.</p>\n<p><strong>Set Matte and Matte Cleanup:</strong> the matte source is clear and edges are clean.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe After Effects, export a 5–10 second H.264 MP4 motion-graphics clip plus the saved .aep project, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
