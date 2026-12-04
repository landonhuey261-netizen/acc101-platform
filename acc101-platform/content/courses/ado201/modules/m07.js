// ado201 - Module 7: Audition, Media Encoder & Delivery Review
module.exports = {
  "number": 7,
  "slug": "audition-media-encoder-delivery-review",
  "title": "Audition, Media Encoder & Delivery Review",
  "estTime": "3–4 hours",
  "objectives": [
    "Review waveform and multitrack editing, noise reduction, and audio restoration in Audition.",
    "Review EQ, dynamics, loudness, and export settings for clean dialogue and mixes.",
    "Review Media Encoder queues, presets, watch folders, and batch delivery.",
    "Review delivery QC for video, audio, captions, file naming, and masters.",
    "Produce the portfolio audio cleanup/export output."
  ],
  "sections": [
    {
      "heading": "Waveform Cleanup Before Multitrack Polish",
      "html": "<p>Audition's Waveform Editor works destructively on a single file, so keep an untouched original and edit a copy. The Spectral Frequency Display shows sound as frequency over time, letting you see hum, hiss, clicks, and mouth noises that are hard to hear in a waveform alone. Capture a noise print from a noise-only section before applying Noise Reduction, and preview with Output Noise Only to confirm you are removing noise, not voice.</p>\n<p>Restoration order matters: remove DC offset and rumble with a high-pass filter, reduce broadband noise gently, repair clicks and pops, then shape tone. Aggressive noise reduction creates watery artefacts that sound worse than the original noise. Clean means intelligible and natural, not silent at any cost.</p>"
    },
    {
      "heading": "EQ, Dynamics, and Loudness",
      "html": "<p>Parametric EQ cuts problem frequencies and adds clarity: high-pass filters remove rumble below speech, narrow cuts tame resonances, and gentle presence lifts intelligibility. Dynamics processing — compression, limiting, gating — evens levels so quiet words survive and loud peaks do not clip. A noise gate can silence pauses, but set thresholds carefully or word endings will chop off.</p>\n<p>Delivery loudness is measured, not guessed. Dialogue should sit consistently, peaks must stay below clipping, and platform loudness targets differ for podcast, broadcast, and social video. Review meters and loudness statistics before export; ears adapt and lie, measurements do not.</p>"
    },
    {
      "heading": "Multitrack Sessions and Round-Tripping",
      "html": "<p>The Multitrack Editor mixes clips on tracks with clip gain, track effects, automation, and buses. It is the right place for dialogue, music, and effects balance. Round-tripping from Premiere Pro through Edit Clip in Audition keeps picture and sound connected, but destructive waveform edits still demand backup copies.</p>\n<p>Name tracks and clips by role, keep music and effects on separate tracks, and print a mix only after solo/mute checks. A tidy session is what lets you revise a mix when a client asks for one line louder.</p>"
    },
    {
      "heading": "Media Encoder and Batch Delivery",
      "html": "<p>Media Encoder renders queues of jobs from Premiere Pro sequences, After Effects compositions, and standalone files. Presets store format, codec, bitrate, frame rate, and output settings; custom presets make repeated deliveries consistent. Watch folders automate encoding for files dropped into a folder. Queue order, output paths, and naming templates prevent overwritten or misplaced exports.</p>\n<p>Choose codecs by destination: H.264 MP4 for broad online delivery, high-quality masters for archive, WAV for uncompressed audio, MP3 or AAC where compressed audio is specified. VBR 2-pass improves quality at a given file size but takes longer; CBR suits constrained streaming. Frame rate should match the source unless the brief says otherwise.</p>"
    },
    {
      "heading": "Delivery QC: The Last Creative Step",
      "html": "<p>QC is a structured watch/listen of the exported file, not the timeline. Check duration, resolution, frame rate, audio channels, loudness, captions, spelling in titles, safe margins, black frames, missing media, and file naming against the brief. Open the file outside the editing app, on the kind of device the audience will use.</p>\n<p>Keep masters separate from delivery files. A master preserves quality for future versions; delivery files are sized for platforms. The app cannot grade your mix or export; your QC checklist, loudness readout, and full playback are the evidence.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Spectral Frequency Display",
      "def": "A view of audio as frequency over time, used to see and repair noise visually."
    },
    {
      "term": "Noise print",
      "def": "A sample of noise-only audio used to teach Noise Reduction what to remove."
    },
    {
      "term": "High-pass filter",
      "def": "An EQ filter removing low frequencies such as rumble below speech."
    },
    {
      "term": "Compressor",
      "def": "Dynamics processing that reduces the gap between loud and quiet sounds."
    },
    {
      "term": "Limiter",
      "def": "A dynamics processor preventing peaks from exceeding a ceiling."
    },
    {
      "term": "Loudness",
      "def": "Perceived overall level, measured for delivery rather than judged by peaks alone."
    },
    {
      "term": "Multitrack session",
      "def": "An Audition mix of clips on tracks with effects, automation, and buses."
    },
    {
      "term": "Preset",
      "def": "Saved export settings for format, codec, bitrate, and output options."
    },
    {
      "term": "Watch folder",
      "def": "A Media Encoder folder that automatically encodes files dropped into it."
    },
    {
      "term": "VBR 2-pass",
      "def": "Variable bitrate encoding analysing the file first for better quality at a target size."
    },
    {
      "term": "Master file",
      "def": "A high-quality archive export kept beside platform delivery files."
    },
    {
      "term": "QC",
      "def": "Quality control: structured checking of the exported file against the brief."
    }
  ],
  "video": {
    "title": "How to Reduce Noise and Restore Audio in Adobe Audition",
    "embedUrl": "https://www.youtube.com/embed/w7GNBosIWnQ",
    "note": "Watch the spectral noise-reduction workflow, then note how export mode and delivery checks catch problems before files leave the studio.",
    "more": [
      {
        "title": "How to Remove Noise - Wind Noise, Mouth Clicks, Background Noise & Static - Adobe Audition Tutorial",
        "url": "https://www.youtube.com/watch?v=n4FHoi1cs_s"
      },
      {
        "title": "How to use export mode in Premiere Pro",
        "url": "https://www.youtube.com/watch?v=2Tn9ZMgCk6I"
      },
      {
        "title": "Exporting & Delivering Projects",
        "url": "https://www.youtube.com/watch?v=Khp2bhxuNm4"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1 — Noise cleanup on a copy.</strong> Open Adobe Audition. Duplicate a noisy voice recording, open the copy in the Waveform Editor, capture a noise print from a noise-only section, apply gentle Noise Reduction, and preview Output Noise Only to confirm voice is not being removed. Save/export: save the cleaned WAV and keep the untouched original WAV. Self-check against this checklist before marking it done: noise is reduced without watery artefacts, voice remains natural, peaks do not clip, and the original file is unchanged. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Audition and save the editable source/session file before exporting. Step 2: Export exactly as specified (save the cleaned WAV and keep the untouched original WAV) and reopen/play the exported file to confirm it matches the brief. Step 3: Self-check — noise is reduced without watery artefacts, voice remains natural, peaks do not clip, and the original file is unchanged. If any item fails, fix the source/session and export again; do not hide a source problem in the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2 — Spectral repair.</strong> Open Adobe Audition. Use the Spectral Frequency Display to find and repair clicks, hum, or a short unwanted sound. Zoom in, select the artefact narrowly, and repair only that region. Save/export: export a repaired WAV and save a before/after screenshot or note of the repaired region. Self-check against this checklist before marking it done: the artefact is gone or reduced, surrounding speech is intact, and no new chirps or holes appear on playback. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Audition and save the editable source/session file before exporting. Step 2: Export exactly as specified (export a repaired WAV and save a before/after screenshot or note of the repaired region) and reopen/play the exported file to confirm it matches the brief. Step 3: Self-check — the artefact is gone or reduced, surrounding speech is intact, and no new chirps or holes appear on playback. If any item fails, fix the source/session and export again; do not hide a source problem in the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3 — Dialogue mix.</strong> Open Adobe Audition. Build a multitrack session with dialogue, music, and one effect track. Balance levels, add a high-pass filter to dialogue rumble, compress gently, and duck music under speech with automation or sidechain-style volume moves. Save/export: save the multitrack session and export a stereo WAV mix. Self-check against this checklist before marking it done: dialogue is intelligible on laptop speakers, music supports without masking, peaks stay below clipping, and track names identify every role. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Audition and save the editable source/session file before exporting. Step 2: Export exactly as specified (save the multitrack session and export a stereo WAV mix) and reopen/play the exported file to confirm it matches the brief. Step 3: Self-check — dialogue is intelligible on laptop speakers, music supports without masking, peaks stay below clipping, and track names identify every role. If any item fails, fix the source/session and export again; do not hide a source problem in the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4 — Loudness and delivery export.</strong> Open Adobe Audition. Measure the mix loudness, adjust gain or limiting to a sensible delivery level without clipping, and export a WAV master plus an MP3 or AAC delivery file as briefed. Save/export: save the WAV master and the compressed delivery file with matching filenames. Self-check against this checklist before marking it done: loudness readout is recorded, no clipping occurs, both files play fully, and the compressed file does not sound distorted. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Audition and save the editable source/session file before exporting. Step 2: Export exactly as specified (save the WAV master and the compressed delivery file with matching filenames) and reopen/play the exported file to confirm it matches the brief. Step 3: Self-check — loudness readout is recorded, no clipping occurs, both files play fully, and the compressed file does not sound distorted. If any item fails, fix the source/session and export again; do not hide a source problem in the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5 — Batch delivery queue.</strong> Open Adobe Media Encoder. Queue three exports from one source: web MP4, vertical social MP4 if briefed, and a high-quality master. Use presets, set output paths deliberately, and start the queue. Save/export: save the three exported files in a delivery folder with clear names. Self-check against this checklist before marking it done: each file has correct dimensions, frame rate, duration, and audio; no export overwrote another; the queue shows no errors. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Media Encoder and save the editable source/session file before exporting. Step 2: Export exactly as specified (save the three exported files in a delivery folder with clear names) and reopen/play the exported file to confirm it matches the brief. Step 3: Self-check — each file has correct dimensions, frame rate, duration, and audio; no export overwrote another; the queue shows no errors. If any item fails, fix the source/session and export again; do not hide a source problem in the export.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6 — Portfolio audio cleanup/export.</strong> Open Adobe Premiere Pro, Adobe Audition, and Adobe Media Encoder. Take the portfolio video audio into Audition, clean dialogue, return or mix the improved audio, then export final video through Media Encoder. Watch and listen to the exported file completely. Save/export: save the Audition session, cleaned WAV, final MP4, and master video file. Self-check against this checklist before marking it done: dialogue is clean and consistent, captions still match, loudness is even, and the exported MP4 passes the delivery QC checklist. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Premiere Pro, Adobe Audition, and Adobe Media Encoder and save the editable source/session file before exporting. Step 2: Export exactly as specified (save the Audition session, cleaned WAV, final MP4, and master video file) and reopen/play the exported file to confirm it matches the brief. Step 3: Self-check — dialogue is clean and consistent, captions still match, loudness is even, and the exported MP4 passes the delivery QC checklist. If any item fails, fix the source/session and export again; do not hide a source problem in the export.</p>"
    }
  ],
  "quiz": [
    {
      "module": 7,
      "q": "Before applying Audition Noise Reduction, capture a noise print from:",
      "choices": [
        "A section containing only the noise to be removed",
        "The loudest speech peak",
        "The whole file including dialogue",
        "A silent digital black section"
      ],
      "answer": 0,
      "explanation": "Correct: (a). The noise print teaches the effect what the background noise sounds like. (b) is wrong: speech peaks teach the effect to remove voice. (c) is wrong: including dialogue removes wanted signal. (d) is wrong: digital silence contains no room noise to learn."
    },
    {
      "module": 7,
      "q": "Output Noise Only preview is used to check that:",
      "choices": [
        "The file is loud enough",
        "The material being removed is noise, not voice",
        "Captions are timed",
        "The export folder is correct"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Hearing the removed signal reveals over-processing before it is applied. (a) is wrong: loudness is measured separately. (c) is wrong: captions are a video workflow check. (d) is wrong: output paths are export settings."
    },
    {
      "module": 7,
      "q": "A high-pass filter on dialogue mainly removes:",
      "choices": [
        "Sibilance in the high frequencies",
        "All background music",
        "Low-frequency rumble below the speech range",
        "Stereo width"
      ],
      "answer": 2,
      "explanation": "Correct: (c). High-pass filtering cleans rumble while leaving speech fundamentals intact. (a) is wrong: sibilance needs de-essing or targeted EQ. (b) is wrong: music balance is a mix decision. (d) is wrong: stereo width is not removed by a high-pass filter."
    },
    {
      "module": 7,
      "q": "Aggressive noise reduction often creates:",
      "choices": [
        "Perfect studio silence",
        "Higher sample rates",
        "Automatic captions",
        "Watery artefacts that sound worse than the original noise"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Over-reduction damages the wanted signal along with the noise. (a) is wrong: perfect silence from noisy location audio is unrealistic. (b) is wrong: sample rate is a file setting, not a cleanup result. (c) is wrong: captions are not generated by noise reduction."
    },
    {
      "module": 7,
      "q": "Media Encoder watch folders are useful because they:",
      "choices": [
        "Automatically encode files dropped into a designated folder with chosen presets",
        "Edit dialogue automatically",
        "Replace project backups",
        "Convert PDFs to video"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Watch folders automate repeatable batch encoding. (b) is wrong: dialogue editing happens in Audition or Premiere. (c) is wrong: backups remain a separate responsibility. (d) is wrong: PDF conversion is not a Media Encoder function."
    },
    {
      "module": 7,
      "q": "VBR 2-pass encoding is chosen when:",
      "choices": [
        "The fastest possible export is required",
        "Quality at a target file size matters and longer encode time is acceptable",
        "Audio must be uncompressed",
        "The source frame rate must change"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Two-pass analysis allocates bitrate where the picture needs it most. (a) is wrong: two-pass takes longer than one-pass. (c) is wrong: uncompressed audio is WAV delivery, not video VBR. (d) is wrong: frame rate is matched to source or brief."
    },
    {
      "module": 7,
      "q": "Delivery QC must be performed on:",
      "choices": [
        "The project panel only",
        "The preset name",
        "The exported file played outside the editing timeline",
        "The source footage alone"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Only the exported file proves settings, duration, audio, and captions survived delivery. (a) is wrong: project panels do not prove exports. (b) is wrong: preset names can hide wrong settings. (d) is wrong: source footage does not show export errors."
    },
    {
      "module": 7,
      "q": "A WAV master is kept beside an MP3 delivery because:",
      "choices": [
        "MP3 files cannot be played",
        "WAV files are smaller",
        "Masters remove the need for QC",
        "The master preserves uncompressed quality for future versions"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Compressed deliveries discard data; masters protect future re-exports. (a) is wrong: MP3 plays widely; quality is the issue. (b) is wrong: WAV files are larger, not smaller. (c) is wrong: every export still needs QC."
    }
  ],
  "studyGuide": "\n<h3>Module 7 — Audition, Media Encoder &amp; Delivery Review: Quick Reference</h3>\n<p><strong>Cleanup:</strong> Work on copies; noise print first; spectral repair narrowly; gentle reduction beats artefacts.</p>\n<p><strong>Mix:</strong> High-pass rumble, compress gently, measure loudness, never clip.</p>\n<p><strong>Encode:</strong> Presets for consistency, queues for batches, masters separate from delivery files.</p>\n<p><strong>QC:</strong> Play the exported file fully outside the editor. Portfolio output: audio cleanup/export (session + WAV + final video).</p>\n"
};
