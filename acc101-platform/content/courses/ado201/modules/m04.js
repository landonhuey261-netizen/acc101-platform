// ado201 - Module 4: Lightroom & Photo Workflow Review
module.exports = {
  "number": 4,
  "slug": "lightroom-photo-workflow-review",
  "title": "Lightroom & Photo Workflow Review",
  "estTime": "3–4 hours",
  "objectives": [
    "Review catalog setup, import, backup, and file organization in Lightroom Classic.",
    "Review culling with flags, ratings, labels, collections, and keywords.",
    "Review Develop edits: exposure, white balance, tone, colour, masks, and detail.",
    "Review presets, syncing settings, virtual copies, and non-destructive workflow.",
    "Produce the portfolio edited-photo output with web and print exports."
  ],
  "sections": [
    {
      "heading": "Catalog First: Import and Backup",
      "html": "<p>Lightroom Classic is a database-driven editor. The <strong>catalog</strong> stores previews, metadata, and edit instructions; the original photo files live in folders on disk. That separation is powerful and dangerous: move files outside Lightroom and the catalog loses track of them. Import with a consistent folder scheme, rename on import when useful, and apply copyright metadata from the start.</p>\n<p>Backup is part of workflow, not an afterthought. Back up the catalog and the photo files on separate drives, and test that a backup opens. A portfolio built on a single unbacked catalog is one drive failure away from starting over.</p>"
    },
    {
      "heading": "Culling and Organization",
      "html": "<p>The Library module is where shoots become selections. Use flags to mark picks and rejects, star ratings for quality tiers, colour labels for workflow states, and keywords for searchable subjects. <strong>Collections</strong> gather photos across folders without moving files; smart collections update themselves by rules such as rating and keyword.</p>\n<p>Cull in passes: first remove technical failures, then choose the strongest frame from each similar set, then rate the survivors. Portfolio selection uses the same discipline as Module 1 — the weakest included photo sets the level of the set.</p>"
    },
    {
      "heading": "Develop: Tone and Colour",
      "html": "<p>Develop edits are non-destructive instructions stored in the catalog. Start with white balance and exposure, then shape tone with Highlights, Shadows, Whites, and Blacks while watching the histogram for clipping. The tone curve refines contrast; colour grading and HSL controls adjust hue, saturation, and luminance by colour range.</p>\n<p>Order prevents chasing your tail: lens corrections and crop early, global tone next, local masks after, detail and output sharpening last. A preset is a starting point, not a finish — every photo still needs its own exposure and white-balance check.</p>"
    },
    {
      "heading": "Masks, Detail, and Consistency",
      "html": "<p>Masks limit edits to subjects, skies, backgrounds, or brushed areas. AI subject and sky masks speed selection, but edges still need inspection at 100% zoom. Noise reduction and sharpening trade against each other; over-sharpening creates halos, over-smoothing destroys texture. Judge detail at 100%, not fit-to-screen.</p>\n<p>Consistency across a set comes from syncing settings and using virtual copies for alternate treatments. Sync white balance and lens corrections across a shoot, then adjust exposure per frame. Virtual copies let one original carry a colour and a black-and-white version without duplicating the file.</p>"
    },
    {
      "heading": "Export for Portfolio, Print, and Clients",
      "html": "<p>Export settings decide what the viewer actually sees. Web exports are sRGB JPEGs sized to display dimensions with output sharpening for screen. Print exports keep full resolution, use the printer's colour space or profile workflow, and sharpen for paper type. Watermarks and metadata inclusion are delivery decisions, not defaults to forget.</p>\n<p>For the portfolio, export an edited-photo set that matches the purpose sentence: consistent colour, honest retouching, correct sizes. The app cannot grade the photos; your histogram checks, 100% detail inspection, and export proof viewed outside Lightroom are the evidence.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Catalog",
      "def": "The Lightroom database storing previews, metadata, and edit instructions for photos."
    },
    {
      "term": "Collection",
      "def": "A virtual grouping of photos across folders without moving the files."
    },
    {
      "term": "Smart collection",
      "def": "A collection that updates automatically by rules such as rating or keyword."
    },
    {
      "term": "Pick flag",
      "def": "A marker for selected photos; rejects are marked for removal from the set."
    },
    {
      "term": "White balance",
      "def": "The setting that makes neutral colours neutral under the light that was present."
    },
    {
      "term": "Histogram clipping",
      "def": "Tones piling at pure black or white, losing detail at the extremes."
    },
    {
      "term": "Preset",
      "def": "A saved set of Develop settings applied as a starting point for editing."
    },
    {
      "term": "Sync settings",
      "def": "Copying Develop settings from one photo to others for consistency."
    },
    {
      "term": "Virtual copy",
      "def": "An alternate edit of the same original file without duplicating the photo."
    },
    {
      "term": "Mask",
      "def": "A selection limiting an edit to a subject, sky, background, or brushed area."
    },
    {
      "term": "Output sharpening",
      "def": "Final sharpening chosen for the destination, such as screen or glossy paper."
    },
    {
      "term": "Non-destructive edit",
      "def": "An edit stored as instructions so the original file remains unchanged."
    }
  ],
  "video": {
    "title": "Lightroom Classic Tutorial For Beginners - Part 1",
    "embedUrl": "https://www.youtube.com/embed/UGxc4EvVZac",
    "note": "Watch the Library-to-Develop flow: catalog discipline first, then culling, then edits, then export presets.",
    "more": [
      {
        "title": "THE BEST Lightroom Develop Module Tutorial For Beginners - Complete Guide",
        "url": "https://www.youtube.com/watch?v=UiHSQArfoNk"
      },
      {
        "title": "How to Properly Set up a Lightroom Classic Catalog",
        "url": "https://www.youtube.com/watch?v=SqwAq3f7W_8"
      },
      {
        "title": "Lightroom Classic Export Presets - Supercharge Your Workflow",
        "url": "https://www.youtube.com/watch?v=PTUNMFTe4Nw"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1 — Catalog and import setup.</strong> Open Adobe Lightroom Classic. Create or open a portfolio catalog, import a shoot into dated folders, apply a metadata preset with your name and copyright, and back up the catalog. Confirm no photos show as missing. Save/export: save the catalog backup and export a contact-sheet PDF of the import. Self-check against this checklist before marking it done: folders match the catalog, metadata is present, the backup opens, and no missing-photo badges remain. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Lightroom Classic and save the editable source file before exporting. Step 2: Export exactly as specified (save the catalog backup and export a contact-sheet PDF of the import) and reopen the exported file to confirm it looks and plays/prints as intended. Step 3: Self-check — folders match the catalog, metadata is present, the backup opens, and no missing-photo badges remain. If any item fails, fix the source file and export again; do not edit the export to hide a source problem.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2 — Cull to a portfolio set.</strong> Open Adobe Lightroom Classic. Cull the shoot in passes: reject technical failures, flag picks, rate survivors, add keywords, and build a Portfolio collection plus a smart collection for 4-star-and-above picks. Save/export: export a web contact sheet JPG set of the picks at 2048 px long edge, sRGB. Self-check against this checklist before marking it done: every pick has a reason, duplicates are reduced to the strongest frame, keywords find the set by search, and the smart collection updates when ratings change. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Lightroom Classic and save the editable source file before exporting. Step 2: Export exactly as specified (export a web contact sheet JPG set of the picks at 2048 px long edge, sRGB) and reopen the exported file to confirm it looks and plays/prints as intended. Step 3: Self-check — every pick has a reason, duplicates are reduced to the strongest frame, keywords find the set by search, and the smart collection updates when ratings change. If any item fails, fix the source file and export again; do not edit the export to hide a source problem.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3 — Develop consistency pass.</strong> Open Adobe Lightroom Classic. Correct white balance and exposure on the hero photo, sync lens corrections and white balance to the set, then adjust exposure per frame. Use masks for subject and sky where needed and inspect edges at 100%. Save/export: save a Develop preset from the hero edit and export sRGB JPEGs at quality 80. Self-check against this checklist before marking it done: histograms avoid unintended clipping, skin tones stay natural, mask edges show no halos at 100%, and the set looks consistent side by side. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Lightroom Classic and save the editable source file before exporting. Step 2: Export exactly as specified (save a Develop preset from the hero edit and export sRGB JPEGs at quality 80) and reopen the exported file to confirm it looks and plays/prints as intended. Step 3: Self-check — histograms avoid unintended clipping, skin tones stay natural, mask edges show no halos at 100%, and the set looks consistent side by side. If any item fails, fix the source file and export again; do not edit the export to hide a source problem.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4 — Virtual copy treatments.</strong> Open Adobe Lightroom Classic. Create virtual copies of one strong photo: colour, black-and-white, and a tighter crop. Name the copies clearly and choose the treatment that best serves the portfolio purpose. Save/export: export all three versions as sRGB JPEGs with the treatment in the filename. Self-check against this checklist before marking it done: the original file is unchanged, each version is intentional, and the chosen version matches the purpose sentence. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Lightroom Classic and save the editable source file before exporting. Step 2: Export exactly as specified (export all three versions as sRGB JPEGs with the treatment in the filename) and reopen the exported file to confirm it looks and plays/prints as intended. Step 3: Self-check — the original file is unchanged, each version is intentional, and the chosen version matches the purpose sentence. If any item fails, fix the source file and export again; do not edit the export to hide a source problem.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5 — Print and web export presets.</strong> Open Adobe Lightroom Classic. Build two export presets: Portfolio Web (sRGB JPEG, 2048 px, screen sharpening) and Portfolio Print (full-size TIFF or high-quality JPEG, 300 ppi, paper sharpening). Export the same photo both ways. Save/export: save both presets and export one web JPG plus one print file. Self-check against this checklist before marking it done: the web file is sRGB and correctly sized, the print file keeps full resolution, filenames identify the destination, and both open outside Lightroom. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Lightroom Classic and save the editable source file before exporting. Step 2: Export exactly as specified (save both presets and export one web JPG plus one print file) and reopen the exported file to confirm it looks and plays/prints as intended. Step 3: Self-check — the web file is sRGB and correctly sized, the print file keeps full resolution, filenames identify the destination, and both open outside Lightroom. If any item fails, fix the source file and export again; do not edit the export to hide a source problem.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6 — Lightroom-to-Photoshop handoff.</strong> Open Adobe Lightroom Classic and Adobe Photoshop. Send one portfolio photo from Lightroom to Photoshop for a local retouch that Lightroom cannot do cleanly, using Edit In with a TIFF or PSD copy. Save back so the edited copy appears beside the original in Lightroom. Save/export: save the returned PSD/TIFF in the catalog and export a final sRGB portfolio JPG. Self-check against this checklist before marking it done: the original remains untouched, the returned file is stacked or clearly named, retouching is natural at 100%, and the final export matches the portfolio set. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Lightroom Classic and Adobe Photoshop and save the editable source file before exporting. Step 2: Export exactly as specified (save the returned PSD/TIFF in the catalog and export a final sRGB portfolio JPG) and reopen the exported file to confirm it looks and plays/prints as intended. Step 3: Self-check — the original remains untouched, the returned file is stacked or clearly named, retouching is natural at 100%, and the final export matches the portfolio set. If any item fails, fix the source file and export again; do not edit the export to hide a source problem.</p>"
    }
  ],
  "quiz": [
    {
      "module": 4,
      "q": "Moving photo folders in the operating system instead of inside Lightroom usually causes:",
      "choices": [
        "Missing-photo warnings because the catalog still points to the old location",
        "Automatic keyword updates",
        "Faster Develop performance",
        "Automatic backup of the catalog"
      ],
      "answer": 0,
      "explanation": "Correct: (a). The catalog tracks file paths; moving files outside Lightroom breaks those paths. (b) is wrong: keywords are metadata, not repaired by folder moves. (c) is wrong: performance does not improve from broken links. (d) is wrong: backups must be made deliberately."
    },
    {
      "module": 4,
      "q": "A smart collection is best used to:",
      "choices": [
        "Move files into a new folder",
        "Gather photos automatically by rules such as rating, flag, and keyword",
        "Apply sharpening on export",
        "Replace the catalog backup"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Smart collections update themselves when photos meet the rule set. (a) is wrong: collections do not move source files. (c) is wrong: sharpening is an export or Develop decision. (d) is wrong: backups protect the catalog; collections organize views."
    },
    {
      "module": 4,
      "q": "The safest Develop order for a typical photo is:",
      "choices": [
        "Sharpening first, then exposure",
        "Export first, then white balance",
        "Lens corrections and crop, global tone and white balance, local masks, detail last",
        "Saturation first, then histogram check"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Global corrections come before local work, and detail is judged last at final size. (a) is wrong: early sharpening is undone by later resizing and tone changes. (b) is wrong: export ends the workflow; it cannot precede editing. (d) is wrong: saturation before tone hides exposure problems."
    },
    {
      "module": 4,
      "q": "A histogram piled against the right edge warns of:",
      "choices": [
        "Perfect exposure",
        "Excess keywords",
        "A missing catalog",
        "Highlight clipping with lost detail in bright areas"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Tones at pure white have no detail left to recover in the rendered file. (a) is wrong: clipping is a warning, not proof of perfection. (b) is wrong: keywords do not appear in histograms. (c) is wrong: catalog problems show as missing files, not tone piles."
    },
    {
      "module": 4,
      "q": "Syncing settings across a shoot is most appropriate for:",
      "choices": [
        "White balance and lens corrections, with exposure still checked per frame",
        "Identical crops on every photo",
        "Deleting rejects automatically",
        "Renaming the catalog"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Shared conditions sync well; per-frame exposure still varies with the subject and light. (b) is wrong: crops depend on composition per frame. (c) is wrong: rejects are a culling decision, not a sync result. (d) is wrong: catalog names are file management, not Develop sync."
    },
    {
      "module": 4,
      "q": "Capstone review: a virtual copy lets you:",
      "choices": [
        "Back up the catalog automatically",
        "Keep alternate edits of one original without duplicating the photo file",
        "Print without exporting",
        "Convert RAW files to JPEG permanently"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Virtual copies store separate edit instructions for the same original. (a) is wrong: backups are separate catalog operations. (c) is wrong: printing still uses print settings and output choices. (d) is wrong: exports create JPEGs; virtual copies do not convert originals."
    },
    {
      "module": 4,
      "q": "For a portfolio website, the correct export is usually:",
      "choices": [
        "CMYK TIFF at 300 ppi",
        "RAW files with no edits applied",
        "sRGB JPEG sized to display dimensions with screen output sharpening",
        "PNG at full camera resolution for every photo"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Web delivery needs sRGB colour, sensible pixel dimensions, and screen sharpening. (a) is wrong: CMYK and 300 ppi are print-oriented choices. (b) is wrong: RAW files are not web-ready finals. (d) is wrong: full-resolution PNGs are heavy and unnecessary for display."
    },
    {
      "module": 4,
      "q": "Mask edges should be judged:",
      "choices": [
        "Only in fit-to-screen view",
        "From the histogram alone",
        "After deleting the original",
        "At 100% zoom, where halos and missed areas are visible"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Detail and mask quality are only visible at actual pixels. (a) is wrong: fit view hides edge errors. (b) is wrong: histograms show tone distribution, not edge quality. (c) is wrong: originals are never deleted to judge an edit."
    }
  ],
  "studyGuide": "\n<h3>Module 4 — Lightroom &amp; Photo Workflow Review: Quick Reference</h3>\n<p><strong>Catalog:</strong> Database plus folders; move files inside Lightroom; back up catalog and photos.</p>\n<p><strong>Cull:</strong> Flags, ratings, labels, keywords, collections. Strongest frame wins.</p>\n<p><strong>Develop:</strong> White balance and exposure first, masks after, detail at 100% last.</p>\n<p><strong>Consistency:</strong> Sync shared settings, adjust exposure per frame, virtual copies for treatments.</p>\n<p><strong>Export:</strong> Web = sRGB sized JPEG; print = full resolution with paper sharpening. Portfolio output: edited-photo set.</p>\n"
};
