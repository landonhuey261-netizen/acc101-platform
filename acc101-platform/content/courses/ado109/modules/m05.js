// ado109 - Module 5: Shape Layers & Paths
module.exports = {
  "number": 5,
  "slug": "shape-layers-paths",
  "title": "Shape Layers & Paths",
  "estTime": "3–4 hours",
  "objectives": [
    "Explain how shape groups hold paths, fills, and strokes.",
    "Set fill and stroke so shapes read clearly at delivery size.",
    "Draw and edit custom paths with vertices and handles.",
    "Animate lines drawing on with Trim Paths.",
    "Use repeaters and path keyframes for patterns and morphs."
  ],
  "sections": [
    {
      "heading": "Shape Layer Anatomy",
      "html": "<p>A shape layer contains groups, and each group can hold a path plus fill and stroke settings. This structure lets one layer contain a badge, ring, and underline while each part keeps its own style.</p>\n<p>In practice, work in this order: create a shape;  open Contents;  inspect the group;  rename parts clearly. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to edit the layer transform when the shape path itself is wrong. The reliable check is simple: you can point to the path, fill, and stroke inside the group. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Fill and Stroke",
      "html": "<p>Fill paints the inside of a shape, and stroke paints its outline. Thin strokes can disappear on phones, so stroke weight should be checked at the smallest delivery size.</p>\n<p>In practice, work in this order: set fill color;  set stroke color and weight;  preview at phone size;  adjust contrast. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to judge stroke weight only on a large monitor. The reliable check is simple: the shape remains clear when previewed small. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Pen Paths and Vertices",
      "html": "<p>The Pen tool creates paths from vertices connected by segments. Handles control curves, so small handle changes can fix lumpy shapes without redrawing the whole path.</p>\n<p>In practice, work in this order: draw points;  adjust handles;  add or delete vertices;  smooth problem curves. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to add many points when one handle adjustment would fix the curve. The reliable check is simple: the path curve is smooth and uses no extra points. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Trim Paths",
      "html": "<p>Trim Paths reveals part of a stroke over time, making lines appear to draw themselves. Animating End from 0 to 100 percent creates a clean draw-on for icons, underlines, and route lines.</p>\n<p>In practice, work in this order: add Trim Paths;  keyframe End;  ease the draw;  check line caps. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to animate opacity when the brief asks for a line to draw on. The reliable check is simple: the line draws smoothly from start to finish. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Repeaters and Shape Morphs",
      "html": "<p>A repeater copies a shape in a pattern, which is useful for dots, bars, and rings. Path keyframes can morph one shape into another when both paths are planned carefully.</p>\n<p>In practice, work in this order: add a repeater;  set copies and offset;  keyframe a path change;  preview the morph. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to morph complex paths without checking vertex order. The reliable check is simple: the pattern is even and the morph does not twist unexpectedly. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Shape layer",
      "def": "a layer containing editable vector shapes"
    },
    {
      "term": "Shape group",
      "def": "a container holding a path and its style settings"
    },
    {
      "term": "Fill",
      "def": "the color inside a shape"
    },
    {
      "term": "Stroke",
      "def": "the outline drawn around a shape path"
    },
    {
      "term": "Vertex",
      "def": "a point that defines a path shape"
    },
    {
      "term": "Bezier handle",
      "def": "a control that bends a path curve"
    },
    {
      "term": "Trim Paths",
      "def": "a shape operation that reveals part of a path over time"
    },
    {
      "term": "Line cap",
      "def": "the shape at the end of a stroke"
    },
    {
      "term": "Repeater",
      "def": "a shape operation that copies a shape in a pattern"
    },
    {
      "term": "Morph",
      "def": "changing one shape into another over time"
    }
  ],
  "video": {
    "title": "Shape Layers & Pen Tool in After Effects: Paths, Vertices & Shape Operations | ACP Exam Prep",
    "embedUrl": "https://www.youtube.com/embed/JouAe6oImxk",
    "note": "Watch how shape groups, fills, strokes, and paths stay editable while they animate.",
    "more": [
      {
        "title": "Shape Layers TRANSITIONS in After Effects | Adobe Tutorial",
        "url": "https://www.youtube.com/watch?v=hdSwOrQ-2pc"
      },
      {
        "title": "How to Morph Shapes in After Effects!",
        "url": "https://www.youtube.com/watch?v=iLd-5x5KhyA"
      },
      {
        "title": "Pro Logo Animation : After Effects Tutorial",
        "url": "https://www.youtube.com/watch?v=j04zOvpsSMk"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe After Effects and complete this hands-on step: build a badge from an ellipse, ring, and underline in one shape layer. Save or export the result as a PNG still of the badge using the file name pattern <em>ado109-m05-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Shape Layer Anatomy.” Step 2: Compare it with the check from the reading: you can point to the path, fill, and stroke inside the group. Step 3: If it fails, fix the most likely cause first — edit the layer transform when the shape path itself is wrong — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe After Effects and complete this hands-on step: make an icon with a bold stroke and test it at small size. Save or export the result as a PNG still at small size using the file name pattern <em>ado109-m05-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Fill and Stroke.” Step 2: Compare it with the check from the reading: the shape remains clear when previewed small. Step 3: If it fails, fix the most likely cause first — judge stroke weight only on a large monitor — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe After Effects and complete this hands-on step: draw a simple leaf or checkmark path with the Pen tool. Save or export the result as a PNG still of the path using the file name pattern <em>ado109-m05-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Pen Paths and Vertices.” Step 2: Compare it with the check from the reading: the path curve is smooth and uses no extra points. Step 3: If it fails, fix the most likely cause first — add many points when one handle adjustment would fix the curve — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe After Effects and complete this hands-on step: animate a checkmark stroke drawing on. Save or export the result as a 3-second MP4 clip using the file name pattern <em>ado109-m05-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Trim Paths.” Step 2: Compare it with the check from the reading: the line draws smoothly from start to finish. Step 3: If it fails, fix the most likely cause first — animate opacity when the brief asks for a line to draw on — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe After Effects and complete this hands-on step: make a row of dots with a repeater and morph a circle into a rounded square. Save or export the result as a 4-second MP4 clip using the file name pattern <em>ado109-m05-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Repeaters and Shape Morphs.” Step 2: Compare it with the check from the reading: the pattern is even and the morph does not twist unexpectedly. Step 3: If it fails, fix the most likely cause first — morph complex paths without checking vertex order — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe After Effects again and finish the module project: combine the five steps above into one short piece, export a 5–10 second H.264 MP4 motion-graphics clip plus the saved .aep project, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe After Effects and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Which description best matches “Shape layer”?",
      "choices": [
        "a layer containing editable vector shapes",
        "a shape operation that copies a shape in a pattern",
        "a container holding a path and its style settings",
        "a point that defines a path shape"
      ],
      "answer": 0,
      "explanation": "Correct: (a). That description matches “Shape layer”: a layer containing editable vector shapes (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to organize parts of a shape. Which concept is the best fit?",
      "choices": [
        "Fill",
        "Shape group",
        "Stroke",
        "Vertex"
      ],
      "answer": 1,
      "explanation": "Correct: (b). The best fit is “Shape group” because a container holding a path and its style settings (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Fill”?",
      "choices": [
        "a layer containing editable vector shapes",
        "the outline drawn around a shape path",
        "a shape operation that reveals part of a path over time",
        "the color inside a shape"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Fill” is correctly explained as: the color inside a shape (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Stroke” mean in this module?",
      "choices": [
        "a container holding a path and its style settings",
        "a point that defines a path shape",
        "the outline drawn around a shape path",
        "the shape at the end of a stroke"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Stroke” means: the outline drawn around a shape path (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Vertex”?",
      "choices": [
        "the color inside a shape",
        "a control that bends a path curve",
        "a shape operation that copies a shape in a pattern",
        "a point that defines a path shape"
      ],
      "answer": 3,
      "explanation": "Correct: (d). That description matches “Vertex”: a point that defines a path shape (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to smooth a curved segment. Which concept is the best fit?",
      "choices": [
        "Shape layer",
        "Shape group",
        "Fill",
        "Bezier handle"
      ],
      "answer": 3,
      "explanation": "Correct: (d). The best fit is “Bezier handle” because a control that bends a path curve (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Trim Paths”?",
      "choices": [
        "a point that defines a path shape",
        "a shape operation that reveals part of a path over time",
        "the shape at the end of a stroke",
        "a layer containing editable vector shapes"
      ],
      "answer": 1,
      "explanation": "Correct: (b). “Trim Paths” is correctly explained as: a shape operation that reveals part of a path over time (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Line cap” mean in this module?",
      "choices": [
        "the shape at the end of a stroke",
        "a control that bends a path curve",
        "a shape operation that copies a shape in a pattern",
        "a container holding a path and its style settings"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Line cap” means: the shape at the end of a stroke (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 5 — Shape Layers & Paths: Quick Reference</h3>\n<p><strong>Core idea:</strong> Shape layers build crisp vector graphics directly inside After Effects.</p>\n<p><strong>Shape Layer Anatomy:</strong> you can point to the path, fill, and stroke inside the group.</p>\n<p><strong>Fill and Stroke:</strong> the shape remains clear when previewed small.</p>\n<p><strong>Pen Paths and Vertices:</strong> the path curve is smooth and uses no extra points.</p>\n<p><strong>Trim Paths:</strong> the line draws smoothly from start to finish.</p>\n<p><strong>Repeaters and Shape Morphs:</strong> the pattern is even and the morph does not twist unexpectedly.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe After Effects, export a 5–10 second H.264 MP4 motion-graphics clip plus the saved .aep project, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
