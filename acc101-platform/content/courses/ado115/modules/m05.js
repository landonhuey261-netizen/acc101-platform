// ado115 - Module 5: Images & Media: Alt Text, Responsive Images & Embedded Video
module.exports = {
  "number": 5,
  "slug": "images-and-media",
  "title": "Images & Media: Alt Text, Responsive Images & Embedded Video",
  "estTime": "3–4 hours",
  "objectives": [
    "Add images with correct paths and dimensions.",
    "Write alt text that conveys purpose, or mark decoration correctly.",
    "Keep image file sizes reasonable for fast loading.",
    "Embed video accessibly with titles and captions where possible.",
    "Use only images and media you have rights to publish."
  ],
  "sections": [
    {
      "heading": "Images Need Paths and Sizes",
      "html": "<p>The img element points at an image file with src and describes it with alt. Width and height attributes reserve space so the page does not jump while images load.</p>\n<p>Images belong in the images folder with lowercase hyphenated names, linked by relative paths that keep working after publishing.</p>\n"
    },
    {
      "heading": "Alt Text Is the Image in Words",
      "html": "<p>Alt text replaces the image for people who cannot see it and for browsers that fail to load it. Write the image's purpose: “Students glazing pots in the studio” beats “IMG_2041.” Purely decorative images get empty alt text so screen readers skip them instead of announcing noise.</p><p><div class=\"callout\"><strong>Key idea:</strong> Alt text conveys purpose; decorative images get empty alt.</div></p>\n"
    },
    {
      "heading": "File Size Is a Feature",
      "html": "<p>A 6-megabyte photo makes a page crawl on mobile connections. Resize images to the size they display at, compress them sensibly, and use modern formats where supported.</p>\n<p>Visitors judge a slow page as a broken page, whatever its content.</p>\n"
    },
    {
      "heading": "Video With Manners",
      "html": "<p>Embedded video needs a title describing its content, controls users can operate, and captions for spoken words. Autoplaying sound is hostile; let visitors choose to press play.</p>\n<p>A video that cannot be paused or understood without hearing is a barrier, not a feature.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong><ul><li>Reserve image space with width and height to prevent page jumps.</li><li>Alt text conveys purpose; decorative images get empty alt.</li><li>Resize and compress images for fast loading.</li><li>Video needs titles, controls, and captions.</li></ul></p>\n<p><strong>Common mistake:</strong> Use the file name as alt text.</p>\n<p><strong>Common mistake:</strong> Publish multi-megabyte photos at full size.</p>\n<p><strong>Common mistake:</strong> Autoplay video with sound.</p>\n<p><strong>Ready check:</strong> Open Adobe Dreamweaver, finish the image-rich page, export gallery.html, and judge it against this module's rubric. This app cannot grade your file, so your honest check is the grade that matters.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "img element",
      "def": "The HTML element that places an image on a page."
    },
    {
      "term": "src",
      "def": "The attribute holding an image file's path."
    },
    {
      "term": "Alt text",
      "def": "Words replacing an image for people who cannot see it."
    },
    {
      "term": "Decorative image",
      "def": "An image adding no information, given empty alt text."
    },
    {
      "term": "Compression",
      "def": "Reducing image file size while keeping acceptable quality."
    },
    {
      "term": "Responsive image",
      "def": "An image that adapts its size or source to the screen."
    },
    {
      "term": "Embed",
      "def": "Placing external media such as video inside a page."
    },
    {
      "term": "Caption",
      "def": "Text of spoken words shown with a video."
    },
    {
      "term": "License",
      "def": "Permission terms for using an image or video."
    },
    {
      "term": "Layout shift",
      "def": "Page content jumping as images load without reserved space."
    },
    {
      "term": "File size",
      "def": "How much data a file uses, affecting load speed."
    },
    {
      "term": "Media",
      "def": "Images, audio, and video content on a page."
    }
  ],
  "video": {
    "title": "HTML for Beginners (2026): Full Course | Build Your First Website Step by Step",
    "embedUrl": "https://www.youtube.com/embed/CLBgRf8xUiY",
    "note": "Watch the images chapter of the HTML course, then place your own images with real alt text.",
    "more": [
      {
        "title": "Learn HTML – Full Tutorial for Beginners",
        "url": "https://www.youtube.com/watch?v=kUMe1FH4CHE"
      },
      {
        "title": "HTML Full Course - Build a Website Tutorial",
        "url": "https://www.youtube.com/watch?v=pQN-pnXPaVg"
      },
      {
        "title": "HTML Full Course Tutorial for Beginners - Learn EVERYTHING You Need to Know in Detail 🔍",
        "url": "https://www.youtube.com/watch?v=zutb5Clb_0Y"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Dreamweaver. Add two images you own or may use to your images folder and place them on a new page. Save your work and note the file name you used. Self-check rubric: add images with correct paths and dimensions; write alt text that conveys purpose, or mark decoration correctly; keep image file sizes reasonable for fast loading; embed video accessibly with titles and captions where possible; use only images and media you have rights to publish.</p>",
      "solution": "<p><strong>Expected result:</strong> The app is open with a correctly named starting file for the image-rich page. <strong>Self-check:</strong> Add images with correct paths and dimensions. This app cannot grade your file; judge it against the rubric honestly.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> In Adobe Dreamweaver, write alt text for each image and set responsive sizing in CSS later. Keep the original recoverable (layers, a master copy, or unedited code) while you work. Self-check rubric: add images with correct paths and dimensions; write alt text that conveys purpose, or mark decoration correctly; keep image file sizes reasonable for fast loading; embed video accessibly with titles and captions where possible; use only images and media you have rights to publish.</p>",
      "solution": "<p><strong>Expected result:</strong> Reserve image space with width and height to prevent page jumps. <strong>Self-check:</strong> Write alt text that conveys purpose, or mark decoration correctly. Compare your file against this point before moving on.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> In Adobe Dreamweaver, embed one video with a title and check the page on a narrow screen. Self-check rubric: add images with correct paths and dimensions; write alt text that conveys purpose, or mark decoration correctly; keep image file sizes reasonable for fast loading; embed video accessibly with titles and captions where possible; use only images and media you have rights to publish.</p>",
      "solution": "<p><strong>Expected result:</strong> Resize and compress images for fast loading. <strong>Self-check:</strong> Keep image file sizes reasonable for fast loading. Fix the weakest rubric point now, while the file is open.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> In Adobe Dreamweaver, run the safety, rights, or accessibility pass for this module: Get permission or a license, or use your own or properly licensed images instead. Apply that call to your image-rich page and note what you changed. Self-check rubric: add images with correct paths and dimensions; write alt text that conveys purpose, or mark decoration correctly; keep image file sizes reasonable for fast loading; embed video accessibly with titles and captions where possible; use only images and media you have rights to publish.</p>",
      "solution": "<p><strong>Expected result:</strong> Visibility is not permission and credit is not a license. Rights come before publishing. <strong>Self-check:</strong> Embed video accessibly with titles and captions where possible. A file that fails this pass is not finished, however good it looks.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Export or save your finished work as gallery.html from Adobe Dreamweaver. Open or preview the exported file outside the editing view (in a browser, viewer, or player as fits) and confirm it matches your work. Self-check rubric: add images with correct paths and dimensions; write alt text that conveys purpose, or mark decoration correctly; keep image file sizes reasonable for fast loading; embed video accessibly with titles and captions where possible; use only images and media you have rights to publish.</p>",
      "solution": "<p><strong>Expected result:</strong> gallery.html exists, opens correctly, and shows the finished image-rich page. <strong>Self-check:</strong> Use only images and media you have rights to publish. An export is proven by opening the exported file itself.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Grade your own gallery.html against the rubric point by point. Fix the single weakest point in Adobe Dreamweaver, re-export, and write three sentences naming what you fixed and what you would improve next time. Self-check rubric: add images with correct paths and dimensions; write alt text that conveys purpose, or mark decoration correctly; keep image file sizes reasonable for fast loading; embed video accessibly with titles and captions where possible; use only images and media you have rights to publish.</p>",
      "solution": "<p><strong>Expected result:</strong> A re-exported gallery.html with the weakest rubric point fixed, plus an honest three-sentence reflection. <strong>Self-check:</strong> Video needs titles, controls, and captions. This app cannot grade creative files; your rubric judgment is the real assessment.</p>"
    }
  ],
  "quiz": [
    {
      "q": "While building your image-rich page, you meet the term “img element”. What does it mean?",
      "choices": [
        "The attribute holding an image file's path.",
        "The HTML element that places an image on a page.",
        "Words replacing an image for people who cannot see it.",
        "An image adding no information, given empty alt text."
      ],
      "answer": 1,
      "explanation": "Correct: (b). img element means: The HTML element that places an image on a page. The other choices are the definitions of src, Alt text, Decorative image, not of img element."
    },
    {
      "q": "Which term means: An image adding no information, given empty alt text.",
      "choices": [
        "Compression",
        "Responsive image",
        "Decorative image",
        "Embed"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Decorative image is the term for: An image adding no information, given empty alt text. The other choices name different ideas from this module."
    },
    {
      "q": "In Adobe Dreamweaver, what does “Responsive image” mean?",
      "choices": [
        "Placing external media such as video inside a page.",
        "Text of spoken words shown with a video.",
        "Permission terms for using an image or video.",
        "An image that adapts its size or source to the screen."
      ],
      "answer": 3,
      "explanation": "Correct: (d). Responsive image means: An image that adapts its size or source to the screen. The other choices are the definitions of Embed, Caption, License, not of Responsive image."
    },
    {
      "q": "Which of the following is TRUE about License in your image-rich page?",
      "choices": [
        "Permission terms for using an image or video.",
        "Page content jumping as images load without reserved space.",
        "How much data a file uses, affecting load speed.",
        "Images, audio, and video content on a page."
      ],
      "answer": 0,
      "explanation": "Correct: (a). License: Permission terms for using an image or video. The other choices describe Layout shift, File size, Media."
    },
    {
      "q": "During your image-rich page, you reach the step about alt text is the image in words. Which action is correct?",
      "choices": [
        "Use the file name as alt text.",
        "Publish multi-megabyte photos at full size.",
        "Alt text conveys purpose; decorative images get empty alt.",
        "Autoplay video with sound."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Alt text conveys purpose; decorative images get empty alt. Each other choice repeats a common mistake from this module's recap."
    },
    {
      "q": "You want to use a photographer's image from their website on your page. What is the safe call?",
      "choices": [
        "Use it because it is publicly visible.",
        "Use it with a credit line only.",
        "Use it since your site is small.",
        "Get permission or a license, or use your own or properly licensed images instead."
      ],
      "answer": 3,
      "explanation": "Correct: (d). Visibility is not permission and credit is not a license. Rights come before publishing. The other choices put convenience ahead of safety, rights, or accessibility."
    },
    {
      "q": "Which term means: How much data a file uses, affecting load speed.",
      "choices": [
        "File size",
        "Media",
        "img element",
        "src"
      ],
      "answer": 0,
      "explanation": "Correct: (a). File size is the term for: How much data a file uses, affecting load speed. The other choices name different ideas from this module."
    },
    {
      "q": "Before exporting your gallery.html for the image-rich page, which final habit does this module require?",
      "choices": [
        "Use the file name as alt text.",
        "Video needs titles, controls, and captions.",
        "Publish multi-megabyte photos at full size.",
        "Autoplay video with sound."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Video needs titles, controls, and captions. Each other choice repeats a common mistake from this module's recap."
    }
  ],
  "studyGuide": "\n<h3>Module 5 — Images & Media: Alt Text, Responsive Images & Embedded Video: Quick Reference</h3>\n<p><strong>Core idea:</strong> Add images with correct paths and dimensions.</p>\n<p><strong>Key terms:</strong> img element · src · Alt text · Decorative image · Compression · Responsive image · Embed · Caption.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Reserve image space with width and height to prevent page jumps.</li>\n<li>Alt text conveys purpose; decorative images get empty alt.</li>\n<li>Resize and compress images for fast loading.</li>\n<li>Video needs titles, controls, and captions.</li>\n</ul>\n<p><strong>Hands-on:</strong> Open Adobe Dreamweaver, finish the image-rich page, and export gallery.html. This app cannot grade your file, so judge it against the assignment rubric.</p>\n<p><strong>Watch out:</strong> Use the file name as alt text.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
