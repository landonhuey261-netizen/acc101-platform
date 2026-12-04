// ado106 — scenario labs
module.exports = [
  {
    "id": "catalog-rescue-lab",
    "title": "Catalog Rescue Lab",
    "introHtml": "<p><strong>Case — a drive was reorganized and Lightroom shows question marks everywhere.</strong> First do the hands-on rescue in Lightroom Classic with your practice catalog (rename a folder outside Lightroom, then relink), and prove your exit backup restores ratings. The scored rows check the rescue decisions. The app cannot grade your catalog; the task checklist judges the rescue.</p>",
    "taskHtml": "<p><strong>Step 0 — Backup first.</strong> Before moving anything: confirm a dated catalog backup exists. The first scored row is that decision. <strong>Hands-on:</strong> simulate the failure, relink with Find Missing Folder, open the backup catalog, export one photo, then answer each row.</p><p>Enter the number of the correct option (or the computed value where the row asks for one).</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "BACKUP CALL — Folders were moved outside Lightroom and badges appeared. First action: 1) Re-import everything as duplicates 2) Confirm a dated catalog backup exists, then relink folders 3) Delete the catalog 4) Delete the photos",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "res_backup",
            "expected": 2,
            "hint": "Backup first, then relink — edits live in the catalog and survive relinking."
          }
        ]
      },
      {
        "label": "Missing-folder badges mean: 1) Photos deleted 2) Lightroom cannot find files at recorded paths 3) Edits lost 4) Catalog corrupt",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "res_meaning",
            "expected": 2,
            "hint": "Paths broke; files and edits usually remain intact."
          }
        ]
      },
      {
        "label": "The correct relink command is: 1) Import again 2) Find Missing Folder on the missing folder 3) Synchronize Folder only 4) Remove Folder",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "res_relink",
            "expected": 2,
            "hint": "Find Missing Folder points the catalog to the new location."
          }
        ]
      },
      {
        "label": "COMPUTED — Your catalog backup folder holds backups from 5 dates. Keeping the newest 3 means deleting how many? (Enter the number)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "res_prune",
            "expected": 2,
            "hint": "5 - 3 = 2 old backups to prune."
          }
        ]
      },
      {
        "label": "Catalog backup on exit protects: 1) Photos 2) Edits, ratings, collections in the catalog file 3) Previews only 4) The whole drive",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "res_scope",
            "expected": 2,
            "hint": "Catalog backups exclude photo files."
          }
        ]
      },
      {
        "label": "COMPUTED — 400 RAW files at 30 MB each total how many GB (use 1000 MB ≈ 1 GB)? (Enter the number)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "res_gb",
            "expected": 12,
            "hint": "400 × 30 = 12,000 MB ≈ 12 GB."
          }
        ]
      },
      {
        "label": "COMPUTED — Three copies of that 12 GB set need how many GB total? (Enter the number)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "res_copies",
            "expected": 36,
            "hint": "12 × 3 = 36 GB."
          }
        ]
      },
      {
        "label": "Moving photos inside Lightroom's Folders panel prevents: 1) Exports 2) Missing-photo badges, because the catalog tracks moves 3) Keywords 4) Previews",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "res_move",
            "expected": 2,
            "hint": "Tracked moves keep paths valid."
          }
        ]
      },
      {
        "label": "A backup catalog opens but photos show missing because: 1) Edits vanished 2) Photo paths point to the failed drive; relink to the backup copy 3) Previews expired 4) Ratings reset",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "res_restore",
            "expected": 2,
            "hint": "Restore = open backup catalog + relink to backup photos."
          }
        ]
      },
      {
        "label": "COMPUTED — Backups run on exit daily. After 30 days of daily work with pruning to 7 kept, how many backups remain? (Enter the number)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "res_keep",
            "expected": 7,
            "hint": "Pruning keeps 7 dated backups."
          }
        ]
      },
      {
        "label": "Sync (mirroring) fails as rescue backup because: 1) It is slow 2) Deletions propagate to mirrors; versioned backups preserve history 3) It needs previews 4) It costs storage",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "res_sync",
            "expected": 2,
            "hint": "History preservation is the backup property sync lacks."
          }
        ]
      },
      {
        "label": "Rescue is proven when: 1) Badges clear visually 2) An export from the restored catalog matches the pre-failure edit 3) The catalog opens 4) Previews rebuild",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "res_proof",
            "expected": 2,
            "hint": "Matching output proves edits and files both survived."
          }
        ]
      }
    ]
  },
  {
    "id": "batch-export-lab",
    "title": "Batch Edit & Export Lab",
    "introHtml": "<p><strong>Case — a client needs 10 consistent photos for web plus two print files.</strong> Edit the set in Lightroom Classic (hero frame, sync, per-photo fixes), export with presets, and verify files outside Lightroom. The scored rows check batch and export math. The app cannot grade your photos; judge the set with the task checklist.</p>",
    "taskHtml": "<p><strong>Step 0 — Preset scope first.</strong> Before batching: confirm your look preset excludes crop and white balance. The first scored row is that decision. <strong>Hands-on:</strong> sync the set, export web (2048 px sRGB) and print (300 PPI) versions, verify dimensions, then answer each row.</p><p>Enter the number of the correct option (or the computed value where the row asks for one).</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "SCOPE CALL — Your look preset must exclude: 1) Tone curve 2) Crop and white balance, so framing and neutrality survive per photo 3) HSL 4) Presence",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bat_scope",
            "expected": 2,
            "hint": "Look presets carry color/tone, not framing or neutrality."
          }
        ]
      },
      {
        "label": "COMPUTED — Web exports at 2048 px long edge from 6000 px originals scale by what percent? Enter the whole percent (2048/6000×100, rounded).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bat_scale",
            "expected": 34,
            "hint": "2048 / 6000 ≈ 34 percent."
          }
        ]
      },
      {
        "label": "COMPUTED — A 10×15 in print at 300 PPI needs how many pixels on the long edge? (Enter the number)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bat_printpx",
            "expected": 4500,
            "hint": "15 × 300 = 4500 pixels."
          }
        ]
      },
      {
        "label": "After syncing the look, per-photo fixes still needed are: 1) Renaming 2) Exposure and white balance for varying light 3) Deletion 4) Re-import",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bat_fix",
            "expected": 2,
            "hint": "Looks sync; light varies per photo."
          }
        ]
      },
      {
        "label": "COMPUTED — 10 web JPEGs averaging 1.5 MB each total how many MB? (Enter the number)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bat_mb",
            "expected": 15,
            "hint": "10 × 1.5 = 15 MB."
          }
        ]
      },
      {
        "label": "Web color space must be: 1) CMYK 2) sRGB 3) Adobe RGB always 4) ProPhoto",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bat_srgb",
            "expected": 2,
            "hint": "Screens expect sRGB delivery."
          }
        ]
      },
      {
        "label": "Auto Sync danger during batch work: 1) Slow exports 2) One slider silently edits every selected photo 3) Lost keywords 4) Bigger catalogs",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bat_autosync",
            "expected": 2,
            "hint": "Check Auto Sync state before editing selections."
          }
        ]
      },
      {
        "label": "COMPUTED — Print file 3000×2400 px at 300 PPI prints at what width in inches? (Enter the number)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bat_width",
            "expected": 10,
            "hint": "3000 / 300 = 10 inches."
          }
        ]
      },
      {
        "label": "Output sharpening for print vs screen: 1) Identical 2) Print needs stronger sharpening because ink spreads 3) Screen needs more 4) Neither needs any",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bat_sharp",
            "expected": 2,
            "hint": "Ink spread softens print edges."
          }
        ]
      },
      {
        "label": "COMPUTED — Quality-85 web exports: 10 photos, 2 fail verification and are re-exported. Total export operations performed? (Enter the number)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bat_ops",
            "expected": 12,
            "hint": "10 initial + 2 re-exports = 12 operations."
          }
        ]
      },
      {
        "label": "Set consistency is judged in: 1) Export dialog 2) Survey view side-by-side comparison 3) Keyword list 4) Backup folder",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bat_survey",
            "expected": 2,
            "hint": "Comparison reveals drift outliers."
          }
        ]
      },
      {
        "label": "Verification means: 1) Trusting presets 2) Opening exported files and checking dimensions and color 3) Renaming files 4) Re-importing",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bat_verify",
            "expected": 2,
            "hint": "Only opened files prove delivery specs."
          }
        ]
      }
    ]
  },
  {
    "id": "client-gallery-qc",
    "title": "Client Gallery Delivery QC Lab",
    "introHtml": "<p><strong>Case — deliver a themed client gallery: web set, print files, archive.</strong> Build the delivery in Lightroom Classic with labeled folders and a readme, archive the job, and write a QC pass. The scored rows check delivery decisions and storage math. The app cannot grade your gallery; the task checklist is your judge.</p>",
    "taskHtml": "<p><strong>Step 0 — Brief first.</strong> Confirm deliverables and specs in writing before exporting. The first scored row is that decision. <strong>Hands-on:</strong> export Web/Print/Proofs folders, archive with readme, spot-restore one file, then answer each row.</p><p>Enter the number of the correct option (or the computed value where the row asks for one).</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "BRIEF CALL — Before exporting client files you confirm: 1) Your favorite preset 2) Deliverables and specs (sizes, color spaces, counts) in writing 3) Watermark style only 4) Folder colors",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gal_brief",
            "expected": 2,
            "hint": "Written specs prevent wrong deliveries."
          }
        ]
      },
      {
        "label": "COMPUTED — Gallery holds 12 web files at 2048 px and 2 print files. Total deliverable files? (Enter the number)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gal_count",
            "expected": 14,
            "hint": "12 + 2 = 14 deliverable files."
          }
        ]
      },
      {
        "label": "Proofs carry watermarks; paid finals are: 1) Watermarked always 2) Clean unless watermarking was agreed 3) Smaller 4) CMYK",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gal_wm",
            "expected": 2,
            "hint": "Finals stay clean by default."
          }
        ]
      },
      {
        "label": "COMPUTED — Archive: 12 originals at 30 MB = how many MB? (Enter the number)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gal_mb",
            "expected": 360,
            "hint": "12 × 30 = 360 MB."
          }
        ]
      },
      {
        "label": "COMPUTED — That archive in 3 copies totals how many MB? (Enter the number)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gal_copies",
            "expected": 1080,
            "hint": "360 × 3 = 1080 MB."
          }
        ]
      },
      {
        "label": "Client file naming harbor-03-web.jpg communicates: 1) Nothing 2) Theme, sequence, and version size at a glance 3) Camera settings 4) Backup status",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gal_name",
            "expected": 2,
            "hint": "Meaningful names survive sharing."
          }
        ]
      },
      {
        "label": "A warm outlier photo in the set should be: 1) Delivered as is 2) White-balance corrected to match the set 3) Deleted without review 4) Watermarked",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gal_outlier",
            "expected": 2,
            "hint": "Sets are judged together; fix drift."
          }
        ]
      },
      {
        "label": "COMPUTED — Web set 12 files × 2 MB + print set 2 files × 25 MB = total MB? (Enter the number)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gal_total",
            "expected": 74,
            "hint": "24 + 50 = 74 MB."
          }
        ]
      },
      {
        "label": "The archive readme must let a stranger: 1) Admire photos 2) Restore the job: contents, locations, steps 3) Edit faster 4) Skip backups",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gal_readme",
            "expected": 2,
            "hint": "Documentation transfers recovery ability."
          }
        ]
      },
      {
        "label": "Delivery verification includes: 1) Trusting Lightroom previews 2) Opening delivered files outside Lightroom and checking specs 3) Renaming only 4) Syncing",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gal_verify",
            "expected": 2,
            "hint": "Opened files prove specs."
          }
        ]
      },
      {
        "label": "COMPUTED — Client orders one extra print file, making 3 print files. New deliverable total with 12 web files? (Enter the number)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gal_new",
            "expected": 15,
            "hint": "12 + 3 = 15 files."
          }
        ]
      },
      {
        "label": "QC report weakness entries must be: 1) Hidden 2) Specific with evidence and a fix 3) Blamed on clients 4) Omitted",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gal_qc",
            "expected": 2,
            "hint": "Honest evidence shows professional judgment."
          }
        ]
      }
    ]
  }
];
