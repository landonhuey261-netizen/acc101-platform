// ado102 - Module 4: Selections & Masks Basics
module.exports = {
  "number": 4,
  "slug": "selections-masks-basics",
  "title": "Selections & Masks Basics",
  "estTime": "3–4 hours",
  "objectives": [
    "Make selections with marquee, lasso, and quick tools.",
    "Refine selections with add, subtract, feather, and inverse.",
    "Use layer masks to hide and reveal reversibly.",
    "Paint masks with black, white, and gray correctly.",
    "Choose masks over erasers for safe editing."
  ],
  "sections": [
    {
      "heading": "Selections Limit Edits",
      "html": "<p>Selections fence edits to chosen areas. Marching ants show the boundary. Marquee tools select rectangles and ovals, lasso tools draw freehand, Quick Selection paints and finds edges, and Select Subject finds main subjects automatically. Choose tools by edge type: geometric, freehand, or photographic.</p>\n<p>Add to selections with Shift, subtract with Alt or Option. Feather softens edges so edits fade gradually. Inverse flips selected and unselected areas. Save complex selections as channels or masks so work survives deselection.</p>"
    },
    {
      "heading": "Masks Hide Without Deleting",
      "html": "<p>Layer masks control visibility: white reveals, black hides, gray partially reveals. Painting on masks edits visibility without touching pixels. Unlike erasers, masks forgive mistakes: paint white to restore what black hid. Professional editing relies on masks everywhere.</p>\n<p>Masks attach to pixel, adjustment, and Smart Object layers. A masked adjustment brightens only painted areas. Mask thumbnails show the visibility map; Alt-click to view masks directly for precise painting.</p>"
    },
    {
      "heading": "Painting Masks Well",
      "html": "<p>Use soft brushes for gradual transitions like skies, harder brushes for crisp product edges. Paint at reduced opacity for subtle blending. Zoom in for edges, zoom out to judge overall effect. Mask edges that look perfect enlarged may halo at normal size; check both views.</p>\n<p>Refine mask edges with feather and contrast controls when fringes appear. Hair and fur need advanced methods covered later; basic masks suit smooth edges. Match effort to edge complexity rather than forcing one tool everywhere.</p>"
    },
    {
      "heading": "Selections to Masks Workflow",
      "html": "<p>Make a selection, add a layer mask from it, then refine by painting. This converts temporary selections into permanent editable visibility. Adjustment layers accept masks for local color work. Cutout subjects gain masks instead of erased backgrounds, preserving edge pixels for revision.</p>\n<p>Keep original layers intact beneath masked copies. If clients request background changes, masks adapt instantly. Erased files require starting over. Reversibility is efficiency.</p>"
    },
    {
      "heading": "Common Mask Mistakes",
      "html": "<p>Painting on the layer instead of its mask destroys pixels while expecting reversible hiding. Check the mask thumbnail border before painting. Wrong foreground color also confuses: black hides, white reveals. Reset colors with D, swap with X, and verify before strokes.</p>\n<p>Another mistake is masking at low zoom with huge brushes, creating sloppy edges. Work at appropriate zoom with sized brushes. End by toggling masks to compare hidden and revealed states honestly.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Selection",
      "def": "Boundary limiting where edits apply."
    },
    {
      "term": "Marching ants",
      "def": "Moving dashed selection edge."
    },
    {
      "term": "Quick Selection",
      "def": "Tool painting selections by finding edges."
    },
    {
      "term": "Select Subject",
      "def": "Automatic main-subject selection."
    },
    {
      "term": "Feather",
      "def": "Softening selection or mask edges."
    },
    {
      "term": "Inverse",
      "def": "Flipping selected and unselected areas."
    },
    {
      "term": "Layer mask",
      "def": "Visibility map hiding without deleting."
    },
    {
      "term": "Foreground color",
      "def": "Active paint color; black hides, white reveals on masks."
    },
    {
      "term": "Eraser tool",
      "def": "Destructive pixel deletion tool masks replace."
    },
    {
      "term": "Refine edge",
      "def": "Improving selection or mask boundaries."
    }
  ],
  "video": {
    "title": "How to Create Selections in Photoshop | Day 5",
    "embedUrl": "https://www.youtube.com/embed/Erfx1cqM1Hs",
    "note": "Watch add and subtract refine a selection, then repeat on your photo subject.",
    "more": [
      {
        "title": "Select Subject in Photoshop - Day 9",
        "embedUrl": "https://www.youtube.com/embed/MplF8QAoMiI",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      },
      {
        "title": "Using Layer Masks in Photoshop - Day 6",
        "embedUrl": "https://www.youtube.com/embed/UUAAj9-Lu0A",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      },
      {
        "title": "How to Use Layers & Masks in Photoshop | Day 3",
        "embedUrl": "https://www.youtube.com/embed/yQsYziKvx9c",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Photoshop. Open your master. Use Select Subject on the main subject. Add a layer mask to a duplicate layer. Save. Self-check: mask thumbnail shows subject shape.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: selection converted to mask; original intact. Refine obvious misses by painting.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe Photoshop. Paint black on the mask to hide a background corner, then white to restore part. Self-check: pixels return, proving reversibility. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: hide/reveal both work; layer pixels untouched. Confirm mask thumbnail was active.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe Photoshop. Add a Brightness adjustment layer and paint its mask to brighten only the subject. Export edited-photo-v03.jpg. Self-check: background brightness unchanged.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: local adjustment succeeds; export opens. Soften edges if halos appear.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe Photoshop. Feather the mask edge slightly and compare at 100 percent and fit view. Save. Self-check: edge looks natural at both views.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: no harsh fringe or excessive blur. Adjust feather in small steps.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe Photoshop. Invert the mask, observe, then invert back. Self-check: you can explain white reveals, black hides without notes. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: concept demonstrated correctly. The app cannot grade masks — toggle proof is your check.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe Photoshop. Back up master. Self-check: masks survive in backup file. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: backup verified with masks intact.</p>"
    }
  ],
  "quiz": [
    {
      "q": "On a layer mask, black paint:",
      "choices": [
        "Hides layer areas reversibly",
        "Deletes pixels",
        "Brightens photos",
        "Selects subjects"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Masks control visibility. (b) is wrong: erasers delete. (c) is wrong: adjustments change light. (d) is wrong: selection tools select."
    },
    {
      "q": "Masks beat erasers because masks:",
      "choices": [
        "Work faster always",
        "Increase resolution",
        "Preserve pixels for later restoration",
        "Flatten files"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Hidden pixels remain recoverable. (a) is wrong: speed varies. (b) is wrong: resolution is separate. (d) is wrong: masks preserve layers."
    },
    {
      "q": "Feathering a selection:",
      "choices": [
        "Sharpens edges",
        "Softens edges for gradual transitions",
        "Deletes selections",
        "Adds layers"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Soft edges blend edits. (a) is wrong: feather blurs boundaries. (c) is wrong: selections persist. (d) is wrong: layers are separate."
    },
    {
      "q": "Inverse selection:",
      "choices": [
        "Removes selections",
        "Feathers edges",
        "Locks layers",
        "Flips selected and unselected areas"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Areas swap status. (a) is wrong: deselect removes. (b) is wrong: feather softens. (c) is wrong: locking prevents edits."
    },
    {
      "q": "Painting on the layer instead of its mask causes:",
      "choices": [
        "Reversible hiding",
        "Better edges",
        "Pixel damage while expecting mask behavior",
        "Automatic selection"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Active target matters. (a) is wrong: layer painting alters pixels. (b) is wrong: edges suffer. (d) is wrong: selection is separate."
    },
    {
      "q": "Gray on a mask produces:",
      "choices": [
        "Partial visibility",
        "Full hiding",
        "Selection inversion",
        "Flattening"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Gray partially reveals. (b) is wrong: black fully hides. (c) is wrong: inversion flips. (d) is wrong: layers persist."
    },
    {
      "q": "Select Subject is best starting point when:",
      "choices": [
        "Edges are geometric",
        "Text needs editing",
        "Print sizing is needed",
        "A clear main subject exists"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Automation finds subjects. (a) is wrong: marquee suits geometry. (b) is wrong: type tools edit text. (c) is wrong: sizing is document setup."
    },
    {
      "q": "Saving selections as masks helps because selections otherwise:",
      "choices": [
        "Grow files",
        "Vanish on deselect, losing work",
        "Become vector",
        "License images"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Masks persist editably. (a) is wrong: size is minor. (c) is wrong: format unchanged. (d) is wrong: rights are legal."
    }
  ],
  "studyGuide": "\n<h3>Module 4 — Selections & Masks Basics: Quick Reference</h3>\n<p><strong>Core idea:</strong> Selections fence edits; masks make visibility reversible without deleting pixels.</p>\n<p><strong>Key terms:</strong> Selection · Marching ants · Quick Selection · Select Subject · Feather · Inverse · Layer mask · Foreground color.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>White reveals, black hides.</li>\n<li>Convert selections to masks.</li>\n<li>Check active thumbnail before painting.</li>\n</ul>\n<p><strong>Watch out:</strong> Erasers destroy; masks forgive — default to masks.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking, then open the Adobe app and repeat the module's hands-on steps on a practice copy. The app cannot grade your creative file — use the assignment checklists to judge it yourself. If you can do both, you have this module.</p>\n"
};
