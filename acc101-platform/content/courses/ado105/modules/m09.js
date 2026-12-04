// ado105 - Module 9: Digital Publishing: Interactive PDF & EPUB
module.exports = {
  "number": 9,
  "slug": "digital-publishing",
  "title": "Digital Publishing: Interactive PDF & EPUB",
  "estTime": "3–4 hours",
  "objectives": [
    "Create hyperlinks and bookmarks for an interactive PDF.",
    "Export Adobe PDF (Interactive) and test links in a reader.",
    "Explain reflowable vs fixed-layout EPUB and choose correctly.",
    "Prepare text with styles and alt text for accessible digital output.",
    "Produce an interactive PDF and an EPUB from one document and test both."
  ],
  "sections": [
    {
      "heading": "Interactive PDF: Links That Work",
      "html": "<p>An interactive PDF keeps links, buttons, and bookmarks live. Create hyperlinks in the Hyperlinks panel (Window, then Interactive, then Hyperlinks) pointing to URLs, email addresses, or pages. Bookmarks from heading styles give readers a clickable outline. Export with Adobe PDF (Interactive) — the Print export discards interactivity.</p>\n<p>Test every link in a reader after export. Links that look right in InDesign can fail from typos in URLs or wrong destinations. Buttons (Buttons and Forms panel) add actions such as go-to-page navigation; keep button labels descriptive for accessibility.</p>\n"
    },
    {
      "heading": "EPUB: Reflowable vs Fixed Layout",
      "html": "<p>Reflowable EPUB lets text resize and reflow like a web page — right for novels and text-heavy books read on e-readers. Fixed-layout EPUB preserves exact page design — right for picture books and heavily designed pages, but text cannot resize. Choosing wrong makes books unreadable on small screens.</p>\n<p>Reflowable EPUB is built from styled text: paragraph styles map to headings and body, images anchor inline, and the TOC style becomes navigation. Print tricks — precise frame placement, page numbers, running headers — do not survive reflow and must be rethought, not copied.</p>\n"
    },
    {
      "heading": "Accessibility in Digital Files",
      "html": "<p>Accessible PDFs and EPUBs need real structure: heading styles in order, alt text describing images, meaningful link text (not click here), and reading order that matches visual order. InDesign's Articles panel and style export tags control much of this. Screen readers use structure, not appearance.</p>\n<p>Add alt text through Object, then Object Export Options. Check color contrast for text (dark text on light backgrounds reads best) and never use color alone to convey meaning. Accessibility is part of professional delivery, not an optional extra.</p>\n"
    },
    {
      "heading": "Publish Online and Its Limits",
      "html": "<p>Publish Online hosts an interactive version of a document on Adobe's servers with a shareable link. It preserves layout and interactivity well for portfolios and reviews, but the document lives on Adobe's hosting under your account — it is not a file you own or a substitute for print PDFs or EPUBs for stores.</p>\n<p>Choose output by destination: print PDF for printers, interactive PDF for emailed documents, EPUB for e-readers and bookstores, Publish Online for quick sharing. One InDesign document can feed all four, but each output needs its own checks.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Create hyperlinks and bookmarks for an interactive PDF.</li>\n<li>Export Adobe PDF (Interactive) and test links in a reader.</li>\n<li>Explain reflowable vs fixed-layout EPUB and choose correctly.</li>\n<li>Prepare text with styles and alt text for accessible digital output.</li>\n<li>Produce an interactive PDF and an EPUB from one document and test both.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> Exporting Adobe PDF (Print) and wondering why links died. Interactivity needs the Interactive export.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Sending a fixed-layout EPUB for a text novel that must resize on e-readers.</div>\n<p><strong>Ready-to-Work link:</strong> If every link clicks correctly in your exported interactive PDF, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Interactive PDF",
      "def": "A PDF retaining hyperlinks, buttons, and bookmarks for screen reading."
    },
    {
      "term": "Hyperlink",
      "def": "A clickable link to a URL, email, page, or destination."
    },
    {
      "term": "Bookmark",
      "def": "A clickable outline entry in a PDF, often generated from heading styles."
    },
    {
      "term": "Button",
      "def": "An interactive element performing an action such as go-to-page."
    },
    {
      "term": "Reflowable EPUB",
      "def": "An ebook whose text resizes and reflows to fit the reader's screen."
    },
    {
      "term": "Fixed-layout EPUB",
      "def": "An ebook preserving exact page design; text cannot resize."
    },
    {
      "term": "Alt text",
      "def": "A text description of an image for screen readers and accessibility."
    },
    {
      "term": "Reading order",
      "def": "The sequence screen readers follow through a page's content."
    },
    {
      "term": "Publish Online",
      "def": "Adobe hosting that shares an interactive document by link."
    },
    {
      "term": "Export tags",
      "def": "Style settings mapping InDesign styles to digital structure (headings, paragraphs)."
    },
    {
      "term": "Destination",
      "def": "A named target location that hyperlinks can jump to."
    },
    {
      "term": "Contrast",
      "def": "The lightness difference between text and background; higher is more readable."
    }
  ],
  "video": {
    "title": "How to create an interactive PDF in Adobe InDesign | InDesign Tutorials for Beginners",
    "embedUrl": "https://www.youtube.com/embed/ULnumMVISgo",
    "note": "Creating an interactive PDF in InDesign. Add links to your report and test them in a reader after export.",
    "more": [
      {
        "title": "How To Create a Fixed Layout Ebook with Adobe InDesign CC",
        "embedUrl": "https://www.youtube.com/embed/KXLFbBOUZLA",
        "url": "https://www.youtube.com/watch?v=KXLFbBOUZLA",
        "note": "Fixed-layout ebooks from InDesign with Terry White."
      },
      {
        "title": "GCM802 • Tutorial 1 • ePub from InDesign",
        "embedUrl": "https://www.youtube.com/embed/KlD26CS1jr8",
        "url": "https://www.youtube.com/watch?v=KlD26CS1jr8",
        "note": "A reflowable ePub tutorial from a college course."
      },
      {
        "title": "How to create a digitally fillable PDF in InDesign || Perfect for Worksheets, Forms, Contracts",
        "embedUrl": "https://www.youtube.com/embed/G2MunphyhkI",
        "url": "https://www.youtube.com/watch?v=G2MunphyhkI",
        "note": "Fillable PDF forms — buttons and fields in practice."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open report.indd. Add a hyperlink from one TOC entry (or a text phrase) to a real URL and another to a page in the document using the Hyperlinks panel.</p>",
      "solution": "<p><strong>Rubric:</strong> Both hyperlinks exist with correct destinations; link text describes where each link goes (no bare click here).</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Export <em>report-interactive.pdf</em> using Adobe PDF (Interactive) with bookmarks from heading styles. Open it in a PDF reader and click every link.</p>",
      "solution": "<p><strong>Rubric:</strong> All links work; the reader's bookmark outline lists your headings and jumps correctly. Fix and re-export any dead link.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Add alt text to one image (Object &gt; Object Export Options) describing what the image shows. Confirm heading styles run in order (H1 before H2).</p>",
      "solution": "<p><strong>Rubric:</strong> The image carries meaningful alt text; heading order is logical with no skipped levels.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Export the report as EPUB (Reflowable). Open it in an ebook reader app and resize the text larger.</p>",
      "solution": "<p><strong>Rubric:</strong> Text reflows without overlapping; headings and TOC navigation work; images appear inline near their text.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Export the same report as EPUB (Fixed Layout) and compare the two ebooks side by side.</p>",
      "solution": "<p><strong>Rubric:</strong> You can state which format suits this report and why, based on text resizing and layout preservation you observed.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Write a delivery note listing which file goes where: print PDF, interactive PDF, EPUB. Save it as <em>delivery-note.txt</em> in your practice folder.</p>",
      "solution": "<p><strong>Rubric:</strong> The note names each file, its destination, and one check you performed on it. Self-check the files against this rubric; the app cannot grade them.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Links work in InDesign but are dead in the exported PDF. The likely cause is:",
      "choices": [
        "Export used Adobe PDF (Print) instead of Adobe PDF (Interactive)",
        "The PDF is too large",
        "Fonts are missing",
        "Bleed is on"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Print export discards interactivity. (b), (c), and (d) do not kill links."
    },
    {
      "q": "A text-heavy novel for e-readers should be:",
      "choices": [
        "Fixed-layout EPUB",
        "Print PDF",
        "Reflowable EPUB so text resizes to the screen",
        "Publish Online only"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Reflowable text adapts to screen and reader settings. (a) locks layout. (b) and (d) are wrong destinations for e-readers."
    },
    {
      "q": "Alt text exists so that:",
      "choices": [
        "Images print sharper",
        "Screen readers can describe images to readers who cannot see them",
        "Files are smaller",
        "Links work"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Alt text is accessibility structure. (a), (c), and (d) are unrelated."
    },
    {
      "q": "Meaningful link text matters because:",
      "choices": [
        "It looks professional only",
        "It embeds fonts",
        "It adds bleed",
        "Screen-reader users navigate by link text; click here says nothing"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Descriptive links are navigable out of context. (a) understates the accessibility need. (b) and (c) are unrelated."
    },
    {
      "q": "Publish Online is best described as:",
      "choices": [
        "A print-ready file",
        "An EPUB store",
        "Adobe-hosted sharing by link, not a file you own",
        "A backup service"
      ],
      "answer": 2,
      "explanation": "Correct: (c). It hosts an interactive version under your account. (a), (b), and (d) misdescribe it."
    },
    {
      "q": "Reflowable EPUB navigation comes from:",
      "choices": [
        "Heading styles mapped through the TOC style",
        "Page numbers",
        "Crop marks",
        "Spot colors"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Styled headings become ebook navigation. (b) does not exist in reflow. (c) and (d) are print features."
    },
    {
      "q": "Heading order H1 then H3 (skipping H2) harms:",
      "choices": [
        "Print quality",
        "File size",
        "Bleed",
        "Accessibility structure for screen readers"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Skipped levels break document outline logic. (a), (b), and (c) are unaffected."
    },
    {
      "q": "One InDesign document feeding print, interactive PDF, and EPUB requires:",
      "choices": [
        "No extra work",
        "Separate export settings and checks for each output",
        "Three subscriptions",
        "Outlining all text"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Each destination has its own settings and failure modes. (a) invites errors. (c) is false. (d) destroys text structure."
    }
  ],
  "studyGuide": "\n<h3>Module 9 — Digital Publishing: Quick Reference</h3>\n<p><strong>Core idea:</strong> Interactive exports keep links live; reflowable EPUB resizes; structure makes files accessible.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Adobe PDF (Interactive) preserves links, buttons, bookmarks; Print export does not.</li>\n<li>Test every link in a reader after export.</li>\n<li>Reflowable EPUB for text books; fixed layout for designed pages.</li>\n<li>Alt text, heading order, and descriptive links are professional requirements.</li>\n<li>Publish Online shares by link but is not a deliverable file.</li>\n</ul>\n<p><strong>Watch out:</strong> Exporting Print PDF for an interactive job.</p>\n<p><strong>Self-check:</strong> Produce report-interactive.pdf with working links and a reflowable EPUB that resizes cleanly.</p>\n"
};
