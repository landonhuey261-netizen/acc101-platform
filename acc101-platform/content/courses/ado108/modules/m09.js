// ado108 - Module 9: Delivery Specifications
module.exports = {
  "number": 9,
  "slug": "delivery-specs",
  "title": "Delivery Specifications",
  "estTime": "4–5 hours",
  "objectives": [
    "Read delivery spec sheets: codec, resolution, frame rate, loudness, captions, naming.",
    "Build export presets matching broadcast, streaming, and social specs.",
    "Create masters and derivatives (ProRes master, H.264 deliveries).",
    "Handle frame-rate and resolution conversions deliberately.",
    "Deliver a spec-compliant package with documentation."
  ],
  "sections": [
    {
      "heading": "Reading a Spec Sheet",
      "html": "<p>Delivery specs define: container/codec (ProRes 422 HQ MOV, H.264 MP4), resolution/frame rate (1920×1080 29.97, 3840×2160 23.976), audio (stereo/mono, 48 kHz, loudness target + true peak), captions (sidecar format, embedded), file naming, and QC tolerances. Every line is testable; deliver exactly what the sheet says, not approximations.</p>\n<p>Common destinations: broadcast (ProRes or XDCAM, −23 LUFS R128, embedded captions), streaming platforms (H.264/HEVC uploads, −14 LUFS ballpark, SRT), social (vertical/square variants, burned-in captions, safe zones). Specs evolve; always request the current sheet.</p>\n"
    },
    {
      "heading": "Masters and Derivatives",
      "html": "<p>Master files preserve maximum quality (ProRes 422 HQ or 4444) for archiving and future derivatives. Deliveries derive from masters: H.264 uploads, social crops, broadcast conversions. Never derive deliveries from compressed deliveries — generational loss compounds.</p>\n<p>Version control: masters named with date/version; derivatives reference master versions in QC notes. A re-delivery from the master beats re-editing from a compressed copy every time.</p>\n"
    },
    {
      "heading": "Conversions Done Deliberately",
      "html": "<p>Frame-rate conversions (23.976↔29.97↔25) need deliberate methods: Premiere interprets/converts with frame blending or optical flow options; broadcast conversions may need standards conversion care. Resolution conversions scale cleanly down; upscaling invents no detail. Aspect conversions reframe, never stretch.</p>\n<p>Audio sample rates: 48 kHz is video standard; 44.1 kHz music converts on import. Deliver audio at spec sample rate/bit depth (48 kHz/24-bit typical for masters).</p>\n"
    },
    {
      "heading": "Naming and Documentation",
      "html": "<p>File naming follows spec patterns (Client_Project_Version_Date). Delivery packages include: media files, caption files, QC report, loudness measurements, license documentation. Documentation proves compliance; undocumented deliveries invite rejection and rework.</p>\n<p>Confirm delivery method (upload portal, drive link) and deadlines with spec confirmation. Professional delivery is logistics plus media.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Read delivery spec sheets: codec, resolution, frame rate, loudness, captions, naming.</li>\n<li>Build export presets matching broadcast, streaming, and social specs.</li>\n<li>Create masters and derivatives (ProRes master, H.264 deliveries).</li>\n<li>Handle frame-rate and resolution conversions deliberately.</li>\n<li>Deliver a spec-compliant package with documentation.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> Delivering 'close enough' specs. Spec sheets are testable contracts; match every line.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Deriving deliveries from compressed copies. Always derive from masters.</div>\n<p><strong>Ready-to-Work link:</strong> If every spec line verifies against your files, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Spec sheet",
      "def": "Document defining codec, resolution, loudness, captions, naming for delivery."
    },
    {
      "term": "Master file",
      "def": "Maximum-quality archive file (e.g., ProRes 422 HQ) sourcing derivatives."
    },
    {
      "term": "Derivative",
      "def": "Delivery file made from the master for a destination."
    },
    {
      "term": "Generational loss",
      "def": "Quality degradation from re-compressing compressed files."
    },
    {
      "term": "23.976 / 29.97",
      "def": "Fractional frame rates from NTSC broadcast heritage."
    },
    {
      "term": "48 kHz",
      "def": "Standard audio sample rate for video."
    },
    {
      "term": "Embedded captions",
      "def": "Caption data inside the media file (broadcast style)."
    },
    {
      "term": "Standards conversion",
      "def": "Converting between frame-rate/region standards carefully."
    },
    {
      "term": "Optical flow",
      "def": "Frame interpolation method for rate/speed conversions."
    },
    {
      "term": "QC tolerance",
      "def": "Allowed deviation from spec values."
    },
    {
      "term": "Delivery package",
      "def": "Media + captions + QC/loudness docs + licenses."
    },
    {
      "term": "Naming pattern",
      "def": "Spec-defined file naming convention."
    }
  ],
  "video": {
    "title": "How to Export a Video in Adobe Premiere Pro (Best YouTube Settings)",
    "embedUrl": "https://www.youtube.com/embed/B9T_aPmNepA",
    "note": "Export settings for platform quality targets. Build your spec presets alongside it.",
    "more": [
      {
        "title": "Best Video Export Settings Adobe Premiere Pro CC 2020 For Youtube",
        "embedUrl": "https://www.youtube.com/embed/5WAreBd9fpQ",
        "url": "https://www.youtube.com/watch?v=5WAreBd9fpQ",
        "note": "Render settings for crisp deliveries."
      },
      {
        "title": "How to Change Target Loudness in Premiere Pro (Auto Match)",
        "embedUrl": "https://www.youtube.com/embed/icwXCgXqJTU",
        "url": "https://www.youtube.com/watch?v=icwXCgXqJTU",
        "note": "Loudness targets within delivery specs."
      },
      {
        "title": "How to Add Subtitles Tutorial | Premiere Pro 2020",
        "embedUrl": "https://www.youtube.com/embed/XOM2_Sifl7s",
        "url": "https://www.youtube.com/watch?v=XOM2_Sifl7s",
        "note": "Social caption delivery considerations."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Write a delivery spec sheet (spec.txt) for your capstone client: codec, resolution, frame rate, loudness, captions, naming for three destinations (broadcast, YouTube, social vertical).</p>",
      "solution": "<p><strong>Rubric:</strong> Every line is testable (numbers, formats); destinations differ appropriately (loudness, captions, aspect).</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Export a ProRes 422 HQ master (master-v1.mov) of your latest edit. Verify resolution/rate/audio specs in file properties.</p>",
      "solution": "<p><strong>Rubric:</strong> Master matches spec; file is large (ProRes) and plays flawlessly.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Derive deliveries from the master: YouTube H.264 (−14 LUFS) and broadcast-style file (−23 LUFS) with matching caption packages.</p>",
      "solution": "<p><strong>Rubric:</strong> Derivatives trace to master-v1; loudness measurements match each spec.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Convert one deliverable's frame rate deliberately (for example 30 → 25 fps sequence export). Inspect pans for judder; choose conversion settings consciously.</p>",
      "solution": "<p><strong>Rubric:</strong> Conversion plays acceptably; your settings choice is documented with judder observations.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Name all files per your spec pattern and assemble the delivery package folder: media, captions, QC report, loudness report, licenses.</p>",
      "solution": "<p><strong>Rubric:</strong> Package contents match spec.txt line by line; names follow the pattern.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Verify every spec line against the package (write pass/fail per line in delivery-check.txt). Fix failures from the master.</p>",
      "solution": "<p><strong>Rubric:</strong> delivery-check.txt shows all-pass on final files. Self-check; the app cannot verify specs for you.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Spec sheets are best treated as:",
      "choices": [
        "Testable contracts matched line by line",
        "Suggestions",
        "Marketing",
        "Optional"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Every line verifies. (b), (c), and (d) invite rejection."
    },
    {
      "q": "Derivatives should be made from:",
      "choices": [
        "Previous deliveries",
        "Previews",
        "Master files",
        "Proxies"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Masters prevent generational loss. (a), (b), and (d) degrade quality."
    },
    {
      "q": "Generational loss comes from:",
      "choices": [
        "Masters",
        "Re-compressing already-compressed files",
        "Captions",
        "Naming"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Compression compounds. (a), (c), and (d) are false."
    },
    {
      "q": "Video audio sample rate standard is:",
      "choices": [
        "44.1 kHz",
        "22 kHz",
        "96 kHz only",
        "48 kHz"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 48 kHz is the video standard. (a) is music CD rate. (b) and (c) are wrong defaults."
    },
    {
      "q": "Aspect conversions should:",
      "choices": [
        "Stretch",
        "Crop randomly",
        "Reframe deliberately",
        "Letterbox always"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Reframing preserves subjects. (a) distorts. (b) and (d) are careless."
    },
    {
      "q": "Broadcast loudness (R128) vs streaming differs by about:",
      "choices": [
        "9 LU (−23 vs −14)",
        "1 LU",
        "20 LU",
        "0 LU"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 9 LU separates targets. (b), (c), and (d) miscompute."
    },
    {
      "q": "Delivery packages include:",
      "choices": [
        "Media only",
        "Project files",
        "Screenshots",
        "Media, captions, QC/loudness reports, licenses"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Documentation proves compliance. (a), (b), and (c) are incomplete."
    },
    {
      "q": "Upscaling resolution:",
      "choices": [
        "Adds detail",
        "Invents no detail; downscaling is clean",
        "Fixes judder",
        "Improves loudness"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Upscaling cannot create information. (a), (c), and (d) are false."
    }
  ],
  "studyGuide": "\n<h3>Module 9 — Delivery Specifications: Quick Reference</h3>\n<p><strong>Core idea:</strong> Spec sheets as contracts, masters sourcing derivatives, deliberate conversions, documented packages.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Every spec line is testable — match them all.</li>\n<li>ProRes masters; H.264 derivatives; never derive from compressed copies.</li>\n<li>48 kHz audio; reframe aspect conversions.</li>\n<li>Naming patterns and QC docs complete packages.</li>\n<li>Request current spec sheets; specs evolve.</li>\n</ul>\n<p><strong>Watch out:</strong> 'Close enough' deliveries and compressed-copy derivatives.</p>\n<p><strong>Self-check:</strong> Deliver a spec-verified package with delivery-check.txt.</p>\n"
};
