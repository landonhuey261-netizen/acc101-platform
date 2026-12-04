// ado111 — original hands-on scenario labs
module.exports = [
  {
    "id": "loudness-lab",
    "title": "Loudness & Peaks Lab",
    "introHtml": "<p><strong>Case — a voice file that peaks safely but sounds quiet.</strong> Measure and match it in Audition, export WAV and MP3, then answer the loudness decisions.</p>",
    "taskHtml": "<p><strong>Hands-on first.</strong> Open Adobe Audition, measure peak and LUFS, loudness-match a voice clip to -16 LUFS with true peak below -1 dBTP, export WAV and MP3, and self-check playback, peaks, and transcript notes. This app cannot grade your audio file itself or hear it; these rows grade loudness decisions.</p><p>Enter the number of the correct option or the computed value.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "SAFETY CALL — Before loudness QC, monitor level should be: 1) Very loud for hours 2) Safe and moderate 3) Muted 4) Clipping",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "loudness_lab_1",
            "expected": 2,
            "hint": "Safe monitoring protects hearing."
          }
        ]
      },
      {
        "label": "COMPUTED — A file measures -20 LUFS and must reach -16 LUFS. Enter gain needed in dB.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "loudness_lab_2",
            "expected": 4,
            "hint": "-16 − (-20) = +4 dB."
          }
        ]
      },
      {
        "label": "A file peaks at -1 dB but sounds quiet. Likely issue: 1) Low loudness 2) Too many captions 3) Wrong file name 4) Fast frame rate",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "loudness_lab_3",
            "expected": 1,
            "hint": "Peak and loudness differ."
          }
        ]
      },
      {
        "label": "COMPUTED — A file at -14 LUFS must reach -16 LUFS. Enter gain change in dB.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "loudness_lab_4",
            "expected": -2,
            "hint": "-16 − (-14) = -2 dB."
          }
        ]
      },
      {
        "label": "True peak ceiling is -1 dBTP. A reading of -0.5 dBTP is: 1) Too high 2) Safe 3) Silent 4) Mono",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "loudness_lab_5",
            "expected": 1,
            "hint": "-0.5 is above -1."
          }
        ]
      },
      {
        "label": "COMPUTED — Peak is -8 dB and peak normalization target is -1 dB. Enter gain in dB.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "loudness_lab_6",
            "expected": 7,
            "hint": "-1 − (-8) = +7 dB."
          }
        ]
      },
      {
        "label": "Episodes jump in volume. Tool: 1) Match Loudness 2) DeHum 3) Text animator 4) Repeater",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "loudness_lab_7",
            "expected": 1,
            "hint": "Match Loudness evens files."
          }
        ]
      },
      {
        "label": "COMPUTED — A 60-second WAV at 48 kHz, 24-bit, mono is about how many MB? Use bytes = rate × bytes × seconds ÷ 1,000,000, rounded.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "loudness_lab_8",
            "expected": 8.6,
            "hint": "48000 × 3 × 60 = 8,640,000 bytes ≈ 8.6 MB."
          }
        ]
      },
      {
        "label": "Speech needs captions when: 1) Words carry meaning 2) File is WAV 3) Peak is low 4) Track is centered",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "loudness_lab_9",
            "expected": 1,
            "hint": "Captions carry speech meaning."
          }
        ]
      },
      {
        "label": "COMPUTED — Loudness must move from -19 LUFS to -16 LUFS. Enter gain in dB.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "loudness_lab_10",
            "expected": 3,
            "hint": "-16 − (-19) = +3 dB."
          }
        ]
      },
      {
        "label": "A limiter ceiling should be: 1) Below clipping 2) Above 0 dBTP 3) Ignored 4) Set by file name",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "loudness_lab_11",
            "expected": 1,
            "hint": "Ceilings protect peaks."
          }
        ]
      },
      {
        "label": "Final loudness QC should measure: 1) The exported file 2) Only the session 3) The file name 4) The monitor brand",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "loudness_lab_12",
            "expected": 1,
            "hint": "Measure the deliverable."
          }
        ]
      }
    ]
  },
  {
    "id": "repair-lab",
    "title": "Noise Repair Lab",
    "introHtml": "<p><strong>Case — hiss, hum, and clicks in one voice take.</strong> Repair it in Audition and export a clean WAV.</p>",
    "taskHtml": "<p><strong>Hands-on first.</strong> Open Adobe Audition, identify hiss, hum, and clicks, repair in order, export a WAV, and self-check voice naturalness, artifacts, peaks, and loudness. This app cannot grade your repaired audio itself or hear it; these rows grade repair decisions.</p><p>Enter the number of the correct option or the computed value.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "BRIEF CALL — First repair step: 1) Identify noise type 2) Maximize every effect 3) Export MP3 only 4) Delete room tone",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "repair_lab_1",
            "expected": 1,
            "hint": "Identify noise before choosing tools."
          }
        ]
      },
      {
        "label": "COMPUTED — A noise print uses 0.5 seconds at 48 kHz. Enter samples.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "repair_lab_2",
            "expected": 24000,
            "hint": "0.5 × 48000 = 24000."
          }
        ]
      },
      {
        "label": "Steady hiss is best treated first with: 1) Noise print reduction 2) Reverb 3) Panning 4) Captions",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "repair_lab_3",
            "expected": 1,
            "hint": "Noise prints suit steady noise."
          }
        ]
      },
      {
        "label": "COMPUTED — A clip is 90 seconds. Repairing 3 defects at 10 seconds each covers how many seconds?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "repair_lab_4",
            "expected": 30,
            "hint": "3 × 10 = 30."
          }
        ]
      },
      {
        "label": "Low electrical buzz is: 1) Hum 2) Sibilance 3) Plosive 4) Overshoot",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "repair_lab_5",
            "expected": 1,
            "hint": "Hum is electrical buzz."
          }
        ]
      },
      {
        "label": "COMPUTED — A 2-minute file at 44.1 kHz has how many samples per channel? Enter in millions rounded to one decimal.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "repair_lab_6",
            "expected": 5.3,
            "hint": "44100 × 120 = 5,292,000 ≈ 5.3 million."
          }
        ]
      },
      {
        "label": "Voice turns watery. Cause: 1) Excess noise reduction 2) Safe headroom 3) Captions 4) WAV master",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "repair_lab_7",
            "expected": 1,
            "hint": "Over-reduction creates artifacts."
          }
        ]
      },
      {
        "label": "COMPUTED — A repair reduces noise by 6 dB from -42 dB to what level? Enter dB.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "repair_lab_8",
            "expected": -48,
            "hint": "-42 − 6 = -48."
          }
        ]
      },
      {
        "label": "Wind rumble is reduced by: 1) High-pass filter 2) Low-pass only 3) Limiter ceiling 4) File naming",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "repair_lab_9",
            "expected": 1,
            "hint": "High-pass filters reduce rumble."
          }
        ]
      },
      {
        "label": "COMPUTED — A click lasts 5 ms. At 48 kHz, about how many samples is that?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "repair_lab_10",
            "expected": 240,
            "hint": "0.005 × 48000 = 240."
          }
        ]
      },
      {
        "label": "Severe clipping throughout speech needs: 1) Re-recording 2) More gain 3) MP3 only 4) Captions removed",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "repair_lab_11",
            "expected": 1,
            "hint": "Severe clipping loses information."
          }
        ]
      },
      {
        "label": "Repair order should end with: 1) Loudness and peak check 2) Deleting masters 3) Raising noise 4) Removing transcripts",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "repair_lab_12",
            "expected": 1,
            "hint": "Finish with delivery checks."
          }
        ]
      }
    ]
  },
  {
    "id": "encoder-lab",
    "title": "Media Encoder Delivery Lab",
    "introHtml": "<p><strong>Case — one master, three deliveries.</strong> Encode web, vertical, and archive files in Media Encoder.</p>",
    "taskHtml": "<p><strong>Hands-on first.</strong> Open Adobe Media Encoder, queue one source with web, vertical, and archive outputs, encode them, play each file, and self-check format, duration, loudness, captions, and file names. The app cannot grade the encodes; these rows check export decisions.</p><p>Enter the number of the correct option or the computed value.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "RENDER DECISION — Before encoding, check: 1) Preset and output path 2) Microphone angle 3) Caption font only 4) Track color",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "encoder_lab_1",
            "expected": 1,
            "hint": "Preset and path control delivery."
          }
        ]
      },
      {
        "label": "COMPUTED — A 30-second file at 8 Mbps is about how many MB?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "encoder_lab_2",
            "expected": 30,
            "hint": "8 × 30 ÷ 8 = 30 MB."
          }
        ]
      },
      {
        "label": "COMPUTED — A 1920×1080 video has aspect ratio width ÷ height. Enter rounded to two decimals.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "encoder_lab_3",
            "expected": 1.78,
            "hint": "1920 ÷ 1080 ≈ 1.78."
          }
        ]
      },
      {
        "label": "A huge file gains little quality. Likely excessive: 1) Bitrate 2) Captions 3) Headroom 4) Transcript",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "encoder_lab_4",
            "expected": 1,
            "hint": "Excess bitrate grows files."
          }
        ]
      },
      {
        "label": "COMPUTED — At 16 Mbps for 45 seconds, file size in MB is about:",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "encoder_lab_5",
            "expected": 90,
            "hint": "16 × 45 ÷ 8 = 90 MB."
          }
        ]
      },
      {
        "label": "Repeated exports stay consistent with: 1) Custom preset 2) Random settings 3) Deleted masters 4) Louder peaks",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "encoder_lab_6",
            "expected": 1,
            "hint": "Presets enforce consistency."
          }
        ]
      },
      {
        "label": "COMPUTED — A vertical 1080×1920 frame has how many megapixels? Round to one decimal.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "encoder_lab_7",
            "expected": 2.1,
            "hint": "1080 × 1920 = 2,073,600 ≈ 2.1 MP."
          }
        ]
      },
      {
        "label": "Encoded file has no audio. Catch it by: 1) Playback QC 2) Preset name 3) Track label 4) File size only",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "encoder_lab_8",
            "expected": 1,
            "hint": "Playback verifies deliverables."
          }
        ]
      },
      {
        "label": "COMPUTED — A 12-second encode at 20 Mbps is about how many MB?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "encoder_lab_9",
            "expected": 30,
            "hint": "20 × 12 ÷ 8 = 30 MB."
          }
        ]
      },
      {
        "label": "Archive needs future quality. Keep: 1) Archive master 2) Only web MP4 3) Screenshot 4) Deleted session",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "encoder_lab_10",
            "expected": 1,
            "hint": "Masters protect future use."
          }
        ]
      },
      {
        "label": "COMPUTED — At 24 fps, 240 frames equal how many seconds?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "encoder_lab_11",
            "expected": 10,
            "hint": "240 ÷ 24 = 10."
          }
        ]
      },
      {
        "label": "Final delivery should include: 1) Encoded file plus captions when speech exists 2) No playback check 3) Wrong version name 4) Clipped audio",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "encoder_lab_12",
            "expected": 1,
            "hint": "Accessible delivery includes captions for speech."
          }
        ]
      }
    ]
  }
];
