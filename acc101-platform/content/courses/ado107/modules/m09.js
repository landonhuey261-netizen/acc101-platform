// ado107 - Module 9: Color Basics with Lumetri
module.exports = {
  "number": 9,
  "slug": "color-basics",
  "title": "Color Basics with Lumetri",
  "estTime": "3–4 hours",
  "objectives": [
    "Correct exposure and white balance with Lumetri Basic Correction.",
    "Read waveform and vectorscope displays for objective color decisions.",
    "Match shots within a scene for consistent color.",
    "Apply looks (LUTs/Creative) after correction, not instead of it.",
    "Color-correct a multi-shot piece and export before/after proof."
  ],
  "sections": [
    {
      "heading": "Correction Before Looks",
      "html": "<p>Lumetri Color workflow: Basic Correction first (white balance, exposure, contrast), then Creative looks. Correction makes footage accurate; looks make it stylistic. Applying a film LUT to uncorrected footage bakes errors into the style. Temperature/Tint fix white balance; Exposure/Contrast/Highlights/Shadows/Whites/Blacks set tonal range.</p>\n<p>Use the eyedropper on a neutral object (white shirt, gray card) for white balance, then verify skin tones look natural. Correct the hero shot, then match others to it.</p>\n"
    },
    {
      "heading": "Scopes: Objective Color",
      "html": "<p>Waveform shows brightness distribution: highlights should approach but not clip at 100 IRE (unless specular), blacks near 0 without crushing detail. Vectorscope shows hue/saturation; skin tones cluster along the skin-tone line regardless of ethnicity. Scopes tell truth when monitors and rooms lie.</p>\n<p>Compare scopes shot to shot: matched waveforms mean matched exposure. Check scopes before trusting eyes, especially on uncalibrated laptop screens in bright rooms.</p>\n"
    },
    {
      "heading": "Matching Shots",
      "html": "<p>Scenes cut between angles shot minutes apart under shifting light. Match exposure and white balance so cuts do not jump. Lumetri's Comparison View shows reference and current frames side by side; Color Wheels refine shadows/midtones/highlights tints. Copy/paste Lumetri attributes (Paste Attributes) as starting points, then refine per shot.</p>\n<p>Saturation and Vibrance: Vibrance protects skin tones while boosting muted colors; Saturation raises everything and can make skin garish. Prefer Vibrance for people footage.</p>\n"
    },
    {
      "heading": "Looks and LUTs Honestly",
      "html": "<p>Creative LUTs (look-up tables) remap colors toward filmic or stylized palettes. Intensity slider blends the look; full-strength LUTs often crush shadows and shift skin. Apply after correction, dial intensity to taste, and re-check scopes and skin tones.</p>\n<p>Color management: most online delivery is Rec.709. Shoot and edit in Rec.709 unless you have a deliberate HDR workflow (Premiere II covers delivery color). Consistency beats exotic color spaces for online work.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Correct exposure and white balance with Lumetri Basic Correction.</li>\n<li>Read waveform and vectorscope displays for objective color decisions.</li>\n<li>Match shots within a scene for consistent color.</li>\n<li>Apply looks (LUTs/Creative) after correction, not instead of it.</li>\n<li>Color-correct a multi-shot piece and export before/after proof.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> LUTs on uncorrected footage. Correct first, style second, re-check skin tones.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Judging color on a bright laptop in sunlight. Scopes and dim rooms decide.</div>\n<p><strong>Ready-to-Work link:</strong> If cuts between angles no longer jump in brightness or color, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Lumetri Color",
      "def": "Premiere's color correction and grading panel."
    },
    {
      "term": "White balance",
      "def": "Neutralizing color casts so whites render white (Temperature/Tint)."
    },
    {
      "term": "Waveform",
      "def": "Scope showing brightness distribution across the frame."
    },
    {
      "term": "Vectorscope",
      "def": "Scope showing hue and saturation; skin tones follow its skin-tone line."
    },
    {
      "term": "LUT (look-up table)",
      "def": "A color remapping preset for looks."
    },
    {
      "term": "Vibrance",
      "def": "Saturation boost protecting skin tones."
    },
    {
      "term": "Comparison View",
      "def": "Side-by-side reference/current frames for shot matching."
    },
    {
      "term": "Paste Attributes",
      "def": "Copying effects (including Lumetri) between clips."
    },
    {
      "term": "Rec.709",
      "def": "The standard color space for online/HD delivery."
    },
    {
      "term": "Clipping (video)",
      "def": "Highlights or shadows crushed to pure white/black losing detail."
    },
    {
      "term": "Color Wheels",
      "def": "Controls tinting shadows, midtones, and highlights."
    },
    {
      "term": "Hero shot",
      "def": "The reference shot others are matched to."
    }
  ],
  "video": {
    "title": "How To Color Correct Like A PRO! | Learn Premiere Pro 2021 in 10 minutes",
    "embedUrl": "https://www.youtube.com/embed/PaYUbnjw8sU",
    "note": "Color grading tutorial with Lumetri scopes. Correct your multi-shot piece alongside it, scopes open.",
    "more": [
      {
        "title": "How to Color Correct Your Video in Adobe Premiere Pro",
        "embedUrl": "https://www.youtube.com/embed/2F-9xMmzr-8",
        "url": "https://www.youtube.com/watch?v=2F-9xMmzr-8",
        "note": "Pro color grading workflow in Premiere."
      },
      {
        "title": "Colour Correction in Adobe Premiere Pro",
        "embedUrl": "https://www.youtube.com/embed/jH-srCH8VWc",
        "url": "https://www.youtube.com/watch?v=jH-srCH8VWc",
        "note": "Color correction and grading with LUTs step by step."
      },
      {
        "title": "Easy Sky Replacement Adobe Premiere Pro Tutorial",
        "embedUrl": "https://www.youtube.com/embed/NgeTKqdw8Wk",
        "url": "https://www.youtube.com/watch?v=NgeTKqdw8Wk",
        "note": "Correcting exposure mistakes in Premiere."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In Premiere Pro, open the Color workspace on effects-60. Pick the hero shot; fix white balance with the eyedropper on a neutral object and set exposure so waveform highlights approach 100 without clipping.</p>",
      "solution": "<p><strong>Rubric:</strong> Whites look white; waveform shows controlled highlights; skin tones sit near the vectorscope skin-tone line.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Match the other shots to the hero using Comparison View: adjust exposure and temperature until cuts stop jumping.</p>",
      "solution": "<p><strong>Rubric:</strong> Waveforms align shot to shot; playback shows no brightness/color jumps at cuts.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Add Vibrance +15 (not Saturation) and verify skin tones stay natural. Note the difference if you test Saturation.</p>",
      "solution": "<p><strong>Rubric:</strong> Colors gain life; skin does not turn orange or garish.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Apply a Creative look/LUT at reduced intensity (about 50%). Re-check scopes and skin tones; adjust if shadows crush.</p>",
      "solution": "<p><strong>Rubric:</strong> The look is present but skin and shadow detail survive; intensity choice is deliberate.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Export color-60.mp4 plus a before/after proof: export one frame before correction (disable Lumetri) and after as JPGs.</p>",
      "solution": "<p><strong>Rubric:</strong> Before/after frames show correction clearly; the video export matches the after frame.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Watch color-60.mp4 on your phone in normal light. Fix any shot that still jumps and re-export v2.</p>",
      "solution": "<p><strong>Rubric:</strong> Phone viewing confirms matched shots. Self-check; the app cannot grade color taste.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Correct workflow order is:",
      "choices": [
        "Correction (white balance/exposure) then Creative looks",
        "LUT then correction",
        "Saturation then white balance",
        "Export then correct"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Accuracy before style. (b) bakes errors in. (c) and (d) disorder the pipeline."
    },
    {
      "q": "Waveform highlights clipping at 100 IRE mean:",
      "choices": [
        "Perfect exposure",
        "Good skin tones",
        "Detail crushed to white; pull highlights down",
        "Loud audio"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Clipping loses detail. (a), (b), and (d) misread scopes."
    },
    {
      "q": "Skin tones on the vectorscope cluster:",
      "choices": [
        "Randomly",
        "Along the skin-tone line across ethnicities",
        "At center always",
        "Outside the graticule"
      ],
      "answer": 1,
      "explanation": "Correct: (b). The skin-tone line is the reference. (a), (c), and (d) are false."
    },
    {
      "q": "Vibrance is preferred over Saturation for people because it:",
      "choices": [
        "Is stronger",
        "Adds contrast",
        "Fixes white balance",
        "Protects skin tones while boosting muted colors"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Skin protection distinguishes Vibrance. (a), (b), and (c) are false."
    },
    {
      "q": "Shot matching uses Comparison View to:",
      "choices": [
        "Add titles",
        "Sync audio",
        "Compare reference and current frames side by side",
        "Export faster"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Side-by-side matching. (a), (b), and (d) are other tasks."
    },
    {
      "q": "Full-strength LUTs often:",
      "choices": [
        "Crush shadows and shift skin tones; blend intensity",
        "Improve skin",
        "Fix exposure",
        "Add captions"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Intensity blending protects detail. (b), (c), and (d) are false."
    },
    {
      "q": "Rec.709 is:",
      "choices": [
        "A frame rate",
        "A codec",
        "An audio format",
        "The standard color space for online delivery"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Rec.709 is the HD/online color standard. (a), (b), and (c) misclassify it."
    },
    {
      "q": "White balance eyedropper should click:",
      "choices": [
        "Skin",
        "A neutral white/gray object",
        "The sky",
        "Black clothing"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Neutrals define white balance. (a), (c), and (d) skew results."
    }
  ],
  "studyGuide": "\n<h3>Module 9 — Color Basics: Quick Reference</h3>\n<p><strong>Core idea:</strong> Correct with scopes, match shots, then style at blended intensity.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>White balance and exposure first; looks second.</li>\n<li>Waveform for brightness; vectorscope skin-tone line for people.</li>\n<li>Match to a hero shot with Comparison View.</li>\n<li>Vibrance over Saturation for skin safety.</li>\n<li>Rec.709 for online delivery consistency.</li>\n</ul>\n<p><strong>Watch out:</strong> LUTs on uncorrected footage judged on bright laptops.</p>\n<p><strong>Self-check:</strong> Deliver color-60 v2 with before/after proof frames.</p>\n"
};
