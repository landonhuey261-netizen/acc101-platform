// ado106 - Module 6: Local Edits: Masks, Brushes & Cleanup
module.exports = {
  "number": 6,
  "slug": "local-edits-and-masks",
  "title": "Local Edits: Masks, Brushes & Cleanup",
  "estTime": "3–4 hours",
  "objectives": [
    "Create AI masks for subject, sky, and background and refine them.",
    "Use brushes and gradients for local exposure and color changes.",
    "Remove distractions with the Remove/Heal tools and check edges.",
    "Combine and subtract masks for precise local edits.",
    "Edit a portrait or landscape with at least three local adjustments and export it."
  ],
  "sections": [
    {
      "heading": "Masks: Editing Part of the Photo",
      "html": "<p>Global edits move the whole photo; masks limit edits to regions. Lightroom's AI masks select Subject, Sky, Background, People features, and objects in seconds. Each mask holds its own adjustments — brighten the subject, darken the sky, desaturate the background — without affecting the rest.</p>\n<p>Masks combine: add a brush stroke to a sky mask, subtract the subject from a background mask, intersect with a luminance range. Show the overlay while refining so edges are visible; feathered edges blend local edits invisibly.</p>\n"
    },
    {
      "heading": "Brushes and Gradients",
      "html": "<p>The brush paints adjustments with size, feather, flow, and density controls — dodge and burn by hand. Linear gradients fade adjustments across a band (classic sky darkening); radial gradients spotlight or vignette a region. Auto Mask helps brushes respect edges.</p>\n<p>Local exposure is the portrait photographer's core skill: brighten faces half a stop, darken distracting backgrounds, add a subtle vignette to guide the eye. Subtlety separates professional local work from visible halos and cutout edges.</p>\n"
    },
    {
      "heading": "Cleanup: Remove and Heal",
      "html": "<p>The Remove tool (content-aware) erases distractions — signs, wires, strangers — by filling from surrounding texture. Heal blends a sampled area; Clone copies pixels exactly. Work at 100% zoom, use small brushes, and check edges against varied backgrounds where fills fail visibly.</p>\n<p>Cleanup has ethical limits in documentary and news work, where removing elements falsifies the record. For personal and commercial work it is standard craft; know your context's rules. This course teaches the tool; your use cases set the boundaries.</p>\n"
    },
    {
      "heading": "Order of Operations",
      "html": "<p>Global correction first (white balance, exposure), then local edits, then detail (sharpening) last. Masking a badly exposed photo wastes effort because global fixes shift local balances. Revisit masks after global changes: a sky mask tuned before an exposure raise may now be too dark.</p>\n<p>Name masks by purpose (Face Light, Sky Darken) so complex edits stay navigable. Ten unnamed masks become archaeology within a week.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Create AI masks for subject, sky, and background and refine them.</li>\n<li>Use brushes and gradients for local exposure and color changes.</li>\n<li>Remove distractions with the Remove/Heal tools and check edges.</li>\n<li>Combine and subtract masks for precise local edits.</li>\n<li>Edit a portrait or landscape with at least three local adjustments and export it.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> Visible halos from over-brightened subjects against darkened backgrounds. Feather and reduce strength.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Removing elements from documentary photos without disclosure. Know your context's ethics.</div>\n<p><strong>Ready-to-Work link:</strong> If the subject glows naturally with no cutout edge, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Mask",
      "def": "A selection limiting adjustments to part of the photo."
    },
    {
      "term": "Subject/Sky/Background masks",
      "def": "AI selections of those regions for local editing."
    },
    {
      "term": "Feather",
      "def": "Softening a mask or brush edge for invisible blends."
    },
    {
      "term": "Brush (local adjustment)",
      "def": "Painting adjustments with size, feather, flow, and density."
    },
    {
      "term": "Linear gradient",
      "def": "A fading band of adjustment, classic for skies."
    },
    {
      "term": "Radial gradient",
      "def": "An oval adjustment region for spotlights and vignettes."
    },
    {
      "term": "Remove tool",
      "def": "Content-aware erasing of distractions."
    },
    {
      "term": "Heal / Clone",
      "def": "Blending sampled texture (Heal) or copying pixels (Clone) for cleanup."
    },
    {
      "term": "Overlay",
      "def": "The colored display showing where a mask applies."
    },
    {
      "term": "Dodge and burn",
      "def": "Locally lightening (dodge) and darkening (burn) with brushes."
    },
    {
      "term": "Intersect mask",
      "def": "Keeping only the overlap of two mask components."
    },
    {
      "term": "Halo",
      "def": "A visible bright/dark edge from overdone local edits."
    }
  ],
  "video": {
    "title": "1 Click 10 Masks!!! - Lightroom Portrait Editing Presets",
    "embedUrl": "https://www.youtube.com/embed/buQnZMIrpPw",
    "note": "Adaptive portrait presets built from AI masks for face and background. Create your own subject and background masks alongside it.",
    "more": [
      {
        "title": "THE BEST Lightroom Develop Module Tutorial For Beginners - Complete Guide",
        "embedUrl": "https://www.youtube.com/embed/UiHSQArfoNk",
        "url": "https://www.youtube.com/watch?v=UiHSQArfoNk",
        "note": "Complete Develop guide including masking workflows."
      },
      {
        "title": "Select Subject in Photoshop - Day 9",
        "embedUrl": "https://www.youtube.com/embed/MplF8QAoMiI",
        "url": "https://www.youtube.com/watch?v=MplF8QAoMiI",
        "note": "Photoshop Select Subject concepts behind AI selections."
      },
      {
        "title": "Beginners Guide to Lightroom Classic (Photo Editing Tutorial 2024)",
        "embedUrl": "https://www.youtube.com/embed/LLNAOx_AtSY",
        "url": "https://www.youtube.com/watch?v=LLNAOx_AtSY",
        "note": "Beginner workflow including masks in a full edit."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In Lightroom Classic, open a portrait or landscape. Create a Subject mask and raise its Exposure about +0.4. Create a Background mask and lower its Exposure about −0.3. Show overlays to verify edges.</p>",
      "solution": "<p><strong>Rubric:</strong> Subject and background adjust independently; overlays show clean edges with no halo at 100% zoom.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Add a Linear Gradient over the sky (or top third) darkening it slightly, then subtract the subject from that gradient if it overlaps.</p>",
      "solution": "<p><strong>Rubric:</strong> The sky deepens smoothly; the subject shows no gradient darkening; the transition is invisible.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Use a brush with Auto Mask to dodge (lighten) one shadow area and burn (darken) one distracting bright area. Keep flow low and build gradually.</p>",
      "solution": "<p><strong>Rubric:</strong> Local light changes look natural with feathered edges; Before/After shows improvement without painted-on patches.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Remove one distraction (sign, wire, spot) with the Remove tool at 100% zoom. Inspect the filled area against its background.</p>",
      "solution": "<p><strong>Rubric:</strong> The distraction is gone with no repeating texture or smeared edges visible at 100%.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Name your masks by purpose and export the photo as local-edits.jpg (sRGB, quality 90). Open it outside Lightroom.</p>",
      "solution": "<p><strong>Rubric:</strong> Masks are named; the export shows all local edits with no halos. Self-check; the app cannot grade photos.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Duplicate the edit as a virtual copy, delete all masks, and try to match the result with global edits only. Compare the two versions.</p>",
      "solution": "<p><strong>Rubric:</strong> You can state two improvements only masks achieved (for example subject/background separation), proving local control's value.</p>"
    }
  ],
  "quiz": [
    {
      "q": "A Subject mask brightens the person but also the background. Likely cause:",
      "choices": [
        "The mask selection leaked; refine with subtract/brush and check the overlay",
        "Exposure is global",
        "White balance",
        "Sharpening"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Mask edges need refinement. (b) confuses global and local. (c) and (d) are unrelated."
    },
    {
      "q": "Feathering a mask edge prevents:",
      "choices": [
        "Clipping",
        "Noise",
        "Visible hard transitions and halos",
        "Vignetting"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Soft edges blend local edits. (a), (b), and (d) are other phenomena."
    },
    {
      "q": "Global correction should precede local edits because:",
      "choices": [
        "Masks need exports",
        "Global changes shift local balances, wasting tuned masks",
        "Brushes require it",
        "It saves disk space"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Order prevents rework. (a), (c), and (d) are false."
    },
    {
      "q": "The Remove tool fills erased areas by:",
      "choices": [
        "Painting black",
        "Cropping",
        "Sharpening",
        "Content-aware sampling of surrounding texture"
      ],
      "answer": 3,
      "explanation": "Correct: (d). It synthesizes fill from surroundings. (a), (b), and (c) misdescribe it."
    },
    {
      "q": "Dodge and burn mean:",
      "choices": [
        "Crop and straighten",
        "Add grain",
        "Locally lighten and darken with brushes",
        "Export twice"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Classic local exposure terms. (a), (b), and (d) are other operations."
    },
    {
      "q": "Removing elements from a news photo without disclosure:",
      "choices": [
        "Falsifies the record and violates documentary ethics",
        "Is standard craft",
        "Improves accuracy",
        "Is required"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Context sets ethical limits. (b), (c), and (d) are false for documentary work."
    },
    {
      "q": "Intersecting a sky mask with a luminance range keeps:",
      "choices": [
        "The whole sky",
        "The subject",
        "Nothing",
        "Only sky areas within the chosen brightness range"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Intersection keeps the overlap. (a), (b), and (c) misdescribe it."
    },
    {
      "q": "Naming masks matters because:",
      "choices": [
        "Lightroom requires it",
        "Complex edits stay navigable and revisable",
        "It speeds exports",
        "It adds keywords"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Names document intent. (a), (c), and (d) are false."
    }
  ],
  "studyGuide": "\n<h3>Module 6 — Local Edits and Masks: Quick Reference</h3>\n<p><strong>Core idea:</strong> AI masks plus brushes give region-level control; global first, local second, detail last.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Subject/Sky/Background AI masks; refine with add/subtract and overlays.</li>\n<li>Gradients for skies; brushes for dodge/burn with low flow.</li>\n<li>Remove tool at 100%; check fills against backgrounds.</li>\n<li>Name masks by purpose; revisit after global changes.</li>\n<li>Documentary ethics limit cleanup — know your context.</li>\n</ul>\n<p><strong>Watch out:</strong> Halos from overdone local exposure.</p>\n<p><strong>Self-check:</strong> Edit one photo with three named masks plus cleanup; export local-edits.jpg.</p>\n"
};
