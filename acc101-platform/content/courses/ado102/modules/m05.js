// ado102 - Module 5: Crop, Straighten & Resize
module.exports = {
  "number": 5,
  "slug": "crop-resize",
  "title": "Crop, Straighten & Resize",
  "estTime": "3–4 hours",
  "objectives": [
    "Crop for composition without deleting pixels permanently.",
    "Straighten horizons and correct perspective basics.",
    "Resize images for print and screen correctly.",
    "Use aspect ratios and rule-of-thirds overlays.",
    "Avoid upscaling damage when resizing."
  ],
  "sections": [
    {
      "heading": "Cropping With Purpose",
      "html": "<p>Cropping trims edges to improve composition, remove distractions, and fit aspect ratios. Crop to strengthen subjects and remove dead space. Rule-of-thirds overlays guide placement so horizons and subjects avoid dead center when dynamic balance suits the brief.</p>\n<p>Keep Delete Cropped Pixels off so cropped areas remain recoverable outside the canvas. Non-destructive cropping lets you recompose later. Destructive cropping discards pixels forever.</p>"
    },
    {
      "heading": "Straightening and Perspective",
      "html": "<p>Straighten horizons by drawing along true horizontal or vertical lines. Crooked horizons distract viewers instantly. Perspective correction fixes converging verticals in architecture within limits; excessive correction stretches pixels and softens detail. Correct modestly and crop resulting edges.</p>\n<p>Content-Aware Crop can fill small missing corners after straightening, but invented pixels suit simple backgrounds only. Complex scenes need manual repair. Judge fills at 100 percent before accepting them.</p>"
    },
    {
      "heading": "Resizing Correctly",
      "html": "<p>Image Size controls pixel dimensions and print size. Resampling adds or removes pixels when dimensions change. Downscaling for web discards pixels safely from copies. Upscaling invents pixels and softens; start from largest masters and avoid enlarging small exports.</p>\n<p>Canvas Size changes document area without scaling the photo, useful for adding borders or space. Confusing Image Size with Canvas Size causes accidental scaling. Read dialogs carefully before confirming.</p>"
    },
    {
      "heading": "Aspect Ratios and Output Sizes",
      "html": "<p>Aspect ratio is width-to-height shape: square, 4:3, 16:9, and print sizes like 4x6. Crop to destination ratio before exporting so platforms do not crop unpredictably. Social, print, and web placements each demand specific ratios and pixel dimensions.</p>\n<p>Export sized copies per destination from one master. Name files by size. Inspect each export at final display size. One master, many correct sizes, is professional workflow.</p>"
    },
    {
      "heading": "Composition Checks",
      "html": "<p>After cropping, check edges for cut-off limbs, half objects, and tangent lines where edges awkwardly touch subjects. Leave breathing room around subjects unless tight cropping is intentional. View thumbnails to confirm focal strength survives small sizes.</p>\n<p>Save cropped masters with pixels preserved. Export final crops only at delivery. Recomposition remains possible when clients request different ratios.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Crop tool",
      "def": "Tool trimming image edges."
    },
    {
      "term": "Aspect ratio",
      "def": "Width-to-height shape of an image."
    },
    {
      "term": "Straighten",
      "def": "Leveling crooked horizons or verticals."
    },
    {
      "term": "Rule of thirds",
      "def": "Composition guide dividing frame into nine parts."
    },
    {
      "term": "Resampling",
      "def": "Adding or removing pixels during resizing."
    },
    {
      "term": "Image Size",
      "def": "Dialog for pixel dimensions and resolution."
    },
    {
      "term": "Canvas Size",
      "def": "Dialog changing document area without scaling photo."
    },
    {
      "term": "Delete Cropped Pixels",
      "def": "Destructive option discarding cropped areas."
    },
    {
      "term": "Content-Aware Crop",
      "def": "Automatic fill for missing corners."
    },
    {
      "term": "Horizon",
      "def": "Line where sky meets land or sea."
    }
  ],
  "video": {
    "title": "How to Crop & Resize Images in Photoshop | Day 10",
    "embedUrl": "https://www.youtube.com/embed/Hfptll-fPnQ",
    "note": "Watch crop ratios and straightening, then apply both to your practice photo.",
    "more": [
      {
        "title": "Crop & Expand in Photoshop - Day 13",
        "embedUrl": "https://www.youtube.com/embed/Y8mn2bXH4ps",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      },
      {
        "title": "DPI vs. PPI Explained: Beginner's Guide to Image Resolution in Photoshop",
        "embedUrl": "https://www.youtube.com/embed/Fg1ArP3H6jI",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      },
      {
        "title": "How to Create Selections in Photoshop | Day 5",
        "embedUrl": "https://www.youtube.com/embed/Erfx1cqM1Hs",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Photoshop. Open master. Crop to 4:5 ratio with Delete Cropped Pixels off. Save as new version. Self-check: expanding crop restores hidden pixels.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: non-destructive crop proven; composition improves. Keep original framing recoverable.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe Photoshop. Straighten the horizon using the Straighten tool. Export edited-photo-v04.jpg. Self-check: horizon is level at fit view.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: leveling succeeds without excessive corner loss. Repair corners honestly.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe Photoshop. Resize a copy to 1080 pixels wide for web. Self-check: master pixel dimensions unchanged. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: copy resized; master preserved. Sharpen copy lightly after resizing.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe Photoshop. Create a square social crop from master. Export social-square.jpg. Self-check: subject remains complete without awkward edge cuts.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: square composition works; no accidental limb cuts. Adjust crop position.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe Photoshop. Calculate print pixels for 8 inches at 300 PPI on Notes layer. Self-check: answer 2400 is recorded and export matches.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: math correct; export dimensions match. The app cannot grade crops — edge checks are your review.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe Photoshop. Back up master and exports. Self-check: backup crop remains non-destructive.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: backup verified; cropped pixels recoverable.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Delete Cropped Pixels off preserves:",
      "choices": [
        "Cropped pixels for later recomposition",
        "File size",
        "Color profiles",
        "Layers"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Hidden pixels remain available. (b) is wrong: files may grow. (c) is wrong: profiles are color data. (d) is wrong: layers are separate."
    },
    {
      "q": "An 8-inch print at 300 PPI needs:",
      "choices": [
        "800 pixels",
        "300 pixels",
        "2400 pixels",
        "80 pixels"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 8×300=2400. (a) is wrong: uses 100 PPI. (b) is wrong: ignores width. (d) is wrong: divides incorrectly."
    },
    {
      "q": "Upscaling small exports for print causes:",
      "choices": [
        "Sharper prints",
        "Softness from invented pixels",
        "Vector quality",
        "Smaller files"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Missing detail cannot be created. (a) is wrong: enlargement softens. (c) is wrong: raster stays raster. (d) is wrong: dimensions grow."
    },
    {
      "q": "Canvas Size differs from Image Size because Canvas Size:",
      "choices": [
        "Scales photos",
        "Deletes layers",
        "Sets profiles",
        "Changes document area without scaling photo"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Area changes, pixels stay. (a) is wrong: Image Size scales. (b) is wrong: layers persist. (c) is wrong: profiles are color."
    },
    {
      "q": "Crooked horizons distract because viewers:",
      "choices": [
        "Love geometry",
        "Need CMYK",
        "Expect level reference lines in scenes",
        "Prefer blur"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Tilt signals error. (a) is wrong: expectation, not preference, drives distraction. (b) is wrong: color mode is separate. (d) is wrong: sharpness is separate."
    },
    {
      "q": "Cropping to destination ratio before export prevents:",
      "choices": [
        "Platforms cropping unpredictably",
        "All edits",
        "Licensing issues",
        "Backup needs"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Controlled ratios protect composition. (b) is wrong: edits remain needed. (c) is wrong: rights are legal. (d) is wrong: backups persist."
    },
    {
      "q": "Content-Aware Crop fills suit:",
      "choices": [
        "Complex faces",
        "Text areas",
        "Print bleeds",
        "Simple backgrounds with small missing corners"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Invented pixels need simple surroundings. (a) is wrong: faces reveal invention. (b) is wrong: text garbles. (c) is wrong: bleed is setup."
    },
    {
      "q": "Tangent edges where objects awkwardly touch frame edges should be:",
      "choices": [
        "Kept always",
        "Adjusted with breathing room or decisive tighter crop",
        "Sharpened",
        "Flattened"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Space resolves awkward contact. (a) is wrong: tangents distract. (c) is wrong: sharpening highlights flaws. (d) is wrong: flattening is structural."
    }
  ],
  "studyGuide": "\n<h3>Module 5 — Crop, Straighten & Resize: Quick Reference</h3>\n<p><strong>Core idea:</strong> Crop non-destructively, straighten honestly, and resize copies from masters.</p>\n<p><strong>Key terms:</strong> Crop tool · Aspect ratio · Straighten · Rule of thirds · Resampling · Image Size · Canvas Size · Delete Cropped Pixels.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Delete Cropped Pixels stays off.</li>\n<li>Pixels equal inches times PPI.</li>\n<li>Crop to destination ratios.</li>\n</ul>\n<p><strong>Watch out:</strong> Never upscale small exports; return to masters for larger sizes.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking, then open the Adobe app and repeat the module's hands-on steps on a practice copy. The app cannot grade your creative file — use the assignment checklists to judge it yourself. If you can do both, you have this module.</p>\n"
};
