// ado114 - Module 7: Prepare Forms: Fields, Properties, Calculations & Tab Order
module.exports = {
  "number": 7,
  "slug": "prepare-forms",
  "title": "Prepare Forms: Fields, Properties, Calculations & Tab Order",
  "estTime": "4–5 hours",
  "objectives": [
    "Turn a flat form into a fillable PDF form.",
    "Choose text fields, checkboxes, radio buttons, and dropdowns correctly.",
    "Set field properties such as required, format, and tooltip.",
    "Add a simple calculated field and test it.",
    "Set tab order so keyboard users move through the form logically."
  ],
  "sections": [
    {
      "heading": "Prepare Form Finds the Blanks",
      "html": "<p>Prepare Form scans a document for lines and boxes that look like form fields and creates fields automatically. Auto-detection is a draft: it misses some blanks and invents others.</p>\n<p>Review every field, delete the invented ones, and add the missing ones by hand before trusting the form.</p>\n"
    },
    {
      "heading": "Field Types Have Meanings",
      "html": "<p>Text fields take typed answers, checkboxes allow several choices, radio buttons allow exactly one choice in a group, and dropdowns offer a list. Choosing the wrong type teaches users wrong behavior: a yes/no question built from checkboxes lets someone answer both.</p>\n<p>Match the field type to the question's logic.</p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Match field type to question logic: radio for one choice, checkbox for many.</div></p>\n"
    },
    {
      "heading": "Properties Make Fields Behave",
      "html": "<p>Field properties control format, such as dates and numbers, whether a field is required, and the tooltip that explains the field. Names matter too, because field names become the labels in exported data.</p>\n<p>Name fields for their meaning, such as applicant_email, not Field12.</p>\n"
    },
    {
      "heading": "Calculations and Tab Order",
      "html": "<p>Calculated fields add or multiply other fields, so a total updates as quantities change. Test calculations with real numbers, including zero and blanks, before sending the form.</p>\n<p>Tab order sets the path keyboard users travel; set it to follow the visual order so nobody tabs from the last question back to the first.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong><ul><li>Auto-detected fields are a draft that needs review.</li><li>Match field type to question logic: radio for one choice, checkbox for many.</li><li>Field names become data labels, so name them by meaning.</li><li>Test calculations with zeros and blanks, and set logical tab order.</li></ul></p>\n<p><strong>Common mistake:</strong> Send the auto-detected form without reviewing fields.</p>\n<p><strong>Common mistake:</strong> Use checkboxes for a one-answer question.</p>\n<p><strong>Common mistake:</strong> Leave tab order random for keyboard users.</p>\n<p><strong>Ready check:</strong> Open Adobe Acrobat Pro, finish the fillable application form, export application-form.pdf, and judge it against this module's rubric. This app cannot grade your file, so your honest check is the grade that matters.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Prepare Form",
      "def": "The Acrobat tool that creates fillable form fields in a PDF."
    },
    {
      "term": "Form field",
      "def": "An interactive blank in a PDF that accepts typed or chosen answers."
    },
    {
      "term": "Text field",
      "def": "A field for typed answers such as names or comments."
    },
    {
      "term": "Checkbox",
      "def": "A field allowing any number of choices to be marked."
    },
    {
      "term": "Radio button",
      "def": "A field group allowing exactly one choice."
    },
    {
      "term": "Dropdown",
      "def": "A field offering a list of choices to pick from."
    },
    {
      "term": "Required field",
      "def": "A field that must be answered before the form can be submitted."
    },
    {
      "term": "Tooltip",
      "def": "Explanatory text for a field, read by assistive technology."
    },
    {
      "term": "Calculated field",
      "def": "A field whose value is computed from other fields."
    },
    {
      "term": "Tab order",
      "def": "The sequence keyboard focus moves through fields."
    },
    {
      "term": "Field name",
      "def": "The internal label that identifies a field in exported data."
    },
    {
      "term": "Auto-detect",
      "def": "Software guessing where form fields belong on a page."
    }
  ],
  "video": {
    "title": "Create a PDF Form in Adobe Acrobat",
    "embedUrl": "https://www.youtube.com/embed/-W9uFiKLXaE",
    "note": "Follow the create-a-form tutorial, then build your own form and test every field.",
    "more": [
      {
        "title": "How to Add Fillable Text Field in PDF Using Adobe Acrobat Pro DC Tutorial for Beginners",
        "url": "https://www.youtube.com/watch?v=nMlcJyRRxEg"
      },
      {
        "title": "Acrobat Pro DC Tutorial",
        "url": "https://www.youtube.com/watch?v=77GKGa-I-FY"
      },
      {
        "title": "How to create a form in PDF and make it accessible using Adobe Acrobat PRO",
        "url": "https://www.youtube.com/watch?v=oaUer8I_MRQ"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Acrobat Pro. Open a one-page form document you own in Acrobat Pro and choose Prepare Form. Save your work and note the file name you used. Self-check rubric: turn a flat form into a fillable pdf form; choose text fields, checkboxes, radio buttons, and dropdowns correctly; set field properties such as required, format, and tooltip; add a simple calculated field and test it; set tab order so keyboard users move through the form logically.</p>",
      "solution": "<p><strong>Expected result:</strong> The app is open with a correctly named starting file for the fillable application form. <strong>Self-check:</strong> Turn a flat form into a fillable PDF form. This app cannot grade your file; judge it against the rubric honestly.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> In Adobe Acrobat Pro, auto-detect fields, then fix field types, names, and required settings. Keep the original recoverable (layers, a master copy, or unedited code) while you work. Self-check rubric: turn a flat form into a fillable pdf form; choose text fields, checkboxes, radio buttons, and dropdowns correctly; set field properties such as required, format, and tooltip; add a simple calculated field and test it; set tab order so keyboard users move through the form logically.</p>",
      "solution": "<p><strong>Expected result:</strong> Auto-detected fields are a draft that needs review. <strong>Self-check:</strong> Choose text fields, checkboxes, radio buttons, and dropdowns correctly. Compare your file against this point before moving on.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> In Adobe Acrobat Pro, add a calculated total field and set the tab order top to bottom. Self-check rubric: turn a flat form into a fillable pdf form; choose text fields, checkboxes, radio buttons, and dropdowns correctly; set field properties such as required, format, and tooltip; add a simple calculated field and test it; set tab order so keyboard users move through the form logically.</p>",
      "solution": "<p><strong>Expected result:</strong> Field names become data labels, so name them by meaning. <strong>Self-check:</strong> Set field properties such as required, format, and tooltip. Fix the weakest rubric point now, while the file is open.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> In Adobe Acrobat Pro, run the safety, rights, or accessibility pass for this module: Ask only for the data the task truly needs; collecting extra sensitive data creates risk for everyone. Apply that call to your fillable application form and note what you changed. Self-check rubric: turn a flat form into a fillable pdf form; choose text fields, checkboxes, radio buttons, and dropdowns correctly; set field properties such as required, format, and tooltip; add a simple calculated field and test it; set tab order so keyboard users move through the form logically.</p>",
      "solution": "<p><strong>Expected result:</strong> Data minimization is a safety rule: every sensitive field you collect is data you must protect. Ask for less. <strong>Self-check:</strong> Add a simple calculated field and test it. A file that fails this pass is not finished, however good it looks.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Export or save your finished work as application-form.pdf from Adobe Acrobat Pro. Open or preview the exported file outside the editing view (in a browser, viewer, or player as fits) and confirm it matches your work. Self-check rubric: turn a flat form into a fillable pdf form; choose text fields, checkboxes, radio buttons, and dropdowns correctly; set field properties such as required, format, and tooltip; add a simple calculated field and test it; set tab order so keyboard users move through the form logically.</p>",
      "solution": "<p><strong>Expected result:</strong> application-form.pdf exists, opens correctly, and shows the finished fillable application form. <strong>Self-check:</strong> Set tab order so keyboard users move through the form logically. An export is proven by opening the exported file itself.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Grade your own application-form.pdf against the rubric point by point. Fix the single weakest point in Adobe Acrobat Pro, re-export, and write three sentences naming what you fixed and what you would improve next time. Self-check rubric: turn a flat form into a fillable pdf form; choose text fields, checkboxes, radio buttons, and dropdowns correctly; set field properties such as required, format, and tooltip; add a simple calculated field and test it; set tab order so keyboard users move through the form logically.</p>",
      "solution": "<p><strong>Expected result:</strong> A re-exported application-form.pdf with the weakest rubric point fixed, plus an honest three-sentence reflection. <strong>Self-check:</strong> Test calculations with zeros and blanks, and set logical tab order. This app cannot grade creative files; your rubric judgment is the real assessment.</p>"
    }
  ],
  "quiz": [
    {
      "q": "While building your fillable application form, you meet the term “Prepare Form”. What does it mean?",
      "choices": [
        "An interactive blank in a PDF that accepts typed or chosen answers.",
        "A field for typed answers such as names or comments.",
        "A field allowing any number of choices to be marked.",
        "The Acrobat tool that creates fillable form fields in a PDF."
      ],
      "answer": 3,
      "explanation": "Correct: (d). Prepare Form means: The Acrobat tool that creates fillable form fields in a PDF. The other choices are the definitions of Form field, Text field, Checkbox, not of Prepare Form."
    },
    {
      "q": "Which term means: A field allowing any number of choices to be marked.",
      "choices": [
        "Checkbox",
        "Radio button",
        "Dropdown",
        "Required field"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Checkbox is the term for: A field allowing any number of choices to be marked. The other choices name different ideas from this module."
    },
    {
      "q": "In Adobe Acrobat Pro, what does “Dropdown” mean?",
      "choices": [
        "A field that must be answered before the form can be submitted.",
        "A field offering a list of choices to pick from.",
        "Explanatory text for a field, read by assistive technology.",
        "A field whose value is computed from other fields."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Dropdown means: A field offering a list of choices to pick from. The other choices are the definitions of Required field, Tooltip, Calculated field, not of Dropdown."
    },
    {
      "q": "Which of the following is TRUE about Calculated field in your fillable application form?",
      "choices": [
        "The sequence keyboard focus moves through fields.",
        "The internal label that identifies a field in exported data.",
        "A field whose value is computed from other fields.",
        "Software guessing where form fields belong on a page."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Calculated field: A field whose value is computed from other fields. The other choices describe Tab order, Field name, Auto-detect."
    },
    {
      "q": "During your fillable application form, you reach the step about field types have meanings. Which action is correct?",
      "choices": [
        "Match field type to question logic: radio for one choice, checkbox for many.",
        "Send the auto-detected form without reviewing fields.",
        "Use checkboxes for a one-answer question.",
        "Leave tab order random for keyboard users."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Match field type to question logic: radio for one choice, checkbox for many. Each other choice repeats a common mistake from this module's recap."
    },
    {
      "q": "Your form asks for a full Social Security number when only the last four digits are needed. What is the safe call?",
      "choices": [
        "Keep the field because the paper form had it.",
        "Ask only for the data the task truly needs; collecting extra sensitive data creates risk for everyone.",
        "Keep it and store answers in email.",
        "Keep it since the PDF is password protected."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Data minimization is a safety rule: every sensitive field you collect is data you must protect. Ask for less. The other choices put convenience ahead of safety, rights, or accessibility."
    },
    {
      "q": "Which term means: The internal label that identifies a field in exported data.",
      "choices": [
        "Auto-detect",
        "Prepare Form",
        "Field name",
        "Form field"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Field name is the term for: The internal label that identifies a field in exported data. The other choices name different ideas from this module."
    },
    {
      "q": "Before exporting your application-form.pdf for the fillable application form, which final habit does this module require?",
      "choices": [
        "Send the auto-detected form without reviewing fields.",
        "Use checkboxes for a one-answer question.",
        "Leave tab order random for keyboard users.",
        "Test calculations with zeros and blanks, and set logical tab order."
      ],
      "answer": 3,
      "explanation": "Correct: (d). Test calculations with zeros and blanks, and set logical tab order. Each other choice repeats a common mistake from this module's recap."
    }
  ],
  "studyGuide": "\n<h3>Module 7 — Prepare Forms: Fields, Properties, Calculations & Tab Order: Quick Reference</h3>\n<p><strong>Core idea:</strong> Turn a flat form into a fillable PDF form.</p>\n<p><strong>Key terms:</strong> Prepare Form · Form field · Text field · Checkbox · Radio button · Dropdown · Required field · Tooltip.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Auto-detected fields are a draft that needs review.</li>\n<li>Match field type to question logic: radio for one choice, checkbox for many.</li>\n<li>Field names become data labels, so name them by meaning.</li>\n<li>Test calculations with zeros and blanks, and set logical tab order.</li>\n</ul>\n<p><strong>Hands-on:</strong> Open Adobe Acrobat Pro, finish the fillable application form, and export application-form.pdf. This app cannot grade your file, so judge it against the assignment rubric.</p>\n<p><strong>Watch out:</strong> Send the auto-detected form without reviewing fields.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
