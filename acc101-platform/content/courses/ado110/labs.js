// ado110 — original hands-on scenario labs
module.exports = [
  {
    "id": "keying-lab",
    "title": "Keying & Matte Lab",
    "introHtml": "<p><strong>Case — a green-screen subject over a new background.</strong> Key it in After Effects, export the composite, then answer the matte decisions.</p>",
    "taskHtml": "<p><strong>Hands-on first.</strong> Open Adobe After Effects, key a green-screen clip with Keylight, clean spill, composite it over a background, export an MP4, and self-check matte edges, shadow, color match, and playback outside After Effects. The app cannot grade your shot; these rows grade keying decisions.</p><p>Enter the number of the correct option or the computed value.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "BRIEF CALL — Before keying, the best first move is: 1) Inspect the plate for shadows and wrinkles 2) Add glow 3) Export immediately 4) Delete the background",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "keying_lab_1",
            "expected": 1,
            "hint": "Plate quality limits key quality."
          }
        ]
      },
      {
        "label": "COMPUTED — A 4-second keyed clip at 30 fps has how many frames?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "keying_lab_2",
            "expected": 120,
            "hint": "4 × 30 = 120."
          }
        ]
      },
      {
        "label": "Holes appear in the subject matte. Best view to judge them: 1) Screen matte 2) Audio waveform 3) Text panel 4) File browser",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "keying_lab_3",
            "expected": 1,
            "hint": "Screen matte view shows holes."
          }
        ]
      },
      {
        "label": "COMPUTED — At 25 fps, 75 frames equals how many seconds?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "keying_lab_4",
            "expected": 3,
            "hint": "75 ÷ 25 = 3."
          }
        ]
      },
      {
        "label": "Green edges remain on clothing. Problem: 1) Spill 2) Leading 3) Overshoot 4) Precomposing",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "keying_lab_5",
            "expected": 1,
            "hint": "Reflected screen color is spill."
          }
        ]
      },
      {
        "label": "COMPUTED — A shot needs frames 0–239 at 24 fps. Enter total frames.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "keying_lab_6",
            "expected": 240,
            "hint": "239 − 0 + 1 = 240."
          }
        ]
      },
      {
        "label": "Hair detail vanishes. Better matte plan: 1) Core plus edge mattes 2) One harsh matte 3) Louder audio 4) Longer name",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "keying_lab_7",
            "expected": 1,
            "hint": "Edge mattes preserve hair."
          }
        ]
      },
      {
        "label": "COMPUTED — A 6-second clip at 24 fps has how many frames?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "keying_lab_8",
            "expected": 144,
            "hint": "6 × 24 = 144."
          }
        ]
      },
      {
        "label": "A subject floats over the background. Add: 1) Contact shadow 2) More green 3) Captions only 4) A repeater",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "keying_lab_9",
            "expected": 1,
            "hint": "Contact shadow grounds the subject."
          }
        ]
      },
      {
        "label": "COMPUTED — Render is 180 frames at 30 fps. Enter seconds.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "keying_lab_10",
            "expected": 6,
            "hint": "180 ÷ 30 = 6."
          }
        ]
      },
      {
        "label": "A bright fringe surrounds the subject. Defect: 1) Halo 2) Leading 3) Loop point 4) Birth rate",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "keying_lab_11",
            "expected": 1,
            "hint": "Fringes are matte halos."
          }
        ]
      },
      {
        "label": "Before delivery, play the export: 1) Outside After Effects 2) Never 3) Only as a still 4) Without sound check",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "keying_lab_12",
            "expected": 1,
            "hint": "Outside playback verifies delivery."
          }
        ]
      }
    ]
  },
  {
    "id": "tracking-roto-lab",
    "title": "Tracking & Roto Lab",
    "introHtml": "<p><strong>Case — text behind a moving subject.</strong> Rotoscope and track in After Effects, export the shot, then check the decisions.</p>",
    "taskHtml": "<p><strong>Hands-on first.</strong> Open Adobe After Effects, rotoscope a moving subject, place text behind it, track one graphic to movement, export an MP4, and self-check edge chatter, drift, occlusion, and readable text. The app cannot grade the shot; the rows check tracking and roto decisions.</p><p>Enter the number of the correct option or the computed value.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "RENDER DECISION — Before roto propagation, choose: 1) A clear base frame 2) The final export name only 3) A louder track 4) A new font",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tracking_roto_lab_1",
            "expected": 1,
            "hint": "Roto starts from a clear base frame."
          }
        ]
      },
      {
        "label": "COMPUTED — Roto covers 2.5 seconds at 30 fps. Enter frames.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tracking_roto_lab_2",
            "expected": 75,
            "hint": "2.5 × 30 = 75."
          }
        ]
      },
      {
        "label": "A roto boundary slides off an arm. Defect: 1) Drift 2) Spill 3) Leading 4) Birth rate",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tracking_roto_lab_3",
            "expected": 1,
            "hint": "Drift means the boundary leaves the subject."
          }
        ]
      },
      {
        "label": "COMPUTED — A track runs frames 30–150 at 30 fps. Enter seconds tracked.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tracking_roto_lab_4",
            "expected": 4,
            "hint": "120 frames ÷ 30 = 4."
          }
        ]
      },
      {
        "label": "Hair edges are crunchy. Tool: 1) Refine Edge 2) Audio Levels 3) Range selector 4) Repeater",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tracking_roto_lab_5",
            "expected": 1,
            "hint": "Refine Edge cleans hair borders."
          }
        ]
      },
      {
        "label": "COMPUTED — At 60 fps, 0.5 seconds is how many frames?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tracking_roto_lab_6",
            "expected": 30,
            "hint": "0.5 × 60 = 30."
          }
        ]
      },
      {
        "label": "A phone screen rotates in perspective. Tracking type: 1) Planar 2) Audio 3) Hold 4) Text leading",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tracking_roto_lab_7",
            "expected": 1,
            "hint": "Planar tracking follows surfaces."
          }
        ]
      },
      {
        "label": "COMPUTED — A 10-second shot at 24 fps has how many frames?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tracking_roto_lab_8",
            "expected": 240,
            "hint": "10 × 24 = 240."
          }
        ]
      },
      {
        "label": "Text must pass behind a person. Required: 1) Roto matte 2) Louder music 3) Bigger file 4) Mask mode only",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tracking_roto_lab_9",
            "expected": 1,
            "hint": "Roto isolates the foreground person."
          }
        ]
      },
      {
        "label": "COMPUTED — Track data is applied for 90 frames at 30 fps. Enter seconds.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tracking_roto_lab_10",
            "expected": 3,
            "hint": "90 ÷ 30 = 3."
          }
        ]
      },
      {
        "label": "Stabilized footage shows black borders. Cause: 1) Frame counter-movement 2) Captions 3) Spill 4) Tracking text",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tracking_roto_lab_11",
            "expected": 1,
            "hint": "Stabilization can reveal edges."
          }
        ]
      },
      {
        "label": "A tracked graphic slides slowly. Fix: 1) Correct drift 2) Add glow 3) Rename file 4) Raise audio",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tracking_roto_lab_12",
            "expected": 1,
            "hint": "Drift must be corrected at contact points."
          }
        ]
      }
    ]
  },
  {
    "id": "vfx-delivery-lab",
    "title": "VFX Delivery Lab",
    "introHtml": "<p><strong>Case — deliver the composite.</strong> Export the shot and verify it like a client.</p>",
    "taskHtml": "<p><strong>Hands-on first.</strong> Open Adobe After Effects, export your composite to the stated spec, play it outside After Effects, and self-check size, frame rate, duration, captions or transcript, flashing safety, audio peaks, and project collection. The app cannot grade the file; these rows check delivery decisions.</p><p>Enter the number of the correct option or the computed value.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "SAFETY CALL — A shot has strobe flashes. Your call: 1) Ship it 2) Reduce flashing and re-export 3) Increase flashing 4) Hide captions",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "vfx_delivery_lab_1",
            "expected": 2,
            "hint": "Flashing must be controlled before delivery."
          }
        ]
      },
      {
        "label": "COMPUTED — A 20-second MP4 at 12 Mbps is about how many MB?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "vfx_delivery_lab_2",
            "expected": 30,
            "hint": "12 × 20 ÷ 8 = 30 MB."
          }
        ]
      },
      {
        "label": "COMPUTED — A 3840×2160 frame is about how many megapixels? Round to one decimal.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "vfx_delivery_lab_3",
            "expected": 8.3,
            "hint": "3840 × 2160 = 8,294,400 ≈ 8.3 MP."
          }
        ]
      },
      {
        "label": "An overlay needs transparency. Format choice: 1) Alpha format 2) H.264 black background 3) Caption text 4) Still only",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "vfx_delivery_lab_4",
            "expected": 1,
            "hint": "Alpha formats preserve transparency."
          }
        ]
      },
      {
        "label": "COMPUTED — At 40 Mbps for 10 seconds, file size in MB is about:",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "vfx_delivery_lab_5",
            "expected": 50,
            "hint": "40 × 10 ÷ 8 = 50 MB."
          }
        ]
      },
      {
        "label": "Speech has no captions. Delivery issue: 1) Meaning is inaccessible 2) File is sharper 3) Frame rate rises 4) Matte improves",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "vfx_delivery_lab_6",
            "expected": 1,
            "hint": "Captions carry speech meaning."
          }
        ]
      },
      {
        "label": "COMPUTED — A 15-second shot at 30 fps has how many frames?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "vfx_delivery_lab_7",
            "expected": 450,
            "hint": "15 × 30 = 450."
          }
        ]
      },
      {
        "label": "Audio peaks clip. Fix: 1) Lower peaks 2) Raise peaks 3) Remove matte 4) Change width",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "vfx_delivery_lab_8",
            "expected": 1,
            "hint": "Lower peaks below clipping."
          }
        ]
      },
      {
        "label": "COMPUTED — A 1920×1080 export at 8 Mbps for 5 seconds is about how many MB?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "vfx_delivery_lab_9",
            "expected": 5,
            "hint": "8 × 5 ÷ 8 = 5 MB."
          }
        ]
      },
      {
        "label": "Another editor gets missing media. Skipped step: 1) Collect files 2) Add glow 3) Ease keys 4) Track text",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "vfx_delivery_lab_10",
            "expected": 1,
            "hint": "Collecting files prevents missing media."
          }
        ]
      },
      {
        "label": "COMPUTED — Frames 0–119 at 24 fps equal how many seconds?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "vfx_delivery_lab_11",
            "expected": 5,
            "hint": "120 ÷ 24 = 5."
          }
        ]
      },
      {
        "label": "Final handoff should include: 1) Export plus collected project 2) Only a screenshot 3) Missing-media project 4) No notes",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "vfx_delivery_lab_12",
            "expected": 1,
            "hint": "Handoff needs the export and a usable project."
          }
        ]
      }
    ]
  }
];
