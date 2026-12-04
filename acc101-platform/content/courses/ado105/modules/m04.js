// ado105 - Module 4: Images and Color
module.exports = {
  "number": 4,
  "slug": "images-and-color",
  "title": "Images and Color",
  "estTime": "3–4 hours",
  "objectives": [
    "Place images and manage them through the Links panel, including relinking and updating.",
    "Choose RGB or CMYK color correctly for screen and print output.",
    "Create and apply process and spot color swatches consistently.",
    "Check effective resolution (PPI) of placed images at their printed size.",
    "Build a color-managed flyer and export a print PDF."
  ],
  "sections": [
    {
      "heading": "Links: Keeping Images Connected",
      "html": "<p>Every placed image appears in the Links panel with its status: up to date, modified, or missing. Modified means the file changed on disk since placement; update the link to refresh it. Missing means InDesign cannot find the file; relink it to its new location. A document with missing links cannot print correctly — previews may look fine while output fails.</p>\n<p>Keep each project's images in one folder with the document. Moving files casually is the top cause of missing links. The Links panel also shows each image's color space and effective PPI, making it your first stop when checking print readiness.</p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Before any export, open the Links panel: no missing or modified links.</div></p>\n"
    },
    {
      "heading": "RGB for Screens, CMYK for Print",
      "html": "<p>Screens make color with red, green, and blue light (RGB). Printers make color with cyan, magenta, yellow, and black inks (CMYK). Some bright RGB colors — vivid blues and greens especially — cannot be reproduced in CMYK and will dull when converted. Decide the output first: screen documents stay RGB; print documents use CMYK swatches and CMYK-ready images.</p>\n<p>InDesign can convert RGB images to CMYK during PDF export using color profiles, which is the normal professional path. What matters is checking the conversion: use Overprint Preview and proof colors to see dull shifts before the client does. Never promise a client an exact screen color in print.</p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Decide print or screen before choosing colors. Bright screen colors dull in CMYK.</div></p>\n"
    },
    {
      "heading": "Swatches: Process and Spot Color",
      "html": "<p>A swatch is a saved, named color. Process colors are built from CMYK percentages. Spot colors are premixed inks — brand colors, metallics, varnishes — printed from their own plate. Each spot color adds cost, so use spots only when the job specifies them, and convert stray spots to process before print if the printer expects CMYK only.</p>\n<p>Name swatches by purpose (Brand Blue, Accent Gold) rather than by value, and apply swatches instead of mixing one-off colors. Editing a swatch updates every object using it — the same central-control benefit as text styles. Tints (percentages of a swatch) keep color families related.</p>\n"
    },
    {
      "heading": "Resolution: Effective PPI",
      "html": "<p>Printed images need enough pixels for their printed size: about 300 PPI (pixels per inch) at final size for typical print, 150 PPI minimum for many jobs. Effective PPI is the image's pixel count divided by its placed size. Enlarging an image in InDesign lowers its effective PPI; shrinking raises it.</p>\n<p>A 1200-pixel-wide photo placed 4 inches wide gives 300 effective PPI — good. Placed 12 inches wide it gives 100 PPI — visibly soft in print. Check effective PPI in the Links panel or Info panel for every image. No export setting can invent missing pixels; replace low-resolution images with better originals.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Place images and manage them through the Links panel, including relinking and updating.</li>\n<li>Choose RGB or CMYK color correctly for screen and print output.</li>\n<li>Create and apply process and spot color swatches consistently.</li>\n<li>Check effective resolution (PPI) of placed images at their printed size.</li>\n<li>Build a color-managed flyer and export a print PDF.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> Judging print color on screen without proofing. CMYK conversion dulls bright RGB colors — preview before promising.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Enlarging a small web image across a page. Effective PPI drops and print looks soft.</div>\n<p><strong>Ready-to-Work link:</strong> If every image shows 300 effective PPI and no link warnings, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Links panel",
      "def": "Panel listing placed files and their status: up to date, modified, or missing."
    },
    {
      "term": "Relink",
      "def": "Pointing a missing link to the file's new location."
    },
    {
      "term": "RGB",
      "def": "Screen color made from red, green, and blue light."
    },
    {
      "term": "CMYK",
      "def": "Print color made from cyan, magenta, yellow, and black inks."
    },
    {
      "term": "Process color",
      "def": "A color built from CMYK ink percentages."
    },
    {
      "term": "Spot color",
      "def": "A premixed ink printed from its own plate, such as a brand or metallic ink."
    },
    {
      "term": "Swatch",
      "def": "A saved, named color applied consistently across a document."
    },
    {
      "term": "Tint",
      "def": "A percentage of a swatch, producing a lighter version of the same color."
    },
    {
      "term": "Effective PPI",
      "def": "Pixels per inch at placed size: pixel width divided by printed width."
    },
    {
      "term": "Color profile",
      "def": "Data describing a device's color behavior, used to convert colors accurately."
    },
    {
      "term": "Overprint Preview",
      "def": "A screen preview simulating printed ink interaction, including overprints."
    },
    {
      "term": "Gamut",
      "def": "The range of colors a device or ink set can reproduce."
    }
  ],
  "video": {
    "title": "How to create your own RGB & CMYK colors - InDesign Essential Training  [7/76]",
    "embedUrl": "https://www.youtube.com/embed/ElnB1SSyIJ0",
    "note": "Bring Your Own Laptop's lesson on creating RGB and CMYK colors. Create your flyer's swatches while you watch, choosing CMYK for print.",
    "more": [
      {
        "title": "Creating CMYK & Pantone swatches - InDesign CC Tutorial [5/20]",
        "embedUrl": "https://www.youtube.com/embed/cd5vmfKt4U4",
        "url": "https://www.youtube.com/watch?v=cd5vmfKt4U4",
        "note": "Creating CMYK and Pantone (spot) swatches step by step."
      },
      {
        "title": "How to use the Color, Swatches, and Gradient Panel in Adobe™ InDesign™",
        "embedUrl": "https://www.youtube.com/embed/Ly1yG9DZH6Q",
        "url": "https://www.youtube.com/watch?v=Ly1yG9DZH6Q",
        "note": "A tour of the Color, Swatches, and Gradient panels."
      },
      {
        "title": "Adobe Indesign Tutorial: Color",
        "embedUrl": "https://www.youtube.com/embed/4Yf0KIo4m_U",
        "url": "https://www.youtube.com/watch?v=4Yf0KIo4m_U",
        "note": "Color tools and palettes in InDesign, including picking colors from images."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open InDesign and create a one-page print flyer (Letter/A4, bleed 0.125 in). Create three CMYK swatches named Brand, Accent, and Neutral. Save as <em>flyer.indd</em>.</p>",
      "solution": "<p><strong>Rubric:</strong> Swatches panel shows three named CMYK swatches; no unnamed one-off colors are used on the page.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Place two photos on the flyer. In the Links panel, check each photo's effective PPI and resize or replace any photo below 150 PPI.</p>",
      "solution": "<p><strong>Rubric:</strong> Both photos show effective PPI of 150 or higher (300 is ideal); Links panel shows no missing or modified warnings.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Apply your swatches: Brand for the headline, Accent for a background bar extending to the bleed, Neutral for body text. Add a 40% tint of Accent behind a text block.</p>",
      "solution": "<p><strong>Rubric:</strong> Every colored element uses a named swatch or its tint; editing the Accent swatch visibly updates both the bar and the tint block.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Turn on View &gt; Overprint Preview. Note any color that shifts duller than expected and adjust the swatch if needed.</p>",
      "solution": "<p><strong>Rubric:</strong> You can name one color that changed under Overprint Preview and state whether you kept or adjusted it, and why.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Export <em>flyer-print.pdf</em> (Adobe PDF Print, PDF/X-4 preset if available, otherwise High Quality Print with crop marks and document bleed). Open the PDF and inspect it.</p>",
      "solution": "<p><strong>Rubric:</strong> PDF shows crop marks, color reaching past trim into bleed, sharp photos, and consistent swatch colors. Judge it against this rubric yourself; the app cannot grade the file.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Rename one photo file outside InDesign, reopen the document, and relink the missing image. Then update the link after editing the photo slightly in any editor.</p>",
      "solution": "<p><strong>Rubric:</strong> You cleared both a missing-link and a modified-link warning through the Links panel, and the flyer displays the updated photo.</p>"
    }
  ],
  "quiz": [
    {
      "q": "A photo is 1500 pixels wide and placed 10 inches wide. Its effective PPI is:",
      "choices": [
        "150",
        "300",
        "100",
        "15"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 1500 / 10 = 150 PPI. (b) would require 3000 pixels. (c) would require 1000 pixels. (d) misplaces the decimal."
    },
    {
      "q": "A vivid RGB blue looks dull in the printed proof. The cause is:",
      "choices": [
        "The printer is broken",
        "The PDF is too small",
        "The color is outside the CMYK gamut and converted to the nearest printable color",
        "The image needs more bleed"
      ],
      "answer": 2,
      "explanation": "Correct: (c). CMYK cannot reproduce some bright RGB colors. (a) is wrong: conversion, not failure. (b) and (d) do not affect color gamut."
    },
    {
      "q": "A spot color should be used when:",
      "choices": [
        "You want a brighter screen color",
        "The job specifies a premixed ink such as a brand or metallic color",
        "The document has many pages",
        "Text is justified"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Spots print from their own plate for exact or special inks. (a) confuses screen and print. (c) and (d) are unrelated."
    },
    {
      "q": "The Links panel shows a modified warning. You should:",
      "choices": [
        "Ignore it; previews look fine",
        "Delete the image",
        "Export anyway",
        "Update the link so the document uses the current file"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Updating refreshes the placed file. (a) and (c) risk printing stale content. (b) removes needed artwork."
    },
    {
      "q": "Enlarging a placed image in InDesign:",
      "choices": [
        "Raises its effective PPI",
        "Adds pixels",
        "Lowers its effective PPI",
        "Changes it to CMYK"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Same pixels spread over more inches means fewer per inch. (a) reverses it. (b) is wrong: InDesign cannot invent pixels. (d) is a color conversion, not a resize."
    },
    {
      "q": "Editing a swatch definition:",
      "choices": [
        "Updates every object using that swatch",
        "Changes only selected objects",
        "Deletes the swatch",
        "Affects only text"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Swatches centralize color like styles centralize text formatting. (b), (c), and (d) misdescribe swatch behavior."
    },
    {
      "q": "For a document that will only be viewed on screens, colors should generally be:",
      "choices": [
        "CMYK",
        "Spot only",
        "Grayscale",
        "RGB"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Screens display RGB. (a) is for print. (b) is for specified print inks. (c) discards color unnecessarily."
    },
    {
      "q": "A 40% tint of a swatch is:",
      "choices": [
        "A different hue",
        "A lighter version using 40% of the swatch color",
        "40% larger",
        "A spot color"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Tints lighten a swatch while keeping its hue family. (a) is wrong: hue stays related. (c) confuses size with color. (d) is a different color type."
    }
  ],
  "studyGuide": "\n<h3>Module 4 — Images and Color: Quick Reference</h3>\n<p><strong>Core idea:</strong> Links connect files; CMYK prints, RGB displays; effective PPI decides sharpness.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Links panel: fix missing/modified links before export.</li>\n<li>Print = CMYK; screen = RGB; proof conversions with Overprint Preview.</li>\n<li>Swatches centralize color; spots only when specified.</li>\n<li>Effective PPI = pixel width / placed width; aim for 300, minimum about 150.</li>\n<li>Name swatches by purpose; use tints for related lighter colors.</li>\n</ul>\n<p><strong>Watch out:</strong> Trusting screen color for print, or stretching small images until PPI collapses.</p>\n<p><strong>Self-check:</strong> Build flyer.indd with named CMYK swatches and 150+ PPI photos; export flyer-print.pdf.</p>\n"
};
