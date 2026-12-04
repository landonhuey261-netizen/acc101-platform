// ado201 - Module 3: Illustrator & InDesign Review
module.exports = {
  "number": 3,
  "slug": "illustrator-indesign-review",
  "title": "Illustrator & InDesign Review",
  "estTime": "4–5 hours",
  "objectives": [
    "Review vector drawing with paths, anchor points, shapes, and Pathfinder operations.",
    "Review logo and poster construction with type, colour, and scalable output.",
    "Review InDesign page setup, frames, styles, parent pages, and threaded text.",
    "Review print-ready layout output with bleed, links, fonts, and PDF export.",
    "Produce the portfolio vector logo/poster and layout PDF outputs."
  ],
  "sections": [
    {
      "heading": "Vector Thinking: Paths Before Pixels",
      "html": "<p>Illustrator artwork is built from <strong>paths</strong>: anchor points connected by straight or curved segments. Because paths are mathematical, vector art scales from a business card to a billboard without losing quality. The Pen tool places anchor points; dragging creates direction handles that control curves. Fewer, well-placed anchor points make cleaner curves than many nervous clicks.</p>\n<p>Review your vector work by zooming in and inspecting anchor points. Smooth curves should have handles that flow through points; corners should be deliberate. Shape tools, the Shape Builder, and Pathfinder operations (unite, minus front, intersect, divide) build complex marks from simple geometry. A logo that only works at one size is not finished vector work.</p>"
    },
    {
      "heading": "Logo and Poster Construction",
      "html": "<p>A strong logo is simple, memorable, and reproducible in one colour. Build with basic shapes first, refine with the Pen tool, then test at tiny and large sizes. Convert a copy of type to outlines for delivery when the font cannot travel, but keep an editable master with live type. Colour choices must survive black-only and reversed versions.</p>\n<p>Posters add hierarchy: one dominant message, supporting information in clear order, and enough contrast to read at distance. Review alignment, spacing, and type sizes as a system. If everything is the same size and weight, nothing leads. Export proofs at actual viewing distance, not only at comfortable screen zoom.</p>"
    },
    {
      "heading": "InDesign Layout Systems",
      "html": "<p>InDesign is built for multi-page layout. Documents use page size, margins, columns, bleed, and slug settings chosen before content is placed. Text lives in frames; frames can be threaded so copy flows from page to page. Images sit in graphic frames and remain linked to source files, so resolution and link status must be checked before output.</p>\n<p><strong>Paragraph styles</strong> control whole paragraphs, <strong>character styles</strong> control selected text, and <strong>object styles</strong> control frames. Parent pages (master pages) hold repeating headers, folios, and guides. A layout built with styles can be revised globally; a layout formatted by hand breaks one page at a time.</p>"
    },
    {
      "heading": "Typography and Long Documents",
      "html": "<p>Good layout typography is mostly consistency: a small set of type sizes, leading that gives lines room to breathe, and alignment that respects the grid. Watch for overset text (copy that does not fit its frame), widows and orphans, rivers of white space in justified text, and hyphenation that distracts. Tables, captions, and page numbers belong to the same system as body text.</p>\n<p>Long documents need structure: styles mapped to headings, a table of contents generated from those styles, and cross-references that update. Review by changing one style and confirming the document updates cleanly. If a global change requires hunting page by page, the system is not finished.</p>"
    },
    {
      "heading": "Print-Ready Output and Portfolio Proof",
      "html": "<p>Before export, run preflight: missing fonts, missing or modified links, low-resolution images, RGB colours in a CMYK job, and overset text must be resolved. Print PDFs need bleed where artwork touches the trim edge, crop marks as specified, embedded fonts, and the correct PDF preset for the printer. Package the job when source files must travel.</p>\n<p>For the portfolio, export a layout PDF that opens cleanly and a vector logo/poster proof that scales. The app cannot grade these files; your preflight report, link panel, and printed or zoomed proof are the evidence. Keep editable AI and INDD masters beside every export.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Path",
      "def": "A vector line or shape made of anchor points and segments; it scales without quality loss."
    },
    {
      "term": "Anchor point",
      "def": "A point on a path that controls position and curve direction through handles."
    },
    {
      "term": "Pathfinder",
      "def": "Illustrator operations that combine or cut shapes, such as unite, minus front, and divide."
    },
    {
      "term": "Outline type",
      "def": "Converting text to vector shapes so it no longer depends on the font file."
    },
    {
      "term": "Parent page",
      "def": "An InDesign template page holding repeating elements such as headers and page numbers."
    },
    {
      "term": "Paragraph style",
      "def": "A saved set of formatting applied to whole paragraphs for consistent layout."
    },
    {
      "term": "Threaded frames",
      "def": "Linked text frames that let copy flow from one frame or page to the next."
    },
    {
      "term": "Overset text",
      "def": "Copy that does not fit in its frame and is hidden until the frame or text is fixed."
    },
    {
      "term": "Bleed",
      "def": "Artwork extending beyond the trim edge so cutting does not leave white edges."
    },
    {
      "term": "Preflight",
      "def": "Checking a document for missing fonts, links, resolution, colour, and overset problems before output."
    },
    {
      "term": "Linked file",
      "def": "An external image or graphic placed in a layout while the source file remains separate."
    },
    {
      "term": "Package",
      "def": "Collecting a document with its fonts and linked files for handoff or archiving."
    }
  ],
  "video": {
    "title": "How To Use The Pen Tool in Illustrator",
    "embedUrl": "https://www.youtube.com/embed/cik1Ed9gzLE",
    "note": "Watch the Pen tool anchor-point workflow first, then notice how InDesign parent pages and styles create a repeatable layout system.",
    "more": [
      {
        "title": "Master InDesign in 4 Hours | Free Course for Beginners",
        "url": "https://www.youtube.com/watch?v=mSNCARG6Qmk"
      },
      {
        "title": "Adobe Illustrator tutorial turning any shape into logo design",
        "url": "https://www.youtube.com/watch?v=KOj4ejruD30"
      },
      {
        "title": "InDesign Master Pages Explained | Complete Setup for Book Formatting",
        "url": "https://www.youtube.com/watch?v=DYOkDTi6yHo"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1 — Vector logo rebuild.</strong> Open Adobe Illustrator. Rebuild one portfolio logo from basic shapes and Pen paths. Use Pathfinder to combine the mark, set live type for the wordmark, and create black, white/reversed, and full-colour versions on separate artboards. Save/export: save an editable .ai master, export an SVG for web use, and export a PDF proof sheet showing all versions. Self-check against this checklist before marking it done: the mark reads at 16 mm wide, curves use clean anchor points, one-colour versions work, and the master still has live type. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Illustrator and save the editable source file before exporting. Step 2: Export exactly as specified (save an editable .ai master, export an SVG for web use, and export a PDF proof sheet showing all versions) and reopen the exported file to confirm it looks and plays/prints as intended. Step 3: Self-check — the mark reads at 16 mm wide, curves use clean anchor points, one-colour versions work, and the master still has live type. If any item fails, fix the source file and export again; do not edit the export to hide a source problem.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2 — Poster hierarchy proof.</strong> Open Adobe Illustrator. Design a one-page poster with one dominant headline, supporting details, and a clear reading order. Use a grid, align every element, and limit the palette to colours that remain legible in print. Save/export: save the .ai master and export a print PDF with bleed plus a JPG proof at viewing size. Self-check against this checklist before marking it done: the headline reads first from across the room, alignment is consistent, no text is clipped, and the PDF opens with fonts embedded or outlined on the delivery copy. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Illustrator and save the editable source file before exporting. Step 2: Export exactly as specified (save the .ai master and export a print PDF with bleed plus a JPG proof at viewing size) and reopen the exported file to confirm it looks and plays/prints as intended. Step 3: Self-check — the headline reads first from across the room, alignment is consistent, no text is clipped, and the PDF opens with fonts embedded or outlined on the delivery copy. If any item fails, fix the source file and export again; do not edit the export to hide a source problem.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3 — Layout system build.</strong> Open Adobe InDesign. Create a four-page layout with facing pages, margins, columns, bleed, a parent page with folio and running header, and paragraph/character styles for headings, body, captions, and pull quotes. Thread body copy across frames. Save/export: save the .indd master and export a print-ready PDF using a PDF/X preset or your printer preset. Self-check against this checklist before marking it done: changing one paragraph style updates the document, no overset text remains, links are current, and preflight shows no errors. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe InDesign and save the editable source file before exporting. Step 2: Export exactly as specified (save the .indd master and export a print-ready PDF using a PDF/X preset or your printer preset) and reopen the exported file to confirm it looks and plays/prints as intended. Step 3: Self-check — changing one paragraph style updates the document, no overset text remains, links are current, and preflight shows no errors. If any item fails, fix the source file and export again; do not edit the export to hide a source problem.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4 — Portfolio layout PDF.</strong> Open Adobe InDesign. Lay out a two-page portfolio case-study spread for one project: title, role, tools, process images, final outcome, and caption text. Place images as links and check effective resolution in the Links panel. Save/export: export a portfolio layout PDF and save the packaged folder with fonts and links. Self-check against this checklist before marking it done: images meet print resolution where print is intended, captions match the images, page numbers are automatic, and the packaged copy opens without missing-link warnings. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe InDesign and save the editable source file before exporting. Step 2: Export exactly as specified (export a portfolio layout PDF and save the packaged folder with fonts and links) and reopen the exported file to confirm it looks and plays/prints as intended. Step 3: Self-check — images meet print resolution where print is intended, captions match the images, page numbers are automatic, and the packaged copy opens without missing-link warnings. If any item fails, fix the source file and export again; do not edit the export to hide a source problem.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5 — Logo-to-layout handoff.</strong> Open Adobe Illustrator and Adobe InDesign. Place your Illustrator logo into the InDesign layout as a linked file. Resize it without rasterizing, check that the vector edges stay sharp at 400% zoom, then update the logo colour in Illustrator and confirm the link updates in InDesign. Save/export: save both masters and export a final combined PDF proof. Self-check against this checklist before marking it done: the logo remains vector in the PDF, the link status is current, and the colour change appears after updating the link. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Illustrator and Adobe InDesign and save the editable source file before exporting. Step 2: Export exactly as specified (save both masters and export a final combined PDF proof) and reopen the exported file to confirm it looks and plays/prints as intended. Step 3: Self-check — the logo remains vector in the PDF, the link status is current, and the colour change appears after updating the link. If any item fails, fix the source file and export again; do not edit the export to hide a source problem.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6 — Timed ACP drill.</strong> Open Adobe Illustrator. In 12 minutes, create a simple badge logo: draw a circle badge, add a Pen-tool icon, set curved or stacked type, apply two brand colours, and align everything to guides. Note every tool you had to hunt for. Save/export: save the .ai file and export an SVG plus a PNG at 1024 px. Self-check against this checklist before marking it done: the badge is centred, type is legible, shapes are closed, exports open correctly, and your time log names the exact drills to repeat. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Illustrator and save the editable source file before exporting. Step 2: Export exactly as specified (save the .ai file and export an SVG plus a PNG at 1024 px) and reopen the exported file to confirm it looks and plays/prints as intended. Step 3: Self-check — the badge is centred, type is legible, shapes are closed, exports open correctly, and your time log names the exact drills to repeat. If any item fails, fix the source file and export again; do not edit the export to hide a source problem.</p>"
    }
  ],
  "quiz": [
    {
      "module": 3,
      "q": "A logo becomes blurry when enlarged for a banner. The root problem is most likely:",
      "choices": [
        "The logo was built as raster pixels instead of vector paths",
        "The banner is too large",
        "The logo has too few colours",
        "The file was saved as PDF"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Vector paths scale mathematically; raster logos pixelate when enlarged. (b) is wrong: large output is normal for vector work. (c) is wrong: colour count does not cause blur. (d) is wrong: PDF can contain vectors; the source construction is the issue."
    },
    {
      "module": 3,
      "q": "Clean Pen-tool curves usually come from:",
      "choices": [
        "Adding anchor points at every wobble",
        "Fewer anchor points with well-placed direction handles",
        "Using only straight segments",
        "Rasterizing the path before editing"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Smooth curves need economical points and handles that flow through them. (a) is wrong: extra points create bumps and hard editing. (c) is wrong: straight segments cannot make smooth curves. (d) is wrong: rasterizing destroys vector editability."
    },
    {
      "module": 3,
      "q": "Pathfinder Minus Front is used to:",
      "choices": [
        "Add a stroke to every path",
        "Convert type to outlines",
        "Cut the front shape out of the shape behind it",
        "Embed linked images"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Minus Front subtracts the top object from the object below. (a) is wrong: strokes are appearance settings, not Pathfinder cuts. (b) is wrong: outlining type is a Type command. (d) is wrong: embedding links is a Links panel action."
    },
    {
      "module": 3,
      "q": "In InDesign, a running header and page number on every page belong on:",
      "choices": [
        "Each page typed by hand",
        "The Links panel",
        "A Photoshop layer",
        "The parent page"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Parent pages hold repeating elements and automatic page-number markers. (a) is wrong: hand-typed folios break when pages move. (b) is wrong: the Links panel manages placed files, not page furniture. (c) is wrong: Photoshop layers do not control InDesign pages."
    },
    {
      "module": 3,
      "q": "Overset text in InDesign means:",
      "choices": [
        "Copy does not fit its frame and is hidden until fixed",
        "Text is too bold",
        "The document has too many pages",
        "Images are linked correctly"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Overset text must be resolved by enlarging frames, threading, or editing copy. (b) is wrong: weight is a style choice, not an overset error. (c) is wrong: page count does not hide copy by itself. (d) is wrong: correct links are unrelated to text fit."
    },
    {
      "module": 3,
      "q": "Changing body text size throughout a long InDesign document is safest by:",
      "choices": [
        "Selecting each paragraph and retyping the size",
        "Editing the body paragraph style",
        "Exporting to PDF and editing there",
        "Converting all text to outlines"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Paragraph styles update every styled paragraph consistently. (a) is wrong: manual changes miss instances and create inconsistency. (c) is wrong: PDF is an output format, not the layout master. (d) is wrong: outlines destroy editable text."
    },
    {
      "module": 3,
      "q": "Bleed is required when:",
      "choices": [
        "The document is only for screen viewing",
        "Text is centred",
        "Artwork runs to the trim edge and must not leave white slivers after cutting",
        "Images are placed as links"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Bleed extends edge artwork beyond trim so cutting tolerances do not expose paper white. (a) is wrong: screen-only documents do not need print bleed. (b) is wrong: alignment does not create a bleed need. (d) is wrong: linking is about file management, not trim."
    },
    {
      "module": 3,
      "q": "Preflight reports a missing font and a modified link. Before exporting the print PDF you should:",
      "choices": [
        "Export anyway because PDF fixes both",
        "Delete the linked image",
        "Convert the document to RGB",
        "Resolve the font and update or relink the file, then preflight again"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Print output needs available fonts and current links; preflight must pass cleanly. (a) is wrong: PDF export does not repair missing source assets. (b) is wrong: deleting content changes the design to hide an error. (c) is wrong: RGB conversion does not fix fonts or links."
    }
  ],
  "studyGuide": "\n<h3>Module 3 — Illustrator &amp; InDesign Review: Quick Reference</h3>\n<p><strong>Illustrator:</strong> Paths scale; Pen points stay economical; Pathfinder builds marks; keep live type in the master.</p>\n<p><strong>Logo test:</strong> Reads tiny and large, works in one colour, survives reversed use.</p>\n<p><strong>InDesign:</strong> Parent pages repeat furniture; styles control text; threaded frames flow copy; links stay current.</p>\n<p><strong>Output:</strong> Preflight clean, bleed set, fonts embedded, print PDF exported, job packaged.</p>\n<p><strong>Portfolio outputs:</strong> Vector logo/poster (.ai master + SVG/PDF proof) and layout PDF (.indd master + print PDF).</p>\n"
};
