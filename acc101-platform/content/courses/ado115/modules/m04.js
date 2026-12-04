// ado115 - Module 4: Text & Links: Headings, Paragraphs, Lists & Anchors
module.exports = {
  "number": 4,
  "slug": "text-and-links",
  "title": "Text & Links: Headings, Paragraphs, Lists & Anchors",
  "estTime": "3–4 hours",
  "objectives": [
    "Use one h1 and a logical heading order.",
    "Write paragraphs, emphasis, and lists with correct elements.",
    "Create links to pages, sections, and external sites.",
    "Write link text that makes sense out of context.",
    "Use relative paths that survive publishing."
  ],
  "sections": [
    {
      "heading": "Headings Are an Outline",
      "html": "<p>Headings rank content: one h1 names the page's main topic, h2 elements name major sections, and h3 elements name subsections. Screen reader users navigate by headings, so skipping levels or using headings only for big text breaks the outline.</p>\n<p>If the headings alone do not summarize the page, the structure needs work.</p>\n"
    },
    {
      "heading": "Paragraphs, Emphasis, and Lists",
      "html": "<p>Paragraphs hold text, strong marks importance, and em marks emphasis; browsers style them, but meaning comes first. Lists group related items: unordered lists for bullets, ordered lists for steps.</p>\n<p>Text that is really a list should be marked as one, because assistive technology announces list length and position.</p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Mark real lists as lists so their structure is announced.</div></p>\n"
    },
    {
      "heading": "Links Connect the Web",
      "html": "<p>The anchor element creates links with an href pointing to a page, a section id, or an external address. Relative links such as about.html work inside your site wherever it is published; absolute links hard-code a full address.</p>\n<p>External links that open new tabs should warn users in the link text or nearby.</p>\n"
    },
    {
      "heading": "Link Text Must Stand Alone",
      "html": "<p>Screen readers can list a page's links out of context, so “click here” tells users nothing. Write link text that names the destination: “See the class schedule.” Descriptive links also help every reader scanning the page quickly, which is most readers.</p>"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong><ul><li>One h1 per page; headings form a logical outline.</li><li>Mark real lists as lists so their structure is announced.</li><li>Relative links keep working wherever the site is published.</li><li>Link text must name its destination out of context.</li></ul></p>\n<p><strong>Common mistake:</strong> Use headings only to make text big.</p>\n<p><strong>Common mistake:</strong> Write “click here” links throughout.</p>\n<p><strong>Common mistake:</strong> Hard-code absolute links to your own pages.</p>\n<p><strong>Ready check:</strong> Open Adobe Dreamweaver, finish the linked two-page mini site, export about.html, and judge it against this module's rubric. This app cannot grade your file, so your honest check is the grade that matters.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Heading",
      "def": "A title element ranking content, from h1 down to h6."
    },
    {
      "term": "h1",
      "def": "The main heading naming a page's primary topic; use one per page."
    },
    {
      "term": "Paragraph",
      "def": "The p element holding a block of text."
    },
    {
      "term": "Strong",
      "def": "The element marking important text."
    },
    {
      "term": "Emphasis",
      "def": "The em element marking stressed text."
    },
    {
      "term": "Unordered list",
      "def": "A bulleted list of related items."
    },
    {
      "term": "Ordered list",
      "def": "A numbered list where sequence matters."
    },
    {
      "term": "Anchor",
      "def": "The a element that creates a link."
    },
    {
      "term": "href",
      "def": "The attribute holding a link's destination."
    },
    {
      "term": "Relative path",
      "def": "A link address written from the current file's location."
    },
    {
      "term": "Link text",
      "def": "The visible words of a link, which should name the destination."
    },
    {
      "term": "Section link",
      "def": "A link jumping to an element with a matching id on the page."
    }
  ],
  "video": {
    "title": "HTML Full Course - Build a Website Tutorial",
    "embedUrl": "https://www.youtube.com/embed/pQN-pnXPaVg",
    "note": "Watch the text, lists, and links chapters, then write your two linked pages.",
    "more": [
      {
        "title": "Learn HTML – Full Tutorial for Beginners",
        "url": "https://www.youtube.com/watch?v=kUMe1FH4CHE"
      },
      {
        "title": "HTML for Beginners (2026): Full Course | Build Your First Website Step by Step",
        "url": "https://www.youtube.com/watch?v=CLBgRf8xUiY"
      },
      {
        "title": "HTML Full Course Tutorial for Beginners - Learn EVERYTHING You Need to Know in Detail 🔍",
        "url": "https://www.youtube.com/watch?v=zutb5Clb_0Y"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Dreamweaver. Open index.html in Dreamweaver and write the page's real heading and paragraphs. Save your work and note the file name you used. Self-check rubric: use one h1 and a logical heading order; write paragraphs, emphasis, and lists with correct elements; create links to pages, sections, and external sites; write link text that makes sense out of context; use relative paths that survive publishing.</p>",
      "solution": "<p><strong>Expected result:</strong> The app is open with a correctly named starting file for the linked two-page mini site. <strong>Self-check:</strong> Use one h1 and a logical heading order. This app cannot grade your file; judge it against the rubric honestly.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> In Adobe Dreamweaver, build a heading outline, two lists, and links between your two pages. Keep the original recoverable (layers, a master copy, or unedited code) while you work. Self-check rubric: use one h1 and a logical heading order; write paragraphs, emphasis, and lists with correct elements; create links to pages, sections, and external sites; write link text that makes sense out of context; use relative paths that survive publishing.</p>",
      "solution": "<p><strong>Expected result:</strong> One h1 per page; headings form a logical outline. <strong>Self-check:</strong> Write paragraphs, emphasis, and lists with correct elements. Compare your file against this point before moving on.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> In Adobe Dreamweaver, test every link in a browser and rewrite any vague link text. Self-check rubric: use one h1 and a logical heading order; write paragraphs, emphasis, and lists with correct elements; create links to pages, sections, and external sites; write link text that makes sense out of context; use relative paths that survive publishing.</p>",
      "solution": "<p><strong>Expected result:</strong> Relative links keep working wherever the site is published. <strong>Self-check:</strong> Create links to pages, sections, and external sites. Fix the weakest rubric point now, while the file is open.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> In Adobe Dreamweaver, run the safety, rights, or accessibility pass for this module: Rewrite each link to name its destination so screen reader users can tell them apart. Apply that call to your linked two-page mini site and note what you changed. Self-check rubric: use one h1 and a logical heading order; write paragraphs, emphasis, and lists with correct elements; create links to pages, sections, and external sites; write link text that makes sense out of context; use relative paths that survive publishing.</p>",
      "solution": "<p><strong>Expected result:</strong> Out-of-context link lists are how many screen reader users navigate. Descriptive link text is required, not polish. <strong>Self-check:</strong> Write link text that makes sense out of context. A file that fails this pass is not finished, however good it looks.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Export or save your finished work as about.html from Adobe Dreamweaver. Open or preview the exported file outside the editing view (in a browser, viewer, or player as fits) and confirm it matches your work. Self-check rubric: use one h1 and a logical heading order; write paragraphs, emphasis, and lists with correct elements; create links to pages, sections, and external sites; write link text that makes sense out of context; use relative paths that survive publishing.</p>",
      "solution": "<p><strong>Expected result:</strong> about.html exists, opens correctly, and shows the finished linked two-page mini site. <strong>Self-check:</strong> Use relative paths that survive publishing. An export is proven by opening the exported file itself.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Grade your own about.html against the rubric point by point. Fix the single weakest point in Adobe Dreamweaver, re-export, and write three sentences naming what you fixed and what you would improve next time. Self-check rubric: use one h1 and a logical heading order; write paragraphs, emphasis, and lists with correct elements; create links to pages, sections, and external sites; write link text that makes sense out of context; use relative paths that survive publishing.</p>",
      "solution": "<p><strong>Expected result:</strong> A re-exported about.html with the weakest rubric point fixed, plus an honest three-sentence reflection. <strong>Self-check:</strong> Link text must name its destination out of context. This app cannot grade creative files; your rubric judgment is the real assessment.</p>"
    }
  ],
  "quiz": [
    {
      "q": "While building your linked two-page mini site, you meet the term “Heading”. What does it mean?",
      "choices": [
        "A title element ranking content, from h1 down to h6.",
        "The main heading naming a page's primary topic; use one per page.",
        "The p element holding a block of text.",
        "The element marking important text."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Heading means: A title element ranking content, from h1 down to h6. The other choices are the definitions of h1, Paragraph, Strong, not of Heading."
    },
    {
      "q": "Which term means: The element marking important text.",
      "choices": [
        "Emphasis",
        "Strong",
        "Unordered list",
        "Ordered list"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Strong is the term for: The element marking important text. The other choices name different ideas from this module."
    },
    {
      "q": "In Adobe Dreamweaver, what does “Unordered list” mean?",
      "choices": [
        "A numbered list where sequence matters.",
        "The a element that creates a link.",
        "A bulleted list of related items.",
        "The attribute holding a link's destination."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Unordered list means: A bulleted list of related items. The other choices are the definitions of Ordered list, Anchor, href, not of Unordered list."
    },
    {
      "q": "Which of the following is TRUE about href in your linked two-page mini site?",
      "choices": [
        "A link address written from the current file's location.",
        "The visible words of a link, which should name the destination.",
        "A link jumping to an element with a matching id on the page.",
        "The attribute holding a link's destination."
      ],
      "answer": 3,
      "explanation": "Correct: (d). href: The attribute holding a link's destination. The other choices describe Relative path, Link text, Section link."
    },
    {
      "q": "During your linked two-page mini site, you reach the step about paragraphs, emphasis, and lists. Which action is correct?",
      "choices": [
        "Use headings only to make text big.",
        "Mark real lists as lists so their structure is announced.",
        "Write “click here” links throughout.",
        "Hard-code absolute links to your own pages."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Mark real lists as lists so their structure is announced. Each other choice repeats a common mistake from this module's recap."
    },
    {
      "q": "Your link text says “click here” in five places. What is the safe call for accessibility?",
      "choices": [
        "Keep them because sighted users see context.",
        "Keep them and add title attributes instead.",
        "Rewrite each link to name its destination so screen reader users can tell them apart.",
        "Keep them since links are blue and underlined."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Out-of-context link lists are how many screen reader users navigate. Descriptive link text is required, not polish. The other choices put convenience ahead of safety, rights, or accessibility."
    },
    {
      "q": "Which term means: The visible words of a link, which should name the destination.",
      "choices": [
        "Section link",
        "Heading",
        "h1",
        "Link text"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Link text is the term for: The visible words of a link, which should name the destination. The other choices name different ideas from this module."
    },
    {
      "q": "Before exporting your about.html for the linked two-page mini site, which final habit does this module require?",
      "choices": [
        "Link text must name its destination out of context.",
        "Use headings only to make text big.",
        "Write “click here” links throughout.",
        "Hard-code absolute links to your own pages."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Link text must name its destination out of context. Each other choice repeats a common mistake from this module's recap."
    }
  ],
  "studyGuide": "\n<h3>Module 4 — Text & Links: Headings, Paragraphs, Lists & Anchors: Quick Reference</h3>\n<p><strong>Core idea:</strong> Use one h1 and a logical heading order.</p>\n<p><strong>Key terms:</strong> Heading · h1 · Paragraph · Strong · Emphasis · Unordered list · Ordered list · Anchor.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>One h1 per page; headings form a logical outline.</li>\n<li>Mark real lists as lists so their structure is announced.</li>\n<li>Relative links keep working wherever the site is published.</li>\n<li>Link text must name its destination out of context.</li>\n</ul>\n<p><strong>Hands-on:</strong> Open Adobe Dreamweaver, finish the linked two-page mini site, and export about.html. This app cannot grade your file, so judge it against the assignment rubric.</p>\n<p><strong>Watch out:</strong> Use headings only to make text big.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
