// ado106 - Module 5: Color, Detail & Lens Corrections
module.exports = {
  "number": 5,
  "slug": "color-and-detail",
  "title": "Color, Detail & Lens Corrections",
  "estTime": "3–4 hours",
  "objectives": [
    "Use HSL/Color controls to adjust individual color ranges.",
    "Apply color grading (split toning) for deliberate looks.",
    "Sharpen with masking and reduce noise without plastic skin.",
    "Enable lens corrections and fix perspective with Transform.",
    "Finish a photo with color, detail, and geometry corrections and export it."
  ],
  "sections": [
    {
      "heading": "HSL: Steering Individual Colors",
      "html": "<p>HSL controls adjust Hue, Saturation, and Luminance per color range (reds, oranges, yellows, greens, aquas, blues, purples, magentas). Darken a blue sky without touching skin; desaturate distracting greens; shift yellow foliage toward orange. Targeted color beats global Saturation, which moves everything including skin.</p>\n<p>Use the targeted adjustment tool: drag directly on the sky or foliage and Lightroom moves the matching sliders. Watch skin tones while shifting oranges and reds — small moves preserve believability.</p>\n"
    },
    {
      "heading": "Color Grading: Tinting Shadows and Highlights",
      "html": "<p>Color grading (formerly split toning) tints shadows, midtones, and highlights separately — warm highlights with cool shadows is a classic cinematic pairing. It is a look tool, applied after correction: first make the photo accurate, then make it expressive. Grading a badly white-balanced photo bakes the cast into the look.</p>\n<p>Start subtle: low saturation values in shadows and highlights. Strong grades date quickly and fight skin tones. Save successful grades as presets (Module 7) so a series shares one look.</p>\n"
    },
    {
      "heading": "Sharpening and Noise: The Detail Panel",
      "html": "<p>Sharpening enhances edge contrast; it cannot fix missed focus. Amount sets strength, Radius sets edge width, Detail protects fine texture, and Masking (hold Alt/Option while dragging) limits sharpening to edges so skies and skin stay smooth. Judge sharpening at 100% zoom only.</p>\n<p>Noise reduction trades detail for smoothness: Luminance smooths grain but can plasticize skin; Color removes color speckles with fewer side effects. High-ISO photos need both, applied moderately. Sharpen after noise reduction decisions, since sharpening amplifies noise.</p>\n"
    },
    {
      "heading": "Lens Corrections and Transform",
      "html": "<p>Lens Corrections removes distortion, vignetting, and chromatic aberration (color fringes on high-contrast edges) using camera/lens profiles. Enable profile corrections on import for architectural and product work where straight lines must stay straight.</p>\n<p>Transform fixes perspective: converging verticals on buildings, tilted horizons beyond crop. Guided Upright lets you draw lines that should be vertical or horizontal. Perspective fixes crop edges, so shoot slightly wide when buildings matter.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Use HSL/Color controls to adjust individual color ranges.</li>\n<li>Apply color grading (split toning) for deliberate looks.</li>\n<li>Sharpen with masking and reduce noise without plastic skin.</li>\n<li>Enable lens corrections and fix perspective with Transform.</li>\n<li>Finish a photo with color, detail, and geometry corrections and export it.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> Global Saturation for a sky problem, wrecking skin. Use HSL per-color controls.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Sharpening at fit-to-screen zoom. Judge detail only at 100%.</div>\n<p><strong>Ready-to-Work link:</strong> If the sky deepens while skin stays natural, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "HSL",
      "def": "Hue, Saturation, Luminance controls per color range."
    },
    {
      "term": "Color grading",
      "def": "Tinting shadows, midtones, and highlights separately for a look."
    },
    {
      "term": "Sharpening Masking",
      "def": "Limiting sharpening to edges so smooth areas stay clean."
    },
    {
      "term": "Noise reduction",
      "def": "Smoothing grain (Luminance) and color speckles (Color) at some detail cost."
    },
    {
      "term": "Chromatic aberration",
      "def": "Color fringing on high-contrast edges, removed by lens corrections."
    },
    {
      "term": "Lens profile",
      "def": "Correction data for a specific lens's distortion and vignetting."
    },
    {
      "term": "Vignetting",
      "def": "Darkened corners from lens falloff; correctable or added creatively."
    },
    {
      "term": "Transform / Upright",
      "def": "Perspective correction straightening converging lines."
    },
    {
      "term": "Targeted adjustment tool",
      "def": "Dragging on the image to move matching HSL/curve sliders."
    },
    {
      "term": "Split toning",
      "def": "Older name for color grading shadows and highlights."
    },
    {
      "term": "100% zoom",
      "def": "Viewing pixels 1:1, required for judging sharpening and noise."
    },
    {
      "term": "Plastic skin",
      "def": "Over-smoothed skin from excessive noise reduction."
    }
  ],
  "video": {
    "title": "If You DON'T KNOW What You're Doing in Lightroom, WATCH THIS!",
    "embedUrl": "https://www.youtube.com/embed/kC2D83vUxiM",
    "note": "A fast full-edit workflow including color and presence moves. Apply its order — tone first, then color — to your assignment photo.",
    "more": [
      {
        "title": "THE BEST Lightroom Develop Module Tutorial For Beginners - Complete Guide",
        "embedUrl": "https://www.youtube.com/embed/UiHSQArfoNk",
        "url": "https://www.youtube.com/watch?v=UiHSQArfoNk",
        "note": "Complete Develop guide for HSL, grading, and detail panels."
      },
      {
        "title": "Color Correction in Photoshop - Day 20",
        "embedUrl": "https://www.youtube.com/embed/QE0vOrgDSHY",
        "url": "https://www.youtube.com/watch?v=QE0vOrgDSHY",
        "note": "Photoshop color correction concepts that transfer to Lightroom color work."
      },
      {
        "title": "Levels vs Curves in Photoshop - Day 7",
        "embedUrl": "https://www.youtube.com/embed/iS7ijvctMoA",
        "url": "https://www.youtube.com/watch?v=iS7ijvctMoA",
        "note": "Levels vs Curves compared — useful for tone-curve judgment."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In Lightroom Classic, open a photo with a prominent sky or foliage. Use HSL to darken/desaturate that color range with the targeted adjustment tool, leaving skin and neutrals unchanged.</p>",
      "solution": "<p><strong>Rubric:</strong> The target color changed deliberately; skin tones and whites remain natural in Before/After comparison.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Add subtle color grading: warm highlights, cool shadows, low saturation. Toggle Before/After and reduce until the grade is felt more than seen.</p>",
      "solution": "<p><strong>Rubric:</strong> The graded version has a coherent mood without colored skin or tinted whites that look like errors.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> At 100% zoom, apply sharpening (Amount ~60, Masking held with Alt/Option to protect smooth areas) and noise reduction if the photo is grainy. Compare masked vs unmasked sharpening on sky/skin.</p>",
      "solution": "<p><strong>Rubric:</strong> Edges are crisp; skies and skin show no sharpening grit; noise is reduced without plastic skin.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Enable Lens Corrections profile corrections and Remove Chromatic Aberration. On a building photo, apply Guided Upright with two vertical guides.</p>",
      "solution": "<p><strong>Rubric:</strong> Color fringes are gone at 200% on contrast edges; building verticals stand straight without excessive cropping loss.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Export the finished photo as color-detail.jpg (sRGB, quality 90, full resolution). Open it outside Lightroom and inspect at 100%.</p>",
      "solution": "<p><strong>Rubric:</strong> The export matches the Develop preview; detail holds at 100% with no artifacts. Self-check; the app cannot grade photos.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Save your color grading + HSL moves as a preset named My Look (check only Color Grading and HSL/Color). Apply it to a second photo and adjust exposure to fit.</p>",
      "solution": "<p><strong>Rubric:</strong> The second photo shares the look after exposure adjustment; the preset did not overwrite its crop or white balance.</p>"
    }
  ],
  "quiz": [
    {
      "q": "To deepen a blue sky without affecting skin, use:",
      "choices": [
        "HSL blue Luminance/Saturation controls",
        "Global Saturation",
        "Exposure",
        "Noise reduction"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Per-color HSL isolates the sky. (b) moves skin too. (c) and (d) do other jobs."
    },
    {
      "q": "Color grading should be applied:",
      "choices": [
        "Before white balance",
        "Instead of exposure",
        "After correction, as a deliberate look",
        "Only to JPEGs"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Correct first, then express. (a) bakes in casts. (b) and (d) are false."
    },
    {
      "q": "Sharpening Masking protects:",
      "choices": [
        "Edges",
        "Smooth areas like sky and skin from sharpening grit",
        "Shadows only",
        "Exports"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Masking confines sharpening to edges. (a) reverses it. (c) and (d) are false."
    },
    {
      "q": "Sharpening must be judged at:",
      "choices": [
        "Fit-to-screen",
        "Thumbnail size",
        "Print preview only",
        "100% zoom (1:1 pixels)"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Only 1:1 shows true detail effects. (a) and (b) hide artifacts. (c) is for output checks."
    },
    {
      "q": "Excess Luminance noise reduction causes:",
      "choices": [
        "Sharper detail",
        "Better color",
        "Plastic, waxy skin",
        "Larger files"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Over-smoothing destroys skin texture. (a), (b), and (d) are false."
    },
    {
      "q": "Chromatic aberration appears as:",
      "choices": [
        "Color fringes on high-contrast edges",
        "Dark corners",
        "Grain",
        "Tilted horizons"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Fringing is the lens artifact lens corrections remove. (b) is vignetting. (c) is noise. (d) is geometry."
    },
    {
      "q": "Guided Upright fixes:",
      "choices": [
        "White balance",
        "Noise",
        "Saturation",
        "Converging verticals via user-drawn guides"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Guides define true verticals/horizontals. (a), (b), and (c) are other panels."
    },
    {
      "q": "Sharpening cannot fix:",
      "choices": [
        "Soft edges from capture",
        "Missed focus",
        "Low contrast",
        "Haze"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Focus errors lack detail to enhance. (a), (c), and (d) respond to editing."
    }
  ],
  "studyGuide": "\n<h3>Module 5 — Color and Detail: Quick Reference</h3>\n<p><strong>Core idea:</strong> Per-color HSL, subtle grading, masked sharpening at 100%, and lens corrections finish the edit.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>HSL steers single colors; protect skin while shifting oranges/reds.</li>\n<li>Grade after correction; keep saturation low.</li>\n<li>Sharpen with Masking; judge only at 100% zoom.</li>\n<li>Noise reduction trades detail for smoothness — stop before plastic skin.</li>\n<li>Enable lens profiles; Guided Upright straightens buildings.</li>\n</ul>\n<p><strong>Watch out:</strong> Global saturation and fit-to-screen sharpening judgments.</p>\n<p><strong>Self-check:</strong> Finish one photo through HSL, grading, detail, and lens corrections; export color-detail.jpg.</p>\n"
};
