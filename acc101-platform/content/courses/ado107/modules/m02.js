// ado107 - Module 2: Import and Organize Media
module.exports = {
  "number": 2,
  "slug": "import-and-organize",
  "title": "Import and Organize Media",
  "estTime": "3–4 hours",
  "objectives": [
    "Import media into bins and add markers, labels, and metadata.",
    "Set In and Out points in the Source Monitor for three-point editing.",
    "Create proxies for smooth playback of high-resolution footage.",
    "Find clips fast with search and bin organization.",
    "Assemble a selects sequence from organized bins and export it."
  ],
  "sections": [
    {
      "heading": "Bins Are Your Filing System",
      "html": "<p>Bins organize media inside the Project panel: by day, location, subject, or selects. Import whole folders to keep structure, then refine: rename clips meaningfully, add label colors for status (select, maybe, reject), and write short descriptions in metadata. Future editing speed is decided at import.</p>\n<p>Watch every clip once during organization. Mark In (I) and Out (O) points around usable sections in the Source Monitor; subclips preserve those ranges as separate items. Editing from selects beats scrubbing raw hours in the Timeline.</p>\n"
    },
    {
      "heading": "Three-Point Editing",
      "html": "<p>Three-point editing sets three of four points — source In, source Out, timeline In, timeline Out — and Premiere calculates the fourth. Set source In/Out, move the playhead, then Insert (,) or Overwrite (.) the clip into the sequence. This is the fastest precise assembly method and the professional default.</p>\n<p>Insert pushes later clips right; Overwrite replaces what is under the new clip. Choose deliberately: assembly usually wants Insert early and Overwrite for replacements. Dragging clips works but three-point editing is repeatable and exact.</p>\n"
    },
    {
      "heading": "Proxies for Smooth Playback",
      "html": "<p>4K and high-frame-rate footage can stutter on modest computers. Proxies are lower-resolution stand-ins Premiere creates for editing; toggle proxies on for smooth playback, off for final quality checks. Exports always use full-resolution originals. Create proxies at import or later via right-click, then Proxy, then Create Proxies.</p>\n<p>Proxies change nothing about your edit decisions — cuts and effects transfer to originals automatically. Stuttering playback causes bad timing decisions, so proxy early when footage is heavy.</p>\n"
    },
    {
      "heading": "Markers and Search",
      "html": "<p>Markers flag moments: good takes, sync points, caption cues. Clip markers travel with clips; sequence markers note timeline moments. Project panel search filters by name and metadata, finding clips across bins instantly. Organization plus search turns a media pile into a library.</p>\n<p>Name sequences by version (rough-v1, fine-v2) and keep selects sequences separate from edit sequences. Version discipline prevents editing the wrong timeline — a rite of passage best skipped.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Import media into bins and add markers, labels, and metadata.</li>\n<li>Set In and Out points in the Source Monitor for three-point editing.</li>\n<li>Create proxies for smooth playback of high-resolution footage.</li>\n<li>Find clips fast with search and bin organization.</li>\n<li>Assemble a selects sequence from organized bins and export it.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> Editing from raw unorganized bins, scrubbing the same dead footage repeatedly.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Dragging every clip by mouse instead of three-point editing with In/Out points.</div>\n<p><strong>Ready-to-Work link:</strong> If you can find any clip in seconds and insert it precisely, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Bin",
      "def": "A folder inside the Project panel organizing media."
    },
    {
      "term": "In/Out points",
      "def": "Start and end marks (I/O) defining the used range of a clip."
    },
    {
      "term": "Subclip",
      "def": "A saved In–Out range treated as its own clip."
    },
    {
      "term": "Three-point editing",
      "def": "Setting three of source/timeline In/Out points; Premiere computes the fourth."
    },
    {
      "term": "Insert edit",
      "def": "Placing a clip pushing later clips right (comma key)."
    },
    {
      "term": "Overwrite edit",
      "def": "Placing a clip replacing timeline content beneath it (period key)."
    },
    {
      "term": "Proxy",
      "def": "A low-resolution stand-in for smooth editing; exports use originals."
    },
    {
      "term": "Marker",
      "def": "A flagged moment on a clip or sequence."
    },
    {
      "term": "Label color",
      "def": "A color tag marking clip status such as select or reject."
    },
    {
      "term": "Selects sequence",
      "def": "A timeline holding chosen usable sections for editing."
    },
    {
      "term": "Metadata",
      "def": "Descriptive data: names, descriptions, ratings on clips."
    },
    {
      "term": "Media cache",
      "def": "Temporary files Premiere generates for playback; safe to clean."
    }
  ],
  "video": {
    "title": "PREMIERE PRO TUTORIAL | For Beginners + Work Files Included!",
    "embedUrl": "https://www.youtube.com/embed/JGobj8RGMs4",
    "note": "A beginner project walkthrough with work files: import, bins, and first assembly. Organize your practice bins alongside it.",
    "more": [
      {
        "title": "Premiere Pro Tutorial for Beginners (Learn in 20 Minutes!)",
        "embedUrl": "https://www.youtube.com/embed/ab_PevyQPYs",
        "url": "https://www.youtube.com/watch?v=ab_PevyQPYs",
        "note": "Learn Premiere in 20 minutes — import and organize chapters."
      },
      {
        "title": "Quick Beginner Tip: Set In & Out Points in Adobe Premiere Pro CC",
        "embedUrl": "https://www.youtube.com/embed/nx4TeBW608U",
        "url": "https://www.youtube.com/watch?v=nx4TeBW608U",
        "note": "Setting In and Out points quickly in the Source Monitor."
      },
      {
        "title": "Learn EVERYTHING about Premiere Pro | TUTORIAL",
        "embedUrl": "https://www.youtube.com/embed/1-sNJs-MFYo",
        "url": "https://www.youtube.com/watch?v=1-sNJs-MFYo",
        "note": "A complete Premiere tutorial for bin and sequence habits."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In Premiere Pro, reorganize practice-01: create bins Footage, Audio, Selects, Sequences. Rename three clips descriptively and label two as selects (green) and one as reject (red).</p>",
      "solution": "<p><strong>Rubric:</strong> Bins exist; renamed clips are findable by search; labels show select/reject status at a glance.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Watch each clip in the Source Monitor. Set In/Out points around the best section of three clips and make subclips named for their content.</p>",
      "solution": "<p><strong>Rubric:</strong> Subclips play only the chosen sections; names describe content without opening them.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Assemble a 30–45 second sequence using three-point editing only: set source In/Out, position the playhead, Insert. No mouse-dragging clips into place.</p>",
      "solution": "<p><strong>Rubric:</strong> The sequence contains your subclips in order with no gaps; you can state Insert vs Overwrite and used Insert deliberately.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Add markers: one clip marker on a good moment, one sequence marker labeled Music Start. Find a clip using Project panel search.</p>",
      "solution": "<p><strong>Rubric:</strong> Markers appear in the Markers panel; search finds the clip across bins instantly.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> If any clip is 4K or stutters, create proxies for it and toggle proxies on. Note playback smoothness before/after. If all clips are light, create proxies for one clip anyway to learn the toggle.</p>",
      "solution": "<p><strong>Rubric:</strong> Proxy badge/toggle works; playback is smooth with proxies on; exports still use originals.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Export the selects sequence as selects-01.mp4 (H.264 Match Source) and play it outside Premiere.</p>",
      "solution": "<p><strong>Rubric:</strong> The MP4 matches your subclip assembly with no gaps or black frames. Self-check; the app cannot grade edits.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Insert edit differs from Overwrite in that Insert:",
      "choices": [
        "Pushes later clips right to make room",
        "Replaces timeline content",
        "Deletes clips",
        "Adds effects"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Insert shifts; Overwrite replaces. (b) describes Overwrite. (c) and (d) are false."
    },
    {
      "q": "Three-point editing sets:",
      "choices": [
        "Three effects",
        "Three tracks",
        "Three of source/timeline In/Out points; the fourth is calculated",
        "Three markers"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Three points define the fourth. (a), (b), and (d) misstate it."
    },
    {
      "q": "Proxies improve:",
      "choices": [
        "Export quality",
        "Playback smoothness while editing; exports use originals",
        "Audio levels",
        "Captions"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Stand-ins speed editing only. (a), (c), and (d) are false."
    },
    {
      "q": "Subclips preserve:",
      "choices": [
        "Whole files",
        "Effects",
        "Exports",
        "Chosen In–Out ranges as separate items"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Ranges become reusable items. (a), (b), and (c) misdescribe them."
    },
    {
      "q": "Label colors in bins communicate:",
      "choices": [
        "File size",
        "Frame rate",
        "Clip status such as select or reject",
        "Audio channels"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Labels are status tags. (a), (b), and (d) are metadata, not labels."
    },
    {
      "q": "Editing from selects beats raw bins because:",
      "choices": [
        "Usable sections are pre-chosen; no repeated scrubbing of dead footage",
        "Selects export faster",
        "Selects add effects",
        "Raw bins cannot play"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Pre-selection saves decision time. (b), (c), and (d) are false."
    },
    {
      "q": "Sequence markers differ from clip markers in that sequence markers:",
      "choices": [
        "Travel with clips",
        "Add captions",
        "Sync audio",
        "Mark timeline moments such as music starts"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Sequence markers annotate the timeline. (a) describes clip markers. (b) and (c) are other tools."
    },
    {
      "q": "Media cache files are:",
      "choices": [
        "Originals",
        "Temporary playback files safe to clean",
        "Exports",
        "Projects"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Cache regenerates as needed. (a), (c), and (d) misclassify it."
    }
  ],
  "studyGuide": "\n<h3>Module 2 — Import and Organize: Quick Reference</h3>\n<p><strong>Core idea:</strong> Bins, In/Out selects, three-point edits, and proxies make assembly fast and precise.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Bins by subject/status; rename and label clips at import.</li>\n<li>I/O marks usable ranges; subclips preserve them.</li>\n<li>Insert pushes right; Overwrite replaces — choose deliberately.</li>\n<li>Proxies smooth playback; exports use originals.</li>\n<li>Markers and search find moments instantly.</li>\n</ul>\n<p><strong>Watch out:</strong> Mouse-drag assembly from unorganized raw bins.</p>\n<p><strong>Self-check:</strong> Assemble selects-01.mp4 with three-point edits only.</p>\n"
};
