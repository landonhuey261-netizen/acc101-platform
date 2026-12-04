// ado112 - Module 2: Drawing & Symbols in Animate
module.exports = {
  "number": 2,
  "slug": "drawing-symbols-animate",
  "title": "Drawing & Symbols in Animate",
  "estTime": "3–4 hours",
  "objectives": [
    "Draw clean vector shapes that can scale and rig cleanly.",
    "Choose graphic symbols and movie clips for the right reuse job.",
    "Nest symbols and set registration points for predictable motion.",
    "Apply color and gradients that keep characters readable.",
    "Import artwork while preserving layers, size, and editability."
  ],
  "sections": [
    {
      "heading": "Vector Drawing for Animation",
      "html": "<p>Vector artwork scales without pixel blur and can be edited by points and fills. Clean closed shapes fill reliably and rig more predictably than messy open strokes.</p>\n<p>In practice, work in this order: draw closed shapes;  clean points;  fill areas;  check at delivery size. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to leave gaps in shapes that must fill. The reliable check is simple: shapes fill cleanly and scale without blur. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Graphic Symbols and Movie Clips",
      "html": "<p>Graphic symbols suit timeline-controlled reusable artwork, while movie clips have their own timelines for independent loops. Choosing correctly prevents loops from stopping or running when they should not.</p>\n<p>In practice, work in this order: convert artwork to a symbol;  choose graphic or movie clip;  test playback;  reuse the symbol. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to use a movie clip when timeline control is required. The reliable check is simple: the symbol plays with the intended timing. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Nested Symbols and Registration",
      "html": "<p>Nested symbols place symbols inside symbols, such as eyes inside a head inside a body. Registration points decide where rotation and scaling pivot, so they must match joints and centers.</p>\n<p>In practice, work in this order: build nested symbols;  set registration points;  test rotation;  adjust pivots. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to rotate a limb before setting its joint pivot. The reliable check is simple: parts rotate around correct joints. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Color, Gradients, and Cleanup",
      "html": "<p>Flat color and simple gradients keep characters readable at small sizes. Cleanup removes stray points and uneven lines so rigging and fills behave predictably.</p>\n<p>In practice, work in this order: apply flat color;  add simple gradient;  clean stray points;  check small size. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to add detail that disappears at delivery size. The reliable check is simple: the character reads clearly at small size. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Importing Artwork Safely",
      "html": "<p>Imported artwork should keep needed layers and scale for animation. Flattened imports can block rigging, so layer structure must be checked before character work begins.</p>\n<p>In practice, work in this order: import artwork;  check layers;  scale to stage;  convert parts to symbols. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to flatten character parts before rigging. The reliable check is simple: imported parts remain separate and riggable. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Vector artwork",
      "def": "artwork defined by points and curves that scales cleanly"
    },
    {
      "term": "Closed shape",
      "def": "a shape whose outline connects fully"
    },
    {
      "term": "Graphic symbol",
      "def": "a reusable symbol controlled by the main timeline"
    },
    {
      "term": "Movie clip",
      "def": "a symbol with its own independent timeline"
    },
    {
      "term": "Nested symbol",
      "def": "a symbol placed inside another symbol"
    },
    {
      "term": "Registration point",
      "def": "the pivot point for symbol transformation"
    },
    {
      "term": "Gradient",
      "def": "a gradual blend between colors"
    },
    {
      "term": "Cleanup",
      "def": "removing stray marks and uneven points"
    },
    {
      "term": "Flattened artwork",
      "def": "artwork merged into one layer"
    },
    {
      "term": "Layer structure",
      "def": "the organization of artwork into separate layers"
    }
  ],
  "video": {
    "title": "Turn Your Sketch Into Animation FAST! [Adobe Animate Guide 2026]",
    "embedUrl": "https://www.youtube.com/embed/G6RemY-Duyc",
    "note": "Watch artwork become symbols that can be reused, nested, and rigged.",
    "more": [
      {
        "title": "Animation for Education (an Adobe Animate tutorial)",
        "url": "https://www.youtube.com/watch?v=xsjs7xKJmX4"
      },
      {
        "title": "Animating Logo Designs With Adobe Animate: A Tween Twist On Classic Illustrations",
        "url": "https://www.youtube.com/watch?v=zmJkZO_VmuU"
      },
      {
        "title": "🔥 Bring Your 2D Animation Scene to Life | Adobe Animate",
        "url": "https://www.youtube.com/watch?v=9Nfba2NdrfA"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Animate and complete this hands-on step: draw a simple character body from closed shapes. Save or export the result as a PNG still of the character using the file name pattern <em>ado112-m02-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Animate. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Vector Drawing for Animation.” Step 2: Compare it with the check from the reading: shapes fill cleanly and scale without blur. Step 3: If it fails, fix the most likely cause first — leave gaps in shapes that must fill — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe Animate and complete this hands-on step: make a blinking eye as a reusable symbol. Save or export the result as the saved .fla file using the file name pattern <em>ado112-m02-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Animate. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Graphic Symbols and Movie Clips.” Step 2: Compare it with the check from the reading: the symbol plays with the intended timing. Step 3: If it fails, fix the most likely cause first — use a movie clip when timeline control is required — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe Animate and complete this hands-on step: build a head symbol with nested eye symbols. Save or export the result as the saved .fla file using the file name pattern <em>ado112-m02-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Animate. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Nested Symbols and Registration.” Step 2: Compare it with the check from the reading: parts rotate around correct joints. Step 3: If it fails, fix the most likely cause first — rotate a limb before setting its joint pivot — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe Animate and complete this hands-on step: color a character with flat color and one gradient. Save or export the result as a PNG still of the character using the file name pattern <em>ado112-m02-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Animate. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Color, Gradients, and Cleanup.” Step 2: Compare it with the check from the reading: the character reads clearly at small size. Step 3: If it fails, fix the most likely cause first — add detail that disappears at delivery size — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe Animate and complete this hands-on step: import a character sketch and separate its parts. Save or export the result as the saved .fla file using the file name pattern <em>ado112-m02-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Animate. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Importing Artwork Safely.” Step 2: Compare it with the check from the reading: imported parts remain separate and riggable. Step 3: If it fails, fix the most likely cause first — flatten character parts before rigging — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe Animate again and finish the module project: combine the five steps above into one short piece, export a short animated scene as an MP4 plus the saved Animate .fla or Character Animator project, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe Animate and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "A learner needs to draw riggable characters. Which concept is the best fit?",
      "choices": [
        "Vector artwork",
        "Movie clip",
        "Nested symbol",
        "Registration point"
      ],
      "answer": 0,
      "explanation": "Correct: (a). The best fit is “Vector artwork” because artwork defined by points and curves that scales cleanly (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Closed shape”?",
      "choices": [
        "a gradual blend between colors",
        "the organization of artwork into separate layers",
        "a reusable symbol controlled by the main timeline",
        "a shape whose outline connects fully"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Closed shape” is correctly explained as: a shape whose outline connects fully (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Graphic symbol” mean in this module?",
      "choices": [
        "removing stray marks and uneven points",
        "artwork defined by points and curves that scales cleanly",
        "a reusable symbol controlled by the main timeline",
        "a symbol with its own independent timeline"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Graphic symbol” means: a reusable symbol controlled by the main timeline (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Movie clip”?",
      "choices": [
        "artwork merged into one layer",
        "a shape whose outline connects fully",
        "a symbol placed inside another symbol",
        "a symbol with its own independent timeline"
      ],
      "answer": 3,
      "explanation": "Correct: (d). That description matches “Movie clip”: a symbol with its own independent timeline (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to build a character hierarchy. Which concept is the best fit?",
      "choices": [
        "Closed shape",
        "Graphic symbol",
        "Movie clip",
        "Nested symbol"
      ],
      "answer": 3,
      "explanation": "Correct: (d). The best fit is “Nested symbol” because a symbol placed inside another symbol (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Registration point”?",
      "choices": [
        "artwork defined by points and curves that scales cleanly",
        "the pivot point for symbol transformation",
        "a symbol with its own independent timeline",
        "a gradual blend between colors"
      ],
      "answer": 1,
      "explanation": "Correct: (b). “Registration point” is correctly explained as: the pivot point for symbol transformation (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Gradient” mean in this module?",
      "choices": [
        "a gradual blend between colors",
        "a shape whose outline connects fully",
        "a symbol placed inside another symbol",
        "removing stray marks and uneven points"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Gradient” means: a gradual blend between colors (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Cleanup”?",
      "choices": [
        "removing stray marks and uneven points",
        "a reusable symbol controlled by the main timeline",
        "the pivot point for symbol transformation",
        "artwork merged into one layer"
      ],
      "answer": 0,
      "explanation": "Correct: (a). That description matches “Cleanup”: removing stray marks and uneven points (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 2 — Drawing & Symbols in Animate: Quick Reference</h3>\n<p><strong>Core idea:</strong> Symbols make artwork reusable, riggable, and easier to animate.</p>\n<p><strong>Vector Drawing for Animation:</strong> shapes fill cleanly and scale without blur.</p>\n<p><strong>Graphic Symbols and Movie Clips:</strong> the symbol plays with the intended timing.</p>\n<p><strong>Nested Symbols and Registration:</strong> parts rotate around correct joints.</p>\n<p><strong>Color, Gradients, and Cleanup:</strong> the character reads clearly at small size.</p>\n<p><strong>Importing Artwork Safely:</strong> imported parts remain separate and riggable.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe Animate, export a short animated scene as an MP4 plus the saved Animate .fla or Character Animator project, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
