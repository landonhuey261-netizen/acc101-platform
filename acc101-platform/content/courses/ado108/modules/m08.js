// ado108 - Module 8: Captions Advanced & Accessibility QC
module.exports = {
  "number": 8,
  "slug": "captions-accessibility-qc",
  "title": "Captions Advanced & Accessibility QC",
  "estTime": "4–5 hours",
  "objectives": [
    "Build broadcast-quality captions: accuracy, timing, reading speed, placement.",
    "Create subtitle files for translation workflows.",
    "QC accessibility: captions, contrast, flashing, audio description readiness.",
    "Deliver caption packages (SRT, burned-in, transcript) consistently.",
    "Run a full accessibility QC pass and document results."
  ],
  "sections": [
    {
      "heading": "Caption Quality Standards",
      "html": "<p>Professional captions meet accuracy (verbatim meaning, correct names/terms), timing (sync within ~0.5 s, minimum display ~1 s, reading speed ≤ ~20 characters/second for adults), segmentation (phrase-boundary breaks, ≤2 lines), and placement (avoid covering faces/action; move when needed). Speaker identification and sound cues complete access.</p>\n<p>QC captions by watching muted at full speed: reading-speed failures and sync drift announce themselves. Caption editors verify against audio, not transcripts alone — ad-libs and overlaps hide in transcripts.</p>\n"
    },
    {
      "heading": "Subtitles and Translation Readiness",
      "html": "<p>Subtitles translate dialogue for other languages; captions include sound information for deaf viewers in the same language. Translation workflows need clean source captions: consistent segmentation, no burned-in text dependence, glossaries for names/terms. SRT exports feed translation tools; timing survives translation when source segmentation is phrase-based.</p>\n<p>Deliverables per language: SRT + burned-in where platforms require. Right-to-left languages and character sets need font/encoding checks (UTF-8).</p>\n"
    },
    {
      "heading": "Accessibility QC Beyond Captions",
      "html": "<p>Full accessibility QC checks: caption accuracy/timing, text contrast in graphics, flashing content (no more than 3 flashes/second — photosensitivity safety), information not conveyed by color alone, and audio description readiness (pauses where description fits, or a described version). Platform/client specs increasingly mandate these checks.</p>\n<p>Audio description: scripted narration in dialogue pauses describing key visuals. Even without a full AD track, narration that verbalizes visuals improves access. Document accessibility decisions in QC reports.</p>\n"
    },
    {
      "heading": "Caption Packages and Consistency",
      "html": "<p>Deliver caption packages: SRT (toggleable), burned-in MP4 (social), transcript (search/SEO/translation source). All three must match: same words, same timing. Version caption files with video versions — mismatched captions after re-edits are a classic delivery failure.</p>\n<p>Re-edits invalidate captions: any timing change requires caption re-sync and re-QC. Treat captions as locked only when picture locks.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Build broadcast-quality captions: accuracy, timing, reading speed, placement.</li>\n<li>Create subtitle files for translation workflows.</li>\n<li>QC accessibility: captions, contrast, flashing, audio description readiness.</li>\n<li>Deliver caption packages (SRT, burned-in, transcript) consistently.</li>\n<li>Run a full accessibility QC pass and document results.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> Re-editing picture after captioning without re-syncing. Picture lock precedes caption lock.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Verifying captions from transcripts alone. Watch muted against audio.</div>\n<p><strong>Ready-to-Work link:</strong> If your muted QC pass finds zero accuracy, timing, or placement faults, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Reading speed",
      "def": "Caption characters per second; ~20 cps maximum for adult viewers."
    },
    {
      "term": "Segmentation",
      "def": "Breaking captions at phrase boundaries into readable lines."
    },
    {
      "term": "Sync tolerance",
      "def": "Caption timing accuracy, about ±0.5 seconds."
    },
    {
      "term": "Subtitle",
      "def": "Translated dialogue text for other-language viewers."
    },
    {
      "term": "Caption package",
      "def": "Matched SRT + burned-in + transcript deliverables."
    },
    {
      "term": "Picture lock",
      "def": "Final edit timing; captions lock after it."
    },
    {
      "term": "Photosensitivity limit",
      "def": "No more than 3 flashes per second for safety."
    },
    {
      "term": "Audio description (AD)",
      "def": "Narration describing visuals in dialogue pauses."
    },
    {
      "term": "Glossary",
      "def": "Name/term list ensuring caption/translation consistency."
    },
    {
      "term": "UTF-8",
      "def": "Text encoding supporting all languages' characters."
    },
    {
      "term": "Contrast ratio",
      "def": "Text/background brightness difference ensuring readability."
    },
    {
      "term": "Described version",
      "def": "A video version including an audio description track."
    }
  ],
  "video": {
    "title": "Premiere Pro FINALLY Added Single Word Captions",
    "embedUrl": "https://www.youtube.com/embed/tsZ1a3JmMHg",
    "note": "Text-based editing workflow powering caption QC. Run your accessibility pass alongside it.",
    "more": [
      {
        "title": "SPEECH TO TEXT in Adobe Premiere Pro 2023 (AUTOMATIC Captions and Subtitles!)",
        "embedUrl": "https://www.youtube.com/embed/kJNqNIx5RIE",
        "url": "https://www.youtube.com/watch?v=kJNqNIx5RIE",
        "note": "Auto captions generation and editing."
      },
      {
        "title": "How To Make Subtitles in Premiere Pro",
        "embedUrl": "https://www.youtube.com/embed/UR_fgtuCB0M",
        "url": "https://www.youtube.com/watch?v=UR_fgtuCB0M",
        "note": "Text panel caption workflows."
      },
      {
        "title": "Animated Captions Inside Premiere Pro: CaptionLab 1.1 Full Tutorial",
        "embedUrl": "https://www.youtube.com/embed/I4gr120Hvls",
        "url": "https://www.youtube.com/watch?v=I4gr120Hvls",
        "note": "Premiere for beginners caption chapters."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Caption vfx.mp4 (or your latest edit) to professional standard in Premiere Pro: accurate words/names, phrase segmentation, ≤2 lines, sound cues, speaker ID where needed.</p>",
      "solution": "<p><strong>Rubric:</strong> Muted watch shows no accuracy errors; lines break at phrases; cues present.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> QC timing: verify sync within ~0.5 s and reading speed (no caption under 1 s unless a single word). Fix violations by merging/extending.</p>",
      "solution": "<p><strong>Rubric:</strong> No flashing captions; sync holds start to finish.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Check placement: move captions covering faces/action or colliding with graphics. Verify contrast over brightest frames.</p>",
      "solution": "<p><strong>Rubric:</strong> Captions never hide faces or collide; contrast holds everywhere.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Export the caption package: captions-final.srt, burned-in MP4, transcript.txt. Verify all three match word-for-word.</p>",
      "solution": "<p><strong>Rubric:</strong> Three deliverables agree exactly; SRT timings match burned-in display.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Run accessibility QC: flashing check (≤3 flashes/s), color-only information check, graphics contrast check. Document in a11y-qc.txt.</p>",
      "solution": "<p><strong>Rubric:</strong> a11y-qc.txt records pass/fail per check with fixes applied.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Make one picture edit (trim 2 s), then re-sync captions and re-export the package as v2. Note what broke before re-sync.</p>",
      "solution": "<p><strong>Rubric:</strong> V2 captions re-sync perfectly; your note shows why picture lock precedes caption lock. Self-check; the app cannot grade accessibility.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Caption reading speed for adults should stay near:",
      "choices": [
        "20 characters per second maximum",
        "40 cps",
        "5 cps",
        "Unlimited"
      ],
      "answer": 0,
      "explanation": "Correct: (a). ~20 cps is readable. (b) flashes past. (c) crawls. (d) fails viewers."
    },
    {
      "q": "Subtitles differ from captions in that subtitles:",
      "choices": [
        "Include sound cues",
        "Are burned in",
        "Translate dialogue; captions add sound info for deaf viewers",
        "Need no timing"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Translation vs access text. (a) describes captions. (b) and (d) are false."
    },
    {
      "q": "Photosensitivity safety limits flashing to:",
      "choices": [
        "10/s",
        "No more than 3 flashes per second",
        "1/s always",
        "Unlimited"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 3/s is the safety ceiling. (a) and (d) endanger. (c) over-restricts."
    },
    {
      "q": "Picture re-edits after captioning require:",
      "choices": [
        "Nothing",
        "New music",
        "Re-export only",
        "Caption re-sync and re-QC"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Timing changes invalidate captions. (a), (b), and (c) ship broken captions."
    },
    {
      "q": "Caption packages must match across:",
      "choices": [
        "Bins",
        "Exports only",
        "SRT, burned-in, and transcript word-for-word",
        "Projects"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Package consistency is the deliverable. (a), (b), and (d) are false."
    },
    {
      "q": "Verifying captions against transcripts alone misses:",
      "choices": [
        "Ad-libs and overlaps present in audio",
        "Names",
        "Timing",
        "Fonts"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Audio holds what transcripts miss. (b), (c), and (d) are checkable in text."
    },
    {
      "q": "Audio description fits narration into:",
      "choices": [
        "Music peaks",
        "Credits only",
        "Silence between videos",
        "Dialogue pauses describing key visuals"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Pauses host description. (a), (b), and (c) misplace AD."
    },
    {
      "q": "Segmentation breaks captions at:",
      "choices": [
        "Random points",
        "Phrase boundaries, ≤2 lines",
        "Every word",
        "Scene cuts only"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Phrase breaks read naturally. (a), (c), and (d) fragment meaning."
    }
  ],
  "studyGuide": "\n<h3>Module 8 — Captions Advanced & Accessibility QC: Quick Reference</h3>\n<p><strong>Core idea:</strong> Accuracy, timing, reading speed, placement — then package consistency and full a11y QC.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>~20 cps max; sync ±0.5 s; phrase segmentation.</li>\n<li>Captions add sound info; subtitles translate.</li>\n<li>≤3 flashes/s; contrast; no color-only meaning.</li>\n<li>SRT + burned-in + transcript must match exactly.</li>\n<li>Picture lock first; re-edits force caption re-sync.</li>\n</ul>\n<p><strong>Watch out:</strong> Captioning before picture lock.</p>\n<p><strong>Self-check:</strong> Deliver a matched caption package with a11y-qc.txt.</p>\n"
};
