// ado109 - Module 3: Keyframes & Timing Basics
module.exports = {
  "number": 3,
  "slug": "keyframes-timing-basics",
  "title": "Keyframes & Timing Basics",
  "estTime": "3–4 hours",
  "objectives": [
    "Explain how a keyframe stores a property value at a time.",
    "Use keyframe distance to control speed and spacing.",
    "Choose Hold for sudden changes and Linear for constant change.",
    "Reuse keyframes to build entrances, exits, and loops.",
    "Move between keyframes and clean up stray keys."
  ],
  "sections": [
    {
      "heading": "What a Keyframe Records",
      "html": "<p>A keyframe stores one value at one moment, such as Position at frame 0. When a second keyframe stores a different value later, After Effects calculates the in-between values during playback.</p>\n<p>In practice, work in this order: move the playhead;  click the stopwatch;  change the value later;  preview the change. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to change a value without the stopwatch and expect animation. The reliable check is simple: two keyframes exist and the value changes between them. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Timing and Spacing",
      "html": "<p>Keyframes placed farther apart create slower change, while keyframes placed close together create faster change. Timing is how long an action takes; spacing is how far the object moves between frames.</p>\n<p>In practice, work in this order: set two keyframes;  move them closer or farther;  preview speed;  adjust spacing. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to judge speed only by distance and ignore time. The reliable check is simple: the action duration matches the brief in seconds. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Hold and Linear Keyframes",
      "html": "<p>Hold keyframes keep a value until the next keyframe, creating a sudden jump. Linear keyframes change at a constant rate, which can feel robotic but is useful for steady moves and mechanical motion.</p>\n<p>In practice, work in this order: choose Hold for jumps;  choose Linear for constant speed;  preview the feel. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to use Hold when smooth motion is required. The reliable check is simple: the motion either jumps or moves steadily as intended. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Copying and Reversing Keyframes",
      "html": "<p>Copied keyframes preserve timing, so an entrance can be reused for an exit. Reversing keyframes plays the same timing backward, which is useful when a graphic should leave the way it entered.</p>\n<p>In practice, work in this order: select keyframes;  copy them;  paste at the exit time;  reverse if needed. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to rebuild the same timing by hand for every layer. The reliable check is simple: the exit timing matches the entrance timing. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Keyframe Navigation",
      "html": "<p>Jumping from keyframe to keyframe prevents accidental edits at the wrong time. Stray keyframes often cause small unwanted moves, so cleaning them is part of finishing an animation.</p>\n<p>In practice, work in this order: open the property;  jump keyframe to keyframe;  delete stray keys;  preview again. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to edit while the playhead sits between keyframes without checking. The reliable check is simple: every keyframe has a purpose and the preview has no surprise moves. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Keyframe",
      "def": "a stored property value at a specific time"
    },
    {
      "term": "Stopwatch",
      "def": "the control that enables keyframing for a property"
    },
    {
      "term": "Timing",
      "def": "how long an action takes"
    },
    {
      "term": "Spacing",
      "def": "how far an object moves between frames"
    },
    {
      "term": "Hold keyframe",
      "def": "a keyframe that keeps its value until the next keyframe"
    },
    {
      "term": "Linear interpolation",
      "def": "constant-rate change between keyframes"
    },
    {
      "term": "Paste reversed keyframes",
      "def": "pasting copied keyframes in reverse order"
    },
    {
      "term": "Loop",
      "def": "repeating an animation cycle"
    },
    {
      "term": "Current-time indicator",
      "def": "the playhead that shows the frame being edited"
    },
    {
      "term": "Stray keyframe",
      "def": "an unwanted keyframe that causes an unintended change"
    }
  ],
  "video": {
    "title": "The Secret to Smooth After Effects Animation",
    "embedUrl": "https://www.youtube.com/embed/ZfXRJHDPwG4",
    "note": "Watch the stopwatch, keyframe diamonds, and current-time indicator working together.",
    "more": [
      {
        "title": "Top 10 After Effects Tips You Need to Know",
        "url": "https://www.youtube.com/watch?v=6asnacLpu9E"
      },
      {
        "title": "How to Create Stunning Animations in Adobe After Effects: A Beginner's Guide",
        "url": "https://www.youtube.com/watch?v=4IbpW3vNJiM"
      },
      {
        "title": "After Effects CC 2015 Tutorial |Animation,Mask,Tracking,3D,Text,Shape,VFX & etc|Beginner to Advanced",
        "url": "https://www.youtube.com/watch?v=C9gd-gjXNCs"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe After Effects and complete this hands-on step: animate a dot from left to right over 2 seconds. Save or export the result as a 2-second MP4 clip using the file name pattern <em>ado109-m03-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “What a Keyframe Records.” Step 2: Compare it with the check from the reading: two keyframes exist and the value changes between them. Step 3: If it fails, fix the most likely cause first — change a value without the stopwatch and expect animation — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe After Effects and complete this hands-on step: make the same move in 1 second and then in 3 seconds. Save or export the result as two short MP4 clips using the file name pattern <em>ado109-m03-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Timing and Spacing.” Step 2: Compare it with the check from the reading: the action duration matches the brief in seconds. Step 3: If it fails, fix the most likely cause first — judge speed only by distance and ignore time — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe After Effects and complete this hands-on step: make a blinking dot with Hold keyframes. Save or export the result as a 3-second MP4 clip using the file name pattern <em>ado109-m03-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Hold and Linear Keyframes.” Step 2: Compare it with the check from the reading: the motion either jumps or moves steadily as intended. Step 3: If it fails, fix the most likely cause first — use Hold when smooth motion is required — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe After Effects and complete this hands-on step: copy a title entrance and reverse it for the exit. Save or export the result as a 5-second MP4 clip using the file name pattern <em>ado109-m03-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Copying and Reversing Keyframes.” Step 2: Compare it with the check from the reading: the exit timing matches the entrance timing. Step 3: If it fails, fix the most likely cause first — rebuild the same timing by hand for every layer — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe After Effects and complete this hands-on step: clean a supplied messy keyframe set in your practice comp. Save or export the result as the saved .aep project using the file name pattern <em>ado109-m03-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Keyframe Navigation.” Step 2: Compare it with the check from the reading: every keyframe has a purpose and the preview has no surprise moves. Step 3: If it fails, fix the most likely cause first — edit while the playhead sits between keyframes without checking — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe After Effects again and finish the module project: combine the five steps above into one short piece, export a 5–10 second H.264 MP4 motion-graphics clip plus the saved .aep project, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe After Effects and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Which choice correctly explains “Keyframe”?",
      "choices": [
        "pasting copied keyframes in reverse order",
        "an unwanted keyframe that causes an unintended change",
        "how long an action takes",
        "a stored property value at a specific time"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Keyframe” is correctly explained as: a stored property value at a specific time (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Stopwatch” mean in this module?",
      "choices": [
        "repeating an animation cycle",
        "the control that enables keyframing for a property",
        "a stored property value at a specific time",
        "how far an object moves between frames"
      ],
      "answer": 1,
      "explanation": "Correct: (b). “Stopwatch” means: the control that enables keyframing for a property (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Timing”?",
      "choices": [
        "the playhead that shows the frame being edited",
        "the control that enables keyframing for a property",
        "a keyframe that keeps its value until the next keyframe",
        "how long an action takes"
      ],
      "answer": 3,
      "explanation": "Correct: (d). That description matches “Timing”: how long an action takes (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to control the feel of motion between keyframes. Which concept is the best fit?",
      "choices": [
        "Stopwatch",
        "Spacing",
        "Timing",
        "Hold keyframe"
      ],
      "answer": 1,
      "explanation": "Correct: (b). The best fit is “Spacing” because how far an object moves between frames (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Hold keyframe”?",
      "choices": [
        "a keyframe that keeps its value until the next keyframe",
        "a stored property value at a specific time",
        "how far an object moves between frames",
        "pasting copied keyframes in reverse order"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Hold keyframe” is correctly explained as: a keyframe that keeps its value until the next keyframe (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Linear interpolation” mean in this module?",
      "choices": [
        "constant-rate change between keyframes",
        "the control that enables keyframing for a property",
        "a keyframe that keeps its value until the next keyframe",
        "repeating an animation cycle"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Linear interpolation” means: constant-rate change between keyframes (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Paste reversed keyframes”?",
      "choices": [
        "how long an action takes",
        "pasting copied keyframes in reverse order",
        "constant-rate change between keyframes",
        "the playhead that shows the frame being edited"
      ],
      "answer": 1,
      "explanation": "Correct: (b). That description matches “Paste reversed keyframes”: pasting copied keyframes in reverse order (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to repeat a motion pattern. Which concept is the best fit?",
      "choices": [
        "Keyframe",
        "Stopwatch",
        "Loop",
        "Timing"
      ],
      "answer": 2,
      "explanation": "Correct: (c). The best fit is “Loop” because repeating an animation cycle (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 3 — Keyframes & Timing Basics: Quick Reference</h3>\n<p><strong>Core idea:</strong> Keyframes record values at moments in time, and After Effects fills the change between them.</p>\n<p><strong>What a Keyframe Records:</strong> two keyframes exist and the value changes between them.</p>\n<p><strong>Timing and Spacing:</strong> the action duration matches the brief in seconds.</p>\n<p><strong>Hold and Linear Keyframes:</strong> the motion either jumps or moves steadily as intended.</p>\n<p><strong>Copying and Reversing Keyframes:</strong> the exit timing matches the entrance timing.</p>\n<p><strong>Keyframe Navigation:</strong> every keyframe has a purpose and the preview has no surprise moves.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe After Effects, export a 5–10 second H.264 MP4 motion-graphics clip plus the saved .aep project, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
