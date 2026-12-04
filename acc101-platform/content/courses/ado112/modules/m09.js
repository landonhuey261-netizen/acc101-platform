// ado112 - Module 9: Character Animator Tour & Puppet Maker
module.exports = {
  "number": 9,
  "slug": "character-animator-tour-puppet-maker",
  "title": "Character Animator Tour & Puppet Maker",
  "estTime": "3–4 hours",
  "objectives": [
    "Explain the path from artwork to puppet to performance.",
    "Create a starter puppet with Puppet Maker and customize it.",
    "Name puppet layers so Character Animator can rig them correctly.",
    "Use behaviors to control face, lip sync, physics, and triggers.",
    "Set up camera and microphone input with privacy awareness."
  ],
  "sections": [
    {
      "heading": "Character Animator Workflow",
      "html": "<p>Character Animator imports layered artwork, rigs it as a puppet, performs it with camera and microphone input, and records takes. The workflow separates artwork, rigging, performance, and export decisions.</p>\n<p>In practice, work in this order: import artwork;  rig the puppet;  perform with camera and mic;  record takes. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to record before rigging the puppet. The reliable check is simple: artwork, rigging, performance, and export steps are clear. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Puppet Maker Basics",
      "html": "<p>Puppet Maker generates a ready-to-animate character from style choices. It is useful for learning performance quickly, while custom puppets require layered artwork and manual rigging.</p>\n<p>In practice, work in this order: choose a style;  customize features;  generate the puppet;  test performance. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to expect Puppet Maker to replace all custom design needs. The reliable check is simple: the generated puppet performs and can be customized. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Layer Naming and Artwork Prep",
      "html": "<p>Character Animator recognizes named layers and tags for eyes, mouth, head, and body parts. Clear naming prevents rigging errors and makes behaviors attach to the right artwork.</p>\n<p>In practice, work in this order: name layers clearly;  separate face parts;  check tags;  test the puppet. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to leave layers named Layer 1 and Copy 2. The reliable check is simple: face and body parts rig to the correct controls. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Behaviors Overview",
      "html": "<p>Behaviors are controls that make puppet parts respond to input or rules. Face behavior follows camera movement, lip sync follows audio, and physics adds secondary motion.</p>\n<p>In practice, work in this order: add behaviors;  test face tracking;  test lip sync;  adjust strength. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to add every behavior at maximum strength. The reliable check is simple: behaviors respond predictably without chaos. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Camera, Microphone, and Privacy",
      "html": "<p>Performance capture needs camera and microphone permission. Learners should know when input is active, frame themselves clearly, and record in a space where background people and sounds are controlled.</p>\n<p>In practice, work in this order: allow camera and mic;  frame the face;  test audio;  check background privacy. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to record with bystanders unaware in frame. The reliable check is simple: input is clear and recording space is controlled. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Puppet",
      "def": "a rigged character controlled in Character Animator"
    },
    {
      "term": "Performance capture",
      "def": "using camera and voice input to drive a puppet"
    },
    {
      "term": "Puppet Maker",
      "def": "a tool that generates ready-to-animate puppets"
    },
    {
      "term": "Custom puppet",
      "def": "a puppet built from original layered artwork"
    },
    {
      "term": "Tag",
      "def": "a label that tells Character Animator a layer role"
    },
    {
      "term": "Layer naming",
      "def": "clear names that identify puppet parts"
    },
    {
      "term": "Behavior",
      "def": "a control that makes puppet parts respond or move"
    },
    {
      "term": "Face behavior",
      "def": "a behavior that follows camera facial movement"
    },
    {
      "term": "Input framing",
      "def": "positioning the face and body for camera capture"
    },
    {
      "term": "Privacy awareness",
      "def": "knowing who and what is recorded"
    }
  ],
  "video": {
    "title": "Puppet Maker - Adobe Character Animator Tutorial",
    "embedUrl": "https://www.youtube.com/embed/JJ7ejWSw4eQ",
    "note": "Watch a puppet move from artwork to performance and recording.",
    "more": [
      {
        "title": "Character Animation: How to Make Your Characters Walk & Talk with Dave Werner | Adobe Creative Cloud",
        "url": "https://www.youtube.com/watch?v=YpHJnNunyuU"
      },
      {
        "title": "Making Your First Character - 2016 Version (Adobe Character Animator Tutorial)",
        "url": "https://www.youtube.com/watch?v=_smLXODTd6U"
      },
      {
        "title": "Making Animated Characters with AI Art (Adobe Character Animator Tutorial)",
        "url": "https://www.youtube.com/watch?v=zSN76gb_Z28"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Animate and complete this hands-on step: open a sample puppet and perform a short line. Save or export the result as a recorded scene export using the file name pattern <em>ado112-m09-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Animate. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Character Animator Workflow.” Step 2: Compare it with the check from the reading: artwork, rigging, performance, and export steps are clear. Step 3: If it fails, fix the most likely cause first — record before rigging the puppet — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe Animate and complete this hands-on step: create a Puppet Maker character and record a greeting. Save or export the result as an MP4 greeting clip using the file name pattern <em>ado112-m09-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Animate. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Puppet Maker Basics.” Step 2: Compare it with the check from the reading: the generated puppet performs and can be customized. Step 3: If it fails, fix the most likely cause first — expect Puppet Maker to replace all custom design needs — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe Animate and complete this hands-on step: prepare a simple puppet artwork file with named layers. Save or export the result as the saved puppet project using the file name pattern <em>ado112-m09-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Animate. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Layer Naming and Artwork Prep.” Step 2: Compare it with the check from the reading: face and body parts rig to the correct controls. Step 3: If it fails, fix the most likely cause first — leave layers named Layer 1 and Copy 2 — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe Animate and complete this hands-on step: test face and lip-sync behaviors on a puppet. Save or export the result as an MP4 performance clip using the file name pattern <em>ado112-m09-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Animate. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Behaviors Overview.” Step 2: Compare it with the check from the reading: behaviors respond predictably without chaos. Step 3: If it fails, fix the most likely cause first — add every behavior at maximum strength — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe Animate and complete this hands-on step: record a short performance test with clear framing. Save or export the result as an MP4 performance test using the file name pattern <em>ado112-m09-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe Animate. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Camera, Microphone, and Privacy.” Step 2: Compare it with the check from the reading: input is clear and recording space is controlled. Step 3: If it fails, fix the most likely cause first — record with bystanders unaware in frame — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe Animate again and finish the module project: combine the five steps above into one short piece, export a short animated scene as an MP4 plus the saved Animate .fla or Character Animator project, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe Animate and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Which description best matches “Puppet”?",
      "choices": [
        "a tool that generates ready-to-animate puppets",
        "clear names that identify puppet parts",
        "positioning the face and body for camera capture",
        "a rigged character controlled in Character Animator"
      ],
      "answer": 3,
      "explanation": "Correct: (d). That description matches “Puppet”: a rigged character controlled in Character Animator (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to animate with face and voice. Which concept is the best fit?",
      "choices": [
        "Puppet",
        "Performance capture",
        "Puppet Maker",
        "Custom puppet"
      ],
      "answer": 1,
      "explanation": "Correct: (b). The best fit is “Performance capture” because using camera and voice input to drive a puppet (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Puppet Maker”?",
      "choices": [
        "a label that tells Character Animator a layer role",
        "a behavior that follows camera facial movement",
        "a rigged character controlled in Character Animator",
        "a tool that generates ready-to-animate puppets"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Puppet Maker” is correctly explained as: a tool that generates ready-to-animate puppets (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Custom puppet” mean in this module?",
      "choices": [
        "clear names that identify puppet parts",
        "a puppet built from original layered artwork",
        "positioning the face and body for camera capture",
        "using camera and voice input to drive a puppet"
      ],
      "answer": 1,
      "explanation": "Correct: (b). “Custom puppet” means: a puppet built from original layered artwork (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Tag”?",
      "choices": [
        "a label that tells Character Animator a layer role",
        "a control that makes puppet parts respond or move",
        "knowing who and what is recorded",
        "a tool that generates ready-to-animate puppets"
      ],
      "answer": 0,
      "explanation": "Correct: (a). That description matches “Tag”: a label that tells Character Animator a layer role (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to prevent rigging errors. Which concept is the best fit?",
      "choices": [
        "Tag",
        "Behavior",
        "Layer naming",
        "Face behavior"
      ],
      "answer": 2,
      "explanation": "Correct: (c). The best fit is “Layer naming” because clear names that identify puppet parts (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Behavior”?",
      "choices": [
        "positioning the face and body for camera capture",
        "using camera and voice input to drive a puppet",
        "a label that tells Character Animator a layer role",
        "a control that makes puppet parts respond or move"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Behavior” is correctly explained as: a control that makes puppet parts respond or move (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Face behavior” mean in this module?",
      "choices": [
        "knowing who and what is recorded",
        "a behavior that follows camera facial movement",
        "a tool that generates ready-to-animate puppets",
        "clear names that identify puppet parts"
      ],
      "answer": 1,
      "explanation": "Correct: (b). “Face behavior” means: a behavior that follows camera facial movement (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 9 — Character Animator Tour & Puppet Maker: Quick Reference</h3>\n<p><strong>Core idea:</strong> Character Animator performs puppets with camera, voice, and rigging controls.</p>\n<p><strong>Character Animator Workflow:</strong> artwork, rigging, performance, and export steps are clear.</p>\n<p><strong>Puppet Maker Basics:</strong> the generated puppet performs and can be customized.</p>\n<p><strong>Layer Naming and Artwork Prep:</strong> face and body parts rig to the correct controls.</p>\n<p><strong>Behaviors Overview:</strong> behaviors respond predictably without chaos.</p>\n<p><strong>Camera, Microphone, and Privacy:</strong> input is clear and recording space is controlled.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe Animate, export a short animated scene as an MP4 plus the saved Animate .fla or Character Animator project, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
