// ado114 - Module 11: Protect PDFs: Passwords, Permissions, Redaction & Metadata
module.exports = {
  "number": 11,
  "slug": "protect-redact",
  "title": "Protect PDFs: Passwords, Permissions, Redaction & Metadata",
  "estTime": "4–5 hours",
  "objectives": [
    "Redact private information so it is truly removed, not just covered.",
    "Remove hidden data such as metadata and comments before release.",
    "Set passwords and permissions for the right reasons.",
    "Verify a redacted file by searching for the hidden text.",
    "Know the limits of passwords and permissions."
  ],
  "sections": [
    {
      "heading": "Redaction Removes, Covering Hides",
      "html": "<p>Redaction in Acrobat deletes the underlying text and pixels, then draws the black box. Drawing a black rectangle over text only hides it visually; the words remain selectable and searchable underneath.</p>\n<p>Real redaction is a two-step act: mark the areas, then apply, which removes the content for good.</p>\n"
    },
    {
      "heading": "Hidden Data Travels Too",
      "html": "<p>PDFs carry metadata such as author names, comments, hidden layers, and earlier text that edits left behind. Remove Hidden Information scrubs metadata, comments, and form data before release.</p>\n<p>A perfectly redacted page can still betray you through its document properties.</p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Remove hidden information scrubs metadata and comments.</div></p>\n"
    },
    {
      "heading": "Passwords and Permissions",
      "html": "<p>An open password controls who can open a file; permissions restrict printing, copying, and editing. Permissions are polite requests that some tools ignore, so they are not security against a determined reader.</p>\n<p>Use passwords for access control, and never treat permission settings as protection for secrets.</p>\n"
    },
    {
      "heading": "Verify Like an Adversary",
      "html": "<p>After redacting, search the saved copy for the hidden words, try selecting text under the boxes, and check the metadata. Open the file fresh and read every page.</p>\n<p>Redaction failures make news stories; two minutes of hostile checking is how you avoid becoming one.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong><ul><li>Real redaction deletes content; black rectangles only cover it.</li><li>Remove hidden information scrubs metadata and comments.</li><li>Permissions are requests, not real security.</li><li>Verify redactions by searching for the hidden text.</li></ul></p>\n<p><strong>Common mistake:</strong> Cover text with a black shape and call it redacted.</p>\n<p><strong>Common mistake:</strong> Redact pages but leave author metadata and comments.</p>\n<p><strong>Common mistake:</strong> Rely on copy permissions to protect secrets.</p>\n<p><strong>Ready check:</strong> Open Adobe Acrobat Pro, finish the redacted release copy, export release-redacted.pdf, and judge it against this module's rubric. This app cannot grade your file, so your honest check is the grade that matters.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Redaction",
      "def": "Permanently removing sensitive content from a document."
    },
    {
      "term": "Mark for redaction",
      "def": "Selecting content to be removed when redaction is applied."
    },
    {
      "term": "Apply redactions",
      "def": "The step that deletes marked content and draws the boxes."
    },
    {
      "term": "Metadata",
      "def": "Stored document information such as author, title, and dates."
    },
    {
      "term": "Remove Hidden Information",
      "def": "The Acrobat tool that scrubs metadata, comments, and hidden data."
    },
    {
      "term": "Open password",
      "def": "A password required to open a PDF."
    },
    {
      "term": "Permissions",
      "def": "Settings restricting printing, copying, or editing."
    },
    {
      "term": "Hidden layer",
      "def": "Content present in the file but not visible on the page."
    },
    {
      "term": "Verify",
      "def": "Checking that protection actually worked before release."
    },
    {
      "term": "Release copy",
      "def": "The version of a document prepared for outside readers."
    },
    {
      "term": "Selectable text",
      "def": "Text that can be highlighted and copied, including under fake redactions."
    },
    {
      "term": "Adversary check",
      "def": "Testing a file the way a hostile reader would."
    }
  ],
  "video": {
    "title": "Adobe Acrobat Standard vs Pro Which Do You Need? (Features, Price & Verdict)",
    "embedUrl": "https://www.youtube.com/embed/ECVuIlaDGyg",
    "note": "Watch the redaction and security chapters, then redact a practice file and try to defeat your own redaction.",
    "more": [
      {
        "title": "Acrobat Pro DC Tutorial",
        "url": "https://www.youtube.com/watch?v=77GKGa-I-FY"
      },
      {
        "title": "PdfCraft vs Adobe Acrobat: 10 Real PDF Jobs. It Scored 9.5/10",
        "url": "https://www.youtube.com/watch?v=ELmmosIsNdI"
      },
      {
        "title": "How to Use Adobe Acrobat in 2025 – Edit PDFs, Use AI Assistant, and More!",
        "url": "https://www.youtube.com/watch?v=sd7FIwMiP-4"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Acrobat Pro. Open a practice PDF containing fake private data in Acrobat Pro and choose Redact. Save your work and note the file name you used. Self-check rubric: redact private information so it is truly removed, not just covered; remove hidden data such as metadata and comments before release; set passwords and permissions for the right reasons; verify a redacted file by searching for the hidden text; know the limits of passwords and permissions.</p>",
      "solution": "<p><strong>Expected result:</strong> The app is open with a correctly named starting file for the redacted release copy. <strong>Self-check:</strong> Redact private information so it is truly removed, not just covered. This app cannot grade your file; judge it against the rubric honestly.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> In Adobe Acrobat Pro, mark private text for redaction, apply it, and remove hidden information. Keep the original recoverable (layers, a master copy, or unedited code) while you work. Self-check rubric: redact private information so it is truly removed, not just covered; remove hidden data such as metadata and comments before release; set passwords and permissions for the right reasons; verify a redacted file by searching for the hidden text; know the limits of passwords and permissions.</p>",
      "solution": "<p><strong>Expected result:</strong> Real redaction deletes content; black rectangles only cover it. <strong>Self-check:</strong> Remove hidden data such as metadata and comments before release. Compare your file against this point before moving on.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> In Adobe Acrobat Pro, set an open password on a copy and verify the redacted text cannot be found. Self-check rubric: redact private information so it is truly removed, not just covered; remove hidden data such as metadata and comments before release; set passwords and permissions for the right reasons; verify a redacted file by searching for the hidden text; know the limits of passwords and permissions.</p>",
      "solution": "<p><strong>Expected result:</strong> Permissions are requests, not real security. <strong>Self-check:</strong> Set passwords and permissions for the right reasons. Fix the weakest rubric point now, while the file is open.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> In Adobe Acrobat Pro, run the safety, rights, or accessibility pass for this module: Do not release the file; redo the redaction properly and verify again until search finds nothing. Apply that call to your redacted release copy and note what you changed. Self-check rubric: redact private information so it is truly removed, not just covered; remove hidden data such as metadata and comments before release; set passwords and permissions for the right reasons; verify a redacted file by searching for the hidden text; know the limits of passwords and permissions.</p>",
      "solution": "<p><strong>Expected result:</strong> If search finds it, the redaction failed. The file is not releasable until the content is truly gone. <strong>Self-check:</strong> Verify a redacted file by searching for the hidden text. A file that fails this pass is not finished, however good it looks.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Export or save your finished work as release-redacted.pdf from Adobe Acrobat Pro. Open or preview the exported file outside the editing view (in a browser, viewer, or player as fits) and confirm it matches your work. Self-check rubric: redact private information so it is truly removed, not just covered; remove hidden data such as metadata and comments before release; set passwords and permissions for the right reasons; verify a redacted file by searching for the hidden text; know the limits of passwords and permissions.</p>",
      "solution": "<p><strong>Expected result:</strong> release-redacted.pdf exists, opens correctly, and shows the finished redacted release copy. <strong>Self-check:</strong> Know the limits of passwords and permissions. An export is proven by opening the exported file itself.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Grade your own release-redacted.pdf against the rubric point by point. Fix the single weakest point in Adobe Acrobat Pro, re-export, and write three sentences naming what you fixed and what you would improve next time. Self-check rubric: redact private information so it is truly removed, not just covered; remove hidden data such as metadata and comments before release; set passwords and permissions for the right reasons; verify a redacted file by searching for the hidden text; know the limits of passwords and permissions.</p>",
      "solution": "<p><strong>Expected result:</strong> A re-exported release-redacted.pdf with the weakest rubric point fixed, plus an honest three-sentence reflection. <strong>Self-check:</strong> Verify redactions by searching for the hidden text. This app cannot grade creative files; your rubric judgment is the real assessment.</p>"
    }
  ],
  "quiz": [
    {
      "q": "While building your redacted release copy, you meet the term “Redaction”. What does it mean?",
      "choices": [
        "Selecting content to be removed when redaction is applied.",
        "The step that deletes marked content and draws the boxes.",
        "Stored document information such as author, title, and dates.",
        "Permanently removing sensitive content from a document."
      ],
      "answer": 3,
      "explanation": "Correct: (d). Redaction means: Permanently removing sensitive content from a document. The other choices are the definitions of Mark for redaction, Apply redactions, Metadata, not of Redaction."
    },
    {
      "q": "Which term means: Stored document information such as author, title, and dates.",
      "choices": [
        "Metadata",
        "Remove Hidden Information",
        "Open password",
        "Permissions"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Metadata is the term for: Stored document information such as author, title, and dates. The other choices name different ideas from this module."
    },
    {
      "q": "In Adobe Acrobat Pro, what does “Open password” mean?",
      "choices": [
        "Settings restricting printing, copying, or editing.",
        "A password required to open a PDF.",
        "Content present in the file but not visible on the page.",
        "Checking that protection actually worked before release."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Open password means: A password required to open a PDF. The other choices are the definitions of Permissions, Hidden layer, Verify, not of Open password."
    },
    {
      "q": "Which of the following is TRUE about Verify in your redacted release copy?",
      "choices": [
        "The version of a document prepared for outside readers.",
        "Text that can be highlighted and copied, including under fake redactions.",
        "Checking that protection actually worked before release.",
        "Testing a file the way a hostile reader would."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Verify: Checking that protection actually worked before release. The other choices describe Release copy, Selectable text, Adversary check."
    },
    {
      "q": "During your redacted release copy, you reach the step about hidden data travels too. Which action is correct?",
      "choices": [
        "Remove hidden information scrubs metadata and comments.",
        "Cover text with a black shape and call it redacted.",
        "Redact pages but leave author metadata and comments.",
        "Rely on copy permissions to protect secrets."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Remove hidden information scrubs metadata and comments. Each other choice repeats a common mistake from this module's recap."
    },
    {
      "q": "You redacted a name but search still finds it in the saved copy. What is the safe call?",
      "choices": [
        "Release it because the name is covered visually.",
        "Do not release the file; redo the redaction properly and verify again until search finds nothing.",
        "Release it since most people will not search.",
        "Release it after adding a password."
      ],
      "answer": 1,
      "explanation": "Correct: (b). If search finds it, the redaction failed. The file is not releasable until the content is truly gone. The other choices put convenience ahead of safety, rights, or accessibility."
    },
    {
      "q": "Which term means: Text that can be highlighted and copied, including under fake redactions.",
      "choices": [
        "Adversary check",
        "Redaction",
        "Selectable text",
        "Mark for redaction"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Selectable text is the term for: Text that can be highlighted and copied, including under fake redactions. The other choices name different ideas from this module."
    },
    {
      "q": "Before exporting your release-redacted.pdf for the redacted release copy, which final habit does this module require?",
      "choices": [
        "Cover text with a black shape and call it redacted.",
        "Redact pages but leave author metadata and comments.",
        "Rely on copy permissions to protect secrets.",
        "Verify redactions by searching for the hidden text."
      ],
      "answer": 3,
      "explanation": "Correct: (d). Verify redactions by searching for the hidden text. Each other choice repeats a common mistake from this module's recap."
    }
  ],
  "studyGuide": "\n<h3>Module 11 — Protect PDFs: Passwords, Permissions, Redaction & Metadata: Quick Reference</h3>\n<p><strong>Core idea:</strong> Redact private information so it is truly removed, not just covered.</p>\n<p><strong>Key terms:</strong> Redaction · Mark for redaction · Apply redactions · Metadata · Remove Hidden Information · Open password · Permissions · Hidden layer.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Real redaction deletes content; black rectangles only cover it.</li>\n<li>Remove hidden information scrubs metadata and comments.</li>\n<li>Permissions are requests, not real security.</li>\n<li>Verify redactions by searching for the hidden text.</li>\n</ul>\n<p><strong>Hands-on:</strong> Open Adobe Acrobat Pro, finish the redacted release copy, and export release-redacted.pdf. This app cannot grade your file, so judge it against the assignment rubric.</p>\n<p><strong>Watch out:</strong> Cover text with a black shape and call it redacted.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
