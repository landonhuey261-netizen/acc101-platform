// ado107 - Module 6: Audio Basics: Levels, Music & Voice
module.exports = {
  "number": 6,
  "slug": "audio-basics",
  "title": "Audio Basics: Levels, Music & Voice",
  "estTime": "3–4 hours",
  "objectives": [
    "Set dialogue levels with meters and avoid clipping.",
    "Use Essential Sound tags, loudness matching, and music ducking.",
    "Clean dialogue with basic repair tools and room-tone awareness.",
    "Choose licensed music and balance it under speech.",
    "Mix a 60-second piece with clear dialogue and export it."
  ],
  "sections": [
    {
      "heading": "Meters and Levels",
      "html": "<p>Audio meters show level in decibels (dB). Dialogue should peak around −12 to −6 dB with average energy near −18 to −12 dB on Premiere's meters, never hitting 0 dB (clipping distorts). Watch meters while listening: ears judge balance, meters catch peaks.</p>\n<p>Clip gain (G) sets a clip's base level; track volume and keyframes shape moments. Fix levels at the clip first, then balance tracks. Consistently quiet dialogue under loud music is the most common amateur mix failure.</p>\n"
    },
    {
      "heading": "Essential Sound: Tags, Loudness, Ducking",
      "html": "<p>Essential Sound tags clips as Dialogue, Music, SFX, or Ambience, unlocking tailored controls. Loudness Auto-Match evens clip loudness. Ducking lowers music automatically under dialogue — set ducking amount and fades so music breathes instead of pumping. Tagging is the prerequisite; untagged clips get no smart help.</p>\n<p>Music under dialogue typically sits 18–25 dB below voice peaks. Ducking handles entrances and exits; manual keyframes handle dramatic moments. Always check the mix on phone speakers, where bass vanishes and dialogue clarity decides quality.</p>\n"
    },
    {
      "heading": "Cleaning Dialogue",
      "html": "<p>Reduce noise (hiss, hum) with Essential Sound repair sliders — DeNoise, DeHum, DeReverb — in small amounts; heavy processing makes voices watery. Room tone (recorded silence of the space) fills gaps so cuts do not sound like audio dropouts. Record 10 seconds of room tone on every shoot.</p>\n<p>Microphone placement beats repair: close mics with quiet rooms need almost no fixing. Editing cannot invent clarity that recording missed; it can only polish what exists.</p>\n"
    },
    {
      "heading": "Music Rights and Balance",
      "html": "<p>Use music you own or license: Creative Commons with attribution, royalty-free libraries, or Adobe Stock audio. Platform Content ID systems flag unlicensed commercial music. Keep license receipts with project files.</p>\n<p>Choose music that supports pacing without fighting speech frequencies. Lyrics under dialogue compete; instrumental beds mix cleaner. Fade music in and out with audio transitions (Constant Power) rather than hard starts.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Set dialogue levels with meters and avoid clipping.</li>\n<li>Use Essential Sound tags, loudness matching, and music ducking.</li>\n<li>Clean dialogue with basic repair tools and room-tone awareness.</li>\n<li>Choose licensed music and balance it under speech.</li>\n<li>Mix a 60-second piece with clear dialogue and export it.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> Mixing by waveform size instead of meters and ears. Peaks near −6 dB, dialogue clear.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Unlicensed hit songs in client or monetized videos. License music and keep receipts.</div>\n<p><strong>Ready-to-Work link:</strong> If dialogue is effortless on phone speakers, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Decibel (dB)",
      "def": "Audio level unit; 0 dB is maximum before clipping."
    },
    {
      "term": "Clipping",
      "def": "Distortion when audio exceeds 0 dB."
    },
    {
      "term": "Clip gain",
      "def": "Base level adjustment for a clip (G key)."
    },
    {
      "term": "Essential Sound",
      "def": "Panel tagging clips (Dialogue/Music/SFX/Ambience) for tailored controls."
    },
    {
      "term": "Ducking",
      "def": "Automatically lowering music under dialogue."
    },
    {
      "term": "Loudness Auto-Match",
      "def": "Evening clip loudness across a sequence."
    },
    {
      "term": "Room tone",
      "def": "Recorded ambient silence used to fill audio gaps naturally."
    },
    {
      "term": "DeNoise / DeHum / DeReverb",
      "def": "Repair controls reducing hiss, hum, and echo."
    },
    {
      "term": "Keyframe (audio)",
      "def": "A point where volume changes over time."
    },
    {
      "term": "Constant Power fade",
      "def": "Audio transition fading smoothly between clips."
    },
    {
      "term": "Content ID",
      "def": "Platform systems detecting unlicensed music."
    },
    {
      "term": "Waveform",
      "def": "Visual graph of audio level over time."
    }
  ],
  "video": {
    "title": "How to Adjust Audio Tracks in Premiere Pro | Advanced Sound Mixing Tutorial | Adobe Creative Cloud",
    "embedUrl": "https://www.youtube.com/embed/D2wv7UyZuSo",
    "note": "Adobe's advanced sound mixing tutorial: track adjustment and Essential Sound. Mix your 60-second piece alongside it.",
    "more": [
      {
        "title": "Tutorial: Auto Audio Ducking in Adobe Premiere Pro",
        "embedUrl": "https://www.youtube.com/embed/xJuofTfYVnk",
        "url": "https://www.youtube.com/watch?v=xJuofTfYVnk",
        "note": "Auto audio ducking step by step."
      },
      {
        "title": "How to Sync Audio with Video in Premiere Pro CC",
        "embedUrl": "https://www.youtube.com/embed/MBb5MUXPUPU",
        "url": "https://www.youtube.com/watch?v=MBb5MUXPUPU",
        "note": "Syncing separately recorded audio with video."
      },
      {
        "title": "How to Change Target Loudness in Premiere Pro (Auto Match)",
        "embedUrl": "https://www.youtube.com/embed/icwXCgXqJTU",
        "url": "https://www.youtube.com/watch?v=icwXCgXqJTU",
        "note": "Target loudness in Essential Sound Auto-Match."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In Premiere Pro, add licensed music under your dialogue-60 sequence on its own track. Tag clips in Essential Sound: Dialogue for speech, Music for the track.</p>",
      "solution": "<p><strong>Rubric:</strong> Tags are set; Essential Sound shows Dialogue and Music controls for the right clips.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Set dialogue clip gain so peaks land near −9 dB on the meters with no clipping. Use Loudness Auto-Match across dialogue clips.</p>",
      "solution": "<p><strong>Rubric:</strong> Meters peak between −12 and −6 dB; no red clipping indicators; dialogue loudness is even clip to clip.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Enable ducking on the music (duck against Dialogue). Adjust ducking amount so music drops clearly under speech and returns in pauses.</p>",
      "solution": "<p><strong>Rubric:</strong> Music audibly lowers under every sentence and recovers smoothly without pumping.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Apply gentle DeNoise if hiss exists (small amounts), and add Constant Power fades at music start/end. Fill one dialogue gap with room tone or a crossfade.</p>",
      "solution": "<p><strong>Rubric:</strong> Voice sounds clean, not watery; music fades are smooth; no audio dropouts at cuts.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Export mix-60.mp4 and listen on phone speakers and headphones. Note one balance problem from each listen.</p>",
      "solution": "<p><strong>Rubric:</strong> Dialogue is effortless on the phone; your notes name specific fixes (for example music −3 dB under intro).</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Apply your fixes, re-export mix-60-v2.mp4, and file the music license note (source + license type) in your project folder.</p>",
      "solution": "<p><strong>Rubric:</strong> V2 fixes noted problems; license documentation sits with the project. Self-check; the app cannot grade mixes.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Dialogue peaks hitting 0 dB cause:",
      "choices": [
        "Clipping distortion",
        "Better clarity",
        "Ducking",
        "Captions"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 0 dB is the ceiling; exceeding it distorts. (b), (c), and (d) are false."
    },
    {
      "q": "Ducking requires clips tagged as:",
      "choices": [
        "Video and audio",
        "Mono and stereo",
        "Dialogue and Music in Essential Sound",
        "HD and SD"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Tags enable ducking relationships. (a), (b), and (d) are not tag types."
    },
    {
      "q": "Music under dialogue typically sits:",
      "choices": [
        "Equal to voice",
        "About 18–25 dB below voice peaks",
        "Above voice",
        "Muted"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Clear separation keeps speech intelligible. (a) and (c) bury dialogue. (d) removes music entirely."
    },
    {
      "q": "Heavy DeNoise makes voices:",
      "choices": [
        "Clearer always",
        "Louder",
        "Stereo",
        "Watery and artificial; use small amounts"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Over-processing artifacts. (a), (b), and (c) are false."
    },
    {
      "q": "Room tone fills:",
      "choices": [
        "Video gaps",
        "Titles",
        "Audio gaps so cuts do not sound like dropouts",
        "Exports"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Ambient silence bridges edits. (a), (b), and (d) are other gaps."
    },
    {
      "q": "Clip gain (G) adjusts:",
      "choices": [
        "A clip's base level before track mixing",
        "Track color",
        "Frame rate",
        "Captions"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Clip gain is foundational level. (b), (c), and (d) are unrelated."
    },
    {
      "q": "Unlicensed commercial music in monetized video risks:",
      "choices": [
        "Better reach",
        "Faster exports",
        "Louder mixes",
        "Content ID claims, muting, or takedowns"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Rights systems enforce licensing. (a), (b), and (c) are false."
    },
    {
      "q": "Phone-speaker checks matter because:",
      "choices": [
        "Phones are louder",
        "Bass vanishes and dialogue clarity decides perceived quality",
        "Meters hide",
        "Captions fail"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Small speakers expose balance flaws. (a), (c), and (d) miss the point."
    }
  ],
  "studyGuide": "\n<h3>Module 6 — Audio Basics: Quick Reference</h3>\n<p><strong>Core idea:</strong> Meters for peaks, tags for ducking, gentle repair, licensed music under clear dialogue.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Dialogue peaks −12 to −6 dB; never clip at 0.</li>\n<li>Tag Dialogue/Music; Auto-Match loudness; duck music under speech.</li>\n<li>DeNoise gently; room tone fills gaps.</li>\n<li>License music; keep receipts with the project.</li>\n<li>Check mixes on phone speakers.</li>\n</ul>\n<p><strong>Watch out:</strong> Music burying dialogue and unlicensed tracks.</p>\n<p><strong>Self-check:</strong> Deliver mix-60-v2.mp4 with effortless phone-speaker dialogue.</p>\n"
};
