// ado107 - Module 10: Captions and Accessibility
module.exports = {
  "number": 10,
  "slug": "captions-and-accessibility",
  "title": "Captions and Accessibility",
  "estTime": "3–4 hours",
  "objectives": [
    "Generate and edit captions with speech-to-text and the Text panel.",
    "Style captions for readability and position them safely.",
    "Export sidecar caption files (SRT) and burned-in versions appropriately.",
    "Add accessibility practices: caption accuracy, speaker ID, sound cues.",
    "Deliver a captioned video with an SRT and verify both."
  ],
  "sections": [
    {
      "heading": "Why Captions Are Non-Negotiable",
      "html": "<p>Captions serve deaf and hard-of-hearing viewers, muted autoplay audiences, and anyone in noisy or quiet spaces. Most social video plays muted; captions carry the message. Accurate captions also feed search and translation. Auto-captions start the job; human editing finishes it — names, homophones, and punctuation need review.</p>\n<p>Premiere's speech-to-text (Text panel, Transcribe) generates a transcript and caption track. Text-based editing and captions share the transcript: fixing words improves both.</p>\n"
    },
    {
      "heading": "Editing Captions Well",
      "html": "<p>Caption rules: short lines (about 42 characters), synced to speech, broken at phrase boundaries, speaker changes marked when ambiguous, meaningful sounds noted ([music], [laughter]) for accessibility. Reading speed matters: captions flashing too fast fail viewers; merge or extend durations.</p>\n<p>Edit in the Text panel: correct words, split/merge segments, adjust timing. Check names and technical terms against your script. Captions are content, not decoration — accuracy is respect for viewers.</p>\n"
    },
    {
      "heading": "Styling and Placement",
      "html": "<p>Caption track styles control font, size, background, and position. Default bottom-center suits most video; move captions when lower-thirds or action occupy the bottom. High contrast (white text, dark background or outline) survives bright scenes. Burned-in captions (open captions) render into video for social feeds; sidecar files (SRT) let platforms toggle and translate.</p>\n<p>Deliver both when possible: SRT sidecar for YouTube (toggleable, searchable) plus burned-in for social autoplay. Export captions via Text panel Export or Export Media caption options; verify the SRT opens and times align.</p>\n"
    },
    {
      "heading": "Accessibility Beyond Captions",
      "html": "<p>Audio description narrates visual information for blind viewers; full description needs separate tracks, but clear narration that verbalizes key visuals helps everyone. Avoid flashing content (photosensitivity), keep text contrast high, and do not convey information by color alone in graphics.</p>\n<p>Accessibility is audience size: captioned, readable video reaches more people and satisfies client/platform requirements increasingly written into briefs and law. Build it in from the first edit, not as an afterthought.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Generate and edit captions with speech-to-text and the Text panel.</li>\n<li>Style captions for readability and position them safely.</li>\n<li>Export sidecar caption files (SRT) and burned-in versions appropriately.</li>\n<li>Add accessibility practices: caption accuracy, speaker ID, sound cues.</li>\n<li>Deliver a captioned video with an SRT and verify both.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> Publishing raw auto-captions with wrong names. Human-edit every caption track.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Captions colliding with lower-thirds. Reposition one; both must read clearly.</div>\n<p><strong>Ready-to-Work link:</strong> If a muted viewer gets the full message, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Caption track",
      "def": "Timeline track holding timed caption segments."
    },
    {
      "term": "Speech-to-text",
      "def": "Automatic transcription generating captions for editing."
    },
    {
      "term": "SRT",
      "def": "Sidecar caption file platforms can toggle, search, and translate."
    },
    {
      "term": "Burned-in (open) captions",
      "def": "Captions rendered into the video pixels, always visible."
    },
    {
      "term": "Closed captions",
      "def": "Toggleable captions delivered as data (sidecar or embedded)."
    },
    {
      "term": "Speaker identification",
      "def": "Marking who speaks when it is ambiguous."
    },
    {
      "term": "Sound cues",
      "def": "Bracketed notes like [music] conveying meaningful sounds."
    },
    {
      "term": "Reading speed",
      "def": "How fast captions must be read; too fast fails viewers."
    },
    {
      "term": "Audio description",
      "def": "Narration describing visual information for blind viewers."
    },
    {
      "term": "Transcript",
      "def": "Full text of spoken words, shared by captions and text editing."
    },
    {
      "term": "Caption style",
      "def": "Saved font/size/background/position settings for captions."
    },
    {
      "term": "Photosensitivity",
      "def": "Risk from flashing content; avoid rapid flashes."
    }
  ],
  "video": {
    "title": "SPEECH TO TEXT in Adobe Premiere Pro 2023 (AUTOMATIC Captions and Subtitles!)",
    "embedUrl": "https://www.youtube.com/embed/kJNqNIx5RIE",
    "note": "Auto captions workflow in Premiere. Transcribe your video and edit captions alongside it.",
    "more": [
      {
        "title": "How To Make Subtitles in Premiere Pro",
        "embedUrl": "https://www.youtube.com/embed/UR_fgtuCB0M",
        "url": "https://www.youtube.com/watch?v=UR_fgtuCB0M",
        "note": "Auto captions with the Text panel in depth."
      },
      {
        "title": "How to Add Subtitles Tutorial | Premiere Pro 2020",
        "embedUrl": "https://www.youtube.com/embed/XOM2_Sifl7s",
        "url": "https://www.youtube.com/watch?v=XOM2_Sifl7s",
        "note": "Adobe in a Minute on social media captions."
      },
      {
        "title": "FireCut: Captions",
        "embedUrl": "https://www.youtube.com/embed/NkCEjmI3Mbk",
        "url": "https://www.youtube.com/watch?v=NkCEjmI3Mbk",
        "note": "Speech-to-text caption generation steps."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In Premiere Pro, open the Text panel on color-60 and transcribe the sequence. Create a caption track from the transcript.</p>",
      "solution": "<p><strong>Rubric:</strong> A caption track exists with timed segments matching speech.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Human-edit every caption: fix names, homophones, punctuation; split long lines to about 42 characters at phrase boundaries; add [music] where music matters.</p>",
      "solution": "<p><strong>Rubric:</strong> No caption exceeds comfortable reading length; names are correct; sound cues present.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Style captions: white text on dark background, readable size. Reposition any caption colliding with lower-thirds.</p>",
      "solution": "<p><strong>Rubric:</strong> Captions read over the brightest frame; no collisions with titles.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Export captions as captions.srt from the Text panel. Open the SRT in a text editor and verify timings and text.</p>",
      "solution": "<p><strong>Rubric:</strong> The SRT contains numbered, timed entries matching your edited captions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Export captioned-60.mp4 with captions burned in. Watch it fully muted on your phone.</p>",
      "solution": "<p><strong>Rubric:</strong> The muted viewing conveys the full message; captions sync with speech.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Fix any sync or accuracy issues found muted, re-export SRT + MP4 v2, and keep both with the project.</p>",
      "solution": "<p><strong>Rubric:</strong> V2 files are consistent with each other. Self-check; the app cannot grade caption accuracy — your muted watch does.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Raw auto-captions fail viewers because:",
      "choices": [
        "Names and homophones err; human editing is required",
        "They are too accurate",
        "They sync perfectly",
        "They include sound cues"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Auto output needs review. (b), (c), and (d) praise what is absent."
    },
    {
      "q": "Sidecar SRT captions differ from burned-in in that SRTs:",
      "choices": [
        "Render into pixels",
        "Are always visible",
        "Let platforms toggle, search, and translate captions",
        "Need no timing"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Sidecars are data; burned-in are pixels. (a) and (b) describe burned-in. (d) is false."
    },
    {
      "q": "Caption lines should be about:",
      "choices": [
        "100 characters",
        "42 characters, broken at phrase boundaries",
        "One word",
        "Full paragraphs"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Short phrase-broken lines read well. (a) and (d) overwhelm. (c) fragments meaning."
    },
    {
      "q": "[music] in captions is:",
      "choices": [
        "Decoration",
        "A title",
        "An error",
        "A sound cue conveying meaningful audio for deaf viewers"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Sound cues carry audio information. (a), (b), and (c) misclassify."
    },
    {
      "q": "Captions colliding with lower-thirds are fixed by:",
      "choices": [
        "Deleting captions",
        "Muting audio",
        "Repositioning captions or titles so both read",
        "Exporting smaller"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Both text systems must coexist. (a) sacrifices access. (b) and (d) are irrelevant."
    },
    {
      "q": "Muted autoplay viewing tests:",
      "choices": [
        "Whether captions carry the full message",
        "Audio mix",
        "Frame rate",
        "Color"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Muted viewing is the caption acid test. (b), (c), and (d) are other checks."
    },
    {
      "q": "Speaker identification matters when:",
      "choices": [
        "One speaker only",
        "Music plays",
        "Captions burn in",
        "Multiple speakers make attribution ambiguous"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Ambiguity needs labels. (a), (b), and (c) do not require it."
    },
    {
      "q": "Audio description serves:",
      "choices": [
        "Deaf viewers",
        "Blind viewers by narrating visual information",
        "Editors",
        "Platforms"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Description verbalizes visuals. (a) describes captions. (c) and (d) are wrong audiences."
    }
  ],
  "studyGuide": "\n<h3>Module 10 — Captions and Accessibility: Quick Reference</h3>\n<p><strong>Core idea:</strong> Auto-generate, human-edit, style for contrast, deliver SRT plus burned-in.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Transcribe in the Text panel; edit names, breaks, timing.</li>\n<li>~42 characters per line; phrase boundaries; sound cues.</li>\n<li>White on dark; avoid lower-third collisions.</li>\n<li>SRT for platforms; burned-in for muted social feeds.</li>\n<li>Muted phone watch is the acceptance test.</li>\n</ul>\n<p><strong>Watch out:</strong> Raw auto-captions published unedited.</p>\n<p><strong>Self-check:</strong> Deliver captioned-60 v2 + captions.srt verified muted.</p>\n"
};
