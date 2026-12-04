// ado105 - Module 2: Text and Styles
module.exports = {
  "number": 2,
  "slug": "text-and-styles",
  "title": "Text and Styles",
  "estTime": "3–4 hours",
  "objectives": [
    "Format text with paragraph styles and character styles instead of one-off formatting.",
    "Thread text through frames and fix overset text.",
    "Control hyphenation, justification, and spacing for readable body text.",
    "Use Find/Change to fix repeated text problems across a document.",
    "Build a styled one-page article and export it as a PDF."
  ],
  "sections": [
    {
      "heading": "Why Styles Run Every Serious Document",
      "html": "<p>A paragraph style is a named set of formatting — font, size, leading, spacing, alignment — applied to whole paragraphs. A character style formats selected characters, such as bold lead-ins or italic titles inside a paragraph. Styles make documents consistent and changeable: edit the style once and every paragraph using it updates.</p>\n<p>Formatting text by hand, paragraph by paragraph, feels faster for one page and becomes unmanageable at ten pages. A client asks for slightly larger body text and you must touch every paragraph. With styles, you change one definition. Professional InDesign work is style-driven from the first page.</p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Format with styles, not by hand. One style edit updates the whole document.</div></p>\n"
    },
    {
      "heading": "Threading Text and Fixing Overset",
      "html": "<p>Long text flows through linked frames called a story. Click a frame's out port, then click the next frame to thread the text onward. If text remains after the last frame, the red plus warns of overset text — words that exist but will not print. Fix overset by enlarging frames, adding frames, or editing the text down.</p>\n<p>Threading is how multi-page articles work: one story pours through page after page. Adding a paragraph on page 1 pushes later text forward automatically. That automatic reflow is powerful, but it also means a small edit can create overset text pages later — always check the final frame after editing.</p>\n"
    },
    {
      "heading": "Readable Body Text: Leading, Spacing, Hyphenation",
      "html": "<p>Leading is the distance between lines of text; body text usually needs leading about 120–145% of the font size. Space after paragraphs separates them more cleanly than blank lines. Justified text aligns both edges but can open ugly gaps between words; left-aligned text is safer for narrow columns.</p>\n<p>Hyphenation breaks long words at line ends to even out spacing. InDesign's paragraph composer makes good decisions, but headlines and short lines should usually have hyphenation off. Check justified columns for rivers — vertical white streaks where word gaps line up — and fix them with hyphenation or slight column-width changes.</p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Use space after paragraphs, not blank lines. Turn hyphenation off for headlines.</div></p>\n"
    },
    {
      "heading": "Find/Change and Clean Text",
      "html": "<p>Find/Change (Edit menu) fixes repeated problems everywhere at once: double spaces, wrong spellings, straight quotes that should be curly. Text placed from word processors often carries extra returns and double spaces; a few Find/Change passes clean it before styling.</p>\n<p>Work on a copy or save first — Change All is fast and total. Search for two spaces and replace with one; search for double paragraph returns and replace with one. Clean text styles predictably; dirty text fights every style you apply.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Format text with paragraph styles and character styles instead of one-off formatting.</li>\n<li>Thread text through frames and fix overset text.</li>\n<li>Control hyphenation, justification, and spacing for readable body text.</li>\n<li>Use Find/Change to fix repeated text problems across a document.</li>\n<li>Build a styled one-page article and export it as a PDF.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> Styling every headline by hand with different sizes. Create one headline style and apply it everywhere.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Leaving overset text in a story. The red plus means words are missing from the printed page.</div>\n<p><strong>Ready-to-Work link:</strong> If changing your body style updates every paragraph at once, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Paragraph style",
      "def": "A named set of formatting applied to whole paragraphs."
    },
    {
      "term": "Character style",
      "def": "A named set of formatting applied to selected characters within text."
    },
    {
      "term": "Story",
      "def": "Text flowing through one or more linked frames."
    },
    {
      "term": "Threading",
      "def": "Linking frames so text flows from one frame to the next."
    },
    {
      "term": "Overset text",
      "def": "Text that does not fit in its frame(s), marked by a red plus; it will not print."
    },
    {
      "term": "Leading",
      "def": "The vertical distance between lines of text (line spacing)."
    },
    {
      "term": "Justified",
      "def": "Text aligned to both left and right edges of the column."
    },
    {
      "term": "Hyphenation",
      "def": "Breaking words at line ends with hyphens to even out spacing."
    },
    {
      "term": "Find/Change",
      "def": "InDesign's search-and-replace tool for text and formatting."
    },
    {
      "term": "Space after",
      "def": "Paragraph spacing below a paragraph, used instead of blank lines."
    },
    {
      "term": "Override",
      "def": "Manual formatting on top of a style, shown with a plus next to the style name."
    },
    {
      "term": "Composer",
      "def": "The engine that decides line breaks; the Paragraph Composer balances whole paragraphs."
    }
  ],
  "video": {
    "title": "Master InDesign in 4 Hours | Free Course for Beginners",
    "embedUrl": "https://www.youtube.com/embed/mSNCARG6Qmk",
    "note": "A full beginner course with strong style chapters. Watch the paragraph-style sections, then build your own H1, H2, and Body styles in the assignment.",
    "more": [
      {
        "title": "Beginners Guide to Using Typography in Graphic Design | Indesign Tutorial Part 6",
        "embedUrl": "https://www.youtube.com/embed/TPasrOuXuEA",
        "url": "https://www.youtube.com/watch?v=TPasrOuXuEA",
        "note": "Typography-focused InDesign tutorial for headline and body pairing ideas."
      },
      {
        "title": "10 InDesign Keyboard Shortcuts",
        "embedUrl": "https://www.youtube.com/embed/FclSU2_A_R4",
        "url": "https://www.youtube.com/watch?v=FclSU2_A_R4",
        "note": "Keyboard shortcuts that speed up text work."
      },
      {
        "title": "Architecture Portfolio and Indesign Tutorial for Beginners",
        "embedUrl": "https://www.youtube.com/embed/raCSAZB-678",
        "url": "https://www.youtube.com/watch?v=raCSAZB-678",
        "note": "Portfolio layout showing paragraph styles and master pages in a real project."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open InDesign and create a one-page article document (Letter/A4, 0.75 in margins, no bleed needed for this exercise). Type or place at least 300 words of body text with one headline and two subheadings. Save as <em>article.indd</em>.</p>",
      "solution": "<p><strong>Rubric:</strong> The page holds a headline, two subheadings, and 300+ words with no overset text. Keep the raw text — you will style it next.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Create three paragraph styles: Headline, Subheading, and Body (Body: 10–11 pt, leading 14–16 pt, space after 6 pt). Apply them to every paragraph. Do not format any paragraph by hand.</p>",
      "solution": "<p><strong>Rubric:</strong> Clicking any paragraph shows its style name with no plus (no overrides); every headline/subheading/body paragraph uses its style. Any plus sign means hand formatting crept in — clear it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Create a character style named Emphasis (italic) and apply it to three phrases inside body paragraphs. Then edit the Body style to 11.5 pt and watch the document update.</p>",
      "solution": "<p><strong>Rubric:</strong> Emphasized phrases are italic via the character style; after the Body edit, all body text grew at once and no overset text appeared (fix frame size if it did).</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Add a second text frame and thread the story into it. Deliberately shrink the second frame until overset text appears, then fix it by enlarging the frame.</p>",
      "solution": "<p><strong>Rubric:</strong> You saw the red plus, fixed it, and all text is visible again. Threading arrows show the frames are linked.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Use Find/Change to replace every double space with a single space (add a double space somewhere first if needed), then export <em>article.pdf</em> (Adobe PDF Print, High Quality Print).</p>",
      "solution": "<p><strong>Rubric:</strong> Find/Change reports the replacements; the PDF shows consistent headline, subheadings, and body text with clean spacing. Judge the PDF against this rubric — the app cannot grade it for you.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Change the Headline style's color and size once. Export a second PDF and compare it with the first.</p>",
      "solution": "<p><strong>Rubric:</strong> The headline changed everywhere from one style edit; nothing else moved unexpectedly. If you had to touch the headline text directly, your styles are not doing their job yet.</p>"
    }
  ],
  "quiz": [
    {
      "q": "A client wants all body text slightly larger across a 20-page booklet. With paragraph styles, you:",
      "choices": [
        "Edit the Body paragraph style once; every body paragraph updates",
        "Select each paragraph and increase its size",
        "Retype the booklet",
        "Increase the page size"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Styles centralize formatting so one edit updates all uses. (b) is the slow hand method styles replace. (c) is unnecessary. (d) changes trim size, not text size."
    },
    {
      "q": "A plus sign next to a style name in the Paragraph Styles panel means:",
      "choices": [
        "The style is broken",
        "The text is overset",
        "The paragraph has manual formatting overrides on top of the style",
        "The style is locked"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Overrides are hand formatting layered over the style. (a) is wrong: the style still works. (b) is wrong: overset shows on the frame. (d) is wrong: styles are not locked by overrides."
    },
    {
      "q": "Body text at 10 pt usually reads best with leading around:",
      "choices": [
        "10 pt exactly",
        "14–16 pt",
        "30 pt",
        "6 pt"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Leading near 120–145% of font size gives comfortable line spacing. (a) crowds lines. (c) separates lines too far. (d) overlaps lines."
    },
    {
      "q": "To separate paragraphs cleanly, professionals use:",
      "choices": [
        "A blank line (extra return) after each paragraph",
        "Two spaces at the end of each paragraph",
        "A larger first letter",
        "Space After in the paragraph style"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Space After is consistent and style-controlled. (a) creates uneven gaps when text reflows. (b) does not separate paragraphs. (c) is a drop cap, a design choice, not paragraph spacing."
    },
    {
      "q": "Threading text frames means:",
      "choices": [
        "Sewing pages together",
        "Adding a border to frames",
        "Linking frames so one story flows through them in order",
        "Converting text to outlines"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Threaded frames pour one story through multiple frames and pages. (a) is a binding term. (b) describes strokes. (d) converts text to vector shapes."
    },
    {
      "q": "Headlines usually have hyphenation turned off because:",
      "choices": [
        "Broken words look bad in short display lines",
        "Hyphens cannot print",
        "It saves file size",
        "Headlines cannot use styles"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Short headline lines look broken with hyphens. (b) is wrong: hyphens print normally. (c) is wrong: hyphenation does not affect size meaningfully. (d) is wrong: headlines use styles like any text."
    },
    {
      "q": "Find/Change is the right tool to:",
      "choices": [
        "Resize images",
        "Add pages",
        "Change bleed",
        "Fix double spaces throughout a document at once"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Find/Change replaces text patterns document-wide. (a), (b), and (c) are image, Pages panel, and Document Setup tasks."
    },
    {
      "q": "After adding a paragraph early in a threaded story, you must check:",
      "choices": [
        "The document's file name",
        "The final frame for overset text, since text reflows forward",
        "The bleed setting",
        "The color swatches"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Reflow can push text past the last frame. (a), (c), and (d) are unaffected by a text addition."
    }
  ],
  "studyGuide": "\n<h3>Module 2 — Text and Styles: Quick Reference</h3>\n<p><strong>Core idea:</strong> Styles control formatting centrally; threaded stories flow; clean text first, then style it.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Paragraph styles format whole paragraphs; character styles format selected characters.</li>\n<li>A plus by a style name means manual overrides — clear them.</li>\n<li>Body text: leading about 120–145% of size; use Space After, not blank lines.</li>\n<li>Thread frames for long stories; always check the last frame for overset.</li>\n<li>Find/Change cleans double spaces and repeated errors document-wide.</li>\n</ul>\n<p><strong>Watch out:</strong> Hand-formatting paragraphs so later changes require touching every page.</p>\n<p><strong>Self-check:</strong> Build article.indd with Headline/Subheading/Body styles and export article.pdf with no overrides and no overset text.</p>\n"
};
