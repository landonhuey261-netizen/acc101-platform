// ado101 - Module 6: Images: Raster vs Vector, Resolution & File Formats
module.exports = {
  "number": 6,
  "slug": "images-and-formats",
  "title": "Images: Raster vs Vector, Resolution & File Formats",
  "estTime": "3–4 hours",
  "objectives": [
    "Tell raster and vector graphics apart and choose correctly.",
    "Calculate pixel dimensions for print and screen.",
    "Choose JPEG, PNG, PSD, AI, PDF, and SVG appropriately.",
    "Avoid upscaling damage and oversized exports.",
    "Prepare images correctly for a brand board and poster."
  ],
  "sections": [
    {
      "heading": "Raster Versus Vector",
      "html": "<p>Raster images are grids of pixels, like photographs. Enlarge them too much and they blur or pixelate because pixels stretch. Vector graphics are mathematical paths, like logos and icons. Vectors scale to any size without losing sharpness because the math redraws cleanly.</p>\n<p>Choose by content. Photos belong in raster formats edited in Photoshop. Logos, icons, and type-heavy graphics belong in vector formats built in Illustrator. Using a tiny raster logo on a large banner guarantees blur. Using vector tools for photo retouching wastes effort. Right tool, right graphic.</p>"
    },
    {
      "heading": "Resolution Without Myths",
      "html": "<p>Resolution for print is commonly 300 pixels per inch at final size. A 4-inch-wide print needs 1200 pixels across. Screen images need enough pixels for their display size; extra pixels only add file weight. Pixels are what matter most: total width and height determine quality.</p>\n<p>Calculate before exporting: inches multiplied by PPI equals pixels. Upscaling a small image invents pixels and softens detail; software cannot create true detail that was never captured. Start with the largest original available, edit on copies, and export sized copies for each use.</p>"
    },
    {
      "heading": "Choosing File Formats",
      "html": "<p>PSD is Photoshop's layered working format; keep it as your master. JPEG suits photos for web and print delivery with small files but lossy compression. PNG suits graphics needing transparency or crisp edges. PDF suits print delivery and documents. AI is Illustrator's working format, and SVG suits scalable web graphics.</p>\n<p>Never deliver only a flattened JPEG when future edits may be needed. Keep layered masters (PSD or AI) plus exported copies. Name exports by use, such as poster-print.pdf and poster-web.png. Clear names prevent sending a web file to a printer or a huge print file to a website.</p>"
    },
    {
      "heading": "Preparing Images Honestly",
      "html": "<p>Use only images you own or have licensed. Downloading a search result does not grant rights. Stock libraries, your own photos, and properly licensed assets keep work legal. Record sources for client work. Copyright mistakes can force redesigns and create liability.</p>\n<p>Prepare images non-destructively: work on copies, keep originals untouched, and use adjustment layers. Sharpen lightly after resizing for final output, not before. Check edges and skin tones at 100 percent zoom. Honest preparation respects both the image and the audience.</p>"
    },
    {
      "heading": "Sizing for Your Projects",
      "html": "<p>Your brand board needs crisp logo and type areas; vector elements stay sharp at any export size. Your poster needs print pixels: width in inches times 300. Social versions need smaller pixel dimensions and sRGB color. One master, several sized exports, is the professional pattern.</p>\n<p>Export each version deliberately and inspect it. Open the file outside the editor, zoom to 100 percent, and check text edges and photo detail. If text blurs, check whether it was rasterized too small. Fix sizing at the source rather than sharpening a bad export.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Raster",
      "def": "Pixel-grid image such as a photograph."
    },
    {
      "term": "Vector",
      "def": "Path-based graphic that scales without blur."
    },
    {
      "term": "Pixel",
      "def": "Smallest unit of a raster image."
    },
    {
      "term": "PPI",
      "def": "Pixels per inch at final size."
    },
    {
      "term": "PSD",
      "def": "Photoshop layered working format."
    },
    {
      "term": "JPEG",
      "def": "Compressed photo format with lossy quality trade-off."
    },
    {
      "term": "PNG",
      "def": "Format supporting transparency and crisp graphics."
    },
    {
      "term": "SVG",
      "def": "Scalable vector format for web graphics."
    },
    {
      "term": "Upscaling",
      "def": "Enlarging an image beyond its captured detail."
    },
    {
      "term": "Master file",
      "def": "Layered source kept for future edits."
    }
  ],
  "video": {
    "title": "DPI vs. PPI Explained: Beginner's Guide to Image Resolution in Photoshop",
    "embedUrl": "https://www.youtube.com/embed/Fg1ArP3H6jI",
    "note": "Watch the pixel calculations, then repeat them for your poster size before exporting.",
    "more": [
      {
        "title": "Exploring File Formats in Photoshop - Day 3",
        "embedUrl": "https://www.youtube.com/embed/lLQ3miK4GQE",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      },
      {
        "title": "Graphic Design Basics | FREE COURSE",
        "embedUrl": "https://www.youtube.com/embed/GQS7wPujL2k",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      },
      {
        "title": "Beginning Graphic Design: Fundamentals",
        "embedUrl": "https://www.youtube.com/embed/YqQx75OPRa0",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In Photoshop, open your poster file and check Image Size. Confirm pixel dimensions equal inches times 300. Save a corrected copy if needed. Self-check: write the math on a Notes layer.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: math is shown and correct; dimensions match print need. Resize from the master, never by upscaling a small export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe Photoshop. Export poster-print.pdf and poster-web.png from the same master. Self-check: PDF suits print size; PNG opens quickly and text stays sharp at display size.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: two correctly named exports exist; each fits its use. Re-export any file sent to the wrong destination.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Place a vector-style logo shape and a photo side by side in Photoshop. Export at 200 percent view screenshot note. Self-check: you can explain which blurs when enlarged and why.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: explanation names pixels versus paths; master remains layered. The app cannot grade the image — your explanation is the check.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe Photoshop. Create an image-source log text layer listing each image origin and license. Save. Self-check: every image is owned or licensed; unknown sources are removed.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: log is complete; unlicensed images are gone. Replace risky images before delivery.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe Photoshop. Export a social version 1080 pixels wide in sRGB. Self-check: file is far smaller than print file yet sharp on a phone.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: dimensions and color mode suit screen; phone check passes. Keep print master unchanged.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe Photoshop. Back up masters and exports in separate folders. Self-check: you can find PSD master, print PDF, and web PNG in under a minute.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: organization is clear; backup opens. Rename any vague files now.</p>"
    }
  ],
  "quiz": [
    {
      "q": "A logo that must scale from business card to banner should be:",
      "choices": [
        "Vector artwork",
        "A small JPEG",
        "A screenshot",
        "A scanned print"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Vectors redraw sharply at any size. (b) is wrong: small rasters pixelate. (c) is wrong: screenshots are low-resolution rasters. (d) is wrong: scans capture limited pixels."
    },
    {
      "q": "A print 6 inches wide at 300 PPI needs:",
      "choices": [
        "600 pixels",
        "300 pixels",
        "1800 pixels",
        "60 pixels"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 6 times 300 equals 1800. (a) is wrong: it uses 100 PPI. (b) is wrong: it ignores width. (d) is wrong: it divides instead of multiplying."
    },
    {
      "q": "Upscaling a tiny photo for a poster mainly causes:",
      "choices": [
        "Sharper detail",
        "Softness, because true detail was never captured",
        "Vector conversion",
        "Smaller files"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Invented pixels cannot restore detail. (a) is wrong: enlargement softens. (c) is wrong: format stays raster. (d) is wrong: larger dimensions grow files."
    },
    {
      "q": "The safest master to keep for future Photoshop edits is:",
      "choices": [
        "Flattened JPEG only",
        "Phone screenshot",
        "Printed copy",
        "Layered PSD"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Layers preserve editability. (a) is wrong: flattening discards layers. (b) is wrong: screenshots lose quality. (c) is wrong: prints cannot be re-edited digitally."
    },
    {
      "q": "Downloading a photo from search results:",
      "choices": [
        "Grants full rights",
        "Makes it vector",
        "Does not grant rights; licensing is still required",
        "Removes copyright"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Access is not permission. (a) is wrong: rights remain with creators. (b) is wrong: format is unchanged. (d) is wrong: copyright persists."
    },
    {
      "q": "PNG is preferred over JPEG when you need:",
      "choices": [
        "Transparency or crisp graphic edges",
        "Smallest photo files",
        "Print CMYK",
        "Layered editing"
      ],
      "answer": 0,
      "explanation": "Correct: (a). PNG preserves transparency and sharp edges. (b) is wrong: JPEG usually smaller for photos. (c) is wrong: print delivery favors PDF. (d) is wrong: PSD holds layers."
    },
    {
      "q": "Screen exports should generally use:",
      "choices": [
        "CMYK",
        "No color profile ever",
        "Grayscale",
        "sRGB color"
      ],
      "answer": 3,
      "explanation": "Correct: (d). sRGB is the screen standard. (a) is wrong: CMYK targets print ink. (b) is wrong: profiles keep color predictable. (c) is wrong: grayscale discards color."
    },
    {
      "q": "Naming exports by use (print vs web) prevents:",
      "choices": [
        "All design errors",
        "Sending wrong-sized files to printer or website",
        "Font issues",
        "Backup needs"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Clear names guide delivery. (a) is wrong: design errors need review. (c) is wrong: fonts need licensing checks. (d) is wrong: backups remain necessary."
    }
  ],
  "studyGuide": "\n<h3>Module 6 — Images: Raster vs Vector, Resolution & File Formats: Quick Reference</h3>\n<p><strong>Core idea:</strong> Match graphic type, pixels, and format to final use, and keep layered masters.</p>\n<p><strong>Key terms:</strong> Raster · Vector · Pixel · PPI · PSD · JPEG · PNG · SVG.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Photos are raster; logos are vector.</li>\n<li>Pixels equal inches times PPI.</li>\n<li>Keep masters; export sized copies.</li>\n</ul>\n<p><strong>Watch out:</strong> Never upscale small images and expect sharpness, and never use unlicensed images.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking, then open the Adobe app and repeat the module's hands-on steps on a practice copy. The app cannot grade your creative file — use the assignment checklists to judge it yourself. If you can do both, you have this module.</p>\n"
};
