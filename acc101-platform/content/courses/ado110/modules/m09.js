// ado110 - Module 9: Particles & Built-in Simulation Effects
module.exports = {
  "number": 9,
  "slug": "particles-simulation-effects",
  "title": "Particles & Built-in Simulation Effects",
  "estTime": "3–4 hours",
  "objectives": [
    "Explain particle birth rate, velocity, and life span.",
    "Use CC Particle World for sparks, dust, and trails.",
    "Use built-in stylize effects with restraint and clear purpose.",
    "Build atmosphere with glow, light, and blur that match the shot.",
    "Manage heavy effects so previews and renders stay reliable."
  ],
  "sections": [
    {
      "heading": "Particle Systems Basics",
      "html": "<p>Particle systems generate many small elements over time. Birth rate controls how many appear, velocity controls movement, and life span controls how long each particle survives.</p>\n<p>In practice, work in this order: set birth rate;  set velocity;  set life span;  preview density. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to raise birth rate until the frame fills with noise. The reliable check is simple: particle density supports the scene without hiding the subject. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "CC Particle World Controls",
      "html": "<p>CC Particle World is a built-in particle effect with producer, physics, and particle settings. Small changes to gravity, resistance, and opacity shape whether particles float, fall, or burst.</p>\n<p>In practice, work in this order: add CC Particle World;  set producer;  tune physics;  set particle opacity. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to change every setting at once. The reliable check is simple: particles move with the intended weight and direction. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Shatter, Card Dance, and Stylize",
      "html": "<p>Effects such as Shatter and Card Dance break layers into pieces or cards. They can create transitions, but heavy use can look dated or chaotic if the message is simple.</p>\n<p>In practice, work in this order: choose one effect;  set piece size;  animate the transition;  check readability. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to add shatter to every title. The reliable check is simple: the effect supports the transition and text remains clear. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Glow, Light, and Atmosphere",
      "html": "<p>Atmosphere effects should agree with scene light and focus. A glow that ignores the background light direction looks pasted, while matched blur and color help it belong.</p>\n<p>In practice, work in this order: match light direction;  add glow lightly;  match blur;  check edges. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to add glow brighter than every scene light. The reliable check is simple: the atmosphere matches scene light and focus. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    },
    {
      "heading": "Performance and Pre-rendering",
      "html": "<p>Heavy particle and blur effects slow previews and renders. Pre-rendering a finished effect layer can stabilize a project, but the original settings should remain saved for revisions.</p>\n<p>In practice, work in this order: identify heavy effects;  pre-render finished layers;  keep source comps;  test render time. Keep the change small enough that you can see cause and effect. If the result looks or sounds wrong, undo one step at a time instead of rebuilding everything, because the last change is usually the one that caused the problem.</p>\n<p>A common pitfall is to stack heavy effects until preview fails. The reliable check is simple: the project previews and renders without errors. When that check passes, save the project before moving on. Saving early protects the good version and makes the next experiment safe to try.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Particle",
      "def": "one small generated element in an effect"
    },
    {
      "term": "Birth rate",
      "def": "how many particles are created over time"
    },
    {
      "term": "CC Particle World",
      "def": "a built-in After Effects particle effect"
    },
    {
      "term": "Gravity",
      "def": "a force pulling particles downward"
    },
    {
      "term": "Shatter",
      "def": "an effect that breaks a layer into pieces"
    },
    {
      "term": "Card Dance",
      "def": "an effect that moves layer pieces like cards"
    },
    {
      "term": "Atmosphere",
      "def": "the mood created by light, haze, and color"
    },
    {
      "term": "Light direction",
      "def": "the direction light appears to come from"
    },
    {
      "term": "Pre-render",
      "def": "rendering a finished layer to a file for reuse"
    },
    {
      "term": "Render time",
      "def": "how long a composition takes to export"
    }
  ],
  "video": {
    "title": "Advanced 3D After Effects Motion Graphics Tutorial",
    "embedUrl": "https://www.youtube.com/embed/nE9l37cs8Fs",
    "note": "Watch particle birth, velocity, gravity, and opacity shape the final effect.",
    "more": [
      {
        "title": "Cool 3D Bag Animation in After Effects! 🔥",
        "url": "https://www.youtube.com/watch?v=QO4fsquk0bE"
      },
      {
        "title": "4K Quality Setting in After Effects | Topaz AI + Free Quality CC Plugins Setup 2025",
        "url": "https://www.youtube.com/watch?v=cRgt2qBAi6Y"
      },
      {
        "title": "The Secret to 4K Quality in After Effects (Topaz Video Pro 1.7.1 Tutorial 2026)",
        "url": "https://www.youtube.com/watch?v=ueaA7vNk6q4"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe After Effects and complete this hands-on step: create gentle dust particles over a title. Save or export the result as an MP4 particle clip using the file name pattern <em>ado110-m09-p1</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Particle Systems Basics.” Step 2: Compare it with the check from the reading: particle density supports the scene without hiding the subject. Step 3: If it fails, fix the most likely cause first — raise birth rate until the frame fills with noise — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe After Effects and complete this hands-on step: make rising sparks with CC Particle World. Save or export the result as an MP4 spark clip using the file name pattern <em>ado110-m09-p2</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “CC Particle World Controls.” Step 2: Compare it with the check from the reading: particles move with the intended weight and direction. Step 3: If it fails, fix the most likely cause first — change every setting at once — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe After Effects and complete this hands-on step: make a card-style transition for a photo. Save or export the result as an MP4 transition clip using the file name pattern <em>ado110-m09-p3</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Shatter, Card Dance, and Stylize.” Step 2: Compare it with the check from the reading: the effect supports the transition and text remains clear. Step 3: If it fails, fix the most likely cause first — add shatter to every title — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe After Effects and complete this hands-on step: add a soft light glow to a composite scene. Save or export the result as a PNG still of the scene using the file name pattern <em>ado110-m09-p4</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Glow, Light, and Atmosphere.” Step 2: Compare it with the check from the reading: the atmosphere matches scene light and focus. Step 3: If it fails, fix the most likely cause first — add glow brighter than every scene light — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe After Effects and complete this hands-on step: pre-render a particle layer and keep the source comp. Save or export the result as the saved .aep project plus a rendered clip using the file name pattern <em>ado110-m09-p5</em>. Then self-check with this rubric: (1) the required change is visible or audible, (2) timing/levels match the brief, (3) no clipping, black frames, missing media, or unreadable text remains, and (4) the exported file opens outside Adobe After Effects. This app cannot grade your creative file; your rubric check is the grade you give yourself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Confirm the exported file opens and shows the intended result from “Performance and Pre-rendering.” Step 2: Compare it with the check from the reading: the project previews and renders without errors. Step 3: If it fails, fix the most likely cause first — stack heavy effects until preview fails — then export again with the same file name. A pass means all four rubric items are true and the project file is saved beside the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe After Effects again and finish the module project: combine the five steps above into one short piece, export a finished VFX/composite shot as an H.264 MP4 plus the saved .aep project, and write a five-line self-review naming what works, what you fixed, and what you would improve next. Self-check: the piece plays from start to finish, captions or transcript notes are included where speech or important sound appears, flashing or loud peaks are controlled, and the project file plus export are saved in one folder. The app cannot grade the creative file itself.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Play the export once without touching anything and note any freeze, silence, clipping, or unreadable moment. Step 2: Check the file name, folder, and format match the assignment. Step 3: Read your five-line review; a strong review names one timing choice, one quality fix, and one accessibility choice. If any item is missing, revise in Adobe After Effects and export again.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Which description best matches “Particle”?",
      "choices": [
        "a built-in After Effects particle effect",
        "one small generated element in an effect",
        "an effect that moves layer pieces like cards",
        "rendering a finished layer to a file for reuse"
      ],
      "answer": 1,
      "explanation": "Correct: (b). That description matches “Particle”: one small generated element in an effect (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to control particle density. Which concept is the best fit?",
      "choices": [
        "Birth rate",
        "Particle",
        "CC Particle World",
        "Gravity"
      ],
      "answer": 0,
      "explanation": "Correct: (a). The best fit is “Birth rate” because how many particles are created over time (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “CC Particle World”?",
      "choices": [
        "a built-in After Effects particle effect",
        "an effect that breaks a layer into pieces",
        "the direction light appears to come from",
        "one small generated element in an effect"
      ],
      "answer": 0,
      "explanation": "Correct: (a). “CC Particle World” is correctly explained as: a built-in After Effects particle effect (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Gravity” mean in this module?",
      "choices": [
        "an effect that moves layer pieces like cards",
        "rendering a finished layer to a file for reuse",
        "how many particles are created over time",
        "a force pulling particles downward"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Gravity” means: a force pulling particles downward (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which description best matches “Shatter”?",
      "choices": [
        "an effect that breaks a layer into pieces",
        "the mood created by light, haze, and color",
        "how long a composition takes to export",
        "a built-in After Effects particle effect"
      ],
      "answer": 0,
      "explanation": "Correct: (a). That description matches “Shatter”: an effect that breaks a layer into pieces (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "A learner needs to make a card transition. Which concept is the best fit?",
      "choices": [
        "Card Dance",
        "Shatter",
        "Atmosphere",
        "Light direction"
      ],
      "answer": 0,
      "explanation": "Correct: (a). The best fit is “Card Dance” because an effect that moves layer pieces like cards (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "Which choice correctly explains “Atmosphere”?",
      "choices": [
        "rendering a finished layer to a file for reuse",
        "the mood created by light, haze, and color",
        "how many particles are created over time",
        "an effect that breaks a layer into pieces"
      ],
      "answer": 1,
      "explanation": "Correct: (b). “Atmosphere” is correctly explained as: the mood created by light, haze, and color (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
    },
    {
      "q": "What does “Light direction” mean in this module?",
      "choices": [
        "how long a composition takes to export",
        "a built-in After Effects particle effect",
        "an effect that moves layer pieces like cards",
        "the direction light appears to come from"
      ],
      "answer": 3,
      "explanation": "Correct: (d). “Light direction” means: the direction light appears to come from (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
    }
  ],
  "studyGuide": "\n<h3>Module 9 — Particles & Built-in Simulation Effects: Quick Reference</h3>\n<p><strong>Core idea:</strong> Built-in effects can create particles, glows, and stylized motion without plugins.</p>\n<p><strong>Particle Systems Basics:</strong> particle density supports the scene without hiding the subject.</p>\n<p><strong>CC Particle World Controls:</strong> particles move with the intended weight and direction.</p>\n<p><strong>Shatter, Card Dance, and Stylize:</strong> the effect supports the transition and text remains clear.</p>\n<p><strong>Glow, Light, and Atmosphere:</strong> the atmosphere matches scene light and focus.</p>\n<p><strong>Performance and Pre-rendering:</strong> the project previews and renders without errors.</p>\n<p><strong>Hands-on finish:</strong> Open Adobe After Effects, export a finished VFX/composite shot as an H.264 MP4 plus the saved .aep project, and pass the rubric: correct result, clean playback, safe levels or readable text, and a saved project file. The app checks knowledge; it cannot grade the creative file.</p>\n"
};
