// ado115 - Module 8: Flexbox & Grid: Modern Page Layouts
module.exports = {
  "number": 8,
  "slug": "flexbox-grid",
  "title": "Flexbox & Grid: Modern Page Layouts",
  "estTime": "3–4 hours",
  "objectives": [
    "Use flexbox for one-direction layouts such as nav bars.",
    "Use grid for two-direction layouts such as card galleries.",
    "Control alignment and gaps deliberately.",
    "Combine flexbox and grid on one page appropriately.",
    "Check layouts at narrow widths and fix crowding."
  ],
  "sections": [
    {
      "heading": "Flexbox Lines Things Up",
      "html": "<p>Flexbox arranges items along one direction: a row or a column. It shines for navigation bars, button groups, and centering content, because alignment along both axes takes two properties.</p>\n<p>Items can grow, shrink, and wrap as space changes, which makes flexbox naturally forgiving.</p>\n"
    },
    {
      "heading": "Grid Builds Two-Dimensional Layouts",
      "html": "<p>Grid arranges items in rows and columns together, like a card gallery or a page skeleton. Columns can be fixed, fractional, or repeating, and gaps separate tracks cleanly.</p>\n<p>When a layout has both rows and columns to control, grid is the honest tool.</p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Gap spaces items cleanly in both systems.</div></p>\n"
    },
    {
      "heading": "Alignment and Gaps",
      "html": "<p>Both systems align items with properties such as justify-content and align-items, and both support gap for spacing between items. Gap replaces the old habit of margins on every item, which collapsed unevenly at edges.</p>\n<p>Set alignment on the container, not on each child, and layouts stay predictable.</p>\n"
    },
    {
      "heading": "Choosing Between Them",
      "html": "<p>Use flexbox when content should flow in one direction and size itself; use grid when you are placing items into a deliberate two-dimensional structure. Real pages mix both: grid for the page frame, flexbox inside the header and cards.</p>\n<p>The choice is about the layout's shape, not fashion.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong><ul><li>Flexbox arranges one direction; grid arranges rows and columns.</li><li>Gap spaces items cleanly in both systems.</li><li>Set alignment on the container.</li><li>Mix grid frames with flexbox components.</li></ul></p>\n<p><strong>Common mistake:</strong> Force a card gallery into flexbox rows with manual breaks.</p>\n<p><strong>Common mistake:</strong> Add margins to every item instead of using gap.</p>\n<p><strong>Common mistake:</strong> Align each child individually instead of the container.</p>\n<p><strong>Ready check:</strong> Open Adobe Dreamweaver, finish the card layout page, export cards.html, and judge it against this module's rubric. This app cannot grade your file, so your honest check is the grade that matters.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Flexbox",
      "def": "The CSS layout system arranging items along one direction."
    },
    {
      "term": "Grid",
      "def": "The CSS layout system arranging items in rows and columns."
    },
    {
      "term": "Container",
      "def": "The parent element whose display property starts flex or grid layout."
    },
    {
      "term": "Item",
      "def": "A child element placed by a flex or grid container."
    },
    {
      "term": "justify-content",
      "def": "Alignment of items along the main axis."
    },
    {
      "term": "align-items",
      "def": "Alignment of items along the cross axis."
    },
    {
      "term": "Gap",
      "def": "Space between flex or grid items set on the container."
    },
    {
      "term": "Fractional unit",
      "def": "The fr unit dividing grid space proportionally."
    },
    {
      "term": "Wrap",
      "def": "Flex items moving to a new line when space runs out."
    },
    {
      "term": "Track",
      "def": "One row or column line-space in a grid."
    },
    {
      "term": "Main axis",
      "def": "The direction flex items flow, row or column."
    },
    {
      "term": "Reading order",
      "def": "The order assistive technology meets content, set by code order."
    }
  ],
  "video": {
    "title": "CSS Layout: Flexbox and Grid from MDN",
    "embedUrl": "https://www.youtube.com/embed/TGPzj9P8itM",
    "note": "Watch the flexbox and grid lessons, then build your card layout.",
    "more": [
      {
        "title": "CSS Tutorial for Beginners | Part 3 — Flexbox, Grid & Responsive Design | Web Development Course",
        "url": "https://www.youtube.com/watch?v=hIPP_JvKBjM"
      },
      {
        "title": "CSS Flexbox Complete Guide Master Flex Containers & Items Easily",
        "url": "https://www.youtube.com/watch?v=C9blB6Kw0LI"
      },
      {
        "title": "How to Center a Div in CSS (2026) | Flexbox & Grid, Horizontally and Vertically",
        "url": "https://www.youtube.com/watch?v=KCyvYChrWp8"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Dreamweaver. Create cards.html in Dreamweaver with a header, a card row, and a footer. Save your work and note the file name you used. Self-check rubric: use flexbox for one-direction layouts such as nav bars; use grid for two-direction layouts such as card galleries; control alignment and gaps deliberately; combine flexbox and grid on one page appropriately; check layouts at narrow widths and fix crowding.</p>",
      "solution": "<p><strong>Expected result:</strong> The app is open with a correctly named starting file for the card layout page. <strong>Self-check:</strong> Use flexbox for one-direction layouts such as nav bars. This app cannot grade your file; judge it against the rubric honestly.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> In Adobe Dreamweaver, lay out the header with flexbox and the cards with grid. Keep the original recoverable (layers, a master copy, or unedited code) while you work. Self-check rubric: use flexbox for one-direction layouts such as nav bars; use grid for two-direction layouts such as card galleries; control alignment and gaps deliberately; combine flexbox and grid on one page appropriately; check layouts at narrow widths and fix crowding.</p>",
      "solution": "<p><strong>Expected result:</strong> Flexbox arranges one direction; grid arranges rows and columns. <strong>Self-check:</strong> Use grid for two-direction layouts such as card galleries. Compare your file against this point before moving on.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> In Adobe Dreamweaver, add gaps and alignment, then test the page at narrow width. Self-check rubric: use flexbox for one-direction layouts such as nav bars; use grid for two-direction layouts such as card galleries; control alignment and gaps deliberately; combine flexbox and grid on one page appropriately; check layouts at narrow widths and fix crowding.</p>",
      "solution": "<p><strong>Expected result:</strong> Set alignment on the container. <strong>Self-check:</strong> Control alignment and gaps deliberately. Fix the weakest rubric point now, while the file is open.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> In Adobe Dreamweaver, run the safety, rights, or accessibility pass for this module: Keep code order logical and let layout follow it, so keyboard and screen reader order match the visual order. Apply that call to your card layout page and note what you changed. Self-check rubric: use flexbox for one-direction layouts such as nav bars; use grid for two-direction layouts such as card galleries; control alignment and gaps deliberately; combine flexbox and grid on one page appropriately; check layouts at narrow widths and fix crowding.</p>",
      "solution": "<p><strong>Expected result:</strong> Visual reordering that breaks reading order excludes keyboard and screen reader users. Structure first, layout second. <strong>Self-check:</strong> Combine flexbox and grid on one page appropriately. A file that fails this pass is not finished, however good it looks.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Export or save your finished work as cards.html from Adobe Dreamweaver. Open or preview the exported file outside the editing view (in a browser, viewer, or player as fits) and confirm it matches your work. Self-check rubric: use flexbox for one-direction layouts such as nav bars; use grid for two-direction layouts such as card galleries; control alignment and gaps deliberately; combine flexbox and grid on one page appropriately; check layouts at narrow widths and fix crowding.</p>",
      "solution": "<p><strong>Expected result:</strong> cards.html exists, opens correctly, and shows the finished card layout page. <strong>Self-check:</strong> Check layouts at narrow widths and fix crowding. An export is proven by opening the exported file itself.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Grade your own cards.html against the rubric point by point. Fix the single weakest point in Adobe Dreamweaver, re-export, and write three sentences naming what you fixed and what you would improve next time. Self-check rubric: use flexbox for one-direction layouts such as nav bars; use grid for two-direction layouts such as card galleries; control alignment and gaps deliberately; combine flexbox and grid on one page appropriately; check layouts at narrow widths and fix crowding.</p>",
      "solution": "<p><strong>Expected result:</strong> A re-exported cards.html with the weakest rubric point fixed, plus an honest three-sentence reflection. <strong>Self-check:</strong> Mix grid frames with flexbox components. This app cannot grade creative files; your rubric judgment is the real assessment.</p>"
    }
  ],
  "quiz": [
    {
      "q": "While building your card layout page, you meet the term “Flexbox”. What does it mean?",
      "choices": [
        "The CSS layout system arranging items along one direction.",
        "The CSS layout system arranging items in rows and columns.",
        "The parent element whose display property starts flex or grid layout.",
        "A child element placed by a flex or grid container."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Flexbox means: The CSS layout system arranging items along one direction. The other choices are the definitions of Grid, Container, Item, not of Flexbox."
    },
    {
      "q": "Which term means: A child element placed by a flex or grid container.",
      "choices": [
        "justify-content",
        "Item",
        "align-items",
        "Gap"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Item is the term for: A child element placed by a flex or grid container. The other choices name different ideas from this module."
    },
    {
      "q": "In Adobe Dreamweaver, what does “align-items” mean?",
      "choices": [
        "Space between flex or grid items set on the container.",
        "The fr unit dividing grid space proportionally.",
        "Alignment of items along the cross axis.",
        "Flex items moving to a new line when space runs out."
      ],
      "answer": 2,
      "explanation": "Correct: (c). align-items means: Alignment of items along the cross axis. The other choices are the definitions of Gap, Fractional unit, Wrap, not of align-items."
    },
    {
      "q": "Which of the following is TRUE about Wrap in your card layout page?",
      "choices": [
        "One row or column line-space in a grid.",
        "The direction flex items flow, row or column.",
        "The order assistive technology meets content, set by code order.",
        "Flex items moving to a new line when space runs out."
      ],
      "answer": 3,
      "explanation": "Correct: (d). Wrap: Flex items moving to a new line when space runs out. The other choices describe Track, Main axis, Reading order."
    },
    {
      "q": "During your card layout page, you reach the step about grid builds two-dimensional layouts. Which action is correct?",
      "choices": [
        "Force a card gallery into flexbox rows with manual breaks.",
        "Gap spaces items cleanly in both systems.",
        "Add margins to every item instead of using gap.",
        "Align each child individually instead of the container."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Gap spaces items cleanly in both systems. Each other choice repeats a common mistake from this module's recap."
    },
    {
      "q": "Your card grid looks fine but keyboard focus jumps illogically because visual order differs from code order. What is the safe call?",
      "choices": [
        "Ship it because mouse users see no problem.",
        "Ship it since the grid looks modern.",
        "Keep code order logical and let layout follow it, so keyboard and screen reader order match the visual order.",
        "Ship it and reorder visually only."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Visual reordering that breaks reading order excludes keyboard and screen reader users. Structure first, layout second. The other choices put convenience ahead of safety, rights, or accessibility."
    },
    {
      "q": "Which term means: The direction flex items flow, row or column.",
      "choices": [
        "Reading order",
        "Flexbox",
        "Grid",
        "Main axis"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Main axis is the term for: The direction flex items flow, row or column. The other choices name different ideas from this module."
    },
    {
      "q": "Before exporting your cards.html for the card layout page, which final habit does this module require?",
      "choices": [
        "Mix grid frames with flexbox components.",
        "Force a card gallery into flexbox rows with manual breaks.",
        "Add margins to every item instead of using gap.",
        "Align each child individually instead of the container."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Mix grid frames with flexbox components. Each other choice repeats a common mistake from this module's recap."
    }
  ],
  "studyGuide": "\n<h3>Module 8 — Flexbox & Grid: Modern Page Layouts: Quick Reference</h3>\n<p><strong>Core idea:</strong> Use flexbox for one-direction layouts such as nav bars.</p>\n<p><strong>Key terms:</strong> Flexbox · Grid · Container · Item · justify-content · align-items · Gap · Fractional unit.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Flexbox arranges one direction; grid arranges rows and columns.</li>\n<li>Gap spaces items cleanly in both systems.</li>\n<li>Set alignment on the container.</li>\n<li>Mix grid frames with flexbox components.</li>\n</ul>\n<p><strong>Hands-on:</strong> Open Adobe Dreamweaver, finish the card layout page, and export cards.html. This app cannot grade your file, so judge it against the assignment rubric.</p>\n<p><strong>Watch out:</strong> Force a card gallery into flexbox rows with manual breaks.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
