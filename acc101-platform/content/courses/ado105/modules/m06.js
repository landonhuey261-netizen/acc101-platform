// ado105 - Module 6: Tables and Data Merge
module.exports = {
  "number": 6,
  "slug": "tables-and-data",
  "title": "Tables and Data Merge",
  "estTime": "3–4 hours",
  "objectives": [
    "Create and format tables with header rows, cell styles, and table styles.",
    "Convert tabbed text to a table and import spreadsheet data cleanly.",
    "Use Data Merge to generate personalized cards from a CSV file.",
    "Preview merged records and fix overset text in long entries.",
    "Produce a merged PDF of cards and self-check it."
  ],
  "sections": [
    {
      "heading": "Tables Live Inside Text Frames",
      "html": "<p>An InDesign table sits inside a text frame and flows with text. Insert one with Table, then Insert Table, choosing rows, columns, and header rows. Header rows repeat at the top when a table breaks across pages, keeping long tables readable. Format cells with cell styles (fill, insets, alignment) and whole tables with table styles, so formatting stays consistent like text styles do.</p>\n<p>Type in cells like any text, and style cell text with paragraph styles. Alternating row fills, controlled in Table Options, guide the eye across wide tables. Keep cell insets (padding) generous enough that text never touches cell borders.</p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Style tables with table and cell styles, not by painting cells one at a time.</div></p>\n"
    },
    {
      "heading": "From Spreadsheet to Table",
      "html": "<p>Data usually starts in a spreadsheet. Clean it there first: one header row, no merged cells, consistent number formats. Then either place the spreadsheet file, or copy tab-separated text and use Table, then Convert Text to Table. Tabs separate columns; paragraph returns separate rows.</p>\n<p>Fix data in the spreadsheet, not in the table. A misspelled name corrected in InDesign will be wrong again next import. Keep the spreadsheet as the single source of truth and re-import after corrections.</p>\n"
    },
    {
      "heading": "Data Merge: One Design, Many Records",
      "html": "<p>Data Merge generates many versions of a layout from a data file: name badges, certificates, price cards, form letters. Prepare a CSV or tab-delimited file with field names in the first row, design one card with field placeholders from the Data Merge panel (Window, then Utilities, then Data Merge), preview records, then create the merged document or export directly to PDF.</p>\n<p>Image fields need an @ sign before the field name in the data file and image paths the document can find. Preview every record type before merging: the longest name and the missing photo are where merges fail. Overset text in one record means that card's text frame needs room or the data needs shortening.</p>\n"
    },
    {
      "heading": "Checking Merged Output",
      "html": "<p>Merged PDFs need a record-by-record skim: check the first, last, longest, and any record with special characters. Count output pages against record count — 40 records at 8 cards per page should give 5 pages. Mismatched counts mean records were skipped or duplicated.</p>\n<p>Keep the template document and data file together with the merged output. When (not if) one record changes, you re-merge from the template instead of patching the PDF. The merged file is output; the template plus data are the project.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Create and format tables with header rows, cell styles, and table styles.</li>\n<li>Convert tabbed text to a table and import spreadsheet data cleanly.</li>\n<li>Use Data Merge to generate personalized cards from a CSV file.</li>\n<li>Preview merged records and fix overset text in long entries.</li>\n<li>Produce a merged PDF of cards and self-check it.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> Painting table cells by hand instead of using table and cell styles.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Merging without previewing the longest record, which then overflows its frame.</div>\n<p><strong>Ready-to-Work link:</strong> If 40 records produce exactly the expected page count with no overset cards, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Table style",
      "def": "Saved formatting for a whole table, including borders and alternating fills."
    },
    {
      "term": "Cell style",
      "def": "Saved formatting for individual cells: fill, insets, and text style."
    },
    {
      "term": "Header row",
      "def": "A table row that repeats at the top when the table breaks across pages."
    },
    {
      "term": "Cell inset",
      "def": "Padding between cell text and cell borders."
    },
    {
      "term": "Convert Text to Table",
      "def": "Turning tab-separated text into table rows and columns."
    },
    {
      "term": "Data Merge",
      "def": "Generating many layout versions from a data file and one template design."
    },
    {
      "term": "Data source",
      "def": "The CSV or tab-delimited file holding records for a merge."
    },
    {
      "term": "Field",
      "def": "A named column in the data source, such as Name or Price."
    },
    {
      "term": "Record",
      "def": "One row of data: one card, badge, or letter."
    },
    {
      "term": "Merged document",
      "def": "The generated document containing every record's layout."
    },
    {
      "term": "Image field",
      "def": "A merge field marked with @ that places an image per record."
    },
    {
      "term": "Preview records",
      "def": "Checking merged records in the template before generating output."
    }
  ],
  "video": {
    "title": "Master InDesign Data Merge: The Ultimate Beginner’s Guide",
    "embedUrl": "https://www.youtube.com/embed/o299E67ZUjg",
    "note": "A complete Data Merge walkthrough: spreadsheet setup, field mapping, preview, and PDF export. Follow it with your own card data in the assignment.",
    "more": [
      {
        "title": "How to use DATA MERGE in InDesign CC 2019",
        "embedUrl": "https://www.youtube.com/embed/z1QV6R1y8Y0",
        "url": "https://www.youtube.com/watch?v=z1QV6R1y8Y0",
        "note": "Data Merge business cards from a text file of employee details."
      },
      {
        "title": "How to Make 100+ ID Cards Automatically in InDesign | Data Merge Tutorial",
        "embedUrl": "https://www.youtube.com/embed/X5sXr0oT1fY",
        "url": "https://www.youtube.com/watch?v=X5sXr0oT1fY",
        "note": "Generating 100+ ID cards automatically from CSV data."
      },
      {
        "title": "Create a Wedding Seating Chart using Data Merge in InDesign",
        "embedUrl": "https://www.youtube.com/embed/5HzcoihtdoA",
        "url": "https://www.youtube.com/watch?v=5HzcoihtdoA",
        "note": "List-style data merge for a seating chart — a different merge pattern."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In a spreadsheet app, create <em>cards.csv</em> with fields Name, Role, Price and 10 records, including one very long name. Save it in your InDesign Practice folder.</p>",
      "solution": "<p><strong>Rubric:</strong> First row holds field names; 10 data rows follow; the long name is present to test your layout.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open InDesign and design one price card (about 3.5 × 2 in page, bleed 0.125 in) with text frames for Name, Role, and Price, styled with paragraph styles. Save as <em>card-template.indd</em>.</p>",
      "solution": "<p><strong>Rubric:</strong> The card looks finished with placeholder text; frames have room for long names without overset at your chosen font sizes.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Window &gt; Utilities &gt; Data Merge, select cards.csv as the data source, and insert the three fields into their frames. Turn on Preview and step through all 10 records.</p>",
      "solution": "<p><strong>Rubric:</strong> Every record displays correctly; the long name fits or you adjusted the frame/font until it does; no overset warnings on any record.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Create the merged document with multiple records per page if your layout allows, or one per page. Export <em>cards-merged.pdf</em>.</p>",
      "solution": "<p><strong>Rubric:</strong> Page count matches records-per-page math (for example 10 records, 1 per page = 10 pages); each card shows its own data. Self-check first, last, and long-name cards in the PDF.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> In a new document, type five lines of tab-separated data (Item, Qty, Price) and convert it to a table. Apply a header row, alternating fills, and cell insets of at least 4 pt.</p>",
      "solution": "<p><strong>Rubric:</strong> The table has a repeating header row, readable alternating rows, and text that never touches cell borders.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Change one price in cards.csv, re-merge, and export a fresh PDF. Confirm only that card changed.</p>",
      "solution": "<p><strong>Rubric:</strong> The new PDF shows the corrected price; all other cards are unchanged. You fixed data at the source, not in the PDF.</p>"
    }
  ],
  "quiz": [
    {
      "q": "A table breaks across two pages and readers lose track of columns. The fix is:",
      "choices": [
        "Designate a header row that repeats on each page",
        "Smaller font",
        "Remove the borders",
        "Add bleed"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Header rows repeat at page breaks. (b) does not label columns. (c) reduces readability. (d) is unrelated."
    },
    {
      "q": "In Data Merge, the data source's first row must contain:",
      "choices": [
        "Page numbers",
        "Colors",
        "Field names such as Name and Price",
        "The template design"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Field names become the placeholders you insert. (a), (b), and (d) are not data-source content."
    },
    {
      "q": "One merged card shows overset text. The correct response is:",
      "choices": [
        "Export anyway",
        "Give the template frame more room or shorten that record's data, then re-merge",
        "Delete the record",
        "Shrink the PDF"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Fix the template or data and regenerate. (a) ships broken cards. (c) loses a needed record. (d) does not fix overflow."
    },
    {
      "q": "40 records merged at 8 cards per page should produce:",
      "choices": [
        "4 pages",
        "8 pages",
        "40 pages",
        "5 pages"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 40 / 8 = 5 pages. (a), (b), and (c) miscompute the division."
    },
    {
      "q": "A price is wrong in the merged PDF. Fix it by:",
      "choices": [
        "Editing the PDF",
        "Retyping the card in the merged document only",
        "Correcting the CSV data source and re-merging",
        "Ignoring it"
      ],
      "answer": 2,
      "explanation": "Correct: (c). The data source is the single source of truth. (a) and (b) patch output that the next merge overwrites. (d) ships an error."
    },
    {
      "q": "Image fields in a data source are marked with:",
      "choices": [
        "@ before the field name",
        "#",
        "%",
        "$"
      ],
      "answer": 0,
      "explanation": "Correct: (a). The @ prefix tells InDesign the field holds image paths. (b), (c), and (d) are not the image-field marker."
    },
    {
      "q": "Cell insets control:",
      "choices": [
        "Page margins",
        "Column count",
        "Bleed",
        "Padding between cell text and cell borders"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Insets keep text off borders. (a), (b), and (c) are page and table-structure settings."
    },
    {
      "q": "Convert Text to Table expects columns separated by:",
      "choices": [
        "Spaces",
        "Tabs (or commas)",
        "Page breaks",
        "Colors"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Tabs or commas mark column boundaries; returns mark rows. (a) is ambiguous. (c) and (d) do not separate columns."
    }
  ],
  "studyGuide": "\n<h3>Module 6 — Tables and Data Merge: Quick Reference</h3>\n<p><strong>Core idea:</strong> Tables are styled like text; merges turn one template plus data into many finished pieces.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Header rows repeat across page breaks; cell insets keep text off borders.</li>\n<li>Clean data in the spreadsheet; it stays the single source of truth.</li>\n<li>Data Merge: fields in row 1, @ for image fields, preview longest records.</li>\n<li>Check merged page counts against record counts.</li>\n<li>Re-merge after data fixes instead of patching PDFs.</li>\n</ul>\n<p><strong>Watch out:</strong> Merging without previewing the longest record.</p>\n<p><strong>Self-check:</strong> Create cards.csv, build card-template.indd, merge 10 records, and export cards-merged.pdf.</p>\n"
};
