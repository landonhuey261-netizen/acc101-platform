// ado110 - Module 5: 3D Camera Tracker & Screen Replacement
module.exports = {
  "number": 5,
  "slug": "3d-camera-tracker-screens",
  "title": "3D Camera Tracker & Screen Replacement",
  "estTime": "3–4 hours",
  "objectives": [
    "Solve camera movement from track points in footage.",
    "Set ground plane and targets so objects sit correctly in space.",
    "Replace screens by tracking, corner-pinning, and matching light.",
    "Handle reflections and foreground passes so inserts feel real.",
    "Clean solves by removing bad points and checking average error."
  ],
  "sections": [
    {
      "heading": "3D Camera Tracker Setup",
      "html": "<p>The 3D Camera Tracker analyzes footage and estimates camera movement. Shots with parallax and clear features solve better than flat or blurry shots.</p>\n<p>In practice, work in this order: apply 3D Camera Tracker;  analyze;  inspect track points;  create camera and target. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to solve a flat shot with no parallax and expect depth. The reliable check is simple: track points sit on real surfaces and the solve is stable. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Ground Plane and Targets",
      "html": "<p>A ground plane defines the floor of the solved scene. Targets placed on the correct plane keep text and objects from floating, tilting, or sinking through surfaces.</p>\n<p>In practice, work in this order: choose floor points;  set ground plane;  create a target;  place a test object. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to place objects before setting the ground plane. The reliable check is simple: the test object sits flat on the intended surface. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Screen Replacement Workflow",
      "html": "<p>Screen replacement tracks the device surface, fits new content to its corners, and matches blur, glare, and color. A perfectly sharp insert over a soft phone screen looks fake.</p>\n<p>In practice, work in this order: track the screen;  corner-pin content;  match blur and glare;  check edges. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to insert sharp content over a soft screen without matching. The reliable check is simple: the insert shares perspective, blur, and light with the device. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Reflections and Occlusion",
      "html": "<p>Reflections and fingers passing over a screen sell the replacement. Occlusion means foreground objects correctly cover the insert instead of the insert floating on top.</p>\n<p>In practice, work in this order: check reflections;  mask foreground passes;  restore glare;  preview motion. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to place the insert above fingers that should cover it. The reliable check is simple: foreground objects cover the insert correctly. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Solve Quality and Cleanup",
      "html": "<p>Bad track points on moving objects can ruin a solve. Removing outliers and checking error helps the camera move smoothly instead of jittering.</p>\n<p>In practice, work in this order: inspect points;  delete bad points;  resolve if needed;  check jitter. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to keep points on moving people as camera references. The reliable check is simple: the solved camera moves smoothly without jitter. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "3D Camera Tracker",
      "def": "an effect that estimates camera movement from footage"
    },
    {
      "term": "Parallax",
      "def": "near and far objects moving at different rates"
    },
    {
      "term": "Ground plane",
      "def": "the solved floor surface in a tracked scene"
    },
    {
      "term": "Target",
      "def": "a chosen point or plane for placing layers"
    },
    {
      "term": "Corner pin",
      "def": "distorting a layer to fit four corner points"
    },
    {
      "term": "Screen replacement",
      "def": "putting new content onto a tracked screen"
    },
    {
      "term": "Occlusion",
      "def": "foreground objects covering part of a background or insert"
    },
    {
      "term": "Reflection",
      "def": "light or image bouncing on a glossy surface"
    },
    {
      "term": "Outlier point",
      "def": "a bad track point that harms a solve"
    },
    {
      "term": "Solve error",
      "def": "a measure of tracking accuracy"
    }
  ],
  "video": {
    "title": "3D Camera Tracking in After Effects- recreate famous movie scenes",
    "embedUrl": "https://www.youtube.com/embed/7UCmK73fxvE",
    "note": "Watch track points become a ground plane, camera, and placed graphic.",
    "more": [
      {
        "title": "Screen Replacements MADE EASY with Mocha AE | After Effects Tutorial",
        "url": "https://www.youtube.com/watch?v=qy6YVWEG0Nk"
      },
      {
        "title": "CREATE WATERMARK LIKE A PRO | After Effects Lockdown Tutorial",
        "url": "https://www.youtube.com/watch?v=6MKW3LTwU2A"
      },
      {
        "title": "How to Use Chroma Key in After Effects",
        "url": "https://www.youtube.com/watch?v=AUWhowfJFls"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe After Effects and complete this hands-on step: solve a moving camera shot and create a target. Save or export the result as the saved .aep project using the file name pattern <em>ado110-m05-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “3D Camera Tracker Setup.” Step 2: Compare it with the check from the reading: track points sit on real surfaces and the solve is stable. Step 3: If it fails, fix the most likely cause first — solve a flat shot with no parallax and expect depth — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe After Effects and complete this hands-on step: place text on a tracked floor plane. Save or export the result as an MP4 clip with placed text using the file name pattern <em>ado110-m05-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Ground Plane and Targets.” Step 2: Compare it with the check from the reading: the test object sits flat on the intended surface. Step 3: If it fails, fix the most likely cause first — place objects before setting the ground plane — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe After Effects and complete this hands-on step: replace a phone screen with a simple app graphic. Save or export the result as an MP4 screen-replacement clip using the file name pattern <em>ado110-m05-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Screen Replacement Workflow.” Step 2: Compare it with the check from the reading: the insert shares perspective, blur, and light with the device. Step 3: If it fails, fix the most likely cause first — insert sharp content over a soft screen without matching — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe After Effects and complete this hands-on step: add a finger occlusion pass over a replaced screen. Save or export the result as an MP4 clip with occlusion using the file name pattern <em>ado110-m05-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Reflections and Occlusion.” Step 2: Compare it with the check from the reading: foreground objects cover the insert correctly. Step 3: If it fails, fix the most likely cause first — place the insert above fingers that should cover it — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe After Effects and complete this hands-on step: clean a camera solve and place a stable graphic. Save or export the result as an MP4 clip with stable placement using the file name pattern <em>ado110-m05-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Solve Quality and Cleanup.” Step 2: Compare it with the check from the reading: the solved camera moves smoothly without jitter. Step 3: If it fails, fix the most likely cause first — keep points on moving people as camera references — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe After Effects again and finish the module project: combine the five steps above into one short piece, export a finished VFX/composite shot as an H.264 MP4 plus the saved .aep project, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe After Effects and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Which description best matches “3D Camera Tracker”?",
      "choices": [
        "a bad track point that harms a solve",
        "near and far objects moving at different rates",
        "an effect that estimates camera movement from footage",
        "distorting a layer to fit four corner points"
      ],
      "answer": 2,
      "explanation": "Correct: (c). That description matches “3D Camera Tracker”: an effect that estimates camera movement from footage (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to judge camera depth. Which concept is the best fit?",
      "choices": [
        "Ground plane",
        "Target",
        "Parallax",
        "Corner pin"
      ],
      "answer": 2,
      "explanation": "Correct: (c). The best fit is “Parallax” because near and far objects moving at different rates (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Ground plane”?",
      "choices": [
        "an effect that estimates camera movement from footage",
        "a chosen point or plane for placing layers",
        "foreground objects covering part of a background or insert",
        "the solved floor surface in a tracked scene"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Ground plane” is correctly explained as: the solved floor surface in a tracked scene (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Target” mean in this module?",
      "choices": [
        "near and far objects moving at different rates",
        "distorting a layer to fit four corner points",
        "a chosen point or plane for placing layers",
        "light or image bouncing on a glossy surface"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Target” means: a chosen point or plane for placing layers (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Corner pin”?",
      "choices": [
        "the solved floor surface in a tracked scene",
        "putting new content onto a tracked screen",
        "a bad track point that harms a solve",
        "distorting a layer to fit four corner points"
      ],
      "answer": 3,
      "explanation": "Correct: (d). That description matches “Corner pin”: distorting a layer to fit four corner points (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to change a phone display. Which concept is the best fit?",
      "choices": [
        "Screen replacement",
        "3D Camera Tracker",
        "Parallax",
        "Ground plane"
      ],
      "answer": 0,
      "explanation": "Correct: (a). The best fit is “Screen replacement” because putting new content onto a tracked screen (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Occlusion”?",
      "choices": [
        "foreground objects covering part of a background or insert",
        "distorting a layer to fit four corner points",
        "light or image bouncing on a glossy surface",
        "an effect that estimates camera movement from footage"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Occlusion” is correctly explained as: foreground objects covering part of a background or insert (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Reflection” mean in this module?",
      "choices": [
        "putting new content onto a tracked screen",
        "a bad track point that harms a solve",
        "light or image bouncing on a glossy surface",
        "near and far objects moving at different rates"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Reflection” means: light or image bouncing on a glossy surface (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 5 — 3D Camera Tracker & Screen Replacement: Quick Reference</h3>\n<p><strong>Core idea:</strong> Camera tracking rebuilds camera movement so graphics can sit in the scene.</p>\n<p><strong>3D Camera Tracker Setup:</strong> track points sit on real surfaces and the solve is stable.</p>\n<p><strong>Ground Plane and Targets:</strong> the test object sits flat on the intended surface.</p>\n<p><strong>Screen Replacement Workflow:</strong> the insert shares perspective, blur, and light with the device.</p>\n<p><strong>Reflections and Occlusion:</strong> foreground objects cover the insert correctly.</p>\n<p><strong>Solve Quality and Cleanup:</strong> the solved camera moves smoothly without jitter.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe After Effects, export a finished VFX/composite shot as an H.264 MP4 plus the saved .aep project, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
