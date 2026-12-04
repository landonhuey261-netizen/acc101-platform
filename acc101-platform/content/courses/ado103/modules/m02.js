// ado103 - Module 2: Advanced Masks & Blend If
module.exports = {
  "number": 2,
  "slug": "advanced-masks-blendif",
  "title": "Advanced Masks & Blend If",
  "estTime": "3–4 hours",
  "objectives": [
    "Use Blend If sliders for luminance-based blending.",
    "Combine masks, blend modes, and adjustments locally.",
    "Create gradient masks for seamless transitions.",
    "Troubleshoot mask fringes and banding.",
    "Build complex local edits reversibly."
  ],
  "sections": [
    {
      "heading": "Blend If Logic",
      "html": "<p>Blend If blends layers based on brightness values of current or underlying layers. Sliders hide shadows or highlights selectively: drop skies into landscapes, blend textures into shadows. Splitting sliders with Alt creates gradual transitions avoiding harsh cutoffs.</p>\n<p>Blend If is live and reversible, unlike erasing. Combine with masks for spatial plus luminance control. Understand This Layer versus Underlying Layer sliders before dragging randomly.</p>"
    },
    {
      "heading": "Gradient Masks",
      "html": "<p>Gradient masks fade effects across distance: darken skies gradually, blend exposures, transition composites. Linear gradients suit horizons; radial gradients suit vignettes and spotlights. Paint gradients on masks, then refine with brushes.</p>\n<p>Gradient banding appears in smooth skies when bit depth or compression limits tones. Add subtle noise or work in higher bit depth to break bands. Judge gradients at final size.</p>"
    },
    {
      "heading": "Stacked Local Edits",
      "html": "<p>Professional edits stack many masked adjustments: exposure here, color there, sharpening elsewhere. Each adjustment owns a mask and purpose. Order matters: broad corrections below, local refinements above. Name layers so stacks remain intelligible.</p>\n<p>Clip adjustments to subjects when backgrounds must stay untouched. Group by region: Subject, Sky, Foreground. Organized stacks revise quickly under feedback.</p>"
    },
    {
      "heading": "Mask Troubleshooting",
      "html": "<p>Halos come from mask edges mismatching image sharpness or adjustment strength. Feather masks, reduce adjustment intensity, or contract masks slightly. Banding needs noise or gentler gradients. Fringes need edge refinement, not stronger adjustments.</p>\n<p>View masks directly to spot holes and smudges. Alt-click mask thumbnails for inspection. Clean masks produce clean results; sloppy masks cannot be fixed by settings.</p>"
    },
    {
      "heading": "Complex Blending Practice",
      "html": "<p>Blend a sky replacement using gradient mask plus Blend If horizon transition. Match color and light afterward.</p>\n<p>Layered reversibility lets you tune horizon softness until integration feels photographic.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Blend If",
      "def": "Luminance-based layer blending sliders."
    },
    {
      "term": "This Layer",
      "def": "Blend If controlling current layer values."
    },
    {
      "term": "Underlying Layer",
      "def": "Blend If controlling layers below values."
    },
    {
      "term": "Split slider",
      "def": "Divided slider creating gradual transitions."
    },
    {
      "term": "Gradient mask",
      "def": "Mask fading across distance."
    },
    {
      "term": "Banding",
      "def": "Visible steps in smooth tonal transitions."
    },
    {
      "term": "Clipping mask",
      "def": "Adjustment limited to layer below."
    },
    {
      "term": "Mask density",
      "def": "Strength control for mask effect."
    },
    {
      "term": "Feather",
      "def": "Softening mask edges."
    },
    {
      "term": "Local adjustment",
      "def": "Edit limited to chosen regions."
    }
  ],
  "video": {
    "title": "Discover Blend If in Photoshop - Day 17",
    "embedUrl": "https://www.youtube.com/embed/GWJXMNA5OSM",
    "note": "Watch Blend If sliders split for gradual blends, then blend your sky horizon.",
    "more": [
      {
        "title": "Using Layer Masks in Photoshop - Day 6",
        "embedUrl": "https://www.youtube.com/embed/UUAAj9-Lu0A",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      },
      {
        "title": "Explore Blending Modes in Photoshop - Day 18",
        "embedUrl": "https://www.youtube.com/embed/5dJl_Lr5TGQ",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      },
      {
        "title": "Smart Objects in Photoshop - Day 16",
        "embedUrl": "https://www.youtube.com/embed/y3SEdmqRAG0",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Photoshop. Open composite master. Add sky layer and gradient mask fading at horizon. Save. Self-check: transition gradual without hard line.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: gradient integrates; layers separate. Refine horizon with brush.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe Photoshop. Apply Blend If to sky layer, splitting sliders for soft luminance blend. Self-check: horizon blends by brightness plus mask. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: split sliders create gradual blend. Toggle to compare.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe Photoshop. Add clipped Curves to sky matching scene light. Export composite-v02.jpg. Self-check: sky and land share lighting logic.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: color harmonized; clipping limits effect. Correct casts locally.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe Photoshop. Inspect masks directly with Alt-click and clean holes. Save. Self-check: masks show smooth intentional shapes.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: mask hygiene verified. The app cannot grade blends — direct mask view judges.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe Photoshop. Check sky gradient for banding at final size. Add subtle noise layer if needed. Self-check: gradient smooth without steps. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: banding controlled; noise invisible as texture. Judge at export size.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe Photoshop. Back up master. Self-check: Blend If settings editable in backup. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: backup verified; blends reversible.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Blend If blends based on:",
      "choices": [
        "Brightness values of layers",
        "File names",
        "Font choices",
        "Print size"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Luminance governs blending. (b) is wrong: names organize. (c) is wrong: type is separate. (d) is wrong: size is setup."
    },
    {
      "q": "Splitting Blend If sliders creates:",
      "choices": [
        "Hard cutoffs",
        "New layers",
        "Gradual transitions between values",
        "Selections"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Split ranges feather blends. (a) is wrong: unsplit sliders cutoff. (b) is wrong: layers persist. (d) is wrong: selections fence edits."
    },
    {
      "q": "Gradient masks suit skies because they:",
      "choices": [
        "Delete pixels",
        "Fade effects across distance naturally",
        "Set profiles",
        "License images"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Distance fades match horizons. (a) is wrong: masks hide reversibly. (c) is wrong: profiles are color. (d) is wrong: rights are legal."
    },
    {
      "q": "Banding in gradients is reduced by:",
      "choices": [
        "Stronger compression",
        "Sharpening heavily",
        "Flattening",
        "Subtle noise or higher bit depth work"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Noise breaks visible steps. (a) is wrong: compression worsens banding. (b) is wrong: sharpening highlights steps. (c) is wrong: flattening bakes bands."
    },
    {
      "q": "Alt-clicking mask thumbnails helps by:",
      "choices": [
        "Deleting masks",
        "Setting opacity",
        "Viewing masks directly for flaws",
        "Exporting files"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Direct view reveals holes. (a) is wrong: masks persist. (b) is wrong: opacity is separate. (d) is wrong: exports are deliverables."
    },
    {
      "q": "Clipping adjustments to subjects prevents:",
      "choices": [
        "Backgrounds changing with subject corrections",
        "All color shifts",
        "Mask painting",
        "Layer naming"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Scope stays local. (b) is wrong: subjects still shift. (c) is wrong: masks remain paintable. (d) is wrong: naming is organizational."
    },
    {
      "q": "Mask halos often need:",
      "choices": [
        "Stronger adjustments",
        "More layers",
        "JPEG exports",
        "Feathering, contraction, or reduced intensity"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Edge tuning fixes fringes. (a) is wrong: strength worsens halos. (b) is wrong: layers alone do not fix edges. (c) is wrong: exports bake flaws."
    },
    {
      "q": "This Layer Blend If controls:",
      "choices": [
        "Underlying brightness",
        "Current layer brightness visibility",
        "Print margins",
        "Alt text"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Sliders reference own values. (a) is wrong: Underlying controls below. (c) is wrong: margins are layout. (d) is wrong: alt text is publishing."
    }
  ],
  "studyGuide": "\n<h3>Module 2 — Advanced Masks & Blend If: Quick Reference</h3>\n<p><strong>Core idea:</strong> Combine luminance blending with painted masks for seamless local control.</p>\n<p><strong>Key terms:</strong> Blend If · This Layer · Underlying Layer · Split slider · Gradient mask · Banding · Clipping mask · Mask density.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Split sliders for gradual Blend If.</li>\n<li>Inspect masks directly.</li>\n<li>Match mask softness to image sharpness.</li>\n</ul>\n<p><strong>Watch out:</strong> Sloppy masks cannot be fixed by stronger settings; clean masks first.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking, then open the Adobe app and repeat the module's hands-on steps on a practice copy. The app cannot grade your creative file — use the assignment checklists to judge it yourself. If you can do both, you have this module.</p>\n"
};
