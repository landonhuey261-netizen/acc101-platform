// ado115 - Module 9: Responsive Design: Media Queries, Breakpoints & Mobile-First
module.exports = {
  "number": 9,
  "slug": "responsive-design",
  "title": "Responsive Design: Media Queries, Breakpoints & Mobile-First",
  "estTime": "3–4 hours",
  "objectives": [
    "Explain responsive design and why it is required.",
    "Write mobile-first CSS with min-width media queries.",
    "Choose breakpoints where the layout actually breaks.",
    "Use fluid units so layouts flex between breakpoints.",
    "Test with browser device tools at several widths."
  ],
  "sections": [
    {
      "heading": "One Page, Every Screen",
      "html": "<p>Responsive design makes one page adapt to phones, tablets, and desktops instead of building separate sites. Fluid layouts, flexible images, and media queries do the adapting.</p>\n<p>With most web traffic on phones, a page that only works on desktop fails most visitors.</p>\n"
    },
    {
      "heading": "Mobile-First Means Starting Small",
      "html": "<p>Mobile-first CSS styles the narrow layout first, then adds complexity as screens widen with min-width media queries. Starting small forces content priorities: what must a phone visitor see first? Desktop-first design tends to cram, then hide; mobile-first tends to reveal in order.</p><p><div class=\"callout\"><strong>Key idea:</strong> Mobile-first styles small screens first, then adds with min-width queries.</div></p>\n"
    },
    {
      "heading": "Breakpoints Follow the Layout",
      "html": "<p>A breakpoint is a width where the layout changes, chosen where the design breaks, not at a specific device's size. When cards crowd or lines stretch too long, that width earns a breakpoint.</p>\n<p>Two or three well-chosen breakpoints beat ten device-chasing ones.</p>\n"
    },
    {
      "heading": "Fluid Units Flex Between Breakpoints",
      "html": "<p>Percentages, fr units, and relative font sizes let layouts breathe between breakpoints instead of snapping. Images with max-width: 100% shrink with their containers.</p>\n<p>Test by dragging the browser narrow and wide, watching for overflow, overlap, and unreadable line lengths.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong><ul><li>Responsive design adapts one page to every screen.</li><li>Mobile-first styles small screens first, then adds with min-width queries.</li><li>Breakpoints belong where the layout breaks.</li><li>Fluid units and max-width images flex between breakpoints.</li></ul></p>\n<p><strong>Common mistake:</strong> Choose breakpoints from a device list instead of layout behavior.</p>\n<p><strong>Common mistake:</strong> Design desktop first and hide content on phones.</p>\n<p><strong>Common mistake:</strong> Never resize the browser to test.</p>\n<p><strong>Ready check:</strong> Open Adobe Dreamweaver, finish the responsive page, export style.css, and judge it against this module's rubric. This app cannot grade your file, so your honest check is the grade that matters.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Responsive design",
      "def": "Building pages that adapt layout to screen size."
    },
    {
      "term": "Media query",
      "def": "A CSS rule applying styles only when conditions such as width match."
    },
    {
      "term": "Breakpoint",
      "def": "A screen width where layout rules change."
    },
    {
      "term": "Mobile-first",
      "def": "Styling narrow screens first, then enhancing for wider ones."
    },
    {
      "term": "min-width",
      "def": "The media condition matching screens at least a given width."
    },
    {
      "term": "Fluid layout",
      "def": "Layout using relative units that flex with screen size."
    },
    {
      "term": "Viewport",
      "def": "The visible area of a page on a device screen."
    },
    {
      "term": "max-width",
      "def": "A cap on how wide an element or image may grow."
    },
    {
      "term": "Device tools",
      "def": "Browser tools simulating phone and tablet sizes for testing."
    },
    {
      "term": "Overflow",
      "def": "Content spilling beyond its container or screen."
    },
    {
      "term": "Line length",
      "def": "How long text lines run, affecting readability."
    },
    {
      "term": "Adaptation",
      "def": "Layout changes responding to screen conditions."
    }
  ],
  "video": {
    "title": "CSS Media Queries & Responsive Web Design tutorial for Beginners",
    "embedUrl": "https://www.youtube.com/embed/69IbzTWg5PM",
    "note": "Watch the media queries tutorial, then add breakpoints to your own stylesheet.",
    "more": [
      {
        "title": "CSS Responsive Web Design | Media Queries Full Tutorial | Web Development Course 2026",
        "url": "https://www.youtube.com/watch?v=7bIZr_Od8Eo"
      },
      {
        "title": "Make Your Website Responsive | Media Queries, Overflow, Box Shadows explain | CSS Full course #06",
        "url": "https://www.youtube.com/watch?v=Xv-gTGw4i_Y"
      },
      {
        "title": "What is Responsive Web Design | Dreamweaver Tutorial [4/54]",
        "url": "https://www.youtube.com/watch?v=cmHruUh604M"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Dreamweaver. Open style.css and add a mobile-first base layout for your page. Save your work and note the file name you used. Self-check rubric: explain responsive design and why it is required; write mobile-first css with min-width media queries; choose breakpoints where the layout actually breaks; use fluid units so layouts flex between breakpoints; test with browser device tools at several widths.</p>",
      "solution": "<p><strong>Expected result:</strong> The app is open with a correctly named starting file for the responsive page. <strong>Self-check:</strong> Explain responsive design and why it is required. This app cannot grade your file; judge it against the rubric honestly.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> In Adobe Dreamweaver, add two media queries that change columns at tablet and desktop widths. Keep the original recoverable (layers, a master copy, or unedited code) while you work. Self-check rubric: explain responsive design and why it is required; write mobile-first css with min-width media queries; choose breakpoints where the layout actually breaks; use fluid units so layouts flex between breakpoints; test with browser device tools at several widths.</p>",
      "solution": "<p><strong>Expected result:</strong> Responsive design adapts one page to every screen. <strong>Self-check:</strong> Write mobile-first CSS with min-width media queries. Compare your file against this point before moving on.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> In Adobe Dreamweaver, test the page by resizing the browser and fix the worst breakpoint. Self-check rubric: explain responsive design and why it is required; write mobile-first css with min-width media queries; choose breakpoints where the layout actually breaks; use fluid units so layouts flex between breakpoints; test with browser device tools at several widths.</p>",
      "solution": "<p><strong>Expected result:</strong> Breakpoints belong where the layout breaks. <strong>Self-check:</strong> Choose breakpoints where the layout actually breaks. Fix the weakest rubric point now, while the file is open.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> In Adobe Dreamweaver, run the safety, rights, or accessibility pass for this module: Keep essential contact information reachable on mobile; redesign the layout instead of hiding essentials. Apply that call to your responsive page and note what you changed. Self-check rubric: explain responsive design and why it is required; write mobile-first css with min-width media queries; choose breakpoints where the layout actually breaks; use fluid units so layouts flex between breakpoints; test with browser device tools at several widths.</p>",
      "solution": "<p><strong>Expected result:</strong> Hiding essentials on the devices most visitors use fails the page's purpose. Redesign, do not delete. <strong>Self-check:</strong> Use fluid units so layouts flex between breakpoints. A file that fails this pass is not finished, however good it looks.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Export or save your finished work as style.css from Adobe Dreamweaver. Open or preview the exported file outside the editing view (in a browser, viewer, or player as fits) and confirm it matches your work. Self-check rubric: explain responsive design and why it is required; write mobile-first css with min-width media queries; choose breakpoints where the layout actually breaks; use fluid units so layouts flex between breakpoints; test with browser device tools at several widths.</p>",
      "solution": "<p><strong>Expected result:</strong> style.css exists, opens correctly, and shows the finished responsive page. <strong>Self-check:</strong> Test with browser device tools at several widths. An export is proven by opening the exported file itself.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Grade your own style.css against the rubric point by point. Fix the single weakest point in Adobe Dreamweaver, re-export, and write three sentences naming what you fixed and what you would improve next time. Self-check rubric: explain responsive design and why it is required; write mobile-first css with min-width media queries; choose breakpoints where the layout actually breaks; use fluid units so layouts flex between breakpoints; test with browser device tools at several widths.</p>",
      "solution": "<p><strong>Expected result:</strong> A re-exported style.css with the weakest rubric point fixed, plus an honest three-sentence reflection. <strong>Self-check:</strong> Fluid units and max-width images flex between breakpoints. This app cannot grade creative files; your rubric judgment is the real assessment.</p>"
    }
  ],
  "quiz": [
    {
      "q": "While building your responsive page, you meet the term “Responsive design”. What does it mean?",
      "choices": [
        "A CSS rule applying styles only when conditions such as width match.",
        "Building pages that adapt layout to screen size.",
        "A screen width where layout rules change.",
        "Styling narrow screens first, then enhancing for wider ones."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Responsive design means: Building pages that adapt layout to screen size. The other choices are the definitions of Media query, Breakpoint, Mobile-first, not of Responsive design."
    },
    {
      "q": "Which term means: Styling narrow screens first, then enhancing for wider ones.",
      "choices": [
        "min-width",
        "Fluid layout",
        "Mobile-first",
        "Viewport"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Mobile-first is the term for: Styling narrow screens first, then enhancing for wider ones. The other choices name different ideas from this module."
    },
    {
      "q": "In Adobe Dreamweaver, what does “Fluid layout” mean?",
      "choices": [
        "The visible area of a page on a device screen.",
        "A cap on how wide an element or image may grow.",
        "Browser tools simulating phone and tablet sizes for testing.",
        "Layout using relative units that flex with screen size."
      ],
      "answer": 3,
      "explanation": "Correct: (d). Fluid layout means: Layout using relative units that flex with screen size. The other choices are the definitions of Viewport, max-width, Device tools, not of Fluid layout."
    },
    {
      "q": "Which of the following is TRUE about Device tools in your responsive page?",
      "choices": [
        "Browser tools simulating phone and tablet sizes for testing.",
        "Content spilling beyond its container or screen.",
        "How long text lines run, affecting readability.",
        "Layout changes responding to screen conditions."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Device tools: Browser tools simulating phone and tablet sizes for testing. The other choices describe Overflow, Line length, Adaptation."
    },
    {
      "q": "During your responsive page, you reach the step about mobile-first means starting small. Which action is correct?",
      "choices": [
        "Choose breakpoints from a device list instead of layout behavior.",
        "Design desktop first and hide content on phones.",
        "Mobile-first styles small screens first, then adds with min-width queries.",
        "Never resize the browser to test."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Mobile-first styles small screens first, then adds with min-width queries. Each other choice repeats a common mistake from this module's recap."
    },
    {
      "q": "Your page hides the phone number on mobile to save space. What is the safe call?",
      "choices": [
        "Hide it because the menu is crowded.",
        "Hide it since desktop users see it.",
        "Hide it and add it to the footer image.",
        "Keep essential contact information reachable on mobile; redesign the layout instead of hiding essentials."
      ],
      "answer": 3,
      "explanation": "Correct: (d). Hiding essentials on the devices most visitors use fails the page's purpose. Redesign, do not delete. The other choices put convenience ahead of safety, rights, or accessibility."
    },
    {
      "q": "Which term means: How long text lines run, affecting readability.",
      "choices": [
        "Line length",
        "Adaptation",
        "Responsive design",
        "Media query"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Line length is the term for: How long text lines run, affecting readability. The other choices name different ideas from this module."
    },
    {
      "q": "Before exporting your style.css for the responsive page, which final habit does this module require?",
      "choices": [
        "Choose breakpoints from a device list instead of layout behavior.",
        "Fluid units and max-width images flex between breakpoints.",
        "Design desktop first and hide content on phones.",
        "Never resize the browser to test."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Fluid units and max-width images flex between breakpoints. Each other choice repeats a common mistake from this module's recap."
    }
  ],
  "studyGuide": "\n<h3>Module 9 — Responsive Design: Media Queries, Breakpoints & Mobile-First: Quick Reference</h3>\n<p><strong>Core idea:</strong> Explain responsive design and why it is required.</p>\n<p><strong>Key terms:</strong> Responsive design · Media query · Breakpoint · Mobile-first · min-width · Fluid layout · Viewport · max-width.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Responsive design adapts one page to every screen.</li>\n<li>Mobile-first styles small screens first, then adds with min-width queries.</li>\n<li>Breakpoints belong where the layout breaks.</li>\n<li>Fluid units and max-width images flex between breakpoints.</li>\n</ul>\n<p><strong>Hands-on:</strong> Open Adobe Dreamweaver, finish the responsive page, and export style.css. This app cannot grade your file, so judge it against the assignment rubric.</p>\n<p><strong>Watch out:</strong> Choose breakpoints from a device list instead of layout behavior.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
