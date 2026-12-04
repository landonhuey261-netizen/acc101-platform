// ado108 - Module 1: Advanced Color and Scopes
module.exports = {
  "number": 1,
  "slug": "advanced-color-scopes",
  "title": "Advanced Color and Scopes",
  "estTime": "4–5 hours",
  "objectives": [
    "Read waveform, vectorscope, RGB parade, and histogram scopes fluently.",
    "Set black/white points and balance color with wheels and curves.",
    "Use HSL Secondary to isolate and adjust specific colors.",
    "Correct skin tones to the vectorscope skin-tone line.",
    "Deliver a scope-verified color correction with before/after proof."
  ],
  "sections": [
    {
      "heading": "Four Scopes, Four Truths",
      "html": "<p>Waveform shows brightness (luma) distribution. RGB Parade shows red/green/blue channels separately — channel imbalance reveals color casts. Vectorscope shows hue and saturation. Histogram shows tonal distribution shape. Professionals read scopes before trusting eyes because monitors, rooms, and adaptation lie.</p>\n<p>Set black and white points with waveform: shadows near 0 without crushing detail, highlights near 100 without clipping (specular glints excepted). RGB Parade: neutral objects show equal R/G/B levels; unequal channels name the cast to fix.</p>\n"
    },
    {
      "heading": "Wheels and Curves",
      "html": "<p>Color Wheels adjust shadows, midtones, and highlights independently — warming highlights while cooling shadows creates depth. Curves (RGB and Hue vs Sat/Lum) give surgical control: Hue vs Saturation tames one color family; Hue vs Hue shifts it. Small moves, checked on scopes, beat dramatic sliders.</p>\n<p>Order of operations: exposure and white balance first (Basic Correction), then wheels/curves refinement, then secondary isolation, then looks. Each stage verified on scopes before the next begins.</p>\n"
    },
    {
      "heading": "HSL Secondary Isolation",
      "html": "<p>HSL Secondary selects a color range (a red jacket, a blue sky) and adjusts only it: shift hue, desaturate, brighten. Refine selection with Denoise and Blur sliders to avoid crunchy edges. Secondary work fixes problems global correction cannot: one oversaturated product color, one distracting sign.</p>\n<p>Isolate conservatively: selections that include skin tones corrupt faces. Check the mask view (gray/color toggle) before adjusting, and feather edges so corrections blend invisibly.</p>\n"
    },
    {
      "heading": "Skin Tones as Reference",
      "html": "<p>Skin tones across ethnicities fall along the vectorscope skin-tone line when white balance is correct — hue angle is consistent, brightness and saturation vary. Grade faces to the line first; audiences forgive stylized backgrounds, never green faces. Saturation on skin stays moderate; oversaturated skin reads as sunburn or illness.</p>\n<p>Monitor calibration matters: uncalibrated screens mislead color decisions. Scopes are calibration-independent — another reason scope-verified work travels safely to client screens.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Read waveform, vectorscope, RGB parade, and histogram scopes fluently.</li>\n<li>Set black/white points and balance color with wheels and curves.</li>\n<li>Use HSL Secondary to isolate and adjust specific colors.</li>\n<li>Correct skin tones to the vectorscope skin-tone line.</li>\n<li>Deliver a scope-verified color correction with before/after proof.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> Grading by eye on a bright uncalibrated laptop. Scopes decide; eyes confirm.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> HSL selections including skin. Check mask views before adjusting.</div>\n<p><strong>Ready-to-Work link:</strong> If your scopes prove neutral whites and on-line skin tones, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "RGB Parade",
      "def": "Scope showing red, green, blue channel levels separately."
    },
    {
      "term": "Histogram",
      "def": "Scope showing tonal distribution shape."
    },
    {
      "term": "Color Wheels",
      "def": "Controls tinting shadows, midtones, highlights independently."
    },
    {
      "term": "Curves",
      "def": "Graph controls mapping input to output brightness/color."
    },
    {
      "term": "HSL Secondary",
      "def": "Selecting a hue/saturation/luma range for isolated adjustment."
    },
    {
      "term": "Skin-tone line",
      "def": "Vectorscope reference line where skin hues cluster."
    },
    {
      "term": "Black/white points",
      "def": "Darkest/brightest meaningful levels set near 0/100 IRE."
    },
    {
      "term": "Color cast",
      "def": "Unwanted overall tint from lighting or white-balance error."
    },
    {
      "term": "Mask view",
      "def": "Preview showing which pixels an HSL selection includes."
    },
    {
      "term": "Feather",
      "def": "Softening selection edges so corrections blend."
    },
    {
      "term": "Specular highlight",
      "def": "Mirror-like glints allowed to clip legitimately."
    },
    {
      "term": "Monitor calibration",
      "def": "Adjusting displays to a known standard for trustworthy color."
    }
  ],
  "video": {
    "title": "How to Color Correct Your Video in Adobe Premiere Pro",
    "embedUrl": "https://www.youtube.com/embed/2F-9xMmzr-8",
    "note": "Pro color grading workflow with scopes. Correct your scene alongside it, scopes open throughout.",
    "more": [
      {
        "title": "Premiere Pro Color Grading Crash Course",
        "embedUrl": "https://www.youtube.com/embed/zmLtxmVDz6g",
        "url": "https://www.youtube.com/watch?v=zmLtxmVDz6g",
        "note": "Shot matching techniques for consistent scenes."
      },
      {
        "title": "Colour Correction in Adobe Premiere Pro",
        "embedUrl": "https://www.youtube.com/embed/jH-srCH8VWc",
        "url": "https://www.youtube.com/watch?v=jH-srCH8VWc",
        "note": "Color correction and grading with LUTs."
      },
      {
        "title": "How To Color Correct Like A PRO! | Learn Premiere Pro 2021 in 10 minutes",
        "embedUrl": "https://www.youtube.com/embed/PaYUbnjw8sU",
        "url": "https://www.youtube.com/watch?v=PaYUbnjw8sU",
        "note": "Lumetri grading fundamentals review."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In Premiere Pro's Color workspace, open Waveform, RGB Parade, and Vectorscope on a three-shot scene. Record each shot's black/white points and any channel imbalance.</p>",
      "solution": "<p><strong>Rubric:</strong> Your notes name numeric scope readings per shot, not impressions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Correct the hero shot: set black/white points on the waveform, neutralize casts until RGB Parade channels balance on a neutral object.</p>",
      "solution": "<p><strong>Rubric:</strong> Neutrals show balanced channels; highlights approach 100 without clipping; shadows hold detail.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Check skin tones on the vectorscope. Adjust temperature/tint and saturation until skin clusters on the skin-tone line.</p>",
      "solution": "<p><strong>Rubric:</strong> Skin sits on the line; faces look natural at full-screen playback.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Use HSL Secondary to tame one problem color (oversaturated sign, jacket, sky). Verify the mask excludes skin before adjusting.</p>",
      "solution": "<p><strong>Rubric:</strong> The target color improves; skin and surroundings are untouched; edges show no crunch.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Refine with Color Wheels: cool shadows slightly, warm highlights slightly. Confirm on scopes that neutrals stay neutral.</p>",
      "solution": "<p><strong>Rubric:</strong> Depth increases without casts; scope readings documented.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Export color-pro.mp4 plus before/after frame JPGs. Write scope readings (before/after) in color-notes.txt.</p>",
      "solution": "<p><strong>Rubric:</strong> Proof frames and numbers agree. Self-check; the app cannot grade color taste, but scopes verify your correction.</p>"
    }
  ],
  "quiz": [
    {
      "q": "RGB Parade channel imbalance on a neutral object indicates:",
      "choices": [
        "A color cast to neutralize",
        "Good exposure",
        "Loud audio",
        "Correct white balance"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Unequal channels name the cast. (b), (c), and (d) misread the scope."
    },
    {
      "q": "HSL Secondary mask views exist to:",
      "choices": [
        "Add effects",
        "Export faster",
        "Verify selections exclude skin before adjusting",
        "Sync audio"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Mask checks prevent corrupted faces. (a), (b), and (d) are false."
    },
    {
      "q": "Skin-tone line consistency means:",
      "choices": [
        "All skin is equally bright",
        "Skin hue angle clusters on the line across ethnicities when balanced",
        "Saturation is fixed",
        "White balance is automatic"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Hue angle is the constant. (a), (c), and (d) overstate."
    },
    {
      "q": "Specular highlights may legitimately:",
      "choices": [
        "Crush shadows",
        "Shift hue",
        "Add noise",
        "Clip at 100 as mirror glints"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Glints clip naturally. (a), (b), and (c) are defects."
    },
    {
      "q": "Color Wheels adjust independently:",
      "choices": [
        "Tracks",
        "Captions",
        "Shadows, midtones, and highlights",
        "Exports"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Three tonal ranges. (a), (b), and (d) are unrelated."
    },
    {
      "q": "Scopes outperform eyes because:",
      "choices": [
        "Scopes are prettier",
        "Eyes adapt and monitors/rooms mislead; scopes are calibration-independent",
        "Eyes cannot see color",
        "Monitors clip audio"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Scopes give objective readings. (b) states it fully. (c) and (d) are false."
    },
    {
      "q": "Hue vs Saturation curves adjust:",
      "choices": [
        "All colors equally",
        "Audio",
        "Frame rate",
        "Saturation of one hue family"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Targeted hue control. (a) describes global saturation. (b) and (c) are false."
    },
    {
      "q": "Correction order is:",
      "choices": [
        "Looks, then scopes",
        "Exposure/white balance, wheels/curves, secondaries, looks",
        "Secondaries first",
        "Export then correct"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Staged correction. (a), (c), and (d) disorder it."
    }
  ],
  "studyGuide": "\n<h3>Module 1 — Advanced Color and Scopes: Quick Reference</h3>\n<p><strong>Core idea:</strong> Four scopes, staged correction, skin on the line, secondaries masked clean.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Waveform: black/white points; Parade: casts; Vectorscope: skin line.</li>\n<li>Wheels/curves refine after Basic Correction.</li>\n<li>HSL Secondary isolates problem colors — mask-check first.</li>\n<li>Specular glints may clip; faces never go green.</li>\n<li>Scopes are calibration-independent truth.</li>\n</ul>\n<p><strong>Watch out:</strong> Eye-only grading on uncalibrated screens.</p>\n<p><strong>Self-check:</strong> Deliver color-pro.mp4 with scope-verified notes.</p>\n"
};
