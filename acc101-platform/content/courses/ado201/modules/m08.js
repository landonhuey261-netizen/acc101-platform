// ado201 - Module 8: Animate & Character Animator Review
module.exports = {
  "number": 8,
  "slug": "animate-character-animator-review",
  "title": "Animate & Character Animator Review",
  "estTime": "3–4 hours",
  "objectives": [
    "Review Animate timelines, frames, keyframes, tweens, symbols, and publishing.",
    "Review frame-by-frame animation, easing, arcs, and timing principles.",
    "Review Character Animator puppets, rigging, behaviours, triggers, and lip sync.",
    "Review export choices for MP4, GIF, HTML5 Canvas, and transparent video.",
    "Produce the portfolio animation output."
  ],
  "sections": [
    {
      "heading": "Animate Timeline Fundamentals",
      "html": "<p>Adobe Animate builds 2D animation on a timeline of frames and layers. Keyframes hold changes; ordinary frames extend them. Symbols — graphic, movie clip, and button — package artwork for reuse and nested animation. Publishing targets decide the document type: HTML5 Canvas for web interactivity, ActionScript or AIR legacies, and video/GIF exports for portfolio playback.</p>\n<p>Review document setup before drawing: stage size, frame rate, and publish target must match the brief. Animation made at the wrong frame rate or stage size is painful to repair after timing is built.</p>"
    },
    {
      "heading": "Tweens, Easing, and Timing",
      "html": "<p>Motion tweens animate symbol properties between keyframes; classic tweens use keyframe-to-keyframe interpolation; shape tweens morph one vector shape into another, with shape hints guiding correspondence. Frame-by-frame animation gives hand-drawn control for walks, splashes, and irregular motion. Easing makes movement accelerate and settle; arcs keep motion natural instead of mechanical.</p>\n<p>Timing is acting. Anticipation prepares a move, follow-through settles it, and spacing sells weight. Review by playing at full speed, then stepping frame by frame: full speed judges feel, stepping judges mechanics.</p>"
    },
    {
      "heading": "Symbols, Rigging, and Reuse",
      "html": "<p>Symbols keep animation editable: change the symbol and every instance updates. Nested symbols animate inside themselves — a blinking eye inside a head inside a walking body. Registration points and pivots decide how rotation and scaling behave, so set them deliberately before animating.</p>\n<p>For character work, separate body parts onto layers with pivots at joints. Reuse walk cycles, mouth shapes, and hand poses as symbols instead of redrawing them. A rigged, reusable character is faster to animate and easier to revise than flattened drawings.</p>"
    },
    {
      "heading": "Character Animator Puppets and Performance",
      "html": "<p>Character Animator turns layered Photoshop or Illustrator artwork into puppets. Rig mode adds handles, tags, sticks, and behaviours: Face tracks webcam movement, Lip Sync follows voice, Dragger moves limbs, and triggers swap hands, props, or expressions. Independent groups move separately; fixed handles pin feet or torsos.</p>\n<p>Performance is recorded in takes that can be blended and edited. Good puppets start with clean layer naming and grouping in the source artwork. Review lip sync by listening without watching, then watching without listening; both passes catch different errors.</p>"
    },
    {
      "heading": "Publishing Animation for the Portfolio",
      "html": "<p>Export choices follow destination: MP4 for portfolio video, animated GIF for short loops, HTML5 Canvas for interactive web pieces, and transparent video where compositing is needed. Check frame rate, stage size, loop behaviour, and file size. GIFs need palette and dithering judgement; MP4s need clean first and last frames for looping.</p>\n<p>The portfolio animation output should be short, finished, and playable without the source app. Keep the FLA or Character Animator project beside the export. The app cannot grade the animation; full-speed playback plus frame stepping are your QC.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Keyframe",
      "def": "A frame holding a change in artwork or property values."
    },
    {
      "term": "Motion tween",
      "def": "Automatic interpolation of a symbol's properties between keyframes."
    },
    {
      "term": "Shape tween",
      "def": "A morph from one vector shape to another, guided by shape hints."
    },
    {
      "term": "Symbol",
      "def": "Reusable packaged artwork: graphic, movie clip, or button."
    },
    {
      "term": "Registration point",
      "def": "The pivot around which a symbol rotates, scales, or is positioned."
    },
    {
      "term": "Frame-by-frame",
      "def": "Animation drawn as individual frames for hand-crafted motion."
    },
    {
      "term": "Puppet",
      "def": "Layered artwork rigged in Character Animator for performance animation."
    },
    {
      "term": "Behaviour",
      "def": "A Character Animator control such as Face, Lip Sync, or Dragger."
    },
    {
      "term": "Trigger",
      "def": "A keyboard or control input that swaps puppet states such as hands or props."
    },
    {
      "term": "Handle",
      "def": "A rig point defining how puppet artwork bends, pins, or drags."
    },
    {
      "term": "Lip sync",
      "def": "Mouth shapes matched to speech sounds in a performance."
    },
    {
      "term": "HTML5 Canvas",
      "def": "An Animate publish target for interactive web animation."
    }
  ],
  "video": {
    "title": "SHAPE TWEENS Adobe Animate CC Tutorial + Using Shape Hints",
    "embedUrl": "https://www.youtube.com/embed/au7VgSyJ0FE",
    "note": "Watch shape tweens and shape hints first, then study how a Character Animator puppet is rigged from layered artwork.",
    "more": [
      {
        "title": "Making Animated Characters with AI Art (Adobe Character Animator Tutorial)",
        "url": "https://www.youtube.com/watch?v=zSN76gb_Z28"
      },
      {
        "title": "Walk cycle 2D animation tutorial in Adobe animate cc for animation learner's",
        "url": "https://www.youtube.com/watch?v=39uTmbPxNf0"
      },
      {
        "title": "🔥 Bring Your 2D Animation Scene to Life | Adobe Animate",
        "url": "https://www.youtube.com/watch?v=9Nfba2NdrfA"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1 — Tween and easing study.</strong> Open Adobe Animate. Animate a bouncing ball or logo mark with motion tweens, easing, squash-and-stretch spacing, and an arc path. Step frame by frame to check spacing. Save/export: save the .fla file and export an MP4 plus a looping GIF. Self-check against this checklist before marking it done: motion eases naturally, the arc is smooth, the loop point is clean, and the GIF file size is reasonable. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Animate and save the editable source/session file before exporting. Step 2: Export exactly as specified (save the .fla file and export an MP4 plus a looping GIF) and reopen/play the exported file to confirm it matches the brief. Step 3: Self-check — motion eases naturally, the arc is smooth, the loop point is clean, and the GIF file size is reasonable. If any item fails, fix the source/session and export again; do not hide a source problem in the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2 — Shape tween with hints.</strong> Open Adobe Animate. Morph one simple shape or letter into another with a shape tween. Add shape hints where the morph twists incorrectly and refine until correspondence is clean. Save/export: save the .fla file and export an MP4. Self-check against this checklist before marking it done: the morph does not collapse or twist, hints are placed deliberately, and playback reads clearly at full speed. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Animate and save the editable source/session file before exporting. Step 2: Export exactly as specified (save the .fla file and export an MP4) and reopen/play the exported file to confirm it matches the brief. Step 3: Self-check — the morph does not collapse or twist, hints are placed deliberately, and playback reads clearly at full speed. If any item fails, fix the source/session and export again; do not hide a source problem in the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3 — Frame-by-frame walk or gesture.</strong> Open Adobe Animate. Animate a short walk cycle or gesture frame by frame using onion skinning. Keep volumes consistent and check timing at full speed. Save/export: save the .fla file and export an MP4 loop. Self-check against this checklist before marking it done: the cycle loops without a jump, feet do not slide unintentionally, and timing sells weight. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Animate and save the editable source/session file before exporting. Step 2: Export exactly as specified (save the .fla file and export an MP4 loop) and reopen/play the exported file to confirm it matches the brief. Step 3: Self-check — the cycle loops without a jump, feet do not slide unintentionally, and timing sells weight. If any item fails, fix the source/session and export again; do not hide a source problem in the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4 — Puppet rig setup.</strong> Open Adobe Character Animator and Adobe Photoshop or Illustrator. Prepare a simple character in Photoshop or Illustrator with named Head and Body groups, import it into Character Animator, add fixed handles for grounding, and test Face behaviour with a webcam or recorded take. Save/export: save the Character Animator project and export a 5-second test MP4. Self-check against this checklist before marking it done: the head pivots at the neck, the body stays grounded, layer names are clean, and the test export plays correctly. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Character Animator and Adobe Photoshop or Illustrator and save the editable source/session file before exporting. Step 2: Export exactly as specified (save the Character Animator project and export a 5-second test MP4) and reopen/play the exported file to confirm it matches the brief. Step 3: Self-check — the head pivots at the neck, the body stays grounded, layer names are clean, and the test export plays correctly. If any item fails, fix the source/session and export again; do not hide a source problem in the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5 — Lip sync and triggers.</strong> Open Adobe Character Animator. Record a short spoken line, refine lip sync, and add one trigger such as a hand swap or prop. Blend takes if needed and export the performance. Save/export: save the project and export an MP4 with audio. Self-check against this checklist before marking it done: mouth shapes match speech, the trigger fires on cue, audio is clean, and watching muted still reads as performance. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Character Animator and save the editable source/session file before exporting. Step 2: Export exactly as specified (save the project and export an MP4 with audio) and reopen/play the exported file to confirm it matches the brief. Step 3: Self-check — mouth shapes match speech, the trigger fires on cue, audio is clean, and watching muted still reads as performance. If any item fails, fix the source/session and export again; do not hide a source problem in the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6 — Portfolio animation output.</strong> Open Adobe Animate or Adobe Character Animator. Finish a 6–12 second portfolio animation: clear action, clean timing, finished background or staging, and a deliberate loop or ending. Publish for portfolio playback. Save/export: save the source project and export an MP4 plus a GIF if looping is briefed. Self-check against this checklist before marking it done: the action reads without explanation, timing has anticipation and follow-through, exports play fully, and filenames identify the final version. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Animate or Adobe Character Animator and save the editable source/session file before exporting. Step 2: Export exactly as specified (save the source project and export an MP4 plus a GIF if looping is briefed) and reopen/play the exported file to confirm it matches the brief. Step 3: Self-check — the action reads without explanation, timing has anticipation and follow-through, exports play fully, and filenames identify the final version. If any item fails, fix the source/session and export again; do not hide a source problem in the export.</p>"
    }
  ],
  "quiz": [
    {
      "module": 8,
      "q": "Shape hints are used in a shape tween to:",
      "choices": [
        "Guide which points on one shape correspond to points on the other",
        "Set the frame rate",
        "Add audio to the timeline",
        "Publish to HTML5 Canvas"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Hints prevent morphs from twisting or collapsing unpredictably. (b) is wrong: frame rate is a document setting. (c) is wrong: audio is placed on timeline layers. (d) is wrong: publishing is an output choice."
    },
    {
      "module": 8,
      "q": "A movie clip symbol differs from a graphic symbol mainly because it:",
      "choices": [
        "Cannot be reused",
        "Has its own independent timeline that plays regardless of the main timeline",
        "Is always rasterized",
        "Has no registration point"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Movie clips animate independently, which suits nested looping elements. (a) is wrong: symbols exist for reuse. (c) is wrong: symbols can hold vector artwork. (d) is wrong: registration points apply to symbols generally."
    },
    {
      "module": 8,
      "q": "Onion skinning helps frame-by-frame animation by:",
      "choices": [
        "Exporting GIFs automatically",
        "Recording webcam performance",
        "Showing neighbouring frames faintly so spacing and volume stay consistent",
        "Removing backgrounds"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Onion skins reveal previous and next drawings while you draw. (a) is wrong: GIF export is a publish setting. (b) is wrong: webcam performance belongs to Character Animator. (d) is wrong: background removal is a masking or keying task."
    },
    {
      "module": 8,
      "q": "In Character Animator, a fixed handle is used to:",
      "choices": [
        "Change the export codec",
        "Name a layer group",
        "Set the stage size",
        "Pin part of a puppet, such as feet, so it stays grounded"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Fixed handles anchor artwork while other parts move. (a) is wrong: codecs are export settings. (b) is wrong: naming happens in the source artwork and rig. (c) is wrong: stage size is a scene setting."
    },
    {
      "module": 8,
      "q": "Lip sync review needs two passes because:",
      "choices": [
        "Listening alone catches timing errors and watching alone catches shape errors",
        "Audio must be exported twice",
        "Triggers only work muted",
        "Puppets cannot be previewed with sound"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Separate audio and visual passes expose different sync problems. (b) is wrong: one correct export is enough. (c) is wrong: triggers work during performance with sound. (d) is wrong: previews include audio and picture."
    },
    {
      "module": 8,
      "q": "Anticipation in animation means:",
      "choices": [
        "Exporting before rendering",
        "A small preparatory move before the main action",
        "Adding extra keyframes randomly",
        "Looping without an ending"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Anticipation prepares the viewer and makes action read clearly. (a) is wrong: export follows finished animation. (c) is wrong: random keyframes harm timing. (d) is wrong: loops still need deliberate timing."
    },
    {
      "module": 8,
      "q": "For a short looping portfolio animation on a web page, a suitable export is often:",
      "choices": [
        "A print PDF",
        "A WAV audio file",
        "An animated GIF or MP4 with a clean loop point",
        "An unrendered project file only"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Web loops need playable files with matched first and last frames. (a) is wrong: PDFs do not animate loops for web playback. (b) is wrong: WAV carries audio only. (d) is wrong: project files require the app to view."
    },
    {
      "module": 8,
      "q": "Independent groups in a puppet are used so that:",
      "choices": [
        "The puppet exports faster",
        "Layers delete themselves",
        "Audio syncs automatically",
        "Parts such as arms can move separately from the body warp"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Independence prevents one part's movement from distorting connected artwork. (a) is wrong: export speed is unrelated to group independence. (b) is wrong: layers remain under animator control. (c) is wrong: lip sync still needs performance and review."
    }
  ],
  "studyGuide": "\n<h3>Module 8 — Animate &amp; Character Animator Review: Quick Reference</h3>\n<p><strong>Animate:</strong> Keyframes, tweens, symbols, easing, arcs. Shape hints fix morphs.</p>\n<p><strong>Timing:</strong> Anticipation, spacing, follow-through. Judge at full speed and frame by frame.</p>\n<p><strong>Character Animator:</strong> Clean layered artwork, handles and tags, behaviours, triggers, lip-sync review.</p>\n<p><strong>Publish:</strong> MP4/GIF/HTML5 by destination; clean loop points. Portfolio output: finished animation plus source project.</p>\n"
};
