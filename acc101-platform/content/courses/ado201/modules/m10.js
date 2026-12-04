// ado201 - Module 10: Acrobat, Bridge & PDF Review
module.exports = {
  "number": 10,
  "slug": "acrobat-bridge-pdf-review",
  "title": "Acrobat, Bridge & PDF Review",
  "estTime": "3–4 hours",
  "objectives": [
    "Review Acrobat PDF creation, editing, combining, and page organization.",
    "Review fillable forms, signatures, security, accessibility, and preflight basics.",
    "Review Bridge browsing, metadata, keywords, ratings, batch rename, and collections.",
    "Review PDF standards for print, screen, forms, and portfolio delivery.",
    "Produce the portfolio Acrobat form/PDF output and organize assets in Bridge."
  ],
  "sections": [
    {
      "heading": "PDF as a Delivery Format",
      "html": "<p>PDF preserves layout across devices, which is why portfolios, print jobs, and forms travel as PDFs. Acrobat creates PDFs from documents, scans, web pages, and combined files; page thumbnails organize, rotate, extract, and delete pages. Bookmarks and links turn long PDFs into navigable documents. Editing text in Acrobat is for corrections — major revisions belong in the source application.</p>\n<p>Review PDF properties before delivery: page size, fonts embedded, images at intended resolution, and file size reasonable for email or web. A PDF that opens correctly on your machine can still fail on a client's phone if fonts or transparency were mishandled.</p>"
    },
    {
      "heading": "Fillable Forms and Signatures",
      "html": "<p>Prepare Form detects fields in a static document and lets you add text fields, checkboxes, radio buttons, dropdowns, date fields, and signature fields. Field names, tab order, required settings, formatting, and calculations decide whether a form is usable. Preview and test every field with sample data before distribution; a form that calculates wrong is worse than a paper form.</p>\n<p>Digital signatures and certificate signatures prove identity and document integrity differently from a typed name. Flattening a filled form locks values for archiving but destroys editability, so keep an unflattened master. Combining signed PDFs can invalidate signatures; portfolios or careful workflows preserve them.</p>"
    },
    {
      "heading": "Security, Accessibility, and Print Checks",
      "html": "<p>Acrobat security includes passwords, permissions, redaction, and sanitization. Redaction must remove underlying content, not merely cover it with a black box. Accessibility tools check reading order, alt text, tags, and contrast so PDFs work with assistive technology. Print production tools preview separations, check ink coverage, and run preflight profiles.</p>\n<p>Review order: content accuracy first, then accessibility, then security, then print or screen output settings. A beautiful PDF that screen readers cannot parse or that leaks redacted text is not finished professional work.</p>"
    },
    {
      "heading": "Bridge: Asset Management Across Apps",
      "html": "<p>Adobe Bridge browses and organizes files across Creative Cloud apps without importing them into a catalog. Ratings, labels, keywords, and metadata make assets findable; collections gather files across folders; batch rename applies consistent names; Camera Raw settings can be applied from Bridge. Bridge is the portfolio's asset desk: the place where selects, exports, and licences are tracked.</p>\n<p>Review metadata discipline: creator, copyright, description, and keywords on portfolio assets. When a client asks for the file from March with the blue background, metadata finds it in seconds while folder guessing takes an hour.</p>"
    },
    {
      "heading": "Portfolio PDF Delivery",
      "html": "<p>A portfolio PDF needs a cover, contents or clear order, captions, working links, reasonable file size, and pages that read on screen and in print. Export from InDesign or assemble in Acrobat, then check every page at 100% and every link by clicking it. Forms in the portfolio must be tested with sample data and reset before delivery.</p>\n<p>Keep source files, the delivery PDF, and a flattened archive copy where signatures or form values must be preserved. The app cannot grade your PDF; preflight results, accessibility checks, and click-through testing are the evidence.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Prepare Form",
      "def": "Acrobat tool that detects and creates fillable form fields."
    },
    {
      "term": "Tab order",
      "def": "The sequence fields are visited when navigating a form by keyboard."
    },
    {
      "term": "Flatten",
      "def": "Locking form values or annotations into page content, ending editability."
    },
    {
      "term": "Digital signature",
      "def": "A cryptographic signature proving signer identity and document integrity."
    },
    {
      "term": "Redaction",
      "def": "Permanently removing sensitive content from a PDF, not merely covering it."
    },
    {
      "term": "Accessibility tags",
      "def": "Structure markers letting assistive technology read a PDF in correct order."
    },
    {
      "term": "Preflight",
      "def": "Checking a PDF against print or delivery requirements before output."
    },
    {
      "term": "Metadata",
      "def": "Descriptive file information such as creator, copyright, keywords, and description."
    },
    {
      "term": "Batch rename",
      "def": "Renaming many files consistently with templates in Bridge."
    },
    {
      "term": "Collection",
      "def": "A Bridge grouping of files across folders without moving them."
    },
    {
      "term": "Bookmark",
      "def": "A navigable PDF outline entry jumping to a page or section."
    },
    {
      "term": "Sanitize",
      "def": "Removing hidden data such as metadata or attachments from a PDF before sharing."
    }
  ],
  "video": {
    "title": "How to Convert PDF to Fillable Forms in Just 1 Click (2026)",
    "embedUrl": "https://www.youtube.com/embed/bhM5SoAoqCc",
    "note": "Watch the fillable-form workflow, then study how Bridge keywords and metadata make portfolio assets findable.",
    "more": [
      {
        "title": "Adobe Bridge: The Secret to Finding Any Photo in Seconds",
        "url": "https://www.youtube.com/watch?v=JsCMFMbgetE"
      },
      {
        "title": "How to Merge PDFs with Signatures and Fillable Form Fields (Combine Secure or Signed PDFs)",
        "url": "https://www.youtube.com/watch?v=ZmpffndmtiY"
      },
      {
        "title": "How (& why) I use Adobe Bridge - NOT Lightroom",
        "url": "https://www.youtube.com/watch?v=Wpb02DEtuos"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1 — Fillable form build.</strong> Open Adobe Acrobat Pro. Convert a static one-page form into a fillable PDF with Prepare Form. Correct field names, set tab order, mark required fields, add a date field and one calculated total, then test with sample data. Save/export: save the fillable PDF master and a flattened test copy. Self-check against this checklist before marking it done: every field accepts correct data, calculations are right, tab order follows reading order, required fields warn when empty, and the master remains editable. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Acrobat Pro and save the editable source/session file before exporting. Step 2: Export exactly as specified (save the fillable PDF master and a flattened test copy) and reopen/play the exported file to confirm it matches the brief. Step 3: Self-check — every field accepts correct data, calculations are right, tab order follows reading order, required fields warn when empty, and the master remains editable. If any item fails, fix the source/session and export again; do not hide a source problem in the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2 — Combine and navigate.</strong> Open Adobe Acrobat Pro. Combine three portfolio PDFs into one document, reorder pages, add bookmarks, set the opening view, and check every link. Reduce file size only if quality remains acceptable. Save/export: save the combined portfolio PDF. Self-check against this checklist before marking it done: page order is correct, bookmarks jump accurately, links work, fonts are embedded, and file size suits email or web delivery. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Acrobat Pro and save the editable source/session file before exporting. Step 2: Export exactly as specified (save the combined portfolio PDF) and reopen/play the exported file to confirm it matches the brief. Step 3: Self-check — page order is correct, bookmarks jump accurately, links work, fonts are embedded, and file size suits email or web delivery. If any item fails, fix the source/session and export again; do not hide a source problem in the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3 — Accessibility and security pass.</strong> Open Adobe Acrobat Pro. Run the accessibility check on a portfolio PDF, fix reading order or alt-text issues you can address, redact one sample sensitive item correctly, and sanitize hidden metadata on a delivery copy. Save/export: save the checked delivery PDF and keep the editable source separate. Self-check against this checklist before marking it done: the accessibility checker shows no critical errors you left unaddressed, redacted content cannot be copied as text, and the source remains recoverable. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Acrobat Pro and save the editable source/session file before exporting. Step 2: Export exactly as specified (save the checked delivery PDF and keep the editable source separate) and reopen/play the exported file to confirm it matches the brief. Step 3: Self-check — the accessibility checker shows no critical errors you left unaddressed, redacted content cannot be copied as text, and the source remains recoverable. If any item fails, fix the source/session and export again; do not hide a source problem in the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4 — Portfolio asset organization.</strong> Open Adobe Bridge. Organize portfolio assets in Bridge: rate selects, add keywords and copyright metadata, batch-rename exports consistently, and build a collection for final portfolio files. Save/export: save metadata to files and export a Bridge contact sheet or PDF proof of selects. Self-check against this checklist before marking it done: searching a keyword finds the right assets, filenames are consistent, ratings match portfolio selection, and no final asset lacks copyright metadata. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Bridge and save the editable source/session file before exporting. Step 2: Export exactly as specified (save metadata to files and export a Bridge contact sheet or PDF proof of selects) and reopen/play the exported file to confirm it matches the brief. Step 3: Self-check — searching a keyword finds the right assets, filenames are consistent, ratings match portfolio selection, and no final asset lacks copyright metadata. If any item fails, fix the source/session and export again; do not hide a source problem in the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5 — Signature workflow test.</strong> Open Adobe Acrobat Pro. Create a test agreement PDF with a signature field, sign a copy, verify the signature panel, and save an archive copy. Confirm what flattening or combining would do to signature validity before using it on real work. Save/export: save the signed test PDF and an unsigned master. Self-check against this checklist before marking it done: the signature validates, the master remains unsigned and editable, and you can state which operations would invalidate the signature. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Acrobat Pro and save the editable source/session file before exporting. Step 2: Export exactly as specified (save the signed test PDF and an unsigned master) and reopen/play the exported file to confirm it matches the brief. Step 3: Self-check — the signature validates, the master remains unsigned and editable, and you can state which operations would invalidate the signature. If any item fails, fix the source/session and export again; do not hide a source problem in the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6 — Portfolio Acrobat form/PDF output.</strong> Open Adobe Acrobat Pro and Adobe Bridge. Produce the portfolio Acrobat output: a fillable client intake or project brief form plus the portfolio PDF it belongs with. Organize both in Bridge with metadata and test the form end to end. Save/export: save the fillable form PDF, portfolio PDF, and Bridge collection proof. Self-check against this checklist before marking it done: the form calculates and tabs correctly, the portfolio PDF links work, metadata is complete, and both files open cleanly outside Acrobat. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Acrobat Pro and Adobe Bridge and save the editable source/session file before exporting. Step 2: Export exactly as specified (save the fillable form PDF, portfolio PDF, and Bridge collection proof) and reopen/play the exported file to confirm it matches the brief. Step 3: Self-check — the form calculates and tabs correctly, the portfolio PDF links work, metadata is complete, and both files open cleanly outside Acrobat. If any item fails, fix the source/session and export again; do not hide a source problem in the export.</p>"
    }
  ],
  "quiz": [
    {
      "module": 10,
      "q": "A form field that must be completed before submission should be set as:",
      "choices": [
        "Required, with a clear field name and tooltip",
        "Hidden",
        "Flattened",
        "Read-only"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Required fields with clear names prevent incomplete submissions. (b) is wrong: hidden fields cannot be completed by the user. (c) is wrong: flattening ends editability. (d) is wrong: read-only fields reject input."
    },
    {
      "module": 10,
      "q": "Flattening a filled form is appropriate when:",
      "choices": [
        "The form still needs testing",
        "Values must be locked for archiving and editability is no longer needed",
        "Calculations must keep updating",
        "Signatures must remain editable"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Flattening converts field values into page content permanently. (a) is wrong: testing needs live fields. (c) is wrong: flattened values no longer calculate. (d) is wrong: signature workflows need care before flattening."
    },
    {
      "module": 10,
      "q": "Proper redaction differs from drawing a black box because redaction:",
      "choices": [
        "Makes the page darker",
        "Adds a bookmark",
        "Removes the underlying content so it cannot be recovered or copied",
        "Embeds fonts"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Covered text can still be extracted; redaction deletes it. (a) is wrong: darkness is appearance, not removal. (b) is wrong: bookmarks aid navigation. (d) is wrong: font embedding is an output setting."
    },
    {
      "module": 10,
      "q": "Combining digitally signed PDFs carelessly can:",
      "choices": [
        "Improve accessibility automatically",
        "Embed missing fonts",
        "Correct form calculations",
        "Invalidate the signatures"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Signature integrity depends on the signed document remaining unchanged. (a) is wrong: accessibility still needs tagging and checks. (b) is wrong: fonts are handled at creation or preflight. (c) is wrong: calculations are field settings, not combine results."
    },
    {
      "module": 10,
      "q": "Bridge collections are useful because they:",
      "choices": [
        "Gather files across folders without moving them",
        "Replace backups",
        "Edit video timelines",
        "Create form fields"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Collections are virtual groupings for finding and presenting assets. (b) is wrong: backups still protect the actual files. (c) is wrong: timelines belong to video editors. (d) is wrong: form fields belong to Acrobat."
    },
    {
      "module": 10,
      "q": "Batch rename in Bridge is used to:",
      "choices": [
        "Change PDF page order",
        "Apply consistent filenames to many exports at once",
        "Calculate form totals",
        "Correct colour casts"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Consistent naming makes delivery folders understandable and searchable. (a) is wrong: page order is organized in Acrobat. (c) is wrong: calculations are form-field settings. (d) is wrong: colour correction belongs to photo tools."
    },
    {
      "module": 10,
      "q": "An accessibility check on a PDF primarily verifies:",
      "choices": [
        "Print ink coverage only",
        "Video frame rate",
        "Reading order, tags, alt text, and other assistive-technology needs",
        "Logo scalability"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Accessible PDFs can be navigated and read by assistive technology. (a) is wrong: ink coverage is a print-production check. (b) is wrong: frame rate belongs to video. (d) is wrong: scalability belongs to vector artwork."
    },
    {
      "module": 10,
      "q": "Major text revisions to a PDF layout should normally be made:",
      "choices": [
        "By retyping pages in Acrobat",
        "By flattening the PDF",
        "By renaming the file",
        "In the source application, then exported again"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Source applications hold styles and layout structure; Acrobat edits are for corrections. (a) is wrong: Acrobat text editing breaks layout systems. (b) is wrong: flattening locks content further. (c) is wrong: renaming changes nothing in the document."
    }
  ],
  "studyGuide": "\n<h3>Module 10 — Acrobat, Bridge &amp; PDF Review: Quick Reference</h3>\n<p><strong>Forms:</strong> Prepare Form, clear names, tab order, required fields, test calculations.</p>\n<p><strong>Signatures:</strong> Keep unsigned masters; combining and flattening affect validity.</p>\n<p><strong>Trust:</strong> Redact by removal, sanitize hidden data, run accessibility checks.</p>\n<p><strong>Bridge:</strong> Ratings, keywords, metadata, batch rename, collections.</p>\n<p><strong>Portfolio output:</strong> Tested Acrobat form/PDF plus organized Bridge assets.</p>\n"
};
