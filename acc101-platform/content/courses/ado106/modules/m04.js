// ado106 - Module 4: Develop Basics: Exposure, White Balance & Tone
module.exports = {
  "number": 4,
  "slug": "develop-basics",
  "title": "Develop Basics: Exposure, White Balance & Tone",
  "estTime": "3–4 hours",
  "objectives": [
    "Read a histogram and identify clipped highlights and shadows.",
    "Set white balance and exposure for a correct starting point.",
    "Use Highlights, Shadows, Whites, and Blacks to shape tone deliberately.",
    "Apply tone curve and presence controls (Texture, Clarity, Dehaze, Vibrance).",
    "Edit three photos to a rubric and export them."
  ],
  "sections": [
    {
      "heading": "The Histogram: Your Exposure Report",
      "html": "<p>The histogram graphs brightness from black (left) to white (right). Piles against the left edge mean clipped shadows with no detail; piles against the right mean clipped highlights. There is no perfect histogram shape — a night scene should lean left — but clipping warnings (click the histogram triangles) show exactly which areas lost detail.</p>\n<p>Judge exposure by the subject, not the graph alone: a backlit portrait may need brightening even if highlights clip slightly. Use the histogram to see consequences, then decide. RAW files recover clipped-looking highlights better than JPEGs, which is why shooting RAW matters.</p>\n"
    },
    {
      "heading": "White Balance and Exposure First",
      "html": "<p>White balance sets what counts as neutral: Temperature shifts blue–yellow, Tint shifts green–magenta. Use the eyedropper on a neutral gray or white, or choose a preset (Daylight, Shade) as a starting point. Correct white balance before judging color; a warm cast makes every later color decision wrong.</p>\n<p>Exposure sets overall brightness. Set it so the subject sits correctly, then shape extremes with Highlights (bright areas), Shadows (dark areas), Whites (brightest points), and Blacks (darkest points). The Basic panel order is a workflow: white balance, exposure, tone shaping, presence.</p>\n"
    },
    {
      "heading": "Tone Curve and Presence",
      "html": "<p>The tone curve bends brightness by range: lift shadows, deepen blacks, add an S-curve for contrast. Presence controls add punch: Texture enhances fine detail, Clarity adds midtone contrast, Dehaze cuts atmospheric haze, Vibrance boosts muted colors while protecting skin tones better than Saturation.</p>\n<p>Small moves beat large ones. Clarity past +30 looks gritty on skin; Dehaze darkens and saturates as side effects. Edit at 100% zoom when judging detail controls, and toggle before/after (backslash key) to check you improved the photo rather than merely changed it.</p>\n"
    },
    {
      "heading": "Crop and Straighten Early",
      "html": "<p>Crop for composition before fine editing: straighten horizons, remove distractions at edges, choose aspect ratios for the destination (print sizes, social formats). Crop is non-destructive in Lightroom — the full frame returns whenever you reset the crop.</p>\n<p>Straighten with the angle tool along a true horizontal or vertical. A tilted horizon is the most common amateur tell in landscape photos and the fastest fix in this module.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Read a histogram and identify clipped highlights and shadows.</li>\n<li>Set white balance and exposure for a correct starting point.</li>\n<li>Use Highlights, Shadows, Whites, and Blacks to shape tone deliberately.</li>\n<li>Apply tone curve and presence controls (Texture, Clarity, Dehaze, Vibrance).</li>\n<li>Edit three photos to a rubric and export them.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> Judging color before fixing white balance. Neutral first, color second.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Cranking Clarity and Saturation until skin looks gritty and neon.</div>\n<p><strong>Ready-to-Work link:</strong> If your histogram shows no unintended clipping and skin looks natural, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Histogram",
      "def": "A graph of brightness distribution from black to white."
    },
    {
      "term": "Clipping",
      "def": "Loss of detail where tones pile at pure black or pure white."
    },
    {
      "term": "White balance",
      "def": "Setting neutral color via Temperature (blue–yellow) and Tint (green–magenta)."
    },
    {
      "term": "Exposure",
      "def": "Overall brightness control in the Basic panel."
    },
    {
      "term": "Highlights / Shadows",
      "def": "Controls for bright and dark regions respectively."
    },
    {
      "term": "Whites / Blacks",
      "def": "Controls setting the brightest and darkest points."
    },
    {
      "term": "Tone curve",
      "def": "A curve bending brightness by tonal range."
    },
    {
      "term": "Texture",
      "def": "Presence control enhancing fine detail."
    },
    {
      "term": "Clarity",
      "def": "Midtone contrast control; excess looks gritty on skin."
    },
    {
      "term": "Dehaze",
      "def": "Control reducing atmospheric haze, with darkening side effects."
    },
    {
      "term": "Vibrance",
      "def": "Color intensity boost favoring muted colors over saturated ones."
    },
    {
      "term": "Before/After",
      "def": "Toggling the original view (backslash) to judge edits honestly."
    }
  ],
  "video": {
    "title": "THE BEST Lightroom Develop Module Tutorial For Beginners - Complete Guide",
    "embedUrl": "https://www.youtube.com/embed/UiHSQArfoNk",
    "note": "The complete Develop module guide. Edit your three assignment photos alongside its Basic panel sections.",
    "more": [
      {
        "title": "Adobe Lightroom Basic Tab Made Easy: Step-by-Step Tutorial for Beginners",
        "embedUrl": "https://www.youtube.com/embed/TitK_SGwnjc",
        "url": "https://www.youtube.com/watch?v=TitK_SGwnjc",
        "note": "The Basic tab explained step by step for beginners."
      },
      {
        "title": "Lightroom 101: Basic Panel with Colleen Bies Photography",
        "embedUrl": "https://www.youtube.com/embed/2G-UyTLxiW0",
        "url": "https://www.youtube.com/watch?v=2G-UyTLxiW0",
        "note": "Basic panel walkthrough including white-balance eyedropper use."
      },
      {
        "title": "If You DON'T KNOW What You're Doing in Lightroom, WATCH THIS!",
        "embedUrl": "https://www.youtube.com/embed/kC2D83vUxiM",
        "url": "https://www.youtube.com/watch?v=kC2D83vUxiM",
        "note": "A fast decent-edit workflow: highlights down, shadows up, then refine."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In Lightroom Classic Develop, open a photo with a color cast. Set white balance with the eyedropper on a neutral area (or a preset), then adjust Temperature/Tint by eye. Note the before/after with the backslash key.</p>",
      "solution": "<p><strong>Rubric:</strong> Neutrals look neutral (white paper reads white, not orange or blue); skin tones look natural.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> On a second photo, enable clipping warnings and set Exposure, then Highlights, Shadows, Whites, and Blacks so only tiny, unimportant areas clip (such as specular highlights).</p>",
      "solution": "<p><strong>Rubric:</strong> Clipping overlays show no large red/blue areas on the subject; the histogram touches both ends without big piles.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Add a gentle S-curve in the tone curve and presence moves: Texture +15, Clarity +10, Vibrance +15 (adjust to taste). Toggle Before/After and reduce any move that looks gritty or neon.</p>",
      "solution": "<p><strong>Rubric:</strong> The after view is visibly better, not just stronger; skin and skies show no grit or banding at 100% zoom.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Crop and straighten a third photo: level the horizon, remove an edge distraction, and set a 4×5 or 16×9 aspect ratio.</p>",
      "solution": "<p><strong>Rubric:</strong> Horizons are level; the crop removes the distraction; resetting the crop restores the full frame (proving non-destructive crop).</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Export the three edited photos as JPEGs (sRGB, quality 85, 2000 px long edge) named develop-1.jpg through develop-3.jpg. Open them outside Lightroom.</p>",
      "solution": "<p><strong>Rubric:</strong> All three open correctly with edits applied; colors match the Develop preview. Self-check against this rubric; the app cannot grade photos.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Create a virtual copy of photo 1 and edit it black-and-white (Treatment: Black & White, then adjust the B&W mix). Export it as develop-bw.jpg.</p>",
      "solution": "<p><strong>Rubric:</strong> Both color and B&W versions exist from one original file; the B&W version has deliberate tonal separation, not a flat gray conversion.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Piles against the histogram's right edge indicate:",
      "choices": [
        "Clipped highlights with lost detail",
        "Clipped shadows",
        "Correct exposure always",
        "Missing keywords"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Right-edge piles are blown highlights. (b) is the left edge. (c) ignores subject judgment. (d) is unrelated."
    },
    {
      "q": "White balance should be set before color judgments because:",
      "choices": [
        "It changes file size",
        "It adds sharpness",
        "A color cast distorts every later color decision",
        "It crops the photo"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Neutral first makes color work honest. (a), (b), and (d) are false."
    },
    {
      "q": "Highlights and Shadows sliders differ from Whites and Blacks in that they:",
      "choices": [
        "Affect color only",
        "Shape bright/dark regions, while Whites/Blacks set the extreme points",
        "Crop the image",
        "Add grain"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Region controls vs endpoint controls. (a), (c), and (d) misdescribe them."
    },
    {
      "q": "Clarity at +60 on a portrait usually looks:",
      "choices": [
        "Softer",
        "Brighter overall",
        "Sharper in a good way",
        "Gritty and harsh on skin"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Excess midtone contrast roughens skin. (a) reverses it. (b) and (c) misjudge the effect."
    },
    {
      "q": "Vibrance differs from Saturation in that Vibrance:",
      "choices": [
        "Affects only blues",
        "Reduces color",
        "Boosts muted colors more and protects already-saturated colors and skin",
        "Adds contrast"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Vibrance is the gentler, selective boost. (a), (b), and (d) are false."
    },
    {
      "q": "The backslash Before/After check exists to:",
      "choices": [
        "Verify the edit improved the photo rather than merely changed it",
        "Speed exports",
        "Add keywords",
        "Reset edits"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Honest comparison prevents over-editing. (b), (c), and (d) are other actions."
    },
    {
      "q": "A tilted horizon is fixed with:",
      "choices": [
        "Exposure",
        "Vibrance",
        "Noise reduction",
        "The crop straighten/angle tool"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Straightening levels horizons. (a), (b), and (c) do not rotate."
    },
    {
      "q": "RAW recovers bright skies better than JPEG because:",
      "choices": [
        "RAW is smaller",
        "RAW holds more sensor data before clipping becomes final",
        "JPEGs lack color",
        "RAW auto-edits"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Extra data allows highlight recovery. (a) reverses size. (c) and (d) are false."
    }
  ],
  "studyGuide": "\n<h3>Module 4 — Develop Basics: Quick Reference</h3>\n<p><strong>Core idea:</strong> Neutral white balance, deliberate tone shaping, gentle presence, honest before/after checks.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Histogram edges warn of clipping; judge by subject.</li>\n<li>White balance first, then Exposure, Highlights/Shadows, Whites/Blacks.</li>\n<li>Tone curve S for contrast; presence moves small.</li>\n<li>Crop/straighten early; crop is non-destructive.</li>\n<li>Backslash Before/After after every strong edit.</li>\n</ul>\n<p><strong>Watch out:</strong> Color work on an uncorrected cast, or gritty over-clarity.</p>\n<p><strong>Self-check:</strong> Edit three photos and export develop-1..3.jpg plus a B&W virtual copy.</p>\n"
};
