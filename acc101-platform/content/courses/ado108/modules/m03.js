// ado108 - Module 3: Loudness and Professional Mixing
module.exports = {
  "number": 3,
  "slug": "loudness-and-mixing",
  "title": "Loudness and Professional Mixing",
  "estTime": "4–5 hours",
  "objectives": [
    "Explain LUFS, true peak, and integrated vs short-term loudness.",
    "Measure loudness with meters and the Loudness Radar.",
    "Mix to targets: −23 LUFS broadcast (EBU R128), −24 LKFS ATSC, −14 LUFS streaming.",
    "Use compression and limiting to hit loudness without distortion.",
    "Deliver a loudness-verified mix with a measurement report."
  ],
  "sections": [
    {
      "heading": "Loudness Is Not Peak Level",
      "html": "<p>Peak meters show instantaneous maximums; loudness (LUFS/LKFS) measures perceived average loudness over time, weighted to human hearing. Two mixes peaking at −6 dB can differ hugely in loudness. Delivery specs therefore state integrated loudness (whole-program average) plus a true-peak ceiling (intersample peaks, typically −1 or −2 dBTP).</p>\n<p>Targets: EBU R128 broadcast −23 LUFS ±0.5, true peak −1 dBTP. ATSC A/85 (US broadcast) −24 LKFS ±2. Streaming platforms normalize near −14 LUFS (YouTube/Spotify ballpark); louder uploads get turned down, quieter ones may be turned up with limiting. Mix to the destination's spec, not to maximum loudness.</p>\n"
    },
    {
      "heading": "Measuring in Premiere",
      "html": "<p>Essential Sound's Loudness panel and the Loudness Radar effect measure integrated loudness, loudness range (LRA), and true peak. Measure the full program: integrated values need complete playback or analysis. Short-term loudness shows momentary values for balancing sections.</p>\n<p>Workflow: balance dialogue/music/effects by ear, measure integrated loudness, adjust overall gain (and compression if needed) to hit target within tolerance, verify true peak, re-measure. Loudness compliance is iterative measurement, not guesswork.</p>\n"
    },
    {
      "heading": "Compression and Limiting",
      "html": "<p>Compression reduces dynamic range: loud parts come down, allowing overall gain up — raising integrated loudness without raising peaks. Limiting is extreme compression capping peaks at a ceiling (true-peak limiters catch intersample peaks). Dialogue compression (2:1–4:1, gentle) evens speech; master limiting ensures ceiling compliance.</p>\n<p>Over-compression flattens life: pumping, fatigue, lost transients. Hit loudness targets with balance first, compression second, limiting last as safety. Loudness range (LRA) specs (broadcast often ≤ 20 LU, streaming varies) punish both extremes: whisper-to-explosion and brick-wall monotony.</p>\n"
    },
    {
      "heading": "Mixing to Spec Practically",
      "html": "<p>Dialogue anchors loudness: intelligibility at target loudness is the goal. Music and effects support without masking speech frequencies (ducking, EQ carving). Check mixes at low volume and on small speakers: spec-compliant mixes that bury dialogue still fail audiences.</p>\n<p>Deliver measurement evidence: loudness report values (integrated, true peak, LRA) in your QC notes. Specs are contracts; measurements are proof.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Explain LUFS, true peak, and integrated vs short-term loudness.</li>\n<li>Measure loudness with meters and the Loudness Radar.</li>\n<li>Mix to targets: −23 LUFS broadcast (EBU R128), −24 LKFS ATSC, −14 LUFS streaming.</li>\n<li>Use compression and limiting to hit loudness without distortion.</li>\n<li>Deliver a loudness-verified mix with a measurement report.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> Mixing to peak −0.1 dB for streaming. Platforms normalize; true-peak ceilings and LUFS targets rule.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Measuring loudness on 10 seconds. Integrated loudness needs the full program.</div>\n<p><strong>Ready-to-Work link:</strong> If your report shows target LUFS within tolerance and true peak under ceiling, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "LUFS / LKFS",
      "def": "Loudness units measuring perceived average loudness (EBU/ATSC names)."
    },
    {
      "term": "Integrated loudness",
      "def": "Whole-program average loudness — the spec value."
    },
    {
      "term": "True peak (dBTP)",
      "def": "Maximum intersample peak level; ceilings typically −1/−2 dBTP."
    },
    {
      "term": "Short-term loudness",
      "def": "Momentary loudness over ~3 seconds for section balancing."
    },
    {
      "term": "Loudness range (LRA)",
      "def": "Spread between quiet and loud passages in LU."
    },
    {
      "term": "EBU R128",
      "def": "European broadcast loudness standard: −23 LUFS, −1 dBTP."
    },
    {
      "term": "ATSC A/85",
      "def": "US broadcast loudness practice: −24 LKFS."
    },
    {
      "term": "Compression",
      "def": "Reducing dynamic range to raise average loudness safely."
    },
    {
      "term": "Limiter",
      "def": "Extreme compression capping peaks at a ceiling."
    },
    {
      "term": "Normalization",
      "def": "Platforms adjusting playback loudness to their target."
    },
    {
      "term": "Loudness Radar",
      "def": "Premiere effect visualizing loudness over time."
    },
    {
      "term": "Intersample peak",
      "def": "Peak occurring between samples during playback conversion."
    }
  ],
  "video": {
    "title": "How to Change Target Loudness in Premiere Pro (Auto Match)",
    "embedUrl": "https://www.youtube.com/embed/icwXCgXqJTU",
    "note": "Target loudness with Essential Sound Auto-Match and measurement. Measure your mix alongside it.",
    "more": [
      {
        "title": "How to Adjust Audio Tracks in Premiere Pro | Advanced Sound Mixing Tutorial | Adobe Creative Cloud",
        "embedUrl": "https://www.youtube.com/embed/D2wv7UyZuSo",
        "url": "https://www.youtube.com/watch?v=D2wv7UyZuSo",
        "note": "Advanced mixing and track adjustment."
      },
      {
        "title": "Tutorial: Auto Audio Ducking in Adobe Premiere Pro",
        "embedUrl": "https://www.youtube.com/embed/xJuofTfYVnk",
        "url": "https://www.youtube.com/watch?v=xJuofTfYVnk",
        "note": "Auto ducking for dialogue/music balance."
      },
      {
        "title": "How to Sync Audio with Video in Premiere Pro CC",
        "embedUrl": "https://www.youtube.com/embed/MBb5MUXPUPU",
        "url": "https://www.youtube.com/watch?v=MBb5MUXPUPU",
        "note": "Syncing audio before loudness work."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In Premiere Pro, measure your matched-scene mix: integrated loudness, true peak, and LRA using Loudness Radar or Essential Sound analysis. Record values.</p>",
      "solution": "<p><strong>Rubric:</strong> Three measured numbers recorded from full-program analysis, not estimates.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Mix to streaming target: adjust gain/compression to reach −14 LUFS integrated (±1) with true peak at or below −1 dBTP. Re-measure.</p>",
      "solution": "<p><strong>Rubric:</strong> Integrated loudness lands −15 to −13 LUFS; true peak ≤ −1 dBTP; dialogue stays clear.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Create a broadcast version at −23 LUFS (±0.5), true peak −1 dBTP, from the same mix. Note what changed (gain, compression).</p>",
      "solution": "<p><strong>Rubric:</strong> Broadcast version measures −23.5 to −22.5 LUFS; your note explains the gain difference (about 9 dB).</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Apply gentle dialogue compression (about 3:1) and compare LRA before/after. Ensure no pumping artifacts.</p>",
      "solution": "<p><strong>Rubric:</strong> LRA narrows sensibly; speech sounds even, not squashed.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Export mix-streaming.mp4 and mix-broadcast.mp4. Write loudness-report.txt with integrated/true-peak/LRA for both.</p>",
      "solution": "<p><strong>Rubric:</strong> Report values match re-measurement of exported files within tolerance.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Listen to both at matched playback volume on phone speakers. Confirm dialogue intelligibility in each; fix masking with ducking/EQ if needed.</p>",
      "solution": "<p><strong>Rubric:</strong> Both versions pass phone intelligibility. Self-check; meters verify loudness, ears verify clarity.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Integrated loudness measures:",
      "choices": [
        "Perceived average loudness over the whole program",
        "Peak level",
        "Bass only",
        "File size"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Whole-program perceived average. (b) is peak metering. (c) and (d) are false."
    },
    {
      "q": "EBU R128 broadcast target is:",
      "choices": [
        "−14 LUFS",
        "−6 LUFS",
        "−23 LUFS, true peak −1 dBTP",
        "0 LUFS"
      ],
      "answer": 2,
      "explanation": "Correct: (c). R128 specifies −23 LUFS. (a) is streaming ballpark. (b) and (d) are wrong."
    },
    {
      "q": "True peak ceilings exist because:",
      "choices": [
        "Peaks are loud",
        "Intersample peaks during playback can exceed sample peaks",
        "LUFS requires it",
        "Exports clip"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Conversion creates intersample peaks. (a), (c), and (d) miss the mechanism."
    },
    {
      "q": "Streaming platforms near −14 LUFS will:",
      "choices": [
        "Reject loud mixes",
        "Boost peaks",
        "Add captions",
        "Normalize louder uploads down"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Normalization adjusts playback. (a), (b), and (c) misstate platform behavior."
    },
    {
      "q": "Compression raises integrated loudness by:",
      "choices": [
        "Adding peaks",
        "Muting music",
        "Reducing dynamic range so overall gain can rise",
        "Speeding audio"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Range reduction enables gain. (a), (b), and (d) are false."
    },
    {
      "q": "Loudness measurement requires:",
      "choices": [
        "Full-program analysis for integrated values",
        "10 seconds",
        "Peak meters only",
        "Headphones"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Integrated values span the program. (b), (c), and (d) are insufficient."
    },
    {
      "q": "A mix at −23 LUFS vs −14 LUFS differs by:",
      "choices": [
        "1 dB",
        "Nothing",
        "Only peaks",
        "About 9 dB of gain"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 9 LU separates the targets. (a), (b), and (c) miscompute."
    },
    {
      "q": "Limiters serve as:",
      "choices": [
        "Equalizers",
        "Ceiling safety capping true peaks",
        "Ducking",
        "Noise reduction"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Limiters cap peaks. (a), (c), and (d) are other processors."
    }
  ],
  "studyGuide": "\n<h3>Module 3 — Loudness and Mixing: Quick Reference</h3>\n<p><strong>Core idea:</strong> Measure integrated LUFS and true peak; mix to the destination's spec.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Broadcast −23 LUFS (R128) / −24 LKFS (ATSC); streaming ~−14 LUFS.</li>\n<li>True peak ≤ −1 dBTP catches intersample peaks.</li>\n<li>Balance, compress gently, limit last.</li>\n<li>Integrated loudness needs full-program measurement.</li>\n<li>Report integrated/TP/LRA as delivery proof.</li>\n</ul>\n<p><strong>Watch out:</strong> Peak-mixing to −0.1 dB for normalized platforms.</p>\n<p><strong>Self-check:</strong> Deliver streaming + broadcast mixes with a measurement report.</p>\n"
};
