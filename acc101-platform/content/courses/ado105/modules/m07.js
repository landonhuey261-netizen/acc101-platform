// ado105 - Module 7: Print Specs and Preflight
module.exports = {
  "number": 7,
  "slug": "print-specs-and-preflight",
  "title": "Print Specs and Preflight",
  "estTime": "3–4 hours",
  "objectives": [
    "State trim, bleed, slug, and safe-area requirements for a print job.",
    "Run InDesign preflight and fix missing links, fonts, overset text, and low resolution.",
    "Package a document with its fonts and links for handoff.",
    "Calculate booklet page counts and imposition basics for saddle stitching.",
    "Preflight a real document to zero errors and export its print PDF."
  ],
  "sections": [
    {
      "heading": "The Four Zones of a Print Page",
      "html": "<p>Every print page has four zones. Trim is the finished edge. Bleed (usually 0.125 in / 3 mm) extends past trim so color reaches the edge. The safe area sits inside trim — keep text and logos at least 0.125–0.25 in inside trim so cutting shifts cannot clip them. The slug area sits outside bleed and holds job notes that never print on the finished piece.</p>\n<p>Most print disasters are zone errors: text in the bleed gets cut, backgrounds stopping at trim leave white slivers, logos in the safe-area boundary get nicked. Design with all four zones visible: black trim line, red bleed line, margin guides for safety.</p>\n"
    },
    {
      "heading": "Preflight: Catch Errors Before the Printer Does",
      "html": "<p>Preflight checks a document against rules: missing links, missing fonts, overset text, low-resolution images, wrong color spaces. Window, then Output, then Preflight shows errors live; the status dot at the bottom of the document window turns red when errors exist. Fix errors in the document, not by hoping the printer will cope.</p>\n<p>Build a preflight profile for print work: flag images under 150 PPI, RGB colors in a CMYK job, missing fonts and links, overset text. A green preflight dot is necessary but not sufficient — still proof the PDF visually, because preflight cannot catch a wrong phone number.</p>\n"
    },
    {
      "heading": "Packaging for Handoff",
      "html": "<p>File, then Package collects the document, its linked images, and font information into one folder with a report. Packaging is how you hand work to a printer or collaborator without missing-file surprises. Note that font licensing may limit sharing font files; many printers prefer print-ready PDFs with fonts embedded instead.</p>\n<p>Package at milestones, not just at the end: a packaged folder is a self-contained snapshot you can return to. Keep packages dated and never edit files inside a package — copy them out to work.</p>\n"
    },
    {
      "heading": "Booklet Page Counts and Imposition",
      "html": "<p>Saddle-stitched booklets (folded sheets stapled on the fold) need page counts divisible by 4: each folded sheet carries 4 pages. A 14-page booklet is impossible; add pages or cut to reach 12 or 16. Printers impose pages — reorder them so folded sheets read correctly — from your single-page PDF, so deliver pages in reading order, not printer spreads.</p>\n<p>File, then Print Booklet can impose for office printing, but commercial printers want single pages in order with bleed and marks as specified. Always ask the printer for their PDF specification before exporting; specs differ on bleed, marks, and PDF version.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>State trim, bleed, slug, and safe-area requirements for a print job.</li>\n<li>Run InDesign preflight and fix missing links, fonts, overset text, and low resolution.</li>\n<li>Package a document with its fonts and links for handoff.</li>\n<li>Calculate booklet page counts and imposition basics for saddle stitching.</li>\n<li>Preflight a real document to zero errors and export its print PDF.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> Sending a file with a red preflight dot. Fix every error before export.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Delivering printer spreads when the printer asked for single pages in reading order.</div>\n<p><strong>Ready-to-Work link:</strong> If preflight is green and your PDF page count divides by 4 for a booklet, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Trim",
      "def": "The finished page edge after cutting."
    },
    {
      "term": "Bleed",
      "def": "Artwork past trim (usually 0.125 in / 3 mm) ensuring color reaches the edge."
    },
    {
      "term": "Safe area",
      "def": "The zone inside trim (about 0.125–0.25 in) where text and logos must stay."
    },
    {
      "term": "Slug area",
      "def": "Area outside bleed for job notes that do not appear on the finished piece."
    },
    {
      "term": "Preflight",
      "def": "Checking a document against rules for missing links/fonts, overset text, and resolution."
    },
    {
      "term": "Preflight profile",
      "def": "A saved set of preflight rules for a kind of job."
    },
    {
      "term": "Package",
      "def": "Collecting a document with its links and font info into one handoff folder."
    },
    {
      "term": "Saddle stitch",
      "def": "Binding folded sheets with staples on the fold; page counts must divide by 4."
    },
    {
      "term": "Imposition",
      "def": "Ordering pages on press sheets so they read correctly after folding."
    },
    {
      "term": "Crop marks",
      "def": "Printed guides showing where the sheet will be trimmed."
    },
    {
      "term": "Reading order",
      "def": "Pages delivered 1, 2, 3... as readers see them; printers impose from these."
    },
    {
      "term": "Print specification",
      "def": "The printer's required settings for bleed, marks, color, and PDF version."
    }
  ],
  "video": {
    "title": "Beginner Poster Design Tutorial In Adobe InDesign - Graphic Design",
    "embedUrl": "https://www.youtube.com/embed/kW4HyvOcuno",
    "note": "Designing a poster and exporting a print-ready PDF. Apply the same bleed and export checks to your booklet in the assignment.",
    "more": [
      {
        "title": "InDesign Print Booklet to PDF",
        "embedUrl": "https://www.youtube.com/embed/L8qKkkNEpOI",
        "url": "https://www.youtube.com/watch?v=L8qKkkNEpOI",
        "note": "Printing a booklet to PDF — watch the imposition choices."
      },
      {
        "title": "DPI vs. PPI Explained: Beginner’s Guide to Image Resolution in Photoshop",
        "embedUrl": "https://www.youtube.com/embed/Fg1ArP3H6jI",
        "url": "https://www.youtube.com/watch?v=Fg1ArP3H6jI",
        "note": "DPI vs PPI explained for checking image resolution before print."
      },
      {
        "title": "What Is DPI And Why Does It Matter?",
        "embedUrl": "https://www.youtube.com/embed/TSIIOYOeXrM",
        "url": "https://www.youtube.com/watch?v=TSIIOYOeXrM",
        "note": "Why resolution matters, in plain terms, before you preflight."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open your booklet.indd from Module 3 (or rebuild a 4-page booklet). Open Window &gt; Output &gt; Preflight and list every error it reports. Save a screenshot or note of the list.</p>",
      "solution": "<p><strong>Rubric:</strong> You have a written error list from Preflight (or a green dot with zero errors). Do not export anything yet.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Fix every preflight error: relink missing images, resolve overset text, replace images under 150 PPI. Re-run preflight until the dot is green.</p>",
      "solution": "<p><strong>Rubric:</strong> Preflight shows no errors; Links panel is clean; no red plus signs anywhere in the document.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Check the four zones on each page: backgrounds reach the red bleed line, all text sits at least 0.25 in inside trim. Fix any violations.</p>",
      "solution": "<p><strong>Rubric:</strong> At 200% zoom, every page corner shows color past trim; no text or logo crosses the margin guides toward the edge.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Your booklet must saddle-stitch. Confirm the page count divides by 4. Then add content pages to make an 8-page booklet and confirm again.</p>",
      "solution": "<p><strong>Rubric:</strong> Final count is 8 pages (divisible by 4); you can state why 6 or 10 pages would fail for saddle stitching.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Export <em>booklet-print.pdf</em>: Adobe PDF (Print), PDF/X-4 preset if available, crop marks on, Use Document Bleed Settings on, single pages in reading order. Inspect every page of the PDF.</p>",
      "solution": "<p><strong>Rubric:</strong> PDF pages are in reading order with crop marks and bleed; page count is 8; no missing fonts or images. Self-check against this rubric — the app cannot grade the PDF.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Package the document (File &gt; Package) into a folder named booklet-handoff. Open the package report and confirm fonts and links are listed.</p>",
      "solution": "<p><strong>Rubric:</strong> The package folder contains the document, Links folder, and report; opening the packaged document shows no missing-link warnings.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Text placed 0.05 in from the trim edge risks:",
      "choices": [
        "Being clipped or looking cramped when cutting shifts slightly",
        "Printing too dark",
        "Turning RGB",
        "Losing its style"
      ],
      "answer": 0,
      "explanation": "Correct: (a). The safe area (about 0.125–0.25 in inside trim) protects content from cutting variation. (b), (c), and (d) are unrelated to placement."
    },
    {
      "q": "A saddle-stitched booklet with 14 pages is impossible because:",
      "choices": [
        "14 is unlucky",
        "Printers refuse even numbers",
        "Saddle stitching requires page counts divisible by 4",
        "Bleed is missing"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Each folded sheet carries 4 pages, so totals must divide by 4. (a), (b), and (d) are not the reason."
    },
    {
      "q": "A red preflight dot means:",
      "choices": [
        "The document is saved",
        "Errors exist (such as missing links or overset text) that must be fixed",
        "The document is print-ready",
        "Fonts are embedded"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Red signals preflight errors. (a) is unrelated. (c) is the opposite. (d) is an export property."
    },
    {
      "q": "Commercial printers usually want booklet PDFs as:",
      "choices": [
        "Printer spreads you imposed yourself",
        "Screenshots",
        "Word files",
        "Single pages in reading order; they handle imposition"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Printers impose from reading-order pages. (a) risks wrong imposition. (b) and (c) are not print files."
    },
    {
      "q": "The slug area is for:",
      "choices": [
        "Extra artwork",
        "Page numbers",
        "Job notes outside the bleed that never appear on the finished piece",
        "Fold marks only"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Slug holds production notes. (a) describes bleed. (b) belongs in folios. (d) is too narrow."
    },
    {
      "q": "Packaging a document collects:",
      "choices": [
        "The document, linked files, and font information with a report",
        "Only the PDF",
        "Printer invoices",
        "Stock photos"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Package gathers everything needed to open the job elsewhere. (b), (c), and (d) misdescribe it."
    },
    {
      "q": "Preflight cannot catch:",
      "choices": [
        "Missing links",
        "Overset text",
        "Low-resolution images",
        "A wrong phone number in the text"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Preflight checks technical rules, not content accuracy — proofreading is still required. (a), (b), and (c) are standard preflight checks."
    },
    {
      "q": "An 18-page saddle-stitched booklet must become:",
      "choices": [
        "17 or 19 pages",
        "16 or 20 pages",
        "18 pages is fine",
        "9 pages"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Counts must divide by 4: 16 or 20. (a) gives odd counts. (c) is false. (d) discards half the content unnecessarily."
    }
  ],
  "studyGuide": "\n<h3>Module 7 — Print Specs and Preflight: Quick Reference</h3>\n<p><strong>Core idea:</strong> Four zones, green preflight, divisible-by-4 booklets, reading-order PDFs.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Trim, bleed (0.125 in), safe area (0.125–0.25 in inside trim), slug for notes.</li>\n<li>Preflight: fix missing links/fonts, overset, low PPI before export.</li>\n<li>Package collects document + links + font info for handoff.</li>\n<li>Saddle stitch needs page counts divisible by 4.</li>\n<li>Deliver single pages in reading order; printers impose.</li>\n</ul>\n<p><strong>Watch out:</strong> Exporting with preflight errors or hand-imposed spreads.</p>\n<p><strong>Self-check:</strong> Preflight booklet.indd to green, reach 8 pages, export booklet-print.pdf, and package the handoff.</p>\n"
};
