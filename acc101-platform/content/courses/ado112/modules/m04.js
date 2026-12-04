// ado112 - Module 4: Tweens: Classic, Motion & Shape
module.exports = {
  "number": 4,
  "slug": "tweens-classic-motion-shape",
  "title": "Tweens: Classic, Motion & Shape",
  "estTime": "3–4 hours",
  "objectives": [
    "Use classic tweens for symbol position, scale, rotation, and color changes.",
    "Use motion tweens and the Motion Editor for property curves.",
    "Guide tweens along paths for arcs and planned routes.",
    "Use shape tweens and hints to morph one shape into another.",
    "Choose classic, motion, or shape tweens by artwork and control needs."
  ],
  "sections": [
    {
      "heading": "Classic Tweens",
      "html": "<p>Classic tweens animate symbol instances between keyframes. They suit simple moves where the same symbol travels, scales, rotates, or fades across the stage.</p>\n<p>In practice, work in this order: create a symbol;  set keyframes;  apply classic tween;  ease the motion. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to tween raw shapes that are not symbols with a classic tween. The reliable check is simple: the symbol moves smoothly between keyframes. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Motion Tweens and Motion Editor",
      "html": "<p>Motion tweens animate properties with editable curves in the Motion Editor. Curves control easing for position, rotation, scale, and color with more precision than default spacing.</p>\n<p>In practice, work in this order: apply a motion tween;  open Motion Editor;  shape curves;  preview easing. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to accept default easing for every move. The reliable check is simple: property curves create the intended easing. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Motion Paths and Guides",
      "html": "<p>Motion paths make symbols follow curved routes instead of straight lines. Guides help objects travel along roads, arcs, and planned trajectories with consistent timing.</p>\n<p>In practice, work in this order: create a path;  attach the tween;  orient to path if needed;  ease the travel. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to move a plane in a straight line when the brief asks for an arc. The reliable check is simple: the symbol follows the intended route smoothly. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Shape Tweens and Shape Hints",
      "html": "<p>Shape tweens morph raw shapes between keyframes. Shape hints tell Animate which points correspond, reducing twisted morphs when shapes are complex.</p>\n<p>In practice, work in this order: draw start and end shapes;  apply shape tween;  add hints;  preview the morph. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to morph complex shapes without hints. The reliable check is simple: the morph changes cleanly without twisting. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Choosing the Right Tween",
      "html": "<p>Classic tweens suit symbol moves, motion tweens suit curve control, and shape tweens suit raw-shape morphs. Choosing by artwork prevents broken tweens and unnecessary redraws.</p>\n<p>In practice, work in this order: identify artwork type;  choose tween type;  test easing;  check playback. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to force a shape tween onto a symbol rig. The reliable check is simple: the tween type matches artwork and control needs. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Classic tween",
      "def": "a tween animating a symbol between keyframes"
    },
    {
      "term": "Symbol instance",
      "def": "a placed copy of a Library symbol"
    },
    {
      "term": "Motion tween",
      "def": "a tween with editable property curves"
    },
    {
      "term": "Motion Editor",
      "def": "a panel for editing motion tween curves"
    },
    {
      "term": "Motion path",
      "def": "a route a tweened symbol follows"
    },
    {
      "term": "Orient to path",
      "def": "rotating a symbol to match path direction"
    },
    {
      "term": "Shape tween",
      "def": "a tween that morphs one raw shape into another"
    },
    {
      "term": "Shape hint",
      "def": "a marker matching points between morph shapes"
    },
    {
      "term": "Tween",
      "def": "generated in-between motion between keyframes"
    },
    {
      "term": "Raw shape",
      "def": "editable shape artwork not converted to a symbol"
    }
  ],
  "video": {
    "title": "How to use Classic Tweens (and Classic Motion Guides) - Adobe Animate CC Tutorial",
    "embedUrl": "https://www.youtube.com/embed/gmlZFtzHPsE",
    "note": "Compare classic, motion, and shape tweens on the same simple move.",
    "more": [
      {
        "title": "SHAPE TWEENS Adobe Animate CC Tutorial + Using Shape Hints",
        "url": "https://www.youtube.com/watch?v=au7VgSyJ0FE"
      },
      {
        "title": "Basic Movement Tutorial for Beginners - Adobe Animate CC [Level 1]",
        "url": "https://www.youtube.com/watch?v=AmKQH9OuknA"
      },
      {
        "title": "Adobe Animate Animation Tutorial (Part 4): Lip Sync, Acting, Polish + Export MP4",
        "url": "https://www.youtube.com/watch?v=wQotTrF4Yw4"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Animate and complete this hands-on step: classic-tween a logo across the stage. Save or export the result as an MP4 logo-move clip using the file name pattern <em>ado112-m04-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Animate. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Classic Tweens.” Step 2: Compare it with the check from the reading: the symbol moves smoothly between keyframes. Step 3: If it fails, fix the most likely cause first — tween raw shapes that are not symbols with a classic tween — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe Animate and complete this hands-on step: motion-tween a bouncing badge with custom easing. Save or export the result as an MP4 badge clip using the file name pattern <em>ado112-m04-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Animate. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Motion Tweens and Motion Editor.” Step 2: Compare it with the check from the reading: property curves create the intended easing. Step 3: If it fails, fix the most likely cause first — accept default easing for every move — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe Animate and complete this hands-on step: animate a plane along a curved path. Save or export the result as an MP4 path clip using the file name pattern <em>ado112-m04-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Animate. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Motion Paths and Guides.” Step 2: Compare it with the check from the reading: the symbol follows the intended route smoothly. Step 3: If it fails, fix the most likely cause first — move a plane in a straight line when the brief asks for an arc — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe Animate and complete this hands-on step: morph a circle into a star with shape hints. Save or export the result as an MP4 morph clip using the file name pattern <em>ado112-m04-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Animate. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Shape Tweens and Shape Hints.” Step 2: Compare it with the check from the reading: the morph changes cleanly without twisting. Step 3: If it fails, fix the most likely cause first — morph complex shapes without hints — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe Animate and complete this hands-on step: build the same move with two tween types and compare. Save or export the result as two MP4 test clips using the file name pattern <em>ado112-m04-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Animate. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Choosing the Right Tween.” Step 2: Compare it with the check from the reading: the tween type matches artwork and control needs. Step 3: If it fails, fix the most likely cause first — force a shape tween onto a symbol rig — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe Animate again and finish the module project: combine the five steps above into one short piece, export a short animated scene as an MP4 plus the saved Animate .fla or Character Animator project, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe Animate and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does “Classic tween” mean in this module?",
      "choices": [
        "a marker matching points between morph shapes",
        "a tween animating a symbol between keyframes",
        "a panel for editing motion tween curves",
        "a tween that morphs one raw shape into another"
      ],
      "answer": 1,
      "explanation": "Correct: (b). “Classic tween” means: a tween animating a symbol between keyframes (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Symbol instance”?",
      "choices": [
        "a placed copy of a Library symbol",
        "generated in-between motion between keyframes",
        "a route a tweened symbol follows",
        "a marker matching points between morph shapes"
      ],
      "answer": 0,
      "explanation": "Correct: (a). That description matches “Symbol instance”: a placed copy of a Library symbol (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to control easing precisely. Which concept is the best fit?",
      "choices": [
        "Symbol instance",
        "Motion Editor",
        "Motion tween",
        "Motion path"
      ],
      "answer": 2,
      "explanation": "Correct: (c). The best fit is “Motion tween” because a tween with editable property curves (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Motion Editor”?",
      "choices": [
        "a panel for editing motion tween curves",
        "a tween animating a symbol between keyframes",
        "a tween that morphs one raw shape into another",
        "editable shape artwork not converted to a symbol"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Motion Editor” is correctly explained as: a panel for editing motion tween curves (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Motion path” mean in this module?",
      "choices": [
        "a placed copy of a Library symbol",
        "a marker matching points between morph shapes",
        "a tween animating a symbol between keyframes",
        "a route a tweened symbol follows"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Motion path” means: a route a tweened symbol follows (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Orient to path”?",
      "choices": [
        "a tween with editable property curves",
        "generated in-between motion between keyframes",
        "a placed copy of a Library symbol",
        "rotating a symbol to match path direction"
      ],
      "answer": 3,
      "explanation": "Correct: (d). That description matches “Orient to path”: rotating a symbol to match path direction (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to turn a circle into a star. Which concept is the best fit?",
      "choices": [
        "Classic tween",
        "Shape tween",
        "Symbol instance",
        "Motion tween"
      ],
      "answer": 1,
      "explanation": "Correct: (b). The best fit is “Shape tween” because a tween that morphs one raw shape into another (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Shape hint”?",
      "choices": [
        "a route a tweened symbol follows",
        "a marker matching points between morph shapes",
        "a tween animating a symbol between keyframes",
        "a panel for editing motion tween curves"
      ],
      "answer": 1,
      "explanation": "Correct: (b). “Shape hint” is correctly explained as: a marker matching points between morph shapes (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 4 — Tweens: Classic, Motion & Shape: Quick Reference</h3>\n<p><strong>Core idea:</strong> Tweens generate in-between motion from keyframes and symbols.</p>\n<p><strong>Classic Tweens:</strong> the symbol moves smoothly between keyframes.</p>\n<p><strong>Motion Tweens and Motion Editor:</strong> property curves create the intended easing.</p>\n<p><strong>Motion Paths and Guides:</strong> the symbol follows the intended route smoothly.</p>\n<p><strong>Shape Tweens and Shape Hints:</strong> the morph changes cleanly without twisting.</p>\n<p><strong>Choosing the Right Tween:</strong> the tween type matches artwork and control needs.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe Animate, export a short animated scene as an MP4 plus the saved Animate .fla or Character Animator project, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
