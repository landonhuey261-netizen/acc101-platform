// ado102 - Module 2: Opening, Saving & File Formats
module.exports = {
  "number": 2,
  "slug": "files-and-formats",
  "title": "Opening, Saving & File Formats",
  "estTime": "3–4 hours",
  "objectives": [
    "Open photos and Camera Raw files correctly.",
    "Save layered PSD masters and export copies.",
    "Choose JPEG, PNG, TIFF, and PSD appropriately.",
    "Understand resolution and color profiles for output.",
    "Avoid destructive saves that discard layers."
  ],
  "sections": [
    {
      "heading": "Opening Photos Safely",
      "html": "<p>Open photos through File Open or drag copies into Photoshop. Raw files open in Camera Raw first for exposure and white-balance adjustments before pixel editing. JPEGs open directly but carry less editing latitude because compression already discarded data. Start from the best original available.</p>\n<p>Never open the sole original for experimental edits. Copy first, then open the copy. Document tabs show file name, zoom, and color mode. Check color mode before editing so print and screen work do not mix accidentally.</p>"
    },
    {
      "heading": "Saving Masters Versus Exports",
      "html": "<p>Save working files as PSD to preserve layers, masks, and text. Export flattened copies for sharing or printing. Save As creates new versions; Export As creates deliverables. Confusing these steps causes lost layers when a JPEG overwrites a master.</p>\n<p>Name masters and exports distinctly: portrait-master.psd versus portrait-web.jpg. Keep masters in Work, exports in Exports. Future edits always start from masters, never from compressed exports.</p>"
    },
    {
      "heading": "Formats Compared",
      "html": "<p>JPEG suits photographs with small files and slight quality loss. PNG suits graphics, transparency, and crisp edges. TIFF suits high-quality print workflows with large files. PSD suits layered masters. Each format trades size, quality, and editability; choose by destination, not habit.</p>\n<p>Repeated JPEG saving degrades quality each time. Edit in PSD, export JPEG once at final size. PNG files for photos grow huge without benefit. TIFF preserves quality but burdens web delivery. Right format respects both quality and audience.</p>"
    },
    {
      "heading": "Resolution and Profiles",
      "html": "<p>Pixel dimensions determine print size at a chosen PPI. Color profiles describe how colors should display; sRGB suits web delivery, print workflows may require specific profiles. Embed profiles in exports so other software displays colors predictably. Missing profiles cause dull or shifted colors.</p>\n<p>Check Image Size before exporting. Resize copies, not masters, for each destination. Sharpen after resizing for final output. Document export settings so repeat deliveries match.</p>"
    },
    {
      "heading": "Safe Saving Habits",
      "html": "<p>Save early and often with version numbers at milestones. Photoshop recovery helps after crashes but does not replace deliberate saves and backups. Close files cleanly and verify exports open. Small habits prevent the most common beginner losses.</p>\n<p>End this module with a master PSD and two exports sized for web and print. Compare file sizes and sharpness. Understanding trade-offs now prevents delivery mistakes later.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "PSD",
      "def": "Photoshop layered master format."
    },
    {
      "term": "JPEG",
      "def": "Compressed photo format with quality loss."
    },
    {
      "term": "PNG",
      "def": "Format for transparency and crisp graphics."
    },
    {
      "term": "TIFF",
      "def": "High-quality print format with large files."
    },
    {
      "term": "Camera Raw",
      "def": "Tool for adjusting raw photos before editing."
    },
    {
      "term": "Raw file",
      "def": "Unprocessed sensor data with wide editing latitude."
    },
    {
      "term": "Color profile",
      "def": "Data describing how colors should display."
    },
    {
      "term": "Export As",
      "def": "Command creating flattened deliverable copies."
    },
    {
      "term": "Flatten",
      "def": "Merging layers into one, discarding editability."
    },
    {
      "term": "PPI",
      "def": "Pixels per inch for print sizing."
    }
  ],
  "video": {
    "title": "Opening, Editing & Saving in Photoshop - Day 2",
    "embedUrl": "https://www.youtube.com/embed/yYm2SN0IOaU",
    "note": "Watch the save-versus-export distinction, then repeat it with your practice photo.",
    "more": [
      {
        "title": "Exploring File Formats in Photoshop - Day 3",
        "embedUrl": "https://www.youtube.com/embed/lLQ3miK4GQE",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      },
      {
        "title": "Taking a Tour of Photoshop - Day 1",
        "embedUrl": "https://www.youtube.com/embed/lgIFyMd_TzE",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      },
      {
        "title": "Exporting Images in Photoshop - Day 28",
        "embedUrl": "https://www.youtube.com/embed/8HwUwsHb9Pc",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open your practice copy in Photoshop. Save As edited-photo-master.psd in Work. Self-check: layers remain after reopening.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: master preserves layers; original untouched. Never overwrite masters with JPEGs.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe Photoshop. Export edited-photo-web.jpg at 1200 pixels wide in sRGB. Self-check: JPEG opens and looks sharp on screen.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: dimensions and profile correct; file is web-sized. Keep master unchanged.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe Photoshop. Export a print TIFF or high-quality JPEG at 300 PPI for 4 inches wide (1200 pixels). Self-check: pixel math is written on a Notes layer.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: math correct (4×300=1200); export opens. Note format trade-offs.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe Photoshop. Save a versioned copy edited-photo-master-v02.psd before a test change. Self-check: v01 remains unchanged.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: versions tracked; recovery possible. Delete no masters.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe Photoshop. Compare JPEG saved three times versus one export from master at 200 percent zoom. Self-check: repeated saves show more artifacts.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: difference observed honestly. Always export once from master. The app cannot grade files — your zoom check is evidence.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe Photoshop. Back up masters and exports separately. Self-check: backup master opens with layers.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: backup verified; naming distinguishes masters from exports.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Saving a layered edit only as JPEG loses:",
      "choices": [
        "Layers and future editability",
        "Resolution",
        "Color",
        "File name"
      ],
      "answer": 0,
      "explanation": "Correct: (a). JPEG flattens and compresses. (b) is wrong: pixels remain but layers vanish. (c) is wrong: color persists compressed. (d) is wrong: names remain."
    },
    {
      "q": "Raw files offer more editing latitude because they:",
      "choices": [
        "Are smaller",
        "Are vector",
        "Retain unprocessed sensor data",
        "Need no backup"
      ],
      "answer": 2,
      "explanation": "Correct: (c). More data survives adjustments. (a) is wrong: raws are larger. (b) is wrong: raws are raster data. (d) is wrong: backups remain essential."
    },
    {
      "q": "Repeated JPEG saves degrade quality because each save:",
      "choices": [
        "Adds layers",
        "Recompresses and discards data again",
        "Increases PPI",
        "Embeds fonts"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Lossy compression accumulates. (a) is wrong: JPEGs hold no layers. (c) is wrong: PPI is metadata. (d) is wrong: fonts belong to documents."
    },
    {
      "q": "A 5-inch print at 300 PPI needs:",
      "choices": [
        "500 pixels",
        "300 pixels",
        "50 pixels",
        "1500 pixels"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 5×300=1500. (a) is wrong: uses 100 PPI. (b) is wrong: ignores width. (c) is wrong: divides incorrectly."
    },
    {
      "q": "PNG beats JPEG for:",
      "choices": [
        "Smallest photos",
        "Layered masters",
        "Transparency and crisp graphic edges",
        "Raw editing"
      ],
      "answer": 2,
      "explanation": "Correct: (c). PNG preserves alpha and edges. (a) is wrong: JPEG smaller for photos. (b) is wrong: PSD holds layers. (d) is wrong: Camera Raw handles raws."
    },
    {
      "q": "Future edits should start from:",
      "choices": [
        "Layered PSD masters",
        "Web JPEG exports",
        "Screenshots",
        "Prints"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Masters retain full data. (b) is wrong: exports are compressed. (c) is wrong: screenshots lose quality. (d) is wrong: prints cannot be edited digitally."
    },
    {
      "q": "Embedding color profiles helps by:",
      "choices": [
        "Shrinking files",
        "Licensing images",
        "Adding layers",
        "Making colors display predictably elsewhere"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Profiles guide display. (a) is wrong: size effect minimal. (b) is wrong: rights are legal. (c) is wrong: layers are structural."
    },
    {
      "q": "Export As differs from Save As because Export As:",
      "choices": [
        "Preserves layers",
        "Creates flattened deliverable copies",
        "Backs up files",
        "Sets resolution"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Exports serve delivery. (a) is wrong: exports flatten. (c) is wrong: backups are copies elsewhere. (d) is wrong: sizing is a setting within export."
    }
  ],
  "studyGuide": "\n<h3>Module 2 — Opening, Saving & File Formats: Quick Reference</h3>\n<p><strong>Core idea:</strong> Keep layered masters, export sized copies once, and choose formats by destination.</p>\n<p><strong>Key terms:</strong> PSD · JPEG · PNG · TIFF · Camera Raw · Raw file · Color profile · Export As.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>PSD for masters, JPEG/PNG/PDF for delivery.</li>\n<li>Pixels equal inches times PPI.</li>\n<li>Never re-edit compressed exports.</li>\n</ul>\n<p><strong>Watch out:</strong> One JPEG overwrite can destroy layered work; separate masters from exports.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking, then open the Adobe app and repeat the module's hands-on steps on a practice copy. The app cannot grade your creative file — use the assignment checklists to judge it yourself. If you can do both, you have this module.</p>\n"
};
