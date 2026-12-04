// ado104 - Module 4: Pathfinder & Compound Paths
module.exports = {
  "number": 4,
  "slug": "pathfinder",
  "title": "Pathfinder & Compound Paths",
  "estTime": "3–4 hours",
  "objectives": [
    "Use Pathfinder Unite, Minus Front, Intersect, Exclude correctly.",
    "Divide complex overlaps into colorable regions.",
    "Build compound paths for holes and counters.",
    "Clean Pathfinder results for production.",
    "Construct logo marks from combined shapes."
  ],
  "sections": [
    {
      "heading": "Pathfinder Modes",
      "html": "<p>Pathfinder combines shapes mathematically. Unite merges overlaps into one shape. Minus Front subtracts front shape from back. Intersect keeps overlap only. Exclude keeps non-overlapping areas, creating holes. Modes build crescents, rings, badges, and letter counters.</p>\n<p>Order matters: front shapes subtract, back shapes remain. Check stacking before applying modes. Pathfinder results are new paths; keep originals on hidden layers for revision when experimenting.</p>"
    },
    {
      "heading": "Divide and Color Regions",
      "html": "<p>Divide splits overlaps into separate pieces for individual coloring, ideal for logo badges and illustrations. Ungroup divided results to color regions. Merge cleans same-color overlaps. Trim and Crop serve specialized production needs.</p>\n<p>Divide before coloring complex marks built from overlapping shapes. Coloring undivided overlaps forces awkward stacking. Planned division yields clean production art.</p>"
    },
    {
      "heading": "Compound Paths",
      "html": "<p>Compound paths combine shapes with holes: letter O counters, donut rings, frames. Make compound paths so holes stay transparent over any background. Fake holes painted background-color fail on new grounds.</p>\n<p>Release compound paths to edit components. Expand appearances before final delivery when printers require outlined geometry. Keep editable masters unexpanded.</p>"
    },
    {
      "heading": "Cleaning Results",
      "html": "<p>Pathfinder can create stray points and slivers from imprecise overlaps. Inspect in Outline view, delete fragments, simplify paths. Clean geometry prints and scales reliably; messy geometry creates production errors.</p>\n<p>Align overlaps to guides before Pathfinder operations. Precision input yields precision output. Cleanup time signals setup carelessness; prevent rather than repair.</p>"
    },
    {
      "heading": "Logo Construction",
      "html": "<p>Build logo marks from Pathfinder combinations: circles minus circles, intersections for leaves, excludes for rings. Construction from geometry beats freehand Pen for symmetrical marks.</p>\n<p>Test marks tiny and in one color.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Pathfinder",
      "def": "Panel combining shapes mathematically."
    },
    {
      "term": "Unite",
      "def": "Merging shapes into one."
    },
    {
      "term": "Minus Front",
      "def": "Subtracting front shape from back."
    },
    {
      "term": "Intersect",
      "def": "Keeping overlapping area only."
    },
    {
      "term": "Exclude",
      "def": "Keeping non-overlapping areas with holes."
    },
    {
      "term": "Divide",
      "def": "Splitting overlaps into separate pieces."
    },
    {
      "term": "Compound path",
      "def": "Combined path with transparent holes."
    },
    {
      "term": "Counter",
      "def": "Enclosed hole in letters like O."
    },
    {
      "term": "Expand",
      "def": "Converting live effects to editable paths."
    },
    {
      "term": "Stacking order",
      "def": "Front-to-back object arrangement."
    }
  ],
  "video": {
    "title": "Simple Logo Mark with Circles Illustrator CC Tutorial",
    "embedUrl": "https://www.youtube.com/embed/Q3lv-spkTlc",
    "note": "Watch circles combine into logo marks, then build yours with Pathfinder.",
    "more": [
      {
        "title": "Mastering Logo Design in Adobe Illustrator",
        "embedUrl": "https://www.youtube.com/embed/YycxaAK2MZ4",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      },
      {
        "title": "Adobe Illustrator tutorial turning any shape into logo design",
        "embedUrl": "https://www.youtube.com/embed/KOj4ejruD30",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      },
      {
        "title": "Adobe Illustrator Tutorial: CREATE a Vector Face LOGO from Photo in 2 MINUTES!",
        "embedUrl": "https://www.youtube.com/embed/M-Zyc-zEVFg",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Illustrator. Create crescent via Minus Front circles. Save as pathfinder-working.ai. Self-check: crescent is single clean path.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: mode correct; stacking understood. Inspect Outline view.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe Illustrator. Build ring with Exclude or compound path. Place over colored background. Self-check: hole stays transparent. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: true transparency proven. Fake background fills rejected.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe Illustrator. Divide overlapping badge shapes and color regions separately. Export badge-v01.png. Self-check: regions color independently.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: divide workflow correct; colors clean. Ungroup carefully.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe Illustrator. Construct leaf via Intersect circles. Self-check: leaf geometry symmetrical and minimal. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: intersection clean; no slivers. Align guides before operations.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe Illustrator. Test logo mark at 16 pixels and one-color. Simplify if needed. Self-check: mark reads tiny in black. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: production readiness proven. The app cannot grade logos — tiny test judges.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe Illustrator. Back up AI master with originals preserved on hidden layer. Self-check: backup opens clean. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: backup verified; revisions possible.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Minus Front subtracts:",
      "choices": [
        "Front shape from back shape",
        "Back from front",
        "All shapes",
        "Text"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Front cuts back. (b) is wrong: order reversed. (c) is wrong: result remains. (d) is wrong: type is separate."
    },
    {
      "q": "Compound paths beat painted holes because holes:",
      "choices": [
        "Match one background",
        "Increase resolution",
        "Stay transparent over any background",
        "License marks"
      ],
      "answer": 2,
      "explanation": "Correct: (c). True transparency travels. (a) is wrong: painted holes fail elsewhere. (b) is wrong: vectors already sharp. (d) is wrong: rights are legal."
    },
    {
      "q": "Divide suits logo badges by:",
      "choices": [
        "Flattening art",
        "Splitting overlaps into colorable regions",
        "Deleting paths",
        "Setting bleed"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Regions color independently. (a) is wrong: pieces remain editable. (c) is wrong: paths multiply. (d) is wrong: bleed is setup."
    },
    {
      "q": "Intersect keeps:",
      "choices": [
        "Everything",
        "Non-overlaps",
        "Front shape",
        "Overlapping area only"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Intersection is shared area. (a) is wrong: Unite keeps all. (b) is wrong: Exclude keeps non-overlaps. (c) is wrong: Minus uses front as cutter."
    },
    {
      "q": "Stacking order matters in Pathfinder because:",
      "choices": [
        "Colors change",
        "Files grow",
        "Front/back roles determine subtraction results",
        "Guides vanish"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Roles depend on order. (a) is wrong: color follows result. (b) is wrong: size is secondary. (d) is wrong: guides persist."
    },
    {
      "q": "Slivers after Pathfinder signal:",
      "choices": [
        "Imprecise overlaps needing cleanup",
        "Perfect setup",
        "Correct compound paths",
        "Print readiness"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Fragments reveal misalignment. (b) is wrong: precision prevents slivers. (c) is wrong: compounds are intentional. (d) is wrong: production needs clean geometry."
    },
    {
      "q": "Exclude creates:",
      "choices": [
        "Solid merges",
        "Text outlines",
        "Gradients",
        "Holes by keeping non-overlapping areas"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Overlaps become transparent. (a) is wrong: Unite merges solids. (b) is wrong: outlining is type conversion. (c) is wrong: gradients are color."
    },
    {
      "q": "Keeping originals on hidden layers helps by:",
      "choices": [
        "Increasing file size only",
        "Preserving revision options after Pathfinder",
        "Licensing shapes",
        "Flattening art"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Experiments stay reversible. (a) is wrong: function matters. (c) is wrong: rights are legal. (d) is wrong: layers persist."
    }
  ],
  "studyGuide": "\n<h3>Module 4 — Pathfinder & Compound Paths: Quick Reference</h3>\n<p><strong>Core idea:</strong> Mathematical shape combinations build clean marks, holes, and colorable regions.</p>\n<p><strong>Key terms:</strong> Pathfinder · Unite · Minus Front · Intersect · Exclude · Divide · Compound path · Counter.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Front subtracts in Minus Front.</li>\n<li>Compound holes stay transparent.</li>\n<li>Divide before coloring badges.</li>\n</ul>\n<p><strong>Watch out:</strong> Align overlaps precisely; Pathfinder amplifies setup errors.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking, then open the Adobe app and repeat the module's hands-on steps on a practice copy. The app cannot grade your creative file — use the assignment checklists to judge it yourself. If you can do both, you have this module.</p>\n"
};
