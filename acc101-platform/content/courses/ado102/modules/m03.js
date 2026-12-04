// ado102 - Module 3: Layers & Non-Destructive Editing
module.exports = {
  "number": 3,
  "slug": "layers-nondestructive",
  "title": "Layers & Non-Destructive Editing",
  "estTime": "3–4 hours",
  "objectives": [
    "Build edits on separate layers in correct order.",
    "Use adjustment layers for reversible color changes.",
    "Control opacity and blend modes deliberately.",
    "Organize layers with groups and names.",
    "Keep original pixels untouched throughout."
  ],
  "sections": [
    {
      "heading": "Layers as Stacked Sheets",
      "html": "<p>Layers stack like transparent sheets. Upper layers cover lower ones where opaque. Reordering changes what shows. Each layer can hold pixels, text, shapes, or adjustments. Understanding stacking order explains most Photoshop behavior: edits affect layers below only as designed.</p>\n<p>Name layers by purpose: Retouch, Sky Fix, Text. Group related layers into folders. Organized stacks let you find and revise edits weeks later. Anonymous Layer 1, Layer 2 stacks become unusable as projects grow.</p>"
    },
    {
      "heading": "Adjustment Layers",
      "html": "<p>Adjustment layers change color and light without altering pixels below. Brightness, Levels, Curves, and Hue adjustments remain editable forever. Double-click to revise settings; toggle visibility to compare before and after. Destructive Image menu adjustments bake changes into pixels and cannot be revised cleanly.</p>\n<p>Adjustment layers carry masks by default, letting you paint where changes apply. One adjustment can brighten a face while sparing background. This reversibility is professional practice and protects originals completely.</p>"
    },
    {
      "heading": "Opacity and Blend Modes",
      "html": "<p>Opacity controls layer transparency from invisible to solid. Lower opacity softens retouching and effects. Blend modes control how layers mix: Multiply darkens, Screen lightens, Overlay boosts contrast. Modes solve specific problems; random cycling wastes time without understanding.</p>\n<p>Use opacity to judge strength honestly. Retouching at 100 percent often looks heavy; 60 percent may look natural. Blend modes on duplicate layers create quick contrast or color effects that remain adjustable.</p>"
    },
    {
      "heading": "Non-Destructive Retouching Setup",
      "html": "<p>Retouch on empty or duplicate layers, never on Background. Healing and cloning on separate layers preserve original skin and detail underneath. If retouching goes too far, lower opacity or mask it back. Erasing on pixel layers destroys data; masks hide reversibly.</p>\n<p>Smart Objects preserve source pixels through scaling and filters. Convert important layers before transforming repeatedly. Non-destructive habits compound: every later revision stays easy because nothing was baked in prematurely.</p>"
    },
    {
      "heading": "Organizing for Revision",
      "html": "<p>Order layers logically: background at bottom, retouching above, color adjustments higher, text and effects on top. Lock finished layers to prevent accidents. Save versions before major restructuring. Clear organization is kindness to future you.</p>\n<p>End by toggling each layer to see its contribution. Any layer whose purpose you cannot state should be renamed, grouped, or removed. Clean stacks export reliably and revise quickly.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Layer",
      "def": "One sheet in the editing stack."
    },
    {
      "term": "Adjustment layer",
      "def": "Reversible color or light change layer."
    },
    {
      "term": "Opacity",
      "def": "Layer transparency from 0 to 100 percent."
    },
    {
      "term": "Blend mode",
      "def": "Rule for mixing layer pixels with below."
    },
    {
      "term": "Multiply",
      "def": "Blend mode that darkens."
    },
    {
      "term": "Screen",
      "def": "Blend mode that lightens."
    },
    {
      "term": "Overlay",
      "def": "Blend mode boosting contrast."
    },
    {
      "term": "Layer group",
      "def": "Folder holding related layers."
    },
    {
      "term": "Smart Object",
      "def": "Layer preserving source data through edits."
    },
    {
      "term": "Non-destructive",
      "def": "Editing preserving original pixels."
    }
  ],
  "video": {
    "title": "Understanding Layers in Photoshop - Day 4",
    "embedUrl": "https://www.youtube.com/embed/MTQw0jl5M8g",
    "note": "Watch stacking order change results, then reorder your own layers to test it.",
    "more": [
      {
        "title": "How to Use Layers & Masks in Photoshop | Day 3",
        "embedUrl": "https://www.youtube.com/embed/yQsYziKvx9c",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      },
      {
        "title": "Photoshop Layers Explained - A Beginner's Guide",
        "embedUrl": "https://www.youtube.com/embed/iJ5_wwEgYVM",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      },
      {
        "title": "Layers in Photoshop – Ultimate Guide for Beginners",
        "embedUrl": "https://www.youtube.com/embed/zj9fxeJvpjo",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Photoshop. Open edited-photo-master.psd. Duplicate Background as Retouch and add a Brightness/Contrast adjustment layer. Save. Self-check: toggling adjustment shows reversible change.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: adjustment is separate layer; pixels untouched. Delete no originals.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe Photoshop. Rename and group layers into Retouch and Color groups. Save. Self-check: stack order reads bottom to top logically.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: names state purpose; groups collapse cleanly. Rename vague layers.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe Photoshop. Lower Retouch layer opacity to 70 percent and compare. Export edited-photo-v02.jpg. Self-check: effect softens without disappearing.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: opacity judged honestly; export opens. Restore 100 percent if needed.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe Photoshop. Try Multiply and Screen on a duplicate layer at low opacity. Note effects on Notes layer. Self-check: notes describe darkening versus lightening correctly. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: modes understood, not random. Remove test layer after noting.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe Photoshop. Convert Retouch layer to Smart Object, scale slightly, then scale back. Self-check: quality survives better than raster scaling. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: Smart Object preserves data. Keep master layered.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe Photoshop. Back up master. Self-check: backup shows groups and adjustment layers intact. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: backup verified. The app cannot grade layers — toggle tests are your proof.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Adjustment layers are preferred because they:",
      "choices": [
        "Remain editable without altering pixels",
        "Flatten files",
        "Increase resolution",
        "License photos"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Settings stay revisable. (b) is wrong: layers stay separate. (c) is wrong: resolution is document property. (d) is wrong: rights are legal."
    },
    {
      "q": "Upper opaque layers:",
      "choices": [
        "Always lighten photos",
        "Delete backgrounds",
        "Hide lower layers beneath them",
        "Set PPI"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Stacking order governs visibility. (a) is wrong: content determines effect. (b) is wrong: hiding differs from deleting. (d) is wrong: PPI is sizing."
    },
    {
      "q": "Multiply blend mode generally:",
      "choices": [
        "Lightens",
        "Darkens",
        "Adds text",
        "Flattens layers"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Multiply darkens mixtures. (a) is wrong: Screen lightens. (c) is wrong: type tools add text. (d) is wrong: modes preserve layers."
    },
    {
      "q": "Retouching on Background directly risks:",
      "choices": [
        "Faster exports",
        "Higher opacity",
        "Better masks",
        "Permanent pixel damage without recovery"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Original pixels are altered. (a) is wrong: speed is irrelevant. (b) is wrong: opacity is separate. (c) is wrong: masks need layers."
    },
    {
      "q": "Lowering retouch opacity helps by:",
      "choices": [
        "Deleting retouching",
        "Increasing resolution",
        "Softening effect while preserving work",
        "Locking layers"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Strength becomes adjustable. (a) is wrong: work remains visible partially. (b) is wrong: pixels unchanged in count. (d) is wrong: locking is separate."
    },
    {
      "q": "Smart Objects preserve quality through:",
      "choices": [
        "Scaling and filters without baking pixels",
        "Compression",
        "Flattening",
        "JPEG saving"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Source data survives transforms. (b) is wrong: compression discards data. (c) is wrong: flattening destroys structure. (d) is wrong: JPEG discards layers."
    },
    {
      "q": "Layer groups help by:",
      "choices": [
        "Hiding mistakes permanently",
        "Setting color profiles",
        "Replacing backups",
        "Organizing related layers for revision"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Organization aids finding edits. (a) is wrong: grouping hides nothing permanently. (b) is wrong: profiles are color data. (c) is wrong: backups remain needed."
    },
    {
      "q": "Image menu Brightness differs from adjustment layer because it:",
      "choices": [
        "Is reversible forever",
        "Bakes changes into pixels destructively",
        "Adds masks automatically",
        "Preserves Smart Objects"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Direct adjustments alter pixels. (a) is wrong: revision is limited. (c) is wrong: masks belong to layers. (d) is wrong: Smart Objects are separate."
    }
  ],
  "studyGuide": "\n<h3>Module 3 — Layers & Non-Destructive Editing: Quick Reference</h3>\n<p><strong>Core idea:</strong> Separate layers and adjustments keep every edit reversible and organized.</p>\n<p><strong>Key terms:</strong> Layer · Adjustment layer · Opacity · Blend mode · Multiply · Screen · Overlay · Layer group.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Retouch above Background, never on it.</li>\n<li>Adjustments as layers, not baked pixels.</li>\n<li>Name and group every layer.</li>\n</ul>\n<p><strong>Watch out:</strong> Destructive edits feel faster until revision is needed; stay non-destructive.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking, then open the Adobe app and repeat the module's hands-on steps on a practice copy. The app cannot grade your creative file — use the assignment checklists to judge it yourself. If you can do both, you have this module.</p>\n"
};
