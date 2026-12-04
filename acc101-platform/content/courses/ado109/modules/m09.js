// ado109 - Module 9: Parenting, Nulls & Precomposing
module.exports = {
  "number": 9,
  "slug": "parenting-nulls-precompose",
  "title": "Parenting, Nulls & Precomposing",
  "estTime": "3–4 hours",
  "objectives": [
    "Parent layers so children follow a parent transform.",
    "Use nulls as invisible controllers for groups and cameras.",
    "Precompose layers into a nested composition for reuse and order.",
    "Explain when collapse transformations affect nested comps and vectors.",
    "Name, color-label, and group layers so another person can follow the project."
  ],
  "sections": [
    {
      "heading": "Parenting Basics",
      "html": "<p>Parenting links a child layer to a parent layer, so moving the parent moves the child. The child can still animate on its own, which makes grouped motion easier to control.</p>\n<p>In practice, work in this order: choose the parent;  link the child;  move the parent;  check child motion. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to animate every grouped layer by hand. The reliable check is simple: children follow the parent and keep their own motion. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Null Objects",
      "html": "<p>A null object is an invisible layer used as a controller. Nulls are useful for group moves, camera rigs, and rotation pivots because they organize motion without appearing in the render.</p>\n<p>In practice, work in this order: create a null;  parent layers to it;  animate the null;  hide guides if needed. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to expect a null to appear in the final render. The reliable check is simple: the null controls motion and stays invisible. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Precomposing",
      "html": "<p>Precomposing places selected layers into a new composition that acts as one layer. It helps reuse a title build, apply one effect to a group, and keep the main timeline readable.</p>\n<p>In practice, work in this order: select layers;  precompose;  name the precomp;  return and check timing. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to precompose without naming the result. The reliable check is simple: the main timeline is cleaner and timing is unchanged. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Collapse and Continuous Rasterization",
      "html": "<p>Collapse Transformations lets nested composition layers interact more directly with the main comp, and Continuous Rasterization keeps vector layers sharp when scaled. These switches can change render order and sharpness, so they should be tested, not guessed.</p>\n<p>In practice, work in this order: toggle the switch;  preview sharpness;  check layer order;  keep the correct state. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to toggle switches without previewing render order. The reliable check is simple: vectors stay sharp and layer order still reads correctly. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Organizing Complex Timelines",
      "html": "<p>Clear names, labels, and precomps make a project editable later. A tidy timeline prevents wrong-layer edits and makes client revisions faster because the structure explains itself.</p>\n<p>In practice, work in this order: rename layers;  apply labels;  precompose groups;  save a version. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to leave every layer named Layer 1 and Solid 2. The reliable check is simple: another person can find the title, background, and effects quickly. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Parenting",
      "def": "linking a layer so it follows another layer transform"
    },
    {
      "term": "Child layer",
      "def": "a layer controlled by a parent layer"
    },
    {
      "term": "Null object",
      "def": "an invisible layer used as a controller"
    },
    {
      "term": "Controller",
      "def": "a layer or control that drives other layers"
    },
    {
      "term": "Precomposition",
      "def": "a composition nested inside another composition"
    },
    {
      "term": "Nested comp",
      "def": "a composition used as a layer inside another comp"
    },
    {
      "term": "Collapse Transformations",
      "def": "a switch that lets nested comp layers interact with the main comp"
    },
    {
      "term": "Continuous Rasterization",
      "def": "a switch that keeps vector layers sharp when scaled"
    },
    {
      "term": "Label",
      "def": "a color tag used to organize layers"
    },
    {
      "term": "Timeline organization",
      "def": "naming and grouping layers for clarity"
    }
  ],
  "video": {
    "title": "Rotating around an object or layer in After Effects",
    "embedUrl": "https://www.youtube.com/embed/x20EjBQSjNY",
    "note": "Notice how one null can move many child layers while their own animation stays intact.",
    "more": [
      {
        "title": "Create Fast Photo Slideshows in After Effects #tutorial",
        "url": "https://www.youtube.com/watch?v=5TiH9mQOTRk"
      },
      {
        "title": "After Effects Tutorial：Floating Mobile Icons Effect Breakdown",
        "url": "https://www.youtube.com/watch?v=UNQnCQ95GeM"
      },
      {
        "title": "After Effects Tutorial：Simple Shape Motion in 3D Scene",
        "url": "https://www.youtube.com/watch?v=u2xsRrhhfMQ"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe After Effects and complete this hands-on step: parent three icons to one title bar and move the group. Save or export the result as a 4-second MP4 clip using the file name pattern <em>ado109-m09-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Parenting Basics.” Step 2: Compare it with the check from the reading: children follow the parent and keep their own motion. Step 3: If it fails, fix the most likely cause first — animate every grouped layer by hand — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe After Effects and complete this hands-on step: orbit a badge around a null pivot. Save or export the result as a 4-second MP4 clip using the file name pattern <em>ado109-m09-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Null Objects.” Step 2: Compare it with the check from the reading: the null controls motion and stays invisible. Step 3: If it fails, fix the most likely cause first — expect a null to appear in the final render — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe After Effects and complete this hands-on step: precompose a title build and reuse it twice. Save or export the result as the saved .aep project using the file name pattern <em>ado109-m09-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Precomposing.” Step 2: Compare it with the check from the reading: the main timeline is cleaner and timing is unchanged. Step 3: If it fails, fix the most likely cause first — precompose without naming the result — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe After Effects and complete this hands-on step: scale a vector logo inside a precomp and test sharpness. Save or export the result as a PNG still showing sharpness using the file name pattern <em>ado109-m09-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Collapse and Continuous Rasterization.” Step 2: Compare it with the check from the reading: vectors stay sharp and layer order still reads correctly. Step 3: If it fails, fix the most likely cause first — toggle switches without previewing render order — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe After Effects and complete this hands-on step: organize a messy practice timeline with names and labels. Save or export the result as the saved .aep project using the file name pattern <em>ado109-m09-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Organizing Complex Timelines.” Step 2: Compare it with the check from the reading: another person can find the title, background, and effects quickly. Step 3: If it fails, fix the most likely cause first — leave every layer named Layer 1 and Solid 2 — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe After Effects again and finish the module project: combine the five steps above into one short piece, export a 5–10 second H.264 MP4 motion-graphics clip plus the saved .aep project, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe After Effects and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Which description best matches “Parenting”?",
      "choices": [
        "an invisible layer used as a controller",
        "a composition used as a layer inside another comp",
        "linking a layer so it follows another layer transform",
        "a color tag used to organize layers"
      ],
      "answer": 2,
      "explanation": "Correct: (c). That description matches “Parenting”: linking a layer so it follows another layer transform (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to follow a group move. Which concept is the best fit?",
      "choices": [
        "Parenting",
        "Child layer",
        "Null object",
        "Controller"
      ],
      "answer": 1,
      "explanation": "Correct: (b). The best fit is “Child layer” because a layer controlled by a parent layer (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Null object”?",
      "choices": [
        "a composition nested inside another composition",
        "a switch that keeps vector layers sharp when scaled",
        "an invisible layer used as a controller",
        "linking a layer so it follows another layer transform"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Null object” is correctly explained as: an invisible layer used as a controller (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Controller” mean in this module?",
      "choices": [
        "a composition used as a layer inside another comp",
        "a color tag used to organize layers",
        "a layer or control that drives other layers",
        "a layer controlled by a parent layer"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Controller” means: a layer or control that drives other layers (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Precomposition”?",
      "choices": [
        "a switch that lets nested comp layers interact with the main comp",
        "naming and grouping layers for clarity",
        "an invisible layer used as a controller",
        "a composition nested inside another composition"
      ],
      "answer": 3,
      "explanation": "Correct: (d). That description matches “Precomposition”: a composition nested inside another composition (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to organize a complex scene. Which concept is the best fit?",
      "choices": [
        "Precomposition",
        "Nested comp",
        "Collapse Transformations",
        "Continuous Rasterization"
      ],
      "answer": 1,
      "explanation": "Correct: (b). The best fit is “Nested comp” because a composition used as a layer inside another comp (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Collapse Transformations”?",
      "choices": [
        "a color tag used to organize layers",
        "a layer controlled by a parent layer",
        "a composition nested inside another composition",
        "a switch that lets nested comp layers interact with the main comp"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Collapse Transformations” is correctly explained as: a switch that lets nested comp layers interact with the main comp (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Continuous Rasterization” mean in this module?",
      "choices": [
        "a switch that keeps vector layers sharp when scaled",
        "naming and grouping layers for clarity",
        "an invisible layer used as a controller",
        "a composition used as a layer inside another comp"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Continuous Rasterization” means: a switch that keeps vector layers sharp when scaled (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 9 — Parenting, Nulls & Precomposing: Quick Reference</h3>\n<p><strong>Core idea:</strong> Parenting and precomposing keep complex scenes organized.</p>\n<p><strong>Parenting Basics:</strong> children follow the parent and keep their own motion.</p>\n<p><strong>Null Objects:</strong> the null controls motion and stays invisible.</p>\n<p><strong>Precomposing:</strong> the main timeline is cleaner and timing is unchanged.</p>\n<p><strong>Collapse and Continuous Rasterization:</strong> vectors stay sharp and layer order still reads correctly.</p>\n<p><strong>Organizing Complex Timelines:</strong> another person can find the title, background, and effects quickly.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe After Effects, export a 5–10 second H.264 MP4 motion-graphics clip plus the saved .aep project, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
