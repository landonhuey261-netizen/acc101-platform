// ado102 - Module 8: Brushes, Painting & Blending
module.exports = {
  "number": 8,
  "slug": "brushes-blending",
  "title": "Brushes, Painting & Blending",
  "estTime": "3–4 hours",
  "objectives": [
    "Control brush size, hardness, opacity, and flow.",
    "Paint on separate layers for reversible effects.",
    "Use blend modes for light, color, and texture effects.",
    "Blend edges with soft brushes and masks.",
    "Avoid muddy overpainting."
  ],
  "sections": [
    {
      "heading": "Brush Controls",
      "html": "<p>Brush size sets stroke width; hardness sets edge softness. Hard brushes suit crisp edges, soft brushes suit blending and masks. Opacity caps stroke strength; flow controls build-up rate while painting. Low flow with multiple passes builds gradual effects with control.</p>\n<p>Bracket keys resize brushes quickly. Alt-click samples colors. Pressure-sensitive tablets add control but mice suffice for photo work with opacity management. Check options bar settings before strokes; leftover settings cause surprises.</p>"
    },
    {
      "heading": "Painting on Layers",
      "html": "<p>Paint effects on new layers, never directly on photo layers. Separate layers allow opacity tuning, masking, and deletion without harming photos. Name paint layers by purpose: Glow, Shadow, Color Wash. Layered painting mirrors non-destructive retouching discipline.</p>\n<p>Sample colors from the photo for harmonious painting. Eyedropper picks exact hues so painted light matches scene colors. Invented colors often clash; sampled colors integrate.</p>"
    },
    {
      "heading": "Blend Modes in Practice",
      "html": "<p>Multiply darkens for shadows and vignettes. Screen lightens for glows. Overlay and Soft Light adjust contrast gently for dodge-and-burn style work. Color mode tints without changing brightness. Each mode solves defined problems; learn families rather than memorizing every mode.</p>\n<p>Test modes at low opacity first. Strong modes at full strength overwhelm photos. Duplicate layers with modes create reversible effects adjustable anytime.</p>"
    },
    {
      "heading": "Blending Edges",
      "html": "<p>Soft brushes and masks blend painted effects into photos. Feather transitions so no hard stroke edges remain. Paint, then mask back excess with soft black strokes. Blending is subtraction as much as addition.</p>\n<p>Zoom out to judge blending; stroke edges invisible enlarged may show at normal size as halos. Gradual low-opacity passes beat single heavy strokes for natural integration.</p>"
    },
    {
      "heading": "Avoiding Mud",
      "html": "<p>Mud results from overmixing complementary colors, excessive blending, and painting without sampling. Limit palette, let layers dry conceptually by finishing one effect before starting another, and preserve photo detail beneath. Less painting usually looks more professional.</p>\n<p>End by toggling paint layers. Effects should support photos, not replace them. Dial opacity until integration feels inevitable rather than applied.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Brush hardness",
      "def": "Edge softness of brush strokes."
    },
    {
      "term": "Opacity",
      "def": "Maximum strength of paint or layer."
    },
    {
      "term": "Flow",
      "def": "Rate paint builds during strokes."
    },
    {
      "term": "Eyedropper",
      "def": "Tool sampling colors from image."
    },
    {
      "term": "Blend mode",
      "def": "Mixing rule between layers."
    },
    {
      "term": "Soft Light",
      "def": "Gentle contrast blend mode."
    },
    {
      "term": "Vignette",
      "def": "Darkened edges focusing attention."
    },
    {
      "term": "Sample color",
      "def": "Color picked from existing image."
    },
    {
      "term": "Stroke",
      "def": "Single brush movement mark."
    },
    {
      "term": "Muddy color",
      "def": "Dull mixture from overmixing complements."
    }
  ],
  "video": {
    "title": "Explore Blending Modes in Photoshop - Day 18",
    "embedUrl": "https://www.youtube.com/embed/5dJl_Lr5TGQ",
    "note": "Watch blend modes change identical layers, then test Multiply and Screen on yours.",
    "more": [
      {
        "title": "Explore Dynamic Text in Photoshop - Day 14",
        "embedUrl": "https://www.youtube.com/embed/FxOhmgRVRzA",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      },
      {
        "title": "Using The Liquify Tool in Photoshop - Day 15",
        "embedUrl": "https://www.youtube.com/embed/qPrDFI8SZLE",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      },
      {
        "title": "Understanding Layers in Photoshop - Day 4",
        "embedUrl": "https://www.youtube.com/embed/MTQw0jl5M8g",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Photoshop. Open master. Create new layer Glow. Paint soft light with low flow sampled from photo highlights. Save. Self-check: glow integrates without hard edges.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: separate layer; sampled color; soft blending. Mask back excess.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe Photoshop. Set Glow layer to Screen at reduced opacity. Export edited-photo-v07.jpg. Self-check: lightening is subtle at fit view.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: mode and opacity judged honestly. Reduce if glow looks applied.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe Photoshop. Create Shadow layer in Multiply to darken distracting edges as vignette. Self-check: subject focus improves without black corners. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: vignette guides eye; corners retain detail. Soften mask edges.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe Photoshop. Paint color wash on new layer in Color mode at low opacity. Self-check: tint enriches without shifting brightness harshly. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: color integrates; skin remains natural. Sample scene colors.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe Photoshop. Toggle paint layers and dial opacities until effects feel inevitable. Save. Self-check: before/after difference is clear but believable.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: restraint demonstrated. The app cannot grade painting — toggle judgment is yours.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe Photoshop. Back up master. Self-check: paint layers separate in backup. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: backup verified; effects revisable.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Flow differs from opacity because flow:",
      "choices": [
        "Controls build-up rate during strokes",
        "Sets color",
        "Deletes layers",
        "Sets size"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Flow governs accumulation. (b) is wrong: color is sampled. (c) is wrong: layers persist. (d) is wrong: size is separate."
    },
    {
      "q": "Painting on new layers protects photos by:",
      "choices": [
        "Increasing resolution",
        "Licensing colors",
        "Keeping effects deletable and tunable",
        "Flattening files"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Separation preserves options. (a) is wrong: pixels unchanged in count. (b) is wrong: rights are legal. (d) is wrong: layers multiply."
    },
    {
      "q": "Multiply mode suits vignettes because it:",
      "choices": [
        "Lightens edges",
        "Darkens mixtures",
        "Adds text",
        "Sharpens detail"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Darkening focuses attention. (a) is wrong: Screen lightens. (c) is wrong: type is separate. (d) is wrong: sharpening is detail."
    },
    {
      "q": "Sampling colors from the photo helps painting by:",
      "choices": [
        "Saving time only",
        "Increasing PPI",
        "Removing masks",
        "Matching scene hues for integration"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Harmony comes from scene palette. (a) is wrong: integration matters beyond speed. (b) is wrong: PPI is sizing. (c) is wrong: masks remain useful."
    },
    {
      "q": "Muddy results commonly come from:",
      "choices": [
        "Too few layers",
        "High resolution",
        "Overmixing complements and overblending",
        "Saving versions"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Excess mixing dulls color. (a) is wrong: layers aid control. (b) is wrong: resolution preserves detail. (d) is wrong: versions protect work."
    },
    {
      "q": "Soft brushes suit mask blending because they:",
      "choices": [
        "Produce gradual transitions",
        "Create hard edges",
        "Delete pixels",
        "Set blend modes"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Feathered edges integrate. (b) is wrong: hard brushes crisp edges. (c) is wrong: masks hide reversibly. (d) is wrong: modes are layer settings."
    },
    {
      "q": "Low-opacity multiple passes beat one heavy stroke by:",
      "choices": [
        "Saving files",
        "Increasing saturation",
        "Flattening layers",
        "Building gradual controllable effects"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Control accumulates. (a) is wrong: saving is separate. (b) is wrong: saturation is color intensity. (c) is wrong: layers persist."
    },
    {
      "q": "Screen mode generally:",
      "choices": [
        "Darkens",
        "Lightens",
        "Crops",
        "Outlines text"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Screen brightens mixtures. (a) is wrong: Multiply darkens. (c) is wrong: crop trims. (d) is wrong: outlining is type conversion."
    }
  ],
  "studyGuide": "\n<h3>Module 8 — Brushes, Painting & Blending: Quick Reference</h3>\n<p><strong>Core idea:</strong> Paint reversibly on layers with sampled colors and restrained blend modes.</p>\n<p><strong>Key terms:</strong> Brush hardness · Opacity · Flow · Eyedropper · Blend mode · Soft Light · Vignette · Sample color.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Low flow, multiple passes.</li>\n<li>Sample scene colors.</li>\n<li>Toggle layers to judge integration.</li>\n</ul>\n<p><strong>Watch out:</strong> Heavy single strokes look applied; build gradually and mask back.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking, then open the Adobe app and repeat the module's hands-on steps on a practice copy. The app cannot grade your creative file — use the assignment checklists to judge it yourself. If you can do both, you have this module.</p>\n"
};
