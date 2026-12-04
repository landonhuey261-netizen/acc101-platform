// ado108 - Module 6: Multicam, Nesting, Proxies & Performance
module.exports = {
  "number": 6,
  "slug": "multicam-proxies-performance",
  "title": "Multicam, Nesting, Proxies & Performance",
  "estTime": "4–5 hours",
  "objectives": [
    "Create multicam sequences from synced camera angles.",
    "Cut multicam by switching angles in real time.",
    "Use nested sequences and proxies for complex projects.",
    "Manage performance: render previews, cache, and playback resolution.",
    "Deliver a multicam-edited piece with smooth playback workflow."
  ],
  "sections": [
    {
      "heading": "Multicam Workflow",
      "html": "<p>Multicam editing syncs multiple camera angles of one event (interviews, performances) into a multicam source sequence. Create via right-click, Create Multi-Camera Source Sequence, syncing by audio waveform, timecode, or markers. The multicam clip plays all angles; the Program Monitor shows angle previews.</p>\n<p>Cut by switching: play the multicam sequence and click angles (or number keys) to cut live, then refine cuts with Roll/Ripple. Audio typically comes from the best source (recorder or hero camera) uncut while video switches.</p>\n"
    },
    {
      "heading": "Nesting for Organization",
      "html": "<p>Nested sequences place one sequence inside another as a single clip: apply effects, speed changes, or grades to whole sections at once. Nest multicam cuts to grade uniformly; nest complex composites to simplify timelines. Open nests to edit internals; changes propagate outward.</p>\n<p>Nesting discipline: name nests by function (interview-grade-nest). Excessive nesting hides structure; nest with purpose, not habit.</p>\n"
    },
    {
      "heading": "Proxies at Scale",
      "html": "<p>Proxy workflows (Module 2 basics) scale: ingest presets create proxies automatically for 4K/6K media. Toggle proxies for editing, full-res for color/final checks. Proxy files live beside media or in a proxies folder — archive decisions must include or regenerate them.</p>\n<p>Performance triage: playback resolution (1/2, 1/4), render previews for effect-heavy sections, media cache on fast storage, close unused panels. Smooth playback protects editing judgment; stutter corrupts timing decisions.</p>\n"
    },
    {
      "heading": "Performance and Hardware Honesty",
      "html": "<p>Premiere performance depends on CPU/GPU/RAM/storage; proxies and render previews compensate for modest hardware. GPU acceleration (Mercury Playback Engine) speeds Lumetri and effects. Know your machine: test 4K multicam playback before committing to workflows.</p>\n<p>Render-and-replace or pre-renders for brutal effects (heavy stabilization, noise reduction) keep timelines responsive. Final exports always render from originals at full quality.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Create multicam sequences from synced camera angles.</li>\n<li>Cut multicam by switching angles in real time.</li>\n<li>Use nested sequences and proxies for complex projects.</li>\n<li>Manage performance: render previews, cache, and playback resolution.</li>\n<li>Deliver a multicam-edited piece with smooth playback workflow.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> Cutting multicam angle-by-angle manually. Sync once, switch live, refine after.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Color-grading with proxies toggled on. Judge color at full resolution.</div>\n<p><strong>Ready-to-Work link:</strong> If your multicam cut plays smoothly and switches feel live, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Multicam source sequence",
      "def": "Synced multi-angle clip edited by switching angles."
    },
    {
      "term": "Angle switching",
      "def": "Cutting between cameras during multicam playback."
    },
    {
      "term": "Nested sequence",
      "def": "A sequence placed inside another as one clip."
    },
    {
      "term": "Ingest preset",
      "def": "Automatic proxy creation settings applied at import."
    },
    {
      "term": "Playback resolution",
      "def": "Preview quality setting (Full, 1/2, 1/4) for smooth playback."
    },
    {
      "term": "Mercury Playback Engine",
      "def": "GPU acceleration for effects and Lumetri."
    },
    {
      "term": "Render preview",
      "def": "Pre-rendered section for smooth effect playback."
    },
    {
      "term": "Render and replace",
      "def": "Baking heavy effects into new media for performance."
    },
    {
      "term": "Media cache",
      "def": "Temporary playback files; fast storage helps."
    },
    {
      "term": "Sync by waveform",
      "def": "Aligning angles using audio matching."
    },
    {
      "term": "Hero audio",
      "def": "The best audio source kept uncut under angle switches."
    },
    {
      "term": "Proxy toggle",
      "def": "Switching between proxy and full-res playback."
    }
  ],
  "video": {
    "title": "How To Use Multicam In Premiere Pro",
    "embedUrl": "https://www.youtube.com/embed/r81AW5F94Ks",
    "note": "Multicam editing workflow: sync, switch, refine. Build your multicam sequence alongside it.",
    "more": [
      {
        "title": "Multi Camera Editing in Premiere CC 2020 - FAST",
        "embedUrl": "https://www.youtube.com/embed/f9dY4wO-4Q8",
        "url": "https://www.youtube.com/watch?v=f9dY4wO-4Q8",
        "note": "Multicam editing in Premiere step by step."
      },
      {
        "title": "How To Edit Videos: Multiple cameras in Adobe Premiere",
        "embedUrl": "https://www.youtube.com/embed/PdVRt_gQK7g",
        "url": "https://www.youtube.com/watch?v=PdVRt_gQK7g",
        "note": "Multicam tricks for faster switching."
      },
      {
        "title": "Match Any Camera footage in Adobe Premiere Pro with Cinematch",
        "embedUrl": "https://www.youtube.com/embed/bqbEP1hxEtA",
        "url": "https://www.youtube.com/watch?v=bqbEP1hxEtA",
        "note": "Shot matching across multicam angles."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Record a 2-minute event from two angles (two phones, or one phone moved between takes of a repeatable action). Import both into Premiere Pro.</p>",
      "solution": "<p><strong>Rubric:</strong> Two angle clips cover the same event with syncable audio.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Create a multicam source sequence synced by audio waveform. Verify sync at start, middle, and end.</p>",
      "solution": "<p><strong>Rubric:</strong> Angles stay in sync throughout; clap/action points align.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Cut by switching angles live during playback. Refine three cuts with Roll edits. Keep hero audio uncut.</p>",
      "solution": "<p><strong>Rubric:</strong> Switches land on action/speech beats; audio flows without cuts.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Nest the multicam cut and apply one Lumetri grade to the nest. Open the nest and adjust one angle's exposure individually.</p>",
      "solution": "<p><strong>Rubric:</strong> The nest grades uniformly; the individual fix persists inside the nest.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Create proxies for both angles (ingest or manual). Edit with proxies on; toggle off for a color check.</p>",
      "solution": "<p><strong>Rubric:</strong> Playback is smooth with proxies; color judged at full resolution.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Export multicam.mp4 at full quality. Confirm exports used originals (sharpness at 100% zoom).</p>",
      "solution": "<p><strong>Rubric:</strong> Export is full-resolution sharp. Self-check; the app cannot grade multicam timing.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Multicam sync by waveform aligns:",
      "choices": [
        "Angles using audio matching",
        "Captions",
        "Exports",
        "Titles"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Audio waveforms synchronize angles. (b), (c), and (d) are false."
    },
    {
      "q": "Hero audio in multicam means:",
      "choices": [
        "Loudest track",
        "Muted audio",
        "Best audio source kept uncut while video switches",
        "Music"
      ],
      "answer": 2,
      "explanation": "Correct: (c). One audio spine under switches. (a), (b), and (d) misdefine."
    },
    {
      "q": "Nested sequences allow:",
      "choices": [
        "Faster exports only",
        "Effects/grades applied to whole sections as one clip",
        "Caption styling",
        "Audio sync"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Nests unify section treatment. (a), (c), and (d) are false."
    },
    {
      "q": "Color grading should be judged with proxies:",
      "choices": [
        "On",
        "Either",
        "Deleted",
        "Off — full resolution for color decisions"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Proxies distort color judgment. (a), (b), and (c) risk errors."
    },
    {
      "q": "Playback resolution 1/4:",
      "choices": [
        "Lowers export quality",
        "Adds effects",
        "Smooths preview playback without affecting exports",
        "Fixes sync"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Preview-only quality reduction. (a), (b), and (d) are false."
    },
    {
      "q": "Render and replace suits:",
      "choices": [
        "Heavy effects like stabilization/noise reduction",
        "Captions",
        "Titles",
        "Bins"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Baking brutal effects restores responsiveness. (b), (c), and (d) are light tasks."
    },
    {
      "q": "GPU acceleration (Mercury) speeds:",
      "choices": [
        "Exports only",
        "Captions",
        "Sync",
        "Lumetri and effects playback"
      ],
      "answer": 3,
      "explanation": "Correct: (d). GPU accelerates effects. (a), (b), and (c) misstate."
    },
    {
      "q": "Live angle switching is refined afterward with:",
      "choices": [
        "Exports",
        "Roll/Ripple trims on switch points",
        "New sync",
        "Proxies"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Trims polish live switches. (a), (c), and (d) are other stages."
    }
  ],
  "studyGuide": "\n<h3>Module 6 — Multicam and Performance: Quick Reference</h3>\n<p><strong>Core idea:</strong> Sync once, switch live, nest for grades, proxies for smoothness, full-res for color.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Waveform sync; hero audio uncut under switches.</li>\n<li>Nest sections for uniform grades/effects.</li>\n<li>Proxies on for editing, off for color checks.</li>\n<li>Playback resolution and render previews protect judgment.</li>\n<li>Exports always render from originals.</li>\n</ul>\n<p><strong>Watch out:</strong> Manual angle assembly and proxy color grading.</p>\n<p><strong>Self-check:</strong> Deliver multicam.mp4 cut by live switching.</p>\n"
};
