// ado106 - Module 2: Import and Catalogs
module.exports = {
  "number": 2,
  "slug": "import-and-catalogs",
  "title": "Import and Catalogs",
  "estTime": "3–4 hours",
  "objectives": [
    "Import photos with Copy/Add correctly and build previews deliberately.",
    "Set catalog backup on exit and verify the backup location.",
    "Relink missing folders and photos without losing edits.",
    "Explain previews, Smart Previews, and when each matters.",
    "Import a card-style shoot with backup copies and prove the backup works."
  ],
  "sections": [
    {
      "heading": "Import: Copy, Add, and Move",
      "html": "<p>Import brings photos into the catalog. Copy duplicates files to a destination you choose — right for memory cards. Add registers files where they already live — right for photos already organized on a drive. Move relocates files while importing; avoid it, because a failed move risks the only copy. The import dialog's right side controls destination folders, renaming, and metadata presets.</p>\n<p>Organize by date folders (2026/2026-12-02) or by shoot folders, but pick one system and keep it. Lightroom's folder panel mirrors your disk folders; chaos on disk becomes chaos in the catalog. Decide the system before importing thousands of photos.</p>\n"
    },
    {
      "heading": "Previews: What You Actually Look At",
      "html": "<p>Lightroom displays previews, not full RAW files, for speed. Standard previews suit grid browsing; 1:1 previews show full detail for checking sharpness. Smart Previews are smaller stand-ins that let you edit when the original drive is disconnected. Building 1:1 previews on import costs time and disk; building them later costs waiting.</p>\n<p>Previews live beside the catalog and can grow large, but they are disposable — Lightroom rebuilds them. The catalog file and your photos are not disposable. Know which files matter when cleaning drives.</p>\n"
    },
    {
      "heading": "Catalog Backup on Exit",
      "html": "<p>Lightroom Classic offers catalog backup when you quit: Catalog Settings, then Back Up Catalog — choose Every time Lightroom exits or Once a day for active work. The backup copies the catalog file (zipped) to a Backups folder. It does not back up your photos; photos need their own backup (Module 11).</p>\n<p>Set the backup location to a different drive than the catalog when possible. A backup on the same failing drive is no backup. Keep several dated backups; catalog corruption sometimes surfaces days later, and yesterday's backup may already contain it.</p>\n"
    },
    {
      "heading": "Missing Photos and Relinking",
      "html": "<p>Question marks and exclamation badges mean Lightroom cannot find files — usually because folders moved outside Lightroom. Fix by right-clicking the missing folder and choosing Find Missing Folder, pointing to its new location. Edits, ratings, and collections survive relinking because they live in the catalog, keyed to the photo's identity.</p>\n<p>Move and rename photos inside Lightroom's Folders panel whenever possible, so the catalog tracks changes. Moving files in Finder/Explorer behind Lightroom's back is the top cause of missing-photo panic.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Import photos with Copy/Add correctly and build previews deliberately.</li>\n<li>Set catalog backup on exit and verify the backup location.</li>\n<li>Relink missing folders and photos without losing edits.</li>\n<li>Explain previews, Smart Previews, and when each matters.</li>\n<li>Import a card-style shoot with backup copies and prove the backup works.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> Using Move on import from a card, risking the only copy. Use Copy, verify, then format the card in camera.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Backing up the catalog to the same drive and calling it safe.</div>\n<p><strong>Ready-to-Work link:</strong> If you can import, back up, move a folder, and relink without losing edits, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Import",
      "def": "Bringing photos into the catalog via Copy, Add, or Move."
    },
    {
      "term": "Copy (import)",
      "def": "Duplicating files to a chosen destination while importing; standard for cards."
    },
    {
      "term": "Add (import)",
      "def": "Registering files in place without moving them."
    },
    {
      "term": "Preview",
      "def": "A rendered stand-in image Lightroom displays for speed."
    },
    {
      "term": "1:1 preview",
      "def": "A full-resolution preview for checking sharpness at 100%."
    },
    {
      "term": "Smart Preview",
      "def": "A smaller stand-in allowing editing while originals are offline."
    },
    {
      "term": "Catalog backup",
      "def": "A dated copy of the catalog file made on exit; does not include photos."
    },
    {
      "term": "Missing photo",
      "def": "A cataloged photo whose file Lightroom cannot find, marked with a badge."
    },
    {
      "term": "Find Missing Folder",
      "def": "The relink command pointing a missing folder to its new location."
    },
    {
      "term": "Metadata preset",
      "def": "Saved import settings adding copyright and contact info automatically."
    },
    {
      "term": "Destination folder",
      "def": "Where copied imports are written on disk."
    },
    {
      "term": ".lrcat file",
      "def": "The catalog database file itself."
    }
  ],
  "video": {
    "title": "How to Properly Set up a Lightroom Classic Catalog",
    "embedUrl": "https://www.youtube.com/embed/SqwAq3f7W_8",
    "note": "Setting up a Lightroom Classic catalog properly. Configure your catalog backup on exit while you watch, then import your practice photos.",
    "more": [
      {
        "title": "Professional Photographers Lightroom Workflow for importing, organizing and backing up",
        "embedUrl": "https://www.youtube.com/embed/Oc4OrF438n8",
        "url": "https://www.youtube.com/watch?v=Oc4OrF438n8",
        "note": "A professional import, organize, and backup workflow from card to catalog."
      },
      {
        "title": "Lightroom Classic Tutorial For Beginners - Part 1",
        "embedUrl": "https://www.youtube.com/embed/UGxc4EvVZac",
        "url": "https://www.youtube.com/watch?v=UGxc4EvVZac",
        "note": "The Library module complete guide: import through organization."
      },
      {
        "title": "Lightroom Tutorial For Beginners - Top 5 Things Beginners Need to Know",
        "embedUrl": "https://www.youtube.com/embed/srTiuArGnYE",
        "url": "https://www.youtube.com/watch?v=srTiuArGnYE",
        "note": "Top beginner needs including why import matters."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Simulate a card import: copy 10 new photos to a folder named Card Sim. In Lightroom Classic, import them with Copy into Lightroom Practice/2026 Imports, building Standard previews. Apply a metadata preset with your name as creator.</p>",
      "solution": "<p><strong>Rubric:</strong> Photos appear in the new destination folder on disk and in the catalog; metadata shows your name; Card Sim still holds its copies (Copy, not Move).</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Set Catalog Settings &gt; Back Up Catalog to Every time Lightroom exits, with the backup folder inside Lightroom Practice. Quit Lightroom and let the backup run.</p>",
      "solution": "<p><strong>Rubric:</strong> A dated backup zip exists in the Backups folder after quitting; reopening Lightroom shows your catalog intact.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Build 1:1 previews for five photos (Library &gt; Previews &gt; Build 1:1 Previews). Zoom one to 100% and judge sharpness.</p>",
      "solution": "<p><strong>Rubric:</strong> The five photos display instantly at 100% with no loading delay; you can state which is sharpest and why.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Outside Lightroom, rename the 2026 Imports folder to 2026 Imports Moved. Reopen Lightroom, observe the missing-folder badges, and relink with Find Missing Folder.</p>",
      "solution": "<p><strong>Rubric:</strong> Badges clear after relinking; edits and ratings on those photos are unchanged. Rename the folder back inside Lightroom's Folders panel.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Rate three photos with stars and add a keyword to two of them. Quit Lightroom (backup runs). Then open the backup catalog copy and confirm the ratings exist there.</p>",
      "solution": "<p><strong>Rubric:</strong> The backup catalog shows the same stars and keywords, proving the backup protects your work. Return to your main catalog afterward.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Export one imported photo as JPEG (sRGB, quality 85) named import-test.jpg and open it outside Lightroom.</p>",
      "solution": "<p><strong>Rubric:</strong> The JPEG opens correctly and matches the catalog preview. Self-check the file; the app cannot grade photos.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Importing from a memory card should use:",
      "choices": [
        "Copy, verify the copies, then format the card in camera",
        "Move",
        "Add",
        "Delete"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Copy keeps card originals until verified. (b) risks the only copy. (c) leaves files on the card. (d) destroys photos."
    },
    {
      "q": "Catalog backup on exit backs up:",
      "choices": [
        "Photos and catalog",
        "Previews only",
        "The catalog file only; photos need separate backup",
        "The whole drive"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Catalog backups exclude photo files. (a), (b), and (d) overstate or misstate scope."
    },
    {
      "q": "Question-mark badges after moving folders in Explorer mean:",
      "choices": [
        "Photos are deleted",
        "Lightroom cannot find files; relink with Find Missing Folder",
        "Edits are lost",
        "The catalog is corrupt"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Relinking restores paths with edits intact. (a), (c), and (d) misdiagnose it."
    },
    {
      "q": "Smart Previews let you:",
      "choices": [
        "Print larger",
        "Skip importing",
        "Delete originals",
        "Edit while the original drive is disconnected"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Smart Previews stand in for offline originals. (a), (b), and (c) are false."
    },
    {
      "q": "Moving photos inside Lightroom's Folders panel is preferred because:",
      "choices": [
        "It is faster",
        "It compresses files",
        "The catalog tracks the move, avoiding missing photos",
        "It adds keywords"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Tracked moves keep links valid. (a) is incidental. (b) and (d) are false."
    },
    {
      "q": "1:1 previews are mainly for:",
      "choices": [
        "Checking sharpness at 100% without loading delay",
        "Grid browsing speed",
        "Printing",
        "Backup"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Full-resolution previews serve detail checks. (b) uses standard previews. (c) and (d) are unrelated."
    },
    {
      "q": "A catalog backup on the same drive as the catalog:",
      "choices": [
        "Is ideal",
        "Backs up photos too",
        "Needs no testing",
        "Fails if that drive fails; use a different drive when possible"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Same-drive backups share the failure. (a), (b), and (c) are false comforts."
    },
    {
      "q": "Add import is correct when:",
      "choices": [
        "Importing from a card",
        "Photos already live in organized folders on your drive",
        "Files must move",
        "Backing up"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Add registers files in place. (a) needs Copy. (c) describes Move. (d) is a separate task."
    }
  ],
  "studyGuide": "\n<h3>Module 2 — Import and Catalogs: Quick Reference</h3>\n<p><strong>Core idea:</strong> Copy from cards, back up the catalog on exit, relink instead of panicking.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Copy for cards, Add for organized folders, avoid Move.</li>\n<li>Previews: standard for browsing, 1:1 for sharpness, Smart for offline editing.</li>\n<li>Catalog backup on exit to a different drive; photos backed up separately.</li>\n<li>Find Missing Folder relinks with edits intact.</li>\n<li>Move files inside Lightroom so the catalog tracks them.</li>\n</ul>\n<p><strong>Watch out:</strong> Move imports and same-drive backups.</p>\n<p><strong>Self-check:</strong> Import with Copy, prove the exit backup restores ratings, relink a moved folder.</p>\n"
};
