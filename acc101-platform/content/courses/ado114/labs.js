// ado114 — Scenario labs.
// Each lab pairs a hands-on project in the real Adobe app (exported file + self-check rubric) with auto-graded decision rows.
// Each row is checked on a single numeric input in column 1: an option number or a computed value.
module.exports = [
  {
    "id": "accessible-form-package",
    "title": "Accessible Form Package: Fields, Tags & Keyboard Test",
    "introHtml": "<p><strong>Scenario — a fillable form everyone can complete.</strong> You will build a fillable PDF form in Acrobat Pro, make it accessible, and test it by keyboard. This app cannot open or grade your PDF, so your rubric and these decisions are the quality control.</p>",
    "taskHtml": "<p><strong>Step 0 — Accessibility first.</strong> Plan the form's reading order and tab order before adding fields, and ask only for data the task truly needs.</p><p><strong>Hands-on task.</strong> Open Adobe Acrobat Pro. Prepare a form from a one-page document: fix field types and names, mark required fields, add tooltips, add a calculated total, and set tab order top to bottom. Set the document title and language, run the Accessibility Checker, fix its reports, and test the form in Reader using only the keyboard. Save form-accessible.pdf.</p><p><strong>Self-check rubric.</strong> Every field announces its purpose; tab order follows the visual order; the calculation is correct with zeros and blanks; the checker reports no errors; the form completes by keyboard alone.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "ACCESSIBILITY CALL — Tab order jumps from the first field to the submit button. What is the safe call? 1) Release it; mouse users are fine 2) Fix tab order to follow the visual order before releasing 3) Release it since the checker passed 4) Remove the submit button",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "accessible_form_package_1",
            "expected": 2,
            "hint": "Keyboard users experience tab order as the form's structure. A broken order makes the form unusable."
          }
        ]
      },
      {
        "label": "DECISION — A yes/no question must allow exactly one answer. Which field type? 1) Checkboxes 2) Radio buttons 3) A text field 4) A dropdown with both selected",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "accessible_form_package_2",
            "expected": 2,
            "hint": "Radio buttons allow exactly one choice in a group. Checkboxes allow both, teaching wrong behavior."
          }
        ]
      },
      {
        "label": "DECISION — A field announces as an anonymous edit box to a screen reader. What is missing? 1) A tooltip and form tag connecting it to its label 2) A bigger font 3) A border 4) A default value",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "accessible_form_package_3",
            "expected": 1,
            "hint": "Tooltips and form tags give fields their spoken questions. Without them the field has no words."
          }
        ]
      },
      {
        "label": "DECISION — The email field can be skipped by accident. What property prevents submission without it? 1) Required 2) Read-only 3) Multiline 4) Password",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "accessible_form_package_4",
            "expected": 1,
            "hint": "Required fields must be answered before submission. The other properties do different jobs."
          }
        ]
      },
      {
        "label": "COMPUTED — Your form calculates a total: 2 items at $15 each plus a $5 fee. What total must the calculated field show? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "accessible_form_package_5",
            "expected": 35,
            "hint": "2 × 15 + 5 = 35."
          }
        ]
      },
      {
        "label": "DECISION — The calculation shows an error when quantity is blank. What is the correct call? 1) Ship it; users will type numbers 2) Fix the calculation to handle blanks and zero, then retest 3) Remove the total field 4) Add a note telling users to avoid blanks",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "accessible_form_package_6",
            "expected": 2,
            "hint": "Calculations must survive zeros and blanks. Test those cases before release."
          }
        ]
      },
      {
        "label": "DECISION — The checker reports missing document title and language. Why do they matter? 1) They do not; they are decoration 2) Screen readers announce the title first and use language for pronunciation 3) They change the file size 4) They only affect printing",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "accessible_form_package_7",
            "expected": 2,
            "hint": "Title and language are the first things assistive technology uses. Set both."
          }
        ]
      },
      {
        "label": "DECISION — Your schedule table's numbers read aloud with no meaning. What is missing? 1) Header cells tagged with scope 2) Bigger numbers 3) More rows 4) A watermark",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "accessible_form_package_8",
            "expected": 1,
            "hint": "Header tags with scope tell screen readers what each row and column means."
          }
        ]
      },
      {
        "label": "DECISION — You test the form with a mouse only and it works. What test is still owed? 1) None 2) A keyboard-only completion test 3) A print test 4) A zoom test",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "accessible_form_package_9",
            "expected": 2,
            "hint": "Keyboard-only testing catches focus and order problems mouse testing hides."
          }
        ]
      },
      {
        "label": "RIGHTS CALL — The form asks for a full Social Security number when the last four digits suffice. What is the safe call? 1) Keep the field; paper forms ask 2) Ask only for the data the task needs 3) Keep it and store answers in email 4) Keep it since the PDF has a password",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "accessible_form_package_10",
            "expected": 2,
            "hint": "Data minimization is a safety rule. Every sensitive field collected is data you must protect."
          }
        ]
      },
      {
        "label": "DECISION — Where do you test the form as users will meet it? 1) In Acrobat Reader, filling it like a user 2) In the Prepare Form tool only 3) In a screenshot 4) In the file name",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "accessible_form_package_11",
            "expected": 1,
            "hint": "Reader is what most users have. Fill the form there before sending it."
          }
        ]
      },
      {
        "label": "DECISION — Final rubric check: the checker passes but one field has no tooltip. Verdict? 1) Ship it; the checker passed 2) Not finished: add the tooltip and retest 3) Ship it to sighted users 4) Ship it with a note",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "accessible_form_package_12",
            "expected": 2,
            "hint": "The checker finds problems but does not judge completeness. A field without a spoken label fails the rubric."
          }
        ]
      }
    ]
  },
  {
    "id": "scan-ocr-redact-release",
    "title": "Scan, OCR & Redact: A Safe Release Copy",
    "introHtml": "<p><strong>Scenario — paper in, safe PDF out.</strong> You will scan a paper page with Adobe Scan, make it searchable with OCR in Acrobat Pro, and produce a redacted release copy that survives hostile checking. This app cannot grade your PDF; the rubric and decisions protect the people in the document.</p>",
    "taskHtml": "<p><strong>Step 0 — Privacy first.</strong> Decide where the scan may live before scanning. Private data stays out of shared folders, and redaction must truly remove content.</p><p><strong>Hands-on task.</strong> Open Adobe Scan and scan one paper page in even light; save it as a PDF. In Acrobat Pro, run Recognize Text, search for a known word, and proofread every number and name. Then redact the private details with the Redact tool, apply the redactions, remove hidden information, and save release-redacted.pdf. Search the saved copy for the hidden words to verify.</p><p><strong>Self-check rubric.</strong> Scan is straight and readable; search finds known words; numbers match the paper; redacted text cannot be found by search or selection; metadata is clean.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "SAFETY CALL — The page contains a Social Security number and the shared folder is convenient. What is the safe call? 1) Scan it to the shared folder 2) Keep it out of shared folders; store it only where authorized people can reach it 3) Scan it since pictures are safe 4) Scan it with a vague name",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "scan_ocr_redact_release_1",
            "expected": 2,
            "hint": "Scanned private data is still private data. Storage rules apply to scans exactly as to paper."
          }
        ]
      },
      {
        "label": "DECISION — The scan is tilted with a shadow across the text. What is the correct move? 1) Run OCR and hope 2) Retake the scan in even light with a straight page 3) Increase brightness until text vanishes 4) Accept it; OCR fixes everything",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "scan_ocr_redact_release_2",
            "expected": 2,
            "hint": "Scan quality decides OCR quality. Retaking beats fighting a bad scan in software."
          }
        ]
      },
      {
        "label": "DECISION — After OCR, how do you prove the PDF is searchable? 1) The file size grew 2) Search finds a word you know is on the page 3) The scan looks sharp 4) Acrobat opened it",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "scan_ocr_redact_release_3",
            "expected": 2,
            "hint": "Search finding a known word proves real text is stored behind the page image."
          }
        ]
      },
      {
        "label": "COMPUTED — Your packet has 12 pages. You extract pages 4–5 into a new PDF. How many pages does the new PDF have? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "scan_ocr_redact_release_4",
            "expected": 2,
            "hint": "Pages 4 and 5 are 2 pages."
          }
        ]
      },
      {
        "label": "DECISION — A coworker covered private text with black rectangles. Why is that not redaction? 1) The rectangles are the wrong shade 2) The text remains selectable and searchable underneath 3) Rectangles print poorly 4) It is redaction if done carefully",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "scan_ocr_redact_release_5",
            "expected": 2,
            "hint": "Covering hides visually; the content survives underneath. Real redaction deletes the content."
          }
        ]
      },
      {
        "label": "DECISION — After applying redactions, what else must be scrubbed before release? 1) The page count 2) Hidden information: metadata, comments, and hidden data 3) The file name only 4) Nothing",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "scan_ocr_redact_release_6",
            "expected": 2,
            "hint": "Metadata and comments travel with the file and can betray redacted content."
          }
        ]
      },
      {
        "label": "DECISION — Search still finds the redacted name in your saved copy. What is the safe call? 1) Release it; the name is covered 2) Do not release; redo the redaction properly and verify again 3) Release it with a password 4) Release it since few people search",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "scan_ocr_redact_release_7",
            "expected": 2,
            "hint": "If search finds it, redaction failed. The file is not releasable until the content is truly gone."
          }
        ]
      },
      {
        "label": "DECISION — What does an open password actually control? 1) Who can open the file 2) Whether content can ever be copied 3) The document's truth 4) Printing quality",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "scan_ocr_redact_release_8",
            "expected": 1,
            "hint": "An open password controls access to open the file. Permissions are weaker requests that some tools ignore."
          }
        ]
      },
      {
        "label": "DECISION — Copy permissions are set on a secret document. How much protection is that? 1) Complete protection 2) A polite request some tools ignore; not security for secrets 3) Equal to redaction 4) Protection only on Tuesdays",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "scan_ocr_redact_release_9",
            "expected": 2,
            "hint": "Permissions restrict cooperative tools, not determined readers. Secrets need redaction and access control."
          }
        ]
      },
      {
        "label": "DECISION — Document properties show the author's name and an old title. What do you do before release? 1) Nothing; properties are invisible 2) Remove hidden information and verify the properties 3) Rename the file 4) Add a cover page",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "scan_ocr_redact_release_10",
            "expected": 2,
            "hint": "Metadata is readable by every recipient. Scrub and verify it before release."
          }
        ]
      },
      {
        "label": "DECISION — Recipients need only pages 4–5 of a packet with private data elsewhere. What do you send? 1) The whole packet with a warning 2) An extracted PDF of pages 4–5, verified clean 3) The packet with private pages rotated 4) The packet after deleting pages from your only copy",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "scan_ocr_redact_release_11",
            "expected": 2,
            "hint": "Extracting the needed pages protects privacy without destroying your master copy."
          }
        ]
      },
      {
        "label": "DECISION — Final rubric check: redaction verified, but OCR turned an account number's 0 into O. Verdict? 1) Ship it; search works 2) Not finished: correct the number against the paper and re-verify 3) Ship it since numbers rarely matter 4) Ship it with the paper attached",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "scan_ocr_redact_release_12",
            "expected": 2,
            "hint": "Proofreading numbers is part of the rubric. A searchable PDF with wrong numbers is dangerous."
          }
        ]
      }
    ]
  },
  {
    "id": "bridge-organize-deliver",
    "title": "Bridge & Delivery: Organize, Rename & Package",
    "introHtml": "<p><strong>Scenario — delivering a package a recipient can trust.</strong> You will organize your course PDFs in Adobe Bridge, add metadata, batch rename the set, and assemble the final package. This app cannot grade your files; your verification is the delivery standard.</p>",
    "taskHtml": "<p><strong>Step 0 — Privacy first.</strong> The delivery folder must contain only release files. Working copies and unredacted masters stay out.</p><p><strong>Hands-on task.</strong> Open Adobe Bridge on your course folder. Add keywords and descriptions to the form, scan, and redacted copy. Batch rename the package files with one pattern including sequence numbers. Assemble final-package.zip containing the accessible form, the searchable scan, the redacted copy, and a readme. Open every file in the package before zipping.</p><p><strong>Self-check rubric.</strong> Every file opens; names sort in order; keywords find each file; the package contains only release files; the readme names every file correctly.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "SAFETY CALL — Your delivery folder also holds the unredacted working copy. What is the safe call before zipping? 1) Zip everything; recipients can choose 2) Remove the working copy and verify the package holds only release files 3) Zip it since names differ 4) Zip it and mention it in the readme",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bridge_organize_deliver_1",
            "expected": 2,
            "hint": "Packages must contain only what recipients should have. Verify contents file by file."
          }
        ]
      },
      {
        "label": "DECISION — Months later you must find “the signed agreement from March.” What makes that fast? 1) Keywords and descriptions added at delivery time 2) A bigger monitor 3) File size sorting 4) Memory",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bridge_organize_deliver_2",
            "expected": 1,
            "hint": "Metadata added while you remember the files makes later searches succeed."
          }
        ]
      },
      {
        "label": "DECISION — Files are named scan-final-FINAL2.pdf and form-new.pdf. What fixes the set? 1) Batch rename with one pattern and sequence numbers 2) Longer names 3) Capital letters 4) Renaming after delivery",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bridge_organize_deliver_3",
            "expected": 1,
            "hint": "One pattern with sequence numbers sorts correctly and tells recipients the order."
          }
        ]
      },
      {
        "label": "COMPUTED — Your batch rename numbers files 01 through 08. How many files are in the renamed set? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bridge_organize_deliver_4",
            "expected": 8,
            "hint": "01 through 08 is 8 files."
          }
        ]
      },
      {
        "label": "DECISION — You need every signed PDF in a mixed folder. Which Bridge tool narrows the view? 1) The Filter panel with keywords 2) The zoom slider 3) The print dialog 4) The trash",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bridge_organize_deliver_5",
            "expected": 1,
            "hint": "Filters narrow by keyword, type, and rating so the signed set stands alone."
          }
        ]
      },
      {
        "label": "DECISION — Metadata you add will travel to recipients. What standard applies? 1) Write anything; nobody reads it 2) Keep it professional and accurate 3) Add jokes to seem friendly 4) Leave author fields with personal notes",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bridge_organize_deliver_6",
            "expected": 2,
            "hint": "Metadata travels with files. Professional, accurate metadata protects you and helps recipients."
          }
        ]
      },
      {
        "label": "DECISION — You want to gather delivery files for review without moving them. What do you use? 1) A collection 2) A new hard drive 3) Email drafts 4) Duplicate folders",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bridge_organize_deliver_7",
            "expected": 1,
            "hint": "Collections gather files for viewing without moving the originals."
          }
        ]
      },
      {
        "label": "DECISION — A thumbnail looks like the right form. What confirms it before delivery? 1) The thumbnail alone 2) Opening the file and checking its contents 3) The file name 4) The folder color",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bridge_organize_deliver_8",
            "expected": 2,
            "hint": "Thumbnails suggest; opening confirms. Verify contents, not previews."
          }
        ]
      },
      {
        "label": "COMPUTED — The package holds the form, the scan, the redacted copy, and a readme. How many files must the readme name? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bridge_organize_deliver_9",
            "expected": 4,
            "hint": "Form, scan, redacted copy, and readme are 4 files."
          }
        ]
      },
      {
        "label": "DECISION — The ZIP is made. What is the last verification? 1) The ZIP icon looks right 2) Open the ZIP and confirm every listed file is inside and opens 3) Check the ZIP's size only 4) Email it and wait for complaints",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bridge_organize_deliver_10",
            "expected": 2,
            "hint": "Verify the archive's contents open before sending. Complaints are not a testing strategy."
          }
        ]
      },
      {
        "label": "DECISION — After delivery, a recipient asks for a corrected form. What protects you? 1) Your dated backup and master copy 2) The recipient's copy 3) Memory of the edits 4) The ZIP in sent mail only",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bridge_organize_deliver_11",
            "expected": 1,
            "hint": "Master copies and dated backups let you correct and redeliver without rebuilding."
          }
        ]
      },
      {
        "label": "DECISION — Final rubric check: one package file fails to open. Verdict? 1) Ship it; three of four work 2) Not finished: replace the file, re-zip, and verify again 3) Ship it with an apology note 4) Ship it since the readme lists it",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bridge_organize_deliver_12",
            "expected": 2,
            "hint": "Every file must open. A broken deliverable fails the package rubric."
          }
        ]
      }
    ]
  }
];
