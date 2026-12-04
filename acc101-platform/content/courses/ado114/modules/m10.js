// ado114 - Module 10: Accessibility II: Accessible Forms, Tables, Lists & Scanned Docs
module.exports = {
  "number": 10,
  "slug": "accessibility-forms-tables",
  "title": "Accessibility II: Accessible Forms, Tables, Lists & Scanned Docs",
  "estTime": "4–5 hours",
  "objectives": [
    "Make form fields announce their purpose with tooltips and tags.",
    "Tag tables with header cells so data reads correctly.",
    "Tag lists as lists instead of loose lines.",
    "Make scanned documents accessible after OCR.",
    "Test a form with keyboard only and fix focus problems."
  ],
  "sections": [
    {
      "heading": "Forms Must Speak Their Questions",
      "html": "<p>A screen reader user meets a form field and needs to hear its question. Tooltips supply that spoken label, and form tags connect each field to its visible label in the tag tree.</p>\n<p>A field with no tooltip announces as an anonymous edit box, which is a question with no words.</p>\n"
    },
    {
      "heading": "Tables Need Headers",
      "html": "<p>Data tables read cell by cell, so header cells must be tagged as headers with their scope: row or column. Without header tags, a screen reader recites numbers with no idea what they mean.</p>\n<p>Layout tables that only position content should not be tagged as data tables at all.</p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Table header cells need header tags and scope.</div></p>\n"
    },
    {
      "heading": "Lists and Scanned Pages",
      "html": "<p>Lists need list tags so readers hear “list, three items” and can navigate them. Scanned documents start as pictures, so OCR plus tagging turns them into readable text; the scan quality lessons from earlier decide how much cleanup this takes.</p>\n<p>Tag first, then fix reading order, then check.</p>\n"
    },
    {
      "heading": "Keyboard Testing Catches What Checkers Miss",
      "html": "<p>Tab through the finished form without touching the mouse. Focus should move in visual order, every field should be reachable, and the focused field should be visible.</p>\n<p>If you cannot complete your own form by keyboard, neither can the people who depend on it.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong><ul><li>Tooltips and form tags make fields announce their questions.</li><li>Table header cells need header tags and scope.</li><li>Lists need list tags; scans need OCR plus tagging.</li><li>Keyboard-only testing catches focus problems checkers miss.</li></ul></p>\n<p><strong>Common mistake:</strong> Leave fields with no tooltips because labels look clear visually.</p>\n<p><strong>Common mistake:</strong> Tag a layout table as a data table.</p>\n<p><strong>Common mistake:</strong> Test the form only with a mouse.</p>\n<p><strong>Ready check:</strong> Open Adobe Acrobat Pro, finish the accessible fillable form, export form-accessible.pdf, and judge it against this module's rubric. This app cannot grade your file, so your honest check is the grade that matters.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Tooltip",
      "def": "Field text read aloud to explain what answer is expected."
    },
    {
      "term": "Form tag",
      "def": "A tag connecting a form field to its label in the tag tree."
    },
    {
      "term": "Header cell",
      "def": "A table cell tagged as a heading for its row or column."
    },
    {
      "term": "Scope",
      "def": "Whether a header cell labels its row, column, or both."
    },
    {
      "term": "List tag",
      "def": "A tag marking content as a list with items."
    },
    {
      "term": "Keyboard focus",
      "def": "The field or control currently ready to receive keyboard input."
    },
    {
      "term": "Tab order",
      "def": "The sequence focus moves through a form."
    },
    {
      "term": "OCR",
      "def": "Software that turns pictured words into real text."
    },
    {
      "term": "Tag tree",
      "def": "The ordered structure of tags a screen reader follows."
    },
    {
      "term": "Data table",
      "def": "A table whose cells carry information, needing header tags."
    },
    {
      "term": "Layout table",
      "def": "A table used only for positioning, not for data."
    },
    {
      "term": "Remediation",
      "def": "Fixing accessibility problems in an existing document."
    }
  ],
  "video": {
    "title": "How to create a form in PDF and make it accessible using Adobe Acrobat PRO",
    "embedUrl": "https://www.youtube.com/embed/oaUer8I_MRQ",
    "note": "Watch the accessible-forms sessions, then tag your own form and test it by keyboard.",
    "more": [
      {
        "title": "Accessible Forms in PDF - The Accessibility Guy (TAG) Method",
        "url": "https://www.youtube.com/watch?v=I9rAoCC-fBI"
      },
      {
        "title": "Advanced PDF Accessibility with Adobe Acrobat Pro DC: Scanned Documents, Tables, and Lists",
        "url": "https://www.youtube.com/watch?v=BjWPNDZMd68"
      },
      {
        "title": "Creating Accessible PDFs with Adobe Acrobat Pro DC",
        "url": "https://www.youtube.com/watch?v=ndNuOHeA4CI"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Acrobat Pro. Open your fillable form in Acrobat Pro and run the Accessibility Checker on it. Save your work and note the file name you used. Self-check rubric: make form fields announce their purpose with tooltips and tags; tag tables with header cells so data reads correctly; tag lists as lists instead of loose lines; make scanned documents accessible after ocr; test a form with keyboard only and fix focus problems.</p>",
      "solution": "<p><strong>Expected result:</strong> The app is open with a correctly named starting file for the accessible fillable form. <strong>Self-check:</strong> Make form fields announce their purpose with tooltips and tags. This app cannot grade your file; judge it against the rubric honestly.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> In Adobe Acrobat Pro, add tooltips and form tags so every field announces its purpose. Keep the original recoverable (layers, a master copy, or unedited code) while you work. Self-check rubric: make form fields announce their purpose with tooltips and tags; tag tables with header cells so data reads correctly; tag lists as lists instead of loose lines; make scanned documents accessible after ocr; test a form with keyboard only and fix focus problems.</p>",
      "solution": "<p><strong>Expected result:</strong> Tooltips and form tags make fields announce their questions. <strong>Self-check:</strong> Tag tables with header cells so data reads correctly. Compare your file against this point before moving on.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> In Adobe Acrobat Pro, tag a table's header row and verify the form with keyboard only. Self-check rubric: make form fields announce their purpose with tooltips and tags; tag tables with header cells so data reads correctly; tag lists as lists instead of loose lines; make scanned documents accessible after ocr; test a form with keyboard only and fix focus problems.</p>",
      "solution": "<p><strong>Expected result:</strong> Lists need list tags; scans need OCR plus tagging. <strong>Self-check:</strong> Tag lists as lists instead of loose lines. Fix the weakest rubric point now, while the file is open.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> In Adobe Acrobat Pro, run the safety, rights, or accessibility pass for this module: Fix the tab order to follow the visual order before releasing the form. Apply that call to your accessible fillable form and note what you changed. Self-check rubric: make form fields announce their purpose with tooltips and tags; tag tables with header cells so data reads correctly; tag lists as lists instead of loose lines; make scanned documents accessible after ocr; test a form with keyboard only and fix focus problems.</p>",
      "solution": "<p><strong>Expected result:</strong> Keyboard users experience tab order as the form's structure. A broken order makes the form unusable, checker or not. <strong>Self-check:</strong> Make scanned documents accessible after OCR. A file that fails this pass is not finished, however good it looks.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Export or save your finished work as form-accessible.pdf from Adobe Acrobat Pro. Open or preview the exported file outside the editing view (in a browser, viewer, or player as fits) and confirm it matches your work. Self-check rubric: make form fields announce their purpose with tooltips and tags; tag tables with header cells so data reads correctly; tag lists as lists instead of loose lines; make scanned documents accessible after ocr; test a form with keyboard only and fix focus problems.</p>",
      "solution": "<p><strong>Expected result:</strong> form-accessible.pdf exists, opens correctly, and shows the finished accessible fillable form. <strong>Self-check:</strong> Test a form with keyboard only and fix focus problems. An export is proven by opening the exported file itself.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Grade your own form-accessible.pdf against the rubric point by point. Fix the single weakest point in Adobe Acrobat Pro, re-export, and write three sentences naming what you fixed and what you would improve next time. Self-check rubric: make form fields announce their purpose with tooltips and tags; tag tables with header cells so data reads correctly; tag lists as lists instead of loose lines; make scanned documents accessible after ocr; test a form with keyboard only and fix focus problems.</p>",
      "solution": "<p><strong>Expected result:</strong> A re-exported form-accessible.pdf with the weakest rubric point fixed, plus an honest three-sentence reflection. <strong>Self-check:</strong> Keyboard-only testing catches focus problems checkers miss. This app cannot grade creative files; your rubric judgment is the real assessment.</p>"
    }
  ],
  "quiz": [
    {
      "q": "While building your accessible fillable form, you meet the term “Tooltip”. What does it mean?",
      "choices": [
        "A tag connecting a form field to its label in the tag tree.",
        "A table cell tagged as a heading for its row or column.",
        "Field text read aloud to explain what answer is expected.",
        "Whether a header cell labels its row, column, or both."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Tooltip means: Field text read aloud to explain what answer is expected. The other choices are the definitions of Form tag, Header cell, Scope, not of Tooltip."
    },
    {
      "q": "Which term means: Whether a header cell labels its row, column, or both.",
      "choices": [
        "List tag",
        "Keyboard focus",
        "Tab order",
        "Scope"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Scope is the term for: Whether a header cell labels its row, column, or both. The other choices name different ideas from this module."
    },
    {
      "q": "In Adobe Acrobat Pro, what does “Keyboard focus” mean?",
      "choices": [
        "The field or control currently ready to receive keyboard input.",
        "The sequence focus moves through a form.",
        "Software that turns pictured words into real text.",
        "The ordered structure of tags a screen reader follows."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Keyboard focus means: The field or control currently ready to receive keyboard input. The other choices are the definitions of Tab order, OCR, Tag tree, not of Keyboard focus."
    },
    {
      "q": "Which of the following is TRUE about Tag tree in your accessible fillable form?",
      "choices": [
        "A table whose cells carry information, needing header tags.",
        "The ordered structure of tags a screen reader follows.",
        "A table used only for positioning, not for data.",
        "Fixing accessibility problems in an existing document."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Tag tree: The ordered structure of tags a screen reader follows. The other choices describe Data table, Layout table, Remediation."
    },
    {
      "q": "During your accessible fillable form, you reach the step about tables need headers. Which action is correct?",
      "choices": [
        "Leave fields with no tooltips because labels look clear visually.",
        "Tag a layout table as a data table.",
        "Test the form only with a mouse.",
        "Table header cells need header tags and scope."
      ],
      "answer": 3,
      "explanation": "Correct: (d). Table header cells need header tags and scope. Each other choice repeats a common mistake from this module's recap."
    },
    {
      "q": "Your accessible form's tab order jumps from the first field to the submit button. What is the safe call?",
      "choices": [
        "Fix the tab order to follow the visual order before releasing the form.",
        "Release it because mouse users are fine.",
        "Release it since the checker passed.",
        "Remove the submit button."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Keyboard users experience tab order as the form's structure. A broken order makes the form unusable, checker or not. The other choices put convenience ahead of safety, rights, or accessibility."
    },
    {
      "q": "Which term means: A table used only for positioning, not for data.",
      "choices": [
        "Remediation",
        "Layout table",
        "Tooltip",
        "Form tag"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Layout table is the term for: A table used only for positioning, not for data. The other choices name different ideas from this module."
    },
    {
      "q": "Before exporting your form-accessible.pdf for the accessible fillable form, which final habit does this module require?",
      "choices": [
        "Leave fields with no tooltips because labels look clear visually.",
        "Tag a layout table as a data table.",
        "Keyboard-only testing catches focus problems checkers miss.",
        "Test the form only with a mouse."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Keyboard-only testing catches focus problems checkers miss. Each other choice repeats a common mistake from this module's recap."
    }
  ],
  "studyGuide": "\n<h3>Module 10 — Accessibility II: Accessible Forms, Tables, Lists & Scanned Docs: Quick Reference</h3>\n<p><strong>Core idea:</strong> Make form fields announce their purpose with tooltips and tags.</p>\n<p><strong>Key terms:</strong> Tooltip · Form tag · Header cell · Scope · List tag · Keyboard focus · Tab order · OCR.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Tooltips and form tags make fields announce their questions.</li>\n<li>Table header cells need header tags and scope.</li>\n<li>Lists need list tags; scans need OCR plus tagging.</li>\n<li>Keyboard-only testing catches focus problems checkers miss.</li>\n</ul>\n<p><strong>Hands-on:</strong> Open Adobe Acrobat Pro, finish the accessible fillable form, and export form-accessible.pdf. This app cannot grade your file, so judge it against the assignment rubric.</p>\n<p><strong>Watch out:</strong> Leave fields with no tooltips because labels look clear visually.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
