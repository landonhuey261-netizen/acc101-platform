// ado114 - Module 3: Edit PDFs: Text, Images, Links, Headers & Bookmarks
module.exports = {
  "number": 3,
  "slug": "edit-pdfs",
  "title": "Edit PDFs: Text, Images, Links, Headers & Bookmarks",
  "estTime": "3–4 hours",
  "objectives": [
    "Edit PDF text while keeping layout and fonts intact.",
    "Replace an image and resize it cleanly.",
    "Add and test a clickable link.",
    "Add headers, footers, and page numbers.",
    "Know when to go back to the source file instead of editing the PDF."
  ],
  "sections": [
    {
      "heading": "Editing Text in Place",
      "html": "<p>Acrobat's Edit tool recognizes text blocks and lets you type corrections directly in the PDF. Short fixes such as dates and prices work well; rewriting paragraphs fights the fixed layout, because PDF text does not reflow like a word processor.</p>\n<p>When a change is large, edit the source document and create a fresh PDF.</p>\n"
    },
    {
      "heading": "Fonts Decide What You Can Change",
      "html": "<p>A PDF may embed a font for display without giving you the full font to type with. Then Acrobat can change color or size but not add new letters in that font.</p>\n<p>Substituting a similar font is fine for a date fix and wrong for a logo, so judge each edit by how visible the change is.</p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Embedded fonts may limit which letters you can add.</div></p>\n"
    },
    {
      "heading": "Images, Links, and Headers",
      "html": "<p>Replacing an image keeps its frame, so the layout survives while the picture updates. Links turn words or areas into clickable paths to web pages or places in the document, and every link must be tested after adding it.</p>\n<p>Headers and footers repeat text such as dates and page numbers on every page, which keeps printed packets in order.</p>\n"
    },
    {
      "heading": "Bookmarks and Backgrounds",
      "html": "<p>Bookmarks can be added, renamed, and nested so long documents stay navigable after edits. Watermarks and backgrounds mark drafts or add branding, but they sit behind or above content and can hurt readability if overdone.</p>\n<p>Edit, save a copy, and compare against the original before replacing it.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong><ul><li>PDF text does not reflow; big rewrites belong in the source file.</li><li>Embedded fonts may limit which letters you can add.</li><li>Test every link after adding it.</li><li>Save an edited copy and compare before replacing the original.</li></ul></p>\n<p><strong>Common mistake:</strong> Rewrite a full page inside the PDF until the layout breaks.</p>\n<p><strong>Common mistake:</strong> Add links and never click them.</p>\n<p><strong>Common mistake:</strong> Edit the only copy of a file with no backup.</p>\n<p><strong>Ready check:</strong> Open Adobe Acrobat Pro, finish the corrected one-page flyer, export flyer-corrected.pdf, and judge it against this module's rubric. This app cannot grade your file, so your honest check is the grade that matters.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Edit tool",
      "def": "The Acrobat tool that changes text and images inside a PDF."
    },
    {
      "term": "Text block",
      "def": "A chunk of text Acrobat recognizes as one editable unit."
    },
    {
      "term": "Reflow",
      "def": "Text rearranging itself to fit new space, which PDFs do not do freely."
    },
    {
      "term": "Embedded font",
      "def": "Font data stored in a PDF so text displays correctly."
    },
    {
      "term": "Replace image",
      "def": "Swapping a picture while keeping its frame and position."
    },
    {
      "term": "Link",
      "def": "A clickable area that opens a web page or jumps within the document."
    },
    {
      "term": "Header",
      "def": "Repeated text at the top of pages, such as a title or date."
    },
    {
      "term": "Footer",
      "def": "Repeated text at the bottom of pages, often page numbers."
    },
    {
      "term": "Watermark",
      "def": "Faint text or image behind content, often marking a draft."
    },
    {
      "term": "Source file",
      "def": "The original editable document a PDF came from."
    },
    {
      "term": "Bookmark",
      "def": "A clickable outline entry for jumping to a section."
    },
    {
      "term": "Backup",
      "def": "A spare copy kept so edits cannot destroy the only version."
    }
  ],
  "video": {
    "title": "How to Use Adobe Acrobat in 2025 – Edit PDFs, Use AI Assistant, and More!",
    "embedUrl": "https://www.youtube.com/embed/sd7FIwMiP-4",
    "note": "Watch the edit-without-converting walkthrough, then the full tutorial's editing chapters.",
    "more": [
      {
        "title": "PDF bearbeiten ohne Umwandeln: Text, Bilder & Seiten ändern | Adobe DE",
        "url": "https://www.youtube.com/watch?v=1c-lbV3UdSs"
      },
      {
        "title": "Acrobat Pro DC Tutorial",
        "url": "https://www.youtube.com/watch?v=77GKGa-I-FY"
      },
      {
        "title": "PdfCraft vs Adobe Acrobat: 10 Real PDF Jobs. It Scored 9.5/10",
        "url": "https://www.youtube.com/watch?v=ELmmosIsNdI"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Acrobat Pro. Open a one-page PDF you own in Acrobat Pro and choose the Edit tool. Save your work and note the file name you used. Self-check rubric: edit pdf text while keeping layout and fonts intact; replace an image and resize it cleanly; add and test a clickable link; add headers, footers, and page numbers; know when to go back to the source file instead of editing the pdf.</p>",
      "solution": "<p><strong>Expected result:</strong> The app is open with a correctly named starting file for the corrected one-page flyer. <strong>Self-check:</strong> Edit PDF text while keeping layout and fonts intact. This app cannot grade your file; judge it against the rubric honestly.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> In Adobe Acrobat Pro, correct a date and a price in the PDF text without breaking the layout. Keep the original recoverable (layers, a master copy, or unedited code) while you work. Self-check rubric: edit pdf text while keeping layout and fonts intact; replace an image and resize it cleanly; add and test a clickable link; add headers, footers, and page numbers; know when to go back to the source file instead of editing the pdf.</p>",
      "solution": "<p><strong>Expected result:</strong> PDF text does not reflow; big rewrites belong in the source file. <strong>Self-check:</strong> Replace an image and resize it cleanly. Compare your file against this point before moving on.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> In Adobe Acrobat Pro, replace one image, add a working link, and add a header with the date. Self-check rubric: edit pdf text while keeping layout and fonts intact; replace an image and resize it cleanly; add and test a clickable link; add headers, footers, and page numbers; know when to go back to the source file instead of editing the pdf.</p>",
      "solution": "<p><strong>Expected result:</strong> Test every link after adding it. <strong>Self-check:</strong> Add and test a clickable link. Fix the weakest rubric point now, while the file is open.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> In Adobe Acrobat Pro, run the safety, rights, or accessibility pass for this module: Do not alter a signed document; create a corrected version and have it signed again through the proper process. Apply that call to your corrected one-page flyer and note what you changed. Self-check rubric: edit pdf text while keeping layout and fonts intact; replace an image and resize it cleanly; add and test a clickable link; add headers, footers, and page numbers; know when to go back to the source file instead of editing the pdf.</p>",
      "solution": "<p><strong>Expected result:</strong> Editing signed documents destroys trust and can be fraud. Corrections need a new version and new signatures. <strong>Self-check:</strong> Add headers, footers, and page numbers. A file that fails this pass is not finished, however good it looks.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Export or save your finished work as flyer-corrected.pdf from Adobe Acrobat Pro. Open or preview the exported file outside the editing view (in a browser, viewer, or player as fits) and confirm it matches your work. Self-check rubric: edit pdf text while keeping layout and fonts intact; replace an image and resize it cleanly; add and test a clickable link; add headers, footers, and page numbers; know when to go back to the source file instead of editing the pdf.</p>",
      "solution": "<p><strong>Expected result:</strong> flyer-corrected.pdf exists, opens correctly, and shows the finished corrected one-page flyer. <strong>Self-check:</strong> Know when to go back to the source file instead of editing the PDF. An export is proven by opening the exported file itself.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Grade your own flyer-corrected.pdf against the rubric point by point. Fix the single weakest point in Adobe Acrobat Pro, re-export, and write three sentences naming what you fixed and what you would improve next time. Self-check rubric: edit pdf text while keeping layout and fonts intact; replace an image and resize it cleanly; add and test a clickable link; add headers, footers, and page numbers; know when to go back to the source file instead of editing the pdf.</p>",
      "solution": "<p><strong>Expected result:</strong> A re-exported flyer-corrected.pdf with the weakest rubric point fixed, plus an honest three-sentence reflection. <strong>Self-check:</strong> Save an edited copy and compare before replacing the original. This app cannot grade creative files; your rubric judgment is the real assessment.</p>"
    }
  ],
  "quiz": [
    {
      "q": "While building your corrected one-page flyer, you meet the term “Edit tool”. What does it mean?",
      "choices": [
        "A chunk of text Acrobat recognizes as one editable unit.",
        "Text rearranging itself to fit new space, which PDFs do not do freely.",
        "Font data stored in a PDF so text displays correctly.",
        "The Acrobat tool that changes text and images inside a PDF."
      ],
      "answer": 3,
      "explanation": "Correct: (d). Edit tool means: The Acrobat tool that changes text and images inside a PDF. The other choices are the definitions of Text block, Reflow, Embedded font, not of Edit tool."
    },
    {
      "q": "Which term means: Font data stored in a PDF so text displays correctly.",
      "choices": [
        "Embedded font",
        "Replace image",
        "Link",
        "Header"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Embedded font is the term for: Font data stored in a PDF so text displays correctly. The other choices name different ideas from this module."
    },
    {
      "q": "In Adobe Acrobat Pro, what does “Link” mean?",
      "choices": [
        "Repeated text at the top of pages, such as a title or date.",
        "A clickable area that opens a web page or jumps within the document.",
        "Repeated text at the bottom of pages, often page numbers.",
        "Faint text or image behind content, often marking a draft."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Link means: A clickable area that opens a web page or jumps within the document. The other choices are the definitions of Header, Footer, Watermark, not of Link."
    },
    {
      "q": "Which of the following is TRUE about Watermark in your corrected one-page flyer?",
      "choices": [
        "The original editable document a PDF came from.",
        "A clickable outline entry for jumping to a section.",
        "Faint text or image behind content, often marking a draft.",
        "A spare copy kept so edits cannot destroy the only version."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Watermark: Faint text or image behind content, often marking a draft. The other choices describe Source file, Bookmark, Backup."
    },
    {
      "q": "During your corrected one-page flyer, you reach the step about fonts decide what you can change. Which action is correct?",
      "choices": [
        "Embedded fonts may limit which letters you can add.",
        "Rewrite a full page inside the PDF until the layout breaks.",
        "Add links and never click them.",
        "Edit the only copy of a file with no backup."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Embedded fonts may limit which letters you can add. Each other choice repeats a common mistake from this module's recap."
    },
    {
      "q": "You are asked to change a date on a signed agreement PDF. What is the safe call?",
      "choices": [
        "Change the date because Acrobat makes it easy.",
        "Do not alter a signed document; create a corrected version and have it signed again through the proper process.",
        "Change it and keep the old signature image.",
        "Change it if both sides probably agree."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Editing signed documents destroys trust and can be fraud. Corrections need a new version and new signatures. The other choices put convenience ahead of safety, rights, or accessibility."
    },
    {
      "q": "Which term means: A clickable outline entry for jumping to a section.",
      "choices": [
        "Backup",
        "Edit tool",
        "Bookmark",
        "Text block"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Bookmark is the term for: A clickable outline entry for jumping to a section. The other choices name different ideas from this module."
    },
    {
      "q": "Before exporting your flyer-corrected.pdf for the corrected one-page flyer, which final habit does this module require?",
      "choices": [
        "Rewrite a full page inside the PDF until the layout breaks.",
        "Add links and never click them.",
        "Edit the only copy of a file with no backup.",
        "Save an edited copy and compare before replacing the original."
      ],
      "answer": 3,
      "explanation": "Correct: (d). Save an edited copy and compare before replacing the original. Each other choice repeats a common mistake from this module's recap."
    }
  ],
  "studyGuide": "\n<h3>Module 3 — Edit PDFs: Text, Images, Links, Headers & Bookmarks: Quick Reference</h3>\n<p><strong>Core idea:</strong> Edit PDF text while keeping layout and fonts intact.</p>\n<p><strong>Key terms:</strong> Edit tool · Text block · Reflow · Embedded font · Replace image · Link · Header · Footer.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>PDF text does not reflow; big rewrites belong in the source file.</li>\n<li>Embedded fonts may limit which letters you can add.</li>\n<li>Test every link after adding it.</li>\n<li>Save an edited copy and compare before replacing the original.</li>\n</ul>\n<p><strong>Hands-on:</strong> Open Adobe Acrobat Pro, finish the corrected one-page flyer, and export flyer-corrected.pdf. This app cannot grade your file, so judge it against the assignment rubric.</p>\n<p><strong>Watch out:</strong> Rewrite a full page inside the PDF until the layout breaks.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
