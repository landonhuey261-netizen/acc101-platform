// ado108 - Module 11: Collaboration and Project Performance
module.exports = {
  "number": 11,
  "slug": "collaboration-performance",
  "title": "Collaboration and Project Performance",
  "estTime": "4–5 hours",
  "objectives": [
    "Organize projects for collaboration: naming, bins, sequences, versions.",
    "Share work via Productions, project locking, and handoff packages.",
    "Manage performance on large projects: proxies, cache, render strategies.",
    "Document project state so another editor can continue.",
    "Produce a handoff package another editor could open and finish."
  ],
  "sections": [
    {
      "heading": "Projects Others Can Open",
      "html": "<p>Collaborative projects need: consistent bin structure (Footage/Audio/Graphics/Sequences/Exports), descriptive clip/sequence names, versioned sequences (edit-v3), markers explaining decisions, and a README (project state, open tasks, spec links). Another editor should understand the project in five minutes.</p>\n<p>Productions (Premiere's multi-project system) split large work across linked projects with shared assets. Project locking prevents simultaneous-edit conflicts in shared storage workflows.</p>\n"
    },
    {
      "heading": "Handoff Packages",
      "html": "<p>Handoffs include: project file(s), consolidated media (Project Manager), fonts list/licenses, music licenses, spec sheets, QC reports, and README. Test handoffs by opening them fresh (different folder/machine mindset): missing media, fonts, or plugins announce themselves.</p>\n<p>Plugin/effect dependencies break handoffs: document third-party effects; render-and-replace exotic effects before handoff when collaborators lack them.</p>\n"
    },
    {
      "heading": "Performance at Scale",
      "html": "<p>Large projects slow through media volume, effect stacks, and cache bloat. Strategies: proxies for all heavy media, playback resolution management, render previews for dense sections, media cache on fast SSDs with periodic cleaning, splitting features into Productions/reels. Performance work protects editing judgment on deadline.</p>\n<p>Storage discipline: media on fast drives, project files backed up (versioned), caches disposable. Slow storage masquerades as slow software.</p>\n"
    },
    {
      "heading": "Communication Artifacts",
      "html": "<p>Frame.io-style review links, timestamped notes, and version comparisons keep feedback precise. Comment markers in sequences record decisions at the frames they concern. Collaboration quality equals communication artifact quality.</p>\n<p>Deadline communication: state what is done, what is blocked, and what ships when — in the README and handoff notes, not in chat scrollback.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Organize projects for collaboration: naming, bins, sequences, versions.</li>\n<li>Share work via Productions, project locking, and handoff packages.</li>\n<li>Manage performance on large projects: proxies, cache, render strategies.</li>\n<li>Document project state so another editor can continue.</li>\n<li>Produce a handoff package another editor could open and finish.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> Handing off projects only you can navigate. README + structure + naming carry context.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Skipping the fresh-open test. Missing fonts/media surface at the worst moment.</div>\n<p><strong>Ready-to-Work link:</strong> If another editor could finish your project from the package alone, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Productions",
      "def": "Premiere's multi-project system for large shared work."
    },
    {
      "term": "Project locking",
      "def": "Preventing simultaneous edits to shared projects."
    },
    {
      "term": "README",
      "def": "Project state document: structure, tasks, specs, decisions."
    },
    {
      "term": "Handoff package",
      "def": "Project + media + fonts/licenses + specs + QC + README."
    },
    {
      "term": "Fresh-open test",
      "def": "Opening a handoff cold to expose missing dependencies."
    },
    {
      "term": "Plugin dependency",
      "def": "Third-party effects collaborators may lack."
    },
    {
      "term": "Comment marker",
      "def": "Timeline marker recording decisions/feedback at frames."
    },
    {
      "term": "Media cache management",
      "def": "Fast storage and periodic cleaning for playback performance."
    },
    {
      "term": "Versioned sequences",
      "def": "Numbered edit iterations (edit-v3) preserving history."
    },
    {
      "term": "Review link",
      "def": "Shareable preview for timestamped client feedback."
    },
    {
      "term": "Consolidation",
      "def": "Project Manager gathering used media for handoff/archive."
    },
    {
      "term": "Reel split",
      "def": "Dividing long programs into manageable sections."
    }
  ],
  "video": {
    "title": "Video Editing Course | Miracamp",
    "embedUrl": "https://www.youtube.com/embed/vi9M9eb8bY4",
    "note": "Export and workflow settings in 60 seconds — performance habits for large projects. Organize your handoff alongside it.",
    "more": [
      {
        "title": "Learn EVERYTHING about Premiere Pro | TUTORIAL",
        "embedUrl": "https://www.youtube.com/embed/1-sNJs-MFYo",
        "url": "https://www.youtube.com/watch?v=1-sNJs-MFYo",
        "note": "Complete tutorial workflow organization."
      },
      {
        "title": "50 Video Editing Tips in Adobe Premiere Pro CC (Part One)",
        "embedUrl": "https://www.youtube.com/embed/q0YjFncK85g",
        "url": "https://www.youtube.com/watch?v=q0YjFncK85g",
        "note": "Tips including project organization."
      },
      {
        "title": "Learn Adobe Premiere Pro CC In Ten Minutes (Over The Shoulder Method)",
        "embedUrl": "https://www.youtube.com/embed/BlVWL26HK-8",
        "url": "https://www.youtube.com/watch?v=BlVWL26HK-8",
        "note": "Premiere in ten minutes workflow review."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Reorganize your capstone project: bins (Footage/Audio/Graphics/Sequences/Exports), descriptive names, versioned sequences. Add comment markers explaining three key decisions.</p>",
      "solution": "<p><strong>Rubric:</strong> Structure is navigable in five minutes; markers explain decisions at their frames.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Write README.txt: project purpose, structure, current version, open tasks, spec sheet location, delivery status.</p>",
      "solution": "<p><strong>Rubric:</strong> A stranger could state project status from the README alone.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Consolidate media with Project Manager into a handoff folder. Include fonts list, licenses, spec, QC report, README.</p>",
      "solution": "<p><strong>Rubric:</strong> Handoff folder contains every listed item; media is consolidated, not scattered.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Run the fresh-open test: copy the handoff to a new location, open the project, confirm zero offline media and missing-font warnings. Fix gaps.</p>",
      "solution": "<p><strong>Rubric:</strong> Fresh open is clean; fixes (if any) are documented.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Performance pass: create proxies for heavy media, set playback resolution appropriately, clean media cache. Note playback improvement.</p>",
      "solution": "<p><strong>Rubric:</strong> Timeline plays smoothly; your note quantifies the improvement (dropped frames before/after).</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Export a review MP4 from the handoff copy and verify it matches your delivery version.</p>",
      "solution": "<p><strong>Rubric:</strong> Handoff exports match deliveries. Self-check; the app cannot grade collaboration readiness.</p>"
    }
  ],
  "quiz": [
    {
      "q": "READMEs in handoffs provide:",
      "choices": [
        "Project state another editor can act on in minutes",
        "Marketing",
        "Exports",
        "Captions"
      ],
      "answer": 0,
      "explanation": "Correct: (a). State documentation enables continuation. (b), (c), and (d) are false."
    },
    {
      "q": "Fresh-open tests expose:",
      "choices": [
        "Good structure",
        "Loudness",
        "Missing media, fonts, and plugins before collaborators hit them",
        "Color"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Cold opens reveal dependencies. (a), (b), and (d) miss the point."
    },
    {
      "q": "Project locking prevents:",
      "choices": [
        "Exports",
        "Simultaneous-edit conflicts in shared projects",
        "Proxies",
        "Captions"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Locking serializes shared editing. (a), (c), and (d) are false."
    },
    {
      "q": "Plugin dependencies break handoffs when:",
      "choices": [
        "Effects are native",
        "Media is ProRes",
        "Captions exist",
        "Collaborators lack third-party effects; document or render-and-replace"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Missing plugins break timelines. (a), (b), and (c) are non-issues."
    },
    {
      "q": "Productions suit:",
      "choices": [
        "Single clips",
        "Captions",
        "Large multi-project shared work",
        "Audio only"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Productions scale collaboration. (a), (b), and (d) misstate scope."
    },
    {
      "q": "Media cache belongs on:",
      "choices": [
        "Fast SSD storage with periodic cleaning",
        "Slow archives",
        "Exports folders",
        "Email"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Fast cache smooths playback. (b), (c), and (d) are false."
    },
    {
      "q": "Comment markers record:",
      "choices": [
        "Exports",
        "Bitrates",
        "Fonts",
        "Decisions/feedback at the frames they concern"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Frame-anchored communication. (a), (b), and (c) are unrelated."
    },
    {
      "q": "Versioned sequences preserve:",
      "choices": [
        "Storage",
        "Edit history (edit-v3) for comparison and rollback",
        "Captions",
        "Loudness"
      ],
      "answer": 1,
      "explanation": "Correct: (b). History enables safe iteration. (a), (c), and (d) are false."
    }
  ],
  "studyGuide": "\n<h3>Module 11 — Collaboration and Performance: Quick Reference</h3>\n<p><strong>Core idea:</strong> Structure, README, consolidated handoffs, fresh-open tests, performance discipline.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Bins/names/versions another editor navigates in minutes.</li>\n<li>Handoff = project + media + fonts/licenses + spec + QC + README.</li>\n<li>Fresh-open test before every handoff.</li>\n<li>Proxies, cache on SSDs, playback resolution for scale.</li>\n<li>Document plugin dependencies or render-and-replace.</li>\n</ul>\n<p><strong>Watch out:</strong> Projects only their author can navigate.</p>\n<p><strong>Self-check:</strong> Deliver a handoff package passing the fresh-open test.</p>\n"
};
