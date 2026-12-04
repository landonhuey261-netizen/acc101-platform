// ado107 — scenario labs
module.exports = [
  {
    "id": "storyboard-cut-lab",
    "title": "Lab 1: The 60-Second Storyboard Cut",
    "introHtml": "<p>A client wants a 60-second product video at 30 fps from six shots. First, open Premiere Pro and assemble a rough 60-second cut from your practice clips to feel the timing; export rough-60.mp4. Then answer each decision point. Computed rows test frame math.</p>",
    "taskHtml": "<p>In Premiere Pro: assemble six clips totaling 60 seconds, export rough-60.mp4, and verify duration. Then choose the best call for each row. Passing is 70%.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "Shot durations sum to 55 s but the brief needs 60 s. First call? 1) Stretch one shot with slow motion blindly 2) Add 5 s by extending the demo shot and re-checking pacing 3) Export at 55 s anyway 4) Add a title card of 5 s of black",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "storyboard-cut-lab_1",
            "expected": 2,
            "hint": "Extend real content and re-check pacing; black filler and blind slow motion hurt."
          }
        ]
      },
      {
        "label": "Frames in 60 s at 30 fps: 1) 900 2) 1800 3) 600 4) 3600",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "storyboard-cut-lab_2",
            "expected": 2,
            "hint": "60 × 30 = 1800 frames."
          }
        ]
      },
      {
        "label": "One shot is 24 fps, the rest 30 fps. Sequence rate call? 1) 24 fps sequence 2) 30 fps sequence matching most footage and destination 3) 60 fps sequence 4) Mix without checking",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "storyboard-cut-lab_3",
            "expected": 2,
            "hint": "Match dominant footage and destination; check the converted shot for judder."
          }
        ]
      },
      {
        "label": "A cut leaves black frames between shots. Cause and fix? 1) Proxies off 2) Gaps from non-ripple deletes; Ripple Delete to close 3) Wrong codec 4) Captions",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "storyboard-cut-lab_4",
            "expected": 2,
            "hint": "Gaps render black; ripple-close them."
          }
        ]
      },
      {
        "label": "Dialogue pause removal sounds gaspy. Fix? 1) Louder music 2) Recut at breath boundaries 3) Add reverb 4) Slow the clip",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "storyboard-cut-lab_5",
            "expected": 2,
            "hint": "Breath-boundary cuts hide edits."
          }
        ]
      },
      {
        "label": "B-roll shot repeats the A-roll angle exactly. Call? 1) Keep it 2) Replace with a different scale/angle that adds information 3) Add a transition 4) Mute it",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "storyboard-cut-lab_6",
            "expected": 2,
            "hint": "Cutaways must add information or hide edits."
          }
        ]
      },
      {
        "label": "Screen direction flips between shots 3 and 4. Fix? 1) Dissolve over it 2) Insert a cutaway or reorder to restore direction 3) Flip audio 4) Ignore it",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "storyboard-cut-lab_7",
            "expected": 2,
            "hint": "Cutaways reset geography honestly."
          }
        ]
      },
      {
        "label": "Trimming a cut 6 frames later without changing total duration uses: 1) Ripple 2) Rolling Edit 3) Slip 4) Razor",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "storyboard-cut-lab_8",
            "expected": 2,
            "hint": "Roll trades frames between neighbors."
          }
        ]
      },
      {
        "label": "Shot 5 should show a later moment in the same slot. Tool? 1) Slide 2) Slip 3) Ripple 4) Overwrite",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "storyboard-cut-lab_9",
            "expected": 2,
            "hint": "Slip changes the shown window."
          }
        ]
      },
      {
        "label": "The hook shot is weakest. Call? 1) Keep chronology 2) Open on the strongest shot; reorder beats 3) Add effects 4) Lengthen the intro",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "storyboard-cut-lab_10",
            "expected": 2,
            "hint": "Openings decide retention."
          }
        ]
      },
      {
        "label": "A dissolve is requested between every shot. Response? 1) Apply all 2) Use straight cuts; reserve dissolves for time passing 3) Wipes everywhere 4) Fade audio only",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "storyboard-cut-lab_11",
            "expected": 2,
            "hint": "Restraint reads professional."
          }
        ]
      },
      {
        "label": "Export check before delivery: first verification? 1) File name 2) Full playback outside Premiere for gaps and pacing 3) Bin order 4) Cache size",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "storyboard-cut-lab_12",
            "expected": 2,
            "hint": "Full playback catches gaps and pacing failures."
          }
        ]
      }
    ]
  },
  {
    "id": "audio-captions-fix-lab",
    "title": "Lab 2: Audio Levels and Captions Fix",
    "introHtml": "<p>A delivered video has buried dialogue, clipping peaks, and raw auto-captions with wrong names. First, open the project in Premiere Pro, fix levels and captions, and export fixed-60.mp4 plus captions.srt. Then answer each decision point.</p>",
    "taskHtml": "<p>In Premiere Pro: set dialogue peaks near −9 dB, duck the music, human-edit captions, export MP4 + SRT. Then choose the best call for each row. Passing is 70%.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "Before fixing, the safest first step is: 1) Delete the music 2) Save a project copy/version so fixes are reversible 3) Export immediately 4) Mute dialogue",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "audio-captions-fix-lab_1",
            "expected": 2,
            "hint": "Version copies make fixes reversible."
          }
        ]
      },
      {
        "label": "Dialogue peaks hit 0 dB and distort. This is: 1) Ducking 2) Clipping; lower clip gain to peak near −9 dB 3) Compression 4) Normalization",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "audio-captions-fix-lab_2",
            "expected": 2,
            "hint": "0 dB clips; gain down to healthy peaks."
          }
        ]
      },
      {
        "label": "Music sits at the same level as voice. Target separation: 1) 0 dB 2) Music about 18–25 dB below voice peaks 3) Music above voice 4) Mute voice",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "audio-captions-fix-lab_3",
            "expected": 2,
            "hint": "Separation preserves intelligibility."
          }
        ]
      },
      {
        "label": "Ducking does nothing. Likely cause? 1) Wrong codec 2) Clips not tagged Dialogue/Music in Essential Sound 3) Proxies on 4) Captions off",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "audio-captions-fix-lab_4",
            "expected": 2,
            "hint": "Tags enable ducking relationships."
          }
        ]
      },
      {
        "label": "Dialogue loudness varies clip to clip. Tool? 1) Warp Stabilizer 2) Loudness Auto-Match 3) Time Remapping 4) Auto Reframe",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "audio-captions-fix-lab_5",
            "expected": 2,
            "hint": "Auto-Match evens loudness."
          }
        ]
      },
      {
        "label": "Hiss removal made voices watery. Fix? 1) More DeNoise 2) Reduce DeNoise amount; accept some hiss 3) Add echo 4) Raise gain",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "audio-captions-fix-lab_6",
            "expected": 2,
            "hint": "Gentle repair avoids artifacts."
          }
        ]
      },
      {
        "label": "Captions show 'their' for 'there' and wrong names. Call? 1) Publish; viewers cope 2) Human-edit every caption before delivery 3) Delete captions 4) Burn in as-is",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "audio-captions-fix-lab_7",
            "expected": 2,
            "hint": "Auto-captions require human editing."
          }
        ]
      },
      {
        "label": "A caption line runs 90 characters. Fix? 1) Shrink font 2) Split to about 42 characters at a phrase boundary 3) Speed it up 4) Move it top",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "audio-captions-fix-lab_8",
            "expected": 2,
            "hint": "Short phrase-broken lines read well."
          }
        ]
      },
      {
        "label": "Captions collide with the lower-third. Fix? 1) Delete the title 2) Reposition captions or title so both read 3) Mute audio 4) Export smaller",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "audio-captions-fix-lab_9",
            "expected": 2,
            "hint": "Both text systems must coexist."
          }
        ]
      },
      {
        "label": "Client needs toggleable captions on YouTube. Deliver: 1) Burned-in only 2) SRT sidecar (plus burned-in social version if needed) 3) No captions 4) A transcript image",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "audio-captions-fix-lab_10",
            "expected": 2,
            "hint": "Sidecars toggle, search, and translate."
          }
        ]
      },
      {
        "label": "[music] cues are missing. Impact? 1) None 2) Deaf viewers lose meaningful audio information; add cues 3) Faster exports 4) Better color",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "audio-captions-fix-lab_11",
            "expected": 2,
            "hint": "Sound cues carry audio meaning."
          }
        ]
      },
      {
        "label": "Final verification for captions is: 1) Reading the SRT 2) Muted full watch on a phone 3) Checking bins 4) Meter watching",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "audio-captions-fix-lab_12",
            "expected": 2,
            "hint": "Muted viewing is the caption test."
          }
        ]
      }
    ]
  },
  {
    "id": "social-export-lab",
    "title": "Lab 3: Export for Social and YouTube",
    "introHtml": "<p>Deliver one edit to YouTube (1080p horizontal) and social feeds (vertical). First, export both versions from Premiere Pro via Media Encoder and QC them. Then answer each decision point; computed rows test bitrate math.</p>",
    "taskHtml": "<p>In Premiere Pro: export final-yt-1080.mp4 (H.264 VBR 2-pass ~16 Mbps) and final-vertical.mp4 (1080×1920), QC both fully. Then choose the best call for each row. Passing is 70%.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "Before exporting versions, first QC decision? 1) Pick file names 2) Confirm sequence size/rate match each destination 3) Clear cache 4) Add effects",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "social-export-lab_1",
            "expected": 2,
            "hint": "Sequence settings must match destinations first."
          }
        ]
      },
      {
        "label": "File size: 75 s at 16 Mbps ≈ 1) 75 MB 2) 150 MB 3) 300 MB 4) 16 MB",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "social-export-lab_2",
            "expected": 2,
            "hint": "16 × 75 ÷ 8 = 150 MB."
          }
        ]
      },
      {
        "label": "Bitrate for a 180 MB file at 90 s ≈ 1) 8 Mbps 2) 16 Mbps 3) 24 Mbps 4) 4 Mbps",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "social-export-lab_3",
            "expected": 2,
            "hint": "180 × 8 ÷ 90 = 16 Mbps."
          }
        ]
      },
      {
        "label": "YouTube 1080p30 upload codec/container? 1) ProRes MOV 2) H.264 MP4 3) HEVC MKV 4) Raw AVI",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "social-export-lab_4",
            "expected": 2,
            "hint": "H.264 MP4 is the universal delivery pair."
          }
        ]
      },
      {
        "label": "VBR 2-pass vs CBR for uploads: 1) CBR always better 2) VBR 2-pass improves quality per MB 3) Identical 4) CBR adds captions",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "social-export-lab_5",
            "expected": 2,
            "hint": "Two-pass allocation optimizes quality."
          }
        ]
      },
      {
        "label": "Vertical version from horizontal footage needs: 1) Letterboxing 2) Reframed shots with UI-safe captions 3) Faster cuts 4) Louder music",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "social-export-lab_6",
            "expected": 2,
            "hint": "Reframing adapts composition and text."
          }
        ]
      },
      {
        "label": "Uploading a ProRes master to YouTube expecting better quality: 1) Works 2) Platforms recompress; H.264 at recommended bitrate suffices 3) Required 4) Faster",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "social-export-lab_7",
            "expected": 2,
            "hint": "Recompression negates master uploads."
          }
        ]
      },
      {
        "label": "Three versions to render while editing continues. Tool? 1) Export one by one 2) Media Encoder queue 3) Render previews 4) Project Manager",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "social-export-lab_8",
            "expected": 2,
            "hint": "Queues render in the background."
          }
        ]
      },
      {
        "label": "An export has muted audio. Likely cause? 1) Bitrate 2) Wrong audio track/settings; QC full playback catches it 3) Captions 4) Frame rate",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "social-export-lab_9",
            "expected": 2,
            "hint": "Full-watch QC catches silent exports."
          }
        ]
      },
      {
        "label": "File naming for deliveries should include: 1) Only 'final' 2) Version and destination (final-yt-1080.mp4) 3) Random numbers 4) The date only",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "social-export-lab_10",
            "expected": 2,
            "hint": "Version+destination names prevent mix-ups."
          }
        ]
      },
      {
        "label": "Use Previews on export trades: 1) Audio 2) Slight quality for speed 3) Captions 4) Nothing",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "social-export-lab_11",
            "expected": 2,
            "hint": "Preview reuse speeds exports slightly."
          }
        ]
      },
      {
        "label": "The file you send must be: 1) The newest render 2) The exact file you watched fully in QC 3) The largest 4) The ProRes",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "social-export-lab_12",
            "expected": 2,
            "hint": "Send only watched files."
          }
        ]
      }
    ]
  }
];
