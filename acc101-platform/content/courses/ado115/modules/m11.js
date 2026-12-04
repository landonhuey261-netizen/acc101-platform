// ado115 - Module 11: Bootstrap in Dreamweaver & Components: Navbars, Cards & Carousels
module.exports = {
  "number": 11,
  "slug": "bootstrap-components",
  "title": "Bootstrap in Dreamweaver & Components: Navbars, Cards & Carousels",
  "estTime": "3–4 hours",
  "objectives": [
    "Explain what Bootstrap provides and what it does not.",
    "Use the Bootstrap grid with containers, rows, and columns.",
    "Add navbar and card components with correct classes.",
    "Customize Bootstrap with your own CSS without breaking it.",
    "Check components for keyboard access and contrast."
  ],
  "sections": [
    {
      "heading": "Bootstrap Is a Starter Kit",
      "html": "<p>Bootstrap is a CSS and JavaScript framework providing a responsive grid and ready components such as navbars, cards, buttons, and carousels. Dreamweaver can start pages from Bootstrap templates and insert components visually.</p>\n<p>The framework speeds layout work, but your HTML structure and accessibility duties remain yours.</p>\n"
    },
    {
      "heading": "The Grid in Classes",
      "html": "<p>Bootstrap's grid uses containers holding rows holding columns, with classes controlling column widths at each breakpoint. Twelve columns divide the row, so col-md-6 means half width on medium screens and up.</p>\n<p>Reading the classes tells you the layout without opening the CSS.</p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Containers, rows, and columns form the grid.</div></p>\n"
    },
    {
      "heading": "Components Need Real Structure",
      "html": "<p>A navbar component still needs a nav landmark, real links, and a button that works by keyboard. Cards still need headings and meaningful link text.</p>\n<p>Components pasted without structure look finished and fail the users who navigate by headings, links, and keys.</p>\n"
    },
    {
      "heading": "Customize Without Fighting",
      "html": "<p>Override Bootstrap styles in your own stylesheet loaded after Bootstrap's, changing variables and component colors there. Editing the framework files themselves makes updates destructive.</p>\n<p>Check contrast on customized buttons and focus visibility on interactive components before publishing.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong><ul><li>Bootstrap provides grid and components; structure remains your job.</li><li>Containers, rows, and columns form the grid.</li><li>Components need landmarks, headings, and keyboard support.</li><li>Override in your own stylesheet, never in framework files.</li></ul></p>\n<p><strong>Common mistake:</strong> Paste components with no landmarks or headings.</p>\n<p><strong>Common mistake:</strong> Edit Bootstrap's own CSS files.</p>\n<p><strong>Common mistake:</strong> Trust component defaults for contrast without checking.</p>\n<p><strong>Ready check:</strong> Open Adobe Dreamweaver, finish the Bootstrap component page, export bootstrap.html, and judge it against this module's rubric. This app cannot grade your file, so your honest check is the grade that matters.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Bootstrap",
      "def": "A CSS and JavaScript framework with a responsive grid and components."
    },
    {
      "term": "Framework",
      "def": "A starter system of code that pages build on."
    },
    {
      "term": "Container",
      "def": "The Bootstrap wrapper that centers and pads page content."
    },
    {
      "term": "Row",
      "def": "A Bootstrap grid line holding columns."
    },
    {
      "term": "Column class",
      "def": "A class such as col-md-6 setting width at a breakpoint."
    },
    {
      "term": "Navbar",
      "def": "A navigation bar component, usually at the page top."
    },
    {
      "term": "Card",
      "def": "A boxed component holding an image, heading, and text."
    },
    {
      "term": "Carousel",
      "def": "A rotating slideshow component needing pause controls."
    },
    {
      "term": "Component",
      "def": "A ready-made interface piece such as a button or card."
    },
    {
      "term": "Override",
      "def": "Your CSS rule replacing a framework default."
    },
    {
      "term": "Breakpoint",
      "def": "A width where Bootstrap column classes change layout."
    },
    {
      "term": "Focus visible",
      "def": "A clear outline showing keyboard focus position."
    }
  ],
  "video": {
    "title": "Creating a responsive Web Page with Dreamweaver + Bootstrap (part 1)",
    "embedUrl": "https://www.youtube.com/embed/jso2yuCKjUM",
    "note": "Watch the Dreamweaver Bootstrap page build, then assemble your component page.",
    "more": [
      {
        "title": "Make money building Responsive BootStrap websites - Dreamweaver Tutorial [1/54]",
        "url": "https://www.youtube.com/watch?v=JJe36NjN2QE"
      },
      {
        "title": "How to Create a Responsive Bootstrap Card Layout | Bootstrap 5 Tutorial",
        "url": "https://www.youtube.com/watch?v=Dyq5ajyTWmU"
      },
      {
        "title": "Build A Responsive Bootstrap Website A Full Screen Image Slider using Bootstrap 4, HTML5 & CSS3",
        "url": "https://www.youtube.com/watch?v=Thw33qJ5DXo"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Dreamweaver. Create a Bootstrap starter page in Dreamweaver and inspect its grid classes. Save your work and note the file name you used. Self-check rubric: explain what bootstrap provides and what it does not; use the bootstrap grid with containers, rows, and columns; add navbar and card components with correct classes; customize bootstrap with your own css without breaking it; check components for keyboard access and contrast.</p>",
      "solution": "<p><strong>Expected result:</strong> The app is open with a correctly named starting file for the Bootstrap component page. <strong>Self-check:</strong> Explain what Bootstrap provides and what it does not. This app cannot grade your file; judge it against the rubric honestly.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> In Adobe Dreamweaver, build a navbar and a card row with Bootstrap classes. Keep the original recoverable (layers, a master copy, or unedited code) while you work. Self-check rubric: explain what bootstrap provides and what it does not; use the bootstrap grid with containers, rows, and columns; add navbar and card components with correct classes; customize bootstrap with your own css without breaking it; check components for keyboard access and contrast.</p>",
      "solution": "<p><strong>Expected result:</strong> Bootstrap provides grid and components; structure remains your job. <strong>Self-check:</strong> Use the Bootstrap grid with containers, rows, and columns. Compare your file against this point before moving on.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> In Adobe Dreamweaver, check the components by keyboard and fix any focus or contrast problem. Self-check rubric: explain what bootstrap provides and what it does not; use the bootstrap grid with containers, rows, and columns; add navbar and card components with correct classes; customize bootstrap with your own css without breaking it; check components for keyboard access and contrast.</p>",
      "solution": "<p><strong>Expected result:</strong> Components need landmarks, headings, and keyboard support. <strong>Self-check:</strong> Add navbar and card components with correct classes. Fix the weakest rubric point now, while the file is open.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> In Adobe Dreamweaver, run the safety, rights, or accessibility pass for this module: Add pause controls and keyboard support, or replace it with a static layout everyone can use. Apply that call to your Bootstrap component page and note what you changed. Self-check rubric: explain what bootstrap provides and what it does not; use the bootstrap grid with containers, rows, and columns; add navbar and card components with correct classes; customize bootstrap with your own css without breaking it; check components for keyboard access and contrast.</p>",
      "solution": "<p><strong>Expected result:</strong> Motion that cannot be paused excludes users. Components must work by keyboard or be replaced. <strong>Self-check:</strong> Customize Bootstrap with your own CSS without breaking it. A file that fails this pass is not finished, however good it looks.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Export or save your finished work as bootstrap.html from Adobe Dreamweaver. Open or preview the exported file outside the editing view (in a browser, viewer, or player as fits) and confirm it matches your work. Self-check rubric: explain what bootstrap provides and what it does not; use the bootstrap grid with containers, rows, and columns; add navbar and card components with correct classes; customize bootstrap with your own css without breaking it; check components for keyboard access and contrast.</p>",
      "solution": "<p><strong>Expected result:</strong> bootstrap.html exists, opens correctly, and shows the finished Bootstrap component page. <strong>Self-check:</strong> Check components for keyboard access and contrast. An export is proven by opening the exported file itself.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Grade your own bootstrap.html against the rubric point by point. Fix the single weakest point in Adobe Dreamweaver, re-export, and write three sentences naming what you fixed and what you would improve next time. Self-check rubric: explain what bootstrap provides and what it does not; use the bootstrap grid with containers, rows, and columns; add navbar and card components with correct classes; customize bootstrap with your own css without breaking it; check components for keyboard access and contrast.</p>",
      "solution": "<p><strong>Expected result:</strong> A re-exported bootstrap.html with the weakest rubric point fixed, plus an honest three-sentence reflection. <strong>Self-check:</strong> Override in your own stylesheet, never in framework files. This app cannot grade creative files; your rubric judgment is the real assessment.</p>"
    }
  ],
  "quiz": [
    {
      "q": "While building your Bootstrap component page, you meet the term “Bootstrap”. What does it mean?",
      "choices": [
        "A starter system of code that pages build on.",
        "The Bootstrap wrapper that centers and pads page content.",
        "A Bootstrap grid line holding columns.",
        "A CSS and JavaScript framework with a responsive grid and components."
      ],
      "answer": 3,
      "explanation": "Correct: (d). Bootstrap means: A CSS and JavaScript framework with a responsive grid and components. The other choices are the definitions of Framework, Container, Row, not of Bootstrap."
    },
    {
      "q": "Which term means: A Bootstrap grid line holding columns.",
      "choices": [
        "Row",
        "Column class",
        "Navbar",
        "Card"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Row is the term for: A Bootstrap grid line holding columns. The other choices name different ideas from this module."
    },
    {
      "q": "In Adobe Dreamweaver, what does “Navbar” mean?",
      "choices": [
        "A boxed component holding an image, heading, and text.",
        "A navigation bar component, usually at the page top.",
        "A rotating slideshow component needing pause controls.",
        "A ready-made interface piece such as a button or card."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Navbar means: A navigation bar component, usually at the page top. The other choices are the definitions of Card, Carousel, Component, not of Navbar."
    },
    {
      "q": "Which of the following is TRUE about Component in your Bootstrap component page?",
      "choices": [
        "Your CSS rule replacing a framework default.",
        "A width where Bootstrap column classes change layout.",
        "A ready-made interface piece such as a button or card.",
        "A clear outline showing keyboard focus position."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Component: A ready-made interface piece such as a button or card. The other choices describe Override, Breakpoint, Focus visible."
    },
    {
      "q": "During your Bootstrap component page, you reach the step about the grid in classes. Which action is correct?",
      "choices": [
        "Containers, rows, and columns form the grid.",
        "Paste components with no landmarks or headings.",
        "Edit Bootstrap's own CSS files.",
        "Trust component defaults for contrast without checking."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Containers, rows, and columns form the grid. Each other choice repeats a common mistake from this module's recap."
    },
    {
      "q": "Your Bootstrap carousel auto-plays and cannot be paused by keyboard. What is the safe call?",
      "choices": [
        "Ship it because carousels are expected.",
        "Add pause controls and keyboard support, or replace it with a static layout everyone can use.",
        "Ship it since mouse users can pause on hover.",
        "Ship it with faster rotation."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Motion that cannot be paused excludes users. Components must work by keyboard or be replaced. The other choices put convenience ahead of safety, rights, or accessibility."
    },
    {
      "q": "Which term means: A width where Bootstrap column classes change layout.",
      "choices": [
        "Focus visible",
        "Bootstrap",
        "Breakpoint",
        "Framework"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Breakpoint is the term for: A width where Bootstrap column classes change layout. The other choices name different ideas from this module."
    },
    {
      "q": "Before exporting your bootstrap.html for the Bootstrap component page, which final habit does this module require?",
      "choices": [
        "Paste components with no landmarks or headings.",
        "Edit Bootstrap's own CSS files.",
        "Trust component defaults for contrast without checking.",
        "Override in your own stylesheet, never in framework files."
      ],
      "answer": 3,
      "explanation": "Correct: (d). Override in your own stylesheet, never in framework files. Each other choice repeats a common mistake from this module's recap."
    }
  ],
  "studyGuide": "\n<h3>Module 11 — Bootstrap in Dreamweaver & Components: Navbars, Cards & Carousels: Quick Reference</h3>\n<p><strong>Core idea:</strong> Explain what Bootstrap provides and what it does not.</p>\n<p><strong>Key terms:</strong> Bootstrap · Framework · Container · Row · Column class · Navbar · Card · Carousel.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Bootstrap provides grid and components; structure remains your job.</li>\n<li>Containers, rows, and columns form the grid.</li>\n<li>Components need landmarks, headings, and keyboard support.</li>\n<li>Override in your own stylesheet, never in framework files.</li>\n</ul>\n<p><strong>Hands-on:</strong> Open Adobe Dreamweaver, finish the Bootstrap component page, and export bootstrap.html. This app cannot grade your file, so judge it against the assignment rubric.</p>\n<p><strong>Watch out:</strong> Paste components with no landmarks or headings.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
