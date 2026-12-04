// ado108 - Module 2: Shot Matching and Looks
module.exports = {
  "number": 2,
  "slug": "shot-matching-looks",
  "title": "Shot Matching and Looks",
  "estTime": "4–5 hours",
  "objectives": [
    "Match shots across a scene to a hero reference.",
    "Build looks with LUTs and Creative adjustments at controlled intensity.",
    "Maintain continuity of color across cuts, days, and cameras.",
    "Use adjustment layers and shared grades efficiently.",
    "Deliver a matched scene with a defined look and proof frames."
  ],
  "sections": [
    {
      "heading": "Matching to a Hero Shot",
      "html": "<p>Shot matching makes cuts invisible color-wise. Grade the hero shot fully; use Comparison View to match each additional shot's exposure, white balance, and saturation to the hero. Check waveforms side by side: aligned traces mean aligned exposure. Skin tones match first — audiences track faces.</p>\n<p>Different cameras and lighting changes (clouds, time of day) create mismatches. Match in order: exposure, white balance, saturation, then fine tints. Paste Attributes copies the hero grade as a starting point; every pasted grade still needs per-shot refinement.</p>\n"
    },
    {
      "heading": "Building a Look",
      "html": "<p>A look is a consistent stylistic treatment: teal-orange blockbuster, faded vintage, clean corporate. Build looks after matching: Creative LUTs at blended intensity, split-toning via wheels (cool shadows, warm highlights), vignettes for focus. Looks apply via adjustment layers so one change updates the whole scene.</p>\n<p>Document the look (LUT name, intensity, wheel settings) so future episodes or pickups match. Series consistency is a professional deliverable, not an accident.</p>\n"
    },
    {
      "heading": "Continuity Across Days and Cameras",
      "html": "<p>Multi-day shoots drift: sun angle, wardrobe, camera settings. Color continuity notes (reference frames exported per scene) anchor later matching. Camera matching LUTs convert different cameras toward a common base before creative grading.</p>\n<p>When footage cannot match perfectly, cutaways and wider shots reduce scrutiny. Honest continuity management beats pretending mismatches are invisible.</p>\n"
    },
    {
      "heading": "Versioning Grades",
      "html": "<p>Keep grade versions: correction-only, look v1, look v2. Adjustment layers toggle looks on/off for client comparison. Export proof frames per version; clients choose with eyes, you deliver with scopes. Never overwrite the only corrected version with an experimental look.</p>\n<p>Render proof frames at full quality for approval before final exports — approval on compressed previews invites surprises.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Match shots across a scene to a hero reference.</li>\n<li>Build looks with LUTs and Creative adjustments at controlled intensity.</li>\n<li>Maintain continuity of color across cuts, days, and cameras.</li>\n<li>Use adjustment layers and shared grades efficiently.</li>\n<li>Deliver a matched scene with a defined look and proof frames.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> Pasting grades without per-shot refinement. Paste is a starting point, not a match.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Overwriting corrections with looks. Keep correction and look layers separate.</div>\n<p><strong>Ready-to-Work link:</strong> If cuts between angles, days, and cameras read as one scene, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Shot matching",
      "def": "Aligning exposure, balance, and saturation across shots in a scene."
    },
    {
      "term": "Hero shot",
      "def": "The fully graded reference other shots match."
    },
    {
      "term": "Comparison View",
      "def": "Side-by-side reference/current frames for matching."
    },
    {
      "term": "Look",
      "def": "A consistent stylistic color treatment."
    },
    {
      "term": "Split-toning",
      "def": "Tinting shadows and highlights different colors for depth."
    },
    {
      "term": "Camera matching LUT",
      "def": "LUT converting a camera's color toward a common base."
    },
    {
      "term": "Adjustment layer (grade)",
      "def": "Layer applying one grade to all clips beneath."
    },
    {
      "term": "Vignette",
      "def": "Edge darkening focusing attention centrally."
    },
    {
      "term": "Proof frame",
      "def": "Full-quality still exported for grade approval."
    },
    {
      "term": "Continuity notes",
      "def": "Reference frames/settings anchoring later matching."
    },
    {
      "term": "Paste Attributes",
      "def": "Copying effects between clips as a starting point."
    },
    {
      "term": "Grade version",
      "def": "Saved iteration (correction, look v1) kept for comparison."
    }
  ],
  "video": {
    "title": "Match Any Camera footage in Adobe Premiere Pro with Cinematch",
    "embedUrl": "https://www.youtube.com/embed/bqbEP1hxEtA",
    "note": "Color correction and shot matching across cameras. Match your scene alongside it.",
    "more": [
      {
        "title": "Premiere Pro Color Grading Crash Course",
        "embedUrl": "https://www.youtube.com/embed/zmLtxmVDz6g",
        "url": "https://www.youtube.com/watch?v=zmLtxmVDz6g",
        "note": "Shot matching techniques step by step."
      },
      {
        "title": "How to Color Correct Your Video in Adobe Premiere Pro",
        "embedUrl": "https://www.youtube.com/embed/2F-9xMmzr-8",
        "url": "https://www.youtube.com/watch?v=2F-9xMmzr-8",
        "note": "Pro grading workflow for hero shots."
      },
      {
        "title": "Color Match in Photoshop - Day 25",
        "embedUrl": "https://www.youtube.com/embed/gmlizVPIr1Y",
        "url": "https://www.youtube.com/watch?v=gmlizVPIr1Y",
        "note": "Premiere color correction practice."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Assemble a 5-shot scene (mixed angles; mixed cameras/days if available). Grade the hero shot fully with scopes.</p>",
      "solution": "<p><strong>Rubric:</strong> Hero shot is scope-verified: neutral whites, skin on line, controlled highlights.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Match the other four shots to the hero in Comparison View: exposure, white balance, saturation in that order.</p>",
      "solution": "<p><strong>Rubric:</strong> Waveforms align across shots; playback cuts show no color jumps.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Build a look on an adjustment layer: LUT at blended intensity plus split-toning (cool shadows, warm highlights). Toggle it off/on to compare.</p>",
      "solution": "<p><strong>Rubric:</strong> The look is consistent scene-wide; correction survives with the layer off.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Export proof frames: hero + one matched shot, correction-only and with look (4 JPGs). Document LUT/intensity/wheels in look-notes.txt.</p>",
      "solution": "<p><strong>Rubric:</strong> Proof frames show matching and look clearly; settings documented for reproducibility.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Introduce a deliberately mismatched clip (different white balance). Match it into the scene or justify a cutaway solution.</p>",
      "solution": "<p><strong>Rubric:</strong> The clip integrates without visible jumps, or your cutaway rationale is written and works on playback.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Export matched-scene.mp4 and watch fully. Fix any remaining jump; re-export v2.</p>",
      "solution": "<p><strong>Rubric:</strong> Full playback reads as one continuous scene. Self-check; the app cannot grade taste.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Matching order is:",
      "choices": [
        "Exposure, white balance, saturation, fine tints",
        "Saturation, exposure, balance",
        "Looks first",
        "Audio first"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Exposure leads matching. (b), (c), and (d) disorder it."
    },
    {
      "q": "Paste Attributes grades still need:",
      "choices": [
        "Nothing",
        "Re-export",
        "Per-shot refinement after pasting",
        "New footage"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Paste starts, refinement finishes. (a), (b), and (d) are false."
    },
    {
      "q": "Looks on adjustment layers allow:",
      "choices": [
        "Per-clip chaos",
        "Scene-wide changes and on/off client comparison",
        "Faster audio",
        "Caption styling"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Layers unify and toggle. (a), (c), and (d) misstate."
    },
    {
      "q": "Camera matching LUTs:",
      "choices": [
        "Add looks",
        "Fix exposure only",
        "Replace scopes",
        "Convert cameras toward a common base before grading"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Common base precedes creativity. (a), (b), and (c) misdescribe."
    },
    {
      "q": "Proof frames for approval should be:",
      "choices": [
        "Compressed previews",
        "Screenshots of scopes",
        "Full-quality stills",
        "Thumbnails"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Full quality prevents surprises. (a), (b), and (d) mislead approvals."
    },
    {
      "q": "Split-toning tints:",
      "choices": [
        "Shadows and highlights differently for depth",
        "Everything one color",
        "Audio",
        "Captions"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Differential tinting creates depth. (b), (c), and (d) are false."
    },
    {
      "q": "Unmatchable footage is handled honestly by:",
      "choices": [
        "Ignoring it",
        "Heavy LUTs",
        "Muting",
        "Cutaways/wider shots reducing scrutiny"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Editing choices manage mismatch. (a), (b), and (c) fail."
    },
    {
      "q": "Documenting look settings enables:",
      "choices": [
        "Faster renders",
        "Series consistency across episodes/pickups",
        "Louder mixes",
        "Smaller files"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Documentation reproduces looks. (a), (c), and (d) are false."
    }
  ],
  "studyGuide": "\n<h3>Module 2 — Shot Matching and Looks: Quick Reference</h3>\n<p><strong>Core idea:</strong> Hero-first matching, layered looks, documented settings, proof-frame approvals.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Match exposure, balance, saturation — skin first.</li>\n<li>Paste Attributes starts; per-shot refinement finishes.</li>\n<li>Looks live on adjustment layers; corrections stay separate.</li>\n<li>Camera LUTs unify bases before creative grading.</li>\n<li>Proof frames at full quality for approvals.</li>\n</ul>\n<p><strong>Watch out:</strong> Pasted grades shipped without refinement.</p>\n<p><strong>Self-check:</strong> Deliver matched-scene v2 reading as one scene.</p>\n"
};
