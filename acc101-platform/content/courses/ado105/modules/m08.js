// ado105 - Module 8: PDF for Print: PDF/X and Output Checks
module.exports = {
  "number": 8,
  "slug": "pdf-for-print",
  "title": "PDF for Print: PDF/X and Output Checks",
  "estTime": "3–4 hours",
  "objectives": [
    "Export print PDFs with PDF/X presets, marks, and document bleed.",
    "Explain overprint, trapping basics, and ink coverage limits.",
    "Check separations and total ink with Separations Preview.",
    "Embed fonts correctly and verify the PDF in Acrobat or a reader.",
    "Deliver a print-ready PDF that passes a written QC checklist."
  ],
  "sections": [
    {
      "heading": "PDF/X: Print PDFs with Rules",
      "html": "<p>PDF/X is a family of PDF standards for print exchange. PDF/X-4 keeps live transparency and color profiles; PDF/X-1a flattens transparency and converts to CMYK. Printers specify which they want. Export with File, then Export, Adobe PDF (Print), choosing the PDF/X preset your printer named — guessing wastes a print run.</p>\n<p>Marks and Bleeds settings travel with the export: crop marks on, Use Document Bleed Settings on. Fonts embed automatically in print PDFs when licensing allows. A PDF exported without bleed cannot gain bleed later; re-export from InDesign is the only fix.</p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Export the PDF/X version your printer specified, with crop marks and document bleed.</div></p>\n"
    },
    {
      "heading": "Overprint and Knockout",
      "html": "<p>When one ink prints over another, the result can overprint (inks combine) or knock out (the top shape removes ink beneath). Black text normally overprints so slight misregistration does not leave white gaps around letters. Colored shapes usually knock out. Overprint Preview shows the true interaction; normal view can hide problems.</p>\n<p>Rich black (black plus supporting CMYK) gives deep large black areas but must not be used for small text, where misregistration blurs letterforms. Small text: 100% black only, overprinting. Large black panels: rich black within the printer's ink limit.</p>\n"
    },
    {
      "heading": "Ink Coverage and Separations",
      "html": "<p>Total ink coverage is the sum of CMYK percentages at a point. Printers set limits, commonly 300–320%, because excess ink will not dry and muddies detail. Separations Preview (Window, then Output) shows each ink plate and flags areas over the ink limit. Check rich blacks and dark photos against the limit.</p>\n<p>Separations Preview also reveals stray spot colors: an unexpected fifth plate means a spot swatch slipped in. Convert unintended spots to process before export, or confirm the printer will print (and charge for) the extra plate.</p>\n"
    },
    {
      "heading": "Verifying the PDF",
      "html": "<p>Open the exported PDF and inspect it like a printer: page size and count, crop marks, bleed present, fonts embedded (check document properties), images sharp at 200%, text selectable where expected. Acrobat's preflight tools can verify PDF/X compliance. Never send a PDF you have not opened.</p>\n<p>Keep the InDesign document, links, and exported PDF together. If the printer reports a problem, you fix the document and re-export; you never edit the PDF as the master. Version the PDF name (flyer-print-v2.pdf) so old files are never sent by mistake.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Export print PDFs with PDF/X presets, marks, and document bleed.</li>\n<li>Explain overprint, trapping basics, and ink coverage limits.</li>\n<li>Check separations and total ink with Separations Preview.</li>\n<li>Embed fonts correctly and verify the PDF in Acrobat or a reader.</li>\n<li>Deliver a print-ready PDF that passes a written QC checklist.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> Sending the first PDF without opening it. Always inspect the actual exported file.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Using rich black for small text, which blurs under misregistration.</div>\n<p><strong>Ready-to-Work link:</strong> If your PDF passes separations, ink-limit, and visual checks, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "PDF/X",
      "def": "Print-exchange PDF standards (such as PDF/X-4 and PDF/X-1a) with strict rules."
    },
    {
      "term": "Overprint",
      "def": "Printing one ink over another so they combine, instead of knocking out."
    },
    {
      "term": "Knockout",
      "def": "Removing underlying ink where a top shape prints."
    },
    {
      "term": "Rich black",
      "def": "Black built from 100% K plus supporting CMY for deep large areas."
    },
    {
      "term": "Total ink coverage",
      "def": "Sum of CMYK percentages at a point; printers limit it (often 300–320%)."
    },
    {
      "term": "Separations Preview",
      "def": "Panel showing each ink plate and areas exceeding the ink limit."
    },
    {
      "term": "Ink Manager",
      "def": "Controls ink output, including converting spots to process for a job."
    },
    {
      "term": "Font embedding",
      "def": "Including font data in the PDF so text renders correctly anywhere."
    },
    {
      "term": "Misregistration",
      "def": "Slight misalignment of ink plates during printing."
    },
    {
      "term": "Transparency flattening",
      "def": "Converting transparent effects to opaque pieces for older print workflows."
    },
    {
      "term": "Output profile",
      "def": "The color profile describing the print condition colors convert to."
    },
    {
      "term": "Crop marks",
      "def": "Guides in the PDF showing the trim position."
    }
  ],
  "video": {
    "title": "InDesign Print Booklet to PDF",
    "embedUrl": "https://www.youtube.com/embed/L8qKkkNEpOI",
    "note": "Exporting a booklet through print settings to PDF. Compare its marks and bleed choices with your own export in the assignment.",
    "more": [
      {
        "title": "Beginner Poster Design Tutorial In Adobe InDesign - Graphic Design",
        "embedUrl": "https://www.youtube.com/embed/kW4HyvOcuno",
        "url": "https://www.youtube.com/watch?v=kW4HyvOcuno",
        "note": "Poster-to-print-PDF workflow with bleed checks."
      },
      {
        "title": "InDesign for Beginners | FREE COURSE",
        "embedUrl": "https://www.youtube.com/embed/RXRT3dHu6_o",
        "url": "https://www.youtube.com/watch?v=RXRT3dHu6_o",
        "note": "Full beginner course including professional printing chapters."
      },
      {
        "title": "Creating CMYK & Pantone swatches - InDesign CC Tutorial [5/20]",
        "embedUrl": "https://www.youtube.com/embed/cd5vmfKt4U4",
        "url": "https://www.youtube.com/watch?v=cd5vmfKt4U4",
        "note": "Spot (Pantone) swatches — relevant when separations show extra plates."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open booklet.indd. Open Window &gt; Output &gt; Separations Preview. List the ink plates shown and confirm only Cyan, Magenta, Yellow, and Black appear.</p>",
      "solution": "<p><strong>Rubric:</strong> Exactly four plates listed. Any extra plate means a stray spot color — convert it to process in Swatches and recheck.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> In Separations Preview, set View to Ink Limit at 300%. Note any highlighted areas and reduce rich-black or dark-photo ink if your document exceeds the limit.</p>",
      "solution": "<p><strong>Rubric:</strong> No areas exceed 300% total ink, or you can explain each remaining highlight and your fix.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Set all small body text to 100% black (not rich black) and confirm black text overprints (Window &gt; Output &gt; Attributes shows Overprint Fill where appropriate; Overprint Preview shows no white gaps).</p>",
      "solution": "<p><strong>Rubric:</strong> Body text is 100K; Overprint Preview shows clean letterforms with no halos.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Export <em>booklet-print-v2.pdf</em> with the PDF/X-4 preset (or your printer's specified preset), crop marks on, document bleed on. Open the PDF and check font embedding in document properties.</p>",
      "solution": "<p><strong>Rubric:</strong> PDF opens with marks and bleed; fonts list shows embedded/subset; page count and size are correct.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Run a written QC pass on the PDF: every page at 200%, corners for bleed, text for typos, images for sharpness. Write down pass/fail per page.</p>",
      "solution": "<p><strong>Rubric:</strong> A written QC list exists with a verdict per page; any fail has a fix and a re-export. Judge the file yourself — the app cannot grade it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Export a second copy with PDF/X-1a. Compare file behavior: note transparency flattening and CMYK conversion differences you can observe.</p>",
      "solution": "<p><strong>Rubric:</strong> You can state one concrete difference between your X-4 and X-1a files and which your printer would need to specify.</p>"
    }
  ],
  "quiz": [
    {
      "q": "A printer asks for PDF/X-4. You should:",
      "choices": [
        "Export with the PDF/X-4 preset, crop marks, and document bleed as specified",
        "Send any PDF; versions do not matter",
        "Send the .indd file instead",
        "Export JPEGs of each page"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Match the specified standard and settings. (b) risks rejection. (c) and (d) are not the requested deliverable."
    },
    {
      "q": "Small black text should be:",
      "choices": [
        "Rich black for depth",
        "RGB black",
        "100% black, overprinting",
        "A spot color"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Pure black overprints cleanly without misregistration blur. (a) blurs small letterforms. (b) is a screen color. (d) adds a needless plate."
    },
    {
      "q": "Total ink coverage of 380% on a job limited to 300% will likely:",
      "choices": [
        "Print sharper",
        "Cause drying problems and muddy detail",
        "Speed up printing",
        "Reduce cost"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Excess ink cannot dry properly. (a), (c), and (d) are false benefits."
    },
    {
      "q": "Separations Preview shows five plates on a CMYK job. The fifth plate means:",
      "choices": [
        "A bonus color",
        "The PDF is corrupt",
        "Bleed is missing",
        "A stray spot color that must be converted or confirmed with the printer"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Extra plates come from spot swatches. (a) ignores cost and intent. (b) and (c) misdiagnose it."
    },
    {
      "q": "A PDF exported without bleed can be fixed by:",
      "choices": [
        "Adding bleed in Acrobat",
        "Printing on larger paper",
        "Re-exporting from InDesign with document bleed enabled",
        "Renaming the file"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Bleed artwork must exist in the source layout export. (a) cannot invent artwork past trim. (b) changes trim. (d) changes nothing."
    },
    {
      "q": "Overprint Preview is needed because:",
      "choices": [
        "Normal view can hide how inks interact when printed",
        "It makes colors brighter",
        "It embeds fonts",
        "It adds crop marks"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Overprint Preview simulates ink interaction. (b), (c), and (d) describe other features."
    },
    {
      "q": "Rich black is appropriate for:",
      "choices": [
        "Body text",
        "Page numbers",
        "Captions",
        "Large black panels within the ink limit"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Large areas benefit from richer black; small text does not. (a), (b), and (c) are small-text cases needing 100K."
    },
    {
      "q": "Before sending a print PDF, you must:",
      "choices": [
        "Trust the export dialog",
        "Open and inspect the actual PDF page by page",
        "Delete the InDesign file",
        "Convert text to outlines"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Visual verification catches what settings cannot. (a) skips verification. (c) destroys the master. (d) harms text quality and editability."
    }
  ],
  "studyGuide": "\n<h3>Module 8 — PDF for Print: Quick Reference</h3>\n<p><strong>Core idea:</strong> PDF/X plus separations, ink-limit, and visual QC make a print file trustworthy.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Export the printer-specified PDF/X with crop marks and document bleed.</li>\n<li>Small text: 100K overprint; large blacks: rich black within ink limit.</li>\n<li>Separations Preview: four plates only; ink limit commonly 300–320%.</li>\n<li>Fonts must embed; verify in PDF properties.</li>\n<li>Open and inspect every exported PDF; version file names.</li>\n</ul>\n<p><strong>Watch out:</strong> Sending an unopened PDF or rich-black body text.</p>\n<p><strong>Self-check:</strong> Export booklet-print-v2.pdf and complete the written per-page QC list.</p>\n"
};
