// ado110 - Module 6: 3D Layers, Cameras & Lights
module.exports = {
  "number": 6,
  "slug": "3d-layers-cameras-lights",
  "title": "3D Layers, Cameras & Lights",
  "estTime": "3–4 hours",
  "objectives": [
    "Turn layers into 3D layers and arrange them in depth.",
    "Choose camera type and focal length for the intended view.",
    "Animate cameras smoothly with null rigs and easing.",
    "Add lights and shadows that match the scene mood.",
    "Use depth of field carefully so important text stays readable."
  ],
  "sections": [
    {
      "heading": "3D Layer Switch and Z Space",
      "html": "<p>The 3D layer switch lets a layer move in X, Y, and Z space. Layers placed at different depths create parallax when the camera moves.</p>\n<p>In practice, work in this order: enable 3D switches;  set Z positions;  preview parallax;  label depth groups. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to move layers only in X and Y and expect depth. The reliable check is simple: near and far layers move at different rates. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Cameras and Focal Length",
      "html": "<p>A camera defines the viewpoint for 3D layers. Focal length changes perspective: wide lenses exaggerate depth, while longer lenses compress space and feel calmer.</p>\n<p>In practice, work in this order: create a camera;  set focal length;  frame the scene;  compare wide and long views. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to change layer scale when the problem is camera perspective. The reliable check is simple: the view perspective matches the intended mood. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Camera Animation and Null Rigs",
      "html": "<p>Parenting a camera to a null makes orbits and moves easier to control. Eased camera moves feel deliberate, while linear camera moves can feel mechanical.</p>\n<p>In practice, work in this order: create a camera null;  parent the camera;  keyframe the null;  ease the move. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to keyframe every camera axis separately without a rig. The reliable check is simple: the camera move is smooth and easy to adjust. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Lights and Shadows",
      "html": "<p>Lights shape 3D layers and cast shadows that ground objects. Light direction should agree across the scene or the composite feels inconsistent.</p>\n<p>In practice, work in this order: add a light;  set direction;  enable shadows where needed;  check shadow softness. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to add lights from conflicting directions. The reliable check is simple: shadows fall consistently and objects feel grounded. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Depth of Field and Focus",
      "html": "<p>Depth of field blurs layers away from the focus distance. It can add cinema feel, but blurred text must not carry important information.</p>\n<p>In practice, work in this order: set focus distance;  set aperture;  check text sharpness;  reduce blur if needed. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to blur the main title for style. The reliable check is simple: the focal subject is sharp and background blur supports it. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "3D layer",
      "def": "a layer that can move in X, Y, and Z space"
    },
    {
      "term": "Z position",
      "def": "depth placement toward or away from the camera"
    },
    {
      "term": "Focal length",
      "def": "a camera setting that changes perspective and field of view"
    },
    {
      "term": "Camera layer",
      "def": "a layer that defines the 3D viewpoint"
    },
    {
      "term": "Camera rig",
      "def": "a control setup for moving a camera"
    },
    {
      "term": "Push-in",
      "def": "a camera move toward the subject"
    },
    {
      "term": "Light layer",
      "def": "a layer that illuminates 3D layers"
    },
    {
      "term": "Cast shadow",
      "def": "a shadow thrown by a lit object"
    },
    {
      "term": "Depth of field",
      "def": "the range of distances that appear sharp"
    },
    {
      "term": "Focus distance",
      "def": "the distance where the camera is focused"
    }
  ],
  "video": {
    "title": "Master 3D Camera in After Effects (Like A Filmmaker) – Part 1",
    "embedUrl": "https://www.youtube.com/embed/PnQBplbsQOs",
    "note": "Watch layers spread in Z space while a camera move creates parallax.",
    "more": [
      {
        "title": "EP 08 – 3D Camera Animation in After Effects | Complete Camera & Parallax Tutorial | Artist Darshan",
        "url": "https://www.youtube.com/watch?v=azn8bFqVlAM"
      },
      {
        "title": "3D Logo Animation in After Effects Tutorial",
        "url": "https://www.youtube.com/watch?v=WdyzRsvIDbQ"
      },
      {
        "title": "Create a Cinematic 3D Documentary Intro in After Effects (Free Project)",
        "url": "https://www.youtube.com/watch?v=B8Y_0Xj5Cfc"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe After Effects and complete this hands-on step: arrange three title layers at different depths. Save or export the result as an MP4 parallax clip using the file name pattern <em>ado110-m06-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “3D Layer Switch and Z Space.” Step 2: Compare it with the check from the reading: near and far layers move at different rates. Step 3: If it fails, fix the most likely cause first — move layers only in X and Y and expect depth — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe After Effects and complete this hands-on step: build the same scene with wide and long camera views. Save or export the result as two PNG stills comparing views using the file name pattern <em>ado110-m06-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Cameras and Focal Length.” Step 2: Compare it with the check from the reading: the view perspective matches the intended mood. Step 3: If it fails, fix the most likely cause first — change layer scale when the problem is camera perspective — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe After Effects and complete this hands-on step: animate a slow camera push-in with a null rig. Save or export the result as an MP4 camera-move clip using the file name pattern <em>ado110-m06-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Camera Animation and Null Rigs.” Step 2: Compare it with the check from the reading: the camera move is smooth and easy to adjust. Step 3: If it fails, fix the most likely cause first — keyframe every camera axis separately without a rig — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe After Effects and complete this hands-on step: light a 3D title scene with one key light and soft shadow. Save or export the result as a PNG still of the lit scene using the file name pattern <em>ado110-m06-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Lights and Shadows.” Step 2: Compare it with the check from the reading: shadows fall consistently and objects feel grounded. Step 3: If it fails, fix the most likely cause first — add lights from conflicting directions — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe After Effects and complete this hands-on step: add depth of field to a layered title scene. Save or export the result as an MP4 clip with focus pull using the file name pattern <em>ado110-m06-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Depth of Field and Focus.” Step 2: Compare it with the check from the reading: the focal subject is sharp and background blur supports it. Step 3: If it fails, fix the most likely cause first — blur the main title for style — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe After Effects again and finish the module project: combine the five steps above into one short piece, export a finished VFX/composite shot as an H.264 MP4 plus the saved .aep project, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe After Effects and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "A learner needs to create depth. Which concept is the best fit?",
      "choices": [
        "Focal length",
        "Camera layer",
        "3D layer",
        "Camera rig"
      ],
      "answer": 2,
      "explanation": "Correct: (c). The best fit is “3D layer” because a layer that can move in X, Y, and Z space (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Z position”?",
      "choices": [
        "a layer that can move in X, Y, and Z space",
        "depth placement toward or away from the camera",
        "a layer that defines the 3D viewpoint",
        "a layer that illuminates 3D layers"
      ],
      "answer": 1,
      "explanation": "Correct: (b). “Z position” is correctly explained as: depth placement toward or away from the camera (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Focal length” mean in this module?",
      "choices": [
        "a camera setting that changes perspective and field of view",
        "depth placement toward or away from the camera",
        "a control setup for moving a camera",
        "a shadow thrown by a lit object"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Focal length” means: a camera setting that changes perspective and field of view (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Camera layer”?",
      "choices": [
        "a camera setting that changes perspective and field of view",
        "a layer that defines the 3D viewpoint",
        "a camera move toward the subject",
        "the range of distances that appear sharp"
      ],
      "answer": 1,
      "explanation": "Correct: (b). That description matches “Camera layer”: a layer that defines the 3D viewpoint (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to orbit a scene smoothly. Which concept is the best fit?",
      "choices": [
        "Camera rig",
        "3D layer",
        "Z position",
        "Focal length"
      ],
      "answer": 0,
      "explanation": "Correct: (a). The best fit is “Camera rig” because a control setup for moving a camera (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Push-in”?",
      "choices": [
        "a control setup for moving a camera",
        "a shadow thrown by a lit object",
        "a camera move toward the subject",
        "a layer that can move in X, Y, and Z space"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Push-in” is correctly explained as: a camera move toward the subject (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Light layer” mean in this module?",
      "choices": [
        "a camera move toward the subject",
        "the range of distances that appear sharp",
        "depth placement toward or away from the camera",
        "a layer that illuminates 3D layers"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Light layer” means: a layer that illuminates 3D layers (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Cast shadow”?",
      "choices": [
        "a shadow thrown by a lit object",
        "a layer that illuminates 3D layers",
        "the distance where the camera is focused",
        "a camera setting that changes perspective and field of view"
      ],
      "answer": 0,
      "explanation": "Correct: (a). That description matches “Cast shadow”: a shadow thrown by a lit object (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 6 — 3D Layers, Cameras & Lights: Quick Reference</h3>\n<p><strong>Core idea:</strong> 3D layers add depth, cameras choose the view, and lights shape form.</p>\n<p><strong>3D Layer Switch and Z Space:</strong> near and far layers move at different rates.</p>\n<p><strong>Cameras and Focal Length:</strong> the view perspective matches the intended mood.</p>\n<p><strong>Camera Animation and Null Rigs:</strong> the camera move is smooth and easy to adjust.</p>\n<p><strong>Lights and Shadows:</strong> shadows fall consistently and objects feel grounded.</p>\n<p><strong>Depth of Field and Focus:</strong> the focal subject is sharp and background blur supports it.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe After Effects, export a finished VFX/composite shot as an H.264 MP4 plus the saved .aep project, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
