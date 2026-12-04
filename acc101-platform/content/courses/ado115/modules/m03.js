// ado115 - Module 3: HTML Skeleton: Doctype, Head, Body & Semantic Landmarks
module.exports = {
  "number": 3,
  "slug": "html-skeleton-semantics",
  "title": "HTML Skeleton: Doctype, Head, Body & Semantic Landmarks",
  "estTime": "3–4 hours",
  "objectives": [
    "Write the HTML skeleton from memory in the right order.",
    "Set the page language and title correctly.",
    "Use header, nav, main, section, and footer landmarks.",
    "Explain what the head holds versus the body.",
    "Check structure with indentation and a browser preview."
  ],
  "sections": [
    {
      "heading": "Every Page Starts the Same Way",
      "html": "<p>An HTML page opens with a doctype declaration, then an html element holding a head and a body. The head carries information about the page: its title, character encoding, and viewport settings.</p>\n<p>The body carries everything visitors see. Skipping the skeleton makes browsers guess, and browsers guess differently.</p>\n"
    },
    {
      "heading": "Title and Language Are Content",
      "html": "<p>The title element names the page in browser tabs, bookmarks, and search results, so write it for humans: “About Us — River Bakery,” not “page2.” The lang attribute on the html element declares the page language, which screen readers use for pronunciation and search engines use for indexing.</p><p><div class=\"callout\"><strong>Key idea:</strong> Write titles for humans and set the page language.</div></p>\n"
    },
    {
      "heading": "Landmarks Give Pages a Map",
      "html": "<p>Semantic landmarks name page regions: header for the top, nav for navigation, main for the primary content, section for grouped content, and footer for the bottom. Screen reader users jump between landmarks the way sighted users scan.</p>\n<p>A page built only from divs is a map with no labels.</p>\n"
    },
    {
      "heading": "Nesting and Indentation",
      "html": "<p>Elements nest inside each other like boxes in boxes, and closing tags must match opening tags in reverse order. Indentation shows the nesting at a glance, so indent children under parents consistently.</p>\n<p>Most beginner HTML errors are nesting errors that indentation would have revealed.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong><ul><li>Skeleton order: doctype, html, head, body.</li><li>Write titles for humans and set the page language.</li><li>Landmarks map the page for assistive technology.</li><li>Indent to reveal nesting errors early.</li></ul></p>\n<p><strong>Common mistake:</strong> Build the whole page from divs with no landmarks.</p>\n<p><strong>Common mistake:</strong> Leave the title as the file name.</p>\n<p><strong>Common mistake:</strong> Close tags in the wrong order and hunt the error blind.</p>\n<p><strong>Ready check:</strong> Open Adobe Dreamweaver, finish the semantic page skeleton, export index.html, and judge it against this module's rubric. This app cannot grade your file, so your honest check is the grade that matters.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Doctype",
      "def": "The opening declaration that tells browsers the page uses modern HTML."
    },
    {
      "term": "Head",
      "def": "The part of an HTML page holding title and settings, not visible content."
    },
    {
      "term": "Body",
      "def": "The part of an HTML page holding visible content."
    },
    {
      "term": "Title element",
      "def": "The page name shown in tabs, bookmarks, and search results."
    },
    {
      "term": "lang attribute",
      "def": "The declaration of the page's language for assistive technology."
    },
    {
      "term": "Meta viewport",
      "def": "The head setting that makes pages scale correctly on mobile screens."
    },
    {
      "term": "Landmark",
      "def": "A semantic region such as header, nav, main, or footer."
    },
    {
      "term": "Semantic HTML",
      "def": "Using elements for their meaning, not just their appearance."
    },
    {
      "term": "Nesting",
      "def": "Placing elements inside other elements in matched pairs."
    },
    {
      "term": "Indentation",
      "def": "Spacing code to show nesting structure clearly."
    },
    {
      "term": "Element",
      "def": "A building block of HTML, such as a paragraph or heading."
    },
    {
      "term": "Tag",
      "def": "The written marker that starts or ends an element."
    }
  ],
  "video": {
    "title": "Learn HTML – Full Tutorial for Beginners",
    "embedUrl": "https://www.youtube.com/embed/kUMe1FH4CHE",
    "note": "Watch the HTML course chapters on the head element and semantic tags, then build your skeleton.",
    "more": [
      {
        "title": "HTML for Beginners (2026): Full Course | Build Your First Website Step by Step",
        "url": "https://www.youtube.com/watch?v=CLBgRf8xUiY"
      },
      {
        "title": "Build a Production-Ready HTML Structure | Semantic HTML, Forms & More",
        "url": "https://www.youtube.com/watch?v=MW4CtsOxx5s"
      },
      {
        "title": "HTML Full Course Tutorial for Beginners - Learn EVERYTHING You Need to Know in Detail 🔍",
        "url": "https://www.youtube.com/watch?v=zutb5Clb_0Y"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Dreamweaver. Open index.html in Dreamweaver Code view and build the full HTML skeleton. Save your work and note the file name you used. Self-check rubric: write the html skeleton from memory in the right order; set the page language and title correctly; use header, nav, main, section, and footer landmarks; explain what the head holds versus the body; check structure with indentation and a browser preview.</p>",
      "solution": "<p><strong>Expected result:</strong> The app is open with a correctly named starting file for the semantic page skeleton. <strong>Self-check:</strong> Write the HTML skeleton from memory in the right order. This app cannot grade your file; judge it against the rubric honestly.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> In Adobe Dreamweaver, add doctype, html with lang, head with title and meta viewport, and body landmarks. Keep the original recoverable (layers, a master copy, or unedited code) while you work. Self-check rubric: write the html skeleton from memory in the right order; set the page language and title correctly; use header, nav, main, section, and footer landmarks; explain what the head holds versus the body; check structure with indentation and a browser preview.</p>",
      "solution": "<p><strong>Expected result:</strong> Skeleton order: doctype, html, head, body. <strong>Self-check:</strong> Set the page language and title correctly. Compare your file against this point before moving on.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> In Adobe Dreamweaver, validate the skeleton structure and preview it in a browser. Self-check rubric: write the html skeleton from memory in the right order; set the page language and title correctly; use header, nav, main, section, and footer landmarks; explain what the head holds versus the body; check structure with indentation and a browser preview.</p>",
      "solution": "<p><strong>Expected result:</strong> Landmarks map the page for assistive technology. <strong>Self-check:</strong> Use header, nav, main, section, and footer landmarks. Fix the weakest rubric point now, while the file is open.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> In Adobe Dreamweaver, run the safety, rights, or accessibility pass for this module: Add the landmarks now; structure is accessibility, not decoration. Apply that call to your semantic page skeleton and note what you changed. Self-check rubric: write the html skeleton from memory in the right order; set the page language and title correctly; use header, nav, main, section, and footer landmarks; explain what the head holds versus the body; check structure with indentation and a browser preview.</p>",
      "solution": "<p><strong>Expected result:</strong> Visual layout does not help screen reader navigation. Semantic structure is part of building the page correctly. <strong>Self-check:</strong> Explain what the head holds versus the body. A file that fails this pass is not finished, however good it looks.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Export or save your finished work as index.html from Adobe Dreamweaver. Open or preview the exported file outside the editing view (in a browser, viewer, or player as fits) and confirm it matches your work. Self-check rubric: write the html skeleton from memory in the right order; set the page language and title correctly; use header, nav, main, section, and footer landmarks; explain what the head holds versus the body; check structure with indentation and a browser preview.</p>",
      "solution": "<p><strong>Expected result:</strong> index.html exists, opens correctly, and shows the finished semantic page skeleton. <strong>Self-check:</strong> Check structure with indentation and a browser preview. An export is proven by opening the exported file itself.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Grade your own index.html against the rubric point by point. Fix the single weakest point in Adobe Dreamweaver, re-export, and write three sentences naming what you fixed and what you would improve next time. Self-check rubric: write the html skeleton from memory in the right order; set the page language and title correctly; use header, nav, main, section, and footer landmarks; explain what the head holds versus the body; check structure with indentation and a browser preview.</p>",
      "solution": "<p><strong>Expected result:</strong> A re-exported index.html with the weakest rubric point fixed, plus an honest three-sentence reflection. <strong>Self-check:</strong> Indent to reveal nesting errors early. This app cannot grade creative files; your rubric judgment is the real assessment.</p>"
    }
  ],
  "quiz": [
    {
      "q": "While building your semantic page skeleton, you meet the term “Doctype”. What does it mean?",
      "choices": [
        "The part of an HTML page holding title and settings, not visible content.",
        "The part of an HTML page holding visible content.",
        "The page name shown in tabs, bookmarks, and search results.",
        "The opening declaration that tells browsers the page uses modern HTML."
      ],
      "answer": 3,
      "explanation": "Correct: (d). Doctype means: The opening declaration that tells browsers the page uses modern HTML. The other choices are the definitions of Head, Body, Title element, not of Doctype."
    },
    {
      "q": "Which term means: The page name shown in tabs, bookmarks, and search results.",
      "choices": [
        "Title element",
        "lang attribute",
        "Meta viewport",
        "Landmark"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Title element is the term for: The page name shown in tabs, bookmarks, and search results. The other choices name different ideas from this module."
    },
    {
      "q": "In Adobe Dreamweaver, what does “Meta viewport” mean?",
      "choices": [
        "A semantic region such as header, nav, main, or footer.",
        "The head setting that makes pages scale correctly on mobile screens.",
        "Using elements for their meaning, not just their appearance.",
        "Placing elements inside other elements in matched pairs."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Meta viewport means: The head setting that makes pages scale correctly on mobile screens. The other choices are the definitions of Landmark, Semantic HTML, Nesting, not of Meta viewport."
    },
    {
      "q": "Which of the following is TRUE about Nesting in your semantic page skeleton?",
      "choices": [
        "Spacing code to show nesting structure clearly.",
        "A building block of HTML, such as a paragraph or heading.",
        "Placing elements inside other elements in matched pairs.",
        "The written marker that starts or ends an element."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Nesting: Placing elements inside other elements in matched pairs. The other choices describe Indentation, Element, Tag."
    },
    {
      "q": "During your semantic page skeleton, you reach the step about title and language are content. Which action is correct?",
      "choices": [
        "Write titles for humans and set the page language.",
        "Build the whole page from divs with no landmarks.",
        "Leave the title as the file name.",
        "Close tags in the wrong order and hunt the error blind."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Write titles for humans and set the page language. Each other choice repeats a common mistake from this module's recap."
    },
    {
      "q": "Your page will be read by screen reader users, but you skipped landmarks to save time. What is the safe call?",
      "choices": [
        "Skip them since the page looks fine.",
        "Add the landmarks now; structure is accessibility, not decoration.",
        "Add them only if someone complains.",
        "Replace landmarks with bold text."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Visual layout does not help screen reader navigation. Semantic structure is part of building the page correctly. The other choices put convenience ahead of safety, rights, or accessibility."
    },
    {
      "q": "Which term means: A building block of HTML, such as a paragraph or heading.",
      "choices": [
        "Tag",
        "Doctype",
        "Element",
        "Head"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Element is the term for: A building block of HTML, such as a paragraph or heading. The other choices name different ideas from this module."
    },
    {
      "q": "Before exporting your index.html for the semantic page skeleton, which final habit does this module require?",
      "choices": [
        "Build the whole page from divs with no landmarks.",
        "Leave the title as the file name.",
        "Close tags in the wrong order and hunt the error blind.",
        "Indent to reveal nesting errors early."
      ],
      "answer": 3,
      "explanation": "Correct: (d). Indent to reveal nesting errors early. Each other choice repeats a common mistake from this module's recap."
    }
  ],
  "studyGuide": "\n<h3>Module 3 — HTML Skeleton: Doctype, Head, Body & Semantic Landmarks: Quick Reference</h3>\n<p><strong>Core idea:</strong> Write the HTML skeleton from memory in the right order.</p>\n<p><strong>Key terms:</strong> Doctype · Head · Body · Title element · lang attribute · Meta viewport · Landmark · Semantic HTML.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Skeleton order: doctype, html, head, body.</li>\n<li>Write titles for humans and set the page language.</li>\n<li>Landmarks map the page for assistive technology.</li>\n<li>Indent to reveal nesting errors early.</li>\n</ul>\n<p><strong>Hands-on:</strong> Open Adobe Dreamweaver, finish the semantic page skeleton, and export index.html. This app cannot grade your file, so judge it against the assignment rubric.</p>\n<p><strong>Watch out:</strong> Build the whole page from divs with no landmarks.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
