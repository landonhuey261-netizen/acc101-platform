// ado115 - Module 12: Test, Publish & Maintain: Validation, Accessibility Checks, FTP & Updates
module.exports = {
  "number": 12,
  "slug": "test-publish-maintain",
  "title": "Test, Publish & Maintain: Validation, Accessibility Checks, FTP & Updates",
  "estTime": "4–5 hours",
  "objectives": [
    "Validate HTML and fix reported errors.",
    "Test links, keyboard order, contrast, and alt text.",
    "Publish site files to a server correctly.",
    "Verify the live page on phone and desktop.",
    "Back up site files and plan updates safely."
  ],
  "sections": [
    {
      "heading": "Validation Finds Broken Code",
      "html": "<p>HTML validators report unclosed tags, bad nesting, and invalid attributes that browsers silently guess around. Fix errors until the page validates, because guessed rendering differs between browsers.</p>\n<p>Validation is a floor, not a ceiling: valid code can still be inaccessible or ugly.</p>\n"
    },
    {
      "heading": "The Accessibility Pass",
      "html": "<p>Tab through the page: focus order should match visual order and stay visible. Check heading outline, alt text, link text, labels, and contrast ratios.</p>\n<p>Run an automated checker for a second opinion, then trust your keyboard test over its score when they disagree.</p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Keyboard-test focus order, headings, labels, and contrast.</div></p>\n"
    },
    {
      "heading": "Publishing Moves Files to a Server",
      "html": "<p>Publishing uploads your site folder to a web server, traditionally by FTP from Dreamweaver's site settings. Upload the whole structure, including images and CSS, keeping folder relationships intact.</p>\n<p>Then open the live address and click through every page, because local success does not guarantee server success.</p>\n"
    },
    {
      "heading": "Backups and Updates",
      "html": "<p>Keep a dated backup of the site folder before every significant update, and test changes locally before publishing them. Small, tested updates beat rare, giant ones.</p>\n<p>A site you cannot restore is a site one bad upload away from disappearing.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong><ul><li>Validate HTML and fix every reported error.</li><li>Keyboard-test focus order, headings, labels, and contrast.</li><li>Publish the whole folder structure, then verify live.</li><li>Back up before updates and test locally first.</li></ul></p>\n<p><strong>Common mistake:</strong> Publish without validating or keyboard testing.</p>\n<p><strong>Common mistake:</strong> Upload only the HTML and forget images and CSS.</p>\n<p><strong>Common mistake:</strong> Update the live site with no backup.</p>\n<p><strong>Ready check:</strong> Open Adobe Dreamweaver, finish the finished web page, export index.html, and judge it against this module's rubric. This app cannot grade your file, so your honest check is the grade that matters.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Validation",
      "def": "Checking code against HTML rules and fixing reported errors."
    },
    {
      "term": "Validator",
      "def": "A tool that reports code errors and warnings."
    },
    {
      "term": "Accessibility check",
      "def": "Testing headings, labels, contrast, and keyboard use."
    },
    {
      "term": "FTP",
      "def": "File Transfer Protocol, a classic way to upload site files."
    },
    {
      "term": "Server",
      "def": "The computer hosting published site files."
    },
    {
      "term": "Publish",
      "def": "Uploading site files so the public can reach them."
    },
    {
      "term": "HTTPS",
      "def": "Encrypted web connection protecting data in transit."
    },
    {
      "term": "Backup",
      "def": "A dated spare copy of site files for restoration."
    },
    {
      "term": "Live page",
      "def": "The published page as visitors actually receive it."
    },
    {
      "term": "Update",
      "def": "A tested change published to replace older files."
    },
    {
      "term": "Focus order",
      "def": "The sequence keyboard focus moves through a page."
    },
    {
      "term": "Contrast ratio",
      "def": "The measured readability difference between text and background."
    }
  ],
  "video": {
    "title": "How to Run an Accessibility WCAG Audit: Step-by-Step for Beginners",
    "embedUrl": "https://www.youtube.com/embed/L3qq69X0-6Y",
    "note": "Watch the accessibility audit walkthrough, then run the same checks on your page.",
    "more": [
      {
        "title": "Why Your Website Isn't Accessible (And How to Fix It)",
        "url": "https://www.youtube.com/watch?v=ToCrXUChe-Q"
      },
      {
        "title": "TestMu AI Accessibility Testing: WCAG 2.2 Guide (2026)",
        "url": "https://www.youtube.com/watch?v=KacDMTh3MJk"
      },
      {
        "title": "Responsive Web Development complete Tutorial 2026 | HTML CSS JS for Beginners #WebDevelopment #HTML",
        "url": "https://www.youtube.com/watch?v=SXFkFaveXJ0"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Dreamweaver. Open your finished page in Dreamweaver and run a full check pass before publishing. Save your work and note the file name you used. Self-check rubric: validate html and fix reported errors; test links, keyboard order, contrast, and alt text; publish site files to a server correctly; verify the live page on phone and desktop; back up site files and plan updates safely.</p>",
      "solution": "<p><strong>Expected result:</strong> The app is open with a correctly named starting file for the finished web page. <strong>Self-check:</strong> Validate HTML and fix reported errors. This app cannot grade your file; judge it against the rubric honestly.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> In Adobe Dreamweaver, validate the HTML, test links, keyboard order, contrast, and phone layout. Keep the original recoverable (layers, a master copy, or unedited code) while you work. Self-check rubric: validate html and fix reported errors; test links, keyboard order, contrast, and alt text; publish site files to a server correctly; verify the live page on phone and desktop; back up site files and plan updates safely.</p>",
      "solution": "<p><strong>Expected result:</strong> Validate HTML and fix every reported error. <strong>Self-check:</strong> Test links, keyboard order, contrast, and alt text. Compare your file against this point before moving on.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> In Adobe Dreamweaver, publish the site files with FTP or your host's upload, then verify the live page. Self-check rubric: validate html and fix reported errors; test links, keyboard order, contrast, and alt text; publish site files to a server correctly; verify the live page on phone and desktop; back up site files and plan updates safely.</p>",
      "solution": "<p><strong>Expected result:</strong> Publish the whole folder structure, then verify live. <strong>Self-check:</strong> Publish site files to a server correctly. Fix the weakest rubric point now, while the file is open.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> In Adobe Dreamweaver, run the safety, rights, or accessibility pass for this module: Do not collect personal data until the form submits over HTTPS; fix the connection first. Apply that call to your finished web page and note what you changed. Self-check rubric: validate html and fix reported errors; test links, keyboard order, contrast, and alt text; publish site files to a server correctly; verify the live page on phone and desktop; back up site files and plan updates safely.</p>",
      "solution": "<p><strong>Expected result:</strong> Personal data needs encrypted transport. A working insecure form is a liability, not a feature. <strong>Self-check:</strong> Verify the live page on phone and desktop. A file that fails this pass is not finished, however good it looks.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Export or save your finished work as index.html from Adobe Dreamweaver. Open or preview the exported file outside the editing view (in a browser, viewer, or player as fits) and confirm it matches your work. Self-check rubric: validate html and fix reported errors; test links, keyboard order, contrast, and alt text; publish site files to a server correctly; verify the live page on phone and desktop; back up site files and plan updates safely.</p>",
      "solution": "<p><strong>Expected result:</strong> index.html exists, opens correctly, and shows the finished finished web page. <strong>Self-check:</strong> Back up site files and plan updates safely. An export is proven by opening the exported file itself.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Grade your own index.html against the rubric point by point. Fix the single weakest point in Adobe Dreamweaver, re-export, and write three sentences naming what you fixed and what you would improve next time. Self-check rubric: validate html and fix reported errors; test links, keyboard order, contrast, and alt text; publish site files to a server correctly; verify the live page on phone and desktop; back up site files and plan updates safely.</p>",
      "solution": "<p><strong>Expected result:</strong> A re-exported index.html with the weakest rubric point fixed, plus an honest three-sentence reflection. <strong>Self-check:</strong> Back up before updates and test locally first. This app cannot grade creative files; your rubric judgment is the real assessment.</p>"
    }
  ],
  "quiz": [
    {
      "q": "While building your finished web page, you meet the term “Validation”. What does it mean?",
      "choices": [
        "Checking code against HTML rules and fixing reported errors.",
        "A tool that reports code errors and warnings.",
        "Testing headings, labels, contrast, and keyboard use.",
        "File Transfer Protocol, a classic way to upload site files."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Validation means: Checking code against HTML rules and fixing reported errors. The other choices are the definitions of Validator, Accessibility check, FTP, not of Validation."
    },
    {
      "q": "Which term means: File Transfer Protocol, a classic way to upload site files.",
      "choices": [
        "Server",
        "FTP",
        "Publish",
        "HTTPS"
      ],
      "answer": 1,
      "explanation": "Correct: (b). FTP is the term for: File Transfer Protocol, a classic way to upload site files. The other choices name different ideas from this module."
    },
    {
      "q": "In Adobe Dreamweaver, what does “Publish” mean?",
      "choices": [
        "Encrypted web connection protecting data in transit.",
        "A dated spare copy of site files for restoration.",
        "Uploading site files so the public can reach them.",
        "The published page as visitors actually receive it."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Publish means: Uploading site files so the public can reach them. The other choices are the definitions of HTTPS, Backup, Live page, not of Publish."
    },
    {
      "q": "Which of the following is TRUE about Live page in your finished web page?",
      "choices": [
        "A tested change published to replace older files.",
        "The sequence keyboard focus moves through a page.",
        "The measured readability difference between text and background.",
        "The published page as visitors actually receive it."
      ],
      "answer": 3,
      "explanation": "Correct: (d). Live page: The published page as visitors actually receive it. The other choices describe Update, Focus order, Contrast ratio."
    },
    {
      "q": "During your finished web page, you reach the step about the accessibility pass. Which action is correct?",
      "choices": [
        "Publish without validating or keyboard testing.",
        "Keyboard-test focus order, headings, labels, and contrast.",
        "Upload only the HTML and forget images and CSS.",
        "Update the live site with no backup."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Keyboard-test focus order, headings, labels, and contrast. Each other choice repeats a common mistake from this module's recap."
    },
    {
      "q": "Your live page works but the contact form sends data over an unencrypted connection. What is the safe call?",
      "choices": [
        "Keep the form because it works.",
        "Keep it since the site is small.",
        "Do not collect personal data until the form submits over HTTPS; fix the connection first.",
        "Keep it and warn users in fine print."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Personal data needs encrypted transport. A working insecure form is a liability, not a feature. The other choices put convenience ahead of safety, rights, or accessibility."
    },
    {
      "q": "Which term means: The sequence keyboard focus moves through a page.",
      "choices": [
        "Contrast ratio",
        "Validation",
        "Validator",
        "Focus order"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Focus order is the term for: The sequence keyboard focus moves through a page. The other choices name different ideas from this module."
    },
    {
      "q": "Before exporting your index.html for the finished web page, which final habit does this module require?",
      "choices": [
        "Back up before updates and test locally first.",
        "Publish without validating or keyboard testing.",
        "Upload only the HTML and forget images and CSS.",
        "Update the live site with no backup."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Back up before updates and test locally first. Each other choice repeats a common mistake from this module's recap."
    }
  ],
  "studyGuide": "\n<h3>Module 12 — Test, Publish & Maintain: Validation, Accessibility Checks, FTP & Updates: Quick Reference</h3>\n<p><strong>Core idea:</strong> Validate HTML and fix reported errors.</p>\n<p><strong>Key terms:</strong> Validation · Validator · Accessibility check · FTP · Server · Publish · HTTPS · Backup.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Validate HTML and fix every reported error.</li>\n<li>Keyboard-test focus order, headings, labels, and contrast.</li>\n<li>Publish the whole folder structure, then verify live.</li>\n<li>Back up before updates and test locally first.</li>\n</ul>\n<p><strong>Hands-on:</strong> Open Adobe Dreamweaver, finish the finished web page, and export index.html. This app cannot grade your file, so judge it against the assignment rubric.</p>\n<p><strong>Watch out:</strong> Publish without validating or keyboard testing.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
