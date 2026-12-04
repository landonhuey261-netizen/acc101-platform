// ado104 - Module 1: Illustrator Workspace & Vector Thinking
module.exports = {
  "number": 1,
  "slug": "illustrator-workspace",
  "title": "Illustrator Workspace & Vector Thinking",
  "estTime": "3–4 hours",
  "objectives": [
    "Explain vector versus raster thinking clearly.",
    "Navigate Illustrator workspace, artboards, and panels.",
    "Create documents with correct size and color mode.",
    "Save AI masters and export copies safely.",
    "State subscription and grading limits."
  ],
  "sections": [
    {
      "heading": "Vector Thinking",
      "html": "<p>Vectors are mathematical paths: points, lines, curves, fills. They scale infinitely without blur because software redraws math at any size. Logos, icons, type, and illustrations belong in vectors. Photos belong in raster editors. Illustrator builds vectors; Photoshop edits pixels.</p>\n<p>Vector thinking builds shapes from paths, not painted pixels. Clean paths use minimal anchor points. Messy paths with hundreds of points wobble and edit poorly. Simplicity is structural quality.</p>"
    },
    {
      "heading": "Workspace Tour",
      "html": "<p>Illustrator places artboards centrally, tools left, panels right, control bar top. Artboards are pages within documents for multiple designs. Layers, Properties, Color, and Appearance panels govern daily work. Workspaces arrange panels per task; reset when disorder grows.</p>\n<p>Selection tools differ: Selection moves whole objects, Direct Selection edits points and segments. Confusing them causes beginner frustration. Learn both early.</p>"
    },
    {
      "heading": "Document Setup",
      "html": "<p>New documents need size, units, color mode, and artboard count. Print documents use inches/millimeters with CMYK planning; screen documents use pixels with RGB. Raster effects resolution affects placed images and effects, not vector sharpness.</p>\n<p>Set bleed for print artboards. Name documents clearly and save AI masters in Work folders. Illustrator is a paid Creative Cloud subscription app; this app cannot grade vector files, only knowledge via quizzes and rubrics.</p>"
    },
    {
      "heading": "Saving and Exporting",
      "html": "<p>Save masters as AI preserving layers and editability. Export copies: PDF for print, SVG/PNG for web, EPS only when legacy workflows demand. Export As and Save As serve different purposes like Photoshop. Never deliver only PNGs when vectors may need scaling.</p>\n<p>Package documents with linked images and font notes for collaborators. Missing links and fonts break files elsewhere.</p>"
    },
    {
      "heading": "First Vector File",
      "html": "<p>Your ADO104 output is a vector logo/poster package. Start with a practice AI file containing shapes and text, saved and exported as PDF and PNG.</p>\n<p>Small cycles teach setup before complex drawing begins.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Vector",
      "def": "Mathematical path graphic scaling without blur."
    },
    {
      "term": "Raster",
      "def": "Pixel-grid image."
    },
    {
      "term": "Artboard",
      "def": "Page area within Illustrator document."
    },
    {
      "term": "Anchor point",
      "def": "Path point defining shape geometry."
    },
    {
      "term": "Path",
      "def": "Line or curve built from anchor points."
    },
    {
      "term": "Fill",
      "def": "Interior color of shape."
    },
    {
      "term": "Stroke",
      "def": "Outline applied to path."
    },
    {
      "term": "Direct Selection",
      "def": "Tool editing points and segments."
    },
    {
      "term": "AI format",
      "def": "Illustrator layered master format."
    },
    {
      "term": "Bleed",
      "def": "Artwork beyond trim for print."
    }
  ],
  "video": {
    "title": "Adobe Illustrator for Beginners | FREE COURSE",
    "embedUrl": "https://www.youtube.com/embed/Ib8UBwu3yGA",
    "note": "Watch workspace and artboard setup, then create your first AI document.",
    "more": [
      {
        "title": "The Complete Beginners Guide To Adobe Illustrator | FREE COURSE",
        "embedUrl": "https://www.youtube.com/embed/IBouhf4seWQ",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      },
      {
        "title": "Learn Adobe Illustrator 2025 in 1 Hour – Beginner's Full Crash Course",
        "embedUrl": "https://www.youtube.com/embed/h7komjsQq50",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      },
      {
        "title": "Adobe Illustrator Full Beginner Course",
        "embedUrl": "https://www.youtube.com/embed/A5grF4szxMc",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Illustrator. Create document 11x17 inches CMYK with bleed for poster practice. Save as vector-working.ai. Self-check: artboard size and bleed correct.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: setup matches print intent; AI master saved. Fix mode before drawing.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe Illustrator. Draw rectangle, ellipse, and text on separate layers. Save. Self-check: Selection moves objects, Direct Selection edits points.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: tools distinguished; layers named. Practice both selections.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe Illustrator. Export vector-v01.pdf and vector-v01.png. Self-check: PDF text sharp zoomed, PNG opens.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: exports correct; master editable. Note vector sharpness versus raster.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe Illustrator. Scale shapes 400 percent and inspect edges. Self-check: edges remain sharp proving vector behavior. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: scaling test passes. The app cannot grade vectors — zoom proof judges.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe Illustrator. Create second artboard for logo practice. Save. Self-check: artboards named clearly.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: multi-artboard workflow started. Keep sizes purposeful.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe Illustrator. Back up AI master. Self-check: backup opens with layers. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: backup verified; originals preserved.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Vectors scale without blur because they are:",
      "choices": [
        "Mathematical paths redrawn at any size",
        "Pixel grids",
        "JPEGs",
        "Screenshots"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Math preserves sharpness. (b) is wrong: rasters pixelate. (c) is wrong: JPEGs compress pixels. (d) is wrong: screenshots are raster."
    },
    {
      "q": "Direct Selection differs from Selection by editing:",
      "choices": [
        "Whole objects only",
        "Print settings",
        "Points and segments",
        "Licenses"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Point-level control defines it. (a) is wrong: Selection moves wholes. (b) is wrong: print is setup. (d) is wrong: rights are legal."
    },
    {
      "q": "Print documents should plan color as:",
      "choices": [
        "RGB only",
        "CMYK with bleed",
        "Grayscale",
        "No mode"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Ink workflows need CMYK planning. (a) is wrong: RGB targets screens. (c) is wrong: color work needs color. (d) is wrong: mode governs output."
    },
    {
      "q": "AI masters preserve:",
      "choices": [
        "Flattened pixels",
        "JPEG artifacts",
        "Alt text",
        "Layers and editability"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Masters stay revisable. (a) is wrong: flattening destroys structure. (b) is wrong: artifacts are flaws. (c) is wrong: alt text is publishing."
    },
    {
      "q": "Illustrator for this course is:",
      "choices": [
        "Free",
        "Browser-only",
        "Paid Creative Cloud subscription app",
        "Included with printers"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Subscription provides access. (a) is wrong: trials end. (b) is wrong: desktop app used. (d) is wrong: printers bundle no Illustrator."
    },
    {
      "q": "This app grades vector files by:",
      "choices": [
        "It cannot grade creative files; rubrics guide self-checks",
        "Inspecting paths",
        "Printing posters",
        "Syncing libraries"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Knowledge quizzed, files self-judged. (b) is wrong: no path grading. (c) is wrong: printing is your step. (d) is wrong: sync copies files."
    },
    {
      "q": "Minimal anchor points produce:",
      "choices": [
        "Wobbly paths",
        "Larger files",
        "Raster blur",
        "Smooth editable curves"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Fewer points clean geometry. (a) is wrong: excess points wobble. (b) is wrong: files shrink. (c) is wrong: vectors stay sharp."
    },
    {
      "q": "Artboards allow:",
      "choices": [
        "One design only",
        "Multiple sized designs in one document",
        "Automatic licensing",
        "Pixel editing"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Pages coexist efficiently. (a) is wrong: multiple boards allowed. (c) is wrong: rights are legal. (d) is wrong: Photoshop edits pixels."
    }
  ],
  "studyGuide": "\n<h3>Module 1 — Illustrator Workspace & Vector Thinking: Quick Reference</h3>\n<p><strong>Core idea:</strong> Build mathematical paths on correctly set artboards and preserve AI masters.</p>\n<p><strong>Key terms:</strong> Vector · Raster · Artboard · Anchor point · Path · Fill · Stroke · Direct Selection.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Vectors scale, rasters pixelate.</li>\n<li>Direct Selection edits points.</li>\n<li>Print CMYK plus bleed, screen RGB.</li>\n</ul>\n<p><strong>Watch out:</strong> Illustrator is paid subscription software; this app cannot grade vector files.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking, then open the Adobe app and repeat the module's hands-on steps on a practice copy. The app cannot grade your creative file — use the assignment checklists to judge it yourself. If you can do both, you have this module.</p>\n"
};
