// ado105 - Module 3: Grids and Parent Pages
module.exports = {
  "number": 3,
  "slug": "grids-and-parent-pages",
  "title": "Grids and Parent Pages",
  "estTime": "3–4 hours",
  "objectives": [
    "Set margins, columns, and gutters that create a clear layout grid.",
    "Build parent pages with page numbers, headers, and repeating elements.",
    "Align body text to a baseline grid for even lines across columns.",
    "Apply, override, and detach parent-page items correctly.",
    "Build a four-page booklet skeleton and export a PDF proof."
  ],
  "sections": [
    {
      "heading": "Margins, Columns, and Gutters",
      "html": "<p>Margins define the live area of the page; columns divide it; gutters are the spaces between columns. A grid built from these guides makes every page feel related: text blocks start and end on the same lines, and images align instead of floating. Layouts without grids look accidental even when each element is fine alone.</p>\n<p>Choose column counts for the content: one column for essays, two or three for magazines and brochures. Wider gutters give a calmer page; narrow gutters fit more text but risk columns visually merging. Set margins generously — crowded edges are the most common beginner layout flaw.</p>\n<p><div class=\"callout\"><strong>Key idea:</strong> The grid is invisible structure. Readers feel it as order even if they never see the guides.</div></p>\n"
    },
    {
      "heading": "Parent Pages: Design Once, Repeat Everywhere",
      "html": "<p>A parent page (formerly master page) holds items that repeat: page numbers, running headers, background bars, logos. Apply a parent to document pages and its items appear on each one. Edit the parent and every applied page updates. One document can have several parents — for example one for chapter openers and one for regular pages.</p>\n<p>Page numbers on parents use a special marker: Type, then Insert Special Character, then Markers, then Current Page Number. The marker shows the real number on each page automatically. Typing literal numbers on each page breaks the moment pages are added or reordered.</p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Never type page numbers by hand. Put the page-number marker on the parent page.</div></p>\n"
    },
    {
      "heading": "The Baseline Grid",
      "html": "<p>A baseline grid is a set of evenly spaced horizontal lines matching your body-text leading. When paragraphs align to it, lines in neighboring columns line up across the page, giving a calm, professional texture. Set the grid increment to your body leading (for example 14 pt) in Preferences, then Grids.</p>\n<p>Align body styles to the baseline grid, but keep headlines free — forcing display type onto the grid creates awkward gaps. If body lines drift off the grid after a headline, the headline's spacing is usually the cause; adjust its space after to a multiple of the grid increment.</p>\n"
    },
    {
      "heading": "Overriding Parent Items",
      "html": "<p>Parent items are locked on document pages by default. To change one on a single page, Command/Ctrl + Shift + click it to override it, then edit. The item stays linked to the parent for other attributes, but your override wins for what you changed. Detaching removes the link entirely — use it rarely.</p>\n<p>Overrides are for exceptions: one page with a different header, one folio hidden on a chapter opener. If you override the same item on most pages, the parent design is wrong — fix the parent instead. Consistency comes from parents; overrides are seasoning, not the meal.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Set margins, columns, and gutters that create a clear layout grid.</li>\n<li>Build parent pages with page numbers, headers, and repeating elements.</li>\n<li>Align body text to a baseline grid for even lines across columns.</li>\n<li>Apply, override, and detach parent-page items correctly.</li>\n<li>Build a four-page booklet skeleton and export a PDF proof.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> Typing page numbers manually on each page. Use the Current Page Number marker on the parent.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Overriding parent items on every page instead of fixing the parent design.</div>\n<p><strong>Ready-to-Work link:</strong> If adding a page gives it correct numbers and headers automatically, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Grid",
      "def": "The system of margins, columns, and guides that structures a layout."
    },
    {
      "term": "Column",
      "def": "A vertical division of the live area holding text or images."
    },
    {
      "term": "Gutter",
      "def": "The space between columns."
    },
    {
      "term": "Parent page",
      "def": "A template page whose items repeat on applied document pages."
    },
    {
      "term": "Folio",
      "def": "The page number and running header area of a page."
    },
    {
      "term": "Page-number marker",
      "def": "A special character that displays each page's real number automatically."
    },
    {
      "term": "Baseline grid",
      "def": "Evenly spaced horizontal guides matching body leading, used to align text lines."
    },
    {
      "term": "Leading",
      "def": "Line spacing; the baseline grid increment normally equals body leading."
    },
    {
      "term": "Override",
      "def": "Releasing a parent item on one page (Cmd/Ctrl+Shift+click) to edit it there."
    },
    {
      "term": "Running header",
      "def": "Repeated text at the top of pages, such as a section title."
    },
    {
      "term": "Live area",
      "def": "The page area inside the margins where content normally sits."
    },
    {
      "term": "Spread",
      "def": "Two facing pages viewed together."
    }
  ],
  "video": {
    "title": "Architecture Portfolio and Indesign Tutorial for Beginners",
    "embedUrl": "https://www.youtube.com/embed/raCSAZB-678",
    "note": "A portfolio project that sets up master (parent) pages, a baseline grid, and automatic page numbering. Build your booklet skeleton alongside it.",
    "more": [
      {
        "title": "Understanding Layout Grids in Design | Grid Basics for Beginners",
        "embedUrl": "https://www.youtube.com/embed/ozH6lY5Ye1I",
        "url": "https://www.youtube.com/watch?v=ozH6lY5Ye1I",
        "note": "Grid basics explained visually — why columns and gutters create order."
      },
      {
        "title": "Grids & Layout: thefutur.com/course/grids-and-layout",
        "embedUrl": "https://www.youtube.com/embed/UXL_O3pauhw",
        "url": "https://www.youtube.com/watch?v=UXL_O3pauhw",
        "note": "The Futur's grids and layout course segment on using grids in practice."
      },
      {
        "title": "How Does The Grid System Work?",
        "embedUrl": "https://www.youtube.com/embed/3FZIsShcU08",
        "url": "https://www.youtube.com/watch?v=3FZIsShcU08",
        "note": "How grid systems work across design, useful before setting your columns."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open InDesign and create a 4-page facing-pages document (Letter/A4, margins 0.75 in, 2 columns, gutter 0.25 in, bleed 0.125 in). Save as <em>booklet.indd</em>.</p>",
      "solution": "<p><strong>Rubric:</strong> Four pages in spreads; column guides visible; margins even. Layout > Margins and Columns shows 2 columns with a 0.25 in gutter.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> On the A-Parent page, add a page-number marker at the bottom outside corner and a running header reading <em>Practice Booklet</em> at the top. Apply the parent to all pages.</p>",
      "solution": "<p><strong>Rubric:</strong> Every page shows its correct number (1–4) and the header; numbers came from the marker, not typed text. Add a page temporarily: it must number itself correctly.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Set the baseline grid increment to 14 pt (Preferences > Grids) and set your Body style to align to the baseline grid. Add body text to pages 2 and 3 in both columns.</p>",
      "solution": "<p><strong>Rubric:</strong> Text lines in the left and right columns line up horizontally across the gutter. Show the baseline grid (View > Grids & Guides) to verify.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Override the running header on page 1 only (Cmd/Ctrl+Shift+click) and change it to <em>Cover</em>. Leave other pages untouched.</p>",
      "solution": "<p><strong>Rubric:</strong> Page 1 header reads Cover; pages 2–4 still read Practice Booklet; editing the parent header later still updates pages 2–4.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Add a headline and one placed image on page 2, aligned to the column guides. Export <em>booklet-proof.pdf</em> (High Quality Print) and inspect all four pages.</p>",
      "solution": "<p><strong>Rubric:</strong> Headline and image edges align with column guides; page numbers correct; no overset text. Judge the PDF yourself against this rubric — the app cannot grade layout files.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Insert a new page after page 2. Check numbering and headers, then delete the extra page.</p>",
      "solution": "<p><strong>Rubric:</strong> After insertion, numbers ran 1–5 correctly with no hand edits; after deletion they returned to 1–4. This proves the parent system works.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Page numbers that stay correct when pages are added come from:",
      "choices": [
        "The Current Page Number marker placed on a parent page",
        "Typing each number carefully",
        "A text frame copied to each page",
        "The PDF export"
      ],
      "answer": 0,
      "explanation": "Correct: (a). The marker displays each page's real number automatically. (b) and (c) break when pages move. (d) is wrong: export only renders what the document holds."
    },
    {
      "q": "A baseline grid works when its increment equals:",
      "choices": [
        "The page height",
        "The margin size",
        "Body-text leading",
        "The headline size"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Matching leading makes text lines sit on grid lines. (a), (b), and (d) do not govern line positions."
    },
    {
      "q": "To edit a parent item on one page only, you:",
      "choices": [
        "Delete the parent",
        "Cmd/Ctrl+Shift+click the item to override it",
        "Edit the parent page",
        "Retype the item"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Overriding releases that instance for local editing. (a) destroys the system. (c) changes every page. (d) duplicates content and breaks the link."
    },
    {
      "q": "The gutter is:",
      "choices": [
        "The margin at the page edge",
        "The page number area",
        "The bleed area",
        "The space between columns"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Gutters separate columns. (a) is the margin. (b) is the folio. (c) is bleed beyond trim."
    },
    {
      "q": "You override the same header on nine of ten pages. The right fix is:",
      "choices": [
        "Keep overriding; it works",
        "Delete the header",
        "Redesign the parent page so the common case is automatic",
        "Add more parents"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Repeated overrides signal a wrong parent design. (a) keeps fragile manual work. (b) removes needed furniture. (d) multiplies complexity without fixing the cause."
    },
    {
      "q": "Headlines are usually kept off the baseline grid because:",
      "choices": [
        "Forcing display type to the grid creates awkward gaps",
        "Headlines cannot align",
        "The grid is only for images",
        "Headlines print lighter"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Display sizes rarely match grid multiples. (b) is wrong: they can align but often should not. (c) and (d) are false."
    },
    {
      "q": "A layout feels messy although each element looks fine alone. The likely missing structure is:",
      "choices": [
        "More colors",
        "Bigger fonts",
        "More pages",
        "A grid of margins and columns that elements align to"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Shared alignment creates order. (a), (b), and (c) do not create alignment."
    },
    {
      "q": "Facing pages with an outside-corner folio means page numbers sit:",
      "choices": [
        "At the spine",
        "At the outer edge of each page (left on left pages, right on right pages)",
        "In the center",
        "Only on right pages"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Outside folios sit at the fore-edge where readers flip pages. (a) hides numbers in the binding. (c) and (d) describe other placements."
    }
  ],
  "studyGuide": "\n<h3>Module 3 — Grids and Parent Pages: Quick Reference</h3>\n<p><strong>Core idea:</strong> Grids align content; parents repeat furniture; markers number pages automatically.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Margins + columns + gutters form the grid; align elements to guides.</li>\n<li>Parent pages hold folios and headers; edit once, update everywhere.</li>\n<li>Page-number marker (Type > Insert Special Character > Markers) numbers automatically.</li>\n<li>Baseline grid increment = body leading; align body text, free the headlines.</li>\n<li>Override sparingly (Cmd/Ctrl+Shift+click); repeated overrides mean fix the parent.</li>\n</ul>\n<p><strong>Watch out:</strong> Typing page numbers by hand, which breaks when pages move.</p>\n<p><strong>Self-check:</strong> Build booklet.indd: 4 pages, parent folios, baseline-aligned columns, exported booklet-proof.pdf.</p>\n"
};
