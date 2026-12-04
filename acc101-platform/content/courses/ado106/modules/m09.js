// ado106 - Module 9: Export and Print
module.exports = {
  "number": 9,
  "slug": "export-and-print",
  "title": "Export and Print",
  "estTime": "3–4 hours",
  "objectives": [
    "Export for web: sRGB JPEG, sized, sharpened for screen.",
    "Export for print: correct color space, resolution, and output sharpening.",
    "Use export presets and watermarks deliberately.",
    "Print from Lightroom with paper profiles and soft proofing basics.",
    "Deliver web and print versions of one photo and verify both."
  ],
  "sections": [
    {
      "heading": "Web Export: sRGB, Sized, Sharpened",
      "html": "<p>Screens expect sRGB. Export web JPEGs in sRGB at the pixel size the destination needs (long edge 2048 px suits most sharing), quality around 80–90, with output sharpening for screen. Exporting full-resolution files for social media wastes bandwidth and invites misuse; sizing is deliberate.</p>\n<p>File naming carries meaning: client-date-sequence beats IMG_4821. Export presets save the whole recipe — format, size, color space, sharpening, naming — so every delivery is consistent. Build presets for web, print, and client proofing.</p>\n"
    },
    {
      "heading": "Print Export: Resolution and Color",
      "html": "<p>Print needs pixels: 300 PPI at print size is the standard target (an 8×10 in print wants 2400×3000 px). Export TIFF or high-quality JPEG in the printer's requested color space — many labs ask sRGB JPEGs; fine-art printers may want Adobe RGB TIFFs. Follow the lab's spec exactly; guessing color spaces shifts colors.</p>\n<p>Output sharpening for print is stronger than screen sharpening because ink spreads. Lightroom's export sharpening (Glossy/Matte paper choices) approximates this. Judge prints on paper under good light, not by screen zoom.</p>\n"
    },
    {
      "heading": "Soft Proofing and Paper Profiles",
      "html": "<p>Soft proofing simulates paper and ink on screen using ICC profiles: whites become paper-white, saturated colors dull to printable ranges. Use it to adjust photos whose colors fall out of gamut before printing. Monitor calibration makes proofing trustworthy; an uncalibrated screen proofs fiction.</p>\n<p>Paper choice changes the print: glossy deepens blacks and saturates; matte softens contrast and suits quiet images. The Print module manages layout, borders, and printer profiles; save print presets per paper.</p>\n"
    },
    {
      "heading": "Watermarks and Delivery Hygiene",
      "html": "<p>Watermarks protect proofs and brand social posts; keep them subtle and consistent, and never watermark paid final deliverables unless agreed. Delivery folders separate web, print, and proof versions so clients cannot print the web file by mistake.</p>\n<p>Verify exports outside Lightroom: open files, check dimensions, color, and sharpening at 100%. Export dialogs lie by omission — only the opened file tells the truth.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Export for web: sRGB JPEG, sized, sharpened for screen.</li>\n<li>Export for print: correct color space, resolution, and output sharpening.</li>\n<li>Use export presets and watermarks deliberately.</li>\n<li>Print from Lightroom with paper profiles and soft proofing basics.</li>\n<li>Deliver web and print versions of one photo and verify both.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> Sending Adobe RGB files to a lab expecting sRGB, shifting colors. Follow the lab spec.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Printing the 1200 px web export at 16×20 in. Pixels decide print size.</div>\n<p><strong>Ready-to-Work link:</strong> If web and print versions each match their destination specs, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "sRGB",
      "def": "The standard screen color space for web delivery."
    },
    {
      "term": "Adobe RGB",
      "def": "A wider color space some print workflows request."
    },
    {
      "term": "Output sharpening",
      "def": "Sharpening applied at export for the destination (screen or paper)."
    },
    {
      "term": "Export preset",
      "def": "Saved export recipe: format, size, color space, sharpening, naming."
    },
    {
      "term": "Soft proofing",
      "def": "Simulating paper/ink color on screen with ICC profiles."
    },
    {
      "term": "ICC profile",
      "def": "Data describing a device/paper color behavior for accurate conversion."
    },
    {
      "term": "PPI (print)",
      "def": "Pixels per inch at print size; about 300 is the standard target."
    },
    {
      "term": "Watermark",
      "def": "A visible mark protecting proofs or branding posts."
    },
    {
      "term": "Gamut warning",
      "def": "Highlighting colors the destination cannot reproduce."
    },
    {
      "term": "TIFF",
      "def": "A high-quality print file format, larger than JPEG."
    },
    {
      "term": "Print module",
      "def": "Lightroom's layout and printing workspace with paper profiles."
    },
    {
      "term": "Long edge sizing",
      "def": "Export sizing by the longer pixel dimension."
    }
  ],
  "video": {
    "title": "Exporting Images in Photoshop - Day 28",
    "embedUrl": "https://www.youtube.com/embed/8HwUwsHb9Pc",
    "note": "Exporting images with format and size choices explained. Build your web and print export presets alongside it.",
    "more": [
      {
        "title": "Beginners Guide to Lightroom Classic (Photo Editing Tutorial 2024)",
        "embedUrl": "https://www.youtube.com/embed/LLNAOx_AtSY",
        "url": "https://www.youtube.com/watch?v=LLNAOx_AtSY",
        "note": "Full workflow ending in export settings for sharing."
      },
      {
        "title": "DPI vs. PPI Explained: Beginner’s Guide to Image Resolution in Photoshop",
        "embedUrl": "https://www.youtube.com/embed/Fg1ArP3H6jI",
        "url": "https://www.youtube.com/watch?v=Fg1ArP3H6jI",
        "note": "DPI vs PPI for print sizing decisions."
      },
      {
        "title": "How to Crop & Resize Images in Photoshop | Day 10",
        "embedUrl": "https://www.youtube.com/embed/Hfptll-fPnQ",
        "url": "https://www.youtube.com/watch?v=Hfptll-fPnQ",
        "note": "Crop and resize mechanics behind export sizing."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In Lightroom Classic, create an export preset Web 2048: JPEG, sRGB, long edge 2048 px, quality 85, screen sharpening Standard, naming {custom}-web. Export three photos with it.</p>",
      "solution": "<p><strong>Rubric:</strong> Exported files measure 2048 px on the long edge, open correctly, and carry the preset naming.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Create a print preset Print 8x10: TIFF (or JPEG quality 95), 300 PPI sizing to 8×10 in, output sharpening for glossy paper. Export one photo and verify pixel dimensions (2400×3000).</p>",
      "solution": "<p><strong>Rubric:</strong> The print file measures 2400×3000 px; color space matches your stated lab spec.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Soft-proof one saturated photo with a paper profile (Develop &gt; Soft Proofing). Note gamut-warning areas and adjust saturation locally if needed.</p>",
      "solution": "<p><strong>Rubric:</strong> You can name one color that dulls in proof and your adjustment; the proof copy (virtual copy) preserves the screen version.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Add a subtle watermark preset for proofs and export one proof JPEG. Confirm finals export without the watermark.</p>",
      "solution": "<p><strong>Rubric:</strong> Proof carries the watermark; final export does not; both come from saved presets, not hand settings.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Organize delivery folders: Web, Print, Proofs. Place exports accordingly with a readme naming sizes and color spaces.</p>",
      "solution": "<p><strong>Rubric:</strong> Each folder holds only its version type; readme.txt states specs a client or lab can follow.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open every exported file outside Lightroom and check dimensions and color at 100%. Fix any preset mistake and re-export.</p>",
      "solution": "<p><strong>Rubric:</strong> All files verified open with correct specs; fixes were preset edits, not one-off exports. Self-check; the app cannot grade files.</p>"
    }
  ],
  "quiz": [
    {
      "q": "An 8×10 in print at 300 PPI needs pixels of:",
      "choices": [
        "2400×3000",
        "800×1000",
        "300×300",
        "1920×1080"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 8×300=2400, 10×300=3000. (b) is 100 PPI. (c) and (d) miscompute."
    },
    {
      "q": "Web delivery should use:",
      "choices": [
        "Adobe RGB TIFF",
        "CMYK",
        "sRGB JPEG sized to the destination",
        "RAW"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Screens expect sRGB JPEGs. (a) risks dull web color. (b) is print ink. (d) is not a delivery format."
    },
    {
      "q": "Soft proofing requires for trustworthiness:",
      "choices": [
        "More sharpening",
        "A calibrated monitor and correct paper profile",
        "Watermarks",
        "Larger files"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Proofing simulates through profiles on a calibrated display. (a), (c), and (d) do not make proofing accurate."
    },
    {
      "q": "Output sharpening for print is stronger than screen because:",
      "choices": [
        "Printers are blurry",
        "JPEGs need it",
        "Monitors oversharpen",
        "Ink spreads on paper, softening edges"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Ink spread demands stronger output sharpening. (a), (b), and (c) misstate the cause."
    },
    {
      "q": "A lab asking for sRGB JPEGs receives Adobe RGB TIFFs. Likely result:",
      "choices": [
        "Better prints",
        "Faster printing",
        "Color shifts from wrong color space handling",
        "No difference"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Spec mismatches shift color. (a), (b), and (d) are false."
    },
    {
      "q": "Watermarks belong on:",
      "choices": [
        "Proofs and branded posts, not paid finals unless agreed",
        "Paid finals by default",
        "RAW files",
        "Catalogs"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Proofs get protection; finals stay clean. (b), (c), and (d) misplace them."
    },
    {
      "q": "Export presets exist to make deliveries:",
      "choices": [
        "Larger",
        "Slower",
        "Watermarked",
        "Consistent: same format, size, color, sharpening, naming every time"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Presets enforce repeatable specs. (a), (b), and (c) are false."
    },
    {
      "q": "Verifying exports means:",
      "choices": [
        "Trusting the dialog",
        "Opening files outside Lightroom and checking size and color",
        "Re-importing them",
        "Renaming them"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Only opened files tell the truth. (a), (c), and (d) do not verify."
    }
  ],
  "studyGuide": "\n<h3>Module 9 — Export and Print: Quick Reference</h3>\n<p><strong>Core idea:</strong> Destination decides format, color space, pixels, and sharpening — presets enforce it.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Web: sRGB JPEG, sized (2048 px), screen sharpening.</li>\n<li>Print: 300 PPI at size; follow the lab's color-space spec.</li>\n<li>Soft proof with paper profiles on a calibrated monitor.</li>\n<li>Watermarks for proofs only; separate delivery folders.</li>\n<li>Open and verify every export outside Lightroom.</li>\n</ul>\n<p><strong>Watch out:</strong> Printing web files large, or guessing color spaces.</p>\n<p><strong>Self-check:</strong> Deliver Web/Print/Proofs folders from saved presets with a readme.</p>\n"
};
