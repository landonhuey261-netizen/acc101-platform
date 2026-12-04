// ado109 - Module 4: Easing & the Graph Editor
module.exports = {
  "number": 4,
  "slug": "easing-graph-editor",
  "title": "Easing & the Graph Editor",
  "estTime": "3–4 hours",
  "objectives": [
    "Explain why constant speed can feel mechanical.",
    "Apply Easy Ease to smooth starts and stops.",
    "Read the Speed Graph to judge how fast a value changes.",
    "Use the Value Graph to control position, scale, and overshoot.",
    "Choose easing that keeps text readable and motion calm."
  ],
  "sections": [
    {
      "heading": "Why Linear Motion Feels Robotic",
      "html": "<p>Real objects rarely start and stop instantly; they accelerate and decelerate. Linear motion keeps one speed from the first frame to the last, so titles can feel stiff even when their timing is correct.</p>\n<p>In practice, work in this order: preview linear motion;  note the hard start and stop;  compare with eased motion. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to assume correct timing alone makes motion feel natural. The reliable check is simple: you can describe where the motion should speed up and slow down. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Easy Ease",
      "html": "<p>Easy Ease slows motion into and out of keyframes, giving a natural start and stop. It is a starting point, not a final answer; strong motion design usually adjusts the curve afterward.</p>\n<p>In practice, work in this order: select keyframes;  apply Easy Ease;  preview;  refine in the Graph Editor. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to apply Easy Ease and never preview the result. The reliable check is simple: the motion starts and stops smoothly without a hard snap. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Speed Graph",
      "html": "<p>The Speed Graph shows how fast a property changes at each moment. A high peak means fast change, while a low area means slow change, so the curve explains why motion feels snappy or sluggish.</p>\n<p>In practice, work in this order: open the Graph Editor;  choose Speed Graph;  read peaks and valleys;  adjust handles. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to edit the value graph when the problem is speed. The reliable check is simple: you can point to the fast and slow parts of the move. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Value Graph and Overshoot",
      "html": "<p>The Value Graph shows the actual property value over time. Overshoot passes the final value slightly and settles back, which can make a pop-in feel lively when used with restraint.</p>\n<p>In practice, work in this order: open Value Graph;  shape the curve;  add slight overshoot;  preview for taste. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to add huge overshoot to every title. The reliable check is simple: the value settles on target without wild bouncing. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Easing for Readability",
      "html": "<p>Text must settle long enough to be read, so easing should not keep words sliding while the viewer is trying to read them. Calm easing, a clear hold, and a clean exit protect readability and reduce motion discomfort.</p>\n<p>In practice, work in this order: ease the entrance;  hold the text still;  ease the exit;  check reading time. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to keep text moving during the whole read. The reliable check is simple: the viewer can read the full line before it leaves. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Linear motion",
      "def": "movement at a constant speed"
    },
    {
      "term": "Acceleration",
      "def": "speed increasing over time"
    },
    {
      "term": "Easy Ease",
      "def": "a preset that eases into and out of keyframes"
    },
    {
      "term": "Deceleration",
      "def": "speed decreasing over time"
    },
    {
      "term": "Speed Graph",
      "def": "a graph showing how fast a property changes"
    },
    {
      "term": "Graph Editor",
      "def": "the panel for editing keyframe curves"
    },
    {
      "term": "Value Graph",
      "def": "a graph showing a property value over time"
    },
    {
      "term": "Overshoot",
      "def": "passing the final value slightly before settling back"
    },
    {
      "term": "Hold time",
      "def": "the time animated text stays still so it can be read"
    },
    {
      "term": "Readability",
      "def": "how easily text can be read during motion"
    }
  ],
  "video": {
    "title": "The LAST graph editor tutorial you'll ever need. \\\\ After Effects Tutorial",
    "embedUrl": "https://www.youtube.com/embed/7pOCtlrrE3Y",
    "note": "Compare linear motion with eased motion and watch the speed graph change shape.",
    "more": [
      {
        "title": "Master After Effects Squash & Stretch in Under 10 Minutes!",
        "url": "https://www.youtube.com/watch?v=qFpbK4_mmh8"
      },
      {
        "title": "EASY REALISTIC Ball Bounce & Elastic Rope Animation In Adobe AfterEffects- Real Physics | Tutorial",
        "url": "https://www.youtube.com/watch?v=P0HkBoMFSHM"
      },
      {
        "title": "Adobe After Effects Tutorial for Beginners | A Free 3 Hour Masterclass",
        "url": "https://www.youtube.com/watch?v=bo2oPqridvY"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe After Effects and complete this hands-on step: animate a title with linear keys and label the hard start and stop. Save or export the result as a 3-second MP4 clip using the file name pattern <em>ado109-m04-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Why Linear Motion Feels Robotic.” Step 2: Compare it with the check from the reading: you can describe where the motion should speed up and slow down. Step 3: If it fails, fix the most likely cause first — assume correct timing alone makes motion feel natural — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe After Effects and complete this hands-on step: apply Easy Ease to a sliding lower-third. Save or export the result as a 4-second MP4 clip using the file name pattern <em>ado109-m04-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Easy Ease.” Step 2: Compare it with the check from the reading: the motion starts and stops smoothly without a hard snap. Step 3: If it fails, fix the most likely cause first — apply Easy Ease and never preview the result — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe After Effects and complete this hands-on step: shape a speed curve with a fast middle and soft landing. Save or export the result as a 4-second MP4 clip using the file name pattern <em>ado109-m04-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Speed Graph.” Step 2: Compare it with the check from the reading: you can point to the fast and slow parts of the move. Step 3: If it fails, fix the most likely cause first — edit the value graph when the problem is speed — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe After Effects and complete this hands-on step: make a badge pop in with a small overshoot. Save or export the result as a 3-second MP4 clip using the file name pattern <em>ado109-m04-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Value Graph and Overshoot.” Step 2: Compare it with the check from the reading: the value settles on target without wild bouncing. Step 3: If it fails, fix the most likely cause first — add huge overshoot to every title — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe After Effects and complete this hands-on step: build a title that enters, holds for 2 seconds, and exits. Save or export the result as a 5-second MP4 clip using the file name pattern <em>ado109-m04-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Easing for Readability.” Step 2: Compare it with the check from the reading: the viewer can read the full line before it leaves. Step 3: If it fails, fix the most likely cause first — keep text moving during the whole read — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe After Effects again and finish the module project: combine the five steps above into one short piece, export a 5–10 second H.264 MP4 motion-graphics clip plus the saved .aep project, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe After Effects and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does “Linear motion” mean in this module?",
      "choices": [
        "passing the final value slightly before settling back",
        "movement at a constant speed",
        "speed decreasing over time",
        "a graph showing a property value over time"
      ],
      "answer": 1,
      "explanation": "Correct: (b). “Linear motion” means: movement at a constant speed (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Acceleration”?",
      "choices": [
        "the time animated text stays still so it can be read",
        "speed increasing over time",
        "a graph showing how fast a property changes",
        "passing the final value slightly before settling back"
      ],
      "answer": 1,
      "explanation": "Correct: (b). That description matches “Acceleration”: speed increasing over time (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to smooth a start and stop. Which concept is the best fit?",
      "choices": [
        "Acceleration",
        "Deceleration",
        "Speed Graph",
        "Easy Ease"
      ],
      "answer": 3,
      "explanation": "Correct: (d). The best fit is “Easy Ease” because a preset that eases into and out of keyframes (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Deceleration”?",
      "choices": [
        "movement at a constant speed",
        "a graph showing a property value over time",
        "how easily text can be read during motion",
        "speed decreasing over time"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Deceleration” is correctly explained as: speed decreasing over time (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Speed Graph” mean in this module?",
      "choices": [
        "speed increasing over time",
        "passing the final value slightly before settling back",
        "movement at a constant speed",
        "a graph showing how fast a property changes"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Speed Graph” means: a graph showing how fast a property changes (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Graph Editor”?",
      "choices": [
        "a preset that eases into and out of keyframes",
        "the panel for editing keyframe curves",
        "the time animated text stays still so it can be read",
        "speed increasing over time"
      ],
      "answer": 1,
      "explanation": "Correct: (b). That description matches “Graph Editor”: the panel for editing keyframe curves (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to see the actual position or scale path. Which concept is the best fit?",
      "choices": [
        "Linear motion",
        "Value Graph",
        "Acceleration",
        "Easy Ease"
      ],
      "answer": 1,
      "explanation": "Correct: (b). The best fit is “Value Graph” because a graph showing a property value over time (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Overshoot”?",
      "choices": [
        "passing the final value slightly before settling back",
        "a graph showing how fast a property changes",
        "movement at a constant speed",
        "speed decreasing over time"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Overshoot” is correctly explained as: passing the final value slightly before settling back (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 4 — Easing & the Graph Editor: Quick Reference</h3>\n<p><strong>Core idea:</strong> Easing controls acceleration, and the Graph Editor shows speed and value as curves.</p>\n<p><strong>Why Linear Motion Feels Robotic:</strong> you can describe where the motion should speed up and slow down.</p>\n<p><strong>Easy Ease:</strong> the motion starts and stops smoothly without a hard snap.</p>\n<p><strong>Speed Graph:</strong> you can point to the fast and slow parts of the move.</p>\n<p><strong>Value Graph and Overshoot:</strong> the value settles on target without wild bouncing.</p>\n<p><strong>Easing for Readability:</strong> the viewer can read the full line before it leaves.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe After Effects, export a 5–10 second H.264 MP4 motion-graphics clip plus the saved .aep project, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
