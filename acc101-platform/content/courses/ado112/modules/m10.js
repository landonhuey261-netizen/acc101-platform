// ado112 - Module 10: Rigging Puppets: Face, Body & Physics
module.exports = {
  "number": 10,
  "slug": "rigging-puppets-face-body-physics",
  "title": "Rigging Puppets: Face, Body & Physics",
  "estTime": "3–4 hours",
  "objectives": [
    "Rig eyes, pupils, brows, and blinks for readable expression.",
    "Rig mouth shapes so lip sync follows dialogue clearly.",
    "Rig arms, hands, and walk behavior for body performance.",
    "Add physics for hair, clothing, and props with restraint.",
    "Use triggers and swap sets for expressions, props, and repeated actions."
  ],
  "sections": [
    {
      "heading": "Face Rigging: Eyes and Brows",
      "html": "<p>Face rigging separates eyes, pupils, brows, and blink shapes so expression can change. Clear eye rigs prevent pupils from sliding outside eye whites or blinking incorrectly.</p>\n<p>In practice, work in this order: tag eye parts;  set pupil range;  add blink shapes;  test expressions. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to rig eyes as one flat drawing. The reliable check is simple: eyes blink and look around without breaking. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Mouth Rigging and Lip Sync",
      "html": "<p>Mouth rigging assigns viseme shapes to speech sounds. Good mouth sets include rest, open vowels, closed consonants, and expressive shapes for acting.</p>\n<p>In practice, work in this order: assign visemes;  test dialogue;  adjust timing;  check rest mouth. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to use one open mouth for all speech. The reliable check is simple: mouth shapes match speech sounds and rests. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Body Rigging: Arms, Hands, and Walk",
      "html": "<p>Body rigging connects arms and hands so gestures and walk cycles can perform. Walk behavior needs leg artwork and settings that prevent foot sliding and unnatural stride.</p>\n<p>In practice, work in this order: tag arms and hands;  set arm IK or draggers;  test gestures;  test walk cycle. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to expect walk behavior from a static body drawing. The reliable check is simple: arms gesture and walking reads without severe foot sliding. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Physics and Secondary Motion",
      "html": "<p>Physics behaviors add secondary motion such as swinging hair or dangling props. Restraint keeps physics believable; excessive physics makes puppets feel rubbery and distracting.</p>\n<p>In practice, work in this order: add physics to one part;  set stiffness;  test performance;  reduce excess motion. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to add strong physics to every part. The reliable check is simple: secondary motion supports performance without chaos. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Triggers, Swap Sets, and Replays",
      "html": "<p>Triggers switch artwork or play replays with keys or controls. Swap sets manage expressions and hand poses, while replays repeat recorded actions such as waves or nods.</p>\n<p>In practice, work in this order: create a trigger;  build a swap set;  record a replay;  test performance. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to redraw expressions for every line. The reliable check is simple: triggers change expressions and props reliably. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Pupil",
      "def": "the dark center part of an eye that moves with gaze"
    },
    {
      "term": "Blink shape",
      "def": "an eye drawing used for blinking"
    },
    {
      "term": "Automatic viseme",
      "def": "a mouth shape chosen from analyzed speech sounds"
    },
    {
      "term": "Neutral mouth",
      "def": "a resting mouth position for pauses"
    },
    {
      "term": "Arm IK",
      "def": "inverse kinematics control for arm bending"
    },
    {
      "term": "Foot sliding",
      "def": "feet moving unnaturally during a walk cycle"
    },
    {
      "term": "Physics behavior",
      "def": "a behavior that simulates secondary motion"
    },
    {
      "term": "Secondary motion",
      "def": "supporting movement after main action"
    },
    {
      "term": "Trigger",
      "def": "a control that activates artwork or action"
    },
    {
      "term": "Replay",
      "def": "a recorded action that can be triggered again"
    }
  ],
  "video": {
    "title": "Complete Animation Workflow (Adobe Character Animator Tutorial)",
    "embedUrl": "https://www.youtube.com/embed/MUtRnMMOTmo",
    "note": "Watch eyes, mouth, arms, and physics rigged as one performance system.",
    "more": [
      {
        "title": "Mixing Animation and Reality (Adobe Character Animator Tutorial)",
        "url": "https://www.youtube.com/watch?v=1mTSNfMSFck"
      },
      {
        "title": "How to Make Your Animations Walk - Animating Walk Cycles | Adobe Character Animator | Creative Cloud",
        "url": "https://www.youtube.com/watch?v=KMPr-cLx1zs"
      },
      {
        "title": "Adobe Character Animator Basics PART 5: TRIGGERS",
        "url": "https://www.youtube.com/watch?v=TjQ3lUBPRPo"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Animate and complete this hands-on step: rig eyes and brows on a puppet. Save or export the result as an MP4 face-test clip using the file name pattern <em>ado112-m10-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Animate. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Face Rigging: Eyes and Brows.” Step 2: Compare it with the check from the reading: eyes blink and look around without breaking. Step 3: If it fails, fix the most likely cause first — rig eyes as one flat drawing — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe Animate and complete this hands-on step: rig mouth shapes and test a spoken line. Save or export the result as an MP4 lip-sync clip using the file name pattern <em>ado112-m10-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Animate. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Mouth Rigging and Lip Sync.” Step 2: Compare it with the check from the reading: mouth shapes match speech sounds and rests. Step 3: If it fails, fix the most likely cause first — use one open mouth for all speech — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe Animate and complete this hands-on step: rig arms and test a short walk. Save or export the result as an MP4 body-test clip using the file name pattern <em>ado112-m10-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Animate. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Body Rigging: Arms, Hands, and Walk.” Step 2: Compare it with the check from the reading: arms gesture and walking reads without severe foot sliding. Step 3: If it fails, fix the most likely cause first — expect walk behavior from a static body drawing — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe Animate and complete this hands-on step: add gentle physics to hair or a prop. Save or export the result as an MP4 physics-test clip using the file name pattern <em>ado112-m10-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Animate. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Physics and Secondary Motion.” Step 2: Compare it with the check from the reading: secondary motion supports performance without chaos. Step 3: If it fails, fix the most likely cause first — add strong physics to every part — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe Animate and complete this hands-on step: add a wave trigger and happy expression swap. Save or export the result as an MP4 performance clip using the file name pattern <em>ado112-m10-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Animate. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Triggers, Swap Sets, and Replays.” Step 2: Compare it with the check from the reading: triggers change expressions and props reliably. Step 3: If it fails, fix the most likely cause first — redraw expressions for every line — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe Animate again and finish the module project: combine the five steps above into one short piece, export a short animated scene as an MP4 plus the saved Animate .fla or Character Animator project, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe Animate and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "A learner needs to animate looking direction. Which concept is the best fit?",
      "choices": [
        "Blink shape",
        "Automatic viseme",
        "Neutral mouth",
        "Pupil"
      ],
      "answer": 3,
      "explanation": "Correct: (d). The best fit is “Pupil” because the dark center part of an eye that moves with gaze (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Blink shape”?",
      "choices": [
        "inverse kinematics control for arm bending",
        "supporting movement after main action",
        "an eye drawing used for blinking",
        "the dark center part of an eye that moves with gaze"
      ],
      "answer": 2,
      "explanation": "Correct: (c). “Blink shape” is correctly explained as: an eye drawing used for blinking (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Automatic viseme” mean in this module?",
      "choices": [
        "a mouth shape chosen from analyzed speech sounds",
        "feet moving unnaturally during a walk cycle",
        "a control that activates artwork or action",
        "an eye drawing used for blinking"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Automatic viseme” means: a mouth shape chosen from analyzed speech sounds (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Neutral mouth”?",
      "choices": [
        "a behavior that simulates secondary motion",
        "a recorded action that can be triggered again",
        "a resting mouth position for pauses",
        "a mouth shape chosen from analyzed speech sounds"
      ],
      "answer": 2,
      "explanation": "Correct: (c). That description matches “Neutral mouth”: a resting mouth position for pauses (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to pose arms naturally. Which concept is the best fit?",
      "choices": [
        "Arm IK",
        "Foot sliding",
        "Physics behavior",
        "Secondary motion"
      ],
      "answer": 0,
      "explanation": "Correct: (a). The best fit is “Arm IK” because inverse kinematics control for arm bending (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Foot sliding”?",
      "choices": [
        "a control that activates artwork or action",
        "an eye drawing used for blinking",
        "inverse kinematics control for arm bending",
        "feet moving unnaturally during a walk cycle"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Foot sliding” is correctly explained as: feet moving unnaturally during a walk cycle (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Physics behavior” mean in this module?",
      "choices": [
        "a behavior that simulates secondary motion",
        "a recorded action that can be triggered again",
        "a mouth shape chosen from analyzed speech sounds",
        "feet moving unnaturally during a walk cycle"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Physics behavior” means: a behavior that simulates secondary motion (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Secondary motion”?",
      "choices": [
        "the dark center part of an eye that moves with gaze",
        "supporting movement after main action",
        "a resting mouth position for pauses",
        "a behavior that simulates secondary motion"
      ],
      "answer": 1,
      "explanation": "Correct: (b). That description matches “Secondary motion”: supporting movement after main action (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 10 — Rigging Puppets: Face, Body & Physics: Quick Reference</h3>\n<p><strong>Core idea:</strong> Puppet rigging connects artwork to behaviors so performance feels believable.</p>\n<p><strong>Face Rigging: Eyes and Brows:</strong> eyes blink and look around without breaking.</p>\n<p><strong>Mouth Rigging and Lip Sync:</strong> mouth shapes match speech sounds and rests.</p>\n<p><strong>Body Rigging: Arms, Hands, and Walk:</strong> arms gesture and walking reads without severe foot sliding.</p>\n<p><strong>Physics and Secondary Motion:</strong> secondary motion supports performance without chaos.</p>\n<p><strong>Triggers, Swap Sets, and Replays:</strong> triggers change expressions and props reliably.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe Animate, export a short animated scene as an MP4 plus the saved Animate .fla or Character Animator project, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
