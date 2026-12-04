// ado106 - Module 7: Presets, Sync & Batch Editing
module.exports = {
  "number": 7,
  "slug": "presets-and-batch",
  "title": "Presets, Sync & Batch Editing",
  "estTime": "3–4 hours",
  "objectives": [
    "Create presets that include only intended settings.",
    "Sync edits across a batch and adjust per-photo exposure after.",
    "Use snapshots and virtual copies to compare edit directions.",
    "Apply Auto settings critically as a starting point, not a verdict.",
    "Batch-edit a shoot consistently and export the set."
  ],
  "sections": [
    {
      "heading": "Presets: Saved Recipes, Carefully Scoped",
      "html": "<p>A preset saves chosen Develop settings for reuse. When creating one, check only the settings the preset should carry: a color-look preset must not include crop or white balance, or it will overwrite each photo's framing and neutrality. Scope is the difference between helpful presets and destructive ones.</p>\n<p>Adaptive presets include AI masks that recompute per photo (subject, sky), so one preset can brighten every subject in a series. Build presets from your best finished edits, name them by purpose, and test on varied photos before trusting them.</p>\n"
    },
    {
      "heading": "Sync and Auto Sync",
      "html": "<p>Sync copies settings from one photo to selected others: edit the hero frame of a same-light series, sync, then adjust exposure per photo. Auto Sync applies every move to all selected photos live — powerful and dangerous, since one careless slider hits fifty photos. Check the Sync button state before editing.</p>\n<p>Batch editing assumes consistent light. Mixed lighting needs per-photo white balance after syncing the look. The professional pattern: sync the look, then walk the series fixing exposure and white balance individually.</p>\n"
    },
    {
      "heading": "Snapshots and Virtual Copies",
      "html": "<p>Snapshots freeze an edit state inside one photo's history — before/after candidates without duplicating anything. Virtual copies create alternate full edits (color vs black-and-white) sharing one file. Both keep experimentation reversible and comparable.</p>\n<p>Use snapshots before risky experiments and virtual copies for deliverable variants. Name snapshots by intent (Client Warm, BW Option) so comparisons stay meaningful weeks later.</p>\n"
    },
    {
      "heading": "Auto Settings, Critically",
      "html": "<p>Auto analyzes the photo and sets Basic sliders. It is a decent starting point for batches and a poor finisher: it cannot know your subject matters more than the sky. Use Auto, then correct white balance and exposure by subject judgment.</p>\n<p>Batch Auto plus per-photo fixes beats fully manual editing for large sets, and beats blind Auto for quality. The skill is knowing which photos Auto misreads — backlit, snow, stage lighting — and handling those by hand.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Create presets that include only intended settings.</li>\n<li>Sync edits across a batch and adjust per-photo exposure after.</li>\n<li>Use snapshots and virtual copies to compare edit directions.</li>\n<li>Apply Auto settings critically as a starting point, not a verdict.</li>\n<li>Batch-edit a shoot consistently and export the set.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> Presets carrying crop and white balance that wreck every photo they touch. Scope presets narrowly.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Leaving Auto Sync on and editing one photo while fifty change silently.</div>\n<p><strong>Ready-to-Work link:</strong> If a synced series shares one look with per-photo exposure fixes, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Preset",
      "def": "Saved Develop settings applied to other photos; scope chosen at creation."
    },
    {
      "term": "Adaptive preset",
      "def": "A preset whose AI masks recompute for each photo."
    },
    {
      "term": "Sync",
      "def": "Copying settings from one photo to selected others."
    },
    {
      "term": "Auto Sync",
      "def": "Live mode applying every edit to all selected photos."
    },
    {
      "term": "Snapshot",
      "def": "A named frozen edit state within a photo's history."
    },
    {
      "term": "Virtual copy",
      "def": "An alternate edited version sharing the original file."
    },
    {
      "term": "Auto settings",
      "def": "Lightroom's automatic Basic-panel analysis and adjustment."
    },
    {
      "term": "Batch editing",
      "def": "Applying consistent edits across many photos efficiently."
    },
    {
      "term": "Hero frame",
      "def": "The representative photo edited first, then synced to its series."
    },
    {
      "term": "History",
      "def": "The step-by-step edit record enabling returns to earlier states."
    },
    {
      "term": "Preset scope",
      "def": "Which settings a preset includes — the key to safe presets."
    },
    {
      "term": "Series consistency",
      "def": "A shared look across photos from one shoot."
    }
  ],
  "video": {
    "title": "How to Import and Export Presets from Lightroom",
    "embedUrl": "https://www.youtube.com/embed/DvjX7wtekks",
    "note": "Creating, importing, and exporting Lightroom presets. Build a narrowly scoped look preset while you watch.",
    "more": [
      {
        "title": "1 Click 10 Masks!!! - Lightroom Portrait Editing Presets",
        "embedUrl": "https://www.youtube.com/embed/buQnZMIrpPw",
        "url": "https://www.youtube.com/watch?v=buQnZMIrpPw",
        "note": "Adaptive mask presets for portraits — scope and reuse in action."
      },
      {
        "title": "Lightroom Classic Tutorial For Beginners - Part 1",
        "embedUrl": "https://www.youtube.com/embed/UGxc4EvVZac",
        "url": "https://www.youtube.com/watch?v=UGxc4EvVZac",
        "note": "Library workflows supporting batch organization."
      },
      {
        "title": "LIGHTROOM TIPS FOR BEGINNERS - Get started with Adobe Lightroom for photographers.",
        "embedUrl": "https://www.youtube.com/embed/0S_4btxc65Q",
        "url": "https://www.youtube.com/watch?v=0S_4btxc65Q",
        "note": "Beginner tips for consistent editing habits."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In Lightroom Classic, finish one photo completely. Create a preset named Series Look including only Tone Curve, HSL/Color, Color Grading, and Presence — explicitly excluding Crop, White Balance, and Exposure.</p>",
      "solution": "<p><strong>Rubric:</strong> Applying Series Look to a differently cropped photo changes its look but not its crop, white balance, or exposure.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Select 8–10 same-light photos. Sync Series Look from your hero frame to the rest, then walk the series adjusting Exposure and White Balance per photo.</p>",
      "solution": "<p><strong>Rubric:</strong> The series shares one look; each photo's exposure suits its subject; no photo kept a wrong white balance from syncing.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Turn on Auto Sync with three photos selected, make one small Vibrance move, and confirm all three changed. Turn Auto Sync off and state when you would avoid it.</p>",
      "solution": "<p><strong>Rubric:</strong> All three photos show the move; Auto Sync is off afterward; your stated caution names the silent-mass-edit risk.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> On one photo, save a Snapshot named Before Experiment. Make a bold edit, save a second Snapshot, then compare snapshots and keep the better state.</p>",
      "solution": "<p><strong>Rubric:</strong> Both snapshots exist and switch the photo between states instantly; your kept state is a deliberate choice.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Apply Auto to five unedited photos. Fix the two Auto misreads most (likely backlit or snow) by hand.</p>",
      "solution": "<p><strong>Rubric:</strong> Three photos needed only minor fixes; two show your manual correction of Auto's subject-blind choices.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Export the synced series as JPEGs (sRGB, 2000 px) named series-01.jpg onward. View them as a set outside Lightroom.</p>",
      "solution": "<p><strong>Rubric:</strong> The set reads as one shoot with consistent color and per-photo exposure. Self-check the set; the app cannot grade photos.</p>"
    }
  ],
  "quiz": [
    {
      "q": "A look preset that also resets every photo's crop was created with:",
      "choices": [
        "Crop incorrectly included in the preset scope",
        "Too few settings",
        "Wrong keywords",
        "1:1 previews"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Scope errors make presets destructive. (b) reverses it. (c) and (d) are unrelated."
    },
    {
      "q": "Auto Sync's danger is:",
      "choices": [
        "Slow exports",
        "Lost keywords",
        "Every edit silently hits all selected photos",
        "Catalog growth"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Live mass edits punish inattention. (a), (b), and (d) are not its risk."
    },
    {
      "q": "After syncing a look across mixed-light photos, you must still fix per photo:",
      "choices": [
        "Crop",
        "Exposure and white balance",
        "File names",
        "Previews"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Light varies; looks sync, neutrality does not. (a), (c), and (d) are not per-photo light fixes."
    },
    {
      "q": "Snapshots differ from virtual copies in that snapshots:",
      "choices": [
        "Duplicate files",
        "Export faster",
        "Need cloud",
        "Freeze states within one photo's history; virtual copies are alternate full edits"
      ],
      "answer": 3,
      "explanation": "Correct: (d). States vs alternate versions. (a), (b), and (c) are false."
    },
    {
      "q": "Auto settings misread most often on:",
      "choices": [
        "Evenly lit portraits",
        "RAW files",
        "Backlit, snow, and stage-lit scenes where subject and average brightness diverge",
        "JPEGs only"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Auto averages; subjects in tricky light need judgment. (a) suits Auto. (b) and (d) are format myths."
    },
    {
      "q": "Adaptive presets recompute:",
      "choices": [
        "AI masks such as subject and sky for each photo",
        "File names",
        "Exports",
        "Backups"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Mask recomputation defines adaptive presets. (b), (c), and (d) are false."
    },
    {
      "q": "The hero-frame pattern is:",
      "choices": [
        "Edit every photo fully",
        "Export first",
        "Delete rejects",
        "Edit one representative photo, sync its look, then fix per-photo light"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Sync the look, individualize light. (a) wastes effort. (b) and (c) are other steps."
    },
    {
      "q": "A preset named by purpose (Series Look) beats Preset 7 because:",
      "choices": [
        "It exports faster",
        "Future you knows what it does and when to use it",
        "It includes more settings",
        "It syncs automatically"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Names document intent. (a), (c), and (d) are false."
    }
  ],
  "studyGuide": "\n<h3>Module 7 — Presets and Batch: Quick Reference</h3>\n<p><strong>Core idea:</strong> Narrow preset scope, synced looks, per-photo light fixes, reversible experiments.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Scope presets: looks exclude crop, white balance, exposure.</li>\n<li>Sync the look from a hero frame; fix exposure/WB per photo.</li>\n<li>Auto Sync edits everything selected — check its state.</li>\n<li>Snapshots freeze states; virtual copies hold alternate edits.</li>\n<li>Auto is a starting point; hand-fix backlit/snow/stage scenes.</li>\n</ul>\n<p><strong>Watch out:</strong> Unscoped presets and forgotten Auto Sync.</p>\n<p><strong>Self-check:</strong> Sync a series with Series Look and export series-01.jpg onward.</p>\n"
};
