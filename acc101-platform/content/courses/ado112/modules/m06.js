// ado112 - Module 6: Rigging Basics: Layer Parenting & Bones
module.exports = {
  "number": 6,
  "slug": "rigging-parenting-bones",
  "title": "Rigging Basics: Layer Parenting & Bones",
  "estTime": "3–4 hours",
  "objectives": [
    "Break a character into riggable parts with overlaps.",
    "Parent layers so body parts follow torso and head movement.",
    "Use bones and asset warp for bending limbs and props.",
    "Animate rigged characters pose to pose for clear acting.",
    "Clean rigs so poses, symbols, and layers remain reusable."
  ],
  "sections": [
    {
      "heading": "Character Part Breakdown",
      "html": "<p>Rigged characters need separate head, torso, arms, hands, legs, and feet with overlaps at joints. Overlaps prevent gaps when limbs rotate or bend.</p>\n<p>In practice, work in this order: separate body parts;  add joint overlaps;  name parts;  test rotation. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to rig a single flat character image. The reliable check is simple: parts rotate without gaps at joints. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Layer Parenting in Animate",
      "html": "<p>Layer parenting links child parts to parent parts, such as hands following arms and arms following the torso. Correct hierarchy keeps the body connected during poses.</p>\n<p>In practice, work in this order: set parent layers;  test torso movement;  adjust child rotation;  check hierarchy. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to animate every body part independently. The reliable check is simple: parts follow the body hierarchy without disconnecting. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Bone Tool and Asset Warp",
      "html": "<p>Bones create joints inside artwork so limbs can bend instead of rotating as stiff pieces. Asset Warp can deform artwork around placed bones for flexible motion.</p>\n<p>In practice, work in this order: place bones;  set joints;  pose the limb;  check deformation. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to rotate a whole arm when the elbow must bend. The reliable check is simple: the limb bends at the intended joint. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Pose-to-Pose Rig Animation",
      "html": "<p>Pose-to-pose animation sets strong key poses first, then adds breakdowns and timing. Rigged characters benefit because poses can be adjusted without redrawing every frame.</p>\n<p>In practice, work in this order: set key poses;  add breakdowns;  adjust timing;  preview acting. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to tween between weak poses and hope acting appears. The reliable check is simple: key poses read clearly before in-betweens. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Rig Cleanup and Reuse",
      "html": "<p>Reusable rigs need named parts, correct pivots, and saved poses. Cleanup prevents broken hierarchy when the character is copied into new scenes.</p>\n<p>In practice, work in this order: name parts;  check pivots;  save poses;  test in a new scene. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to copy a rig with unnamed broken parts. The reliable check is simple: the rig works in a new scene without repairs. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Rig",
      "def": "a control structure for moving character parts"
    },
    {
      "term": "Joint overlap",
      "def": "extra artwork covering a bending joint"
    },
    {
      "term": "Layer parenting",
      "def": "linking layers so children follow parents"
    },
    {
      "term": "Hierarchy",
      "def": "the parent-child order of rig parts"
    },
    {
      "term": "Bone tool",
      "def": "a tool that creates joints for bending artwork"
    },
    {
      "term": "Asset Warp",
      "def": "deforming artwork around bones or pins"
    },
    {
      "term": "Pose-to-pose",
      "def": "animating from planned key poses"
    },
    {
      "term": "Breakdown",
      "def": "a pose guiding movement between keys"
    },
    {
      "term": "Reusable rig",
      "def": "a cleaned character rig that works across scenes"
    },
    {
      "term": "Pose library",
      "def": "saved character poses for reuse"
    }
  ],
  "video": {
    "title": "Basic Bone Animation Using Adobe Animate | Step-by-Step Beginner Tutorial",
    "embedUrl": "https://www.youtube.com/embed/fX_ukr1Wtvc",
    "note": "Watch joints, parenting, and bones turn separate parts into a movable character.",
    "more": [
      {
        "title": "12 Animation Principles Every Web Designer Needs to Know - Smooth Web Animation for Any UI/UX Design",
        "url": "https://www.youtube.com/watch?v=FKSvxxdjoAk"
      },
      {
        "title": "The only 12 rules you need for better animation #animation #learning #shorts",
        "url": "https://www.youtube.com/watch?v=33Rp0z_WElY"
      },
      {
        "title": "These 3 Animation Principles Will Instantly Improve Your Animations",
        "url": "https://www.youtube.com/watch?v=CiGes7u7Lds"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Animate and complete this hands-on step: break a character into riggable parts. Save or export the result as the saved .fla file using the file name pattern <em>ado112-m06-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Animate. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Character Part Breakdown.” Step 2: Compare it with the check from the reading: parts rotate without gaps at joints. Step 3: If it fails, fix the most likely cause first — rig a single flat character image — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe Animate and complete this hands-on step: parent arms and head to a torso layer. Save or export the result as the saved .fla file using the file name pattern <em>ado112-m06-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Animate. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Layer Parenting in Animate.” Step 2: Compare it with the check from the reading: parts follow the body hierarchy without disconnecting. Step 3: If it fails, fix the most likely cause first — animate every body part independently — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe Animate and complete this hands-on step: rig a simple arm with bones. Save or export the result as an MP4 arm-bend clip using the file name pattern <em>ado112-m06-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Animate. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Bone Tool and Asset Warp.” Step 2: Compare it with the check from the reading: the limb bends at the intended joint. Step 3: If it fails, fix the most likely cause first — rotate a whole arm when the elbow must bend — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe Animate and complete this hands-on step: pose a rigged character reaching for an object. Save or export the result as an MP4 acting clip using the file name pattern <em>ado112-m06-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Animate. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Pose-to-Pose Rig Animation.” Step 2: Compare it with the check from the reading: key poses read clearly before in-betweens. Step 3: If it fails, fix the most likely cause first — tween between weak poses and hope acting appears — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe Animate and complete this hands-on step: clean and reuse a character rig in a second scene. Save or export the result as the saved .fla file using the file name pattern <em>ado112-m06-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Animate. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Rig Cleanup and Reuse.” Step 2: Compare it with the check from the reading: the rig works in a new scene without repairs. Step 3: If it fails, fix the most likely cause first — copy a rig with unnamed broken parts — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe Animate again and finish the module project: combine the five steps above into one short piece, export a short animated scene as an MP4 plus the saved Animate .fla or Character Animator project, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe Animate and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "A learner needs to animate a character efficiently. Which concept is the best fit?",
      "choices": [
        "Layer parenting",
        "Rig",
        "Hierarchy",
        "Bone tool"
      ],
      "answer": 1,
      "explanation": "Correct: (b). The best fit is “Rig” because a control structure for moving character parts (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Joint overlap”?",
      "choices": [
        "extra artwork covering a bending joint",
        "a control structure for moving character parts",
        "the parent-child order of rig parts",
        "animating from planned key poses"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Joint overlap” is correctly explained as: extra artwork covering a bending joint (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Layer parenting” mean in this module?",
      "choices": [
        "extra artwork covering a bending joint",
        "a tool that creates joints for bending artwork",
        "a pose guiding movement between keys",
        "linking layers so children follow parents"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Layer parenting” means: linking layers so children follow parents (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Hierarchy”?",
      "choices": [
        "linking layers so children follow parents",
        "deforming artwork around bones or pins",
        "the parent-child order of rig parts",
        "a cleaned character rig that works across scenes"
      ],
      "answer": 2,
      "explanation": "Correct: (c). That description matches “Hierarchy”: the parent-child order of rig parts (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to bend a limb. Which concept is the best fit?",
      "choices": [
        "Rig",
        "Joint overlap",
        "Layer parenting",
        "Bone tool"
      ],
      "answer": 3,
      "explanation": "Correct: (d). The best fit is “Bone tool” because a tool that creates joints for bending artwork (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Asset Warp”?",
      "choices": [
        "a tool that creates joints for bending artwork",
        "deforming artwork around bones or pins",
        "a pose guiding movement between keys",
        "a control structure for moving character parts"
      ],
      "answer": 1,
      "explanation": "Correct: (b). “Asset Warp” is correctly explained as: deforming artwork around bones or pins (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Pose-to-pose” mean in this module?",
      "choices": [
        "animating from planned key poses",
        "deforming artwork around bones or pins",
        "a cleaned character rig that works across scenes",
        "extra artwork covering a bending joint"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Pose-to-pose” means: animating from planned key poses (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Breakdown”?",
      "choices": [
        "animating from planned key poses",
        "saved character poses for reuse",
        "a pose guiding movement between keys",
        "linking layers so children follow parents"
      ],
      "answer": 2,
      "explanation": "Correct: (c). That description matches “Breakdown”: a pose guiding movement between keys (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 6 — Rigging Basics: Layer Parenting & Bones: Quick Reference</h3>\n<p><strong>Core idea:</strong> Rigging connects body parts so poses can be animated efficiently.</p>\n<p><strong>Character Part Breakdown:</strong> parts rotate without gaps at joints.</p>\n<p><strong>Layer Parenting in Animate:</strong> parts follow the body hierarchy without disconnecting.</p>\n<p><strong>Bone Tool and Asset Warp:</strong> the limb bends at the intended joint.</p>\n<p><strong>Pose-to-Pose Rig Animation:</strong> key poses read clearly before in-betweens.</p>\n<p><strong>Rig Cleanup and Reuse:</strong> the rig works in a new scene without repairs.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe Animate, export a short animated scene as an MP4 plus the saved Animate .fla or Character Animator project, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
