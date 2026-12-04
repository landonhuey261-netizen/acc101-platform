// ado105 - Module 10: Typography and Design Systems
module.exports = {
  "number": 10,
  "slug": "typography-and-design-systems",
  "title": "Typography and Design Systems",
  "estTime": "3–4 hours",
  "objectives": [
    "Build a type scale with clear hierarchy between headline, subheading, and body.",
    "Pair fonts and set line length, leading, and alignment for readability.",
    "Apply contrast, repetition, alignment, and proximity to a layout.",
    "Check text contrast and minimum sizes for print and screen readability.",
    "Redesign a cluttered page into a clear hierarchy and export before/after PDFs."
  ],
  "sections": [
    {
      "heading": "Hierarchy: What Reads First",
      "html": "<p>Hierarchy is the order readers notice elements: headline first, then subheadings, then body, then captions. Size, weight, color, and spacing create it. A page where everything shouts communicates nothing; a page with one clear entry point guides the eye. Squint at your layout: the element that survives squinting is your hierarchy's top — make sure it is the right one.</p>\n<p>Build a type scale with deliberate steps (for example body 10, subheading 14, headline 28) instead of random sizes. Consistent steps feel designed; near-equal sizes (10, 11, 12) look like mistakes. Encode the scale in paragraph styles so the system survives edits.</p>\n"
    },
    {
      "heading": "Readable Text Settings",
      "html": "<p>Body text reads best at 9–12 pt in print with line lengths around 45–75 characters. Lines much longer tire the eye; much shorter chop sentences. Leading around 120–145% of size, left alignment for narrow columns, and real paragraph spacing complete the readable basics. These are craft standards, not decoration.</p>\n<p>Pair fonts by contrast of role: a distinctive display face for headlines with a quiet text face for body. Limit a document to two families. Every additional font dilutes hierarchy and complicates licensing and embedding.</p>\n"
    },
    {
      "heading": "Four Layout Principles",
      "html": "<p>Contrast makes different things look different — if two elements differ, make them differ clearly. Repetition repeats visual elements (colors, rules, spacing) so pages feel unified. Alignment connects elements to shared edges and grids; nothing sits arbitrarily. Proximity groups related items closely and separates unrelated ones with space.</p>\n<p>Most amateur layouts fail proximity and alignment: labels float far from their images, edges almost line up. Fix by moving elements until groups are obvious and edges share grid lines. White space is the tool that makes grouping visible — crowding destroys it.</p>\n"
    },
    {
      "heading": "Readability Checks",
      "html": "<p>Check contrast: body text needs strong lightness difference from its background; light gray text on white fails in print and on screens. Minimum sizes matter too: captions below 7 pt and body below 9 pt strain readers and can fill in on press. Test print pieces at 100% size on paper, not zoomed on screen.</p>\n<p>Accessibility standards give contrast ratios for screens (WCAG AA: 4.5:1 for normal text). Print has no single legal ratio, but the same discipline applies: if older eyes cannot read it under office light, redesign it. Readability is a delivery requirement.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Build a type scale with clear hierarchy between headline, subheading, and body.</li>\n<li>Pair fonts and set line length, leading, and alignment for readability.</li>\n<li>Apply contrast, repetition, alignment, and proximity to a layout.</li>\n<li>Check text contrast and minimum sizes for print and screen readability.</li>\n<li>Redesign a cluttered page into a clear hierarchy and export before/after PDFs.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> Making headline, subheading, and body nearly the same size. Hierarchy needs clear steps.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Centering long body text, which gives ragged edges on both sides and slow reading.</div>\n<p><strong>Ready-to-Work link:</strong> If a stranger can say what your page is about in five seconds, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Hierarchy",
      "def": "The visual order in which readers notice elements on a page."
    },
    {
      "term": "Type scale",
      "def": "A set of deliberate font sizes with clear steps between levels."
    },
    {
      "term": "Line length",
      "def": "The width of a text line, ideally about 45–75 characters for body text."
    },
    {
      "term": "Contrast (design)",
      "def": "Making different elements clearly different in size, weight, or color."
    },
    {
      "term": "Repetition",
      "def": "Repeating visual elements to unify a design."
    },
    {
      "term": "Alignment",
      "def": "Connecting elements to shared edges and grid lines."
    },
    {
      "term": "Proximity",
      "def": "Grouping related items closely and separating unrelated items with space."
    },
    {
      "term": "White space",
      "def": "Empty area that separates groups and gives content room to breathe."
    },
    {
      "term": "Font pairing",
      "def": "Choosing complementary typefaces for different roles, usually two families."
    },
    {
      "term": "Contrast ratio",
      "def": "Measured lightness difference between text and background; WCAG AA asks 4.5:1 for normal text."
    },
    {
      "term": "Display face",
      "def": "A distinctive typeface for headlines and large text."
    },
    {
      "term": "Text face",
      "def": "A quiet, readable typeface for body copy."
    }
  ],
  "video": {
    "title": "The ULTIMATE Guide To Typography For Beginners",
    "embedUrl": "https://www.youtube.com/embed/AXpxZMRM1EY",
    "note": "A complete typography guide for beginners. Note its hierarchy and pairing advice, then apply a type scale to your redesign.",
    "more": [
      {
        "title": "Beginning Graphic Design: Typography",
        "embedUrl": "https://www.youtube.com/embed/sByzHoiYFX0",
        "url": "https://www.youtube.com/watch?v=sByzHoiYFX0",
        "note": "LearnFree's typography fundamentals in short form."
      },
      {
        "title": "1. Understanding Typography | Theory",
        "embedUrl": "https://www.youtube.com/embed/zite6MkgX4Y",
        "url": "https://www.youtube.com/watch?v=zite6MkgX4Y",
        "note": "Typography theory basics from Canva's design series."
      },
      {
        "title": "Beginners Guide to Using Typography in Graphic Design | Indesign Tutorial Part 6",
        "embedUrl": "https://www.youtube.com/embed/TPasrOuXuEA",
        "url": "https://www.youtube.com/watch?v=TPasrOuXuEA",
        "note": "Typography inside InDesign specifically, part 6 of a design series."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open InDesign and create a deliberately cluttered page: headline, subheading, body, caption, and image all near the same size with random alignment. Export <em>before.pdf</em>.</p>",
      "solution": "<p><strong>Rubric:</strong> The before page genuinely lacks hierarchy — a stranger cannot tell what to read first. Keep it; you will redesign it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Define a type scale as paragraph styles: Headline 28 pt, Subheading 14 pt, Body 10.5/15 pt, Caption 8 pt. Apply the styles to the same content on a copied page.</p>",
      "solution": "<p><strong>Rubric:</strong> Clicking each element shows its scale style; sizes step clearly (28/14/10.5/8) with no in-between sizes.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Fix proximity and alignment: group the caption directly under its image, align all left edges to one column guide, and add white space between groups.</p>",
      "solution": "<p><strong>Rubric:</strong> Groups are obvious at arm's length; left edges share one guide line; no element floats without a group.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Check contrast and sizes: body text must be dark on light (aim for WCAG AA 4.5:1 thinking), body at least 9 pt, captions at least 7 pt. Print the page at 100% if a printer is available, or view at 100% zoom.</p>",
      "solution": "<p><strong>Rubric:</strong> Text is comfortably readable at 100% without zooming; no light-gray body text remains.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Export <em>after.pdf</em> and place before/after side by side. Write three sentences naming what changed (hierarchy, grouping, contrast).</p>",
      "solution": "<p><strong>Rubric:</strong> The after page has one clear entry point; your three sentences name specific principle fixes, not vague praise. Judge both PDFs yourself.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Apply your type-scale styles to booklet.indd headings and body. Export a fresh proof and confirm the booklet still preflights clean.</p>",
      "solution": "<p><strong>Rubric:</strong> Booklet hierarchy is consistent across pages; preflight stays green; no overset text from size changes.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Headline 12 pt, subheading 11 pt, body 10 pt fails hierarchy because:",
      "choices": [
        "Sizes are too close to signal different levels",
        "The fonts are wrong",
        "Leading is missing",
        "Colors clash"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Clear steps (such as 28/14/10.5) create hierarchy. (b) and (d) may matter but are not the size problem. (c) is unrelated."
    },
    {
      "q": "Body lines of 110 characters are hard to read mainly because:",
      "choices": [
        "They use too much ink",
        "They need bleed",
        "Long lines tire the eye tracking back to the next line start",
        "They cannot justify"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Readable line length is about 45–75 characters. (a), (b), and (d) misidentify the issue."
    },
    {
      "q": "A caption sits midway between two images. The violated principle is:",
      "choices": [
        "Contrast",
        "Proximity — related items must group closely",
        "Repetition",
        "Bleed"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Captions must sit with their images. (a) and (c) concern difference and unity. (d) is a print zone."
    },
    {
      "q": "Light gray body text on white fails delivery because:",
      "choices": [
        "Gray ink is expensive",
        "It cannot embed",
        "It needs a spot color",
        "Contrast is too low for comfortable reading in print and on screen"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Weak contrast strains readers and can fill in on press. (a), (b), and (c) are false."
    },
    {
      "q": "Repetition in design means:",
      "choices": [
        "Copying text",
        "Printing twice",
        "Repeating visual elements such as colors and spacing to unify pages",
        "Using one font size"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Repeated elements create unity. (a) is plagiarism, not design. (b) and (d) misdescribe it."
    },
    {
      "q": "Squinting at a layout tests:",
      "choices": [
        "Whether hierarchy's top element is the intended one",
        "Color accuracy",
        "Resolution",
        "Font embedding"
      ],
      "answer": 0,
      "explanation": "Correct: (a). What survives squinting dominates. (b), (c), and (d) need other checks."
    },
    {
      "q": "WCAG AA contrast for normal screen text is:",
      "choices": [
        "2:1",
        "10:1",
        "1:1",
        "4.5:1"
      ],
      "answer": 3,
      "explanation": "Correct: (d). AA requires 4.5:1 for normal text. (a) is too weak. (b) exceeds AA. (c) is invisible text."
    },
    {
      "q": "Limiting a document to two font families mainly protects:",
      "choices": [
        "File size",
        "Hierarchy clarity and consistent roles",
        "Bleed",
        "Page count"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Few families keep roles distinct. (a) is minor. (c) and (d) are unrelated."
    }
  ],
  "studyGuide": "\n<h3>Module 10 — Typography and Design Systems: Quick Reference</h3>\n<p><strong>Core idea:</strong> Clear size steps, grouped elements, shared edges, and strong contrast make pages readable.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Type scale with clear steps (28/14/10.5/8), encoded in styles.</li>\n<li>Body lines about 45–75 characters; leading 120–145%.</li>\n<li>Contrast, repetition, alignment, proximity govern layout quality.</li>\n<li>Body text dark on light; minimums about 9 pt body, 7 pt captions.</li>\n<li>Squint test: the surviving element must be the intended entry point.</li>\n</ul>\n<p><strong>Watch out:</strong> Near-equal sizes and floating elements that belong to no group.</p>\n<p><strong>Self-check:</strong> Redesign the cluttered page; export before.pdf and after.pdf with a three-sentence critique.</p>\n"
};
