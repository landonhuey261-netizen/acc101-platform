// ado109 - Midterm (Modules 1-6) and Final (Modules 1-12) exams
module.exports = {
  "midterm": {
    "title": "Midterm Exam",
    "minutes": 75,
    "coverage": "Modules 1–6",
    "questions": [
      {
        "module": 1,
        "q": "A client needs a 6-second animated logo, not a 40-minute edit. Which tool fits best?",
        "choices": [
          "A spreadsheet, because it stores rows",
          "A word processor, because it checks spelling",
          "After Effects, because the logo layers need timed animation",
          "A photo printer, because it makes paper copies"
        ],
        "answer": 2,
        "explanation": "Correct: (c). After Effects is designed for layer-based motion graphics and effects. (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 1,
        "q": "Your blur slider changes the background instead of the title. What should you check first?",
        "choices": [
          "Whether the monitor is bright enough",
          "Whether the file name has capital letters",
          "Whether the keyboard is wireless",
          "Whether the title layer is selected"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Effect Controls applies to the selected layer, so selection is the first check. (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
      },
      {
        "module": 1,
        "q": "A 6-second composition runs at 30 fps. How many frames does it contain?",
        "choices": [
          "180 frames",
          "36 frames",
          "60 frames",
          "300 frames"
        ],
        "answer": 0,
        "explanation": "Correct: (a). 6 × 30 = 180 frames. (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 1,
        "q": "After Effects shows missing media after you move a logo file. What is the cause?",
        "choices": [
          "The composition became too short",
          "The project links to the file path, and the path changed",
          "The timeline has too many colors",
          "The export preset deleted the logo"
        ],
        "answer": 1,
        "explanation": "Correct: (b). After Effects links to source files, so moving them breaks the path. (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 1,
        "q": "Preview playback stutters on a heavy composition. What is a safe first fix?",
        "choices": [
          "Delete the timeline",
          "Export at a larger size",
          "Lower the preview resolution",
          "Remove all keyframes"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Lower preview resolution reduces playback load without changing the final render settings. (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 2,
        "q": "A title is animated correctly but invisible behind a background. What is the likely fix?",
        "choices": [
          "Move the title above the background in the Timeline",
          "Increase the composition duration",
          "Rename the project",
          "Lower the frame rate"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Higher layers appear in front, so the title must sit above the background. (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 2,
        "q": "A small logo looks blurry after scaling to 400 percent. What is the main reason?",
        "choices": [
          "The timeline is too long",
          "The source has too few pixels for that display size",
          "The layer name is too short",
          "The composition has audio"
        ],
        "answer": 1,
        "explanation": "Correct: (b). Scaling beyond source resolution stretches pixels and softens the image. (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 2,
        "q": "A badge must fade in without moving. Which property should change?",
        "choices": [
          "Position",
          "Frame rate",
          "Opacity",
          "Layer color"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Opacity controls transparency, so it creates fades without movement. (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 2,
        "q": "A sign should swing from its top edge but rotates from the center. What should move?",
        "choices": [
          "The composition duration",
          "The project folder",
          "The export preset",
          "The anchor point to the top edge"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Rotation uses the anchor point as the pivot. (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
      },
      {
        "module": 3,
        "q": "You move a layer but no animation records. What was probably missing?",
        "choices": [
          "The layer had a name",
          "The composition had a background",
          "The stopwatch was not enabled for Position",
          "The preview was too smooth"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Keyframes record only after the property stopwatch is enabled. (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 3,
        "q": "Two keyframes move a box 600 pixels. The move feels too slow. What change helps?",
        "choices": [
          "Move the second keyframe later",
          "Rename the box layer",
          "Add a background solid",
          "Move the second keyframe earlier"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Less time for the same distance means faster motion. (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
      },
      {
        "module": 3,
        "q": "A warning light should switch on instantly, not fade. Which keyframe type fits?",
        "choices": [
          "Hold",
          "Linear",
          "Easy Ease",
          "Bezier with long handles"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Hold keeps the value and then jumps at the next keyframe. (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 3,
        "q": "A title enters in 12 frames and should exit with the same timing. What is efficient?",
        "choices": [
          "Change the frame rate",
          "Copy and reverse the entrance keyframes",
          "Delete the title layer",
          "Add a new composition"
        ],
        "answer": 1,
        "explanation": "Correct: (b). Reversed keyframes reuse the same timing in the opposite direction. (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 4,
        "q": "A title moves at one speed and stops abruptly. What is missing?",
        "choices": [
          "Easing at the start and end",
          "A longer composition name",
          "More layers",
          "A different file format"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Easing adds acceleration and deceleration so motion feels natural. (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 4,
        "q": "Which shortcut applies Easy Ease to selected keyframes?",
        "choices": [
          "P",
          "F9",
          "T",
          "Ctrl+S"
        ],
        "answer": 1,
        "explanation": "Correct: (b). F9 applies Easy Ease to selected keyframes. (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 4,
        "q": "In a Speed Graph, a tall peak means what?",
        "choices": [
          "The layer is invisible",
          "The audio is loud",
          "The property changes quickly at that moment",
          "The composition is longer"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Higher speed values mean faster change. (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 4,
        "q": "A badge pops past its final size and settles back. What is that called?",
        "choices": [
          "Hold interpolation",
          "Missing media",
          "Frame blending",
          "Overshoot"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Overshoot passes the target value before settling. (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
      },
      {
        "module": 5,
        "q": "A badge ring needs a thicker stroke but the whole badge scales instead. What should you edit?",
        "choices": [
          "The composition frame rate",
          "The project name",
          "The stroke inside the ring shape group",
          "The audio level"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Shape style settings live inside the shape group. (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 5,
        "q": "An icon outline vanishes on a phone preview. What is the best fix?",
        "choices": [
          "Lower the frame rate",
          "Delete the fill",
          "Rename the layer",
          "Increase stroke weight and contrast"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Small screens need stronger strokes and contrast. (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
      },
      {
        "module": 5,
        "q": "A curve looks lumpy near one point. What should you adjust first?",
        "choices": [
          "The Bezier handles near that vertex",
          "The export preset",
          "The layer opacity",
          "The composition duration"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Handles control local curve shape. (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 5,
        "q": "A route line should draw across a map. Which operation fits?",
        "choices": [
          "Track Matte",
          "Trim Paths",
          "Time Remapping",
          "Audio Levels"
        ],
        "answer": 1,
        "explanation": "Correct: (b). Trim Paths reveals a stroke progressively. (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 6,
        "q": "White thin text sits on a bright sky. What is the main problem?",
        "choices": [
          "Low contrast and weak readability",
          "Too many keyframes",
          "Wrong audio codec",
          "Missing repeater"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Text needs enough contrast against its background. (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 6,
        "q": "Two title lines feel crowded vertically. Which control helps?",
        "choices": [
          "Opacity",
          "Leading",
          "Mask feather",
          "Frame rate"
        ],
        "answer": 1,
        "explanation": "Correct: (b). Leading controls line spacing. (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 6,
        "q": "Letters should rise one by one from one text layer. What controls which letters move?",
        "choices": [
          "Render Queue",
          "Track Matte",
          "Range selector",
          "Audio waveform"
        ],
        "answer": 2,
        "explanation": "Correct: (c). The range selector chooses affected characters. (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 6,
        "q": "A title reveal spreads letters until words break apart. What should reduce?",
        "choices": [
          "Hold time",
          "Contrast",
          "Line spacing",
          "Tracking amount"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Too much tracking harms word shapes. (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
      }
    ]
  },
  "final": {
    "title": "Final Exam",
    "minutes": 120,
    "coverage": "Modules 1–12",
    "questions": [
      {
        "module": 1,
        "q": "In Interface, Projects & Compositions, your Adobe After Effects work looks or sounds right in the app but the exported file is wrong. What is the best first check?",
        "choices": [
          "Check the export settings and play the exported file outside the app",
          "Delete the project and start over",
          "Raise every level or effect until it looks stronger",
          "Send the project file instead of the exported file"
        ],
        "answer": 0,
        "explanation": "Correct: (a). The exported file is the deliverable, so settings and outside playback reveal format, range, and missing-media problems. (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 1,
        "q": "In Interface, Projects & Compositions, which accessibility or safety check belongs before delivery?",
        "choices": [
          "Remove captions so the screen looks cleaner",
          "Make flashes faster to hold attention",
          "Check captions or a transcript for speech, keep text readable, avoid rapid flashing, and keep audio peaks below clipping",
          "Push audio peaks to clipping for impact"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Delivery should protect viewers and listeners: readable text, captions or transcript where needed, controlled flashing, and safe audio peaks. (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 2,
        "q": "Which shortcut opens Opacity for a selected layer?",
        "choices": [
          "T",
          "P",
          "S",
          "R"
        ],
        "answer": 0,
        "explanation": "Correct: (a). T opens Opacity; P, S, and R open Position, Scale, and Rotation. (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 2,
        "q": "In Layers, Transforms & Anchor Points, your Adobe After Effects work looks or sounds right in the app but the exported file is wrong. What is the best first check?",
        "choices": [
          "Delete the project and start over",
          "Check the export settings and play the exported file outside the app",
          "Raise every level or effect until it looks stronger",
          "Send the project file instead of the exported file"
        ],
        "answer": 1,
        "explanation": "Correct: (b). The exported file is the deliverable, so settings and outside playback reveal format, range, and missing-media problems. (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 3,
        "q": "A logo drifts slightly before its entrance. What should you look for?",
        "choices": [
          "A larger monitor",
          "A new font",
          "A stray keyframe before the entrance",
          "A longer file name"
        ],
        "answer": 2,
        "explanation": "Correct: (c). An extra early keyframe can create unwanted drift. (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 3,
        "q": "In Keyframes & Timing Basics, your Adobe After Effects work looks or sounds right in the app but the exported file is wrong. What is the best first check?",
        "choices": [
          "Delete the project and start over",
          "Raise every level or effect until it looks stronger",
          "Check the export settings and play the exported file outside the app",
          "Send the project file instead of the exported file"
        ],
        "answer": 2,
        "explanation": "Correct: (c). The exported file is the deliverable, so settings and outside playback reveal format, range, and missing-media problems. (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 4,
        "q": "A title exits before viewers finish reading. What should increase?",
        "choices": [
          "Hold time",
          "Overshoot",
          "Layer count",
          "Preview resolution"
        ],
        "answer": 0,
        "explanation": "Correct: (a). More still hold time gives viewers time to read. (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 4,
        "q": "In Easing & the Graph Editor, your Adobe After Effects work looks or sounds right in the app but the exported file is wrong. What is the best first check?",
        "choices": [
          "Delete the project and start over",
          "Raise every level or effect until it looks stronger",
          "Send the project file instead of the exported file",
          "Check the export settings and play the exported file outside the app"
        ],
        "answer": 3,
        "explanation": "Correct: (d). The exported file is the deliverable, so settings and outside playback reveal format, range, and missing-media problems. (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
      },
      {
        "module": 5,
        "q": "You need twelve evenly spaced dots. Which shape operation helps most?",
        "choices": [
          "Hold keyframe",
          "Luma Matte",
          "Repeater",
          "DeNoise"
        ],
        "answer": 2,
        "explanation": "Correct: (c). A repeater creates patterned copies. (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 5,
        "q": "In Shape Layers & Paths, your Adobe After Effects work looks or sounds right in the app but the exported file is wrong. What is the best first check?",
        "choices": [
          "Check the export settings and play the exported file outside the app",
          "Delete the project and start over",
          "Raise every level or effect until it looks stronger",
          "Send the project file instead of the exported file"
        ],
        "answer": 0,
        "explanation": "Correct: (a). The exported file is the deliverable, so settings and outside playback reveal format, range, and missing-media problems. (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 6,
        "q": "A spoken line has no captions. What is the delivery problem?",
        "choices": [
          "Viewers who cannot hear the audio miss the meaning",
          "The file becomes smaller",
          "The text gets sharper",
          "The frame rate rises"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Captions carry speech meaning for viewers who cannot hear it. (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 6,
        "q": "In Text Layers & Text Animation, your Adobe After Effects work looks or sounds right in the app but the exported file is wrong. What is the best first check?",
        "choices": [
          "Delete the project and start over",
          "Check the export settings and play the exported file outside the app",
          "Raise every level or effect until it looks stronger",
          "Send the project file instead of the exported file"
        ],
        "answer": 1,
        "explanation": "Correct: (b). The exported file is the deliverable, so settings and outside playback reveal format, range, and missing-media problems. (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 7,
        "q": "You draw a circle and get a new shape layer instead of a mask. What was missing?",
        "choices": [
          "A longer duration",
          "An audio track",
          "A selected layer before drawing",
          "A render preset"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Masks require a selected target layer. (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 7,
        "q": "A mask edge is too hard against the background. Which control softens it?",
        "choices": [
          "Frame rate",
          "Audio level",
          "Text tracking",
          "Mask Feather"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Feather softens mask edges. (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
      },
      {
        "module": 7,
        "q": "A second mask should cut a hole in the first. Which idea applies?",
        "choices": [
          "Use a subtract mask mode",
          "Raise the frame rate",
          "Add captions",
          "Change the font"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Mask modes control how masks combine. (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 7,
        "q": "Video should show only inside white text shapes. Which matte idea fits?",
        "choices": [
          "Delete the text layer",
          "Use the text as a matte for the video",
          "Lower the audio",
          "Export a still only"
        ],
        "answer": 1,
        "explanation": "Correct: (b). A matte layer can act as the visible window. (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 7,
        "q": "A matte shows stray pixels outside the text window. What is that problem called?",
        "choices": [
          "Overshoot",
          "Leading",
          "Matte leak",
          "Time remapping"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Stray visible pixels are a matte leak. (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 8,
        "q": "A glow looks wrong after adding blur. What should you test?",
        "choices": [
          "Effect order in the stack",
          "The project file name",
          "The monitor cable",
          "The caption text"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Effect order changes the final pixels. (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 8,
        "q": "A glowing title becomes unreadable. What is the best fix?",
        "choices": [
          "Increase glow further",
          "Reduce glow and blur strength",
          "Remove the title",
          "Lower the frame rate"
        ],
        "answer": 1,
        "explanation": "Correct: (b). Readable text needs restrained effects. (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 8,
        "q": "A whole scene needs the same slight contrast lift. What is efficient?",
        "choices": [
          "Editing every layer one by one",
          "Deleting the background",
          "An adjustment layer above the scene",
          "Changing the file name"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Adjustment layers affect layers below them. (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 8,
        "q": "A preset title moves too fast to read. What should you do?",
        "choices": [
          "Delete the project",
          "Export without preview",
          "Remove all text",
          "Adjust its timing and hold after applying it"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Presets still need timing and readability checks. (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
      },
      {
        "module": 8,
        "q": "A white glow texture should lighten a dark background. Which mode is a good test?",
        "choices": [
          "Screen",
          "Multiply",
          "Hold",
          "Luma Matte"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Screen lightens with bright areas. (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 9,
        "q": "Three icons must move with a title bar. What links them?",
        "choices": [
          "Captions",
          "Render Queue",
          "Parenting",
          "Mask feather"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Parenting makes children follow the parent. (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 9,
        "q": "You need an invisible pivot for orbiting icons. What should you create?",
        "choices": [
          "A caption file",
          "A text animator",
          "A mask mode",
          "A null object"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Nulls control motion without rendering. (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
      },
      {
        "module": 9,
        "q": "A title build will repeat three times. What helps reuse it?",
        "choices": [
          "Precompose it",
          "Delete it",
          "Flatten the audio",
          "Change the frame rate"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Precomps can be reused as single layers. (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 9,
        "q": "A scaled vector logo inside a precomp looks soft. Which switch may help?",
        "choices": [
          "Hold keyframe",
          "Continuous Rasterization",
          "Audio Levels",
          "Mask Expansion"
        ],
        "answer": 1,
        "explanation": "Correct: (b). Continuous Rasterization keeps vectors sharp when scaled. (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 9,
        "q": "A revision takes too long because layers are unnamed. What is the fix?",
        "choices": [
          "Export more files",
          "Delete keyframes",
          "Rename and label layers clearly",
          "Lower preview resolution"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Clear names and labels make projects editable. (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 10,
        "q": "A badge lands but feels weightless. Which principle helps?",
        "choices": [
          "Squash and stretch",
          "Captions",
          "Luma matte",
          "File naming"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Squash and stretch suggest mass and impact. (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 10,
        "q": "An arrow jumps with no warning and feels abrupt. What is missing?",
        "choices": [
          "A caption file",
          "Anticipation",
          "A matte leak",
          "A render preset"
        ],
        "answer": 1,
        "explanation": "Correct: (b). Anticipation prepares the viewer for action. (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 10,
        "q": "A paper plane moves in a stiff straight line. What improves it?",
        "choices": [
          "A larger file name",
          "More audio",
          "An arc path with eased spacing",
          "A mask mode"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Arcs and spacing make motion natural. (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 10,
        "q": "A badge lands but its ribbon stops instantly. What principle is missing?",
        "choices": [
          "Frame rate",
          "Captions",
          "Precomposing",
          "Follow-through"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Follow-through lets parts settle after the main stop. (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
      },
      {
        "module": 10,
        "q": "Five elements move at once and the message is unclear. What should improve?",
        "choices": [
          "Staging",
          "Export bitrate",
          "Mask feather",
          "Audio gain"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Staging guides attention to one clear idea. (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 11,
        "q": "You need title hits on drum beats. What visual cue helps?",
        "choices": [
          "Layer labels",
          "Mask modes",
          "Waveform peaks",
          "File size"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Waveform peaks show loud moments such as beats. (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 11,
        "q": "Music covers the voice and peaks distort. What should change?",
        "choices": [
          "Raise all levels",
          "Remove captions",
          "Change the frame rate",
          "Lower music and keep peaks below clipping"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Balance and headroom protect clarity. (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
      },
      {
        "module": 11,
        "q": "Icons pop randomly against music. What should guide their keyframes?",
        "choices": [
          "Beat markers from the waveform",
          "Layer colors",
          "Export presets",
          "Mask modes"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Beat markers give sync points. (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 11,
        "q": "A title appears long before the spoken phrase. What is wrong?",
        "choices": [
          "Stroke weight",
          "Speech timing",
          "Repeater count",
          "Mask mode"
        ],
        "answer": 1,
        "explanation": "Correct: (b). Visual text should follow spoken phrases. (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 12,
        "q": "You cannot find a rendered file. What was probably skipped?",
        "choices": [
          "Setting the output path before rendering",
          "Adding captions",
          "Moving an anchor point",
          "Changing tracking"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Output path decides where the render is saved. (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 12,
        "q": "A brief asks for 1920×1080 but the MP4 is 1280×720. What failed?",
        "choices": [
          "The anchor point moved",
          "Export size did not match the brief",
          "The text had tracking",
          "The mask feather changed"
        ],
        "answer": 1,
        "explanation": "Correct: (b). Delivery settings must match the brief. (a) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 12,
        "q": "An overlay renders with a black background. What was missing?",
        "choices": [
          "More keyframes",
          "A caption file",
          "Alpha channel output",
          "Higher audio"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Alpha output preserves transparency. (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (d) describes a different choice and does not fit this situation."
      },
      {
        "module": 12,
        "q": "An export has two black frames at the start. Which step should catch it?",
        "choices": [
          "Mask feather",
          "Text tracking",
          "Parenting",
          "Quality control playback"
        ],
        "answer": 3,
        "explanation": "Correct: (d). QC playback reveals black frames before delivery. (a) describes a different choice and does not fit this situation; (b) describes a different choice and does not fit this situation; (c) describes a different choice and does not fit this situation."
      }
    ]
  }
};
