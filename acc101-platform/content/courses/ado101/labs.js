// ado101 — Scenario labs.
// Each row is checked on a single numeric input in column 1: an option number or a computed value.
// Lab task text includes hands-on Adobe app steps; the app cannot grade creative files.
module.exports = [
  {
    "id": "brief-brand-board-lab",
    "title": "Brief & Brand Board Lab",
    "introHtml": "<p><strong>Case — a bakery brand board.</strong> A neighborhood bakery needs a one-page brand board: logo idea, colors, type, and a sample layout. The audience is parents within five miles. Work decisions in order: brief first, hierarchy second, production last.</p>",
    "taskHtml": "<p><strong>Hands-on first.</strong> Open Adobe Photoshop, open your brandboard-working.psd (or create a 1920×1080 board), apply the decisions below, save the .psd, and export brandboard-lab.png. Self-check with the module rubrics: brief clarity, hierarchy, contrast, licensing, backup. This app cannot grade your PNG — the rows below check decisions only.</p><p>Enter the option number or computed value for each row.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "BRIEF CALL — Before designing, the brief must name: 1) Only favorite colors 2) Audience, message, format, and deadline 3) Software version 4) Printer brand",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bb_brief",
            "expected": 2,
            "hint": "Audience, message, format, and deadline govern every later choice."
          }
        ]
      },
      {
        "label": "COMPUTED — A print flyer is 8 inches wide at 300 PPI. Enter required pixels wide.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bb_pixels",
            "expected": 2400,
            "hint": "8 × 300 = 2400 pixels."
          }
        ]
      },
      {
        "label": "Headline and body text same size/weight. Fix first with: 1) More fonts 2) Contrast: enlarge/bolden headline 3) Smaller margins 4) JPEG export",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bb_contrast",
            "expected": 2,
            "hint": "Contrast creates hierarchy."
          }
        ]
      },
      {
        "label": "COMPUTED — Palette uses 60% main, 30% support, 10% accent. Enter accent percentage.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bb_accent",
            "expected": 10,
            "hint": "Accent is stated as 10 percent."
          }
        ]
      },
      {
        "label": "Body text light gray on white. Call: 1) Keep for elegance 2) Darken text/lighten ground for contrast 3) Add decoration 4) Shrink text",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bb_read",
            "expected": 2,
            "hint": "Readable contrast serves all viewers."
          }
        ]
      },
      {
        "label": "COMPUTED — Poster 11 inches tall at 300 PPI. Enter pixels tall.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bb_tall",
            "expected": 3300,
            "hint": "11 × 300 = 3300."
          }
        ]
      },
      {
        "label": "Downloaded font for bakery logo: 1) Use freely 2) Verify license permits commercial/logo use 3) Outline to legalize 4) Rename file",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bb_font",
            "expected": 2,
            "hint": "Licenses govern commercial use; outlining grants no rights."
          }
        ]
      },
      {
        "label": "COMPUTED — Rule-of-thirds grid 2 vertical × 2 horizontal lines. Enter intersections.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bb_thirds",
            "expected": 4,
            "hint": "2 × 2 = 4 intersections."
          }
        ]
      },
      {
        "label": "Logo file for banner scaling should be: 1) Small JPEG 2) Vector artwork 3) Screenshot 4) Phone photo",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bb_vector",
            "expected": 2,
            "hint": "Vectors scale without blur."
          }
        ]
      },
      {
        "label": "COMPUTED — Web version 1200px from 6000px master. Enter percent of master width.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bb_pct",
            "expected": 20,
            "hint": "1200/6000 = 20 percent."
          }
        ]
      },
      {
        "label": "Before delivery you must: 1) Delete versions 2) Back up masters and verify backup opens 3) Flatten masters 4) Skip proofing",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bb_backup",
            "expected": 2,
            "hint": "Verified backups protect delivery."
          }
        ]
      },
      {
        "label": "COMPUTED — Need 12 parts palette mixed 1:1 main/support. Enter main parts.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bb_parts",
            "expected": 6,
            "hint": "Half of 12 is 6."
          }
        ]
      }
    ]
  },
  {
    "id": "poster-layout-lab",
    "title": "Poster Layout Lab",
    "introHtml": "<p><strong>Case — a market poster at distance.</strong> Your poster must read from across the room: one headline, date, place, action. Grid and white space decide success.</p>",
    "taskHtml": "<p><strong>Hands-on first.</strong> Open Adobe Photoshop, open poster-working.psd (11×17 in, 300 PPI), apply decisions below, save, export poster-lab.png, and view zoomed out. Self-check: headline dominates, text inside safe margins, proofread complete. This app cannot grade your poster file.</p><p>Enter the option number or computed value for each row.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "RIGHTS CALL — Poster photo from search results: 1) Use freely 2) Use only owned/licensed images and log source 3) Crop to legalize 4) Add filter to legalize",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pl_rights",
            "expected": 2,
            "hint": "Access is not permission; licensing is required."
          }
        ]
      },
      {
        "label": "COMPUTED — Poster width 11 inches at 300 PPI. Enter pixels wide.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pl_w",
            "expected": 3300,
            "hint": "11 × 300 = 3300."
          }
        ]
      },
      {
        "label": "Crowded poster fix first: 1) Add borders 2) Remove secondary items, widen group space 3) Shrink margins to zero 4) Add fonts",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pl_crowd",
            "expected": 2,
            "hint": "Proximity and white space restore meaning."
          }
        ]
      },
      {
        "label": "COMPUTED — Bleed 0.125 in each side on 11-in width. Enter total width with bleed in inches ×1000 (e.g., 11250).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pl_bleed",
            "expected": 11250,
            "hint": "11 + 0.25 = 11.25 in = 11250 thousandths."
          }
        ]
      },
      {
        "label": "Text near trim edge: 1) Keep 2) Move inside safe margins 3) Enlarge 4) Outline",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pl_safe",
            "expected": 2,
            "hint": "Safe margins protect against trimming."
          }
        ]
      },
      {
        "label": "COMPUTED — Headline 72pt, body 18pt. Enter headline-to-body size ratio (72/18).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pl_ratio",
            "expected": 4,
            "hint": "72/18 = 4."
          }
        ]
      },
      {
        "label": "Thumbnail test fails (headline lost). Call: 1) Add detail 2) Enlarge headline, cut clutter 3) Lower contrast 4) Export smaller",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pl_thumb",
            "expected": 2,
            "hint": "Distance hierarchy needs size and simplicity."
          }
        ]
      },
      {
        "label": "COMPUTED — Social crop 1080px from 3300px master width. Enter percent rounded down (1080/3300×100, integer part).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pl_social",
            "expected": 32,
            "hint": "1080/3300×100 = 32.7, integer part 32."
          }
        ]
      },
      {
        "label": "Grid breaking for emphasis works when: 1) No grid exists 2) Grid otherwise respected 3) Everything breaks it 4) Text tiny",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pl_grid",
            "expected": 2,
            "hint": "Contrast against order creates focus."
          }
        ]
      },
      {
        "label": "COMPUTED — Two-column grid with 0.5-in gutters: enter gutter count between 2 columns.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pl_gutter",
            "expected": 1,
            "hint": "Two columns have one gutter between them."
          }
        ]
      },
      {
        "label": "Print proof shows dull blues. Likely cause: 1) Bleed 2) CMYK gamut smaller than RGB 3) Alignment 4) File name",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pl_cmyk",
            "expected": 2,
            "hint": "Ink cannot reproduce every screen hue."
          }
        ]
      },
      {
        "label": "COMPUTED — Print run needs 4 files (PDF, PNG, PSD master, log). Enter file count.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pl_files",
            "expected": 4,
            "hint": "Four listed files."
          }
        ]
      }
    ]
  },
  {
    "id": "delivery-accessibility-lab",
    "title": "Delivery & Accessibility Lab",
    "introHtml": "<p><strong>Case — delivering print and screen versions.</strong> One master must become a print PDF and a phone graphic without excluding readers or breaking rights.</p>",
    "taskHtml": "<p><strong>Hands-on first.</strong> Open Adobe Photoshop, export print PDF and 1080px sRGB PNG from your master, write alt text, and check both files on a phone. Self-check rubrics: contrast, alt text, licenses, naming, backup. This app cannot grade exported files.</p><p>Enter the option number or computed value for each row.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "ACCESS CALL — Chart distinguishes lines only red vs green. Call: 1) Ship 2) Add labels/patterns so meaning survives without color 3) Increase saturation 4) Remove legend",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "da_access",
            "expected": 2,
            "hint": "Never carry meaning by color alone."
          }
        ]
      },
      {
        "label": "COMPUTED — Print 6 inches at 300 PPI. Enter pixels.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "da_print",
            "expected": 1800,
            "hint": "6 × 300 = 1800."
          }
        ]
      },
      {
        "label": "Screen export color mode: 1) CMYK 2) sRGB 3) Grayscale 4) No profile ever",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "da_srgb",
            "expected": 2,
            "hint": "sRGB is the screen standard."
          }
        ]
      },
      {
        "label": "COMPUTED — File shrinks 2400px to 1200px. Enter percent reduction.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "da_reduce",
            "expected": 50,
            "hint": "1200 is 50% of 2400, a 50% reduction."
          }
        ]
      },
      {
        "label": "Alt text for meaningful poster image should: 1) Say 'image' 2) Convey message and essential facts 3) List file size 4) Repeat filename",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "da_alt",
            "expected": 2,
            "hint": "Alt text transfers meaning."
          }
        ]
      },
      {
        "label": "COMPUTED — Contrast check uses 5 text samples; 2 fail. Enter passing samples.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "da_pass",
            "expected": 3,
            "hint": "5 − 2 = 3 pass."
          }
        ]
      },
      {
        "label": "Stock license standard vs extended: 1) Ignore 2) Record license type and permitted uses 3) Rename asset 4) Flatten to legalize",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "da_license",
            "expected": 2,
            "hint": "License scope governs use."
          }
        ]
      },
      {
        "label": "COMPUTED — Export sizes 1080, 1200, 2400. Enter largest.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "da_largest",
            "expected": 2400,
            "hint": "Largest listed is 2400."
          }
        ]
      },
      {
        "label": "Phone test in bright light fails. Fix at: 1) Export only 2) Master: enlarge type/increase contrast, re-export 3) Caption only 4) File name",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "da_phone",
            "expected": 2,
            "hint": "Fix masters, regenerate exports."
          }
        ]
      },
      {
        "label": "COMPUTED — Backup copies: master + 2 exports = enter total files backed up.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "da_backup",
            "expected": 3,
            "hint": "1 + 2 = 3 files."
          }
        ]
      },
      {
        "label": "Delivery naming print vs web prevents: 1) All errors 2) Wrong files to printer/website 3) Licensing 4) Proofing",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "da_naming",
            "expected": 2,
            "hint": "Clear names guide delivery."
          }
        ]
      },
      {
        "label": "COMPUTED — Audit checklist 10 items, 9 done. Enter percent complete.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "da_audit",
            "expected": 90,
            "hint": "9/10 = 90 percent."
          }
        ]
      }
    ]
  }
];
