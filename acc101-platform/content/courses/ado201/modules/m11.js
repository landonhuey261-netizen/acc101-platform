// ado201 - Module 11: Dreamweaver & Web Review
module.exports = {
  "number": 11,
  "slug": "dreamweaver-web-review",
  "title": "Dreamweaver & Web Review",
  "estTime": "3–4 hours",
  "objectives": [
    "Review Dreamweaver site setup, file management, and code/live view workflow.",
    "Review HTML structure, CSS styling, responsive layout, and media queries.",
    "Review links, images, alt text, forms, and basic accessibility for web pages.",
    "Review testing, validation, and publishing a portfolio page.",
    "Produce the portfolio Dreamweaver page output."
  ],
  "sections": [
    {
      "heading": "Site Setup Before Pages",
      "html": "<p>Dreamweaver works best inside a defined site: a local root folder holding HTML, CSS, images, and scripts with relative paths. Site setup prevents broken links caused by files scattered across a drive. The Files panel manages the site structure; code view edits markup directly, live view previews rendering, and split view connects the two.</p>\n<p>Review file discipline first: lowercase filenames without spaces, an index.html home page, images in an images folder, styles in a CSS file. Most beginner web failures are path and naming failures, not design failures.</p>"
    },
    {
      "heading": "HTML Structure and Meaning",
      "html": "<p>HTML gives content structure and meaning: headings in order, paragraphs, lists, links, images with alt text, and semantic regions such as header, nav, main, and footer. Structure is not decoration — search engines, screen readers, and future maintainers read the markup. A page built from styled divs alone can look right and mean nothing.</p>\n<p>Review heading order, link text that describes its destination, and alt text that conveys image content or marks decoration as empty. Portfolio pages live or die by whether a visitor — human or assistive technology — can navigate them.</p>"
    },
    {
      "heading": "CSS Layout and Responsive Design",
      "html": "<p>CSS controls presentation: typography, colour, spacing, layout with flexbox and grid, and responsive behaviour through media queries. External style sheets keep presentation separate from content so one change restyles the site. The CSS Designer panel helps, but reading the generated CSS is the skill that transfers.</p>\n<p>Responsive review means testing narrow phone widths, tablet widths, and desktop widths. Text must remain readable, tap targets usable, images fluid, and navigation reachable. A portfolio page that only works on your monitor is not finished.</p>"
    },
    {
      "heading": "Media, Forms, and Accessibility",
      "html": "<p>Images need correct dimensions, compression, and alt text; oversized images slow pages and hurt mobile visitors. Video embeds need posters, captions where possible, and controls. Forms need labels tied to inputs, clear error handling, and a working destination — a contact form that sends nowhere is worse than an email link.</p>\n<p>Accessibility checks include colour contrast, keyboard navigation, focus visibility, and heading structure. These are professional requirements, not enhancements. Review with keyboard only: if you cannot reach and operate every control, neither can some visitors.</p>"
    },
    {
      "heading": "Testing and Publishing",
      "html": "<p>Test before publishing: validate HTML and CSS, click every link, submit the form, resize the browser, and open the page on a phone. Check that portfolio media loads, video plays, PDFs open, and the page title and description describe the work accurately. Publish by uploading the site folder contents with paths intact.</p>\n<p>Keep the local site as the editable master and the published copy as delivery. The app cannot grade your page; validation results, device testing, and link checks are the evidence. The portfolio Dreamweaver page is the container that presents every other capstone output.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Site root folder",
      "def": "The local folder containing all site files with relative paths."
    },
    {
      "term": "Semantic HTML",
      "def": "Markup that describes meaning, such as header, nav, main, and footer."
    },
    {
      "term": "Alt text",
      "def": "Text describing an image for accessibility and broken-image fallback."
    },
    {
      "term": "External CSS",
      "def": "A separate style sheet controlling presentation across pages."
    },
    {
      "term": "Media query",
      "def": "CSS rules applying styles at specific viewport widths for responsive design."
    },
    {
      "term": "Flexbox / Grid",
      "def": "CSS layout systems for arranging content in rows, columns, and grids."
    },
    {
      "term": "Relative path",
      "def": "A file reference relative to the current page, keeping sites portable."
    },
    {
      "term": "Validation",
      "def": "Checking HTML and CSS against standards to catch errors."
    },
    {
      "term": "Contrast ratio",
      "def": "The measurable difference between text and background colours for readability."
    },
    {
      "term": "Focus visible",
      "def": "A visible indicator showing keyboard users which control is active."
    },
    {
      "term": "index.html",
      "def": "The default home page file served for a site or folder."
    },
    {
      "term": "Publish",
      "def": "Uploading site files to a server with paths intact for public viewing."
    }
  ],
  "video": {
    "title": "✅ How to Make a Website Design in Dreamweaver CC | Beginners Tutorial | (Works in 2026)",
    "embedUrl": "https://www.youtube.com/embed/v7WBbGMBZlU",
    "note": "Watch the Dreamweaver site-setup workflow, then study how an external CSS sheet controls the whole page.",
    "more": [
      {
        "title": "Dreamweaver - Tutorial for Beginners in 12 MINUTES!  [ COMPLETE ]",
        "url": "https://www.youtube.com/watch?v=csbEb1KnTQA"
      },
      {
        "title": "Free Dreamweaver CC 2018 Course - Introduction to Responsive Web Design",
        "url": "https://www.youtube.com/watch?v=4myJUbmMC4M"
      },
      {
        "title": "Creating a CSS sheet in Dreamweaver CC [16/34]",
        "url": "https://www.youtube.com/watch?v=VpRKvEWJNJk"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1 — Site setup and structure.</strong> Open Adobe Dreamweaver. Define a portfolio site with a local root folder, index.html, an images folder, and an external CSS file. Build semantic structure: header, nav, main, sections for work, and footer. Save/export: save the site folder and export a screenshot or PDF proof of the rendered page. Self-check against this checklist before marking it done: paths are relative, filenames are lowercase without spaces, heading order is logical, and the page renders in live view and a browser. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Dreamweaver and save the editable source/session file before exporting. Step 2: Export exactly as specified (save the site folder and export a screenshot or PDF proof of the rendered page) and reopen/play the exported file to confirm it matches the brief. Step 3: Self-check — paths are relative, filenames are lowercase without spaces, heading order is logical, and the page renders in live view and a browser. If any item fails, fix the source/session and export again; do not hide a source problem in the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2 — Portfolio gallery page.</strong> Open Adobe Dreamweaver. Build a portfolio gallery presenting the capstone outputs: edited photo, logo/poster, layout PDF link, video, motion clip, animation, and form PDF. Add captions with role and tools for each piece. Save/export: save the updated site and export a proof screenshot at desktop width. Self-check against this checklist before marking it done: every output is reachable in two clicks, captions are complete, images have alt text, and media loads without broken links. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Dreamweaver and save the editable source/session file before exporting. Step 2: Export exactly as specified (save the updated site and export a proof screenshot at desktop width) and reopen/play the exported file to confirm it matches the brief. Step 3: Self-check — every output is reachable in two clicks, captions are complete, images have alt text, and media loads without broken links. If any item fails, fix the source/session and export again; do not hide a source problem in the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3 — Responsive CSS pass.</strong> Open Adobe Dreamweaver. Style the page with external CSS using flexbox or grid. Add media queries for phone widths, test tap targets and text size, and fix overflow or overlap at narrow widths. Save/export: save the CSS file and export phone-width and desktop-width proof screenshots. Self-check against this checklist before marking it done: text remains readable on a phone, navigation is usable, images scale fluidly, and no horizontal scrolling appears. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Dreamweaver and save the editable source/session file before exporting. Step 2: Export exactly as specified (save the CSS file and export phone-width and desktop-width proof screenshots) and reopen/play the exported file to confirm it matches the brief. Step 3: Self-check — text remains readable on a phone, navigation is usable, images scale fluidly, and no horizontal scrolling appears. If any item fails, fix the source/session and export again; do not hide a source problem in the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4 — Contact form and accessibility.</strong> Open Adobe Dreamweaver. Add a contact form with labelled fields, required indicators, and a working mailto or form destination as briefed. Check contrast, keyboard focus order, and focus visibility. Save/export: save the site and export an accessibility checklist note with the page proof. Self-check against this checklist before marking it done: every input has a label, keyboard navigation reaches all controls, contrast passes for body text, and the form submits or composes correctly. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Dreamweaver and save the editable source/session file before exporting. Step 2: Export exactly as specified (save the site and export an accessibility checklist note with the page proof) and reopen/play the exported file to confirm it matches the brief. Step 3: Self-check — every input has a label, keyboard navigation reaches all controls, contrast passes for body text, and the form submits or composes correctly. If any item fails, fix the source/session and export again; do not hide a source problem in the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5 — Validation and link test.</strong> Open Adobe Dreamweaver. Validate HTML and CSS, fix errors, click every link, open every PDF and video from the page, and test on a phone or narrow browser window. Save/export: save the corrected site and a validation/test log. Self-check against this checklist before marking it done: validation shows no errors you left unfixed, no broken links remain, media plays, and the test log records devices and widths checked. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Dreamweaver and save the editable source/session file before exporting. Step 2: Export exactly as specified (save the corrected site and a validation/test log) and reopen/play the exported file to confirm it matches the brief. Step 3: Self-check — validation shows no errors you left unfixed, no broken links remain, media plays, and the test log records devices and widths checked. If any item fails, fix the source/session and export again; do not hide a source problem in the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6 — Portfolio Dreamweaver page output.</strong> Open Adobe Dreamweaver. Finish the portfolio page as the capstone container: purpose-led introduction, sequenced work, captions, contact route, and honest tool/AI disclosure where relevant. Publish or prepare the publish-ready folder. Save/export: save the complete site folder as the portfolio Dreamweaver page output. Self-check against this checklist before marking it done: the page argues the purpose sentence, all required outputs are present, accessibility checks pass, and the folder can be uploaded without path repairs. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Dreamweaver and save the editable source/session file before exporting. Step 2: Export exactly as specified (save the complete site folder as the portfolio Dreamweaver page output) and reopen/play the exported file to confirm it matches the brief. Step 3: Self-check — the page argues the purpose sentence, all required outputs are present, accessibility checks pass, and the folder can be uploaded without path repairs. If any item fails, fix the source/session and export again; do not hide a source problem in the export.</p>"
    }
  ],
  "quiz": [
    {
      "module": 11,
      "q": "Defining a Dreamweaver site before building pages prevents:",
      "choices": [
        "Broken links from scattered files and incorrect paths",
        "CSS errors",
        "Slow video rendering",
        "Missing fonts in PDFs"
      ],
      "answer": 0,
      "explanation": "Correct: (a). A site root folder keeps relative paths consistent across pages and assets. (b) is wrong: CSS still needs validation. (c) is wrong: video rendering belongs to video tools. (d) is wrong: PDF fonts are an Acrobat/output concern."
    },
    {
      "module": 11,
      "q": "Semantic HTML matters because:",
      "choices": [
        "It makes images smaller",
        "Search engines, screen readers, and maintainers read structure and meaning",
        "It replaces CSS",
        "It guarantees top search ranking"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Meaningful markup communicates document structure beyond appearance. (a) is wrong: image size is set by dimensions and compression. (c) is wrong: CSS still controls presentation. (d) is wrong: semantics help but never guarantee ranking."
    },
    {
      "module": 11,
      "q": "Alt text for a portfolio image should:",
      "choices": [
        "Repeat the filename",
        "Say image image image",
        "Convey the image content or purpose for someone who cannot see it",
        "Contain marketing keywords only"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Alt text is an accessibility description, not a filename or keyword dump. (a) is wrong: filenames rarely describe content. (b) is wrong: placeholder text conveys nothing. (d) is wrong: keyword stuffing harms accessibility and trust."
    },
    {
      "module": 11,
      "q": "A media query is used to:",
      "choices": [
        "Embed video",
        "Validate HTML",
        "Rename files in bulk",
        "Apply different CSS at different viewport widths"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Media queries make layouts responsive across phone, tablet, and desktop widths. (a) is wrong: video embedding is HTML/media markup. (b) is wrong: validation checks standards compliance. (c) is wrong: bulk renaming belongs to file tools such as Bridge."
    },
    {
      "module": 11,
      "q": "An external CSS file is preferred because:",
      "choices": [
        "One style change can update presentation across the whole site",
        "It removes the need for HTML",
        "It compresses images",
        "It publishes the site automatically"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Separating presentation from content makes sites maintainable. (b) is wrong: HTML still provides structure and content. (c) is wrong: image compression is an export task. (d) is wrong: publishing remains an upload step."
    },
    {
      "module": 11,
      "q": "Keyboard-only testing checks whether:",
      "choices": [
        "Colours match the brand kit",
        "Every control can be reached and operated with visible focus",
        "Video bitrate is correct",
        "PDFs are flattened"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Keyboard access is a core accessibility requirement for interactive pages. (a) is wrong: brand colour is a design check. (c) is wrong: bitrate belongs to video export. (d) is wrong: flattening belongs to PDF workflows."
    },
    {
      "module": 11,
      "q": "A contact form is professionally finished only when:",
      "choices": [
        "It has many fields",
        "It matches the colour scheme",
        "Fields are labelled and submissions reach a working destination",
        "It appears above the fold"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Unlabelled fields and dead destinations make forms unusable. (a) is wrong: field count does not prove usability. (b) is wrong: colour matching does not make a form work. (d) is wrong: position does not fix broken submission."
    },
    {
      "module": 11,
      "q": "Before publishing a portfolio page, the essential test set includes:",
      "choices": [
        "Only desktop viewing",
        "Only spell-checking the title",
        "Only checking file size",
        "Validation, link clicks, media playback, and phone-width viewing"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Publishing readiness is proven by standards, function, and device tests together. (a) is wrong: desktop-only testing misses mobile failures. (b) is wrong: titles are one small part of readiness. (c) is wrong: file size alone proves nothing about function."
    }
  ],
  "studyGuide": "\n<h3>Module 11 — Dreamweaver &amp; Web Review: Quick Reference</h3>\n<p><strong>Site:</strong> Root folder, relative paths, index.html, external CSS.</p>\n<p><strong>HTML:</strong> Semantic structure, heading order, descriptive links, real alt text.</p>\n<p><strong>CSS:</strong> Flexbox/grid layout, media queries, phone-width proofing.</p>\n<p><strong>Access:</strong> Labels, contrast, keyboard focus, working forms.</p>\n<p><strong>Publish:</strong> Validate, click everything, test on a phone. Portfolio output: Dreamweaver page presenting all capstone work.</p>\n"
};
