// ado115 - Module 10: Tables & Forms: Accessible Data Tables and Form Labels
module.exports = {
  "number": 10,
  "slug": "tables-and-forms",
  "title": "Tables & Forms: Accessible Data Tables and Form Labels",
  "estTime": "3–4 hours",
  "objectives": [
    "Build data tables with header cells and captions.",
    "Connect every form field to a visible label.",
    "Choose input types that fit the data asked.",
    "Group related fields with fieldset and legend.",
    "Test forms by keyboard and fix focus order."
  ],
  "sections": [
    {
      "heading": "Tables Are for Data",
      "html": "<p>Tables present data that belongs in rows and columns: schedules, prices, comparisons. Header cells marked with th and scope tell screen readers what each column and row means, and a caption names the table.</p>\n<p>Tables used only for layout confuse assistive technology and break on phones.</p>\n"
    },
    {
      "heading": "Labels Are Not Optional",
      "html": "<p>Every form field needs a label element linked by matching for and id attributes. The label names the field for screen readers and enlarges the click target for everyone.</p>\n<p>Placeholder text is a hint that vanishes while typing; it is never a label.</p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Every field needs a linked label; placeholders are not labels.</div></p>\n"
    },
    {
      "heading": "Input Types Fit the Data",
      "html": "<p>Email fields summon email keyboards and basic validation; date fields offer pickers; checkboxes allow many choices while radio buttons allow one. Choosing the right type reduces errors before validation ever runs.</p>\n<p>Ask only for data the task needs, and mark required fields clearly.</p>\n"
    },
    {
      "heading": "Grouping and Keyboard Flow",
      "html": "<p>Fieldset groups related fields and legend names the group, so “Choose a size” is announced with its options. Tab order should follow the visual order, focus must stay visible, and error messages must be text, not color alone.</p>\n<p>Complete your own form by keyboard before calling it done.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong><ul><li>Data tables need header cells, scope, and captions.</li><li>Every field needs a linked label; placeholders are not labels.</li><li>Input types should fit the data and reduce errors.</li><li>Group fields with fieldset and legend; test by keyboard.</li></ul></p>\n<p><strong>Common mistake:</strong> Use a table to lay out the whole page.</p>\n<p><strong>Common mistake:</strong> Use placeholder text instead of labels.</p>\n<p><strong>Common mistake:</strong> Mark errors by color alone.</p>\n<p><strong>Ready check:</strong> Open Adobe Dreamweaver, finish the schedule and signup page, export signup.html, and judge it against this module's rubric. This app cannot grade your file, so your honest check is the grade that matters.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Data table",
      "def": "A table presenting information in rows and columns."
    },
    {
      "term": "Header cell",
      "def": "A th cell labeling its row or column."
    },
    {
      "term": "Scope",
      "def": "Whether a header cell labels its row, column, or both."
    },
    {
      "term": "Caption",
      "def": "The title of a table, announced by screen readers."
    },
    {
      "term": "Label",
      "def": "The element naming a form field, linked by for and id."
    },
    {
      "term": "Placeholder",
      "def": "Hint text inside a field that disappears while typing."
    },
    {
      "term": "Input type",
      "def": "The kind of field, such as email, date, or checkbox."
    },
    {
      "term": "Fieldset",
      "def": "An element grouping related form fields."
    },
    {
      "term": "Legend",
      "def": "The name of a fieldset group."
    },
    {
      "term": "Required",
      "def": "An attribute marking a field that must be answered."
    },
    {
      "term": "Validation",
      "def": "Checking entered data for errors before submission."
    },
    {
      "term": "Focus",
      "def": "The field currently ready for keyboard input."
    }
  ],
  "video": {
    "title": "HTML - Complete Tutorial - How to create and submit a form",
    "embedUrl": "https://www.youtube.com/embed/8cPRkdjXv30",
    "note": "Watch the forms tutorials, then build your schedule table and labeled form.",
    "more": [
      {
        "title": "Lecture 6: Forms in HTML for Beginners | HTML5 Forms & Controls Tutorial",
        "url": "https://www.youtube.com/watch?v=zzqdJ6gCi-I"
      },
      {
        "title": "HTML Tables & Forms Explained 🔥| div vs span, Semantic Tags & Real-World HTML Tutorial for Beginners",
        "url": "https://www.youtube.com/watch?v=6BUptI-CTlE"
      },
      {
        "title": "✅ HTML Forms Tutorial for Beginners | Forms in HTML Explained | #11",
        "url": "https://www.youtube.com/watch?v=tHQTk7J62L0"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Dreamweaver. Create signup.html in Dreamweaver with a schedule table and a signup form. Save your work and note the file name you used. Self-check rubric: build data tables with header cells and captions; connect every form field to a visible label; choose input types that fit the data asked; group related fields with fieldset and legend; test forms by keyboard and fix focus order.</p>",
      "solution": "<p><strong>Expected result:</strong> The app is open with a correctly named starting file for the schedule and signup page. <strong>Self-check:</strong> Build data tables with header cells and captions. This app cannot grade your file; judge it against the rubric honestly.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> In Adobe Dreamweaver, build a data table with header cells and a caption. Keep the original recoverable (layers, a master copy, or unedited code) while you work. Self-check rubric: build data tables with header cells and captions; connect every form field to a visible label; choose input types that fit the data asked; group related fields with fieldset and legend; test forms by keyboard and fix focus order.</p>",
      "solution": "<p><strong>Expected result:</strong> Data tables need header cells, scope, and captions. <strong>Self-check:</strong> Connect every form field to a visible label. Compare your file against this point before moving on.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> In Adobe Dreamweaver, build a form where every field has a linked label, then test it by keyboard. Self-check rubric: build data tables with header cells and captions; connect every form field to a visible label; choose input types that fit the data asked; group related fields with fieldset and legend; test forms by keyboard and fix focus order.</p>",
      "solution": "<p><strong>Expected result:</strong> Input types should fit the data and reduce errors. <strong>Self-check:</strong> Choose input types that fit the data asked. Fix the weakest rubric point now, while the file is open.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> In Adobe Dreamweaver, run the safety, rights, or accessibility pass for this module: Remove the field; collect only data the task requires. Apply that call to your schedule and signup page and note what you changed. Self-check rubric: build data tables with header cells and captions; connect every form field to a visible label; choose input types that fit the data asked; group related fields with fieldset and legend; test forms by keyboard and fix focus order.</p>",
      "solution": "<p><strong>Expected result:</strong> Unneeded personal data is risk without benefit. Ask for less and protect what you collect. <strong>Self-check:</strong> Group related fields with fieldset and legend. A file that fails this pass is not finished, however good it looks.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Export or save your finished work as signup.html from Adobe Dreamweaver. Open or preview the exported file outside the editing view (in a browser, viewer, or player as fits) and confirm it matches your work. Self-check rubric: build data tables with header cells and captions; connect every form field to a visible label; choose input types that fit the data asked; group related fields with fieldset and legend; test forms by keyboard and fix focus order.</p>",
      "solution": "<p><strong>Expected result:</strong> signup.html exists, opens correctly, and shows the finished schedule and signup page. <strong>Self-check:</strong> Test forms by keyboard and fix focus order. An export is proven by opening the exported file itself.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Grade your own signup.html against the rubric point by point. Fix the single weakest point in Adobe Dreamweaver, re-export, and write three sentences naming what you fixed and what you would improve next time. Self-check rubric: build data tables with header cells and captions; connect every form field to a visible label; choose input types that fit the data asked; group related fields with fieldset and legend; test forms by keyboard and fix focus order.</p>",
      "solution": "<p><strong>Expected result:</strong> A re-exported signup.html with the weakest rubric point fixed, plus an honest three-sentence reflection. <strong>Self-check:</strong> Group fields with fieldset and legend; test by keyboard. This app cannot grade creative files; your rubric judgment is the real assessment.</p>"
    }
  ],
  "quiz": [
    {
      "q": "While building your schedule and signup page, you meet the term “Data table”. What does it mean?",
      "choices": [
        "A th cell labeling its row or column.",
        "Whether a header cell labels its row, column, or both.",
        "A table presenting information in rows and columns.",
        "The title of a table, announced by screen readers."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Data table means: A table presenting information in rows and columns. The other choices are the definitions of Header cell, Scope, Caption, not of Data table."
    },
    {
      "q": "Which term means: The title of a table, announced by screen readers.",
      "choices": [
        "Label",
        "Placeholder",
        "Input type",
        "Caption"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Caption is the term for: The title of a table, announced by screen readers. The other choices name different ideas from this module."
    },
    {
      "q": "In Adobe Dreamweaver, what does “Placeholder” mean?",
      "choices": [
        "Hint text inside a field that disappears while typing.",
        "The kind of field, such as email, date, or checkbox.",
        "An element grouping related form fields.",
        "The name of a fieldset group."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Placeholder means: Hint text inside a field that disappears while typing. The other choices are the definitions of Input type, Fieldset, Legend, not of Placeholder."
    },
    {
      "q": "Which of the following is TRUE about Legend in your schedule and signup page?",
      "choices": [
        "An attribute marking a field that must be answered.",
        "The name of a fieldset group.",
        "Checking entered data for errors before submission.",
        "The field currently ready for keyboard input."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Legend: The name of a fieldset group. The other choices describe Required, Validation, Focus."
    },
    {
      "q": "During your schedule and signup page, you reach the step about labels are not optional. Which action is correct?",
      "choices": [
        "Use a table to lay out the whole page.",
        "Use placeholder text instead of labels.",
        "Mark errors by color alone.",
        "Every field needs a linked label; placeholders are not labels."
      ],
      "answer": 3,
      "explanation": "Correct: (d). Every field needs a linked label; placeholders are not labels. Each other choice repeats a common mistake from this module's recap."
    },
    {
      "q": "Your form asks for a birth date it does not need. What is the safe call?",
      "choices": [
        "Remove the field; collect only data the task requires.",
        "Keep it because forms usually ask.",
        "Keep it and store answers loosely.",
        "Keep it since users can skip it."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Unneeded personal data is risk without benefit. Ask for less and protect what you collect. The other choices put convenience ahead of safety, rights, or accessibility."
    },
    {
      "q": "Which term means: Checking entered data for errors before submission.",
      "choices": [
        "Focus",
        "Validation",
        "Data table",
        "Header cell"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Validation is the term for: Checking entered data for errors before submission. The other choices name different ideas from this module."
    },
    {
      "q": "Before exporting your signup.html for the schedule and signup page, which final habit does this module require?",
      "choices": [
        "Use a table to lay out the whole page.",
        "Use placeholder text instead of labels.",
        "Group fields with fieldset and legend; test by keyboard.",
        "Mark errors by color alone."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Group fields with fieldset and legend; test by keyboard. Each other choice repeats a common mistake from this module's recap."
    }
  ],
  "studyGuide": "\n<h3>Module 10 — Tables & Forms: Accessible Data Tables and Form Labels: Quick Reference</h3>\n<p><strong>Core idea:</strong> Build data tables with header cells and captions.</p>\n<p><strong>Key terms:</strong> Data table · Header cell · Scope · Caption · Label · Placeholder · Input type · Fieldset.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Data tables need header cells, scope, and captions.</li>\n<li>Every field needs a linked label; placeholders are not labels.</li>\n<li>Input types should fit the data and reduce errors.</li>\n<li>Group fields with fieldset and legend; test by keyboard.</li>\n</ul>\n<p><strong>Hands-on:</strong> Open Adobe Dreamweaver, finish the schedule and signup page, and export signup.html. This app cannot grade your file, so judge it against the assignment rubric.</p>\n<p><strong>Watch out:</strong> Use a table to lay out the whole page.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
