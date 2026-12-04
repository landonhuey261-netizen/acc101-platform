// ado108 - Module 7: VFX Essentials: Keying, Masking & Tracking
module.exports = {
  "number": 7,
  "slug": "vfx-essentials",
  "title": "VFX Essentials: Keying, Masking & Tracking",
  "estTime": "4–5 hours",
  "objectives": [
    "Key green-screen footage with Ultra Key and clean edges.",
    "Mask and track simple effects (blur, highlight) to moving subjects.",
    "Composite layers with blend modes and opacity.",
    "State honestly what needs After Effects instead of Premiere.",
    "Deliver a composited clip with keyed and tracked elements."
  ],
  "sections": [
    {
      "heading": "Keying with Ultra Key",
      "html": "<p>Ultra Key removes green/blue backgrounds: sample the key color, refine with Matte Generation (transparency, highlight/shadow), Matte Cleanup (choke, soften), and Spill Suppression (removing green fringe on subjects). Even lighting on the screen decides success before software: shadows and wrinkles on green defeat keys.</p>\n<p>Shoot keys well: screen lit evenly and separately from subject, subject distance from screen reduces spill, avoid green wardrobe. Keying fixes good footage; it cannot rescue bad screens.</p>\n"
    },
    {
      "heading": "Masking and Tracking",
      "html": "<p>Effect masks isolate regions: blur a face, brighten a product, vignette a corner. Mask Tracking follows moving subjects (face blur tracking, highlight tracking). Feather mask edges generously; hard edges announce effects. Keyframed mask paths handle what auto-tracking misses.</p>\n<p>Tracked blurs protect privacy (license plates, bystanders) — legal/ethical duties in client work. Track, then verify frame by frame at edges where tracking slips.</p>\n"
    },
    {
      "heading": "Compositing Basics",
      "html": "<p>Compositing stacks layers: keyed subject over background, graphics over footage, blend modes (Screen for glows, Multiply for shadows) mixing layers mathematically. Opacity and blend modes plus color matching sell composites: match black levels, grain, and sharpness between layers.</p>\n<p>Mismatched layers look pasted: backgrounds too sharp, subjects too clean. Slight blur/grain on composite elements unifies them. Judge composites at full resolution, paused and playing.</p>\n"
    },
    {
      "heading": "Premiere vs After Effects Honesty",
      "html": "<p>Premiere handles editorial VFX: keys, masks, tracking, simple composites. Complex motion graphics, 3D, particles, advanced rotoscoping, and character animation belong in After Effects (Dynamic Link round-trips). Knowing the boundary saves hours: forcing After Effects work into Premiere timelines creates unmaintainable projects.</p>\n<p>Dynamic Link: send clips to After Effects compositions, edit there, see updates in Premiere without intermediate renders. Use it when effects outgrow Premiere; keep editorial work in Premiere.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Key green-screen footage with Ultra Key and clean edges.</li>\n<li>Mask and track simple effects (blur, highlight) to moving subjects.</li>\n<li>Composite layers with blend modes and opacity.</li>\n<li>State honestly what needs After Effects instead of Premiere.</li>\n<li>Deliver a composited clip with keyed and tracked elements.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> Keying wrinkled, unevenly lit screens and blaming software. Light screens evenly, separate subject lighting.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Hard mask edges. Feather generously; verify tracking frame by frame.</div>\n<p><strong>Ready-to-Work link:</strong> If your composite survives paused full-res inspection, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Ultra Key",
      "def": "Premiere's green/blue screen keying effect."
    },
    {
      "term": "Matte",
      "def": "The transparency map a key generates."
    },
    {
      "term": "Spill suppression",
      "def": "Removing key-color fringe from subjects."
    },
    {
      "term": "Choke",
      "def": "Shrinking a matte edge to remove fringe."
    },
    {
      "term": "Mask tracking",
      "def": "Automatically following a mask to moving subjects."
    },
    {
      "term": "Feather (mask)",
      "def": "Softening mask edges to hide effects."
    },
    {
      "term": "Blend mode",
      "def": "Mathematical layer mixing (Screen, Multiply, etc.)."
    },
    {
      "term": "Composite",
      "def": "Combined layers forming one image."
    },
    {
      "term": "Dynamic Link",
      "def": "Live Premiere–After Effects connection without renders."
    },
    {
      "term": "Rotoscoping",
      "def": "Frame-by-frame subject isolation; advanced work suits After Effects."
    },
    {
      "term": "Grain matching",
      "def": "Adding noise to unify composite layers."
    },
    {
      "term": "Privacy blur",
      "def": "Tracked blur protecting identities/plates."
    }
  ],
  "video": {
    "title": "How to Remove a Green Screen in Premiere Pro (2026) | Ultra Key for Beginners",
    "embedUrl": "https://www.youtube.com/embed/N91tTsSOjYw",
    "note": "Green screen keying with Ultra Key. Key your footage alongside it, refining matte and spill.",
    "more": [
      {
        "title": "How To REMOVE Green Screen In Premiere Pro",
        "embedUrl": "https://www.youtube.com/embed/6cuj58x0sR8",
        "url": "https://www.youtube.com/watch?v=6cuj58x0sR8",
        "note": "Keying and compositing walkthrough."
      },
      {
        "title": "Ultra Key Green Screen Quick and Easy Premiere Pro Tutorial",
        "embedUrl": "https://www.youtube.com/embed/gkZMbMUo-f0",
        "url": "https://www.youtube.com/watch?v=gkZMbMUo-f0",
        "note": "Masking and tracking essentials."
      },
      {
        "title": "How to Fix Shaky Video in Premiere Pro with Warp Stabilizer Effect (Tutorial)",
        "embedUrl": "https://www.youtube.com/embed/_ta3-imPXTc",
        "url": "https://www.youtube.com/watch?v=_ta3-imPXTc",
        "note": "Green screen workflow basics."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Shoot or obtain green-screen footage (green fabric/paint works; light it evenly). In Premiere Pro, key it with Ultra Key over a background clip.</p>",
      "solution": "<p><strong>Rubric:</strong> The subject composites cleanly; screen shadows/wrinkles do not show as holes.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Refine the key: adjust Matte Generation/Cleanup and Spill Suppression until edges show no green fringe at 100% zoom.</p>",
      "solution": "<p><strong>Rubric:</strong> Hair/edges are clean paused at full resolution; spill is suppressed.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Color-match the composite: align black levels and sharpness between subject and background (slight blur/grain if needed).</p>",
      "solution": "<p><strong>Rubric:</strong> Layers look unified, not pasted, playing and paused.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Add a tracked mask: blur a moving object/face or highlight a product with a tracked, feathered mask. Verify tracking frame by frame at slip points.</p>",
      "solution": "<p><strong>Rubric:</strong> The mask follows without slipping; edges are feathered invisibly.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Write vfx-notes.txt: what you did in Premiere and one effect you would send to After Effects via Dynamic Link, with the reason.</p>",
      "solution": "<p><strong>Rubric:</strong> The After Effects candidate genuinely exceeds Premiere (particles, 3D, complex roto) with a sound reason.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Export vfx.mp4 and inspect paused at 100% plus full playback. Fix the weakest edge/frame and re-export v2.</p>",
      "solution": "<p><strong>Rubric:</strong> V2 survives both inspections. Self-check; the app cannot grade composites.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Keying success is decided mostly by:",
      "choices": [
        "Even screen lighting and subject separation",
        "Software version",
        "Export settings",
        "Captions"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Lighting decides keys. (b), (c), and (d) are secondary/false."
    },
    {
      "q": "Spill suppression removes:",
      "choices": [
        "Shadows",
        "Audio",
        "Key-color fringe on subjects",
        "Captions"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Fringe removal. (a), (b), and (d) are false."
    },
    {
      "q": "Mask feathering prevents:",
      "choices": [
        "Tracking",
        "Hard visible effect edges",
        "Exports",
        "Sync drift"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Feather hides edges. (a), (c), and (d) are unrelated."
    },
    {
      "q": "Composites look pasted when:",
      "choices": [
        "Layers match",
        "Audio is loud",
        "Captions show",
        "Black levels/sharpness/grain mismatch between layers"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Mismatches betray composites. (a) is the goal. (b) and (c) are false."
    },
    {
      "q": "Particles and 3D work belong in:",
      "choices": [
        "Premiere timelines",
        "Essential Sound",
        "After Effects via Dynamic Link",
        "Media Encoder"
      ],
      "answer": 2,
      "explanation": "Correct: (c). After Effects owns complex VFX. (a) creates unmaintainable projects. (b) and (d) are wrong tools."
    },
    {
      "q": "Choke in matte cleanup:",
      "choices": [
        "Shrinks matte edges to remove fringe",
        "Adds fringe",
        "Blurs subjects",
        "Fixes audio"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Edge shrinking cleans keys. (b), (c), and (d) are false."
    },
    {
      "q": "Tracked privacy blurs require:",
      "choices": [
        "Exports",
        "Captions",
        "Loudness",
        "Frame-by-frame verification where tracking slips"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Slips expose identities. (a), (b), and (c) do not verify."
    },
    {
      "q": "Dynamic Link avoids:",
      "choices": [
        "Editing",
        "Intermediate renders between Premiere and After Effects",
        "Keying",
        "Masks"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Live connection, no renders. (a), (c), and (d) misstate."
    }
  ],
  "studyGuide": "\n<h3>Module 7 — VFX Essentials: Quick Reference</h3>\n<p><strong>Core idea:</strong> Light screens evenly, refine mattes, feather masks, match layers, respect the After Effects boundary.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Ultra Key: sample, matte, cleanup, spill suppression.</li>\n<li>Tracked masks feathered; verify slips frame by frame.</li>\n<li>Match black levels, sharpness, grain across layers.</li>\n<li>Complex VFX goes to After Effects via Dynamic Link.</li>\n<li>Judge composites paused at 100% and playing.</li>\n</ul>\n<p><strong>Watch out:</strong> Blaming software for badly lit screens.</p>\n<p><strong>Self-check:</strong> Deliver vfx v2 surviving full-res inspection.</p>\n"
};
