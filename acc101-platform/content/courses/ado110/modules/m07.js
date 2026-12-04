// ado110 - Module 7: Expressions Basics
module.exports = {
  "number": 7,
  "slug": "expressions-basics",
  "title": "Expressions Basics",
  "estTime": "3–4 hours",
  "objectives": [
    "Explain how expressions drive property values.",
    "Use wiggle for natural jitter with limits.",
    "Loop keyframed motion with loopOut.",
    "Link properties and use slider controls for adjustable rigs.",
    "Fix expression errors by reading messages and checking names."
  ],
  "sections": [
    {
      "heading": "What Expressions Do",
      "html": "<p>An expression is a small instruction attached to a property. It can link values, repeat motion, or add controlled randomness without placing keyframes on every frame.</p>\n<p>In practice, work in this order: Alt-click a stopwatch;  type a simple expression;  preview;  adjust values. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to keyframe every frame for a repeating motion. The reliable check is simple: the property animates from the expression without manual keys. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Wiggle and Controlled Randomness",
      "html": "<p>Wiggle adds random variation controlled by frequency and amount. Small values feel alive; large values make graphics shake and distract from the message.</p>\n<p>In practice, work in this order: add wiggle;  set frequency;  set amount;  preview readability. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to use huge wiggle on important text. The reliable check is simple: motion feels alive without shaking the message apart. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Loops with loopOut",
      "html": "<p>loopOut repeats keyframed motion after the last keyframe. It is useful for cycles such as blinking lights, rotating badges, and repeating icon moves.</p>\n<p>In practice, work in this order: keyframe one cycle;  add loopOut;  extend the layer;  check the loop point. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to copy keyframes for minutes of repeated motion. The reliable check is simple: the cycle repeats smoothly without a jump. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Linking Properties and Controls",
      "html": "<p>Pick-whip links let one property drive another, such as opacity following a slider. Expression controls make rigs adjustable without editing code every time.</p>\n<p>In practice, work in this order: link two properties;  add a slider control;  connect the slider;  test the range. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to hard-code every value with no controls. The reliable check is simple: one control adjusts the rig predictably. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Expression Safety and Errors",
      "html": "<p>Expression errors often come from renamed layers, wrong property paths, or syntax mistakes. Clear layer names and small tests prevent a broken rig from spreading through a project.</p>\n<p>In practice, work in this order: read the error;  check layer names;  test one line;  save after the fix. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to rename layers after building expression links. The reliable check is simple: the expression runs without errors and names are stable. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Expression",
      "def": "a small instruction that drives a property value"
    },
    {
      "term": "Pick whip",
      "def": "a tool that links one property to another"
    },
    {
      "term": "Wiggle",
      "def": "an expression that adds controlled random variation"
    },
    {
      "term": "Frequency",
      "def": "how often a wiggle changes each second"
    },
    {
      "term": "loopOut",
      "def": "an expression that repeats keyframed motion"
    },
    {
      "term": "Cycle",
      "def": "one complete repeat of an animation"
    },
    {
      "term": "Slider control",
      "def": "an adjustable control used by expressions"
    },
    {
      "term": "Link",
      "def": "connecting one property value to another"
    },
    {
      "term": "Expression error",
      "def": "a warning that expression code cannot run"
    },
    {
      "term": "Property path",
      "def": "the address an expression uses to find a value"
    }
  ],
  "video": {
    "title": "LEARN AFTER EFFECTS EXPRESSIONS For Beginners Tutorial",
    "embedUrl": "https://www.youtube.com/embed/MaBIx0gQXec",
    "note": "Watch wiggle, loops, and pick-whip links replace repetitive keyframing.",
    "more": [
      {
        "title": "16 Useful Expressions in After Effects - Part 1 of 2",
        "url": "https://www.youtube.com/watch?v=gK1Ejt7qND0"
      },
      {
        "title": "19 Useful Expressions in After Effects - Part 2 of 2",
        "url": "https://www.youtube.com/watch?v=VgoUQ3eubD0"
      },
      {
        "title": "After Effects Tutorial | Wiggle Expression",
        "url": "https://www.youtube.com/watch?v=rvHjWUI0jXE"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe After Effects and complete this hands-on step: add a simple rotation expression to a badge. Save or export the result as an MP4 clip driven by an expression using the file name pattern <em>ado110-m07-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “What Expressions Do.” Step 2: Compare it with the check from the reading: the property animates from the expression without manual keys. Step 3: If it fails, fix the most likely cause first — keyframe every frame for a repeating motion — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe After Effects and complete this hands-on step: add subtle wiggle to a floating icon. Save or export the result as an MP4 clip with subtle wiggle using the file name pattern <em>ado110-m07-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Wiggle and Controlled Randomness.” Step 2: Compare it with the check from the reading: motion feels alive without shaking the message apart. Step 3: If it fails, fix the most likely cause first — use huge wiggle on important text — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe After Effects and complete this hands-on step: loop a blinking light cycle. Save or export the result as an MP4 looping clip using the file name pattern <em>ado110-m07-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Loops with loopOut.” Step 2: Compare it with the check from the reading: the cycle repeats smoothly without a jump. Step 3: If it fails, fix the most likely cause first — copy keyframes for minutes of repeated motion — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe After Effects and complete this hands-on step: link a shape opacity to a slider control. Save or export the result as the saved .aep project using the file name pattern <em>ado110-m07-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Linking Properties and Controls.” Step 2: Compare it with the check from the reading: one control adjusts the rig predictably. Step 3: If it fails, fix the most likely cause first — hard-code every value with no controls — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe After Effects and complete this hands-on step: break and fix a simple expression link in a practice comp. Save or export the result as the saved .aep project using the file name pattern <em>ado110-m07-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Expression Safety and Errors.” Step 2: Compare it with the check from the reading: the expression runs without errors and names are stable. Step 3: If it fails, fix the most likely cause first — rename layers after building expression links — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe After Effects again and finish the module project: combine the five steps above into one short piece, export a finished VFX/composite shot as an H.264 MP4 plus the saved .aep project, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe After Effects and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Which choice correctly explains “Expression”?",
      "choices": [
        "how often a wiggle changes each second",
        "a small instruction that drives a property value",
        "an adjustable control used by expressions",
        "the address an expression uses to find a value"
      ],
      "answer": 1,
      "explanation": "Correct: (b). “Expression” is correctly explained as: a small instruction that drives a property value (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Pick whip” mean in this module?",
      "choices": [
        "an expression that repeats keyframed motion",
        "a tool that links one property to another",
        "connecting one property value to another",
        "a small instruction that drives a property value"
      ],
      "answer": 1,
      "explanation": "Correct: (b). “Pick whip” means: a tool that links one property to another (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Wiggle”?",
      "choices": [
        "one complete repeat of an animation",
        "a warning that expression code cannot run",
        "a tool that links one property to another",
        "an expression that adds controlled random variation"
      ],
      "answer": 3,
      "explanation": "Correct: (d). That description matches “Wiggle”: an expression that adds controlled random variation (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to control wiggle speed. Which concept is the best fit?",
      "choices": [
        "Expression",
        "Pick whip",
        "Wiggle",
        "Frequency"
      ],
      "answer": 3,
      "explanation": "Correct: (d). The best fit is “Frequency” because how often a wiggle changes each second (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “loopOut”?",
      "choices": [
        "connecting one property value to another",
        "a small instruction that drives a property value",
        "an expression that repeats keyframed motion",
        "how often a wiggle changes each second"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “loopOut” is correctly explained as: an expression that repeats keyframed motion (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Cycle” mean in this module?",
      "choices": [
        "a warning that expression code cannot run",
        "one complete repeat of an animation",
        "a tool that links one property to another",
        "an expression that repeats keyframed motion"
      ],
      "answer": 1,
      "explanation": "Correct: (b). “Cycle” means: one complete repeat of an animation (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Slider control”?",
      "choices": [
        "the address an expression uses to find a value",
        "an expression that adds controlled random variation",
        "one complete repeat of an animation",
        "an adjustable control used by expressions"
      ],
      "answer": 3,
      "explanation": "Correct: (d). That description matches “Slider control”: an adjustable control used by expressions (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to drive opacity from a control. Which concept is the best fit?",
      "choices": [
        "loopOut",
        "Cycle",
        "Link",
        "Slider control"
      ],
      "answer": 2,
      "explanation": "Correct: (c). The best fit is “Link” because connecting one property value to another (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 7 — Expressions Basics: Quick Reference</h3>\n<p><strong>Core idea:</strong> Expressions automate animation with small instructions instead of many keyframes.</p>\n<p><strong>What Expressions Do:</strong> the property animates from the expression without manual keys.</p>\n<p><strong>Wiggle and Controlled Randomness:</strong> motion feels alive without shaking the message apart.</p>\n<p><strong>Loops with loopOut:</strong> the cycle repeats smoothly without a jump.</p>\n<p><strong>Linking Properties and Controls:</strong> one control adjusts the rig predictably.</p>\n<p><strong>Expression Safety and Errors:</strong> the expression runs without errors and names are stable.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe After Effects, export a finished VFX/composite shot as an H.264 MP4 plus the saved .aep project, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
