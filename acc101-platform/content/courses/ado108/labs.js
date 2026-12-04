// ado108 — scenario labs
module.exports = [
  {
    "id": "color-match-qc-lab",
    "title": "Lab 1: Color Match and Scopes QC",
    "introHtml": "<p>A three-camera scene arrives mismatched. First, in Premiere Pro, correct and match the shots with scopes open and export matched-qc.mp4 plus proof frames. Then answer each decision point.</p>",
    "taskHtml": "<p>In Premiere Pro: grade the hero shot, match the rest in Comparison View, verify with waveform/parade/vectorscope, export proof frames. Then choose the best call per row. Passing is 70%.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "Before grading, the first QC decision is: 1) Pick a LUT 2) Verify sequence color settings and open scopes 3) Add saturation 4) Export",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "color-match-qc-lab_1",
            "expected": 2,
            "hint": "Scopes and settings precede creative moves."
          }
        ]
      },
      {
        "label": "RGB Parade shows blue channel high on a white shirt. Diagnosis? 1) Overexposure 2) Blue color cast; warm white balance 3) Clipping 4) Good balance",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "color-match-qc-lab_2",
            "expected": 2,
            "hint": "Channel imbalance on neutrals names the cast."
          }
        ]
      },
      {
        "label": "Waveform highlights clip at 100 across faces. Fix? 1) More contrast 2) Lower exposure/highlights to hold detail 3) Add LUT 4) Raise saturation",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "color-match-qc-lab_3",
            "expected": 2,
            "hint": "Clipping crushes detail; pull highlights down."
          }
        ]
      },
      {
        "label": "Skin sits off the vectorscope skin-tone line toward green. Fix? 1) Saturation up 2) Adjust tint/temperature toward magenta until skin lands on line 3) Blur faces 4) Vignette",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "color-match-qc-lab_4",
            "expected": 2,
            "hint": "Tint corrections move skin hue to the line."
          }
        ]
      },
      {
        "label": "Shot 2 waveform sits 10 IRE below hero shot. Match step? 1) Saturation 2) Raise exposure to align waveforms first 3) Add grain 4) Crop",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "color-match-qc-lab_5",
            "expected": 2,
            "hint": "Exposure matching precedes color matching."
          }
        ]
      },
      {
        "label": "Pasted hero grade makes shot 3 too warm. Call? 1) Ship it 2) Refine per-shot: cool temperature to match hero 3) Remove grade 4) Add LUT",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "color-match-qc-lab_6",
            "expected": 2,
            "hint": "Paste starts; refinement finishes."
          }
        ]
      },
      {
        "label": "A red sign oversaturates while skin is perfect. Tool? 1) Global saturation down 2) HSL Secondary on the sign only 3) Exposure down 4) Vignette",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "color-match-qc-lab_7",
            "expected": 2,
            "hint": "Secondaries fix local color without touching skin."
          }
        ]
      },
      {
        "label": "HSL mask includes part of a face. Next step? 1) Adjust anyway 2) Refine selection (range/denoise) to exclude skin first 3) Export 4) Add blur",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "color-match-qc-lab_8",
            "expected": 2,
            "hint": "Mask-check before adjusting."
          }
        ]
      },
      {
        "label": "Look LUT crushes shadows at 100% intensity. Fix? 1) More contrast 2) Blend intensity down and re-check waveform blacks 3) Raise exposure globally 4) Remove correction",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "color-match-qc-lab_9",
            "expected": 2,
            "hint": "Intensity blending protects shadow detail."
          }
        ]
      },
      {
        "label": "Client approves grades from compressed previews and complains later. Prevention? 1) Faster exports 2) Full-quality proof frames for approval 3) More LUTs 4) Phone checks only",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "color-match-qc-lab_10",
            "expected": 2,
            "hint": "Proof frames prevent approval surprises."
          }
        ]
      },
      {
        "label": "Two cameras differ in base color. First step? 1) Creative LUT 2) Camera matching toward a common base, then grade 3) Saturation 4) Crop",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "color-match-qc-lab_11",
            "expected": 2,
            "hint": "Common base precedes creative grading."
          }
        ]
      },
      {
        "label": "Final color verification before export: 1) Eye check on bright laptop 2) Scope check: neutrals balanced, skin on line, no clipping 3) File size 4) Bin order",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "color-match-qc-lab_12",
            "expected": 2,
            "hint": "Scopes give calibration-independent proof."
          }
        ]
      }
    ]
  },
  {
    "id": "loudness-master-lab",
    "title": "Lab 2: Loudness Master to Spec",
    "introHtml": "<p>One mix must ship to streaming (−14 LUFS) and broadcast (−23 LUFS). First, in Premiere Pro, measure and master both versions and write loudness-report.txt. Then answer each decision point; computed rows test LUFS math.</p>",
    "taskHtml": "<p>In Premiere Pro: measure integrated loudness/true peak/LRA, master both targets, export both files, document measurements. Then choose the best call per row. Passing is 70%.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "Before mastering, first step: 1) Limit hard 2) Measure the full program's integrated loudness and true peak 3) Raise gain 4) Export",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "loudness-master-lab_1",
            "expected": 2,
            "hint": "Measurement precedes mastering decisions."
          }
        ]
      },
      {
        "label": "Mix measures −20 LUFS; streaming target −14 LUFS. Gain needed ≈ 1) +2 dB 2) +6 dB 3) +14 dB 4) −6 dB",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "loudness-master-lab_2",
            "expected": 2,
            "hint": "−14 − (−20) = +6 dB."
          }
        ]
      },
      {
        "label": "Same mix to broadcast −23 LUFS needs ≈ 1) +3 dB 2) −3 dB 3) −9 dB 4) +9 dB",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "loudness-master-lab_3",
            "expected": 2,
            "hint": "−23 − (−20) = −3 dB."
          }
        ]
      },
      {
        "label": "True peak measures −0.2 dBTP; ceiling −1 dBTP. Fix? 1) Ignore 2) True-peak limiter / lower gain to ≤ −1 dBTP 3) More compression only 4) Export anyway",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "loudness-master-lab_4",
            "expected": 2,
            "hint": "Ceilings catch intersample peaks."
          }
        ]
      },
      {
        "label": "Dialogue buried under music at target loudness. Fix? 1) Raise everything 2) Duck/EQ-carve music; loudness alone does not fix masking 3) Limit harder 4) Mute music",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "loudness-master-lab_5",
            "expected": 2,
            "hint": "Masking is a balance problem, not loudness."
          }
        ]
      },
      {
        "label": "LRA measures 28 LU for broadcast (spec ≤20). Approach? 1) More peaks 2) Gentle compression to narrow range 3) Silence edits 4) Raise gain",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "loudness-master-lab_6",
            "expected": 2,
            "hint": "Compression narrows loudness range."
          }
        ]
      },
      {
        "label": "Measuring loudness on the first 10 seconds gives: 1) Integrated value 2) Short-term indication only; integrated needs full program 3) True peak 4) LRA",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "loudness-master-lab_7",
            "expected": 2,
            "hint": "Integrated spans the whole program."
          }
        ]
      },
      {
        "label": "Platform normalizes your −10 LUFS upload to −14. Result? 1) Rejection 2) Turned down 4 dB; peaks may still clip-check 3) Boosted 4) Muted",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "loudness-master-lab_8",
            "expected": 2,
            "hint": "Normalization adjusts playback gain."
          }
        ]
      },
      {
        "label": "Compression pumping on dialogue. Fix? 1) Faster attack 2) Gentler ratio/settings; balance first, compress second 3) More limiting 4) Raise music",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "loudness-master-lab_9",
            "expected": 2,
            "hint": "Gentle compression avoids artifacts."
          }
        ]
      },
      {
        "label": "After a last-minute music swap, loudness must be: 1) Assumed same 2) Re-measured; any audio change invalidates prior values 3) Ignored 4) Estimated",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "loudness-master-lab_10",
            "expected": 2,
            "hint": "Audio changes require re-measurement."
          }
        ]
      },
      {
        "label": "Loudness report must include: 1) Adjectives 2) Integrated LUFS, true peak, LRA per file 3) File names only 4) Waveforms",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "loudness-master-lab_11",
            "expected": 2,
            "hint": "Measurements prove compliance."
          }
        ]
      },
      {
        "label": "Final verification happens on: 1) Timeline 2) Exported files (encoding can shift peaks) 3) Previews 4) Proxies",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "loudness-master-lab_12",
            "expected": 2,
            "hint": "Measure shipped files."
          }
        ]
      }
    ]
  },
  {
    "id": "delivery-qc-lab",
    "title": "Lab 3: Broadcast/Streaming Delivery QC",
    "introHtml": "<p>A delivery package faces rejection risks: wrong loudness, caption breaks, black frames. First, run structured QC in Premiere Pro on your package, fix failures from the master, and finalize qc-report.txt. Then answer each decision point.</p>",
    "taskHtml": "<p>In Premiere Pro: run picture/audio/captions/specs passes, fix from master, version the delivery, document measurements. Then choose the best call per row. Passing is 70%.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "First QC decision before passes begin: 1) Export again 2) Confirm the current spec sheet version 3) Rename files 4) Clear cache",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "delivery-qc-lab_1",
            "expected": 2,
            "hint": "Specs evolve; verify the governing sheet first."
          }
        ]
      },
      {
        "label": "File size check: 90 s at 16 Mbps ≈ 1) 90 MB 2) 180 MB 3) 360 MB 4) 16 MB",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "delivery-qc-lab_2",
            "expected": 2,
            "hint": "16 × 90 ÷ 8 = 180 MB."
          }
        ]
      },
      {
        "label": "Black frames appear at 0:32. Likely cause? 1) Codec 2) Timeline gap; ripple-close and re-export 3) Captions 4) Loudness",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "delivery-qc-lab_3",
            "expected": 2,
            "hint": "Gaps render black."
          }
        ]
      },
      {
        "label": "Captions drift 2 s late after a trim. Fix? 1) Ship it 2) Re-sync captions after picture change; re-QC 3) Delete captions 4) Speed audio",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "delivery-qc-lab_4",
            "expected": 2,
            "hint": "Picture changes invalidate caption timing."
          }
        ]
      },
      {
        "label": "Sync check protocol for a 20-minute program: 1) Head only 2) Head, middle, tail documented in frames 3) Tail only 4) None",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "delivery-qc-lab_5",
            "expected": 2,
            "hint": "Three-point checks reveal drift."
          }
        ]
      },
      {
        "label": "Broadcast file measures −19 LUFS (spec −23 ±0.5). Call? 1) Pass 2) Fail: re-master −4 dB and re-measure 3) Close enough 4) Raise peaks",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "delivery-qc-lab_6",
            "expected": 2,
            "hint": "Out-of-tolerance fails spec."
          }
        ]
      },
      {
        "label": "Vertical crop cuts off faces. Fix? 1) Letterbox 2) Reframe shots for 9:16 with safe captions 3) Zoom out all 4) Ignore",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "delivery-qc-lab_7",
            "expected": 2,
            "hint": "Reframing adapts composition."
          }
        ]
      },
      {
        "label": "Fix applied by overwriting the delivered file. Problem? 1) None 2) Version traceability lost; increment version + change log 3) Faster 4) Smaller",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "delivery-qc-lab_8",
            "expected": 2,
            "hint": "Overwrites destroy approval proof."
          }
        ]
      },
      {
        "label": "Derivative needed after approval. Source? 1) Compressed delivery 2) ProRes master 3) Preview render 4) Social crop",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "delivery-qc-lab_9",
            "expected": 2,
            "hint": "Masters prevent generational loss."
          }
        ]
      },
      {
        "label": "Flashing strobe at 6 flashes/s in a graphic. Call? 1) Stylish 2) Fail: exceeds 3/s photosensitivity limit; redesign 3) Pass 4) Mute it",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "delivery-qc-lab_10",
            "expected": 2,
            "hint": "Safety limits are hard gates."
          }
        ]
      },
      {
        "label": "QC report says 'sounds good'. Defect? 1) None 2) No measured values; reports need numbers + pass/fail 3) Too short 4) Wrong font",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "delivery-qc-lab_11",
            "expected": 2,
            "hint": "Measurements prove compliance."
          }
        ]
      },
      {
        "label": "Delivery gate opens when: 1) Client is impatient 2) All-pass QC on the exact shipped files 3) Master exists 4) Captions exported",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "delivery-qc-lab_12",
            "expected": 2,
            "hint": "Shipped-file proof gates delivery."
          }
        ]
      }
    ]
  }
];
