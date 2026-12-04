// ado201 - Module 6: After Effects Review
module.exports = {
  "number": 6,
  "slug": "after-effects-review",
  "title": "After Effects Review",
  "estTime": "4–5 hours",
  "objectives": [
    "Review compositions, layers, keyframes, easing, and the graph editor.",
    "Review text animation, shape layers, masks, and track mattes.",
    "Review parenting, null objects, precomposing, and expressions at a basic level.",
    "Review tracking, keying, and compositing decisions for clean results.",
    "Produce the portfolio motion-graphics clip with a rendered export."
  ],
  "sections": [
    {
      "heading": "Compositions and Keyframe Motion",
      "html": "<p>After Effects builds motion inside <strong>compositions</strong>: timed canvases holding layers. Each layer has transform properties — position, scale, rotation, opacity, anchor point — animated with keyframes. The stopwatch enables keyframing; after that, changing a value at a new time creates another keyframe. Layer order in the timeline is visual stacking order in the composition.</p>\n<p>Linear keyframes move at constant speed and look robotic. <strong>Easy Ease</strong> and graph-editor curves make motion accelerate and settle like real objects. Review motion by feel: entrances should arrive, not snap; exits should leave with intention. The graph editor is where timing becomes design.</p>"
    },
    {
      "heading": "Text and Shape Animation",
      "html": "<p>Text animators apply properties such as position, opacity, scale, and tracking through range selectors, so letters or words can cascade instead of moving as one block. Shape layers draw vector shapes with fills, strokes, trim paths, repeaters, and morphing paths. Both are resolution-independent and ideal for titles, logos, and infographics.</p>\n<p>Design restraint matters more in motion than in stills. One focal animation at a time reads clearly; five simultaneous moves read as noise. Build hierarchy in time: the most important element moves first or moves most, supporting elements follow.</p>"
    },
    {
      "heading": "Masks, Mattes, and Compositing",
      "html": "<p>Masks cut layers into shapes; mask feather and expansion refine edges. A <strong>track matte</strong> uses one layer's alpha or luminance to reveal another, enabling text filled with video and complex reveals. Adjustment layers apply effects to everything below them. Blending modes and light wraps help composites sit in the same world.</p>\n<p>Clean compositing is edge discipline: check masks at 200% zoom, match grain and blur to the background, and confirm colour and light direction agree. A technically perfect key with mismatched grain still looks pasted on.</p>"
    },
    {
      "heading": "Parenting, Precomposing, and Expressions",
      "html": "<p>Parenting links a layer's transform to another layer, so a group moves together. <strong>Null objects</strong> are invisible controllers commonly used to drive camera moves, grouped animation, and bouncy overshoot. Precomposing nests layers into a composition that can be treated as one layer, keeping complex timelines manageable.</p>\n<p>Expressions are small scripts that automate relationships: wiggle for organic movement, loopOut to repeat keyframes, valueAtTime to delay copies. Use expressions to replace tedious keyframe copying, but keep them readable — an expression no one can debug is a liability in client work.</p>"
    },
    {
      "heading": "Tracking, Keying, and Render",
      "html": "<p>Motion tracking follows a feature across frames so graphics stick to moving footage. Camera tracking reconstructs 3D space for placed elements. Keying removes a solid background colour; good keys start with evenly lit footage and are refined with spill suppression and edge tools. Rotoscoping handles subjects without a clean background.</p>\n<p>Render through Media Encoder for delivery codecs, or the Render Queue for image sequences and high-quality masters. Check composition settings, work area, alpha handling, and frame rate before rendering. Portfolio motion work needs a rendered clip plus the project file; the app cannot grade the animation, so frame-by-frame stepping and a full playback are your QC.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Composition",
      "def": "A timed canvas in After Effects holding layers at a set size and frame rate."
    },
    {
      "term": "Keyframe",
      "def": "A recorded property value at a time; motion interpolates between keyframes."
    },
    {
      "term": "Easy Ease",
      "def": "Keyframe smoothing that accelerates and decelerates motion naturally."
    },
    {
      "term": "Graph editor",
      "def": "The view for refining speed and value curves between keyframes."
    },
    {
      "term": "Range selector",
      "def": "A text-animator control deciding which characters an animation affects."
    },
    {
      "term": "Track matte",
      "def": "Using one layer's alpha or luminance to reveal or hide another layer."
    },
    {
      "term": "Null object",
      "def": "An invisible layer used to control other layers through parenting."
    },
    {
      "term": "Precompose",
      "def": "Nesting layers into a composition treated as a single layer."
    },
    {
      "term": "Expression",
      "def": "A small script automating a property, such as wiggle or loopOut."
    },
    {
      "term": "Motion tracking",
      "def": "Following a feature in footage so graphics move with it."
    },
    {
      "term": "Keying",
      "def": "Removing a solid background colour to composite a subject over another scene."
    },
    {
      "term": "Work area",
      "def": "The portion of a composition timeline set for preview or render."
    }
  ],
  "video": {
    "title": "Learn After Effects in 10 Minutes! Beginner Tutorial",
    "embedUrl": "https://www.youtube.com/embed/hb2bbfiNBXA",
    "note": "Watch the ten-minute overview for composition basics, then study keyframe easing and text-animation range selectors.",
    "more": [
      {
        "title": "The Complete Guide to Keyframes in After Effects",
        "url": "https://www.youtube.com/watch?v=ostDsH_Jjzw"
      },
      {
        "title": "3 Motion Graphics Techniques | After Effects Tutorial",
        "url": "https://www.youtube.com/watch?v=pHWg1js_F08"
      },
      {
        "title": "How to make these kinetic type rings in After Effects (with expressions)",
        "url": "https://www.youtube.com/watch?v=azVS6tPuEac"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1 — Keyframe motion study.</strong> Open Adobe After Effects. Animate a logo or title card: position, scale, and opacity keyframes with Easy Ease, refined in the graph editor so the move accelerates and settles. Add a null object to control the whole group. Save/export: save the .aep project and render an MP4 through Media Encoder. Self-check against this checklist before marking it done: motion eases naturally with no robotic linear moves, the anchor point is placed deliberately, and playback is smooth at full frame rate. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe After Effects and save the editable source file before exporting. Step 2: Export exactly as specified (save the .aep project and render an MP4 through Media Encoder) and reopen the exported file to confirm it looks and plays/prints as intended. Step 3: Self-check — motion eases naturally with no robotic linear moves, the anchor point is placed deliberately, and playback is smooth at full frame rate. If any item fails, fix the source file and export again; do not edit the export to hide a source problem.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2 — Text animation.</strong> Open Adobe After Effects. Animate a headline with a text animator: characters or words cascade in with position and opacity through a range selector. Keep one focal move and let supporting text follow. Save/export: save the project and render an MP4 with alpha or on the portfolio background as briefed. Self-check against this checklist before marking it done: text remains readable, timing creates hierarchy, no letters pop unintentionally, and the render matches the composition frame rate. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe After Effects and save the editable source file before exporting. Step 2: Export exactly as specified (save the project and render an MP4 with alpha or on the portfolio background as briefed) and reopen the exported file to confirm it looks and plays/prints as intended. Step 3: Self-check — text remains readable, timing creates hierarchy, no letters pop unintentionally, and the render matches the composition frame rate. If any item fails, fix the source file and export again; do not edit the export to hide a source problem.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3 — Shape-layer motion graphic.</strong> Open Adobe After Effects. Build a 5-second shape animation using trim paths, a repeater or morph, and masks. Precompose the graphic so it can be reused over portfolio video. Save/export: save the project and export an MP4 plus a ProRes or PNG-sequence version if alpha is needed. Self-check against this checklist before marking it done: shapes stay vector-crisp, masks have clean edges at 200%, the precomp is named clearly, and alpha is preserved where required. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe After Effects and save the editable source file before exporting. Step 2: Export exactly as specified (save the project and export an MP4 plus a ProRes or PNG-sequence version if alpha is needed) and reopen the exported file to confirm it looks and plays/prints as intended. Step 3: Self-check — shapes stay vector-crisp, masks have clean edges at 200%, the precomp is named clearly, and alpha is preserved where required. If any item fails, fix the source file and export again; do not edit the export to hide a source problem.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4 — Track matte reveal.</strong> Open Adobe After Effects. Create a reveal where video or a gradient shows through animated text or a shape using a track matte. Match blur and colour so the composite sits in one world. Save/export: render an MP4 and save the project. Self-check against this checklist before marking it done: matte edges are clean, the reveal timing is deliberate, colour and grain match, and no fringe remains at 200% zoom. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe After Effects and save the editable source file before exporting. Step 2: Export exactly as specified (render an MP4 and save the project) and reopen the exported file to confirm it looks and plays/prints as intended. Step 3: Self-check — matte edges are clean, the reveal timing is deliberate, colour and grain match, and no fringe remains at 200% zoom. If any item fails, fix the source file and export again; do not edit the export to hide a source problem.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5 — Tracking or keying composite.</strong> Open Adobe After Effects. Track a graphic to moving footage or key a subject from a solid background and composite it over a new scene. Refine edges, spill, and grain to match the plate. Save/export: save the project and render an MP4. Self-check against this checklist before marking it done: the graphic sticks without sliding, key edges have no colour fringe, grain and blur match the background, and frame-by-frame stepping shows no jitter. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe After Effects and save the editable source file before exporting. Step 2: Export exactly as specified (save the project and render an MP4) and reopen the exported file to confirm it looks and plays/prints as intended. Step 3: Self-check — the graphic sticks without sliding, key edges have no colour fringe, grain and blur match the background, and frame-by-frame stepping shows no jitter. If any item fails, fix the source file and export again; do not edit the export to hide a source problem.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6 — Portfolio motion-graphics clip.</strong> Open Adobe After Effects and Adobe Media Encoder. Produce a finished 6–10 second motion-graphics clip for the portfolio: title, supporting graphic, and end hold. Set the work area correctly, render through Media Encoder, and watch the export fully. Save/export: save the .aep project, a web MP4, and a high-quality master render. Self-check against this checklist before marking it done: duration and frame rate match the brief, text is legible, motion has one clear focal point, and the exported file plays without dropped or black frames. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe After Effects and Adobe Media Encoder and save the editable source file before exporting. Step 2: Export exactly as specified (save the .aep project, a web MP4, and a high-quality master render) and reopen the exported file to confirm it looks and plays/prints as intended. Step 3: Self-check — duration and frame rate match the brief, text is legible, motion has one clear focal point, and the exported file plays without dropped or black frames. If any item fails, fix the source file and export again; do not edit the export to hide a source problem.</p>"
    }
  ],
  "quiz": [
    {
      "module": 6,
      "q": "Linear keyframe motion looks robotic mainly because:",
      "choices": [
        "Speed stays constant instead of accelerating and settling",
        "The composition is too large",
        "Layers are named incorrectly",
        "The render uses MP4"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Natural motion eases; Easy Ease and graph curves create acceleration and settle. (b) is wrong: composition size does not set easing. (c) is wrong: layer names affect organization, not motion feel. (d) is wrong: codec choice does not change keyframe interpolation."
    },
    {
      "module": 6,
      "q": "A range selector in text animation controls:",
      "choices": [
        "The composition frame rate",
        "Which characters or words the animator affects over time",
        "The export bitrate",
        "The background colour"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Range selectors cascade text animation across characters, words, or lines. (a) is wrong: frame rate is a composition setting. (c) is wrong: bitrate is an export setting. (d) is wrong: background colour is a layer or composition choice."
    },
    {
      "module": 6,
      "q": "A track matte is used to:",
      "choices": [
        "Record audio levels",
        "Convert video to stills",
        "Reveal one layer through the alpha or luminance of another",
        "Replace the timeline"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Track mattes create text-filled video, reveals, and complex cut-outs. (a) is wrong: audio levels are judged with meters, not mattes. (b) is wrong: stills are exported frames, unrelated to mattes. (d) is wrong: timelines remain the editing structure."
    },
    {
      "module": 6,
      "q": "Null objects are commonly used to:",
      "choices": [
        "Store exported files",
        "Replace masks",
        "Set composition duration",
        "Control grouped layers through parenting without appearing in the render"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Nulls drive cameras, groups, and overshoot while staying invisible. (a) is wrong: exports are files, not timeline controllers. (b) is wrong: masks cut layers; nulls control transforms. (c) is wrong: duration is a composition setting."
    },
    {
      "module": 6,
      "q": "Precomposing helps most when:",
      "choices": [
        "A group of layers must be treated, reused, or masked as one unit",
        "A single keyframe needs deleting",
        "Audio must be muted",
        "The project needs renaming"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Precomps organize complexity and let groups behave as single layers. (b) is wrong: keyframe edits happen directly on properties. (c) is wrong: audio muting is a layer switch. (d) is wrong: project naming is file management."
    },
    {
      "module": 6,
      "q": "A keyed subject looks pasted on despite clean edges. The likely mismatch is:",
      "choices": [
        "The composition has too many layers",
        "Grain, blur, colour, or light direction does not match the background plate",
        "The subject is centred",
        "The render is MP4"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Composites must share grain, focus, colour, and light to sit in one world. (a) is wrong: layer count alone does not break believability. (c) is wrong: centred subjects can composite cleanly. (d) is wrong: MP4 delivery does not cause mismatch."
    },
    {
      "module": 6,
      "q": "loopOut is an expression used to:",
      "choices": [
        "Export an image sequence",
        "Track a moving feature",
        "Repeat keyframed motion for the rest of the composition",
        "Remove a green background"
      ],
      "answer": 2,
      "explanation": "Correct: (c). loopOut cycles or ping-pongs keyframes without manual copying. (a) is wrong: image sequences are render settings. (b) is wrong: tracking follows footage features. (d) is wrong: keying removes background colour."
    },
    {
      "module": 6,
      "q": "Before rendering a portfolio clip, check first:",
      "choices": [
        "The project file name only",
        "Whether every layer is soloed",
        "The monitor brightness",
        "Composition settings, work area, frame rate, and alpha handling"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Render settings must match the brief or the export will be wrong in size, length, or transparency. (a) is wrong: names do not fix wrong render settings. (b) is wrong: soloing is a preview state, not a delivery check. (c) is wrong: monitor brightness does not change the file."
    }
  ],
  "studyGuide": "\n<h3>Module 6 — After Effects Review: Quick Reference</h3>\n<p><strong>Motion:</strong> Keyframes plus easing; graph editor turns timing into design.</p>\n<p><strong>Text/shapes:</strong> Range selectors cascade type; shape layers stay vector-crisp.</p>\n<p><strong>Composite:</strong> Masks and track mattes cut cleanly; match grain, blur, colour, and light.</p>\n<p><strong>Structure:</strong> Parenting and nulls control groups; precomps organize complexity; expressions automate repeats.</p>\n<p><strong>Render:</strong> Check work area, frame rate, and alpha. Portfolio output: motion-graphics clip plus project file.</p>\n"
};
