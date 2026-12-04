// ado108 - Module 10: QC and Versioning
module.exports = {
  "number": 10,
  "slug": "qc-and-versioning",
  "title": "QC and Versioning",
  "estTime": "4–5 hours",
  "objectives": [
    "Run structured QC: picture, audio, captions, specs, file integrity.",
    "Version deliveries and track changes between versions.",
    "Catch common failures: black frames, sync drift, loudness misses, caption breaks.",
    "Write QC reports clients can act on.",
    "QC a delivery package and fix all failures from masters."
  ],
  "sections": [
    {
      "heading": "Structured QC Passes",
      "html": "<p>Professional QC runs separate passes: picture (black frames, freezes, artifacts, framing), audio (sync, loudness, dropouts, clipping), captions (accuracy, timing, placement), specs (codec, resolution, rate, naming), integrity (files play start-to-finish, checksums where required). Separate passes catch what combined watching misses.</p>\n<p>Automated QC tools flag loudness, black frames, and spec violations; human passes catch story, sync feel, and caption meaning. Both layers together constitute delivery-grade QC.</p>\n"
    },
    {
      "heading": "Common Failure Patterns",
      "html": "<p>Black frames from timeline gaps; audio sync drift on long programs; loudness misses from last-minute gain changes; caption breaks after re-edits; wrong-version deliveries; vertical crops cutting faces. Each failure pattern has a prevention: ripple discipline, sync checks at head/middle/tail, loudness re-measure after any audio change, caption re-sync after picture changes, version naming, safe-zone checks.</p>\n<p>QC checklists encode these preventions. Checklists beat memory under deadline pressure — that is why broadcasters mandate them.</p>\n"
    },
    {
      "heading": "Versioning Discipline",
      "html": "<p>Versions increment with changes: v1, v2, v3 — never overwrite delivered files. Change logs record what changed per version (trim, loudness fix, caption update). Clients approve versions; approvals reference version numbers. 'Final' without a version number is a future argument.</p>\n<p>Keep masters per version; derivatives regenerate from the approved master version. Archive superseded versions separately from current deliveries.</p>\n"
    },
    {
      "heading": "QC Reports That Work",
      "html": "<p>Reports state: file verified, spec line, measured value, pass/fail, fix applied. Measurements beat adjectives ('loudness −23.2 LUFS, TP −1.3 dBTP, PASS' over 'sounds good'). Reports travel with deliveries as compliance proof.</p>\n<p>Failed QC loops back: fix from masters, re-export, re-QC the failed lines plus neighbors (fixes break adjacent things). Delivery happens when the report is all-pass on the exact shipped files.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Run structured QC: picture, audio, captions, specs, file integrity.</li>\n<li>Version deliveries and track changes between versions.</li>\n<li>Catch common failures: black frames, sync drift, loudness misses, caption breaks.</li>\n<li>Write QC reports clients can act on.</li>\n<li>QC a delivery package and fix all failures from masters.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> One combined watch as 'QC'. Separate passes catch separate failure classes.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Overwriting delivered files with fixes. Version increments; change logs record why.</div>\n<p><strong>Ready-to-Work link:</strong> If your report proves every spec line on the shipped files, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "QC pass",
      "def": "A single-focus verification run (picture, audio, captions, specs)."
    },
    {
      "term": "Sync drift",
      "def": "Audio/video alignment slipping over long programs."
    },
    {
      "term": "Checksum",
      "def": "Hash verifying file integrity after transfer."
    },
    {
      "term": "Change log",
      "def": "Record of what changed per version."
    },
    {
      "term": "Version increment",
      "def": "Numbering deliveries v1, v2… without overwriting."
    },
    {
      "term": "Black frame detection",
      "def": "Automated flagging of unintended black frames."
    },
    {
      "term": "Head/middle/tail check",
      "def": "Sync verification at three program points."
    },
    {
      "term": "Automated QC",
      "def": "Software flagging loudness/spec/black-frame violations."
    },
    {
      "term": "Re-QC loop",
      "def": "Fix, re-export, re-verify failed lines plus neighbors."
    },
    {
      "term": "Compliance proof",
      "def": "Measurements documenting spec adherence."
    },
    {
      "term": "Superseded version",
      "def": "Replaced delivery archived separately from current."
    },
    {
      "term": "Delivery gate",
      "def": "All-pass QC report required before shipping."
    }
  ],
  "video": {
    "title": "50 Video Editing Tips in Adobe Premiere Pro CC (Part One)",
    "embedUrl": "https://www.youtube.com/embed/q0YjFncK85g",
    "note": "Editing tips including QC habits professionals use. Run your structured QC alongside it.",
    "more": [
      {
        "title": "10 Shortcuts I Use Every Time I Open Premiere Pro",
        "embedUrl": "https://www.youtube.com/embed/UfTqLJHfdHQ",
        "url": "https://www.youtube.com/watch?v=UfTqLJHfdHQ",
        "note": "Shortcuts speeding QC passes."
      },
      {
        "title": "Learn EVERYTHING about Premiere Pro | TUTORIAL",
        "embedUrl": "https://www.youtube.com/embed/1-sNJs-MFYo",
        "url": "https://www.youtube.com/watch?v=1-sNJs-MFYo",
        "note": "Complete workflow review for QC context."
      },
      {
        "title": "Video Editing Course | Miracamp",
        "embedUrl": "https://www.youtube.com/embed/vi9M9eb8bY4",
        "url": "https://www.youtube.com/watch?v=vi9M9eb8bY4",
        "note": "Export settings verification habits."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Write a QC checklist (qc-checklist.txt) with picture, audio, captions, specs, and integrity sections tailored to your delivery package.</p>",
      "solution": "<p><strong>Rubric:</strong> Sections cover black frames, sync (head/middle/tail), loudness, caption sync, codec/rate, naming, full playback.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Run QC passes on your delivery package. Record measured values (loudness, true peak, duration, resolution) per file in qc-report.txt.</p>",
      "solution": "<p><strong>Rubric:</strong> Report contains numbers and pass/fail per line, not adjectives.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Introduce three faults deliberately (2 s black gap, +3 dB gain, caption offset) in a copy. Run QC and confirm your checklist catches all three.</p>",
      "solution": "<p><strong>Rubric:</strong> All three planted faults are caught and logged with correct diagnoses.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Fix the faults from the master, export as v2 with a change log entry, and re-QC failed lines plus neighbors.</p>",
      "solution": "<p><strong>Rubric:</strong> V2 passes all lines; change log records the three fixes.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Verify sync at head, middle, and tail of your longest file. Document drift (or its absence) in frames.</p>",
      "solution": "<p><strong>Rubric:</strong> Three-point sync documented numerically.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Archive v1 (superseded) separately; mark v2 as the delivery gate version with its all-pass report.</p>",
      "solution": "<p><strong>Rubric:</strong> Versions are distinct; only v2 + report constitute the delivery. Self-check; the app cannot run your QC.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Separate QC passes catch:",
      "choices": [
        "Failure classes combined watching misses",
        "Nothing extra",
        "Only specs",
        "Only captions"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Focused passes find focused failures. (b), (c), and (d) understate."
    },
    {
      "q": "Sync drift checks belong at:",
      "choices": [
        "Head only",
        "Tail only",
        "Head, middle, and tail",
        "Exports"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Three-point checks reveal drift. (a) and (b) miss progression. (d) is false."
    },
    {
      "q": "Overwriting delivered files with fixes causes:",
      "choices": [
        "Efficiency",
        "Version confusion and unprovable approvals",
        "Better QC",
        "Smaller archives"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Overwrites destroy traceability. (a), (c), and (d) are false."
    },
    {
      "q": "QC reports should state:",
      "choices": [
        "Adjectives",
        "Opinions",
        "File names only",
        "Measured values with pass/fail per spec line"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Measurements prove compliance. (a), (b), and (c) do not."
    },
    {
      "q": "After fixing a QC failure, re-QC:",
      "choices": [
        "Nothing",
        "Everything from scratch always",
        "Failed lines plus neighbors",
        "Only audio"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Fixes break adjacent things. (a) ships regressions. (b) wastes time. (d) is partial."
    },
    {
      "q": "Black frames in exports usually come from:",
      "choices": [
        "Timeline gaps",
        "Codecs",
        "Captions",
        "Loudness"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Gaps render black. (b), (c), and (d) are false."
    },
    {
      "q": "Change logs record:",
      "choices": [
        "Opinions",
        "File sizes",
        "Deadlines",
        "What changed per version and why"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Change history enables approvals. (a), (b), and (c) miss the purpose."
    },
    {
      "q": "Automated QC complements human passes by:",
      "choices": [
        "Replacing them",
        "Flagging loudness/spec/black frames while humans judge meaning",
        "Adding captions",
        "Mixing audio"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Layers together reach delivery grade. (a), (c), and (d) misstate."
    }
  ],
  "studyGuide": "\n<h3>Module 10 — QC and Versioning: Quick Reference</h3>\n<p><strong>Core idea:</strong> Separate passes, measured reports, version discipline, re-QC loops.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Picture, audio, captions, specs, integrity — separate passes.</li>\n<li>Sync at head/middle/tail; loudness after any audio change.</li>\n<li>Versions increment; change logs explain; never overwrite deliveries.</li>\n<li>Reports: measured values, pass/fail, fixes.</li>\n<li>Re-QC failed lines plus neighbors after fixes.</li>\n</ul>\n<p><strong>Watch out:</strong> Single-watch QC and overwritten 'finals'.</p>\n<p><strong>Self-check:</strong> Deliver v2 behind an all-pass QC report.</p>\n"
};
