// ado102 - Module 7: Light & Color Adjustments
module.exports = {
  "number": 7,
  "slug": "light-color-adjustments",
  "title": "Light & Color Adjustments",
  "estTime": "3–4 hours",
  "objectives": [
    "Read histograms to judge exposure and contrast.",
    "Use Levels and Curves adjustment layers correctly.",
    "Correct white balance and color casts.",
    "Control saturation with Vibrance for natural skin.",
    "Apply local adjustments through masks."
  ],
  "sections": [
    {
      "heading": "Histograms Tell Truth",
      "html": "<p>Histograms graph pixel brightness from black to white. Data piled at edges signals clipped shadows or highlights losing detail. Gaps and spikes reveal contrast problems. Monitors deceive; histograms measure. Check histograms before and after adjustments to avoid destroying detail.</p>\n<p>Exposure shifts overall brightness. Contrast spreads darks and lights apart. Adjust black and white points first to establish full range without clipping important detail. Protect highlight texture in skies and skin.</p>"
    },
    {
      "heading": "Levels and Curves",
      "html": "<p>Levels sets black, white, and midtone points with sliders. Curves graphs input to output brightness for precise control: S-curves add contrast, lifted shadows soften mood. Both belong on adjustment layers for reversible editing. Small moves beat extreme bends.</p>\n<p>Work in order: exposure, contrast, then color. Curves per channel correct color casts: reduce excess channel in highlights or shadows. Toggle adjustments to compare; eyes adapt quickly and overcorrection creeps in.</p>"
    },
    {
      "heading": "White Balance and Casts",
      "html": "<p>Color casts tint photos from lighting: yellow indoors, blue in shade. Neutralize by balancing channels so grays become gray. Camera Raw white balance fixes casts globally before Photoshop work. Skin tones reveal casts clearly; correct until skin looks natural, not orange or green.</p>\n<p>Mixed lighting needs local correction through masks. Window light and tungsten lamps in one scene cannot share one global balance. Mask adjustments per area for believable results.</p>"
    },
    {
      "heading": "Saturation and Vibrance",
      "html": "<p>Saturation intensifies all colors equally and quickly makes skin orange. Vibrance boosts muted colors more while protecting saturated areas and skin. Prefer Vibrance for portraits, Saturation sparingly for graphics. Hue shifts change color families for creative effects; use deliberately.</p>\n<p>Check saturation at normal size and in print proofs. Screens exaggerate vividness. Slightly muted final exports often print more naturally than electric screen versions.</p>"
    },
    {
      "heading": "Local Adjustments",
      "html": "<p>Masks localize adjustments: brighten faces, darken skies, warm subjects. Paint adjustment masks with soft brushes at moderate opacity for gradual transitions. Local work separates professional edits from global filters. Keep each adjustment purposeful and named.</p>\n<p>End by comparing before and after at fit view. Improvements should clarify subjects without halos or banding. Save layered masters so color decisions remain revisable for print versus screen.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Histogram",
      "def": "Graph of pixel brightness distribution."
    },
    {
      "term": "Exposure",
      "def": "Overall brightness from light captured or adjusted."
    },
    {
      "term": "Contrast",
      "def": "Difference between darkest and brightest tones."
    },
    {
      "term": "Levels",
      "def": "Adjustment setting black, white, midtone points."
    },
    {
      "term": "Curves",
      "def": "Graph adjustment for precise tonal control."
    },
    {
      "term": "Color cast",
      "def": "Unwanted overall tint from lighting."
    },
    {
      "term": "White balance",
      "def": "Correction making neutrals appear neutral."
    },
    {
      "term": "Vibrance",
      "def": "Gentle saturation protecting skin tones."
    },
    {
      "term": "Saturation",
      "def": "Color intensity."
    },
    {
      "term": "Clipping",
      "def": "Loss of detail at black or white extremes."
    }
  ],
  "video": {
    "title": "Levels vs Curves in Photoshop - Day 7",
    "embedUrl": "https://www.youtube.com/embed/iS7ijvctMoA",
    "note": "Watch Levels versus Curves choices, then correct your photo with adjustment layers.",
    "more": [
      {
        "title": "How to Use Levels & Curves in Photoshop | Day 6",
        "embedUrl": "https://www.youtube.com/embed/dvbnPi52GX0",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      },
      {
        "title": "Color Correction in Photoshop - Day 20",
        "embedUrl": "https://www.youtube.com/embed/QE0vOrgDSHY",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      },
      {
        "title": "Correct Exposure in Photoshop - Day 22",
        "embedUrl": "https://www.youtube.com/embed/ja6An971IRA",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Photoshop. Open master. Add Levels adjustment layer and set black/white points without clipping skin highlights. Save. Self-check: histogram shows full range without edge piles on subject.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: contrast improved; detail preserved. Back off sliders if clipping appears.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe Photoshop. Add Curves adjustment with gentle S-curve. Export edited-photo-v06.jpg. Self-check: contrast rises without harsh shadows.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: curve is subtle; skin remains natural. Toggle to compare.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe Photoshop. Correct color cast with Curves channel adjustment or Color Balance layer. Self-check: neutral grays look gray, skin looks natural. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: cast removed; no orange/green skin remains. Mask locally if lighting is mixed.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe Photoshop. Raise Vibrance moderately, leave Saturation near zero. Self-check: colors enrich without orange skin. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: vibrance preferred; skin protected. Reduce if colors glow.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe Photoshop. Mask a Brightness adjustment to brighten subject only. Save and export. Self-check: background unchanged, no halo at edges.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: local work succeeds; edges soft. The app cannot grade color — histogram and toggle tests judge.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe Photoshop. Back up master. Self-check: adjustment layers editable in backup. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: backup verified; settings revisable.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Histogram data piled at right edge signals:",
      "choices": [
        "Clipped highlights losing detail",
        "Perfect exposure",
        "Low saturation",
        "Wrong format"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Edge piles mean blown whites. (b) is wrong: clipping loses detail. (c) is wrong: saturation is color intensity. (d) is wrong: format is separate."
    },
    {
      "q": "Curves S-shape mainly:",
      "choices": [
        "Removes color",
        "Crops images",
        "Adds contrast",
        "Adds layers"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Steeper midtones spread tones. (a) is wrong: channels shift color separately. (b) is wrong: crop trims edges. (d) is wrong: layers are structural."
    },
    {
      "q": "Vibrance beats Saturation for portraits because it:",
      "choices": [
        "Removes skin color",
        "Protects skin while boosting muted colors",
        "Increases resolution",
        "Flattens files"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Gentle boosting preserves faces. (a) is wrong: vibrance enriches. (c) is wrong: pixels unchanged in count. (d) is wrong: layers persist."
    },
    {
      "q": "Yellow indoor tint is corrected by:",
      "choices": [
        "Adding saturation",
        "Cropping",
        "Sharpening",
        "White balance/channel balancing toward neutral"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Neutralizing removes casts. (a) is wrong: saturation intensifies tint. (b) is wrong: crop trims edges. (c) is wrong: sharpening affects detail."
    },
    {
      "q": "Adjustment layers for color preserve:",
      "choices": [
        "File size",
        "Print bleed",
        "Revisability without baking pixels",
        "Licenses"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Settings remain editable. (a) is wrong: size is secondary. (b) is wrong: bleed is print setup. (d) is wrong: rights are legal."
    },
    {
      "q": "Mixed lighting needs masked adjustments because:",
      "choices": [
        "Different areas need different corrections",
        "Global balance fits all areas",
        "Masks increase PPI",
        "Curves fail globally"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Local light varies. (b) is wrong: one balance cannot fit both. (c) is wrong: PPI is sizing. (d) is wrong: curves work with masks."
    },
    {
      "q": "Clipping shadows means:",
      "choices": [
        "Colors saturate",
        "Edges sharpen",
        "Layers merge",
        "Dark detail crushes to black"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Shadow detail is lost. (a) is wrong: saturation is intensity. (b) is wrong: sharpening is detail. (c) is wrong: layers persist."
    },
    {
      "q": "Toggling adjustments during work prevents:",
      "choices": [
        "Saving",
        "Eye adaptation overcorrection",
        "Mask painting",
        "Exporting"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Comparisons reset judgment. (a) is wrong: saving remains needed. (c) is wrong: masks remain paintable. (d) is wrong: exports follow approval."
    }
  ],
  "studyGuide": "\n<h3>Module 7 — Light & Color Adjustments: Quick Reference</h3>\n<p><strong>Core idea:</strong> Measure with histograms, adjust reversibly, and localize color work with masks.</p>\n<p><strong>Key terms:</strong> Histogram · Exposure · Contrast · Levels · Curves · Color cast · White balance · Vibrance.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Protect highlight and shadow detail.</li>\n<li>Vibrance before Saturation.</li>\n<li>Correct casts until neutrals are neutral.</li>\n</ul>\n<p><strong>Watch out:</strong> Eyes adapt; toggle adjustments and trust histograms.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking, then open the Adobe app and repeat the module's hands-on steps on a practice copy. The app cannot grade your creative file — use the assignment checklists to judge it yourself. If you can do both, you have this module.</p>\n"
};
