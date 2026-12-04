// ado103 — Scenario labs.
// Each row is checked on a single numeric input in column 1: an option number or a computed value.
// Lab task text includes hands-on Adobe app steps; the app cannot grade creative files.
module.exports = [
  {
    "id": "advanced-cutout-lab",
    "title": "Advanced Cutout Lab",
    "introHtml": "<p><strong>Case — hair cutout for new background.</strong> Portrait hair must survive light and dark backgrounds without halos.</p>",
    "taskHtml": "<p><strong>Hands-on first.</strong> Open Adobe Photoshop, refine hair in Select and Mask to layer mask, composite over light/dark grounds, save PSD, export JPEG. Self-check: strands preserved, fringes gone. This app cannot grade cutouts.</p><p>Enter the option number or computed value for each row.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "NON-DESTRUCTIVE CALL — Refined selection output: 1) Destructive cutout 2) Layer mask preserving pixels 3) Flatten 4) Erase background",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ac_mask",
            "expected": 2,
            "hint": "Masks keep refinement reversible."
          }
        ]
      },
      {
        "label": "Hair hard selections fail because strands are: 1) Opaque blocks 2) Fine/semi-transparent mixing with background 3) Vector 4) Always dark",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ac_hair",
            "expected": 2,
            "hint": "Transparency defeats hard edges."
          }
        ]
      },
      {
        "label": "COMPUTED — Radius test values 1,2,3 px. Enter middle value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ac_radius",
            "expected": 2,
            "hint": "Middle of 1,2,3 is 2."
          }
        ]
      },
      {
        "label": "Fringe fix: 1) Expand selection 2) Shift Edge inward/Decontaminate on copy 3) Saturate 4) Flatten",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ac_fringe",
            "expected": 2,
            "hint": "Inward shift cuts contamination."
          }
        ]
      },
      {
        "label": "COMPUTED — Test backgrounds light+dark+original. Enter background count.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ac_bg",
            "expected": 3,
            "hint": "Three backgrounds."
          }
        ]
      },
      {
        "label": "Channel selection helps when channel offers: 1) Matching colors 2) Strong subject-background contrast 3) Text 4) Bleed",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ac_channel",
            "expected": 2,
            "hint": "Contrast drives channel masks."
          }
        ]
      },
      {
        "label": "Over-refined helmet hair fix: 1) Smooth more 2) Restore strand variation/flyaways selectively 3) Blur 4) Crop",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ac_helmet",
            "expected": 2,
            "hint": "Irregularity signals photography."
          }
        ]
      },
      {
        "label": "COMPUTED — Flyaways kept 12 of 20. Enter removed count.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ac_fly",
            "expected": 8,
            "hint": "20 − 12 = 8."
          }
        ]
      },
      {
        "label": "Edge judged only on original background misleads because new backgrounds: 1) Sharpen hair 2) Reveal fringes original hid 3) Delete masks 4) Set PPI",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ac_judge",
            "expected": 2,
            "hint": "Contrast reveals contamination."
          }
        ]
      },
      {
        "label": "COMPUTED — Mask feather 1px at 2000px width. Enter feather pixels.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ac_feather",
            "expected": 1,
            "hint": "Feather stated 1 pixel."
          }
        ]
      },
      {
        "label": "Busy background limits hair recovery because: 1) Masks expire 2) Strand/background contrast insufficient 3) Channels vanish 4) Exports fail",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ac_busy",
            "expected": 2,
            "hint": "Contrast limits refinement."
          }
        ]
      },
      {
        "label": "COMPUTED — Versions v01,v02,v03 plus master. Enter file count.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ac_files",
            "expected": 4,
            "hint": "Four files."
          }
        ]
      }
    ]
  },
  {
    "id": "retouch-grade-lab",
    "title": "Retouch & Grade Lab",
    "introHtml": "<p><strong>Case — editorial portrait.</strong> Correct, retouch with texture, grade warm highlights/cool shadows, protect skin.</p>",
    "taskHtml": "<p><strong>Hands-on first.</strong> Open Adobe Photoshop, stage corrections/retouch/grade on layers, save PSD, export graded JPEG. Self-check: pores survive, skin natural, set-matched. This app cannot grade retouching.</p><p>Enter the option number or computed value for each row.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "BRIEF CALL — Retouching intensity governed by: 1) Taste alone 2) Written brief: temporary vs permanent features 3) Filter defaults 4) File size",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rg_brief",
            "expected": 2,
            "hint": "Briefs define permitted polish."
          }
        ]
      },
      {
        "label": "Correct order: 1) Sharpen, cleanup, color 2) Global color, cleanup, skin, dodge/burn, sharpen 3) Grade, correct 4) Flatten, retouch",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rg_order",
            "expected": 2,
            "hint": "Ordered workflow prevents rework."
          }
        ]
      },
      {
        "label": "COMPUTED — DodgeBurn opacity 100→60. Enter reduction points.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rg_opacity",
            "expected": 40,
            "hint": "100 − 60 = 40."
          }
        ]
      },
      {
        "label": "Plastic skin fix: 1) Blur more 2) Restore texture/lower retouch opacity 3) Saturate 4) Crop",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rg_plastic",
            "expected": 2,
            "hint": "Texture signals realism."
          }
        ]
      },
      {
        "label": "Grading before correction fails because casts: 1) Vanish 2) Bake into style preventing matching 3) License work 4) Set PPI",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rg_grade",
            "expected": 2,
            "hint": "Truthful base enables consistency."
          }
        ]
      },
      {
        "label": "COMPUTED — Grade layers: Warm, Cool, SkinProtect. Enter count.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rg_layers",
            "expected": 3,
            "hint": "Three grade layers."
          }
        ]
      },
      {
        "label": "Split toning tints: 1) All identically 2) Shadows/highlights differently 3) Text only 4) Masks only",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rg_split",
            "expected": 2,
            "hint": "Tonal ranges diverge."
          }
        ]
      },
      {
        "label": "COMPUTED — Set of 4 photos, 1 corrected. Enter remaining to match.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rg_set",
            "expected": 3,
            "hint": "4 − 1 = 3."
          }
        ]
      },
      {
        "label": "Frequency separation splits: 1) Groups 2) Tone/color from texture/detail 3) Exports 4) Channels",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rg_freq",
            "expected": 2,
            "hint": "Frequencies separate information."
          }
        ]
      },
      {
        "label": "COMPUTED — Vibrance +20, Saturation 0. Enter saturation value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rg_sat",
            "expected": 0,
            "hint": "Saturation stays 0."
          }
        ]
      },
      {
        "label": "Teeth whitening target: 1) Glowing white 2) Natural off-white slightly brighter 3) Blue white 4) Invisible",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rg_teeth",
            "expected": 2,
            "hint": "Natural tones stay believable."
          }
        ]
      },
      {
        "label": "COMPUTED — Before/after checks 5 stages ×2. Enter checks.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rg_checks",
            "expected": 10,
            "hint": "5 × 2 = 10."
          }
        ]
      }
    ]
  },
  {
    "id": "composite-delivery-lab",
    "title": "Composite & Delivery Lab",
    "introHtml": "<p><strong>Case — seamless composite design piece.</strong> Subject, sky, shadows, grade, poster type, print delivery must share one logic.</p>",
    "taskHtml": "<p><strong>Hands-on first.</strong> Open Adobe Photoshop, finalize composite PSD, export print PDF + web JPEG + mockup preview, write source log. Self-check: light/shadow/perspective unified, proofs pass. This app cannot grade design pieces.</p><p>Enter the option number or computed value for each row.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "RIGHTS CALL — Composite source photos: 1) Any downloads 2) Owned/licensed only with source log 3) Cropped to legalize 4) Filtered to legalize",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cd_rights",
            "expected": 2,
            "hint": "Licensing governs composite sources."
          }
        ]
      },
      {
        "label": "Floating subject missing: 1) Text 2) Contact shadows grounding subject 3) Layers 4) Exports",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cd_shadow",
            "expected": 2,
            "hint": "Contact shadows imply weight."
          }
        ]
      },
      {
        "label": "COMPUTED — Print 10 inches at 300 PPI. Enter pixels.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cd_print",
            "expected": 3000,
            "hint": "10 × 300 = 3000."
          }
        ]
      },
      {
        "label": "Opposite light directions: 1) Blend harder 2) Choose compatible sources/relight modestly 3) Sharpen 4) Flatten",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cd_light",
            "expected": 2,
            "hint": "Light logic must unify."
          }
        ]
      },
      {
        "label": "COMPUTED — Web 1500px from 3000px. Enter percent.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cd_pct",
            "expected": 50,
            "hint": "1500/3000 = 50 percent."
          }
        ]
      },
      {
        "label": "Perspective mismatch fix by blending alone: 1) Works 2) Fails; geometry must align 3) Licenses 4) Exports",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cd_persp",
            "expected": 2,
            "hint": "Camera angles must agree."
          }
        ]
      },
      {
        "label": "Soft-proof gamut warnings require: 1) Ignore 2) Adjust colors toward printable alternatives 3) Saturate 4) Crop",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cd_gamut",
            "expected": 2,
            "hint": "Out-of-gamut hues shift in ink."
          }
        ]
      },
      {
        "label": "COMPUTED — Package: PSD, PDF, JPEG, mockup, log. Enter count.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cd_package",
            "expected": 5,
            "hint": "Five items."
          }
        ]
      },
      {
        "label": "Mockup sent to printer: 1) Correct 2) Wrong; send flat production file 3) Larger mockup 4) JPEG mockup",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cd_mockup",
            "expected": 2,
            "hint": "Production needs undistorted art."
          }
        ]
      },
      {
        "label": "COMPUTED — Shadow softness steps 2,4,6. Enter largest.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cd_soft",
            "expected": 6,
            "hint": "Largest is 6."
          }
        ]
      },
      {
        "label": "Grayscale check reveals: 1) Licenses 2) Value mismatches 3) Fonts 4) Bleed",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cd_gray",
            "expected": 2,
            "hint": "Values clarify in grayscale."
          }
        ]
      },
      {
        "label": "COMPUTED — Approvals: v02 approved of v01-v03. Enter approved version number.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cd_version",
            "expected": 2,
            "hint": "Version 2 approved."
          }
        ]
      }
    ]
  }
];
