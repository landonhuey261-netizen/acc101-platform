// ado104 — Scenario labs.
// Each row is checked on a single numeric input in column 1: an option number or a computed value.
// Lab task text includes hands-on Adobe app steps; the app cannot grade creative files.
module.exports = [
  {
    "id": "logo-construction-lab",
    "title": "Logo Construction Lab",
    "introHtml": "<p><strong>Case — bakery logo from shapes.</strong> Build versatile mark surviving tiny, one-color, reversed uses.</p>",
    "taskHtml": "<p><strong>Hands-on first.</strong> Open Adobe Illustrator, build logo from shapes/Pathfinder, create versions across artboards, save AI, export logo-sheet.pdf. Self-check: black tiny reads, holes transparent. This app cannot grade logos.</p><p>Enter the option number or computed value for each row.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "BRIEF CALL — Logo concepts governed by: 1) Taste only 2) Brief: audience, competitors, uses, constraints 3) Defaults 4) File size",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lc_brief",
            "expected": 2,
            "hint": "Briefs govern logo choices."
          }
        ]
      },
      {
        "label": "Minus Front subtracts: 1) Back from front 2) Front from back 3) All 4) Text",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lc_minus",
            "expected": 2,
            "hint": "Front cuts back."
          }
        ]
      },
      {
        "label": "COMPUTED — Logo tested 16,32,64px. Enter smallest.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lc_small",
            "expected": 16,
            "hint": "Smallest is 16."
          }
        ]
      },
      {
        "label": "Painted background-color hole fails because true holes must: 1) Match one ground 2) Stay transparent any ground 3) Increase PPI 4) License",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lc_hole",
            "expected": 2,
            "hint": "Compound transparency travels."
          }
        ]
      },
      {
        "label": "COMPUTED — Versions color/black/white/one-color. Enter count.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lc_versions",
            "expected": 4,
            "hint": "Four versions."
          }
        ]
      },
      {
        "label": "Black-only test checks: 1) Cost 2) Shape versatility without color 3) Licenses 4) Bleed",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lc_black",
            "expected": 2,
            "hint": "Form must survive alone."
          }
        ]
      },
      {
        "label": "Slivers signal: 1) Perfect setup 2) Imprecise overlaps needing cleanup 3) Compound paths 4) Print readiness",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lc_sliver",
            "expected": 2,
            "hint": "Fragments reveal misalignment."
          }
        ]
      },
      {
        "label": "COMPUTED — Clear space = 1× logo height 20px. Enter clear space px.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lc_clear",
            "expected": 20,
            "hint": "1 × 20 = 20."
          }
        ]
      },
      {
        "label": "Font for logo must permit: 1) Reading 2) Commercial/logo use 3) Saving 4) Proofs",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lc_font",
            "expected": 2,
            "hint": "Logo rights are scoped."
          }
        ]
      },
      {
        "label": "COMPUTED — Anchors reduced 24→12. Enter percent reduction.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lc_anchors",
            "expected": 50,
            "hint": "12/24 = 50% reduction."
          }
        ]
      },
      {
        "label": "Trademark guarantee: 1) Designer guarantees 2) Legal searches determine registrability 3) Vectors guarantee 4) Clients ignore",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lc_trademark",
            "expected": 2,
            "hint": "Legal process governs rights."
          }
        ]
      },
      {
        "label": "COMPUTED — Package AI+PDF+SVG+PNG+guidelines. Enter count.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lc_package",
            "expected": 5,
            "hint": "Five items."
          }
        ]
      }
    ]
  },
  {
    "id": "icon-pattern-lab",
    "title": "Icon & Pattern Lab",
    "introHtml": "<p><strong>Case — icon set plus brand pattern.</strong> Four icons and seamless pattern must stay consistent and readable.</p>",
    "taskHtml": "<p><strong>Hands-on first.</strong> Open Adobe Illustrator, build icons on grid, create seamless pattern, save AI, export icons PNG + pattern preview. Self-check: 16px legibility, seamless tiling. This app cannot grade assets.</p><p>Enter the option number or computed value for each row.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "RIGHTS CALL — Pattern motifs from stock: 1) Use freely 2) Verify license and log source 3) Recolor to legalize 4) Expand to legalize",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ip_rights",
            "expected": 2,
            "hint": "Licenses govern asset use."
          }
        ]
      },
      {
        "label": "Icon silhouettes matter tiny because detail: 1) Prints better 2) Vanishes leaving shape 3) Increases PPI 4) Licenses",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ip_icon",
            "expected": 2,
            "hint": "Shape communicates small."
          }
        ]
      },
      {
        "label": "COMPUTED — Icon grid 24px with 2px padding each side. Enter live area width.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ip_live",
            "expected": 20,
            "hint": "24 − 4 = 20."
          }
        ]
      },
      {
        "label": "Seamless tiles require edge motifs: 1) Deleted 2) Duplicated opposite edges 3) Flattened 4) Licensed",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ip_tile",
            "expected": 2,
            "hint": "Continuity prevents breaks."
          }
        ]
      },
      {
        "label": "COMPUTED — Pattern repeats 5×4 tiles. Enter total tiles.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ip_tiles",
            "expected": 20,
            "hint": "5 × 4 = 20."
          }
        ]
      },
      {
        "label": "Symbol master edit updates: 1) One instance 2) All instances 3) Printers 4) Profiles",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ip_symbol",
            "expected": 2,
            "hint": "Central updates enforce consistency."
          }
        ]
      },
      {
        "label": "Busy pattern behind text needs: 1) More motifs 2) Solid overlay for contrast 3) Saturation 4) Flattening",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ip_text",
            "expected": 2,
            "hint": "Overlays restore readability."
          }
        ]
      },
      {
        "label": "COMPUTED — Stroke weights 2,2,2,3. Enter inconsistent weight.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ip_stroke",
            "expected": 3,
            "hint": "3 differs from 2s."
          }
        ]
      },
      {
        "label": "Moiré from fine repeats fix: 1) Sharpen 2) Adjust scale/simplify motifs 3) Flatten 4) Crop",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ip_moire",
            "expected": 2,
            "hint": "Scale governs interference."
          }
        ]
      },
      {
        "label": "COMPUTED — Icons 4 + pattern 1 + logo 1. Enter asset count.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ip_assets",
            "expected": 6,
            "hint": "4+1+1 = 6."
          }
        ]
      },
      {
        "label": "Obscure metaphors fail because users need: 1) Decoration 2) Instant function recognition 3) Gradients 4) Layers",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ip_meta",
            "expected": 2,
            "hint": "Usability demands clarity."
          }
        ]
      },
      {
        "label": "COMPUTED — Export scales 1x,2x,3x. Enter scale count.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ip_scales",
            "expected": 3,
            "hint": "Three scales."
          }
        ]
      }
    ]
  },
  {
    "id": "vector-delivery-lab",
    "title": "Vector Delivery Lab",
    "introHtml": "<p><strong>Case — logo/poster production package.</strong> Print PDF, web SVG, guidelines must preflight cleanly.</p>",
    "taskHtml": "<p><strong>Hands-on first.</strong> Open Adobe Illustrator, export print PDF + SVG/PNG, package files, preflight. Self-check: outlined production copy, live master, browser SVG test. This app cannot grade vector files.</p><p>Enter the option number or computed value for each row.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "NON-DESTRUCTIVE CALL — Outlining type happens on: 1) Sole master 2) Production copies; masters keep live type 3) Screenshots 4) Prints",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "vd_outline",
            "expected": 2,
            "hint": "Masters preserve editability."
          }
        ]
      },
      {
        "label": "SVG suits web icons because it: 1) Rasterizes 2) Scales crisply in browsers 3) Sets CMYK 4) Holds layers",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "vd_svg",
            "expected": 2,
            "hint": "Web vectors scale."
          }
        ]
      },
      {
        "label": "COMPUTED — Poster 17 inches at 300 PPI placed photo. Enter pixels tall.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "vd_pixels",
            "expected": 5100,
            "hint": "17 × 300 = 5100."
          }
        ]
      },
      {
        "label": "Low-res placed photo in vector file: 1) Sharpens 2) Remains soft 3) Converts paths 4) Licenses",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "vd_photo",
            "expected": 2,
            "hint": "Raster limits persist."
          }
        ]
      },
      {
        "label": "COMPUTED — PDF pages: guidelines 3 + logo sheet 1. Enter total.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "vd_pages",
            "expected": 4,
            "hint": "3 + 1 = 4."
          }
        ]
      },
      {
        "label": "Preflight catches: 1) Taste 2) Missing fonts/links, bleed, resolution 3) Trademarks 4) Alt style",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "vd_preflight",
            "expected": 2,
            "hint": "Technical readiness verified."
          }
        ]
      },
      {
        "label": "EPS suits: 1) All web 2) Legacy print when requested 3) Animation 4) Alt text",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "vd_eps",
            "expected": 2,
            "hint": "Requested legacy exchange."
          }
        ]
      },
      {
        "label": "COMPUTED — PNG scales 512,1024,2048. Enter largest.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "vd_png",
            "expected": 2048,
            "hint": "Largest is 2048."
          }
        ]
      },
      {
        "label": "Expanding strokes in production ensures: 1) Live editing 2) Consistent scaling geometry 3) Higher PPI 4) Licensing",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "vd_expand",
            "expected": 2,
            "hint": "Geometry freezes stroke behavior."
          }
        ]
      },
      {
        "label": "COMPUTED — Package AI,PDF,SVG,PNG,log,guidelines. Enter count.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "vd_package",
            "expected": 6,
            "hint": "Six items."
          }
        ]
      },
      {
        "label": "Browser SVG test catches: 1) Bleed 2) Rendering differences 3) Licenses 4) Backups",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "vd_browser",
            "expected": 2,
            "hint": "External verification reveals issues."
          }
        ]
      },
      {
        "label": "COMPUTED — Bleed 0.125×2 sides on 11in. Enter total width ×1000.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "vd_bleed",
            "expected": 11250,
            "hint": "11.25 in = 11250."
          }
        ]
      }
    ]
  }
];
