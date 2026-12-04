// ado110 - Module 1: Compositing Workflow & Color Management
module.exports = {
  "number": 1,
  "slug": "compositing-workflow-color",
  "title": "Compositing Workflow & Color Management",
  "estTime": "3–4 hours",
  "objectives": [
    "Break a VFX shot into plate, elements, and integration steps.",
    "Organize composite layers from background to foreground to finish.",
    "Set project color settings so footage and graphics agree.",
    "Use edges, grain, and blur to make elements belong together.",
    "Review shots at full size and save versions before major changes."
  ],
  "sections": [
    {
      "heading": "Shot Breakdown",
      "html": "<p>A shot breakdown lists the background plate, foreground elements, effects, and finishing steps before work begins. This prevents random effect stacking and makes missing elements visible early.</p>\n<p>In practice, work in this order: watch the shot;  list elements;  order the build;  name the deliverable. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to start adding effects before naming the shot elements. The reliable check is simple: every element has a job and a place in the build order. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Layer Stack for Composites",
      "html": "<p>Composite stacks usually move from background plate to foreground elements to adjustment and grain passes. Clear stacking makes edge and color problems easier to isolate.</p>\n<p>In practice, work in this order: place plate low;  add foreground elements;  add integration adjustments;  finish with grain or vignette. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to bury the plate above foreground elements. The reliable check is simple: the stack reads back-to-front without hunting. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Color Management Basics",
      "html": "<p>Color management keeps footage, graphics, and exports from shifting unexpectedly. Working space and output settings should be chosen before final color work, not after the shot looks finished.</p>\n<p>In practice, work in this order: check project color settings;  match footage interpretation;  preview the export;  note the settings. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to grade first and change color settings later. The reliable check is simple: the preview and export show matching color. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Edges, Grain, and Believability",
      "html": "<p>Believable composites match edge softness, grain, focus, and light direction. A razor-sharp foreground over a soft background looks pasted even when the matte is technically correct.</p>\n<p>In practice, work in this order: compare edge softness;  match blur;  add grain last;  check light direction. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to sharpen the foreground when the plate is soft. The reliable check is simple: foreground and background share softness, grain, and light. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Shot Review and Versions",
      "html": "<p>Shot review should happen at full resolution and in motion, because still frames hide edge chatter and timing problems. Versions protect a good composite before risky cleanup or color changes.</p>\n<p>In practice, work in this order: play the shot full size;  note defects;  save a version;  fix one issue at a time. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to judge a composite from one paused frame. The reliable check is simple: the shot holds in motion and a safe version exists. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Plate",
      "def": "the background footage or image used in a composite"
    },
    {
      "term": "Shot breakdown",
      "def": "a list of elements and steps needed for a shot"
    },
    {
      "term": "Foreground",
      "def": "the subject or element closest to the viewer"
    },
    {
      "term": "Integration",
      "def": "blending elements so they belong in one shot"
    },
    {
      "term": "Color management",
      "def": "settings that keep color consistent through a workflow"
    },
    {
      "term": "Working space",
      "def": "the color space used while compositing"
    },
    {
      "term": "Edge softness",
      "def": "how sharp or soft a matte edge appears"
    },
    {
      "term": "Grain",
      "def": "fine noise texture that helps elements match"
    },
    {
      "term": "Edge chatter",
      "def": "flickering or crawling matte edges in motion"
    },
    {
      "term": "Version",
      "def": "a saved project state that can be restored"
    }
  ],
  "video": {
    "title": "After Effects POST PRODUCTION Masterclass (2025) | VFX, Compositing & Motion Graphics Workflow",
    "embedUrl": "https://www.youtube.com/embed/wedzi42onPI",
    "note": "Watch how a shot is broken into plate, foreground, integration, and final polish.",
    "more": [
      {
        "title": "How to Composite Blender Renders in After Effects (Easy Pro Workflow)",
        "url": "https://www.youtube.com/watch?v=0wBJSng8LFQ"
      },
      {
        "title": "How I do VFX With A Green Screen",
        "url": "https://www.youtube.com/watch?v=000wolnZKcM"
      },
      {
        "title": "3D Zombie Horde in AFTER EFFECTS (No AI) - Advanced Tutorial",
        "url": "https://www.youtube.com/watch?v=OjmbUYjb2Tw"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe After Effects and complete this hands-on step: write a shot breakdown and build the comp structure in After Effects. Save or export the result as the saved .aep project using the file name pattern <em>ado110-m01-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Shot Breakdown.” Step 2: Compare it with the check from the reading: every element has a job and a place in the build order. Step 3: If it fails, fix the most likely cause first — start adding effects before naming the shot elements — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe After Effects and complete this hands-on step: build a three-layer composite stack with labeled groups. Save or export the result as a PNG still of the composite using the file name pattern <em>ado110-m01-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Layer Stack for Composites.” Step 2: Compare it with the check from the reading: the stack reads back-to-front without hunting. Step 3: If it fails, fix the most likely cause first — bury the plate above foreground elements — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe After Effects and complete this hands-on step: set color settings for a practice shot and export a test still. Save or export the result as a PNG still plus project notes using the file name pattern <em>ado110-m01-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Color Management Basics.” Step 2: Compare it with the check from the reading: the preview and export show matching color. Step 3: If it fails, fix the most likely cause first — grade first and change color settings later — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe After Effects and complete this hands-on step: match a cutout subject to a soft background with blur and grain. Save or export the result as a PNG still of the matched shot using the file name pattern <em>ado110-m01-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Edges, Grain, and Believability.” Step 2: Compare it with the check from the reading: foreground and background share softness, grain, and light. Step 3: If it fails, fix the most likely cause first — sharpen the foreground when the plate is soft — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe After Effects and complete this hands-on step: review a composite in motion and save a versioned fix. Save or export the result as an MP4 clip plus the saved .aep project using the file name pattern <em>ado110-m01-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Shot Review and Versions.” Step 2: Compare it with the check from the reading: the shot holds in motion and a safe version exists. Step 3: If it fails, fix the most likely cause first — judge a composite from one paused frame — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe After Effects again and finish the module project: combine the five steps above into one short piece, export a finished VFX/composite shot as an H.264 MP4 plus the saved .aep project, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe After Effects and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Which description best matches “Plate”?",
      "choices": [
        "settings that keep color consistent through a workflow",
        "fine noise texture that helps elements match",
        "the background footage or image used in a composite",
        "blending elements so they belong in one shot"
      ],
      "answer": 2,
      "explanation": "Correct: (c). That description matches “Plate”: the background footage or image used in a composite (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to plan a VFX build. Which concept is the best fit?",
      "choices": [
        "Shot breakdown",
        "Integration",
        "Color management",
        "Working space"
      ],
      "answer": 0,
      "explanation": "Correct: (a). The best fit is “Shot breakdown” because a list of elements and steps needed for a shot (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Foreground”?",
      "choices": [
        "how sharp or soft a matte edge appears",
        "the subject or element closest to the viewer",
        "a saved project state that can be restored",
        "the color space used while compositing"
      ],
      "answer": 1,
      "explanation": "Correct: (b). “Foreground” is correctly explained as: the subject or element closest to the viewer (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Integration” mean in this module?",
      "choices": [
        "fine noise texture that helps elements match",
        "the background footage or image used in a composite",
        "how sharp or soft a matte edge appears",
        "blending elements so they belong in one shot"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Integration” means: blending elements so they belong in one shot (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Color management”?",
      "choices": [
        "flickering or crawling matte edges in motion",
        "settings that keep color consistent through a workflow",
        "a list of elements and steps needed for a shot",
        "fine noise texture that helps elements match"
      ],
      "answer": 1,
      "explanation": "Correct: (b). That description matches “Color management”: settings that keep color consistent through a workflow (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to set the project color environment. Which concept is the best fit?",
      "choices": [
        "Shot breakdown",
        "Foreground",
        "Integration",
        "Working space"
      ],
      "answer": 3,
      "explanation": "Correct: (d). The best fit is “Working space” because the color space used while compositing (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Edge softness”?",
      "choices": [
        "how sharp or soft a matte edge appears",
        "the background footage or image used in a composite",
        "blending elements so they belong in one shot",
        "a saved project state that can be restored"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “Edge softness” is correctly explained as: how sharp or soft a matte edge appears (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Grain” mean in this module?",
      "choices": [
        "a list of elements and steps needed for a shot",
        "fine noise texture that helps elements match",
        "settings that keep color consistent through a workflow",
        "the background footage or image used in a composite"
      ],
      "answer": 1,
      "explanation": "Correct: (b). “Grain” means: fine noise texture that helps elements match (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 1 — Compositing Workflow & Color Management: Quick Reference</h3>\n<p><strong>Core idea:</strong> A composite succeeds when plate, foreground, color, and edges are planned as one shot.</p>\n<p><strong>Shot Breakdown:</strong> every element has a job and a place in the build order.</p>\n<p><strong>Layer Stack for Composites:</strong> the stack reads back-to-front without hunting.</p>\n<p><strong>Color Management Basics:</strong> the preview and export show matching color.</p>\n<p><strong>Edges, Grain, and Believability:</strong> foreground and background share softness, grain, and light.</p>\n<p><strong>Shot Review and Versions:</strong> the shot holds in motion and a safe version exists.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe After Effects, export a finished VFX/composite shot as an H.264 MP4 plus the saved .aep project, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
