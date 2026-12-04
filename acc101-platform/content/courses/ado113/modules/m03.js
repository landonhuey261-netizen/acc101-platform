// ado113 - Module 3: Fresco Pixel Brushes: Sketching, Inking & Texture
module.exports = {
  "number": 3,
  "slug": "fresco-pixel-brushes",
  "title": "Fresco Pixel Brushes: Sketching, Inking & Texture",
  "estTime": "3–4 hours",
  "objectives": [
    "Explain what makes a brush a pixel brush.",
    "Set brush size, flow, and smoothing for sketching and inking.",
    "Use stylus pressure to control line weight.",
    "Add texture without muddying the drawing.",
    "Export a PNG and judge line quality with a rubric."
  ],
  "sections": [
    {
      "heading": "What Pixel Brushes Are",
      "html": "<p>Pixel brushes paint with pixels, the same tiny squares that make up a photo. They can imitate pencils, ink pens, charcoal, and textured paint, and Fresco can load Photoshop brushes as pixel brushes.</p>\n<p>Because the marks are pixels, a pixel drawing has a fixed resolution: zoom far enough and you will see the squares.</p>\n"
    },
    {
      "heading": "Size, Flow, and Smoothing",
      "html": "<p>Brush size sets how wide the mark is, and flow sets how much paint lands with each pass. Smoothing steadies shaky hand movement so long curves look clean, but too much smoothing makes lines feel slow and rubbery.</p>\n<p>Sketch with low flow and light pressure, then ink with higher flow and just enough smoothing to keep the line alive.</p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Size sets width, flow sets paint amount, smoothing steadies the line.</div></p>\n"
    },
    {
      "heading": "Pressure Is Your Line Weight",
      "html": "<p>A stylus reports how hard you press, and Fresco can map that pressure to brush size or flow. Press lightly for sketch lines and harder where a line should swell, the way a real brush pen behaves.</p>\n<p>If every line looks the same weight, check the brush settings before blaming your hand.</p>\n"
    },
    {
      "heading": "Texture Without Mud",
      "html": "<p>Textured brushes add grain that keeps flat digital color from looking plastic. Lay texture on its own layer at low opacity so you can dial it back, and keep texture out of faces and focal points where it fights the detail.</p>\n<p>Muddy art usually means too many mid-tone strokes piled on one layer, not a bad brush.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong><ul><li>Pixel brushes paint fixed-resolution marks and can load Photoshop brushes.</li><li>Size sets width, flow sets paint amount, smoothing steadies the line.</li><li>Stylus pressure controls line weight when the brush is set to use it.</li><li>Put texture on its own low-opacity layer so it stays adjustable.</li></ul></p>\n<p><strong>Common mistake:</strong> Ink with maximum smoothing until every line looks stiff.</p>\n<p><strong>Common mistake:</strong> Pile texture on the same layer as the face at full opacity.</p>\n<p><strong>Common mistake:</strong> Blame the stylus when pressure settings are turned off.</p>\n<p><strong>Ready check:</strong> Open Adobe Fresco, finish the textured character sketch, export pixel-sketch.png, and judge it against this module's rubric. This app cannot grade your file, so your honest check is the grade that matters.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Pixel brush",
      "def": "A Fresco brush that paints with pixels, like a pencil, pen, or textured paint brush."
    },
    {
      "term": "Flow",
      "def": "How much paint a brush lays down with each pass."
    },
    {
      "term": "Smoothing",
      "def": "A setting that steadies hand movement to make lines cleaner."
    },
    {
      "term": "Pressure sensitivity",
      "def": "The stylus reporting how hard you press so lines can grow or shrink."
    },
    {
      "term": "Line weight",
      "def": "How thick or thin a drawn line is."
    },
    {
      "term": "Texture brush",
      "def": "A brush that leaves grain or pattern in the stroke instead of a flat mark."
    },
    {
      "term": "Eraser",
      "def": "A tool that removes pixels; the Touch Shortcut can make any brush act as one."
    },
    {
      "term": "Sketch layer",
      "def": "A rough drawing layer you refine or hide before final inking."
    },
    {
      "term": "Inking",
      "def": "Drawing clean final lines over a sketch."
    },
    {
      "term": "Photoshop brush",
      "def": "A brush made for Photoshop that Fresco can also load as a pixel brush."
    },
    {
      "term": "Opacity",
      "def": "How solid or see-through a stroke or layer appears."
    },
    {
      "term": "Zoom",
      "def": "Magnifying the canvas view; it changes your view, not the artwork's pixels."
    }
  ],
  "video": {
    "title": "Adobe Fresco - Turn a Photo into Painting",
    "embedUrl": "https://www.youtube.com/embed/SdaQxaxOwIs",
    "note": "Follow the photo-to-painting tutorial for pixel brush handling, then watch the sketch-to-illustration process videos.",
    "more": [
      {
        "title": "I turned this motorcycle into a cartoon",
        "url": "https://www.youtube.com/watch?v=wwFq9FG3chI"
      },
      {
        "title": "Tutorial - How to Draw a Cool Street Graffiti Skull - IPad Pro-Adobe Fresco",
        "url": "https://www.youtube.com/watch?v=Z_1NcHa2Tu4"
      },
      {
        "title": "How to Draw Tree Foliage in Adobe Fresco | Easy Digital Painting Tutorial 🌳",
        "url": "https://www.youtube.com/watch?v=aDstioPS2YQ"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Fresco. Open your Layered-Sketch document or create a new 3000 × 3000 canvas named Pixel-Sketch. Save your work and note the file name you used. Self-check rubric: explain what makes a brush a pixel brush; set brush size, flow, and smoothing for sketching and inking; use stylus pressure to control line weight; add texture without muddying the drawing; export a png and judge line quality with a rubric.</p>",
      "solution": "<p><strong>Expected result:</strong> The app is open with a correctly named starting file for the textured character sketch. <strong>Self-check:</strong> Explain what makes a brush a pixel brush. This app cannot grade your file; judge it against the rubric honestly.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> In Adobe Fresco, sketch with a pencil pixel brush using pressure and smoothing. Keep the original recoverable (layers, a master copy, or unedited code) while you work. Self-check rubric: explain what makes a brush a pixel brush; set brush size, flow, and smoothing for sketching and inking; use stylus pressure to control line weight; add texture without muddying the drawing; export a png and judge line quality with a rubric.</p>",
      "solution": "<p><strong>Expected result:</strong> Pixel brushes paint fixed-resolution marks and can load Photoshop brushes. <strong>Self-check:</strong> Set brush size, flow, and smoothing for sketching and inking. Compare your file against this point before moving on.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> In Adobe Fresco, ink and add texture with two more pixel brushes, then erase with the Touch Shortcut. Self-check rubric: explain what makes a brush a pixel brush; set brush size, flow, and smoothing for sketching and inking; use stylus pressure to control line weight; add texture without muddying the drawing; export a png and judge line quality with a rubric.</p>",
      "solution": "<p><strong>Expected result:</strong> Stylus pressure controls line weight when the brush is set to use it. <strong>Self-check:</strong> Use stylus pressure to control line weight. Fix the weakest rubric point now, while the file is open.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> In Adobe Fresco, run the safety, rights, or accessibility pass for this module: Get brushes from Adobe or the brush maker's own store, and check the license before using them in work you sell. Apply that call to your textured character sketch and note what you changed. Self-check rubric: explain what makes a brush a pixel brush; set brush size, flow, and smoothing for sketching and inking; use stylus pressure to control line weight; add texture without muddying the drawing; export a png and judge line quality with a rubric.</p>",
      "solution": "<p><strong>Expected result:</strong> Brushes are creative work with licenses. Use Adobe's library or the maker's official source, and respect whether commercial use is allowed. <strong>Self-check:</strong> Add texture without muddying the drawing. A file that fails this pass is not finished, however good it looks.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Export or save your finished work as pixel-sketch.png from Adobe Fresco. Open or preview the exported file outside the editing view (in a browser, viewer, or player as fits) and confirm it matches your work. Self-check rubric: explain what makes a brush a pixel brush; set brush size, flow, and smoothing for sketching and inking; use stylus pressure to control line weight; add texture without muddying the drawing; export a png and judge line quality with a rubric.</p>",
      "solution": "<p><strong>Expected result:</strong> pixel-sketch.png exists, opens correctly, and shows the finished textured character sketch. <strong>Self-check:</strong> Export a PNG and judge line quality with a rubric. An export is proven by opening the exported file itself.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Grade your own pixel-sketch.png against the rubric point by point. Fix the single weakest point in Adobe Fresco, re-export, and write three sentences naming what you fixed and what you would improve next time. Self-check rubric: explain what makes a brush a pixel brush; set brush size, flow, and smoothing for sketching and inking; use stylus pressure to control line weight; add texture without muddying the drawing; export a png and judge line quality with a rubric.</p>",
      "solution": "<p><strong>Expected result:</strong> A re-exported pixel-sketch.png with the weakest rubric point fixed, plus an honest three-sentence reflection. <strong>Self-check:</strong> Put texture on its own low-opacity layer so it stays adjustable. This app cannot grade creative files; your rubric judgment is the real assessment.</p>"
    }
  ],
  "quiz": [
    {
      "q": "While building your textured character sketch, you meet the term “Pixel brush”. What does it mean?",
      "choices": [
        "How much paint a brush lays down with each pass.",
        "A setting that steadies hand movement to make lines cleaner.",
        "The stylus reporting how hard you press so lines can grow or shrink.",
        "A Fresco brush that paints with pixels, like a pencil, pen, or textured paint brush."
      ],
      "answer": 3,
      "explanation": "Correct: (d). Pixel brush means: A Fresco brush that paints with pixels, like a pencil, pen, or textured paint brush. The other choices are the definitions of Flow, Smoothing, Pressure sensitivity, not of Pixel brush."
    },
    {
      "q": "Which term means: The stylus reporting how hard you press so lines can grow or shrink.",
      "choices": [
        "Pressure sensitivity",
        "Line weight",
        "Texture brush",
        "Eraser"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Pressure sensitivity is the term for: The stylus reporting how hard you press so lines can grow or shrink. The other choices name different ideas from this module."
    },
    {
      "q": "In Adobe Fresco, what does “Texture brush” mean?",
      "choices": [
        "A tool that removes pixels; the Touch Shortcut can make any brush act as one.",
        "A brush that leaves grain or pattern in the stroke instead of a flat mark.",
        "A rough drawing layer you refine or hide before final inking.",
        "Drawing clean final lines over a sketch."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Texture brush means: A brush that leaves grain or pattern in the stroke instead of a flat mark. The other choices are the definitions of Eraser, Sketch layer, Inking, not of Texture brush."
    },
    {
      "q": "Which of the following is TRUE about Inking in your textured character sketch?",
      "choices": [
        "A brush made for Photoshop that Fresco can also load as a pixel brush.",
        "How solid or see-through a stroke or layer appears.",
        "Drawing clean final lines over a sketch.",
        "Magnifying the canvas view; it changes your view, not the artwork's pixels."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Inking: Drawing clean final lines over a sketch. The other choices describe Photoshop brush, Opacity, Zoom."
    },
    {
      "q": "During your textured character sketch, you reach the step about size, flow, and smoothing. Which action is correct?",
      "choices": [
        "Size sets width, flow sets paint amount, smoothing steadies the line.",
        "Ink with maximum smoothing until every line looks stiff.",
        "Pile texture on the same layer as the face at full opacity.",
        "Blame the stylus when pressure settings are turned off."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Size sets width, flow sets paint amount, smoothing steadies the line. Each other choice repeats a common mistake from this module's recap."
    },
    {
      "q": "You want to load a brush pack you found on a random download site. What is the safe first call?",
      "choices": [
        "Install it because brushes cannot carry licenses.",
        "Get brushes from Adobe or the brush maker's own store, and check the license before using them in work you sell.",
        "Use it in paid work since brushes are just tools.",
        "Share the pack with friends because you downloaded it free."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Brushes are creative work with licenses. Use Adobe's library or the maker's official source, and respect whether commercial use is allowed. The other choices put convenience ahead of safety, rights, or accessibility."
    },
    {
      "q": "Which term means: How solid or see-through a stroke or layer appears.",
      "choices": [
        "Zoom",
        "Pixel brush",
        "Opacity",
        "Flow"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Opacity is the term for: How solid or see-through a stroke or layer appears. The other choices name different ideas from this module."
    },
    {
      "q": "Before exporting your pixel-sketch.png for the textured character sketch, which final habit does this module require?",
      "choices": [
        "Ink with maximum smoothing until every line looks stiff.",
        "Pile texture on the same layer as the face at full opacity.",
        "Blame the stylus when pressure settings are turned off.",
        "Put texture on its own low-opacity layer so it stays adjustable."
      ],
      "answer": 3,
      "explanation": "Correct: (d). Put texture on its own low-opacity layer so it stays adjustable. Each other choice repeats a common mistake from this module's recap."
    }
  ],
  "studyGuide": "\n<h3>Module 3 — Fresco Pixel Brushes: Sketching, Inking & Texture: Quick Reference</h3>\n<p><strong>Core idea:</strong> Explain what makes a brush a pixel brush.</p>\n<p><strong>Key terms:</strong> Pixel brush · Flow · Smoothing · Pressure sensitivity · Line weight · Texture brush · Eraser · Sketch layer.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Pixel brushes paint fixed-resolution marks and can load Photoshop brushes.</li>\n<li>Size sets width, flow sets paint amount, smoothing steadies the line.</li>\n<li>Stylus pressure controls line weight when the brush is set to use it.</li>\n<li>Put texture on its own low-opacity layer so it stays adjustable.</li>\n</ul>\n<p><strong>Hands-on:</strong> Open Adobe Fresco, finish the textured character sketch, and export pixel-sketch.png. This app cannot grade your file, so judge it against the assignment rubric.</p>\n<p><strong>Watch out:</strong> Ink with maximum smoothing until every line looks stiff.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
