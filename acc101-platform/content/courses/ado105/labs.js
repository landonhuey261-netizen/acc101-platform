// ado105 — scenario labs
module.exports = [
  {
    "id": "print-ready-brochure-qc",
    "title": "Print-Ready Brochure QC Lab",
    "introHtml": "<p><strong>Case — a trifold brochure due at the printer tomorrow.</strong> First build it in InDesign: a 2-page trifold (front/back) with bleed, styled text, and placed photos, then export a print PDF. The scored rows below check the print decisions behind that file — bleed math, resolution, and preflight calls. This app cannot grade your brochure file; judge it with the checklist in the task.</p>",
    "taskHtml": "<p><strong>Step 0 — Brief first.</strong> Before designing: confirm trim size, bleed, and PDF standard with the printer's spec. The first scored row is that brief decision. <strong>Hands-on:</strong> build the trifold in InDesign, export <em>brochure-print.pdf</em> (PDF/X-4, crop marks, document bleed), and self-check: color past trim on all edges, text inside safe area, preflight green, photos 150+ PPI. Then answer each row.</p><p>Enter the number of the correct option (or the computed value where the row asks for one).</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "BRIEF CALL — The printer's spec says trim 11 × 8.5 in (flat), bleed 0.125 in, PDF/X-4. Your document page size should be: 1) 11.25 × 8.75 in 2) 11 × 8.5 in with bleed set to 0.125 in 3) 10.75 × 8.25 in 4) Any size; the PDF scales",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bro_brief",
            "expected": 2,
            "hint": "Page size equals trim size; bleed is added by the bleed setting, never built into the page."
          }
        ]
      },
      {
        "label": "COMPUTED — With 0.125 in bleed on all sides, the exported page area including bleed is how many inches wide for an 11 in trim width? (Enter the number, e.g. 11.25)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bro_bleedw",
            "expected": 11.25,
            "hint": "11 + 0.125 + 0.125 = 11.25 inches including bleed."
          }
        ]
      },
      {
        "label": "COMPUTED — A photo 1800 pixels wide is placed 6 inches wide. Enter its effective PPI.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bro_ppi",
            "expected": 300,
            "hint": "1800 / 6 = 300 PPI."
          }
        ]
      },
      {
        "label": "COMPUTED — The same photo placed 12 inches wide gives effective PPI of: (enter the number)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bro_ppi2",
            "expected": 150,
            "hint": "1800 / 12 = 150 PPI."
          }
        ]
      },
      {
        "label": "Preflight flags a missing link. The correct action is: 1) Export anyway 2) Relink the file in the Links panel, then re-run preflight 3) Delete the frame 4) Convert to outlines",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bro_link",
            "expected": 2,
            "hint": "Relinking restores the placed file; exporting with missing links risks failed output."
          }
        ]
      },
      {
        "label": "Body text sits 0.05 in from trim. Your call: 1) Ship it 2) Move it inside the safe area, at least 0.125 in from trim 3) Add bleed to the text 4) Make it bold",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bro_safe",
            "expected": 2,
            "hint": "Safe-area discipline protects text from cutting shifts."
          }
        ]
      },
      {
        "label": "COMPUTED — A trifold flat sheet is 11 in wide folded into 3 panels. The two outer panels are 3.6875 in and the fold-in panel is 3.625 in. Enter the total width in inches (should equal the flat width).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bro_panels",
            "expected": 11,
            "hint": "3.6875 + 3.6875 + 3.625 = 11 inches."
          }
        ]
      },
      {
        "label": "The background color stops exactly at the trim line. In print this risks: 1) Nothing 2) White slivers from cutting shifts 3) Darker color 4) Extra pages",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bro_edge",
            "expected": 2,
            "hint": "Artwork must extend to the bleed guide so cutting stays inside color."
          }
        ]
      },
      {
        "label": "Which export matches the spec? 1) Adobe PDF (Interactive) 2) PDF/X-4 with crop marks and document bleed 3) JPEG 4) IDML",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bro_export",
            "expected": 2,
            "hint": "The spec named PDF/X-4 with marks and bleed."
          }
        ]
      },
      {
        "label": "COMPUTED — The brochure PDF has 2 pages (front and back). A run of 500 brochures needs how many printed sheets if each sheet carries both sides? (Enter the number)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bro_sheets",
            "expected": 500,
            "hint": "Each sheet carries front and back, so 500 brochures need 500 sheets."
          }
        ]
      },
      {
        "label": "A spot color appears in separations but the job is CMYK only. You should: 1) Ignore it 2) Convert the spot to process and recheck separations 3) Add more spots 4) Outline text",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bro_spot",
            "expected": 2,
            "hint": "Unintended spots add plates and cost; convert and verify four plates."
          }
        ]
      },
      {
        "label": "COMPUTED — Rich black C60 M40 Y40 K100 totals how much percent ink? (Enter the number)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bro_ink",
            "expected": 240,
            "hint": "60 + 40 + 40 + 100 = 240 percent total ink."
          }
        ]
      }
    ]
  },
  {
    "id": "booklet-delivery-qc",
    "title": "Booklet Delivery QC Lab",
    "introHtml": "<p><strong>Case — an 8-page saddle-stitched booklet for a community class.</strong> Build it in InDesign with parents, styles, and a generated contents page, then export print and interactive PDFs. The scored rows check page-count math, numbering, and delivery decisions. The app cannot grade your booklet; use the task checklist to judge it.</p>",
    "taskHtml": "<p><strong>Step 0 — Page count first.</strong> Saddle stitching needs counts divisible by 4. The first scored row is that decision. <strong>Hands-on:</strong> build the 8-page booklet, export <em>booklet-print.pdf</em> and <em>booklet-interactive.pdf</em>, self-check folios, TOC numbers, bleed, and links, then answer each row.</p><p>Enter the number of the correct option (or the computed value where the row asks for one).</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "COUNT CALL — Your draft has 10 pages and must saddle-stitch. Your call: 1) Ship 10 pages 2) Adjust to 8 or 12 pages so the count divides by 4 3) Print single-sided 4) Remove bleed",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bk_count",
            "expected": 2,
            "hint": "Saddle stitching requires page counts divisible by 4."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter how many folded sheets an 8-page saddle-stitched booklet uses.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bk_sheets",
            "expected": 2,
            "hint": "Each folded sheet carries 4 pages; 8 / 4 = 2 sheets."
          }
        ]
      },
      {
        "label": "COMPUTED — A 24-page booklet uses how many folded sheets? (Enter the number)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bk_sheets2",
            "expected": 6,
            "hint": "24 / 4 = 6 sheets."
          }
        ]
      },
      {
        "label": "Page numbers typed by hand break after inserting a page. The system fix is: 1) Retype them 2) Page-number markers on parent pages 3) Lock pages 4) Export spreads",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bk_folio",
            "expected": 2,
            "hint": "Markers renumber automatically."
          }
        ]
      },
      {
        "label": "The TOC shows wrong numbers after moving an article. Fix by: 1) Retyping numbers 2) Updating the TOC from heading styles 3) Deleting the TOC 4) Re-exporting unchanged",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bk_toc",
            "expected": 2,
            "hint": "Updating regenerates numbers from current heading positions."
          }
        ]
      },
      {
        "label": "COMPUTED — Front matter uses pages i, ii (2 pages), then body restarts at 1. The body's page 5 is which physical page of the file? (Enter the number)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bk_phys",
            "expected": 7,
            "hint": "2 front-matter pages + 5 body pages = physical page 7."
          }
        ]
      },
      {
        "label": "Printers want booklet PDFs as: 1) Spreads you imposed 2) Single pages in reading order 3) Screenshots 4) Word files",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bk_order",
            "expected": 2,
            "hint": "Printers impose from reading-order single pages."
          }
        ]
      },
      {
        "label": "COMPUTED — Ink limit is 300%. A dark panel at C80 M70 Y60 K100 totals how much percent? (Enter the number)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bk_ink",
            "expected": 310,
            "hint": "80 + 70 + 60 + 100 = 310 percent, over the 300 limit."
          }
        ]
      },
      {
        "label": "That 310% panel should be: 1) Left as is 2) Reduced to meet the 300% limit 3) Made RGB 4) Given more bleed",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bk_inkfix",
            "expected": 2,
            "hint": "Excess ink causes drying problems; reduce to the limit."
          }
        ]
      },
      {
        "label": "Interactive PDF links are dead. Likely cause: 1) Bleed on 2) Exported with Print preset instead of Interactive 3) Fonts embedded 4) Too many pages",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bk_links",
            "expected": 2,
            "hint": "Print export discards interactivity."
          }
        ]
      },
      {
        "label": "COMPUTED — The booklet PDF is 8 pages. Adding a 4-page insert makes how many pages total? (Enter the number)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bk_total",
            "expected": 12,
            "hint": "8 + 4 = 12 pages, still divisible by 4."
          }
        ]
      },
      {
        "label": "Before delivery you must: 1) Trust the export dialog 2) Open both PDFs and verify pages, marks, bleed, and links 3) Delete source files 4) Outline all text",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bk_verify",
            "expected": 2,
            "hint": "Verification of actual output files is the professional step."
          }
        ]
      }
    ]
  },
  {
    "id": "digital-accessibility-qc",
    "title": "Digital Accessibility QC Lab",
    "introHtml": "<p><strong>Case — the same booklet must also ship as an accessible interactive PDF and EPUB.</strong> Prepare the InDesign file with heading structure, alt text, and descriptive links, export both formats, and test them. The scored rows check accessibility decisions. The app cannot grade your files; test them with the checklist.</p>",
    "taskHtml": "<p><strong>Step 0 — Structure first.</strong> Accessibility comes from styles and reading order, decided before export. The first scored row is that decision. <strong>Hands-on:</strong> add alt text, fix heading order, export <em>booklet-interactive.pdf</em> and a reflowable EPUB, test links and text resizing, then answer each row.</p><p>Enter the number of the correct option (or the computed value where the row asks for one).</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "STRUCTURE CALL — Before exporting accessible files, the first job is: 1) Outlining text 2) Correct heading-style order, alt text, and descriptive links 3) Adding bleed 4) Converting to CMYK",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "acc_structure",
            "expected": 2,
            "hint": "Accessibility is structure: headings, alt text, meaningful links."
          }
        ]
      },
      {
        "label": "COMPUTED — WCAG AA normal-text contrast is 4.5:1. Enter the required ratio number before the colon (e.g. 4.5).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "acc_ratio",
            "expected": 4.5,
            "hint": "WCAG AA requires 4.5:1 for normal text."
          }
        ]
      },
      {
        "label": "Link text reading click here fails because: 1) It is short 2) Screen-reader users navigate by link text out of context 3) It embeds fonts 4) It prints poorly",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "acc_linktext",
            "expected": 2,
            "hint": "Descriptive links make sense in a link list."
          }
        ]
      },
      {
        "label": "A novel-style text booklet for e-readers should export as: 1) Fixed-layout EPUB 2) Reflowable EPUB 3) Print PDF 4) JPEG pages",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "acc_epub",
            "expected": 2,
            "hint": "Reflowable text resizes to reader screens."
          }
        ]
      },
      {
        "label": "Alt text for a chart should: 1) Say image 2) Describe the information the chart conveys 3) Repeat the file name 4) Be left empty always",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "acc_alt",
            "expected": 2,
            "hint": "Alt text conveys the image's information to non-visual readers."
          }
        ]
      },
      {
        "label": "COMPUTED — Body text at 10 pt with 14 pt leading: enter the leading as a percentage of font size (e.g. 140).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "acc_leading",
            "expected": 140,
            "hint": "14 / 10 = 140 percent."
          }
        ]
      },
      {
        "label": "Heading order H1 then H3 harms: 1) Bleed 2) Screen-reader outline navigation 3) Ink coverage 4) Page count",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "acc_headings",
            "expected": 2,
            "hint": "Skipped levels break document structure."
          }
        ]
      },
      {
        "label": "Reading order in the PDF is controlled mainly by: 1) Crop marks 2) Style export tags and the Articles panel order 3) Bleed 4) Spot colors",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "acc_order",
            "expected": 2,
            "hint": "Structure tools define the order assistive tech follows."
          }
        ]
      },
      {
        "label": "COMPUTED — A 45-character line is the short end of readable body lines; the long end is 75. Enter the midpoint of that range.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "acc_lines",
            "expected": 60,
            "hint": "(45 + 75) / 2 = 60 characters."
          }
        ]
      },
      {
        "label": "Color alone must not convey meaning because: 1) Color is expensive 2) Readers with color-vision differences may miss it; add text or shape cues too 3) Screens lack color 4) PDFs strip color",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "acc_color",
            "expected": 2,
            "hint": "Redundant cues keep meaning accessible."
          }
        ]
      },
      {
        "label": "Testing an EPUB means: 1) Checking file size 2) Opening it in a reader, resizing text, and using navigation 3) Printing it 4) Renaming it",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "acc_test",
            "expected": 2,
            "hint": "Real reader testing catches reflow and navigation failures."
          }
        ]
      },
      {
        "label": "COMPUTED — Minimum body size used in this course is 9 pt and captions 7 pt. Enter the difference in points.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "acc_sizes",
            "expected": 2,
            "hint": "9 - 7 = 2 points difference."
          }
        ]
      }
    ]
  }
];
