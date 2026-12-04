// ado109 — original hands-on scenario labs
module.exports = [
  {
    "id": "timing-lab",
    "title": "Timing & Frame Count Lab",
    "introHtml": "<p><strong>Case — a 6-second logo sting.</strong> You will build the move in After Effects, export an MP4, and use the lab rows to check the timing decisions behind it.</p>",
    "taskHtml": "<p><strong>Hands-on first.</strong> Open Adobe After Effects, create a 1920×1080, 30 fps, 6-second composition, animate a simple logo or shape in and out, export an H.264 MP4, and self-check: correct size, smooth easing, readable hold, and clean playback outside After Effects. This lab is auto-graded on knowledge and calculations; the app cannot grade your MP4.</p><p>Enter the number of the correct option or the computed value.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "BRIEF CALL — The brief asks for 1920×1080 at 30 fps for 6 seconds. Your first move is: 1) Animate first and fix settings later 2) Set the composition to 1920×1080, 30 fps, 6 seconds 3) Export before animating 4) Use any preset",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "timing_lab_1",
            "expected": 2,
            "hint": "Composition settings come from the brief before animation."
          }
        ]
      },
      {
        "label": "COMPUTED — How many frames are in 6 seconds at 30 fps?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "timing_lab_2",
            "expected": 180,
            "hint": "6 × 30 = 180."
          }
        ]
      },
      {
        "label": "COMPUTED — A move uses frames 0 to 45 at 30 fps. How many seconds is that?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "timing_lab_3",
            "expected": 1.5,
            "hint": "45 ÷ 30 = 1.5 seconds."
          }
        ]
      },
      {
        "label": "A title moves at constant speed and stops hard. Best fix: 1) Add easing 2) Delete the title 3) Raise opacity 4) Shorten the file name",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "timing_lab_4",
            "expected": 1,
            "hint": "Easing smooths starts and stops."
          }
        ]
      },
      {
        "label": "COMPUTED — At 24 fps, how many frames are in 2.5 seconds?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "timing_lab_5",
            "expected": 60,
            "hint": "2.5 × 24 = 60."
          }
        ]
      },
      {
        "label": "A logo rotates from the center but should swing from the top. Fix: 1) Move anchor point 2) Change frame rate 3) Add audio 4) Rename layer",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "timing_lab_6",
            "expected": 1,
            "hint": "The anchor point is the rotation pivot."
          }
        ]
      },
      {
        "label": "COMPUTED — A 4-second clip at 25 fps has how many frames?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "timing_lab_7",
            "expected": 100,
            "hint": "4 × 25 = 100."
          }
        ]
      },
      {
        "label": "Text exits before it can be read. Increase: 1) Hold time 2) Overshoot 3) Layer count 4) File size",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "timing_lab_8",
            "expected": 1,
            "hint": "Hold time lets viewers read."
          }
        ]
      },
      {
        "label": "COMPUTED — Keyframes are 90 frames apart at 30 fps. Enter the seconds between them.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "timing_lab_9",
            "expected": 3,
            "hint": "90 ÷ 30 = 3."
          }
        ]
      },
      {
        "label": "A layer is hidden behind a background. Likely cause: 1) Layer order 2) Audio level 3) Export codec 4) Font size",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "timing_lab_10",
            "expected": 1,
            "hint": "Higher timeline layers appear in front."
          }
        ]
      },
      {
        "label": "COMPUTED — A 10-second comp at 30 fps needs a 2-second hold. How many frames is the hold?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "timing_lab_11",
            "expected": 60,
            "hint": "2 × 30 = 60."
          }
        ]
      },
      {
        "label": "Before delivery, the exported MP4 should be: 1) Played outside After Effects 2) Left unchecked 3) Renamed only 4) Deleted",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "timing_lab_12",
            "expected": 1,
            "hint": "Outside playback verifies the deliverable."
          }
        ]
      }
    ]
  },
  {
    "id": "easing-lab",
    "title": "Easing & Graph Lab",
    "introHtml": "<p><strong>Case — a lower-third that feels stiff.</strong> Build it in After Effects, export it, then answer the easing decisions.</p>",
    "taskHtml": "<p><strong>Hands-on first.</strong> Open Adobe After Effects, animate a lower-third in, hold, and out; shape the Speed Graph; export an MP4; self-check for smooth start, readable hold, and clean exit. The app cannot grade the MP4; these rows grade the decisions.</p><p>Enter the number of the correct option or the computed value.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "RENDER DECISION — Before shaping curves, you should: 1) Preview the linear move 2) Export the final file 3) Delete keyframes 4) Change the brief",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "easing_lab_1",
            "expected": 1,
            "hint": "Preview shows where easing is needed."
          }
        ]
      },
      {
        "label": "COMPUTED — An entrance takes 15 frames at 30 fps. Enter seconds.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "easing_lab_2",
            "expected": 0.5,
            "hint": "15 ÷ 30 = 0.5."
          }
        ]
      },
      {
        "label": "Easy Ease is applied with: 1) F9 2) P 3) T 4) A",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "easing_lab_3",
            "expected": 1,
            "hint": "F9 applies Easy Ease."
          }
        ]
      },
      {
        "label": "In the Speed Graph, a high peak means: 1) Fast change 2) No change 3) Loud audio 4) Hidden layer",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "easing_lab_4",
            "expected": 1,
            "hint": "Higher speed means faster change."
          }
        ]
      },
      {
        "label": "COMPUTED — A hold lasts frames 60 to 150 at 30 fps. Enter hold seconds.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "easing_lab_5",
            "expected": 3,
            "hint": "90 frames ÷ 30 = 3."
          }
        ]
      },
      {
        "label": "Overshoot means the value: 1) Passes target then settles 2) Never changes 3) Becomes audio 4) Deletes itself",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "easing_lab_6",
            "expected": 1,
            "hint": "Overshoot passes then settles back."
          }
        ]
      },
      {
        "label": "COMPUTED — At 60 fps, a 0.25-second ease uses how many frames?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "easing_lab_7",
            "expected": 15,
            "hint": "0.25 × 60 = 15."
          }
        ]
      },
      {
        "label": "A pop-in feels wild. Reduce: 1) Overshoot 2) Hold time 3) Composition width 4) Layer name length",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "easing_lab_8",
            "expected": 1,
            "hint": "Less overshoot calms the pop."
          }
        ]
      },
      {
        "label": "COMPUTED — Total runtime is entrance 0.5s + hold 2s + exit 0.5s. Enter total seconds.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "easing_lab_9",
            "expected": 3,
            "hint": "0.5 + 2 + 0.5 = 3."
          }
        ]
      },
      {
        "label": "The Value Graph shows: 1) Actual property value 2) Audio loudness 3) File size 4) Font weight",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "easing_lab_10",
            "expected": 1,
            "hint": "Value Graph plots the property value."
          }
        ]
      },
      {
        "label": "COMPUTED — At 24 fps, 48 frames equals how many seconds?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "easing_lab_11",
            "expected": 2,
            "hint": "48 ÷ 24 = 2."
          }
        ]
      },
      {
        "label": "A readable title needs: 1) A still hold 2) Constant sliding 3) Tiny text 4) Rapid flashing",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "easing_lab_12",
            "expected": 1,
            "hint": "A still hold protects readability."
          }
        ]
      }
    ]
  },
  {
    "id": "render-lab",
    "title": "First Render Lab",
    "introHtml": "<p><strong>Case — deliver the sting.</strong> Export from After Effects and check the file like a client would.</p>",
    "taskHtml": "<p><strong>Hands-on first.</strong> Open Adobe After Effects, add your composition to the Render Queue, export an H.264 MP4, play it outside After Effects, and self-check size, duration, audio peaks, captions or transcript notes, and flashing safety. The app cannot grade the file; the rows check delivery decisions.</p><p>Enter the number of the correct option or the computed value.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "SAFETY CALL — A clip has rapid flashing. Your call: 1) Ship it 2) Reduce flashing and re-export 3) Make it faster 4) Hide the warning",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "render_lab_1",
            "expected": 2,
            "hint": "Rapid flashing can harm viewers; reduce it before delivery."
          }
        ]
      },
      {
        "label": "COMPUTED — A 5-second MP4 at 16 Mbps is about how many megabytes? Use Mbps × seconds ÷ 8.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "render_lab_2",
            "expected": 10,
            "hint": "16 × 5 ÷ 8 = 10 MB."
          }
        ]
      },
      {
        "label": "COMPUTED — A 1920×1080 frame has how many pixels? Enter in millions rounded to one decimal.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "render_lab_3",
            "expected": 2.1,
            "hint": "1920 × 1080 = 2,073,600 ≈ 2.1 million."
          }
        ]
      },
      {
        "label": "The exported file looks wrong outside After Effects. First check: 1) Export settings 2) Desk height 3) Layer color 4) Font name",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "render_lab_4",
            "expected": 1,
            "hint": "Export settings control the deliverable."
          }
        ]
      },
      {
        "label": "COMPUTED — At 8 Mbps for 30 seconds, file size in MB is about:",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "render_lab_5",
            "expected": 30,
            "hint": "8 × 30 ÷ 8 = 30 MB."
          }
        ]
      },
      {
        "label": "Captions are needed when: 1) Speech carries meaning 2) The clip is silent and abstract 3) The file is small 4) The logo is round",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "render_lab_6",
            "expected": 1,
            "hint": "Speech needs captions or a transcript."
          }
        ]
      },
      {
        "label": "COMPUTED — A comp is 1080×1920 for vertical video. Enter the width.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "render_lab_7",
            "expected": 1080,
            "hint": "Width is the first number."
          }
        ]
      },
      {
        "label": "Audio peaks hit clipping. Fix: 1) Lower levels and re-export 2) Raise levels 3) Remove captions 4) Change width",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "render_lab_8",
            "expected": 1,
            "hint": "Lower peaks below clipping."
          }
        ]
      },
      {
        "label": "COMPUTED — A 12-second clip at 10 Mbps is about how many MB?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "render_lab_9",
            "expected": 15,
            "hint": "10 × 12 ÷ 8 = 15 MB."
          }
        ]
      },
      {
        "label": "A missing-media warning means: 1) A linked file moved 2) The render is perfect 3) Captions are done 4) Audio is safe",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "render_lab_10",
            "expected": 1,
            "hint": "Missing media means a linked source cannot be found."
          }
        ]
      },
      {
        "label": "COMPUTED — At 30 fps, frames 0–299 inclusive are how many frames?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "render_lab_11",
            "expected": 300,
            "hint": "299 − 0 + 1 = 300."
          }
        ]
      },
      {
        "label": "Final delivery should include: 1) Export plus saved project 2) Only a screenshot 3) Only a project with missing media 4) No file",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "render_lab_12",
            "expected": 1,
            "hint": "Deliver the export and keep the project saved."
          }
        ]
      }
    ]
  }
];
