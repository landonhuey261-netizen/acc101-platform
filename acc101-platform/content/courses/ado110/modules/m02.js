// ado110 - Module 2: Keying & Green Screen
module.exports = {
  "number": 2,
  "slug": "keying-green-screen",
  "title": "Keying & Green Screen",
  "estTime": "3–4 hours",
  "objectives": [
    "Judge whether green-screen footage is keyable before effects begin.",
    "Use Keylight screen color and matte controls to build a clean key.",
    "Remove green spill without draining subject color.",
    "Combine core and edge mattes for hair and motion blur.",
    "Match keyed subjects to backgrounds with light, shadow, and color."
  ],
  "sections": [
    {
      "heading": "Green Screen Setup",
      "html": "<p>Even lighting, distance from the screen, and clean color separation make keying easier. Wrinkles, shadows, and green clothing create problems that software can only partly repair.</p>\n<p>In practice, work in this order: inspect the plate;  check screen evenness;  note problem areas;  plan garbage mattes. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to key first and inspect the plate later. The reliable check is simple: the plate problems are named before keying starts. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Keylight Basics",
      "html": "<p>Keylight removes a chosen screen color and builds a matte from the result. Screen matte view shows holes and noise clearly, so Clip Black and Clip White should be judged there before color polish.</p>\n<p>In practice, work in this order: apply Keylight;  pick screen color;  view screen matte;  adjust clip values. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to judge the key only in color view. The reliable check is simple: the matte is solid in the subject and clean in the background. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Spill Suppression",
      "html": "<p>Spill is screen color reflected onto the subject, especially edges and light clothing. Spill suppression reduces that color cast, but too much can make skin and clothing look gray.</p>\n<p>In practice, work in this order: identify spill areas;  apply suppression lightly;  compare skin tones;  stop before graying. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to crush spill until the subject loses natural color. The reliable check is simple: green cast is reduced and skin still looks natural. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Core and Edge Mattes",
      "html": "<p>A core matte protects the solid interior, while an edge matte preserves fine detail such as hair and motion blur. Combining them gives a subject that is solid inside and detailed at the border.</p>\n<p>In practice, work in this order: build a core matte;  build an edge matte;  combine them;  check hair detail. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to use one harsh matte for hair and solid body areas. The reliable check is simple: the interior is solid and hair detail survives. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Key Integration",
      "html": "<p>A clean key still looks fake if light direction, shadow, and color do not match the background. Integration adds contact shadow, light wrap, and color matching so the subject belongs in the scene.</p>\n<p>In practice, work in this order: match color;  add contact shadow;  add light wrap lightly;  check edges in motion. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to stop after the green is gone. The reliable check is simple: the subject shares light, shadow, and color with the background. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Green screen",
      "def": "a colored background removed by keying"
    },
    {
      "term": "Garbage matte",
      "def": "a rough mask that removes unwanted screen areas"
    },
    {
      "term": "Keylight",
      "def": "a keying effect that removes screen color"
    },
    {
      "term": "Screen matte",
      "def": "a view showing the transparency matte as black and white"
    },
    {
      "term": "Spill",
      "def": "screen color reflected onto the subject"
    },
    {
      "term": "Spill suppression",
      "def": "reducing unwanted screen color on a subject"
    },
    {
      "term": "Core matte",
      "def": "a matte protecting the solid interior of a subject"
    },
    {
      "term": "Edge matte",
      "def": "a matte preserving fine border detail"
    },
    {
      "term": "Light wrap",
      "def": "background light bleeding slightly over subject edges"
    },
    {
      "term": "Contact shadow",
      "def": "a shadow where a subject meets a surface"
    }
  ],
  "video": {
    "title": "How to Use Green Screen Footage in After Effects | Keylight (1.2) Tutorial",
    "embedUrl": "https://www.youtube.com/embed/IOYbK9VwFts",
    "note": "Watch the screen matte view, not only the color result, while the key is refined.",
    "more": [
      {
        "title": "ADVANCED Green Screen KEYING Techniques | After Effects Tutorial",
        "url": "https://www.youtube.com/watch?v=_0lcyyybbng"
      },
      {
        "title": "Advanced Green Screen Keying in After Effects",
        "url": "https://www.youtube.com/watch?v=K-uOFPoIm6U"
      },
      {
        "title": "🎬 How to Remove Green Screen in After Effects – Step-by-Step Tutorial 🎬",
        "url": "https://www.youtube.com/watch?v=SKfPgX47G-I"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe After Effects and complete this hands-on step: inspect a green-screen clip and mark problem areas with markers. Save or export the result as the saved .aep project using the file name pattern <em>ado110-m02-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Green Screen Setup.” Step 2: Compare it with the check from the reading: the plate problems are named before keying starts. Step 3: If it fails, fix the most likely cause first — key first and inspect the plate later — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe After Effects and complete this hands-on step: key a green-screen subject and export a matte-check still. Save or export the result as a PNG still of the matte view using the file name pattern <em>ado110-m02-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Keylight Basics.” Step 2: Compare it with the check from the reading: the matte is solid in the subject and clean in the background. Step 3: If it fails, fix the most likely cause first — judge the key only in color view — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe After Effects and complete this hands-on step: clean green spill on a keyed subject. Save or export the result as a PNG still of the cleaned key using the file name pattern <em>ado110-m02-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Spill Suppression.” Step 2: Compare it with the check from the reading: green cast is reduced and skin still looks natural. Step 3: If it fails, fix the most likely cause first — crush spill until the subject loses natural color — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe After Effects and complete this hands-on step: build a two-matte key for a subject with hair detail. Save or export the result as an MP4 clip of the keyed subject using the file name pattern <em>ado110-m02-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Core and Edge Mattes.” Step 2: Compare it with the check from the reading: the interior is solid and hair detail survives. Step 3: If it fails, fix the most likely cause first — use one harsh matte for hair and solid body areas — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe After Effects and complete this hands-on step: composite a keyed subject onto a new background with shadow. Save or export the result as an MP4 composite clip using the file name pattern <em>ado110-m02-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Key Integration.” Step 2: Compare it with the check from the reading: the subject shares light, shadow, and color with the background. Step 3: If it fails, fix the most likely cause first — stop after the green is gone — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe After Effects again and finish the module project: combine the five steps above into one short piece, export a finished VFX/composite shot as an H.264 MP4 plus the saved .aep project, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe After Effects and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "A learner needs to shoot a keyable subject. Which concept is the best fit?",
      "choices": [
        "Screen matte",
        "Spill",
        "Green screen",
        "Spill suppression"
      ],
      "answer": 2,
      "explanation": "Correct: (c). The best fit is “Green screen” because a colored background removed by keying (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Garbage matte”?",
      "choices": [
        "a rough mask that removes unwanted screen areas",
        "a matte protecting the solid interior of a subject",
        "a shadow where a subject meets a surface",
        "a keying effect that removes screen color"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Garbage matte” is correctly explained as: a rough mask that removes unwanted screen areas (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Keylight” mean in this module?",
      "choices": [
        "a keying effect that removes screen color",
        "a matte preserving fine border detail",
        "a colored background removed by keying",
        "a view showing the transparency matte as black and white"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Keylight” means: a keying effect that removes screen color (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Screen matte”?",
      "choices": [
        "background light bleeding slightly over subject edges",
        "a view showing the transparency matte as black and white",
        "a rough mask that removes unwanted screen areas",
        "screen color reflected onto the subject"
      ],
      "answer": 1,
      "explanation": "Correct: (b). That description matches “Screen matte”: a view showing the transparency matte as black and white (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to clean green edges. Which concept is the best fit?",
      "choices": [
        "Garbage matte",
        "Keylight",
        "Screen matte",
        "Spill"
      ],
      "answer": 3,
      "explanation": "Correct: (d). The best fit is “Spill” because screen color reflected onto the subject (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Spill suppression”?",
      "choices": [
        "reducing unwanted screen color on a subject",
        "a colored background removed by keying",
        "a view showing the transparency matte as black and white",
        "a matte protecting the solid interior of a subject"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Spill suppression” is correctly explained as: reducing unwanted screen color on a subject (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Core matte” mean in this module?",
      "choices": [
        "a rough mask that removes unwanted screen areas",
        "screen color reflected onto the subject",
        "a matte protecting the solid interior of a subject",
        "a matte preserving fine border detail"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Core matte” means: a matte protecting the solid interior of a subject (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Edge matte”?",
      "choices": [
        "a keying effect that removes screen color",
        "reducing unwanted screen color on a subject",
        "background light bleeding slightly over subject edges",
        "a matte preserving fine border detail"
      ],
      "answer": 3,
      "explanation": "Correct: (d). That description matches “Edge matte”: a matte preserving fine border detail (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 2 — Keying & Green Screen: Quick Reference</h3>\n<p><strong>Core idea:</strong> Keying turns a colored background into transparency while protecting subject edges.</p>\n<p><strong>Green Screen Setup:</strong> the plate problems are named before keying starts.</p>\n<p><strong>Keylight Basics:</strong> the matte is solid in the subject and clean in the background.</p>\n<p><strong>Spill Suppression:</strong> green cast is reduced and skin still looks natural.</p>\n<p><strong>Core and Edge Mattes:</strong> the interior is solid and hair detail survives.</p>\n<p><strong>Key Integration:</strong> the subject shares light, shadow, and color with the background.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe After Effects, export a finished VFX/composite shot as an H.264 MP4 plus the saved .aep project, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
