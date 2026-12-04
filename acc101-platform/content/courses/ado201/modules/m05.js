// ado201 - Module 5: Premiere Pro Review
module.exports = {
  "number": 5,
  "slug": "premiere-pro-review",
  "title": "Premiere Pro Review",
  "estTime": "4–5 hours",
  "objectives": [
    "Review project setup, media organization, sequences, and timeline editing.",
    "Review trimming methods, transitions, titles, captions, and audio mixing.",
    "Review Lumetri colour correction and grading with scopes.",
    "Review effects, keyframes, speed changes, and stabilization decisions.",
    "Produce the portfolio short edited video with a clean export."
  ],
  "sections": [
    {
      "heading": "Project and Sequence Setup",
      "html": "<p>Premiere Pro projects hold media references, sequences, and edits. Organize media in bins before editing, keep project files with their media, and never move source files after import without relinking. A sequence should match the delivery frame size and frame rate; dragging the first clip to the timeline is a reliable way to create matching settings.</p>\n<p>Review your project panel as a stranger would: bins named by purpose, sequences versioned, unused media identifiable. Exam live tasks reward editors who can find clips and sequences quickly under time pressure.</p>"
    },
    {
      "heading": "Cutting and Trimming",
      "html": "<p>Editing is choosing moments and joining them cleanly. Mark in and out points in the Source monitor, then insert or overwrite into the sequence. Ripple edits close gaps, rolling edits move a cut point between two clips, slip moves footage inside a clip, and slide moves a clip while trimming its neighbours. Hard cuts are the default; transitions must earn their place.</p>\n<p>Cut on action and on the beat, protect dialogue intelligibility, and use J and L cuts so sound leads or follows picture naturally. Review every cut by asking what the viewer learns or feels at that exact frame. A cut without a reason is a place to tighten.</p>"
    },
    {
      "heading": "Audio, Titles, and Captions",
      "html": "<p>Dialogue peaks around -12 to -6 dB and must never hit 0 dB, where clipping destroys information. The Essential Sound panel tags clips as dialogue, music, effects, or ambience; ducking lowers music under speech. Fades prevent abrupt starts and clicks. Listen on headphones and on small speakers before delivery.</p>\n<p>Titles need hierarchy and reading time: lower thirds stay up at least three seconds, use safe margins, and remain legible over moving video. Captions make video accessible and searchable; automatic transcription still needs human correction for names and technical terms.</p>"
    },
    {
      "heading": "Colour with Lumetri and Scopes",
      "html": "<p>Correct before you grade. Lumetri Basic Correction sets white balance, exposure, contrast, highlights, shadows, whites, and blacks. Creative looks, curves, colour wheels, and HSL secondary refine the grade after the shot is neutral and matched. A LUT is a starting transform, not a correction.</p>\n<p>Scopes tell the truth screens hide: the waveform judges exposure, the vectorscope judges hue and saturation. Match shots by scopes first, then judge the look. Review skin tones and neutral objects; if neutrals carry a cast, the grade is built on sand.</p>"
    },
    {
      "heading": "Effects, Speed, and Export",
      "html": "<p>Effects should solve a problem: Warp Stabilizer for shake, keyframed opacity or position for deliberate motion, speed ramping with Time Remapping for emphasis. Every effect costs render time and can look dated; restraint reads as professionalism. Nest sequences when a group of clips must be treated as one unit.</p>\n<p>Export with the delivery platform in mind: H.264 MP4 for online video, matched frame rate, VBR 2-pass where quality matters, and a high-quality master such as ProRes or DNxHR for archiving. Check the export range is the full sequence, then watch the exported file once through before sending it. The app cannot grade your edit; that full watch-through is your QC.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Sequence",
      "def": "A Premiere timeline with defined frame size, frame rate, and tracks."
    },
    {
      "term": "Ripple edit",
      "def": "A trim that shifts later clips to close or open the gap."
    },
    {
      "term": "Rolling edit",
      "def": "Moving the cut point between two clips without changing total duration."
    },
    {
      "term": "Slip edit",
      "def": "Moving the source footage inside a clip while its timeline position stays fixed."
    },
    {
      "term": "J-cut / L-cut",
      "def": "Edits where audio starts before or continues after the picture cut."
    },
    {
      "term": "Ducking",
      "def": "Lowering music automatically under dialogue so speech stays clear."
    },
    {
      "term": "Lumetri Color",
      "def": "Premiere's colour correction and grading panel, used correction-first."
    },
    {
      "term": "Waveform / Vectorscope",
      "def": "Scopes that judge exposure and colour objectively."
    },
    {
      "term": "Time Remapping",
      "def": "Keyframed speed changes within a clip, used for speed ramps."
    },
    {
      "term": "Nested sequence",
      "def": "A sequence placed inside another so a group of clips acts as one clip."
    },
    {
      "term": "H.264",
      "def": "A common delivery codec for online video, usually in an MP4 wrapper."
    },
    {
      "term": "Master export",
      "def": "A high-quality archive export, such as ProRes or DNxHR, kept beside delivery files."
    }
  ],
  "video": {
    "title": "Premiere Pro Tutorial for Beginners (Edit Faster with AI)",
    "embedUrl": "https://www.youtube.com/embed/h6oxKf7m3OM",
    "note": "Watch the full beginner workflow for sequence setup, then study the Lumetri correction-before-grade order.",
    "more": [
      {
        "title": "E10 - The Sequence Panel or Timeline - Adobe Premiere Pro CC 2017",
        "url": "https://www.youtube.com/watch?v=F4szUhz_2DA"
      },
      {
        "title": "Adobe Premiere Pro Color Grading Tutorial 2025",
        "url": "https://www.youtube.com/watch?v=925CG5IxVDU"
      },
      {
        "title": "Premiere Pro CC : How to Trim and Cut Video (with Shortcuts)",
        "url": "https://www.youtube.com/watch?v=YJhJuuPAzvg"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1 — Project and sequence setup.</strong> Open Adobe Premiere Pro. Create a portfolio video project with bins for footage, audio, graphics, and exports. Import media without moving source files, create a sequence matched to the main clip, and name sequence versions clearly. Save/export: save the .prproj project and export a 10-second test MP4 to confirm settings. Self-check against this checklist before marking it done: media is organized in bins, the sequence matches delivery size/rate, no media is offline, and the test export plays correctly. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Premiere Pro and save the editable source file before exporting. Step 2: Export exactly as specified (save the .prproj project and export a 10-second test MP4 to confirm settings) and reopen the exported file to confirm it looks and plays/prints as intended. Step 3: Self-check — media is organized in bins, the sequence matches delivery size/rate, no media is offline, and the test export plays correctly. If any item fails, fix the source file and export again; do not edit the export to hide a source problem.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2 — Short edited video cut.</strong> Open Adobe Premiere Pro. Edit a 45–60 second portfolio video: hook in the first 5 seconds, clean hard cuts, at least one J-cut or L-cut, B-roll over dialogue where it helps, and an ending with a clear final beat. Trim with ripple and rolling edits. Save/export: save the project and export an H.264 MP4 at the sequence frame rate. Self-check against this checklist before marking it done: the story reads with sound off and captions on, cuts land on action or beat, no gaps or flash frames remain, and runtime matches the brief. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Premiere Pro and save the editable source file before exporting. Step 2: Export exactly as specified (save the project and export an H.264 MP4 at the sequence frame rate) and reopen the exported file to confirm it looks and plays/prints as intended. Step 3: Self-check — the story reads with sound off and captions on, cuts land on action or beat, no gaps or flash frames remain, and runtime matches the brief. If any item fails, fix the source file and export again; do not edit the export to hide a source problem.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3 — Audio mix and captions.</strong> Open Adobe Premiere Pro. Mix dialogue to peak around -12 to -6 dB, duck music under speech, add fades to prevent clicks, and create corrected captions. Check the mix on headphones and laptop speakers. Save/export: export the MP4 with captions burned in or sidecar captions as your platform requires, plus save the project. Self-check against this checklist before marking it done: dialogue never clips, music supports without masking speech, captions are accurate and timed, and titles stay readable for at least 3 seconds. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Premiere Pro and save the editable source file before exporting. Step 2: Export exactly as specified (export the MP4 with captions burned in or sidecar captions as your platform requires, plus save the project) and reopen the exported file to confirm it looks and plays/prints as intended. Step 3: Self-check — dialogue never clips, music supports without masking speech, captions are accurate and timed, and titles stay readable for at least 3 seconds. If any item fails, fix the source file and export again; do not edit the export to hide a source problem.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4 — Lumetri correction and grade.</strong> Open Adobe Premiere Pro. Correct one scene shot by shot: white balance, exposure, and contrast first using scopes, then apply a restrained grade. Match skin tones and neutrals across cuts. Save/export: save the project and export before/after stills plus the graded MP4. Self-check against this checklist before marking it done: waveform exposure is consistent, neutrals are neutral, skin tones match across cuts, and the grade does not crush shadows or clip highlights. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Premiere Pro and save the editable source file before exporting. Step 2: Export exactly as specified (save the project and export before/after stills plus the graded MP4) and reopen the exported file to confirm it looks and plays/prints as intended. Step 3: Self-check — waveform exposure is consistent, neutrals are neutral, skin tones match across cuts, and the grade does not crush shadows or clip highlights. If any item fails, fix the source file and export again; do not edit the export to hide a source problem.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5 — Titles and motion polish.</strong> Open Adobe Premiere Pro. Add a lower third, an end title, and one deliberate keyframed move such as a slow push-in. Use safe margins and keep type legible over video. Remove any transition that does not earn its place. Save/export: export the polished MP4 and save the project with titles as editable graphics. Self-check against this checklist before marking it done: titles are inside safe margins, reading time is sufficient, motion is smooth, and hard cuts remain the default where transitions add nothing. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Premiere Pro and save the editable source file before exporting. Step 2: Export exactly as specified (export the polished MP4 and save the project with titles as editable graphics) and reopen the exported file to confirm it looks and plays/prints as intended. Step 3: Self-check — titles are inside safe margins, reading time is sufficient, motion is smooth, and hard cuts remain the default where transitions add nothing. If any item fails, fix the source file and export again; do not edit the export to hide a source problem.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6 — Delivery exports.</strong> Open Adobe Premiere Pro and Adobe Media Encoder. Queue two exports through Media Encoder: a web H.264 MP4 and a high-quality master. Confirm export range is the entire sequence, then watch both files fully. Save/export: save the web MP4, the master file, and the project. Self-check against this checklist before marking it done: both exports have correct duration, audio, captions where required, and no missing media; filenames identify web versus master. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Premiere Pro and Adobe Media Encoder and save the editable source file before exporting. Step 2: Export exactly as specified (save the web MP4, the master file, and the project) and reopen the exported file to confirm it looks and plays/prints as intended. Step 3: Self-check — both exports have correct duration, audio, captions where required, and no missing media; filenames identify web versus master. If any item fails, fix the source file and export again; do not edit the export to hide a source problem.</p>"
    }
  ],
  "quiz": [
    {
      "module": 5,
      "q": "A rolling edit is the right trim when you need to:",
      "choices": [
        "Move the cut point between two clips without changing total duration",
        "Close a gap by shifting all later clips",
        "Change footage inside a clip only",
        "Add a transition automatically"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Rolling trims trade frames between neighbouring clips while duration stays fixed. (b) is wrong: closing gaps is a ripple edit. (c) is wrong: changing internal footage is a slip edit. (d) is wrong: transitions are added separately and must earn their place."
    },
    {
      "module": 5,
      "q": "Dialogue that peaks at 0 dB is a problem because:",
      "choices": [
        "It is too quiet for laptops",
        "Clipping destroys audio information and cannot be cleanly repaired",
        "Captions cannot be generated",
        "The waveform scope stops working"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Digital audio at 0 dB clips; dialogue should peak around -12 to -6 dB. (a) is wrong: 0 dB is maximum level, not quiet. (c) is wrong: caption generation does not depend on peak level alone. (d) is wrong: scopes still display clipped audio; the damage is in the sound."
    },
    {
      "module": 5,
      "q": "The correct Lumetri order is:",
      "choices": [
        "Apply a creative LUT first, then fix exposure",
        "Saturate first, then check scopes",
        "Correct white balance and exposure first, then grade",
        "Grade each shot differently, then match"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Correction neutralizes and matches shots; grading is a creative layer after that. (a) is wrong: a LUT on uncorrected footage bakes in the cast. (b) is wrong: saturation before correction hides exposure errors. (d) is wrong: matching must precede a shared grade."
    },
    {
      "module": 5,
      "q": "A J-cut is used when:",
      "choices": [
        "A clip is sped up",
        "Two clips dissolve into each other",
        "A title is centred",
        "Audio from the next shot begins before its picture appears"
      ],
      "answer": 3,
      "explanation": "Correct: (d). J-cuts let sound lead picture, smoothing dialogue and scene changes. (a) is wrong: speed changes use Time Remapping. (b) is wrong: dissolves are transitions, not J-cuts. (c) is wrong: title placement is a graphics decision."
    },
    {
      "module": 5,
      "q": "The waveform scope is used mainly to judge:",
      "choices": [
        "Exposure and tonal distribution",
        "Hue accuracy only",
        "Caption timing",
        "File size"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Waveforms show brightness levels across the image; vectorscopes judge colour. (b) is wrong: hue and saturation are read on the vectorscope. (c) is wrong: captions are timed in the caption workflow. (d) is wrong: file size follows export settings, not scopes."
    },
    {
      "module": 5,
      "q": "Before sending an exported video, the essential QC step is:",
      "choices": [
        "Rename the project file",
        "Watch the exported file once through from start to finish",
        "Delete the source media",
        "Add more transitions"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Only the exported file proves duration, audio, captions, and picture survived delivery settings. (a) is wrong: renaming does not verify the export. (c) is wrong: deleting sources destroys the ability to fix problems. (d) is wrong: more transitions do not verify quality."
    },
    {
      "module": 5,
      "q": "Lower-third titles should generally remain on screen:",
      "choices": [
        "For half a second to keep pace",
        "Until the video ends",
        "At least three seconds so viewers can read them",
        "Only during transitions"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Reading time is part of title design; three seconds is a practical minimum. (a) is wrong: half a second is not readable. (b) is wrong: permanent lower thirds distract from the picture. (d) is wrong: titles are timed to content, not transitions."
    },
    {
      "module": 5,
      "q": "A high-quality master export is kept because:",
      "choices": [
        "It uploads faster",
        "It replaces the project file",
        "It removes the need for captions",
        "It preserves quality for future re-exports and archiving better than a web file"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Masters such as ProRes or DNxHR protect future deliveries from recompression loss. (a) is wrong: masters are larger and slower to upload. (b) is wrong: project files remain the editable source. (c) is wrong: captions are still required for accessibility."
    }
  ],
  "studyGuide": "\n<h3>Module 5 — Premiere Pro Review: Quick Reference</h3>\n<p><strong>Setup:</strong> Bins first, sequence matched to delivery, media never moved without relinking.</p>\n<p><strong>Cutting:</strong> Ripple closes gaps, rolling moves cuts, slip changes internal footage. Hard cuts are the default.</p>\n<p><strong>Audio:</strong> Dialogue -12 to -6 dB, never 0 dB. Duck music, fade clicks, correct captions.</p>\n<p><strong>Colour:</strong> Correct with scopes first, grade second. Neutrals and skin tones must match.</p>\n<p><strong>Export:</strong> H.264 MP4 for web, high-quality master for archive. Watch the export fully. Portfolio output: short edited video.</p>\n"
};
