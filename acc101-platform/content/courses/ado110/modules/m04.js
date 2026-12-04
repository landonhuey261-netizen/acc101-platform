// ado110 - Module 4: Motion Tracking & Stabilization
module.exports = {
  "number": 4,
  "slug": "motion-tracking-stabilization",
  "title": "Motion Tracking & Stabilization",
  "estTime": "3–4 hours",
  "objectives": [
    "Track a clear feature point and apply its movement to a layer.",
    "Apply tracking data to nulls so graphics stay editable.",
    "Stabilize shaky footage while protecting edges and resolution.",
    "Use planar tracking for surfaces such as screens and signs.",
    "Judge track quality by error, drift, and final composite fit."
  ],
  "sections": [
    {
      "heading": "Point Tracking Basics",
      "html": "<p>Point tracking follows a distinct feature through footage. High-contrast corners track better than soft or repeating textures, and the track should be checked before data is applied.</p>\n<p>In practice, work in this order: choose a feature;  set the track region;  analyze;  apply to a null. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to track a blurry repeating pattern. The reliable check is simple: the track point stays locked to the feature. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Track Data and Nulls",
      "html": "<p>Applying track data to a null keeps the graphic layer clean and editable. The null carries position, scale, or rotation data while the graphic can still be offset and styled.</p>\n<p>In practice, work in this order: track the shot;  apply data to a null;  parent the graphic;  offset as needed. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to bake tracking into the graphic and lose easy offsets. The reliable check is simple: the graphic follows the null and remains editable. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Stabilization",
      "html": "<p>Stabilization reduces unwanted camera shake by counter-moving the frame. Strong stabilization crops edges and can soften the image, so the result must be checked for borders and quality.</p>\n<p>In practice, work in this order: track stable features;  apply stabilization;  check edges;  scale only as needed. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to stabilize until the frame edges collapse. The reliable check is simple: shake is reduced and no black borders appear. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Planar Tracking with Mocha AE",
      "html": "<p>Planar tracking follows a flat surface rather than one point, making it strong for screens, signs, and posters. Mocha AE is included with After Effects for planar tracking and masking tasks.</p>\n<p>In practice, work in this order: draw a surface shape;  track forward and backward;  check the surface;  export data. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to use one point track for a rotating phone screen. The reliable check is simple: the surface stays locked through rotation and scale. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Track Quality Checks",
      "html": "<p>A track is good only if the final graphic sits correctly in motion. Drift, sliding, and scale errors should be corrected before color polish hides the real problem.</p>\n<p>In practice, work in this order: play the composite;  watch contact points;  fix drift;  recheck scale and rotation. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to polish color before fixing a sliding track. The reliable check is simple: the graphic stays locked at contact points. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Point tracking",
      "def": "following one feature point through footage"
    },
    {
      "term": "Feature point",
      "def": "a distinct visual detail used for tracking"
    },
    {
      "term": "Track data",
      "def": "movement information produced by tracking"
    },
    {
      "term": "Tracker null",
      "def": "an invisible layer that carries tracked motion"
    },
    {
      "term": "Stabilization",
      "def": "reducing unwanted camera shake"
    },
    {
      "term": "Crop",
      "def": "removing frame edges to hide stabilization movement"
    },
    {
      "term": "Planar tracking",
      "def": "tracking a flat surface through footage"
    },
    {
      "term": "Mocha AE",
      "def": "a planar tracking tool included with After Effects"
    },
    {
      "term": "Drift",
      "def": "a track slowly sliding away from its target"
    },
    {
      "term": "Contact point",
      "def": "where a graphic meets the tracked surface"
    }
  ],
  "video": {
    "title": "After Effects Mocha Tracking Tutorial (Mocha AE For Beginners)",
    "embedUrl": "https://www.youtube.com/embed/be_8uRcyiEs",
    "note": "Watch feature points, track data, and null objects carrying movement to graphics.",
    "more": [
      {
        "title": "Quick Introduction to Mocha AE - Complete Walkthrough [NEW Boris FX Mocha AE]",
        "url": "https://www.youtube.com/watch?v=TF3XVBy6sD4"
      },
      {
        "title": "Motion Tracking After Effects | Attach ANYTHING to a Moving Object",
        "url": "https://www.youtube.com/watch?v=g-NpMfVNfpw"
      },
      {
        "title": "After Effects Series Motion Tracking, Green Screen compositing PART 6: Creating Orb, Track to Staff",
        "url": "https://www.youtube.com/watch?v=uGJw9rUP9MY"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe After Effects and complete this hands-on step: track a moving object and attach a label to a null. Save or export the result as an MP4 clip with a tracked label using the file name pattern <em>ado110-m04-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Point Tracking Basics.” Step 2: Compare it with the check from the reading: the track point stays locked to the feature. Step 3: If it fails, fix the most likely cause first — track a blurry repeating pattern — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe After Effects and complete this hands-on step: attach a graphic to a tracked null with a small offset. Save or export the result as an MP4 clip of the tracked graphic using the file name pattern <em>ado110-m04-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Track Data and Nulls.” Step 2: Compare it with the check from the reading: the graphic follows the null and remains editable. Step 3: If it fails, fix the most likely cause first — bake tracking into the graphic and lose easy offsets — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe After Effects and complete this hands-on step: stabilize a shaky clip and export the result. Save or export the result as an MP4 stabilized clip using the file name pattern <em>ado110-m04-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Stabilization.” Step 2: Compare it with the check from the reading: shake is reduced and no black borders appear. Step 3: If it fails, fix the most likely cause first — stabilize until the frame edges collapse — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe After Effects and complete this hands-on step: track a phone screen surface with Mocha AE. Save or export the result as an MP4 clip of the tracked screen using the file name pattern <em>ado110-m04-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Planar Tracking with Mocha AE.” Step 2: Compare it with the check from the reading: the surface stays locked through rotation and scale. Step 3: If it fails, fix the most likely cause first — use one point track for a rotating phone screen — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe After Effects and complete this hands-on step: review a tracked composite and fix one drift point. Save or export the result as an MP4 clip after the fix using the file name pattern <em>ado110-m04-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Track Quality Checks.” Step 2: Compare it with the check from the reading: the graphic stays locked at contact points. Step 3: If it fails, fix the most likely cause first — polish color before fixing a sliding track — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe After Effects again and finish the module project: combine the five steps above into one short piece, export a finished VFX/composite shot as an H.264 MP4 plus the saved .aep project, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe After Effects and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does “Point tracking” mean in this module?",
      "choices": [
        "a planar tracking tool included with After Effects",
        "an invisible layer that carries tracked motion",
        "following one feature point through footage",
        "tracking a flat surface through footage"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Point tracking” means: following one feature point through footage (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Feature point”?",
      "choices": [
        "a track slowly sliding away from its target",
        "reducing unwanted camera shake",
        "a distinct visual detail used for tracking",
        "a planar tracking tool included with After Effects"
      ],
      "answer": 2,
      "explanation": "Correct: (c). That description matches “Feature point”: a distinct visual detail used for tracking (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to drive a graphic with footage motion. Which concept is the best fit?",
      "choices": [
        "Track data",
        "Feature point",
        "Tracker null",
        "Stabilization"
      ],
      "answer": 0,
      "explanation": "Correct: (a). The best fit is “Track data” because movement information produced by tracking (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Tracker null”?",
      "choices": [
        "following one feature point through footage",
        "tracking a flat surface through footage",
        "where a graphic meets the tracked surface",
        "an invisible layer that carries tracked motion"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Tracker null” is correctly explained as: an invisible layer that carries tracked motion (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Stabilization” mean in this module?",
      "choices": [
        "a distinct visual detail used for tracking",
        "reducing unwanted camera shake",
        "a planar tracking tool included with After Effects",
        "following one feature point through footage"
      ],
      "answer": 1,
      "explanation": "Correct: (b). “Stabilization” means: reducing unwanted camera shake (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Crop”?",
      "choices": [
        "movement information produced by tracking",
        "removing frame edges to hide stabilization movement",
        "a track slowly sliding away from its target",
        "a distinct visual detail used for tracking"
      ],
      "answer": 1,
      "explanation": "Correct: (b). That description matches “Crop”: removing frame edges to hide stabilization movement (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to replace a phone screen. Which concept is the best fit?",
      "choices": [
        "Point tracking",
        "Planar tracking",
        "Feature point",
        "Track data"
      ],
      "answer": 1,
      "explanation": "Correct: (b). The best fit is “Planar tracking” because tracking a flat surface through footage (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Mocha AE”?",
      "choices": [
        "reducing unwanted camera shake",
        "following one feature point through footage",
        "an invisible layer that carries tracked motion",
        "a planar tracking tool included with After Effects"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Mocha AE” is correctly explained as: a planar tracking tool included with After Effects (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 4 — Motion Tracking & Stabilization: Quick Reference</h3>\n<p><strong>Core idea:</strong> Tracking turns movement in footage into data other layers can follow.</p>\n<p><strong>Point Tracking Basics:</strong> the track point stays locked to the feature.</p>\n<p><strong>Track Data and Nulls:</strong> the graphic follows the null and remains editable.</p>\n<p><strong>Stabilization:</strong> shake is reduced and no black borders appear.</p>\n<p><strong>Planar Tracking with Mocha AE:</strong> the surface stays locked through rotation and scale.</p>\n<p><strong>Track Quality Checks:</strong> the graphic stays locked at contact points.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe After Effects, export a finished VFX/composite shot as an H.264 MP4 plus the saved .aep project, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
