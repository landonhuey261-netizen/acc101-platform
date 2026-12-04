// ado114 - Module 9: Accessibility I: Tags, Reading Order, Alt Text & the Checker
module.exports = {
  "number": 9,
  "slug": "accessibility-tags",
  "title": "Accessibility I: Tags, Reading Order, Alt Text & the Checker",
  "estTime": "4–5 hours",
  "objectives": [
    "Explain what makes a PDF accessible to screen reader users.",
    "Set document title and language correctly.",
    "Tag headings, paragraphs, and lists in reading order.",
    "Write alt text that conveys an image's purpose.",
    "Run the Accessibility Checker and fix what it reports."
  ],
  "sections": [
    {
      "heading": "Accessibility Means the Document Speaks",
      "html": "<p>A screen reader reads a PDF aloud in tag order, not visual order. Tags label headings, paragraphs, lists, and images so the spoken document makes sense.</p>\n<p>A PDF with no tags is a picture of a document: sighted readers manage, blind readers get silence or gibberish.</p>\n"
    },
    {
      "heading": "Title, Language, and Headings",
      "html": "<p>Every accessible PDF needs a document title, because screen readers announce it first, and a set language, because pronunciation depends on it. Headings must be tagged as headings in a sensible order, not just made big and bold.</p>\n<p>Visual styling without tags is decoration that assistive technology cannot see.</p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Set title and language; tag headings as headings.</div></p>\n"
    },
    {
      "heading": "Reading Order and Alt Text",
      "html": "<p>Reading order is the sequence tags are spoken, and multi-column layouts often scramble it. Alt text describes an image's purpose in words: “Bar chart showing sales rising each quarter” helps; “image123” does not.</p>\n<p>Decorative images get marked as artifacts so screen readers skip them.</p>\n"
    },
    {
      "heading": "The Checker Finds, You Fix",
      "html": "<p>Acrobat's Accessibility Checker reports missing titles, untagged content, and images without alt text. The checker finds problems; it does not fix judgment calls such as whether alt text is actually useful.</p>\n<p>Fix every error, re-run the checker, and read the tag order yourself before calling the document accessible.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong><ul><li>Screen readers speak tags in reading order, not visual order.</li><li>Set title and language; tag headings as headings.</li><li>Alt text conveys purpose; decorative images become artifacts.</li><li>The checker finds errors, but usefulness is your judgment.</li></ul></p>\n<p><strong>Common mistake:</strong> Make headings big and bold without heading tags.</p>\n<p><strong>Common mistake:</strong> Write alt text that repeats the file name.</p>\n<p><strong>Common mistake:</strong> Run the checker once and ignore its report.</p>\n<p><strong>Ready check:</strong> Open Adobe Acrobat Pro, finish the accessible one-page document, export document-accessible.pdf, and judge it against this module's rubric. This app cannot grade your file, so your honest check is the grade that matters.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Accessibility",
      "def": "Designing documents so people with disabilities can use them."
    },
    {
      "term": "Tag",
      "def": "A label identifying content type, such as heading or paragraph, for assistive technology."
    },
    {
      "term": "Reading order",
      "def": "The sequence in which a screen reader speaks tagged content."
    },
    {
      "term": "Alt text",
      "def": "A written description conveying an image's purpose."
    },
    {
      "term": "Screen reader",
      "def": "Software that speaks document content aloud for blind users."
    },
    {
      "term": "Document title",
      "def": "The title metadata announced first by screen readers."
    },
    {
      "term": "Language setting",
      "def": "The document's declared language, guiding pronunciation."
    },
    {
      "term": "Artifact",
      "def": "Content marked decorative so screen readers skip it."
    },
    {
      "term": "Accessibility Checker",
      "def": "Acrobat's tool that reports accessibility problems."
    },
    {
      "term": "Heading tag",
      "def": "A tag marking text as a heading level for navigation."
    },
    {
      "term": "Tagged PDF",
      "def": "A PDF whose content carries structure tags."
    },
    {
      "term": "Assistive technology",
      "def": "Tools such as screen readers that help people use documents."
    }
  ],
  "video": {
    "title": "Creating Accessible PDFs with Adobe Acrobat Pro DC",
    "embedUrl": "https://www.youtube.com/embed/ndNuOHeA4CI",
    "note": "Watch the creating-accessible-PDFs session, then run the checker on your own document.",
    "more": [
      {
        "title": "Make Accessible Wizard Tutorial for Adobe Acrobat Pro",
        "url": "https://www.youtube.com/watch?v=SHCaYv0p4sQ"
      },
      {
        "title": "PDF Remediation Basics",
        "url": "https://www.youtube.com/watch?v=ZPRhqbcd6Wo"
      },
      {
        "title": "Advanced PDF Accessibility with Adobe Acrobat Pro DC: Scanned Documents, Tables, and Lists",
        "url": "https://www.youtube.com/watch?v=BjWPNDZMd68"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Acrobat Pro. Open a one-page PDF you own in Acrobat Pro and run the Accessibility Checker. Save your work and note the file name you used. Self-check rubric: explain what makes a pdf accessible to screen reader users; set document title and language correctly; tag headings, paragraphs, and lists in reading order; write alt text that conveys an image's purpose; run the accessibility checker and fix what it reports.</p>",
      "solution": "<p><strong>Expected result:</strong> The app is open with a correctly named starting file for the accessible one-page document. <strong>Self-check:</strong> Explain what makes a PDF accessible to screen reader users. This app cannot grade your file; judge it against the rubric honestly.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> In Adobe Acrobat Pro, fix the document title, language, and heading tags the checker reports. Keep the original recoverable (layers, a master copy, or unedited code) while you work. Self-check rubric: explain what makes a pdf accessible to screen reader users; set document title and language correctly; tag headings, paragraphs, and lists in reading order; write alt text that conveys an image's purpose; run the accessibility checker and fix what it reports.</p>",
      "solution": "<p><strong>Expected result:</strong> Screen readers speak tags in reading order, not visual order. <strong>Self-check:</strong> Set document title and language correctly. Compare your file against this point before moving on.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> In Adobe Acrobat Pro, add alt text to one image and correct the reading order. Self-check rubric: explain what makes a pdf accessible to screen reader users; set document title and language correctly; tag headings, paragraphs, and lists in reading order; write alt text that conveys an image's purpose; run the accessibility checker and fix what it reports.</p>",
      "solution": "<p><strong>Expected result:</strong> Alt text conveys purpose; decorative images become artifacts. <strong>Self-check:</strong> Tag headings, paragraphs, and lists in reading order. Fix the weakest rubric point now, while the file is open.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> In Adobe Acrobat Pro, run the safety, rights, or accessibility pass for this module: Fix the reading order; a passing checker does not make a scrambled document accessible. Apply that call to your accessible one-page document and note what you changed. Self-check rubric: explain what makes a pdf accessible to screen reader users; set document title and language correctly; tag headings, paragraphs, and lists in reading order; write alt text that conveys an image's purpose; run the accessibility checker and fix what it reports.</p>",
      "solution": "<p><strong>Expected result:</strong> Accessibility is about the reading experience, not the checker score. Fix order so the spoken document makes sense. <strong>Self-check:</strong> Write alt text that conveys an image's purpose. A file that fails this pass is not finished, however good it looks.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Export or save your finished work as document-accessible.pdf from Adobe Acrobat Pro. Open or preview the exported file outside the editing view (in a browser, viewer, or player as fits) and confirm it matches your work. Self-check rubric: explain what makes a pdf accessible to screen reader users; set document title and language correctly; tag headings, paragraphs, and lists in reading order; write alt text that conveys an image's purpose; run the accessibility checker and fix what it reports.</p>",
      "solution": "<p><strong>Expected result:</strong> document-accessible.pdf exists, opens correctly, and shows the finished accessible one-page document. <strong>Self-check:</strong> Run the Accessibility Checker and fix what it reports. An export is proven by opening the exported file itself.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Grade your own document-accessible.pdf against the rubric point by point. Fix the single weakest point in Adobe Acrobat Pro, re-export, and write three sentences naming what you fixed and what you would improve next time. Self-check rubric: explain what makes a pdf accessible to screen reader users; set document title and language correctly; tag headings, paragraphs, and lists in reading order; write alt text that conveys an image's purpose; run the accessibility checker and fix what it reports.</p>",
      "solution": "<p><strong>Expected result:</strong> A re-exported document-accessible.pdf with the weakest rubric point fixed, plus an honest three-sentence reflection. <strong>Self-check:</strong> The checker finds errors, but usefulness is your judgment. This app cannot grade creative files; your rubric judgment is the real assessment.</p>"
    }
  ],
  "quiz": [
    {
      "q": "While building your accessible one-page document, you meet the term “Accessibility”. What does it mean?",
      "choices": [
        "A label identifying content type, such as heading or paragraph, for assistive technology.",
        "Designing documents so people with disabilities can use them.",
        "The sequence in which a screen reader speaks tagged content.",
        "A written description conveying an image's purpose."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Accessibility means: Designing documents so people with disabilities can use them. The other choices are the definitions of Tag, Reading order, Alt text, not of Accessibility."
    },
    {
      "q": "Which term means: A written description conveying an image's purpose.",
      "choices": [
        "Screen reader",
        "Document title",
        "Alt text",
        "Language setting"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Alt text is the term for: A written description conveying an image's purpose. The other choices name different ideas from this module."
    },
    {
      "q": "In Adobe Acrobat Pro, what does “Document title” mean?",
      "choices": [
        "The document's declared language, guiding pronunciation.",
        "Content marked decorative so screen readers skip it.",
        "Acrobat's tool that reports accessibility problems.",
        "The title metadata announced first by screen readers."
      ],
      "answer": 3,
      "explanation": "Correct: (d). Document title means: The title metadata announced first by screen readers. The other choices are the definitions of Language setting, Artifact, Accessibility Checker, not of Document title."
    },
    {
      "q": "Which of the following is TRUE about Accessibility Checker in your accessible one-page document?",
      "choices": [
        "Acrobat's tool that reports accessibility problems.",
        "A tag marking text as a heading level for navigation.",
        "A PDF whose content carries structure tags.",
        "Tools such as screen readers that help people use documents."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Accessibility Checker: Acrobat's tool that reports accessibility problems. The other choices describe Heading tag, Tagged PDF, Assistive technology."
    },
    {
      "q": "During your accessible one-page document, you reach the step about title, language, and headings. Which action is correct?",
      "choices": [
        "Make headings big and bold without heading tags.",
        "Write alt text that repeats the file name.",
        "Set title and language; tag headings as headings.",
        "Run the checker once and ignore its report."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Set title and language; tag headings as headings. Each other choice repeats a common mistake from this module's recap."
    },
    {
      "q": "Your PDF passes the checker but the reading order jumps from page bottom to top. What is the safe call?",
      "choices": [
        "Ship it because the checker passed.",
        "Ship it since most readers are sighted.",
        "Ship it and add a note apologizing.",
        "Fix the reading order; a passing checker does not make a scrambled document accessible."
      ],
      "answer": 3,
      "explanation": "Correct: (d). Accessibility is about the reading experience, not the checker score. Fix order so the spoken document makes sense. The other choices put convenience ahead of safety, rights, or accessibility."
    },
    {
      "q": "Which term means: A PDF whose content carries structure tags.",
      "choices": [
        "Tagged PDF",
        "Assistive technology",
        "Accessibility",
        "Tag"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Tagged PDF is the term for: A PDF whose content carries structure tags. The other choices name different ideas from this module."
    },
    {
      "q": "Before exporting your document-accessible.pdf for the accessible one-page document, which final habit does this module require?",
      "choices": [
        "Make headings big and bold without heading tags.",
        "The checker finds errors, but usefulness is your judgment.",
        "Write alt text that repeats the file name.",
        "Run the checker once and ignore its report."
      ],
      "answer": 1,
      "explanation": "Correct: (b). The checker finds errors, but usefulness is your judgment. Each other choice repeats a common mistake from this module's recap."
    }
  ],
  "studyGuide": "\n<h3>Module 9 — Accessibility I: Tags, Reading Order, Alt Text & the Checker: Quick Reference</h3>\n<p><strong>Core idea:</strong> Explain what makes a PDF accessible to screen reader users.</p>\n<p><strong>Key terms:</strong> Accessibility · Tag · Reading order · Alt text · Screen reader · Document title · Language setting · Artifact.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Screen readers speak tags in reading order, not visual order.</li>\n<li>Set title and language; tag headings as headings.</li>\n<li>Alt text conveys purpose; decorative images become artifacts.</li>\n<li>The checker finds errors, but usefulness is your judgment.</li>\n</ul>\n<p><strong>Hands-on:</strong> Open Adobe Acrobat Pro, finish the accessible one-page document, and export document-accessible.pdf. This app cannot grade your file, so judge it against the assignment rubric.</p>\n<p><strong>Watch out:</strong> Make headings big and bold without heading tags.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
