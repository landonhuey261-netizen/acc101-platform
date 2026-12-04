// ado115 - Module 6: CSS Basics: Selectors, Cascade, Colors & Fonts
module.exports = {
  "number": 6,
  "slug": "css-basics",
  "title": "CSS Basics: Selectors, Cascade, Colors & Fonts",
  "estTime": "3–4 hours",
  "objectives": [
    "Link an external stylesheet correctly.",
    "Write element, class, and id selectors.",
    "Explain the cascade and specificity in plain words.",
    "Choose colors with readable contrast.",
    "Set font stacks that fall back gracefully."
  ],
  "sections": [
    {
      "heading": "One Stylesheet Styles the Site",
      "html": "<p>An external stylesheet holds CSS rules for every page, linked from each page's head. Change the stylesheet once and the whole site updates, which is why professionals avoid styling page by page.</p>\n<p>Inline styles scattered through HTML are the fastest route to an unmaintainable site.</p>\n"
    },
    {
      "heading": "Selectors Aim the Rules",
      "html": "<p>A selector chooses which elements a rule styles. Element selectors style every paragraph; class selectors style elements sharing a class name; id selectors style one unique element.</p>\n<p>Classes do most real work because they are reusable and predictable.</p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Classes do most styling work; ids are for unique elements.</div></p>\n"
    },
    {
      "heading": "The Cascade Decides Conflicts",
      "html": "<p>When rules conflict, the cascade decides: more specific selectors beat less specific ones, and later rules beat earlier ones at equal specificity. Understanding this ends the mystery of styles that “do not work.” When a rule loses, find the stronger rule instead of adding stronger hacks.</p>"
    },
    {
      "heading": "Color and Type With Contrast",
      "html": "<p>Text must contrast enough with its background to read comfortably; accessibility guidelines set minimum ratios for normal text. Font stacks list preferred fonts with fallbacks, ending in a generic family so text always renders.</p>\n<p>Choose colors and fonts as a system, not page by page.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong><ul><li>One external stylesheet styles the whole site.</li><li>Classes do most styling work; ids are for unique elements.</li><li>Specificity and order decide conflicting rules.</li><li>Check contrast ratios; use font stacks with fallbacks.</li></ul></p>\n<p><strong>Common mistake:</strong> Scatter inline styles through every page.</p>\n<p><strong>Common mistake:</strong> Fight the cascade with ever-stronger hacks.</p>\n<p><strong>Common mistake:</strong> Pick light gray text on white because it looks elegant.</p>\n<p><strong>Ready check:</strong> Open Adobe Dreamweaver, finish the styled page, export style.css, and judge it against this module's rubric. This app cannot grade your file, so your honest check is the grade that matters.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "CSS",
      "def": "The language that styles web pages: color, fonts, spacing, and layout."
    },
    {
      "term": "Stylesheet",
      "def": "A file of CSS rules linked from HTML pages."
    },
    {
      "term": "Selector",
      "def": "The part of a CSS rule choosing which elements it styles."
    },
    {
      "term": "Class selector",
      "def": "A selector styling all elements sharing a class name."
    },
    {
      "term": "Cascade",
      "def": "The system deciding which rule wins when rules conflict."
    },
    {
      "term": "Specificity",
      "def": "How precisely a selector targets elements, affecting which rule wins."
    },
    {
      "term": "Declaration",
      "def": "One property and value pair inside a CSS rule."
    },
    {
      "term": "Contrast ratio",
      "def": "The measured difference between text and background colors."
    },
    {
      "term": "Font stack",
      "def": "A list of preferred fonts with fallbacks ending in a generic family."
    },
    {
      "term": "External stylesheet",
      "def": "CSS kept in its own file and linked from pages."
    },
    {
      "term": "Inline style",
      "def": "CSS written directly on an element, hard to maintain at scale."
    },
    {
      "term": "Inheritance",
      "def": "Some styles passing from parent elements to children automatically."
    }
  ],
  "video": {
    "title": "HTML Styles Complete Guide (External, Internal, Inline, Classes)  [Dreamweaver] ICT IGCSE 0417",
    "embedUrl": "https://www.youtube.com/embed/OVWAt9xoXzY",
    "note": "Watch the styles guide for external, internal, and inline CSS, then write your stylesheet.",
    "more": [
      {
        "title": "CSS Full Course Tutorial for Beginners - Learn EVERYTHING You Need to Know in Detail 🔍",
        "url": "https://www.youtube.com/watch?v=-G-zic_LS0A"
      },
      {
        "title": "HTML & CSS in Webflow: Box Model, Flexbox and Grid Explained | Webflow Course Lesson 4",
        "url": "https://www.youtube.com/watch?v=bGR4MEk5rHc"
      },
      {
        "title": "Adobe Dreamweaver Tutorial for Beginners - 2025",
        "url": "https://www.youtube.com/watch?v=p-qxxWHdfeg"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Dreamweaver. Create style.css in Dreamweaver and link it from index.html. Save your work and note the file name you used. Self-check rubric: link an external stylesheet correctly; write element, class, and id selectors; explain the cascade and specificity in plain words; choose colors with readable contrast; set font stacks that fall back gracefully.</p>",
      "solution": "<p><strong>Expected result:</strong> The app is open with a correctly named starting file for the styled page. <strong>Self-check:</strong> Link an external stylesheet correctly. This app cannot grade your file; judge it against the rubric honestly.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> In Adobe Dreamweaver, style body text, headings, and links with element and class selectors. Keep the original recoverable (layers, a master copy, or unedited code) while you work. Self-check rubric: link an external stylesheet correctly; write element, class, and id selectors; explain the cascade and specificity in plain words; choose colors with readable contrast; set font stacks that fall back gracefully.</p>",
      "solution": "<p><strong>Expected result:</strong> One external stylesheet styles the whole site. <strong>Self-check:</strong> Write element, class, and id selectors. Compare your file against this point before moving on.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> In Adobe Dreamweaver, set a color palette and check text contrast against the background. Self-check rubric: link an external stylesheet correctly; write element, class, and id selectors; explain the cascade and specificity in plain words; choose colors with readable contrast; set font stacks that fall back gracefully.</p>",
      "solution": "<p><strong>Expected result:</strong> Specificity and order decide conflicting rules. <strong>Self-check:</strong> Explain the cascade and specificity in plain words. Fix the weakest rubric point now, while the file is open.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> In Adobe Dreamweaver, run the safety, rights, or accessibility pass for this module: Darken the text or change the pairing until contrast passes; readability outranks brand preference. Apply that call to your styled page and note what you changed. Self-check rubric: link an external stylesheet correctly; write element, class, and id selectors; explain the cascade and specificity in plain words; choose colors with readable contrast; set font stacks that fall back gracefully.</p>",
      "solution": "<p><strong>Expected result:</strong> Low contrast excludes low-vision readers. Adjust the pairing until it passes, then keep the brand color for accents. <strong>Self-check:</strong> Choose colors with readable contrast. A file that fails this pass is not finished, however good it looks.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Export or save your finished work as style.css from Adobe Dreamweaver. Open or preview the exported file outside the editing view (in a browser, viewer, or player as fits) and confirm it matches your work. Self-check rubric: link an external stylesheet correctly; write element, class, and id selectors; explain the cascade and specificity in plain words; choose colors with readable contrast; set font stacks that fall back gracefully.</p>",
      "solution": "<p><strong>Expected result:</strong> style.css exists, opens correctly, and shows the finished styled page. <strong>Self-check:</strong> Set font stacks that fall back gracefully. An export is proven by opening the exported file itself.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Grade your own style.css against the rubric point by point. Fix the single weakest point in Adobe Dreamweaver, re-export, and write three sentences naming what you fixed and what you would improve next time. Self-check rubric: link an external stylesheet correctly; write element, class, and id selectors; explain the cascade and specificity in plain words; choose colors with readable contrast; set font stacks that fall back gracefully.</p>",
      "solution": "<p><strong>Expected result:</strong> A re-exported style.css with the weakest rubric point fixed, plus an honest three-sentence reflection. <strong>Self-check:</strong> Check contrast ratios; use font stacks with fallbacks. This app cannot grade creative files; your rubric judgment is the real assessment.</p>"
    }
  ],
  "quiz": [
    {
      "q": "While building your styled page, you meet the term “CSS”. What does it mean?",
      "choices": [
        "A file of CSS rules linked from HTML pages.",
        "The part of a CSS rule choosing which elements it styles.",
        "The language that styles web pages: color, fonts, spacing, and layout.",
        "A selector styling all elements sharing a class name."
      ],
      "answer": 2,
      "explanation": "Correct: (c). CSS means: The language that styles web pages: color, fonts, spacing, and layout. The other choices are the definitions of Stylesheet, Selector, Class selector, not of CSS."
    },
    {
      "q": "Which term means: A selector styling all elements sharing a class name.",
      "choices": [
        "Cascade",
        "Specificity",
        "Declaration",
        "Class selector"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Class selector is the term for: A selector styling all elements sharing a class name. The other choices name different ideas from this module."
    },
    {
      "q": "In Adobe Dreamweaver, what does “Specificity” mean?",
      "choices": [
        "How precisely a selector targets elements, affecting which rule wins.",
        "One property and value pair inside a CSS rule.",
        "The measured difference between text and background colors.",
        "A list of preferred fonts with fallbacks ending in a generic family."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Specificity means: How precisely a selector targets elements, affecting which rule wins. The other choices are the definitions of Declaration, Contrast ratio, Font stack, not of Specificity."
    },
    {
      "q": "Which of the following is TRUE about Font stack in your styled page?",
      "choices": [
        "CSS kept in its own file and linked from pages.",
        "A list of preferred fonts with fallbacks ending in a generic family.",
        "CSS written directly on an element, hard to maintain at scale.",
        "Some styles passing from parent elements to children automatically."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Font stack: A list of preferred fonts with fallbacks ending in a generic family. The other choices describe External stylesheet, Inline style, Inheritance."
    },
    {
      "q": "During your styled page, you reach the step about selectors aim the rules. Which action is correct?",
      "choices": [
        "Scatter inline styles through every page.",
        "Fight the cascade with ever-stronger hacks.",
        "Pick light gray text on white because it looks elegant.",
        "Classes do most styling work; ids are for unique elements."
      ],
      "answer": 3,
      "explanation": "Correct: (d). Classes do most styling work; ids are for unique elements. Each other choice repeats a common mistake from this module's recap."
    },
    {
      "q": "Your brand color text on white fails contrast checks. What is the safe call?",
      "choices": [
        "Darken the text or change the pairing until contrast passes; readability outranks brand preference.",
        "Ship it because the brand color is fixed.",
        "Ship it since most users can read it.",
        "Ship it with larger text only in the footer."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Low contrast excludes low-vision readers. Adjust the pairing until it passes, then keep the brand color for accents. The other choices put convenience ahead of safety, rights, or accessibility."
    },
    {
      "q": "Which term means: CSS written directly on an element, hard to maintain at scale.",
      "choices": [
        "Inheritance",
        "Inline style",
        "CSS",
        "Stylesheet"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Inline style is the term for: CSS written directly on an element, hard to maintain at scale. The other choices name different ideas from this module."
    },
    {
      "q": "Before exporting your style.css for the styled page, which final habit does this module require?",
      "choices": [
        "Scatter inline styles through every page.",
        "Fight the cascade with ever-stronger hacks.",
        "Check contrast ratios; use font stacks with fallbacks.",
        "Pick light gray text on white because it looks elegant."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Check contrast ratios; use font stacks with fallbacks. Each other choice repeats a common mistake from this module's recap."
    }
  ],
  "studyGuide": "\n<h3>Module 6 — CSS Basics: Selectors, Cascade, Colors & Fonts: Quick Reference</h3>\n<p><strong>Core idea:</strong> Link an external stylesheet correctly.</p>\n<p><strong>Key terms:</strong> CSS · Stylesheet · Selector · Class selector · Cascade · Specificity · Declaration · Contrast ratio.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>One external stylesheet styles the whole site.</li>\n<li>Classes do most styling work; ids are for unique elements.</li>\n<li>Specificity and order decide conflicting rules.</li>\n<li>Check contrast ratios; use font stacks with fallbacks.</li>\n</ul>\n<p><strong>Hands-on:</strong> Open Adobe Dreamweaver, finish the styled page, and export style.css. This app cannot grade your file, so judge it against the assignment rubric.</p>\n<p><strong>Watch out:</strong> Scatter inline styles through every page.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
