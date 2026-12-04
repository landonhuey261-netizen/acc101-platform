// ado107 - Module 11: Export Basics: Codecs, Bitrate & QC
module.exports = {
  "number": 11,
  "slug": "export-basics",
  "title": "Export Basics: Codecs, Bitrate & QC",
  "estTime": "3–4 hours",
  "objectives": [
    "Choose codecs and containers (H.264/MP4, HEVC, ProRes) for destinations.",
    "Set bitrate by resolution/frame rate and compute file sizes.",
    "Use export presets and Media Encoder queues efficiently.",
    "Export vertical and horizontal versions from one project.",
    "Run export QC: play files fully and verify specs."
  ],
  "sections": [
    {
      "heading": "Codecs and Containers",
      "html": "<p>A codec compresses video; a container wraps it. H.264 in MP4 is the universal online delivery format. HEVC (H.265) compresses smaller but encodes slower and plays less universally. ProRes (MOV) is a high-quality editing/archival codec with large files — masters and handoffs, not web uploads. Match Source presets pick sensible defaults; learn what they chose.</p>\n<p>Audio in exports: AAC at 320 kbps for delivery MP4s. Export settings must match sequence size/rate unless deliberately converting (vertical versions export from vertical sequences).</p>\n"
    },
    {
      "heading": "Bitrate and File Size Math",
      "html": "<p>Bitrate (Mbps) is data per second; file size ≈ bitrate × duration ÷ 8 (MB). A 60-second 1080p30 video at 16 Mbps ≈ 120 MB. YouTube recommends about 8 Mbps for 1080p30 SDR uploads (higher for 60 fps/HDR); uploading higher bitrate than needed wastes time without visible gain after platform recompression.</p>\n<p>Variable bitrate (VBR 2-pass) allocates data where motion needs it — better quality per MB, slower encodes. Constant bitrate (CBR) suits streaming specs demanding predictability. For uploads, VBR 2-pass at recommended rates is the quality/size sweet spot.</p>\n"
    },
    {
      "heading": "Presets and Media Encoder",
      "html": "<p>Export presets (YouTube 1080p Full HD, Match Source High Bitrate) encode proven settings. Queue exports to Media Encoder to keep editing while renders run, and batch multiple versions (horizontal, vertical, captioned) in one queue. Name files by version and destination (final-yt-1080.mp4) so deliveries never confuse.</p>\n<p>Render previews (Enter) speed timeline playback but do not change export quality. Exports re-encode from source media regardless of previews (unless Use Previews is checked for speed with slight quality tradeoffs).</p>\n"
    },
    {
      "heading": "Export QC: Trust Nothing",
      "html": "<p>QC every export: play the file start to finish outside Premiere. Check duration, dimensions, frame rate, audio sync, caption presence, black frames, and loudness sanity. Properties panels and MediaInfo-style tools verify specs. Most delivery embarrassments (wrong version, muted audio, missing captions) are caught by one full watch.</p>\n<p>Keep exports organized: Exports folder with dated versions. The file you send is the file you watched — never send unwatched exports.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Choose codecs and containers (H.264/MP4, HEVC, ProRes) for destinations.</li>\n<li>Set bitrate by resolution/frame rate and compute file sizes.</li>\n<li>Use export presets and Media Encoder queues efficiently.</li>\n<li>Export vertical and horizontal versions from one project.</li>\n<li>Run export QC: play files fully and verify specs.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> Sending unwatched exports. One full playback catches most delivery failures.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Uploading ProRes masters to YouTube expecting better quality. Platforms recompress; H.264 at recommended bitrate suffices.</div>\n<p><strong>Ready-to-Work link:</strong> If your exports match specs and survive full playback, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Codec",
      "def": "Compression method for video (H.264, HEVC, ProRes)."
    },
    {
      "term": "Container",
      "def": "File wrapper (MP4, MOV) holding codec streams."
    },
    {
      "term": "Bitrate (Mbps)",
      "def": "Data per second; file size ≈ bitrate × seconds ÷ 8 MB."
    },
    {
      "term": "VBR 2-pass",
      "def": "Variable bitrate analyzing then allocating data for quality per MB."
    },
    {
      "term": "CBR",
      "def": "Constant bitrate for predictable streaming specs."
    },
    {
      "term": "ProRes",
      "def": "High-quality large-file codec for masters and handoffs."
    },
    {
      "term": "HEVC (H.265)",
      "def": "Efficient codec with slower encodes and narrower playback support."
    },
    {
      "term": "Media Encoder",
      "def": "Adobe's queue-based exporter rendering in the background."
    },
    {
      "term": "Preset",
      "def": "Saved export settings for a destination."
    },
    {
      "term": "Use Previews",
      "def": "Export option reusing preview renders for speed."
    },
    {
      "term": "QC (quality control)",
      "def": "Verifying exports by full playback and spec checks."
    },
    {
      "term": "AAC",
      "def": "Standard delivery audio codec in MP4 exports."
    }
  ],
  "video": {
    "title": "How to Export a Video in Adobe Premiere Pro (Best YouTube Settings)",
    "embedUrl": "https://www.youtube.com/embed/B9T_aPmNepA",
    "note": "Export settings for best YouTube quality: bitrate and presets. Export your versions alongside it.",
    "more": [
      {
        "title": "Best Video Export Settings Adobe Premiere Pro CC 2020 For Youtube",
        "embedUrl": "https://www.youtube.com/embed/5WAreBd9fpQ",
        "url": "https://www.youtube.com/watch?v=5WAreBd9fpQ",
        "note": "Best render settings for crisp exports."
      },
      {
        "title": "10 Shortcuts I Use Every Time I Open Premiere Pro",
        "embedUrl": "https://www.youtube.com/embed/UfTqLJHfdHQ",
        "url": "https://www.youtube.com/watch?v=UfTqLJHfdHQ",
        "note": "Shortcuts including export workflow speed."
      },
      {
        "title": "Video Editing Course | Miracamp",
        "embedUrl": "https://www.youtube.com/embed/vi9M9eb8bY4",
        "url": "https://www.youtube.com/watch?v=vi9M9eb8bY4",
        "note": "Premiere export settings in 60 seconds."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Compute in a text file: file size for 90 s at 12 Mbps; bitrate needed for a 200 MB file lasting 120 s; frames in the 90 s video at 30 fps.</p>",
      "solution": "<p><strong>Rubric:</strong> Answers: 135 MB (12×90÷8); about 13.3 Mbps (200×8÷120); 2700 frames. Arithmetic shown.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> In Premiere Pro, export captioned-60 as final-yt-1080.mp4: H.264, 1920×1080, VBR 2-pass about 16 Mbps, AAC 320 kbps. Note the actual file size vs your prediction.</p>",
      "solution": "<p><strong>Rubric:</strong> File size lands near prediction (about 120 MB for 60 s at 16 Mbps); settings match the brief.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Queue three exports in Media Encoder: horizontal 1080p, vertical 1080×1920 (from a vertical sequence), and a small 720p preview. Let the queue run while you keep editing.</p>",
      "solution": "<p><strong>Rubric:</strong> All three files render; names identify version/destination; editing continued during renders.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> QC each export: play fully outside Premiere; verify duration, size, rate, audio sync, captions. Log results in qc.txt.</p>",
      "solution": "<p><strong>Rubric:</strong> qc.txt records pass/fail per file per check; failures have fixes noted.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Compare the 720p preview and 1080p export on your phone. Note where quality differences matter and where they vanish.</p>",
      "solution": "<p><strong>Rubric:</strong> Your note identifies at least one visible difference and one invisible one at phone size.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Fix any QC failures, re-export, and update qc.txt to all-pass. Archive exports with dated names.</p>",
      "solution": "<p><strong>Rubric:</strong> Final qc.txt shows all checks passed on the exact files archived. Self-check; the app cannot watch your exports.</p>"
    }
  ],
  "quiz": [
    {
      "q": "File size for 60 seconds at 16 Mbps is about:",
      "choices": [
        "120 MB",
        "60 MB",
        "960 MB",
        "16 MB"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 16 × 60 ÷ 8 = 120 MB. (b), (c), and (d) miscompute."
    },
    {
      "q": "VBR 2-pass beats CBR for uploads because it:",
      "choices": [
        "Encodes faster",
        "Adds captions",
        "Allocates data where motion needs it, improving quality per MB",
        "Shrinks audio"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Two-pass allocation optimizes quality. (a) is backwards. (b) and (d) are unrelated."
    },
    {
      "q": "ProRes is best for:",
      "choices": [
        "Web uploads",
        "Masters and handoffs needing high quality",
        "Social previews",
        "Captions"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Large high-quality masters. (a) and (c) want H.264. (d) is text."
    },
    {
      "q": "Media Encoder queues help by:",
      "choices": [
        "Improving color",
        "Adding effects",
        "Fixing audio",
        "Rendering in the background while editing continues"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Background rendering preserves editing time. (a), (b), and (c) are false."
    },
    {
      "q": "The codec/container pair for universal online delivery is:",
      "choices": [
        "ProRes/MOV",
        "HEVC/MKV",
        "H.264/MP4",
        "Raw/AVI"
      ],
      "answer": 2,
      "explanation": "Correct: (c). H.264 MP4 plays everywhere. (a) is masters. (b) and (d) lack universal support."
    },
    {
      "q": "Export QC's highest-value step is:",
      "choices": [
        "Playing the file fully outside Premiere",
        "Checking file size",
        "Renaming files",
        "Archiving"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Full playback catches version/sync/caption failures. (b), (c), and (d) are secondary."
    },
    {
      "q": "Bitrate for a 200 MB, 120-second file is about:",
      "choices": [
        "8 Mbps",
        "20 Mbps",
        "1.7 Mbps",
        "13.3 Mbps"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 200 × 8 ÷ 120 ≈ 13.3 Mbps. (a), (b), and (c) miscompute."
    },
    {
      "q": "Use Previews trades:",
      "choices": [
        "Audio for video",
        "Slight quality for export speed by reusing preview renders",
        "Captions for titles",
        "Nothing"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Speed vs pristine re-encode. (a), (c), and (d) misstate."
    }
  ],
  "studyGuide": "\n<h3>Module 11 — Export Basics: Quick Reference</h3>\n<p><strong>Core idea:</strong> H.264/MP4 for delivery, bitrate math for sizes, Media Encoder queues, full-watch QC.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Size (MB) ≈ Mbps × seconds ÷ 8.</li>\n<li>VBR 2-pass for uploads; ProRes for masters.</li>\n<li>Queue horizontal/vertical/preview versions together.</li>\n<li>Name files by version and destination.</li>\n<li>QC = full playback + spec verification, logged.</li>\n</ul>\n<p><strong>Watch out:</strong> Unwatched exports sent to clients/platforms.</p>\n<p><strong>Self-check:</strong> Deliver final-yt-1080.mp4 with an all-pass qc.txt.</p>\n"
};
