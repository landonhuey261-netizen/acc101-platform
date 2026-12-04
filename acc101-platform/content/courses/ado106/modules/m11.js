// ado106 - Module 11: Backup, Archive & Disaster Recovery
module.exports = {
  "number": 11,
  "slug": "backup-and-archive",
  "title": "Backup, Archive & Disaster Recovery",
  "estTime": "3–4 hours",
  "objectives": [
    "Apply 3-2-1 backup to photos, catalog, presets, and exports.",
    "Calculate storage needs for RAW shoots and backup copies.",
    "Restore a catalog backup and relink photos after a simulated failure.",
    "Archive finished shoots with exports and notes.",
    "Prove a full restore works from backup copies alone."
  ],
  "sections": [
    {
      "heading": "What Must Be Backed Up",
      "html": "<p>Four things matter: photo files (originals), the catalog (.lrcat plus its backups), presets and settings, and finished exports/deliverables. Catalog backups alone protect edits, not photos. Photo backups alone protect files, not edits. A backup plan covers all four or it covers nothing that matters.</p>\n<p>Lightroom settings (presets, templates) live in the Lightroom settings folder; back it up or rebuild presets from scratch after a crash. Exports can be regenerated from catalog + photos, but client-delivered files should be archived as sent.</p>\n"
    },
    {
      "heading": "3-2-1 and Storage Math",
      "html": "<p>3-2-1: three copies, two media types, one off-site. For photos: working drive, local backup drive, cloud or off-site drive. Sync services mirror deletions, so versioned backup (dated copies) beats pure sync for disaster recovery.</p>\n<p>Do the math before shoots: 500 RAW files at 30 MB each is 15 GB per shoot; three copies is 45 GB. Annual volume times three is your real storage budget. Cheap drives fail; budget for replacement cycles, not just capacity.</p>\n"
    },
    {
      "heading": "Restore Drills",
      "html": "<p>A backup is proven by restoring: open the backup catalog, relink photos to the backup drive copy, export a photo. Drill this on a test folder before disaster does it for real. Catalog backups are zipped .lrcat files; unzip, open via File, then Open Catalog, and point missing folders to backup locations.</p>\n<p>Simulated failure drill: rename the working photo folder, open the backup catalog, relink to the backup copy, export. If any step surprises you, your plan has a hole — fix it while the stakes are zero.</p>\n"
    },
    {
      "heading": "Archiving Finished Work",
      "html": "<p>Archive per shoot: originals, catalog snapshot or exported catalog, final exports, and a readme (client, date, deliverables, settings). Cold archives move to slower, cheaper storage with checksums or periodic verification. An archive you cannot open is a rumor.</p>\n<p>Keep archives findable: consistent naming (2026-12-02_Client_Project) across folders, catalogs, and backups. Future retrieval is the archive's only job.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Apply 3-2-1 backup to photos, catalog, presets, and exports.</li>\n<li>Calculate storage needs for RAW shoots and backup copies.</li>\n<li>Restore a catalog backup and relink photos after a simulated failure.</li>\n<li>Archive finished shoots with exports and notes.</li>\n<li>Prove a full restore works from backup copies alone.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> Backing up the catalog but not the photos (or the reverse). Both, plus presets.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Never testing a restore. Untested backups fail silently.</div>\n<p><strong>Ready-to-Work link:</strong> If you can rebuild your catalog from backups alone, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "3-2-1 backup",
      "def": "Three copies, two media types, one off-site."
    },
    {
      "term": "Catalog backup",
      "def": "Dated zipped copy of the .lrcat file made on exit."
    },
    {
      "term": "Versioned backup",
      "def": "Dated copies preserving history, unlike mirroring sync."
    },
    {
      "term": "Restore drill",
      "def": "Practicing recovery from backups before a real failure."
    },
    {
      "term": "Archive",
      "def": "Closed-shoot bundle: originals, catalog data, exports, readme."
    },
    {
      "term": "Off-site copy",
      "def": "A backup stored away from the working location (cloud or remote drive)."
    },
    {
      "term": "Storage math",
      "def": "Files × size × copies = real storage budget."
    },
    {
      "term": "Settings backup",
      "def": "Preserving presets and templates in the Lightroom settings folder."
    },
    {
      "term": "Checksum",
      "def": "A fingerprint verifying file integrity over time."
    },
    {
      "term": "Cold storage",
      "def": "Slower, cheaper storage for archives rarely accessed."
    },
    {
      "term": "Relink on restore",
      "def": "Pointing a restored catalog at backup photo locations."
    },
    {
      "term": "Mirroring",
      "def": "Sync copying current state including deletions; not versioned backup."
    }
  ],
  "video": {
    "title": "Professional Photographers Lightroom Workflow for importing, organizing and backing up",
    "embedUrl": "https://www.youtube.com/embed/Oc4OrF438n8",
    "note": "Import, organize, and back up like a professional — the backup discipline this module drills. Set up your second copy while you watch.",
    "more": [
      {
        "title": "How to Properly Set up a Lightroom Classic Catalog",
        "embedUrl": "https://www.youtube.com/embed/SqwAq3f7W_8",
        "url": "https://www.youtube.com/watch?v=SqwAq3f7W_8",
        "note": "Catalog setup whose backup settings you will now verify."
      },
      {
        "title": "Lightroom Classic Tutorial For Beginners - Part 1",
        "embedUrl": "https://www.youtube.com/embed/UGxc4EvVZac",
        "url": "https://www.youtube.com/watch?v=UGxc4EvVZac",
        "note": "Library structure that archives build on."
      },
      {
        "title": "Lightroom Tutorial For Beginners - Top 5 Things Beginners Need to Know",
        "embedUrl": "https://www.youtube.com/embed/srTiuArGnYE",
        "url": "https://www.youtube.com/watch?v=srTiuArGnYE",
        "note": "Beginner essentials including protecting your work."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Calculate: your practice set has N photos averaging S MB. Compute total GB and the 3-copy total. Write the math in a text file with your real numbers.</p>",
      "solution": "<p><strong>Rubric:</strong> Arithmetic is correct (N × S ÷ 1024 ≈ GB; ×3 for three copies) using your measured file sizes.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Copy your Lightroom Practice folder (photos + catalog + backups) to a second location (external drive or cloud folder). Copy your Lightroom presets/settings folder too, or export your presets.</p>",
      "solution": "<p><strong>Rubric:</strong> The second location holds photos, catalog, and presets; file counts match the source.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Simulate failure: rename the working Photos folder to Photos-HIDDEN. Open the backup catalog from the second location and relink photos to the backup copy.</p>",
      "solution": "<p><strong>Rubric:</strong> The backup catalog opens with edits and ratings intact; relinking clears all missing badges.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> From the restored backup catalog, export one photo as restored.jpg and compare it with an earlier export of the same photo.</p>",
      "solution": "<p><strong>Rubric:</strong> The restored export matches the earlier edit, proving the backup reproduces your work.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Restore normal operation: rename Photos-HIDDEN back, reopen the main catalog, confirm health. Write a readme for the archive: contents, locations, restore steps.</p>",
      "solution": "<p><strong>Rubric:</strong> Main catalog healthy; readme.txt lets a stranger perform the restore without you.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Schedule your ongoing routine in writing: catalog backup on exit, photo backup after each import, monthly restore spot-check. Save as backup-routine.txt.</p>",
      "solution": "<p><strong>Rubric:</strong> The routine names what, where, and how often for photos, catalog, and presets. Self-check the restore evidence; the app cannot grade it.</p>"
    }
  ],
  "quiz": [
    {
      "q": "600 RAW files at 25 MB each total about:",
      "choices": [
        "15 GB",
        "1.5 GB",
        "150 GB",
        "6 GB"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 600 × 25 MB = 15,000 MB ≈ 15 GB. (b), (c), and (d) miscompute."
    },
    {
      "q": "Three copies of that 15 GB shoot need about:",
      "choices": [
        "15 GB",
        "30 GB",
        "45 GB",
        "60 GB"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 15 × 3 = 45 GB. (a), (b), and (d) miscompute."
    },
    {
      "q": "Catalog backup without photo backup leaves you:",
      "choices": [
        "Fully protected",
        "With edits pointing at missing files after a drive failure",
        "With photos but no edits",
        "With previews only"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Both halves are required. (a) is false comfort. (c) reverses it. (d) understates."
    },
    {
      "q": "Mirroring sync fails as backup because:",
      "choices": [
        "It is slow",
        "It costs money",
        "It needs previews",
        "Deletions and corruption propagate to every copy"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Versioned backups preserve history; mirrors do not. (a), (b), and (c) miss the point."
    },
    {
      "q": "A restore drill proves:",
      "choices": [
        "Backup size",
        "Catalog speed",
        "That recovery actually works before a real failure",
        "Export quality"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Drills surface holes safely. (a), (b), and (d) are not drill purposes."
    },
    {
      "q": "Presets survive a crash only if you backed up:",
      "choices": [
        "The Lightroom settings/presets folder (or exported presets)",
        "Photos",
        "Previews",
        "Exports"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Presets live in settings storage. (b), (c), and (d) do not contain them."
    },
    {
      "q": "Off-site copies protect against:",
      "choices": [
        "Slow drives",
        "Bad keywords",
        "Clipping",
        "Fire, theft, and site disasters affecting local copies"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Site loss needs remote copies. (a), (b), and (c) are unrelated."
    },
    {
      "q": "An archive readme exists so that:",
      "choices": [
        "Files compress",
        "A stranger (or future you) can restore and understand the archive",
        "Exports speed up",
        "Catalogs shrink"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Documentation makes archives usable. (a), (c), and (d) are false."
    }
  ],
  "studyGuide": "\n<h3>Module 11 — Backup and Archive: Quick Reference</h3>\n<p><strong>Core idea:</strong> Photos, catalog, presets, exports — three copies, tested restores, documented archives.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Back up all four: photos, catalog, presets/settings, deliverables.</li>\n<li>3-2-1 with versioned copies; sync alone is not backup.</li>\n<li>Storage math: files × size × 3 copies.</li>\n<li>Drill restores: backup catalog + relink + export proof.</li>\n<li>Archive with readme: contents, locations, restore steps.</li>\n</ul>\n<p><strong>Watch out:</strong> Catalog-only backups and untested restore hopes.</p>\n<p><strong>Self-check:</strong> Restore from backup alone and export restored.jpg matching the original edit.</p>\n"
};
