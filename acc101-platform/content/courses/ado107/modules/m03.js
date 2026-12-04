// ado107 - Module 3: Sequences, Frame Rates & Sizes
module.exports = {
  "number": 3,
  "slug": "sequences-and-frame-rates",
  "title": "Sequences, Frame Rates & Sizes",
  "estTime": "3–4 hours",
  "objectives": [
    "Choose sequence frame size and frame rate to match footage and destination.",
    "Explain 24/25/30/60 fps and progressive vs interlaced in plain words.",
    "Fix mismatched footage (wrong rate, vertical video) in sequences.",
    "Calculate durations in frames for cuts and exports.",
    "Build matching sequences for horizontal and vertical versions and export both."
  ],
  "sections": [
    {
      "heading": "Frame Rate: Pictures per Second",
      "html": "<p>Frame rate (fps) is how many still frames play each second. 24 fps is the cinema look; 25 suits PAL regions; 30 is common for online video; 60 gives smoother motion and slow-motion headroom. Shoot and edit at one rate per project: mixing rates forces conversions that can judder.</p>\n<p>Sequence frame rate should match your main footage and destination. Dropping 60 fps clips into a 30 fps sequence plays them at normal speed using half the frames (or slow motion if reinterpreted). Decide the sequence rate before cutting, not after.</p>\n"
    },
    {
      "heading": "Frame Size and Aspect Ratios",
      "html": "<p>Frame size is pixel dimensions: 1920×1080 (1080p, 16:9) is the online standard; 3840×2160 is 4K. Vertical video is 1080×1920 (9:16) for phones; square is 1080×1080. Sequence size should match the primary destination; reframing 16:9 to 9:16 needs deliberate recomposition (Auto Reframe can assist, with checking).</p>\n<p>Progressive (p) frames draw fully each time; interlaced (i) legacy formats draw alternating halves. Modern cameras shoot progressive; sequences should be progressive. Field settings from interlaced eras cause comb artifacts when mishandled.</p>\n"
    },
    {
      "heading": "Mismatched Footage",
      "html": "<p>Premiere handles mixed footage gracefully but not magically. 4K in a 1080p sequence scales down cleanly and allows punch-in reframing. Vertical phone clips in horizontal sequences need scale, background fill, or reframing decisions. Frame-rate mismatches show as judder on pans.</p>\n<p>Sequence Settings (Sequence menu) changes size/rate; changing rate after cutting can shift edits. Set sequences correctly at creation by dragging the hero clip first and accepting its settings, then verify against the destination.</p>\n"
    },
    {
      "heading": "Frames, Timecode, and Duration Math",
      "html": "<p>Timecode counts hours:minutes:seconds:frames. Duration math runs on frames: 30 seconds at 30 fps is 900 frames. Editors think in frames for precise cuts — trimming 10 frames at 30 fps removes a third of a second. Export file sizes follow bitrate × duration (Module 11).</p>\n<p>Nudge edits frame by frame with arrow keys for exact cuts on action or beats. Frame accuracy separates clean edits from almost-right ones viewers feel but cannot name.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Choose sequence frame size and frame rate to match footage and destination.</li>\n<li>Explain 24/25/30/60 fps and progressive vs interlaced in plain words.</li>\n<li>Fix mismatched footage (wrong rate, vertical video) in sequences.</li>\n<li>Calculate durations in frames for cuts and exports.</li>\n<li>Build matching sequences for horizontal and vertical versions and export both.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> Mixing 24 and 60 fps footage in one sequence without a plan, causing judder.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Changing sequence frame rate after cutting and shifting every edit.</div>\n<p><strong>Ready-to-Work link:</strong> If your horizontal and vertical exports both play smoothly at correct rates, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Frame rate (fps)",
      "def": "Frames played per second: 24 cinema, 30 online, 60 smooth/slow-motion."
    },
    {
      "term": "Frame size",
      "def": "Pixel dimensions such as 1920×1080."
    },
    {
      "term": "Aspect ratio",
      "def": "Width-to-height proportion: 16:9 horizontal, 9:16 vertical, 1:1 square."
    },
    {
      "term": "Progressive",
      "def": "Frames drawn fully each time; the modern standard."
    },
    {
      "term": "Interlaced",
      "def": "Legacy format drawing alternating half-frames; causes comb artifacts if mishandled."
    },
    {
      "term": "Timecode",
      "def": "Hours:minutes:seconds:frames position counting."
    },
    {
      "term": "Judder",
      "def": "Uneven motion from frame-rate conversion mismatches."
    },
    {
      "term": "Reinterpret footage",
      "def": "Playing clips at a different rate, e.g. 60 fps as slow motion in 30 fps."
    },
    {
      "term": "Auto Reframe",
      "def": "Automatic reframing between aspect ratios, requiring manual checking."
    },
    {
      "term": "Punch-in",
      "def": "Scaling 4K footage in a 1080p sequence to reframe closer."
    },
    {
      "term": "Sequence Settings",
      "def": "Dialog controlling sequence size, rate, and fields."
    },
    {
      "term": "Nudge",
      "def": "Moving edits frame by frame with arrow keys."
    }
  ],
  "video": {
    "title": "How to Quickly Navigate Timeline (Shuttle) in Adobe Premiere Pro CC",
    "embedUrl": "https://www.youtube.com/embed/mVkCY4qsoBg",
    "note": "Timeline navigation and shuttle techniques for frame-accurate work. Practice frame nudging while you watch.",
    "more": [
      {
        "title": "Intro to Premiere Pro Video Edit",
        "embedUrl": "https://www.youtube.com/embed/zgc36PI1Jbc",
        "url": "https://www.youtube.com/watch?v=zgc36PI1Jbc",
        "note": "An intro editing session showing sequence handling."
      },
      {
        "title": "Learn EVERYTHING about Premiere Pro | TUTORIAL",
        "embedUrl": "https://www.youtube.com/embed/1-sNJs-MFYo",
        "url": "https://www.youtube.com/watch?v=1-sNJs-MFYo",
        "note": "Complete tutorial chapters on sequences and settings."
      },
      {
        "title": "10 Shortcuts I Use Every Time I Open Premiere Pro",
        "embedUrl": "https://www.youtube.com/embed/UfTqLJHfdHQ",
        "url": "https://www.youtube.com/watch?v=UfTqLJHfdHQ",
        "note": "Shortcuts including frame-accurate trimming habits."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In Premiere Pro, inspect your clips' properties (frame size and rate). Write down each clip's fps and size in a text file.</p>",
      "solution": "<p><strong>Rubric:</strong> Your list matches Properties values; you can name your dominant frame rate and size.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Create a sequence matching your dominant footage (for example 1920×1080, 30 fps). Cut 20 seconds. Export horizontal.mp4 (H.264 Match Source).</p>",
      "solution": "<p><strong>Rubric:</strong> Sequence settings match footage; the export plays smoothly with no judder on pans.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Duplicate the sequence and change it to vertical 1080×1920. Reframe clips (scale/position or Auto Reframe) so subjects stay framed. Export vertical.mp4.</p>",
      "solution": "<p><strong>Rubric:</strong> Vertical export fills 9:16 with subjects sensibly framed; no stretched or tiny letterboxed footage.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> If you have a 60 fps clip, reinterpret or speed-adjust it to slow motion in your 30 fps sequence (Clip Speed/Duration 50%). Export slowmo.mp4.</p>",
      "solution": "<p><strong>Rubric:</strong> Slow motion plays smoothly at half speed with doubled duration; if no 60 fps clip exists, state the math: 60 fps at 50% in 30 fps = smooth slow motion.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Compute in your text file: frames in 45 seconds at 30 fps; duration of 450 frames at 25 fps; file-size estimate for 60 s at 16 Mbps (MB).</p>",
      "solution": "<p><strong>Rubric:</strong> Answers: 1350 frames; 18 seconds; about 120 MB (16×60÷8). Arithmetic shown.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Play horizontal.mp4 and vertical.mp4 on your phone. Note any judder, framing, or text-safe problems and fix one issue with a re-export.</p>",
      "solution": "<p><strong>Rubric:</strong> Both exports verified on a phone; one documented fix applied. Self-check; the app cannot grade video.</p>"
    }
  ],
  "quiz": [
    {
      "q": "45 seconds at 30 fps contains how many frames?",
      "choices": [
        "1350",
        "900",
        "450",
        "1800"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 45 × 30 = 1350. (b) is 30 s. (c) and (d) miscompute."
    },
    {
      "q": "A 60 fps clip at 50% speed in a 30 fps sequence plays:",
      "choices": [
        "Choppy",
        "Double speed",
        "Smooth slow motion at half speed",
        "Frozen"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Every frame maps 1:1 at half speed. (a), (b), and (d) are false."
    },
    {
      "q": "Vertical phone delivery needs sequence size:",
      "choices": [
        "1920×1080",
        "1080×1920",
        "1080×1080",
        "3840×2160"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 9:16 vertical is 1080×1920. (a) is horizontal. (c) is square. (d) is 4K horizontal."
    },
    {
      "q": "Judder on pans usually comes from:",
      "choices": [
        "Audio",
        "Captions",
        "Titles",
        "Frame-rate conversion mismatches"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Rate conversion unevenly samples motion. (a), (b), and (c) are unrelated."
    },
    {
      "q": "Changing sequence frame rate after cutting risks:",
      "choices": [
        "Better color",
        "Smaller exports",
        "Shifted edits and timing",
        "More tracks"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Rate changes remap frames. (a), (b), and (d) are false."
    },
    {
      "q": "4K footage in a 1080p sequence allows:",
      "choices": [
        "Punch-in reframing with clean downscale",
        "Nothing",
        "Automatic captions",
        "Faster audio"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Extra pixels enable reframing. (b), (c), and (d) are false."
    },
    {
      "q": "Progressive frames differ from interlaced by:",
      "choices": [
        "Color",
        "Audio",
        "File size only",
        "Drawing fully each frame vs alternating halves"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Full vs half-frame drawing. (a), (b), and (c) miss the definition."
    },
    {
      "q": "450 frames at 25 fps last:",
      "choices": [
        "15 s",
        "18 s",
        "25 s",
        "11 s"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 450 / 25 = 18 seconds. (a), (c), and (d) miscompute."
    }
  ],
  "studyGuide": "\n<h3>Module 3 — Sequences and Frame Rates: Quick Reference</h3>\n<p><strong>Core idea:</strong> Match sequence rate and size to footage and destination before cutting.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>24 cinema, 30 online, 60 smooth/slow-motion; one rate per project.</li>\n<li>1920×1080 horizontal; 1080×1920 vertical; progressive always.</li>\n<li>Frames = seconds × fps; nudge edits frame by frame.</li>\n<li>4K in 1080p sequences enables punch-ins.</li>\n<li>Reframe vertical versions deliberately; check Auto Reframe output.</li>\n</ul>\n<p><strong>Watch out:</strong> Mixed rates without a plan and post-cut rate changes.</p>\n<p><strong>Self-check:</strong> Export horizontal.mp4 and vertical.mp4 that both play smoothly.</p>\n"
};
