// ado115 - Module 7: Box Model & Layout: Margin, Padding, Borders & Display
module.exports = {
  "number": 7,
  "slug": "box-model-layout",
  "title": "Box Model & Layout: Margin, Padding, Borders & Display",
  "estTime": "3–4 hours",
  "objectives": [
    "Name the four box model layers in order.",
    "Compute a box's total width from its parts.",
    "Use box-sizing to make sizing predictable.",
    "Center a block with automatic margins.",
    "Tell block and inline display apart."
  ],
  "sections": [
    {
      "heading": "Every Element Is a Box",
      "html": "<p>CSS treats every element as a rectangular box with four layers: content in the middle, padding around the content, a border around the padding, and margin outside the border. Padding is space inside the box that takes the background color; margin is space outside that separates boxes.</p>\n<p>Confusing the two is the most common beginner layout bug.</p>\n"
    },
    {
      "heading": "The Math of Total Width",
      "html": "<p>By default, a box's total width equals content width plus left and right padding plus left and right borders. A 600-pixel content width with 20 pixels of padding and 2-pixel borders on each side totals 644 pixels.</p>\n<p>Layouts break when this math is ignored and boxes no longer fit their containers.</p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Total width adds padding and borders to content width by default.</div></p>\n"
    },
    {
      "heading": "box-sizing Ends the Surprise",
      "html": "<p>Setting box-sizing: border-box makes the declared width include padding and borders, so a 600-pixel box stays 600 pixels. Modern sites apply it everywhere for predictable sizing.</p>\n<p>Learn the default math first, then adopt border-box knowingly.</p>\n"
    },
    {
      "heading": "Display and Centering",
      "html": "<p>Block elements stack vertically and take available width; inline elements flow within text. A block with a set width centers with automatic left and right margins.</p>\n<p>Knowing display types explains why some elements refuse to sit side by side until flexbox or grid arrives.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong><ul><li>Box layers: content, padding, border, margin.</li><li>Total width adds padding and borders to content width by default.</li><li>border-box makes declared width include padding and borders.</li><li>Auto side margins center a block with a set width.</li></ul></p>\n<p><strong>Common mistake:</strong> Use margin where padding was needed and wonder where the background went.</p>\n<p><strong>Common mistake:</strong> Ignore padding and borders in width math.</p>\n<p><strong>Common mistake:</strong> Center text with spaces instead of margins.</p>\n<p><strong>Ready check:</strong> Open Adobe Dreamweaver, finish the boxed layout page, export style.css, and judge it against this module's rubric. This app cannot grade your file, so your honest check is the grade that matters.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Box model",
      "def": "The CSS system of content, padding, border, and margin around every element."
    },
    {
      "term": "Content",
      "def": "The text or media inside a box."
    },
    {
      "term": "Padding",
      "def": "Space inside a box between content and border."
    },
    {
      "term": "Border",
      "def": "The line drawn around a box's padding."
    },
    {
      "term": "Margin",
      "def": "Space outside a box separating it from neighbors."
    },
    {
      "term": "box-sizing",
      "def": "The property deciding whether width includes padding and borders."
    },
    {
      "term": "Block element",
      "def": "An element stacking vertically and taking available width."
    },
    {
      "term": "Inline element",
      "def": "An element flowing within text without starting a new line."
    },
    {
      "term": "Total width",
      "def": "Content width plus horizontal padding and borders, by default."
    },
    {
      "term": "Container",
      "def": "An element holding other elements inside it."
    },
    {
      "term": "Overflow",
      "def": "Content spilling outside its box or screen area."
    },
    {
      "term": "Auto margins",
      "def": "Automatic side margins that center a sized block."
    }
  ],
  "video": {
    "title": "HTML & CSS in Webflow: Box Model, Flexbox and Grid Explained | Webflow Course Lesson 4",
    "embedUrl": "https://www.youtube.com/embed/bGR4MEk5rHc",
    "note": "Watch the box model lesson, then compute and center your own content column.",
    "more": [
      {
        "title": "CSS Full Course Tutorial for Beginners - Learn EVERYTHING You Need to Know in Detail 🔍",
        "url": "https://www.youtube.com/watch?v=-G-zic_LS0A"
      },
      {
        "title": "How to Center a Div in CSS (2026) | Flexbox & Grid, Horizontally and Vertically",
        "url": "https://www.youtube.com/watch?v=KCyvYChrWp8"
      },
      {
        "title": "How to Center a Div in CSS — 5 Methods That Actually Work (2026)",
        "url": "https://www.youtube.com/watch?v=wXgUyUsK-bc"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Dreamweaver. Open style.css in Dreamweaver and add box model rules for your main content area. Save your work and note the file name you used. Self-check rubric: name the four box model layers in order; compute a box's total width from its parts; use box-sizing to make sizing predictable; center a block with automatic margins; tell block and inline display apart.</p>",
      "solution": "<p><strong>Expected result:</strong> The app is open with a correctly named starting file for the boxed layout page. <strong>Self-check:</strong> Name the four box model layers in order. This app cannot grade your file; judge it against the rubric honestly.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> In Adobe Dreamweaver, set width, padding, border, and margin, then compute the total box width. Keep the original recoverable (layers, a master copy, or unedited code) while you work. Self-check rubric: name the four box model layers in order; compute a box's total width from its parts; use box-sizing to make sizing predictable; center a block with automatic margins; tell block and inline display apart.</p>",
      "solution": "<p><strong>Expected result:</strong> Box layers: content, padding, border, margin. <strong>Self-check:</strong> Compute a box's total width from its parts. Compare your file against this point before moving on.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> In Adobe Dreamweaver, center the content column and verify the math in the browser. Self-check rubric: name the four box model layers in order; compute a box's total width from its parts; use box-sizing to make sizing predictable; center a block with automatic margins; tell block and inline display apart.</p>",
      "solution": "<p><strong>Expected result:</strong> border-box makes declared width include padding and borders. <strong>Self-check:</strong> Use box-sizing to make sizing predictable. Fix the weakest rubric point now, while the file is open.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> In Adobe Dreamweaver, run the safety, rights, or accessibility pass for this module: Fix the sizing with flexible widths and border-box, then test at phone width before publishing. Apply that call to your boxed layout page and note what you changed. Self-check rubric: name the four box model layers in order; compute a box's total width from its parts; use box-sizing to make sizing predictable; center a block with automatic margins; tell block and inline display apart.</p>",
      "solution": "<p><strong>Expected result:</strong> Most visitors may be on phones. A layout that overflows there is broken for them, whatever desktop shows. <strong>Self-check:</strong> Center a block with automatic margins. A file that fails this pass is not finished, however good it looks.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Export or save your finished work as style.css from Adobe Dreamweaver. Open or preview the exported file outside the editing view (in a browser, viewer, or player as fits) and confirm it matches your work. Self-check rubric: name the four box model layers in order; compute a box's total width from its parts; use box-sizing to make sizing predictable; center a block with automatic margins; tell block and inline display apart.</p>",
      "solution": "<p><strong>Expected result:</strong> style.css exists, opens correctly, and shows the finished boxed layout page. <strong>Self-check:</strong> Tell block and inline display apart. An export is proven by opening the exported file itself.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Grade your own style.css against the rubric point by point. Fix the single weakest point in Adobe Dreamweaver, re-export, and write three sentences naming what you fixed and what you would improve next time. Self-check rubric: name the four box model layers in order; compute a box's total width from its parts; use box-sizing to make sizing predictable; center a block with automatic margins; tell block and inline display apart.</p>",
      "solution": "<p><strong>Expected result:</strong> A re-exported style.css with the weakest rubric point fixed, plus an honest three-sentence reflection. <strong>Self-check:</strong> Auto side margins center a block with a set width. This app cannot grade creative files; your rubric judgment is the real assessment.</p>"
    }
  ],
  "quiz": [
    {
      "q": "While building your boxed layout page, you meet the term “Box model”. What does it mean?",
      "choices": [
        "The text or media inside a box.",
        "Space inside a box between content and border.",
        "The line drawn around a box's padding.",
        "The CSS system of content, padding, border, and margin around every element."
      ],
      "answer": 3,
      "explanation": "Correct: (d). Box model means: The CSS system of content, padding, border, and margin around every element. The other choices are the definitions of Content, Padding, Border, not of Box model."
    },
    {
      "q": "Which term means: The line drawn around a box's padding.",
      "choices": [
        "Border",
        "Margin",
        "box-sizing",
        "Block element"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Border is the term for: The line drawn around a box's padding. The other choices name different ideas from this module."
    },
    {
      "q": "In Adobe Dreamweaver, what does “box-sizing” mean?",
      "choices": [
        "An element stacking vertically and taking available width.",
        "The property deciding whether width includes padding and borders.",
        "An element flowing within text without starting a new line.",
        "Content width plus horizontal padding and borders, by default."
      ],
      "answer": 1,
      "explanation": "Correct: (b). box-sizing means: The property deciding whether width includes padding and borders. The other choices are the definitions of Block element, Inline element, Total width, not of box-sizing."
    },
    {
      "q": "Which of the following is TRUE about Total width in your boxed layout page?",
      "choices": [
        "An element holding other elements inside it.",
        "Content spilling outside its box or screen area.",
        "Content width plus horizontal padding and borders, by default.",
        "Automatic side margins that center a sized block."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Total width: Content width plus horizontal padding and borders, by default. The other choices describe Container, Overflow, Auto margins."
    },
    {
      "q": "During your boxed layout page, you reach the step about the math of total width. Which action is correct?",
      "choices": [
        "Total width adds padding and borders to content width by default.",
        "Use margin where padding was needed and wonder where the background went.",
        "Ignore padding and borders in width math.",
        "Center text with spaces instead of margins."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Total width adds padding and borders to content width by default. Each other choice repeats a common mistake from this module's recap."
    },
    {
      "q": "Your layout works at desktop width but boxes overflow on a phone. What is the safe call?",
      "choices": [
        "Publish because desktop looks right.",
        "Fix the sizing with flexible widths and border-box, then test at phone width before publishing.",
        "Publish and tell phone users to rotate.",
        "Publish with a note that mobile is coming."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Most visitors may be on phones. A layout that overflows there is broken for them, whatever desktop shows. The other choices put convenience ahead of safety, rights, or accessibility."
    },
    {
      "q": "Which term means: Content spilling outside its box or screen area.",
      "choices": [
        "Auto margins",
        "Box model",
        "Overflow",
        "Content"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Overflow is the term for: Content spilling outside its box or screen area. The other choices name different ideas from this module."
    },
    {
      "q": "Before exporting your style.css for the boxed layout page, which final habit does this module require?",
      "choices": [
        "Use margin where padding was needed and wonder where the background went.",
        "Ignore padding and borders in width math.",
        "Center text with spaces instead of margins.",
        "Auto side margins center a block with a set width."
      ],
      "answer": 3,
      "explanation": "Correct: (d). Auto side margins center a block with a set width. Each other choice repeats a common mistake from this module's recap."
    }
  ],
  "studyGuide": "\n<h3>Module 7 — Box Model & Layout: Margin, Padding, Borders & Display: Quick Reference</h3>\n<p><strong>Core idea:</strong> Name the four box model layers in order.</p>\n<p><strong>Key terms:</strong> Box model · Content · Padding · Border · Margin · box-sizing · Block element · Inline element.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Box layers: content, padding, border, margin.</li>\n<li>Total width adds padding and borders to content width by default.</li>\n<li>border-box makes declared width include padding and borders.</li>\n<li>Auto side margins center a block with a set width.</li>\n</ul>\n<p><strong>Hands-on:</strong> Open Adobe Dreamweaver, finish the boxed layout page, and export style.css. This app cannot grade your file, so judge it against the assignment rubric.</p>\n<p><strong>Watch out:</strong> Use margin where padding was needed and wonder where the background went.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
