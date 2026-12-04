// ado105 - Module 5: Long Documents: TOC, Sections & Books
module.exports = {
  "number": 5,
  "slug": "long-documents",
  "title": "Long Documents: TOC, Sections & Books",
  "estTime": "3–4 hours",
  "objectives": [
    "Generate a table of contents from paragraph styles and update it after edits.",
    "Use sections to control page numbering (for example roman numerals for front matter).",
    "Add footnotes and cross-references that update automatically.",
    "Combine documents into a book file with consistent styles.",
    "Build a short report with a working TOC and export it as a PDF."
  ],
  "sections": [
    {
      "heading": "Tables of Contents from Styles",
      "html": "<p>A table of contents (TOC) in InDesign is generated from paragraph styles: you tell InDesign which styles count as headings, and it collects their text and page numbers automatically. Layout, then Table of Contents builds the list; Layout, then Update Table of Contents refreshes it after edits. Hand-typed TOCs rot quickly — one moved heading makes every number wrong.</p>\n<p>Because the TOC reads styles, consistent heading styles are the price of admission. A heading formatted by hand, without the heading style, will not appear. This is another reason Module 2's style discipline matters: styles power navigation, not just appearance.</p>\n<p><div class=\"callout\"><strong>Key idea:</strong> The TOC is only as good as your heading styles. Style every heading.</div></p>\n"
    },
    {
      "heading": "Sections and Page Numbering",
      "html": "<p>Sections divide a document into numbering ranges. Front matter can use roman numerals (i, ii, iii) while the body restarts at 1. Layout, then Numbering & Section Options sets the style and starting number for the section beginning at the selected page. Section markers can also feed running headers.</p>\n<p>Sections keep numbering honest when pages are inserted. Without them, adding a preface shifts every body page number and breaks references. With sections, front matter grows without disturbing body numbering.</p>\n"
    },
    {
      "heading": "Footnotes and Cross-References",
      "html": "<p>Footnotes attach notes to the bottom of the page where their marker appears; InDesign renumbers them automatically as text moves. Cross-references point to headings or page numbers elsewhere in the document (see page 12) and update when content moves. Both features exist to remove hand-maintained numbers, which are where long documents usually go wrong.</p>\n<p>Use cross-references instead of typing page numbers in sentences. A typed see page 12 becomes wrong silently; a cross-reference updates or flags itself. The same logic applies to figure numbers and chapter references.</p>\n"
    },
    {
      "heading": "Book Files",
      "html": "<p>A book file (.indb) collects several documents — chapters — into one publication. The book panel synchronizes styles and swatches across chapters from a style source, and can number pages continuously and export the whole book to one PDF. Books suit manuals and novels split into chapter files.</p>\n<p>Keep one style source document as the master for shared styles. When a style changes, synchronize the book so every chapter matches. Without synchronization, chapters drift into slightly different body text and headings.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Generate a table of contents from paragraph styles and update it after edits.</li>\n<li>Use sections to control page numbering (for example roman numerals for front matter).</li>\n<li>Add footnotes and cross-references that update automatically.</li>\n<li>Combine documents into a book file with consistent styles.</li>\n<li>Build a short report with a working TOC and export it as a PDF.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> Typing a TOC by hand. Generate it from heading styles and update it after edits.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Typing page numbers inside sentences. Use cross-references that update.</div>\n<p><strong>Ready-to-Work link:</strong> If moving a heading and updating the TOC fixes every number, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Table of contents (TOC)",
      "def": "A generated list of headings and page numbers built from paragraph styles."
    },
    {
      "term": "TOC style",
      "def": "Saved settings controlling which styles the TOC includes and how entries look."
    },
    {
      "term": "Section",
      "def": "A page range with its own numbering style and starting number."
    },
    {
      "term": "Section marker",
      "def": "Text identifying a section, usable in headers and folios."
    },
    {
      "term": "Footnote",
      "def": "A note at the bottom of the page, numbered automatically from its marker in text."
    },
    {
      "term": "Cross-reference",
      "def": "A live reference to a heading or page elsewhere that updates when content moves."
    },
    {
      "term": "Book file (.indb)",
      "def": "A file collecting chapter documents into one publication with shared styles and numbering."
    },
    {
      "term": "Style source",
      "def": "The book document whose styles and swatches synchronize to other chapters."
    },
    {
      "term": "Synchronize",
      "def": "Pushing shared styles and swatches from the style source to book documents."
    },
    {
      "term": "Front matter",
      "def": "Opening pages such as title and preface, often numbered with roman numerals."
    },
    {
      "term": "Update TOC",
      "def": "The command that regenerates TOC entries and page numbers after edits."
    },
    {
      "term": "Heading style",
      "def": "A paragraph style for headings; the TOC collects paragraphs using it."
    }
  ],
  "video": {
    "title": "Generate a Table of Contents in InDesign",
    "embedUrl": "https://www.youtube.com/embed/zRD6wHc14S0",
    "note": "Generating a table of contents from paragraph styles, with dotted leaders. Generate your report's TOC the same way, then update it after moving a heading.",
    "more": [
      {
        "title": "Master InDesign in 4 Hours | Free Course for Beginners",
        "embedUrl": "https://www.youtube.com/embed/mSNCARG6Qmk",
        "url": "https://www.youtube.com/watch?v=mSNCARG6Qmk",
        "note": "Full course context for styles that feed a TOC."
      },
      {
        "title": "InDesign Beginner Tutorial",
        "embedUrl": "https://www.youtube.com/embed/2WHp9anxS1I",
        "url": "https://www.youtube.com/watch?v=2WHp9anxS1I",
        "note": "Beginner tutorial chapters on pages and exporting."
      },
      {
        "title": "A to Z of InDesign: Tips, Tricks and Hacks! | InDesign Tutorial",
        "embedUrl": "https://www.youtube.com/embed/P7MIKi663ok",
        "url": "https://www.youtube.com/watch?v=P7MIKi663ok",
        "note": "A-to-Z tips including long-document shortcuts."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open InDesign and build a 6-page report (facing pages off, Letter/A4). Create Heading 1, Heading 2, and Body styles. Write three sections with headings and body text across pages 2–6. Save as <em>report.indd</em>.</p>",
      "solution": "<p><strong>Rubric:</strong> Every heading uses Heading 1 or 2; body text uses Body; no hand-formatted headings (no plus signs).</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> On page 1, generate a table of contents (Layout &gt; Table of Contents) including Heading 1 and Heading 2 with page numbers after entries.</p>",
      "solution": "<p><strong>Rubric:</strong> The TOC lists all headings with correct page numbers; clicking entries is not required in print, but numbers must match the pages where headings appear.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Move one section to a different page (cut and paste its heading and text). Then run Layout &gt; Update Table of Contents.</p>",
      "solution": "<p><strong>Rubric:</strong> After updating, the moved heading shows its new page number; no other numbers are wrong. This is the proof that generated TOCs beat typed ones.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Make page 1 a section with roman numerals (i) and start the body section at page 2 numbered 1 (Layout &gt; Numbering & Section Options). Regenerate or update the TOC.</p>",
      "solution": "<p><strong>Rubric:</strong> Folios show i on page 1 and 1, 2, 3... on body pages; TOC numbers match the new body numbering.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Add one footnote (Type &gt; Insert Footnote) and one cross-reference to a heading (Type &gt; Hyperlinks & Cross-References &gt; Insert Cross-Reference). Export <em>report.pdf</em> (High Quality Print).</p>",
      "solution": "<p><strong>Rubric:</strong> The footnote sits at its page bottom with a matching marker; the cross-reference shows the correct heading/page; the PDF's TOC numbers are correct. Self-check the PDF against this rubric.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Save a copy of the report as <em>chapter2.indd</em> with different headings. Create a book file (File &gt; New &gt; Book), add both documents, synchronize styles, and export the book to one PDF.</p>",
      "solution": "<p><strong>Rubric:</strong> The book PDF contains both documents with continuous page numbers and matching heading styles.</p>"
    }
  ],
  "quiz": [
    {
      "q": "A heading does not appear in the generated TOC. The most likely cause is:",
      "choices": [
        "The heading was formatted by hand instead of with the heading paragraph style",
        "The TOC is broken",
        "The document is too long",
        "The page has bleed"
      ],
      "answer": 0,
      "explanation": "Correct: (a). The TOC collects styled paragraphs only. (b) is wrong: generation works when styles are applied. (c) and (d) do not affect TOC collection."
    },
    {
      "q": "After moving a chapter, TOC page numbers are fixed by:",
      "choices": [
        "Retyping the numbers",
        "Restarting InDesign",
        "Layout > Update Table of Contents",
        "Re-exporting the PDF"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Updating regenerates entries from current heading positions. (a) reintroduces hand errors. (b) does nothing. (d) renders the stale TOC."
    },
    {
      "q": "Front matter numbered i, ii, iii with the body restarting at 1 requires:",
      "choices": [
        "Two documents",
        "Sections with different numbering styles",
        "A larger page size",
        "Spot colors"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Sections define numbering ranges and styles. (a) is unnecessary. (c) and (d) are unrelated."
    },
    {
      "q": "A sentence says see page 12 typed by hand. The professional replacement is:",
      "choices": [
        "A footnote",
        "Bold text",
        "A bigger font",
        "A cross-reference that updates when content moves"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Cross-references track their targets. (a) is for notes. (b) and (c) do not update numbers."
    },
    {
      "q": "In a book file, the style source is:",
      "choices": [
        "The longest chapter",
        "The PDF export",
        "The document whose styles and swatches synchronize to the others",
        "The first page"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Synchronization pushes shared definitions from the source. (a), (b), and (d) do not define the source role."
    },
    {
      "q": "Footnotes in InDesign:",
      "choices": [
        "Renumber automatically as text moves",
        "Must be numbered by hand",
        "Appear only in PDFs",
        "Cannot print"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Footnote numbering is automatic. (b) is the manual method InDesign replaces. (c) and (d) are false."
    },
    {
      "q": "Adding a preface page shifts all body page numbers. Sections prevent reference breakage by:",
      "choices": [
        "Locking pages",
        "Deleting the preface",
        "Increasing margins",
        "Letting front matter use its own numbering while the body restarts at 1"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Separate numbering ranges absorb front-matter growth. (a), (b), and (c) do not address numbering."
    },
    {
      "q": "A book exported to PDF should have:",
      "choices": [
        "Each chapter starting at page 1",
        "Continuous page numbering across chapters",
        "No TOC",
        "RGB colors only"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Books number continuously unless sections say otherwise. (a) breaks references. (c) and (d) are not book requirements."
    }
  ],
  "studyGuide": "\n<h3>Module 5 — Long Documents: Quick Reference</h3>\n<p><strong>Core idea:</strong> Styles generate the TOC; sections control numbering; books synchronize chapters.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>TOC collects heading-styled paragraphs; update after edits.</li>\n<li>Sections: roman numerals for front matter, restart body at 1.</li>\n<li>Footnotes renumber automatically; cross-references replace typed page numbers.</li>\n<li>Book files (.indb) collect chapters; synchronize from one style source.</li>\n<li>Hand-typed numbers are where long documents go wrong — generate them.</li>\n</ul>\n<p><strong>Watch out:</strong> Typing TOC entries or page references by hand.</p>\n<p><strong>Self-check:</strong> Build report.indd with a generated TOC, sections, footnote, and cross-reference; export report.pdf.</p>\n"
};
