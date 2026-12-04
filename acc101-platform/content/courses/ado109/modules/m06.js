// ado109 - Module 6: Text Layers & Text Animation
module.exports = {
  "number": 6,
  "slug": "text-layers-animation",
  "title": "Text Layers & Text Animation",
  "estTime": "3–4 hours",
  "objectives": [
    "Create and style text layers with readable size and contrast.",
    "Use tracking, leading, and alignment to shape a title block.",
    "Animate part of a text layer with animators and range selectors.",
    "Use tracking and opacity animators for clean title reveals.",
    "Plan captions, safe margins, and flashing-safe text motion."
  ],
  "sections": [
    {
      "heading": "Text Layer Basics",
      "html": "<p>A text layer holds editable words, font, size, color, and alignment. Text that looks fine on a monitor may be too small on a phone, so size and contrast should be checked at delivery size.</p>\n<p>In practice, work in this order: type the line;  set font and size;  align it;  check contrast on the background. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to choose thin low-contrast text for a busy background. The reliable check is simple: the line is readable at phone size. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Character and Paragraph Controls",
      "html": "<p>Tracking changes letter spacing, leading changes line spacing, and alignment controls how lines sit in the frame. Small spacing changes can make a title feel calm and professional or crowded and hard to read.</p>\n<p>In practice, work in this order: set alignment;  adjust tracking;  adjust leading;  preview the block. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to fix crowded text by shrinking it further. The reliable check is simple: lines have clear spacing and a tidy alignment. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Text Animators and Range Selectors",
      "html": "<p>A text animator changes a property such as Position or Opacity, and a range selector decides which characters are affected. This lets letters rise one by one without splitting the sentence into many layers.</p>\n<p>In practice, work in this order: add an animator;  set the range;  keyframe the selector;  preview readability. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to split every letter into its own layer for a simple stagger. The reliable check is simple: characters animate in order and the final line is still readable. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Tracking and Opacity Text Effects",
      "html": "<p>Tracking animation can spread letters as they appear, while opacity animation fades them in. Used lightly, these effects feel polished; used heavily, they make words hard to read.</p>\n<p>In practice, work in this order: add opacity animator;  add slight tracking change;  ease the reveal;  hold the final line. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to spread letters so far that words break apart. The reliable check is simple: the reveal ends in a clean readable line. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Captions and Text Safety",
      "html": "<p>Titles should stay inside safe margins so platform controls do not cover them. Speech needs captions or a transcript, and text motion should avoid rapid flashing or constant movement that makes reading hard.</p>\n<p>In practice, work in this order: keep text in safe margins;  add caption notes for speech;  avoid flashing;  check phone crop. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to place key words where platform buttons cover them. The reliable check is simple: text is inside safe margins and speech has caption support. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Text layer",
      "def": "a layer containing editable text"
    },
    {
      "term": "Contrast",
      "def": "the difference between text and background brightness"
    },
    {
      "term": "Tracking",
      "def": "spacing between letters"
    },
    {
      "term": "Leading",
      "def": "spacing between lines of text"
    },
    {
      "term": "Text animator",
      "def": "a control that animates a text property"
    },
    {
      "term": "Range selector",
      "def": "a control that chooses which characters an animator affects"
    },
    {
      "term": "Tracking animator",
      "def": "a text animator that changes letter spacing over time"
    },
    {
      "term": "Opacity animator",
      "def": "a text animator that changes text transparency"
    },
    {
      "term": "Safe margin",
      "def": "the inner frame area where important content stays visible"
    },
    {
      "term": "Caption",
      "def": "text that represents speech and important sounds"
    }
  ],
  "video": {
    "title": "TYPOGRAPHY TEXT ANIMATION IN AFTER EFFECTS  : After Effects Tutorial",
    "embedUrl": "https://www.youtube.com/embed/XX_A-BvZFAQ",
    "note": "Watch range selectors animate part of a text layer while the rest stays readable.",
    "more": [
      {
        "title": "Liquid Text Morph in After Effects (No Plugin)",
        "url": "https://www.youtube.com/watch?v=1pJRcOj_khw"
      },
      {
        "title": "After Effects Tutorial: Kinetic Typography #017",
        "url": "https://www.youtube.com/watch?v=X8qtRQv562U"
      },
      {
        "title": "How to Animate Text Shapes for Custom Wordmarks in After Effects",
        "url": "https://www.youtube.com/watch?v=YilB8sQxTYA"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe After Effects and complete this hands-on step: create a two-line title with strong contrast. Save or export the result as a PNG still of the title using the file name pattern <em>ado109-m06-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Text Layer Basics.” Step 2: Compare it with the check from the reading: the line is readable at phone size. Step 3: If it fails, fix the most likely cause first — choose thin low-contrast text for a busy background — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe After Effects and complete this hands-on step: set a title and subtitle with balanced spacing. Save or export the result as a PNG still of the title block using the file name pattern <em>ado109-m06-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Character and Paragraph Controls.” Step 2: Compare it with the check from the reading: lines have clear spacing and a tidy alignment. Step 3: If it fails, fix the most likely cause first — fix crowded text by shrinking it further — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe After Effects and complete this hands-on step: make words fade in one by one with a range selector. Save or export the result as a 4-second MP4 clip using the file name pattern <em>ado109-m06-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Text Animators and Range Selectors.” Step 2: Compare it with the check from the reading: characters animate in order and the final line is still readable. Step 3: If it fails, fix the most likely cause first — split every letter into its own layer for a simple stagger — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe After Effects and complete this hands-on step: build a title reveal with fade and slight tracking. Save or export the result as a 4-second MP4 clip using the file name pattern <em>ado109-m06-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Tracking and Opacity Text Effects.” Step 2: Compare it with the check from the reading: the reveal ends in a clean readable line. Step 3: If it fails, fix the most likely cause first — spread letters so far that words break apart — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe After Effects and complete this hands-on step: place a title in safe margins and write caption lines for a spoken sentence. Save or export the result as a PNG still plus caption text in the project notes using the file name pattern <em>ado109-m06-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Captions and Text Safety.” Step 2: Compare it with the check from the reading: text is inside safe margins and speech has caption support. Step 3: If it fails, fix the most likely cause first — place key words where platform buttons cover them — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe After Effects again and finish the module project: combine the five steps above into one short piece, export a 5–10 second H.264 MP4 motion-graphics clip plus the saved .aep project, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe After Effects and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "A learner needs to add a title. Which concept is the best fit?",
      "choices": [
        "Text layer",
        "Tracking",
        "Leading",
        "Text animator"
      ],
      "answer": 0,
      "explanation": "Correct: (a). The best fit is “Text layer” because a layer containing editable text (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Contrast”?",
      "choices": [
        "a layer containing editable text",
        "spacing between lines of text",
        "a text animator that changes letter spacing over time",
        "the difference between text and background brightness"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Contrast” is correctly explained as: the difference between text and background brightness (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Tracking” mean in this module?",
      "choices": [
        "spacing between letters",
        "the difference between text and background brightness",
        "a control that animates a text property",
        "a text animator that changes text transparency"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Tracking” means: spacing between letters (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Leading”?",
      "choices": [
        "spacing between lines of text",
        "spacing between letters",
        "a control that chooses which characters an animator affects",
        "the inner frame area where important content stays visible"
      ],
      "answer": 0,
      "explanation": "Correct: (a). That description matches “Leading”: spacing between lines of text (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to fade letters in sequence. Which concept is the best fit?",
      "choices": [
        "Text layer",
        "Contrast",
        "Tracking",
        "Text animator"
      ],
      "answer": 3,
      "explanation": "Correct: (d). The best fit is “Text animator” because a control that animates a text property (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Range selector”?",
      "choices": [
        "a control that animates a text property",
        "a control that chooses which characters an animator affects",
        "a text animator that changes text transparency",
        "a layer containing editable text"
      ],
      "answer": 1,
      "explanation": "Correct: (b). “Range selector” is correctly explained as: a control that chooses which characters an animator affects (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Tracking animator” mean in this module?",
      "choices": [
        "a control that chooses which characters an animator affects",
        "a text animator that changes letter spacing over time",
        "the inner frame area where important content stays visible",
        "the difference between text and background brightness"
      ],
      "answer": 1,
      "explanation": "Correct: (b). “Tracking animator” means: a text animator that changes letter spacing over time (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Opacity animator”?",
      "choices": [
        "a text animator that changes letter spacing over time",
        "a text animator that changes text transparency",
        "text that represents speech and important sounds",
        "spacing between letters"
      ],
      "answer": 1,
      "explanation": "Correct: (b). That description matches “Opacity animator”: a text animator that changes text transparency (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 6 — Text Layers & Text Animation: Quick Reference</h3>\n<p><strong>Core idea:</strong> Text animation must stay readable while it moves.</p>\n<p><strong>Text Layer Basics:</strong> the line is readable at phone size.</p>\n<p><strong>Character and Paragraph Controls:</strong> lines have clear spacing and a tidy alignment.</p>\n<p><strong>Text Animators and Range Selectors:</strong> characters animate in order and the final line is still readable.</p>\n<p><strong>Tracking and Opacity Text Effects:</strong> the reveal ends in a clean readable line.</p>\n<p><strong>Captions and Text Safety:</strong> text is inside safe margins and speech has caption support.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe After Effects, export a 5–10 second H.264 MP4 motion-graphics clip plus the saved .aep project, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
