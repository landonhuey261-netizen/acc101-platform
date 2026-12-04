// ado102 - Module 10: Filters & Smart Objects
module.exports = {
  "number": 10,
  "slug": "filters-smart-objects",
  "title": "Filters & Smart Objects",
  "estTime": "3–4 hours",
  "objectives": [
    "Apply filters reversibly with Smart Filters.",
    "Sharpen and blur appropriately for output.",
    "Use Liquify and Camera Raw Filter responsibly.",
    "Convert layers to Smart Objects before transforms.",
    "Judge filter strength at final size."
  ],
  "sections": [
    {
      "heading": "Smart Filters",
      "html": "<p>Filters applied to Smart Objects become Smart Filters: editable, maskable, and removable. Destructive filters bake effects into pixels. Convert layers to Smart Objects before filtering so settings can be revised after client feedback or output changes.</p>\n<p>Filter masks localize effects: sharpen eyes only, blur backgrounds only. Paint masks to refine where filters apply. Reversible filtering is professional standard.</p>"
    },
    {
      "heading": "Sharpening and Blur",
      "html": "<p>Sharpening increases edge contrast; it cannot create missing detail. Sharpen after resizing for final output, lightly, checking halos at 100 percent. Oversharpening creates crunchy edges and artifacts. Output sharpening differs for print versus screen.</p>\n<p>Gaussian Blur softens evenly for backgrounds and glow effects. Blur on duplicate layers with masks simulates depth. Excess blur looks fake; match blur to scene depth and judge at normal size.</p>"
    },
    {
      "heading": "Liquify and Raw Filter",
      "html": "<p>Liquify pushes pixels for subtle reshaping. Small moves only; dramatic warping distorts anatomy and backgrounds. Freeze areas to protect straight lines. Liquify on Smart Objects remains revisable.</p>\n<p>Camera Raw Filter brings raw adjustments to any layer for exposure, clarity, and color refinement. Use it as adjustment stage, not replacement for layered corrections. Keep settings moderate and toggle comparisons.</p>"
    },
    {
      "heading": "Creative Filters",
      "html": "<p>Stylize and artistic filters create effects quickly but age poorly when overused. Subtle grain, vignettes, and glows support photos; heavy effects replace photography with gimmicks. Briefs govern creative intensity: commercial portraits demand restraint, posters allow play.</p>\n<p>Duplicate layers before creative filtering even with Smart Objects, preserving clean alternatives. Compare versions and choose believable integration.</p>"
    },
    {
      "heading": "Judging Filter Work",
      "html": "<p>Judge filters at final size and distance. Halos, banding, and crunchy detail hide enlarged but show in prints. Toggle Smart Filters to confirm improvement. Remove filters whose benefit you cannot articulate.</p>\n<p>Save masters with Smart Filters intact. Exports bake effects at correct size. Future resizing requires re-sharpening from masters, not sharpening exports again.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Smart Object",
      "def": "Layer preserving source data."
    },
    {
      "term": "Smart Filter",
      "def": "Editable filter applied to Smart Object."
    },
    {
      "term": "Filter mask",
      "def": "Mask localizing filter effects."
    },
    {
      "term": "Sharpening",
      "def": "Increasing edge contrast for perceived detail."
    },
    {
      "term": "Gaussian Blur",
      "def": "Even softening filter."
    },
    {
      "term": "Liquify",
      "def": "Filter pushing pixels for reshaping."
    },
    {
      "term": "Camera Raw Filter",
      "def": "Raw-style adjustments on any layer."
    },
    {
      "term": "Halo",
      "def": "Bright or dark fringe from oversharpening."
    },
    {
      "term": "Banding",
      "def": "Visible steps in smooth gradients."
    },
    {
      "term": "Grain",
      "def": "Speckled texture added or present in photos."
    }
  ],
  "video": {
    "title": "Smart Objects in Photoshop - Day 16",
    "embedUrl": "https://www.youtube.com/embed/y3SEdmqRAG0",
    "note": "Watch Smart Objects preserve edits, then convert your layer before filtering.",
    "more": [
      {
        "title": "Using The Liquify Tool in Photoshop - Day 15",
        "embedUrl": "https://www.youtube.com/embed/qPrDFI8SZLE",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      },
      {
        "title": "How to Sharpen a Portrait in Photoshop | Day 25",
        "embedUrl": "https://www.youtube.com/embed/cBc-tpkSpro",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      },
      {
        "title": "Explore Blending Modes in Photoshop - Day 18",
        "embedUrl": "https://www.youtube.com/embed/5dJl_Lr5TGQ",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Photoshop. Open master. Convert Retouch layer to Smart Object. Apply mild sharpening as Smart Filter. Save. Self-check: double-clicking filter reopens settings.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: filter editable; master layered. Reduce sharpening if halos appear.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe Photoshop. Paint filter mask to sharpen subject only. Export edited-photo-v08.jpg. Self-check: background remains smooth, subject crisp.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: localized sharpening succeeds. Soften mask edges.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe Photoshop. Apply Gaussian Blur to duplicate background layer with mask. Self-check: depth effect believable at fit view. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: blur matches scene depth. Dial opacity if fake.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe Photoshop. Use Liquify for one subtle correction on Smart Object. Self-check: straight lines nearby remain straight. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: restraint shown; revision possible. Undo dramatic warps.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe Photoshop. Toggle all Smart Filters and remove any without clear benefit. Save. Self-check: remaining filters each justify themselves.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: discipline demonstrated. The app cannot grade filters — toggle proof judges.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe Photoshop. Back up master. Self-check: Smart Filters editable in backup. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: backup verified; settings preserved.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Smart Filters beat destructive filters because they:",
      "choices": [
        "Remain editable and maskable",
        "Flatten files",
        "Increase PPI",
        "License effects"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Settings stay revisable. (b) is wrong: layers persist. (c) is wrong: PPI is sizing. (d) is wrong: rights are legal."
    },
    {
      "q": "Sharpening cannot:",
      "choices": [
        "Increase edge contrast",
        "Produce halos when overdone",
        "Create detail never captured",
        "Suit output sizing"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Missing detail stays missing. (a) is wrong: contrast increase is its function. (b) is wrong: halos occur. (d) is wrong: output sharpening is standard."
    },
    {
      "q": "Sharpening belongs after resizing because:",
      "choices": [
        "Resize creates detail",
        "Edge needs depend on final pixel dimensions",
        "Filters require JPEG",
        "Masks fail before"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Final size governs sharpening. (a) is wrong: resizing discards or invents pixels. (c) is wrong: PSD filtering is preferred. (d) is wrong: masks work anytime."
    },
    {
      "q": "Liquify restraint matters because large moves:",
      "choices": [
        "Improve anatomy",
        "Increase resolution",
        "Embed fonts",
        "Distort anatomy and backgrounds visibly"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Warping breaks believability. (a) is wrong: distortion harms anatomy. (b) is wrong: pixels stretch. (c) is wrong: fonts are separate."
    },
    {
      "q": "Filter masks localize effects by:",
      "choices": [
        "Deleting layers",
        "Setting profiles",
        "Painting where filters apply",
        "Cropping images"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Masks control visibility. (a) is wrong: layers persist. (b) is wrong: profiles are color. (d) is wrong: crop trims edges."
    },
    {
      "q": "Oversharpening halos appear as:",
      "choices": [
        "Bright/dark fringes along edges",
        "Smooth gradients",
        "Vector paths",
        "Layer groups"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Excess contrast fringes edges. (b) is wrong: gradients band instead. (c) is wrong: paths are vector. (d) is wrong: groups organize."
    },
    {
      "q": "Converting to Smart Object before transforms preserves:",
      "choices": [
        "JPEG quality",
        "Print bleed",
        "Font licenses",
        "Source pixels through scaling"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Data survives resizing. (a) is wrong: JPEG discards data. (b) is wrong: bleed is setup. (c) is wrong: rights are legal."
    },
    {
      "q": "Creative filters overused harm work by:",
      "choices": [
        "Saving time",
        "Replacing photography with gimmicks",
        "Increasing layers",
        "Improving backups"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Effects overwhelm subjects. (a) is wrong: rework costs time. (c) is wrong: layers are structural. (d) is wrong: backups are copies."
    }
  ],
  "studyGuide": "\n<h3>Module 10 — Filters & Smart Objects: Quick Reference</h3>\n<p><strong>Core idea:</strong> Filter reversibly through Smart Objects and judge strength at final size.</p>\n<p><strong>Key terms:</strong> Smart Object · Smart Filter · Filter mask · Sharpening · Gaussian Blur · Liquify · Camera Raw Filter · Halo.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Smart Objects before filters.</li>\n<li>Sharpen last, lightly.</li>\n<li>Remove filters without clear benefit.</li>\n</ul>\n<p><strong>Watch out:</strong> Halos mean oversharpening; back off and re-check at 100 percent.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking, then open the Adobe app and repeat the module's hands-on steps on a practice copy. The app cannot grade your creative file — use the assignment checklists to judge it yourself. If you can do both, you have this module.</p>\n"
};
