// ado104 - Module 3: The Pen Tool & Paths
module.exports = {
  "number": 3,
  "slug": "pen-tool-paths",
  "title": "The Pen Tool & Paths",
  "estTime": "3–4 hours",
  "objectives": [
    "Draw straight and curved paths with Pen tool.",
    "Control anchor points and direction handles.",
    "Edit paths with Direct Selection and anchor tools.",
    "Trace sketches into clean vectors.",
    "Keep paths minimal and smooth."
  ],
  "sections": [
    {
      "heading": "Pen Fundamentals",
      "html": "<p>Pen clicks create corner points and straight segments. Click-drag creates smooth points with direction handles controlling curves. Close paths by clicking start points. Fill and stroke settings determine appearance; trace with stroke only, fill none initially.</p>\n<p>Pen mastery is curve control: handles length and angle govern curvature. Short handles make gentle curves; long handles make dramatic bends. Practice on simple shapes before tracing complex art.</p>"
    },
    {
      "heading": "Point Types",
      "html": "<p>Corner points change direction sharply; smooth points flow curves; combination points curve one side, corner the other. Convert points by Alt-dragging handles. Add points where curves need control, delete points causing wobbles. Fewer points, smoother paths.</p>\n<p>Direct Selection moves points and handles after drawing. Anchor tools add, delete, convert points. Edit paths iteratively: draw roughly, refine points, check smoothness zoomed and at final size.</p>"
    },
    {
      "heading": "Tracing Sketches",
      "html": "<p>Place sketches as locked template layers at reduced opacity. Trace major contours first, details second. Build shapes in logical pieces rather than one giant path. Tracing teaches path planning: where points belong at curve extremes.</p>\n<p>Place points at tops, bottoms, and direction changes of curves. Points mid-curve create wobbles. Handle directions follow curve tangents. Planned points produce professional smoothness.</p>"
    },
    {
      "heading": "Curvature and Pencil",
      "html": "<p>Curvature tool draws smooth curves by clicking points, easier for beginners but less precise than Pen. Pencil draws freehand paths smoothed by settings. Choose Pen for logos and precision, Curvature for quick smooth shapes, Pencil for organic sketches.</p>\n<p>All path tools produce editable anchors. Clean freehand paths by simplifying excess points. Tool choice serves geometry, not habit.</p>"
    },
    {
      "heading": "Path Quality Checks",
      "html": "<p>Outline view reveals path structure without fills hiding flaws. Check for stray points, overlapping segments, unclosed shapes.</p>\n<p>Smooth paths show evenly spaced points at extremes. Repair before coloring; color hides structural sins temporarily.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Pen tool",
      "def": "Precision path drawing tool."
    },
    {
      "term": "Anchor point",
      "def": "Path node defining geometry."
    },
    {
      "term": "Direction handle",
      "def": "Control lever shaping curves."
    },
    {
      "term": "Corner point",
      "def": "Sharp direction-change point."
    },
    {
      "term": "Smooth point",
      "def": "Flowing curve point."
    },
    {
      "term": "Closed path",
      "def": "Path returning to start forming shape."
    },
    {
      "term": "Template layer",
      "def": "Locked guide layer for tracing."
    },
    {
      "term": "Curvature tool",
      "def": "Click-based smooth curve tool."
    },
    {
      "term": "Simplify",
      "def": "Reducing excess anchor points."
    },
    {
      "term": "Outline view",
      "def": "Wireframe display of paths."
    }
  ],
  "video": {
    "title": "How To Use The Pen Tool in Illustrator",
    "embedUrl": "https://www.youtube.com/embed/cik1Ed9gzLE",
    "note": "Watch handle control shape curves, then trace a simple silhouette.",
    "more": [
      {
        "title": "Adobe Illustrator Pen Tool | How to Use It the Right Way",
        "embedUrl": "https://www.youtube.com/embed/3lwLJdYkf-I",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      },
      {
        "title": "Adobe Illustrator Tutorial for Beginners: A Free 4 Hour Masterclass",
        "embedUrl": "https://www.youtube.com/embed/a4J5urGDJxQ",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      },
      {
        "title": "Adobe Illustrator for Beginners | FREE COURSE",
        "embedUrl": "https://www.youtube.com/embed/Ib8UBwu3yGA",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Illustrator. Pen-draw triangle, square, and heart with minimal points. Save as pen-working.ai. Self-check: heart curves smooth in Outline view.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: points minimal; curves smooth. Delete wobble points.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe Illustrator. Place sketch/photo as template layer. Trace silhouette with Pen. Self-check: points sit at curve extremes. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: tracing planned; template locked. Refine handles for smoothness.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe Illustrator. Convert one smooth point to corner and back. Self-check: direction change sharpens then flows. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: point types understood. Practice Alt-drag handles.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe Illustrator. Draw same curve with Curvature tool and compare point counts. Export pen-check.png. Self-check: Pen version has fewer, cleaner points.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: comparison honest. The app cannot grade paths — Outline view judges.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe Illustrator. Close paths and fill shapes. Self-check: fills solid without gaps. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: closed geometry correct. Fix unclosed paths.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe Illustrator. Back up AI master. Self-check: paths editable in backup. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: backup verified; structure clean.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Click-drag with Pen creates:",
      "choices": [
        "Smooth points with direction handles",
        "Corner points only",
        "Text",
        "Selections"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Dragging pulls handles for curves. (b) is wrong: clicks make corners. (c) is wrong: type is separate. (d) is wrong: selections move objects."
    },
    {
      "q": "Points belong at curve extremes because mid-curve points:",
      "choices": [
        "Smooth paths",
        "License art",
        "Create wobbles and excess control",
        "Set fills"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Extremes govern curvature efficiently. (a) is wrong: excess points roughen. (b) is wrong: rights are legal. (d) is wrong: fills are appearance."
    },
    {
      "q": "Fewer anchor points generally produce:",
      "choices": [
        "Messier paths",
        "Smoother editable curves",
        "Raster blur",
        "Larger files"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Minimal geometry flows. (a) is wrong: excess points wobble. (c) is wrong: vectors stay sharp. (d) is wrong: files shrink."
    },
    {
      "q": "Template layers for tracing should be:",
      "choices": [
        "Deleted first",
        "Flattened",
        "Printed",
        "Locked at reduced opacity as guides"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Locked guides prevent accidents. (a) is wrong: guides needed during tracing. (b) is wrong: layers persist. (c) is wrong: printing follows completion."
    },
    {
      "q": "Outline view helps by revealing:",
      "choices": [
        "Colors",
        "Licenses",
        "Path structure flaws hidden by fills",
        "Exports"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Wireframes expose geometry. (a) is wrong: fills hide in outline. (b) is wrong: rights are legal. (d) is wrong: exports deliver."
    },
    {
      "q": "Curvature tool suits beginners for:",
      "choices": [
        "Quick smooth curves with less handle control",
        "Logo precision always",
        "Text editing",
        "Print setup"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Click curves ease learning. (b) is wrong: Pen is more precise. (c) is wrong: type is separate. (d) is wrong: setup is document."
    },
    {
      "q": "Unclosed paths fail fills because:",
      "choices": [
        "Colors reject them",
        "Strokes vanish",
        "Layers lock",
        "Gaps prevent solid shape definition"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Closure defines interiors. (a) is wrong: fills need closed geometry. (b) is wrong: strokes persist. (c) is wrong: locking is manual."
    },
    {
      "q": "Direction handle length governs:",
      "choices": [
        "File size",
        "Curve drama: long handles bend more",
        "Layer order",
        "Alt text"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Leverage shapes curvature. (a) is wrong: size is storage. (c) is wrong: order is stacking. (d) is wrong: alt text is publishing."
    }
  ],
  "studyGuide": "\n<h3>Module 3 — The Pen Tool & Paths: Quick Reference</h3>\n<p><strong>Core idea:</strong> Planned minimal points at curve extremes produce smooth professional paths.</p>\n<p><strong>Key terms:</strong> Pen tool · Anchor point · Direction handle · Corner point · Smooth point · Closed path · Template layer · Curvature tool.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Click corners, drag curves.</li>\n<li>Points at extremes, handles on tangents.</li>\n<li>Check paths in Outline view.</li>\n</ul>\n<p><strong>Watch out:</strong> Excess points wobble; delete before coloring.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking, then open the Adobe app and repeat the module's hands-on steps on a practice copy. The app cannot grade your creative file — use the assignment checklists to judge it yourself. If you can do both, you have this module.</p>\n"
};
