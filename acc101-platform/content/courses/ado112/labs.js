// ado112 — original hands-on scenario labs
module.exports = [
  {
    "id": "timing-frames-lab",
    "title": "Timing & Frames Lab",
    "introHtml": "<p><strong>Case — a bouncing character beat.</strong> Animate it in Adobe Animate, export an MP4, then answer the timing decisions.</p>",
    "taskHtml": "<p><strong>Hands-on first.</strong> Open Adobe Animate, animate a bouncing ball or character beat at 24 fps, export an MP4, and self-check spacing, holds, loop join, captions or transcript notes for any speech, and flashing safety. The app cannot grade your animation; these rows grade timing decisions.</p><p>Enter the number of the correct option or the computed value.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "BRIEF CALL — The brief asks for 24 fps. Your first move is: 1) Set document frame rate to 24 fps 2) Draw at any rate 3) Export first 4) Delete layers",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "timing_frames_lab_1",
            "expected": 1,
            "hint": "Frame rate comes from the brief."
          }
        ]
      },
      {
        "label": "COMPUTED — How many frames are in 3 seconds at 24 fps?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "timing_frames_lab_2",
            "expected": 72,
            "hint": "3 × 24 = 72."
          }
        ]
      },
      {
        "label": "COMPUTED — A 12-frame hold at 24 fps lasts how many seconds?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "timing_frames_lab_3",
            "expected": 0.5,
            "hint": "12 ÷ 24 = 0.5."
          }
        ]
      },
      {
        "label": "A ball slows near the top of a bounce. Spacing should: 1) Cluster closer 2) Spread wider 3) Vanish 4) Become audio",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "timing_frames_lab_4",
            "expected": 1,
            "hint": "Closer spacing slows motion."
          }
        ]
      },
      {
        "label": "COMPUTED — At 30 fps, 45 frames equal how many seconds?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "timing_frames_lab_5",
            "expected": 1.5,
            "hint": "45 ÷ 30 = 1.5."
          }
        ]
      },
      {
        "label": "A loop jumps at restart. Match: 1) First and last poses 2) Audio peaks 3) File names 4) Stage color",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "timing_frames_lab_6",
            "expected": 1,
            "hint": "Matching poses hide loop joins."
          }
        ]
      },
      {
        "label": "COMPUTED — A 5-second scene at 24 fps has how many frames?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "timing_frames_lab_7",
            "expected": 120,
            "hint": "5 × 24 = 120."
          }
        ]
      },
      {
        "label": "An expression cannot be read. Increase: 1) Hold time 2) Flashing 3) Layer count only 4) Bitrate",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "timing_frames_lab_8",
            "expected": 1,
            "hint": "Holds let expressions read."
          }
        ]
      },
      {
        "label": "COMPUTED — Frames 0–47 at 24 fps equal how many seconds?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "timing_frames_lab_9",
            "expected": 2,
            "hint": "48 ÷ 24 = 2."
          }
        ]
      },
      {
        "label": "Character volume changes between frames. Tool: 1) Onion skinning 2) Audio limiter 3) Caption export 4) Repeater",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "timing_frames_lab_10",
            "expected": 1,
            "hint": "Onion skinning compares frames."
          }
        ]
      },
      {
        "label": "COMPUTED — A cycle uses 16 frames at 24 fps. Enter cycle seconds rounded to two decimals.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "timing_frames_lab_11",
            "expected": 0.67,
            "hint": "16 ÷ 24 ≈ 0.67."
          }
        ]
      },
      {
        "label": "Before delivery, play the export: 1) Outside Animate 2) Never 3) Only as a still 4) Without sound check",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "timing_frames_lab_12",
            "expected": 1,
            "hint": "Outside playback verifies delivery."
          }
        ]
      }
    ]
  },
  {
    "id": "rig-lipsync-lab",
    "title": "Rig & Lip Sync Lab",
    "introHtml": "<p><strong>Case — a character says one line.</strong> Rig and lip-sync it in Animate or Character Animator, export the scene, then check decisions.</p>",
    "taskHtml": "<p><strong>Hands-on first.</strong> Open Adobe Animate or Character Animator, rig a simple character, lip-sync one spoken line, add captions, export an MP4, and self-check joints, mouth timing, acting, audio peaks, and caption placement. The app cannot grade the scene; these rows check rig and sync decisions.</p><p>Enter the number of the correct option or the computed value.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "RENDER DECISION — Before lip sync, choose: 1) Clear dialogue audio 2) Random mouth motion 3) Deleted captions 4) A louder export only",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rig_lipsync_lab_1",
            "expected": 1,
            "hint": "Lip sync starts with clear dialogue."
          }
        ]
      },
      {
        "label": "COMPUTED — Dialogue lasts 4 seconds at 24 fps. Enter frames.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rig_lipsync_lab_2",
            "expected": 96,
            "hint": "4 × 24 = 96."
          }
        ]
      },
      {
        "label": "An arm rotates from its center instead of shoulder. Fix: 1) Registration point 2) Audio gain 3) Caption size 4) Stage color",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rig_lipsync_lab_3",
            "expected": 1,
            "hint": "Registration points control pivots."
          }
        ]
      },
      {
        "label": "COMPUTED — A mouth change lands on frame 36 at 24 fps. Enter seconds.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rig_lipsync_lab_4",
            "expected": 1.5,
            "hint": "36 ÷ 24 = 1.5."
          }
        ]
      },
      {
        "label": "Mouth stays open during pauses. Missing shape: 1) Rest mouth 2) Pupil 3) Bone 4) Bus",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rig_lipsync_lab_5",
            "expected": 1,
            "hint": "Rest mouths close pauses."
          }
        ]
      },
      {
        "label": "COMPUTED — A blink uses 3 frames at 24 fps. Enter seconds rounded to two decimals.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rig_lipsync_lab_6",
            "expected": 0.13,
            "hint": "3 ÷ 24 ≈ 0.13."
          }
        ]
      },
      {
        "label": "Feet slide in a walk cycle. Adjust: 1) Walk rig settings 2) Caption font 3) Audio ceiling 4) File name",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rig_lipsync_lab_7",
            "expected": 1,
            "hint": "Walk settings control foot contact."
          }
        ]
      },
      {
        "label": "COMPUTED — A scene has 6 mouth changes in 3 seconds. Enter changes per second.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rig_lipsync_lab_8",
            "expected": 2,
            "hint": "6 ÷ 3 = 2."
          }
        ]
      },
      {
        "label": "Pupils slide outside eye whites. Fix: 1) Eye rig range 2) Louder audio 3) More flashing 4) Bigger export",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rig_lipsync_lab_9",
            "expected": 1,
            "hint": "Eye rigs need correct ranges."
          }
        ]
      },
      {
        "label": "COMPUTED — At 30 fps, a 2-second line has how many frames?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rig_lipsync_lab_10",
            "expected": 60,
            "hint": "2 × 30 = 60."
          }
        ]
      },
      {
        "label": "Captions cover the mouth. Fix: 1) Caption placement 2) Delete dialogue 3) Raise peaks 4) Remove rig",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rig_lipsync_lab_11",
            "expected": 1,
            "hint": "Captions should not hide acting."
          }
        ]
      },
      {
        "label": "A puppet face freezes. Defect: 1) Tracking loss 2) Overshoot 3) Spill 4) Leading",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rig_lipsync_lab_12",
            "expected": 1,
            "hint": "Tracking loss freezes input."
          }
        ]
      }
    ]
  },
  {
    "id": "animation-export-lab",
    "title": "Animation Export Lab",
    "introHtml": "<p><strong>Case — publish the scene.</strong> Export MP4 and vertical versions, then verify them like a viewer.</p>",
    "taskHtml": "<p><strong>Hands-on first.</strong> Open Adobe Animate or Character Animator, export an MP4 and a vertical crop, play both outside the app, and self-check framing, captions, flashing safety, audio peaks, duration, and archived project files. The app cannot grade the exports; these rows check publishing decisions.</p><p>Enter the number of the correct option or the computed value.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "SAFETY CALL — A scene flashes rapidly. Your call: 1) Publish it 2) Reduce flashing and re-export 3) Increase flashing 4) Remove captions",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "animation_export_lab_1",
            "expected": 2,
            "hint": "Flashing must be controlled."
          }
        ]
      },
      {
        "label": "COMPUTED — A 10-second MP4 at 8 Mbps is about how many MB?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "animation_export_lab_2",
            "expected": 10,
            "hint": "8 × 10 ÷ 8 = 10 MB."
          }
        ]
      },
      {
        "label": "COMPUTED — A 1080×1920 vertical frame has how many megapixels? Round to one decimal.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "animation_export_lab_3",
            "expected": 2.1,
            "hint": "1080 × 1920 = 2,073,600 ≈ 2.1 MP."
          }
        ]
      },
      {
        "label": "Vertical crop cuts off a face. Fix: 1) Safe crop framing 2) Louder audio 3) More mouth shapes 4) Deleted project",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "animation_export_lab_4",
            "expected": 1,
            "hint": "Safe crops protect faces."
          }
        ]
      },
      {
        "label": "COMPUTED — At 12 Mbps for 20 seconds, file size in MB is about:",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "animation_export_lab_5",
            "expected": 30,
            "hint": "12 × 20 ÷ 8 = 30 MB."
          }
        ]
      },
      {
        "label": "Dialogue lacks captions. Missing: 1) Accessible dialogue support 2) Higher bitrate 3) More keyframes 4) New rig only",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "animation_export_lab_6",
            "expected": 1,
            "hint": "Captions support dialogue."
          }
        ]
      },
      {
        "label": "COMPUTED — A 6-second scene at 24 fps has how many frames?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "animation_export_lab_7",
            "expected": 144,
            "hint": "6 × 24 = 144."
          }
        ]
      },
      {
        "label": "Audio peaks clip. Fix: 1) Lower peaks 2) Raise peaks 3) Remove captions 4) Change stage color",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "animation_export_lab_8",
            "expected": 1,
            "hint": "Lower peaks below clipping."
          }
        ]
      },
      {
        "label": "COMPUTED — A 15-second MP4 at 10 Mbps is about how many MB?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "animation_export_lab_9",
            "expected": 18.75,
            "hint": "10 × 15 ÷ 8 = 18.75 MB."
          }
        ]
      },
      {
        "label": "Sources were deleted after export. Skipped: 1) Archiving 2) Lip sync 3) Onion skinning 4) Tween choice",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "animation_export_lab_10",
            "expected": 1,
            "hint": "Archives preserve revisions."
          }
        ]
      },
      {
        "label": "COMPUTED — Frames 0–239 at 24 fps equal how many seconds?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "animation_export_lab_11",
            "expected": 10,
            "hint": "240 ÷ 24 = 10."
          }
        ]
      },
      {
        "label": "Final publishing should include: 1) Export plus archived project 2) Only a screenshot 3) Missing sources 4) Unchecked captions",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "animation_export_lab_12",
            "expected": 1,
            "hint": "Publish and archive together."
          }
        ]
      }
    ]
  }
];
