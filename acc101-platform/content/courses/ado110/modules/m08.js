// ado110 - Module 8: Time Remapping & Speed Effects
module.exports = {
  "number": 8,
  "slug": "time-remapping-speed",
  "title": "Time Remapping & Speed Effects",
  "estTime": "3–4 hours",
  "objectives": [
    "Use time stretch to speed up or slow down a whole layer.",
    "Use Time Remapping to choose which source frame plays at each moment.",
    "Reverse or loop footage without visible jumps.",
    "Use frame blending and motion blur to smooth speed changes.",
    "Design speed changes that stay clear and avoid harsh flashing."
  ],
  "sections": [
    {
      "heading": "Time Stretch Basics",
      "html": "<p>Time Stretch changes layer duration by a percentage. Stretching above 100 percent slows footage down, while values below 100 percent speed it up.</p>\n<p>In practice, work in this order: set stretch percentage;  check duration;  preview motion;  watch for frame issues. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to expect slow motion from footage with too few frames. The reliable check is simple: the layer duration and speed match the brief. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Time Remapping Keyframes",
      "html": "<p>Time Remapping maps comp time to source time with keyframes. It can freeze a frame, reverse motion, or ramp speed inside one layer.</p>\n<p>In practice, work in this order: enable Time Remapping;  set keyframes;  shape the ramp;  preview joins. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to use Time Stretch when different sections need different speeds. The reliable check is simple: each section plays at its intended speed. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Reverse and Loop Time",
      "html": "<p>Reversed time plays source frames backward, and looped time repeats a section. Clean loops need matching first and last frames or a deliberate cut point.</p>\n<p>In practice, work in this order: reverse a section;  choose loop points;  check the join;  ease if needed. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to loop at a frame that does not match the start. The reliable check is simple: the loop join is invisible or intentionally cut. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Frame Blending and Motion Blur",
      "html": "<p>Frame blending creates in-between frames for slowed footage, and motion blur streaks fast movement. Both can smooth speed ramps, but heavy use can create ghosting.</p>\n<p>In practice, work in this order: enable frame blending;  test motion blur;  check ghosting;  reduce if messy. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to add heavy blending to already sharp slow motion. The reliable check is simple: motion looks smooth without ghost doubles. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Speed Design and Safety",
      "html": "<p>Speed ramps should guide attention, not hide the action. Rapid strobe-like cuts and flashes should be avoided, and important action needs enough hold time to understand.</p>\n<p>In practice, work in this order: plan the ramp;  keep action readable;  avoid strobe cuts;  preview full speed. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to cut flashes rapidly for energy. The reliable check is simple: the action is clear and flashing is controlled. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Time Stretch",
      "def": "changing a layer duration by percentage"
    },
    {
      "term": "Source frame rate",
      "def": "frames captured each second in the source clip"
    },
    {
      "term": "Time Remapping",
      "def": "mapping composition time to source frames with keyframes"
    },
    {
      "term": "Freeze frame",
      "def": "holding one source frame over time"
    },
    {
      "term": "Reverse time",
      "def": "playing source frames backward"
    },
    {
      "term": "Loop point",
      "def": "the frame where repeated playback restarts"
    },
    {
      "term": "Frame blending",
      "def": "creating in-between frames for smoother motion"
    },
    {
      "term": "Ghosting",
      "def": "double images caused by blended frames"
    },
    {
      "term": "Speed ramp",
      "def": "a gradual change from one playback speed to another"
    },
    {
      "term": "Strobe effect",
      "def": "rapid flashing cuts or brightness changes"
    }
  ],
  "video": {
    "title": "How to make these kinetic type rings in After Effects (with expressions)",
    "embedUrl": "https://www.youtube.com/embed/azVS6tPuEac",
    "note": "Watch time remapping turn one clip into freezes, reverses, and speed ramps.",
    "more": [
      {
        "title": "How to make these three kinetic type experiments in After Effects (with expressions)",
        "url": "https://www.youtube.com/watch?v=nIB6eXSyf7s"
      },
      {
        "title": "How to make this kinetic type cascade in After Effects (with expressions)",
        "url": "https://www.youtube.com/watch?v=3PlS5zjhFxY"
      },
      {
        "title": "After Effect Basic training part 9 expressions (videocopilot.net)",
        "url": "https://www.youtube.com/watch?v=HDAxAPzkKko"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe After Effects and complete this hands-on step: slow a clip to 50 percent speed with time stretch. Save or export the result as an MP4 slow-motion clip using the file name pattern <em>ado110-m08-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Time Stretch Basics.” Step 2: Compare it with the check from the reading: the layer duration and speed match the brief. Step 3: If it fails, fix the most likely cause first — expect slow motion from footage with too few frames — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe After Effects and complete this hands-on step: build a speed ramp from slow to fast. Save or export the result as an MP4 speed-ramp clip using the file name pattern <em>ado110-m08-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Time Remapping Keyframes.” Step 2: Compare it with the check from the reading: each section plays at its intended speed. Step 3: If it fails, fix the most likely cause first — use Time Stretch when different sections need different speeds — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe After Effects and complete this hands-on step: make a seamless 2-second loop from a moving shape. Save or export the result as an MP4 looping clip using the file name pattern <em>ado110-m08-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Reverse and Loop Time.” Step 2: Compare it with the check from the reading: the loop join is invisible or intentionally cut. Step 3: If it fails, fix the most likely cause first — loop at a frame that does not match the start — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe After Effects and complete this hands-on step: smooth a speed ramp with frame blending. Save or export the result as an MP4 speed-ramp clip using the file name pattern <em>ado110-m08-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Frame Blending and Motion Blur.” Step 2: Compare it with the check from the reading: motion looks smooth without ghost doubles. Step 3: If it fails, fix the most likely cause first — add heavy blending to already sharp slow motion — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe After Effects and complete this hands-on step: design a calm speed ramp for a product move. Save or export the result as an MP4 clip with a safe speed ramp using the file name pattern <em>ado110-m08-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Speed Design and Safety.” Step 2: Compare it with the check from the reading: the action is clear and flashing is controlled. Step 3: If it fails, fix the most likely cause first — cut flashes rapidly for energy — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe After Effects again and finish the module project: combine the five steps above into one short piece, export a finished VFX/composite shot as an H.264 MP4 plus the saved .aep project, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe After Effects and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does “Time Stretch” mean in this module?",
      "choices": [
        "changing a layer duration by percentage",
        "frames captured each second in the source clip",
        "playing source frames backward",
        "double images caused by blended frames"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Time Stretch” means: changing a layer duration by percentage (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Source frame rate”?",
      "choices": [
        "mapping composition time to source frames with keyframes",
        "the frame where repeated playback restarts",
        "frames captured each second in the source clip",
        "a gradual change from one playback speed to another"
      ],
      "answer": 2,
      "explanation": "Correct: (c). That description matches “Source frame rate”: frames captured each second in the source clip (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to create a speed ramp. Which concept is the best fit?",
      "choices": [
        "Time Remapping",
        "Time Stretch",
        "Source frame rate",
        "Freeze frame"
      ],
      "answer": 0,
      "explanation": "Correct: (a). The best fit is “Time Remapping” because mapping composition time to source frames with keyframes (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Freeze frame”?",
      "choices": [
        "playing source frames backward",
        "double images caused by blended frames",
        "changing a layer duration by percentage",
        "holding one source frame over time"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Freeze frame” is correctly explained as: holding one source frame over time (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Reverse time” mean in this module?",
      "choices": [
        "playing source frames backward",
        "the frame where repeated playback restarts",
        "a gradual change from one playback speed to another",
        "frames captured each second in the source clip"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Reverse time” means: playing source frames backward (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Loop point”?",
      "choices": [
        "creating in-between frames for smoother motion",
        "rapid flashing cuts or brightness changes",
        "mapping composition time to source frames with keyframes",
        "the frame where repeated playback restarts"
      ],
      "answer": 3,
      "explanation": "Correct: (d). That description matches “Loop point”: the frame where repeated playback restarts (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to smooth slow motion. Which concept is the best fit?",
      "choices": [
        "Frame blending",
        "Reverse time",
        "Loop point",
        "Ghosting"
      ],
      "answer": 0,
      "explanation": "Correct: (a). The best fit is “Frame blending” because creating in-between frames for smoother motion (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Ghosting”?",
      "choices": [
        "a gradual change from one playback speed to another",
        "frames captured each second in the source clip",
        "playing source frames backward",
        "double images caused by blended frames"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Ghosting” is correctly explained as: double images caused by blended frames (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 8 — Time Remapping & Speed Effects: Quick Reference</h3>\n<p><strong>Core idea:</strong> Time controls change how footage plays, loops, and freezes.</p>\n<p><strong>Time Stretch Basics:</strong> the layer duration and speed match the brief.</p>\n<p><strong>Time Remapping Keyframes:</strong> each section plays at its intended speed.</p>\n<p><strong>Reverse and Loop Time:</strong> the loop join is invisible or intentionally cut.</p>\n<p><strong>Frame Blending and Motion Blur:</strong> motion looks smooth without ghost doubles.</p>\n<p><strong>Speed Design and Safety:</strong> the action is clear and flashing is controlled.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe After Effects, export a finished VFX/composite shot as an H.264 MP4 plus the saved .aep project, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
