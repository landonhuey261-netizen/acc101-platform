// ado108 - Module 4: Sound Design and Audio Repair
module.exports = {
  "number": 4,
  "slug": "sound-design-repair",
  "title": "Sound Design and Audio Repair",
  "estTime": "4–5 hours",
  "objectives": [
    "Repair dialogue: noise, hum, reverb, clicks, and plosives.",
    "Design sound with ambience, effects, and transitions.",
    "Sync and clean multi-source audio (camera + recorder).",
    "EQ dialogue for clarity without harshness.",
    "Deliver a repaired, designed soundscape with before/after proof."
  ],
  "sections": [
    {
      "heading": "Repair Toolkit",
      "html": "<p>Essential Sound repair: DeNoise (hiss), DeHum (mains buzz), DeReverb (room echo), DeEss (harsh sibilance). Spectral displays (in Audition, via Edit in Adobe Audition round-trip) remove clicks and coughs visually. Repair in small amounts, comparing bypassed vs processed: artifacts announce over-processing.</p>\n<p>Plosives (p/b thumps) yield to high-pass filtering around 80 Hz and clip gain dips. Hum at 50/60 Hz and harmonics notches out with parametric EQ. Recorded room tone patches gaps seamlessly. Repair restores; it cannot invent missing clarity — microphone technique remains king.</p>\n"
    },
    {
      "heading": "EQ for Dialogue Clarity",
      "html": "<p>Parametric EQ: high-pass below 80 Hz removes rumble; gentle presence boost (3–5 kHz) adds intelligibility; de-essing tames 5–8 kHz harshness; muddiness (200–400 Hz) cuts clean up boxy voices. Music EQ carves complementary space: dip music where dialogue presence lives.</p>\n<p>EQ decisions by ear with analyzer support. Solo dialogue to fix it, then judge in the full mix — soloed perfection can vanish under music.</p>\n"
    },
    {
      "heading": "Sound Design Layers",
      "html": "<p>Ambience (room tone, outdoor beds) grounds scenes; effects (doors, footsteps, whooshes) sell actions; transitions (risers, impacts) punctuate cuts. Layer at low levels: design supports story, rarely stars. Libraries (Adobe Stock audio, licensed packs) supply effects; record your own Foley for uniqueness.</p>\n<p>Design continuity: ambience changes signal scene changes; consistent beds hide edit points. Silence is a design tool — a beat of near-silence before impact multiplies its force.</p>\n"
    },
    {
      "heading": "Multi-Source Sync and Cleanup",
      "html": "<p>Dual-system audio (camera scratch + recorder) syncs via waveform matching (Merge Clips / Synchronize). Recorder audio usually wins quality; camera audio provides sync reference and backup. Drift over long takes needs periodic re-sync checks on hour-long recordings.</p>\n<p>Clean each source before mixing: repair dialogue track, balance ambience, then mix. Source discipline prevents repair pileups at delivery.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Repair dialogue: noise, hum, reverb, clicks, and plosives.</li>\n<li>Design sound with ambience, effects, and transitions.</li>\n<li>Sync and clean multi-source audio (camera + recorder).</li>\n<li>EQ dialogue for clarity without harshness.</li>\n<li>Deliver a repaired, designed soundscape with before/after proof.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> Maxing DeNoise until voices sound underwater. Small amounts, bypass comparisons.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Design layers louder than dialogue. Ambience supports; speech leads.</div>\n<p><strong>Ready-to-Work link:</strong> If repaired dialogue sounds natural and ambience grounds every scene, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "DeNoise / DeHum / DeReverb / DeEss",
      "def": "Repair controls for hiss, buzz, echo, and sibilance."
    },
    {
      "term": "Spectral display",
      "def": "Frequency-over-time view for surgical audio repair (Audition)."
    },
    {
      "term": "Plosive",
      "def": "Low thump from p/b sounds hitting the microphone."
    },
    {
      "term": "High-pass filter",
      "def": "Cutting frequencies below a point (e.g., 80 Hz rumble)."
    },
    {
      "term": "Parametric EQ",
      "def": "Frequency-band level control for tonal shaping."
    },
    {
      "term": "Presence range",
      "def": "3–5 kHz region driving speech intelligibility."
    },
    {
      "term": "Ambience bed",
      "def": "Continuous background sound grounding a scene."
    },
    {
      "term": "Foley",
      "def": "Recorded everyday sound effects performed to picture."
    },
    {
      "term": "Dual-system audio",
      "def": "Separate recorder audio synced to camera video."
    },
    {
      "term": "Waveform sync",
      "def": "Aligning audio by matching waveform shapes."
    },
    {
      "term": "EQ carving",
      "def": "Dipping music frequencies where dialogue needs clarity."
    },
    {
      "term": "Round-trip",
      "def": "Sending a clip to Audition and back with edits applied."
    }
  ],
  "video": {
    "title": "How to Sync Audio with Video in Premiere Pro CC",
    "embedUrl": "https://www.youtube.com/embed/MBb5MUXPUPU",
    "note": "Syncing separately recorded audio with video. Sync and clean your dual-system audio alongside it.",
    "more": [
      {
        "title": "How to Adjust Audio Tracks in Premiere Pro | Advanced Sound Mixing Tutorial | Adobe Creative Cloud",
        "embedUrl": "https://www.youtube.com/embed/D2wv7UyZuSo",
        "url": "https://www.youtube.com/watch?v=D2wv7UyZuSo",
        "note": "Advanced mixing after repair."
      },
      {
        "title": "Tutorial: Auto Audio Ducking in Adobe Premiere Pro",
        "embedUrl": "https://www.youtube.com/embed/xJuofTfYVnk",
        "url": "https://www.youtube.com/watch?v=xJuofTfYVnk",
        "note": "Ducking designed layers under dialogue."
      },
      {
        "title": "How to Change Target Loudness in Premiere Pro (Auto Match)",
        "embedUrl": "https://www.youtube.com/embed/icwXCgXqJTU",
        "url": "https://www.youtube.com/watch?v=icwXCgXqJTU",
        "note": "Loudness targets for the finished mix."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Take a flawed dialogue clip (record near a fan/fridge if needed). In Premiere Pro, apply DeNoise and DeHum in small amounts, comparing bypassed vs processed.</p>",
      "solution": "<p><strong>Rubric:</strong> Noise/hum reduces without watery artifacts; your settings are documented.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> EQ the dialogue: high-pass at 80 Hz, gentle presence boost, mud cut if boxy. Judge in the full mix, not solo only.</p>",
      "solution": "<p><strong>Rubric:</strong> Speech gains clarity without harshness; settings documented.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Sync dual-system audio: record phone video + separate voice recording of the same speech; synchronize by waveform; mute camera audio.</p>",
      "solution": "<p><strong>Rubric:</strong> Lip sync is exact at start and end; recorder audio carries the mix.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Design the scene: add an ambience bed and two effects (door, footsteps, whoosh) at supporting levels. Use one silence beat before a key moment.</p>",
      "solution": "<p><strong>Rubric:</strong> Ambience grounds the scene; effects sell actions without masking dialogue.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Export sound-design.mp4 plus before/after audio proof (export the flawed original clip as WAV/MP3).</p>",
      "solution": "<p><strong>Rubric:</strong> Before/after comparison shows repair clearly; design layers are audible but subordinate.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Re-measure loudness after design work; adjust to your streaming target and update the loudness report.</p>",
      "solution": "<p><strong>Rubric:</strong> Final mix still hits −14 LUFS ±1 with true peak ≤ −1 dBTP. Self-check; the app cannot grade sound design.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Over-applied DeNoise makes voices:",
      "choices": [
        "Watery/underwater",
        "Clearer",
        "Louder",
        "Stereo"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Artifacts announce over-processing. (b), (c), and (d) are false."
    },
    {
      "q": "High-pass at 80 Hz removes:",
      "choices": [
        "Presence",
        "Sibilance",
        "Rumble and plosive thumps",
        "Music"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Low-frequency cleanup. (a) is 3–5 kHz. (b) is de-essing. (d) is false."
    },
    {
      "q": "Presence boost (3–5 kHz) adds:",
      "choices": [
        "Bass",
        "Speech intelligibility",
        "Echo",
        "Hum"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Presence drives clarity. (a), (c), and (d) are other regions/issues."
    },
    {
      "q": "Dual-system sync uses:",
      "choices": [
        "Timecode only",
        "Captions",
        "Markers",
        "Waveform matching between camera and recorder audio"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Waveforms align sources. (a) is one method but not required. (b) and (c) are false."
    },
    {
      "q": "Ambience beds should:",
      "choices": [
        "Dominate",
        "Replace dialogue",
        "Ground scenes at supporting levels under dialogue",
        "Play only in credits"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Support, not star. (a), (b), and (d) misuse ambience."
    },
    {
      "q": "Spectral repair excels at:",
      "choices": [
        "Removing clicks/coughs visually by frequency",
        "Mixing",
        "Captions",
        "Color"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Frequency surgery. (b), (c), and (d) are other tasks."
    },
    {
      "q": "EQ carving dips music where:",
      "choices": [
        "Bass lives",
        "Silence is",
        "Effects peak",
        "Dialogue presence needs clarity"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Complementary space for speech. (a), (b), and (c) misplace the carve."
    },
    {
      "q": "Silence beats in design:",
      "choices": [
        "Waste time",
        "Multiply impact of following sounds",
        "Break sync",
        "Lower loudness specs"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Contrast creates force. (a), (c), and (d) are false."
    }
  ],
  "studyGuide": "\n<h3>Module 4 — Sound Design and Repair: Quick Reference</h3>\n<p><strong>Core idea:</strong> Gentle repair, clarity EQ, synced sources, subordinate design layers.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>DeNoise/DeHum/DeReverb small; bypass-compare always.</li>\n<li>High-pass 80 Hz; presence 3–5 kHz; de-ess harshness.</li>\n<li>Waveform-sync dual-system audio; recorder wins quality.</li>\n<li>Ambience grounds; effects sell; silence punctuates.</li>\n<li>Re-measure loudness after design changes.</li>\n</ul>\n<p><strong>Watch out:</strong> Watery over-repair and design burying dialogue.</p>\n<p><strong>Self-check:</strong> Deliver sound-design.mp4 with before/after proof.</p>\n"
};
