// ado107 - Module 8: Transitions, Effects & Speed
module.exports = {
  "number": 8,
  "slug": "transitions-effects-speed",
  "title": "Transitions, Effects & Speed",
  "estTime": "3–4 hours",
  "objectives": [
    "Apply transitions and effects with story reasons and controlled durations.",
    "Use speed changes (slow motion, ramps, freeze frames) correctly.",
    "Stabilize shaky clips and understand Warp Stabilizer limits.",
    "Keyframing basics: animate scale, position, and opacity.",
    "Produce an effects-polished 60-second cut and export it."
  ],
  "sections": [
    {
      "heading": "Transitions with Reasons",
      "html": "<p>Cross Dissolve softens cuts and implies time passing; Dip to Black ends segments; Cross Zoom and whip pans suit energetic social edits. Apply from Effects panel Video Transitions, then set duration in Effect Controls. Default one second often feels slow for social pacing; 8–15 frames is snappier.</p>\n<p>Transitions need handles: extra frames beyond cut points. Without handles, Premiere repeats frames and warns. Trimming with transitions in mind (leave handle frames) prevents repeated-frame artifacts.</p>\n"
    },
    {
      "heading": "Effects and Adjustment Layers",
      "html": "<p>Effects (color, blur, sharpen, distortion) apply per clip in Effect Controls. Adjustment layers apply effects to everything beneath them — one color grade or letterbox for a whole sequence. Master a few: Lumetri Color (Module 9), Gaussian Blur for backgrounds, Sharpen lightly, Crop for reframing.</p>\n<p>Effect order matters: Lumetri before sharpen differs from after. Keep effects purposeful: each effect should answer 'what story problem does this solve?' Effect stacking without reasons creates muddy, slow-rendering timelines.</p>\n"
    },
    {
      "heading": "Speed: Slow Motion, Ramps, Freezes",
      "html": "<p>Clip Speed/Duration (Ctrl/Cmd+R) sets constant speed; 60 fps footage at 50% in 30 fps sequences is smooth slow motion. Time Remapping keyframes speed changes (ramps) within clips. Freeze frames (right-click, Frame Hold) pause action for emphasis or title backgrounds.</p>\n<p>Speed changes affect audio pitch unless Maintain Audio Pitch is checked — usually mute or replace slowed audio. Slow motion needs high-frame-rate source; slowing 30 fps footage in 30 fps sequences duplicates frames and stutters.</p>\n"
    },
    {
      "heading": "Stabilization and Keyframes",
      "html": "<p>Warp Stabilizer smooths shaky handheld footage, cropping edges to compensate. It fails on heavy rolling-shutter wobble and intentional pans. Apply, let it analyze, choose smoothness conservatively (over-stabilizing warps edges).</p>\n<p>Keyframes animate any property: scale punch-ins, position moves, opacity fades. The stopwatch icon enables keyframing; values set at playhead positions become keyframes. Punch-in zooms on 4K footage in 1080p sequences add energy without quality loss.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Apply transitions and effects with story reasons and controlled durations.</li>\n<li>Use speed changes (slow motion, ramps, freeze frames) correctly.</li>\n<li>Stabilize shaky clips and understand Warp Stabilizer limits.</li>\n<li>Keyframing basics: animate scale, position, and opacity.</li>\n<li>Produce an effects-polished 60-second cut and export it.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> Slowing 30 fps footage expecting smooth slow motion. Shoot 60+ fps for slow motion.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Transitions without handles repeating frames. Leave handle frames when trimming.</div>\n<p><strong>Ready-to-Work link:</strong> If your effects are invisible until pointed out, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Cross Dissolve",
      "def": "Transition blending shots; implies time passing or softness."
    },
    {
      "term": "Handles",
      "def": "Extra frames beyond cut points that transitions consume."
    },
    {
      "term": "Adjustment layer",
      "def": "A layer applying effects to all clips beneath it."
    },
    {
      "term": "Effect Controls",
      "def": "Panel adjusting effect parameters and keyframes."
    },
    {
      "term": "Speed/Duration (Ctrl/Cmd+R)",
      "def": "Dialog setting constant clip speed."
    },
    {
      "term": "Time Remapping",
      "def": "Keyframed speed changes within a clip (ramps)."
    },
    {
      "term": "Frame Hold",
      "def": "Freezing one frame for emphasis."
    },
    {
      "term": "Warp Stabilizer",
      "def": "Effect smoothing shaky footage by cropping and warping."
    },
    {
      "term": "Maintain Audio Pitch",
      "def": "Option preventing chipmunk/deep voices during speed changes."
    },
    {
      "term": "Punch-in zoom",
      "def": "Scaling footage up for a closer framing, best from 4K in 1080p."
    },
    {
      "term": "Keyframe (effect)",
      "def": "A timed value for an animated property."
    },
    {
      "term": "Render preview",
      "def": "Pre-rendering effects for smooth playback (Enter key)."
    }
  ],
  "video": {
    "title": "5 FAST & EASY VISUAL EFFECTS in Premiere Pro #01",
    "embedUrl": "https://www.youtube.com/embed/jg9UbgvnLuo",
    "note": "Fast visual effects in Premiere: transitions and keyframing. Apply one effect with a story reason to your cut.",
    "more": [
      {
        "title": "The EASIEST Way to Make a HYPERLAPSE | Adobe Premiere Pro Tutorial",
        "embedUrl": "https://www.youtube.com/embed/Ul7n-FXmY74",
        "url": "https://www.youtube.com/watch?v=Ul7n-FXmY74",
        "note": "Removing a moving object — effect limits in practice."
      },
      {
        "title": "How to Fix Shaky Video in Premiere Pro with Warp Stabilizer Effect (Tutorial)",
        "embedUrl": "https://www.youtube.com/embed/_ta3-imPXTc",
        "url": "https://www.youtube.com/watch?v=_ta3-imPXTc",
        "note": "Green screen keying basics for compositing awareness."
      },
      {
        "title": "Smooth Slow Motion, Timelapse, and Time Remapping in Adobe Premiere Pro 2020",
        "embedUrl": "https://www.youtube.com/embed/uFpcXSrgZbo",
        "url": "https://www.youtube.com/watch?v=uFpcXSrgZbo",
        "note": "Zoom transitions for social pacing."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In Premiere Pro, add two transitions to titled-60 with written story reasons (for example dissolve = time passes). Set durations under 15 frames where snappy.</p>",
      "solution": "<p><strong>Rubric:</strong> Reasons are written; no repeated-frame warnings; transitions feel intentional at full speed.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Create a slow-motion moment: use your highest-frame-rate clip at 50% speed (or state why your footage cannot slow smoothly and shoot a 60 fps phone clip to use).</p>",
      "solution": "<p><strong>Rubric:</strong> Slow motion plays smoothly without stutter; audio is muted/replaced or pitch-maintained deliberately.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Add a freeze frame (Frame Hold, 1 second) at an action peak. Hold a title or let narration play over it.</p>",
      "solution": "<p><strong>Rubric:</strong> The freeze reads as emphasis, not a playback error; duration is about 1 second.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Keyframe a punch-in: scale from 100% to 130% over 1 second on a 4K clip in a 1080p sequence (or the largest clip you have).</p>",
      "solution": "<p><strong>Rubric:</strong> The zoom is smooth with easy ease; the reframed shot stays sharp.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Stabilize your shakiest clip with Warp Stabilizer at conservative smoothness. Compare before/after.</p>",
      "solution": "<p><strong>Rubric:</strong> Shake reduces without warped edges; you can name one Warp Stabilizer limit (pans, rolling shutter).</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Export effects-60.mp4, watch fully, and remove any effect you cannot justify in one sentence. Re-export v2.</p>",
      "solution": "<p><strong>Rubric:</strong> Every remaining effect has a one-sentence justification. Self-check; the app cannot grade taste.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Transitions need handles because:",
      "choices": [
        "Transitions consume frames beyond cut points; without handles frames repeat",
        "Audio requires them",
        "Exports fail",
        "Captions shift"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Handles feed transitions. (b), (c), and (d) misstate the need."
    },
    {
      "q": "Smooth slow motion in a 30 fps sequence needs source footage at:",
      "choices": [
        "24 fps",
        "30 fps slowed",
        "60 fps or higher slowed to 50% or less",
        "15 fps"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Extra frames map smoothly. (a) and (b) duplicate frames. (d) is worse."
    },
    {
      "q": "Adjustment layers apply effects to:",
      "choices": [
        "One clip",
        "Everything beneath them in the sequence",
        "Audio only",
        "Exports"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Layers affect stacked clips below. (a) is per-clip effects. (c) and (d) are false."
    },
    {
      "q": "Warp Stabilizer struggles with:",
      "choices": [
        "Static shots",
        "Titles",
        "Music",
        "Intentional pans and rolling-shutter wobble"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Pans and wobble defeat it. (a), (b), and (c) are non-issues."
    },
    {
      "q": "Maintain Audio Pitch prevents:",
      "choices": [
        "Clipping",
        "Ducking",
        "Chipmunk/deep voices during speed changes",
        "Echo"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Pitch correction for speed changes. (a), (b), and (d) are other audio issues."
    },
    {
      "q": "Time Remapping differs from Speed/Duration in that it:",
      "choices": [
        "Keyframes speed changes within a clip (ramps)",
        "Is faster",
        "Removes audio",
        "Adds titles"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Ramps vs constant speed. (b), (c), and (d) misstate it."
    },
    {
      "q": "A one-second dissolve on fast social pacing usually feels:",
      "choices": [
        "Perfect",
        "Invisible",
        "Louder",
        "Sluggish; 8–15 frames is snappier"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Shorter transitions suit fast pacing. (a), (b), and (c) misjudge."
    },
    {
      "q": "Punch-in zooms stay sharpest when source is:",
      "choices": [
        "720p",
        "4K in a 1080p sequence",
        "Vertical",
        "Interlaced"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Extra resolution absorbs scaling. (a), (c), and (d) soften."
    }
  ],
  "studyGuide": "\n<h3>Module 8 — Transitions, Effects & Speed: Quick Reference</h3>\n<p><strong>Core idea:</strong> Effects with reasons, handles for transitions, high-frame-rate slow motion.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Dissolve = time; short durations for social pacing; leave handles.</li>\n<li>Adjustment layers grade whole sequences at once.</li>\n<li>60 fps at 50% = smooth slow motion; maintain pitch or replace audio.</li>\n<li>Warp Stabilizer conservatively; keyframe punch-ins with ease.</li>\n<li>Remove effects you cannot justify in one sentence.</li>\n</ul>\n<p><strong>Watch out:</strong> Stuttery slow motion from 30 fps sources.</p>\n<p><strong>Self-check:</strong> Deliver effects-60 v2 with justified effects only.</p>\n"
};
