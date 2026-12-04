// ado102 — Scenario labs.
// Each row is checked on a single numeric input in column 1: an option number or a computed value.
// Lab task text includes hands-on Adobe app steps; the app cannot grade creative files.
module.exports = [
  {
    "id": "retouch-brief-lab",
    "title": "Retouch to a Client Brief Lab",
    "introHtml": "<p><strong>Client brief.</strong> Café owner portrait for website: remove three temporary blemishes, keep freckles/smile lines, brighten slightly, deliver web JPEG plus layered PSD. Photo 6000×4000.</p>",
    "taskHtml": "<p><strong>Hands-on first.</strong> Open Adobe Photoshop, copy the photo into Work, duplicate Background, retouch per decisions below, save PSD master, export 1200px JPEG. Self-check: texture preserved, permanent features kept, JPEG opens. This app cannot grade your photo file.</p><p>Enter the option number or computed value for each row.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "SAFETY CALL — First step: 1) Retouch original directly 2) Copy to Originals, work on copy, duplicate Background 3) Delete original 4) Flatten",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rb_safety",
            "expected": 2,
            "hint": "Protect originals and work non-destructively."
          }
        ]
      },
      {
        "label": "Small cheek blemish tool: 1) Eraser 2) Spot Healing Brush blending surroundings 3) Crop 4) Type",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rb_tool",
            "expected": 2,
            "hint": "Spot Healing blends small blemish repairs."
          }
        ]
      },
      {
        "label": "Freckles/smile lines: 1) Remove all 2) Keep; remove temporary blemishes only 3) Blur face 4) Paint over",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rb_keep",
            "expected": 2,
            "hint": "Preserve identity and texture."
          }
        ]
      },
      {
        "label": "Correct order: 1) Export, retouch, lighten 2) Retouch duplicate, adjustment layer, check brief, export 3) Flatten, retouch 4) Export JPEG, retouch JPEG",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rb_order",
            "expected": 2,
            "hint": "Retouch, adjust, check, export last."
          }
        ]
      },
      {
        "label": "Slightly dark photo safe fix: 1) Image Adjustments baked 2) Brightness adjustment layer editable/maskable 3) JPEG quality 100 4) Max saturation",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rb_light",
            "expected": 2,
            "hint": "Adjustment layers stay reversible."
          }
        ]
      },
      {
        "label": "Website export: 1) JPEG sRGB 1200px quality 70-80 2) Full TIFF 3) Full PNG 4) PSD for browser",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rb_export",
            "expected": 1,
            "hint": "Web needs sized sRGB JPEG."
          }
        ]
      },
      {
        "label": "COMPUTED — Print 4 inches at 300 PPI. Enter pixels wide.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rb_print",
            "expected": 1200,
            "hint": "4 × 300 = 1200."
          }
        ]
      },
      {
        "label": "COMPUTED — 1200px from 6000px. Enter percent.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rb_pct",
            "expected": 20,
            "hint": "1200/6000 = 20 percent."
          }
        ]
      },
      {
        "label": "Skin looks plastic. Call: 1) Blur more 2) Lower retouch opacity/restore texture 3) Sharpen heavily 4) Flatten",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rb_plastic",
            "expected": 2,
            "hint": "Texture preservation signals realism."
          }
        ]
      },
      {
        "label": "COMPUTED — Layers: Background + Retouch + Adjustment + Text. Enter layer count.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rb_layers",
            "expected": 4,
            "hint": "Four layers listed."
          }
        ]
      },
      {
        "label": "Clone repetition visible. Fix: 1) Same sample more 2) Vary sample points, moderate opacity 3) Erase layer 4) Crop",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rb_clone",
            "expected": 2,
            "hint": "Varied samples break repetition."
          }
        ]
      },
      {
        "label": "COMPUTED — Deliver PSD + JPEG + source log. Enter deliverable count.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rb_deliver",
            "expected": 3,
            "hint": "Three deliverables."
          }
        ]
      }
    ]
  },
  {
    "id": "layers-masks-lab",
    "title": "Layers & Masks Lab",
    "introHtml": "<p><strong>Case — brighten subject, spare background.</strong> A portrait needs subject-only brightening with reversible masks.</p>",
    "taskHtml": "<p><strong>Hands-on first.</strong> Open Adobe Photoshop, add adjustment layer with mask, paint subject-only brightening, save PSD, export JPEG. Self-check: background unchanged, edges halo-free. This app cannot grade your file.</p><p>Enter the option number or computed value for each row.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "NON-DESTRUCTIVE CALL — Hide part of layer reversibly with: 1) Eraser 2) Layer mask (black hides) 3) Flatten 4) Delete layer",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lm_mask",
            "expected": 2,
            "hint": "Masks hide without deleting."
          }
        ]
      },
      {
        "label": "On mask, white paint: 1) Hides 2) Reveals 3) Deletes 4) Selects",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lm_white",
            "expected": 2,
            "hint": "White reveals on masks."
          }
        ]
      },
      {
        "label": "COMPUTED — Opacity 100 to 70. Enter reduction in percentage points.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lm_opacity",
            "expected": 30,
            "hint": "100 − 70 = 30 points."
          }
        ]
      },
      {
        "label": "Adjustment baked via Image menu differs because it: 1) Stays editable 2) Alters pixels destructively 3) Adds mask 4) Preserves Smart Objects",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lm_baked",
            "expected": 2,
            "hint": "Direct adjustments bake pixels."
          }
        ]
      },
      {
        "label": "COMPUTED — Feather 2px on 1000px edge: enter feather pixels.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lm_feather",
            "expected": 2,
            "hint": "Feather stated as 2 pixels."
          }
        ]
      },
      {
        "label": "Painting layer instead of mask causes: 1) Reversible hiding 2) Pixel damage 3) Better edges 4) Auto selection",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lm_target",
            "expected": 2,
            "hint": "Active thumbnail matters."
          }
        ]
      },
      {
        "label": "Multiply mode: 1) Lightens 2) Darkens 3) Crops 4) Types",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lm_multiply",
            "expected": 2,
            "hint": "Multiply darkens."
          }
        ]
      },
      {
        "label": "COMPUTED — Stack Background, Retouch, Color group(2 layers), Text. Enter total layers counting group contents.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lm_stack",
            "expected": 5,
            "hint": "1+1+2+1 = 5."
          }
        ]
      },
      {
        "label": "Halo at mask edge. Fix: 1) Stronger adjustment 2) Feather/contract mask, reduce intensity 3) Flatten 4) JPEG save",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lm_halo",
            "expected": 2,
            "hint": "Edge tuning fixes halos."
          }
        ]
      },
      {
        "label": "COMPUTED — Mask gray 50% visibility: enter percent visible.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lm_gray",
            "expected": 50,
            "hint": "50% gray is half visible."
          }
        ]
      },
      {
        "label": "Smart Object before scaling preserves: 1) JPEG artifacts 2) Source pixels through transforms 3) Bleed 4) Licenses",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lm_smart",
            "expected": 2,
            "hint": "Source data survives scaling."
          }
        ]
      },
      {
        "label": "COMPUTED — Before/after toggle checks: 3 layers × 2 states. Enter checks.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lm_checks",
            "expected": 6,
            "hint": "3 × 2 = 6."
          }
        ]
      }
    ]
  },
  {
    "id": "crop-export-lab",
    "title": "Crop & Export Lab",
    "introHtml": "<p><strong>Case — one photo, three destinations.</strong> Print, web, and square social crops from one master without upscaling damage.</p>",
    "taskHtml": "<p><strong>Hands-on first.</strong> Open Adobe Photoshop, crop non-destructively, export print/web/square copies, inspect each at final size. Self-check: masters preserved, math recorded. This app cannot grade exports.</p><p>Enter the option number or computed value for each row.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "NON-DESTRUCTIVE CALL — Crop setting to keep pixels recoverable: 1) Delete Cropped Pixels on 2) Delete Cropped Pixels off 3) Flatten first 4) JPEG master",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ce_crop",
            "expected": 2,
            "hint": "Off preserves cropped pixels."
          }
        ]
      },
      {
        "label": "COMPUTED — 8 inches at 300 PPI. Enter pixels.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ce_8in",
            "expected": 2400,
            "hint": "8 × 300 = 2400."
          }
        ]
      },
      {
        "label": "Upscaling small export for print causes: 1) Sharpness 2) Softness from invented pixels 3) Vector quality 4) Smaller files",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ce_upscale",
            "expected": 2,
            "hint": "Missing detail cannot be created."
          }
        ]
      },
      {
        "label": "COMPUTED — Square crop from 4000px height. Enter square width pixels.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ce_square",
            "expected": 4000,
            "hint": "Square width equals height 4000."
          }
        ]
      },
      {
        "label": "Canvas Size vs Image Size: Canvas Size: 1) Scales photo 2) Changes area without scaling photo 3) Deletes layers 4) Sets profile",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ce_canvas",
            "expected": 2,
            "hint": "Area changes, photo pixels stay."
          }
        ]
      },
      {
        "label": "COMPUTED — 3000px to 1080px. Enter percent remaining (integer part).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ce_pct",
            "expected": 36,
            "hint": "1080/3000×100 = 36."
          }
        ]
      },
      {
        "label": "Crooked horizon fix: 1) Saturation 2) Straighten along true horizontal 3) Flatten 4) Rename",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ce_horizon",
            "expected": 2,
            "hint": "Straighten levels scenes."
          }
        ]
      },
      {
        "label": "COMPUTED — Exports: print PDF, web JPEG, square PNG, master PSD. Enter count.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ce_count",
            "expected": 4,
            "hint": "Four files."
          }
        ]
      },
      {
        "label": "Sharpening belongs: 1) Before editing 2) After resizing exported copies 3) Repeatedly on masters 4) Inside JPEG repeatedly",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ce_sharpen",
            "expected": 2,
            "hint": "Final size governs sharpening."
          }
        ]
      },
      {
        "label": "COMPUTED — Print 5×7 at 300 PPI. Enter width pixels (5×300).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ce_5x7",
            "expected": 1500,
            "hint": "5 × 300 = 1500."
          }
        ]
      },
      {
        "label": "Tangent edge awkwardly touching frame: 1) Keep 2) Add breathing room or decisive tighter crop 3) Sharpen 4) Flatten",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ce_tangent",
            "expected": 2,
            "hint": "Space resolves tangents."
          }
        ]
      },
      {
        "label": "COMPUTED — Master 6000px, print needs 2400px. Enter pixels discarded in print copy (6000−2400).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ce_discard",
            "expected": 3600,
            "hint": "6000 − 2400 = 3600."
          }
        ]
      }
    ]
  }
];
