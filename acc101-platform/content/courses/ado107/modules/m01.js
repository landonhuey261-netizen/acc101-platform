// ado107 - Module 1: Workspace and Projects
module.exports = {
  "number": 1,
  "slug": "workspace-and-projects",
  "title": "Workspace and Projects",
  "estTime": "3–4 hours",
  "objectives": [
    "Create a Premiere Pro project in an organized folder structure.",
    "Name the Project, Source Monitor, Program Monitor, and Timeline panels and their jobs.",
    "Explain that projects reference media without moving or changing original files.",
    "Save, reopen, and relink media in a project without losing edits.",
    "Import clips and play a first sequence, then export a short test video."
  ],
  "sections": [
    {
      "heading": "Four Panels Run the Edit",
      "html": "<p>Premiere Pro's Edit workspace centers on four panels. The Project panel lists your media and sequences. The Source Monitor previews one clip. The Program Monitor shows your edited sequence. The Timeline arranges clips on tracks over time. Learn these four and the rest of Premiere becomes reference material, not mystery.</p>\n<p>Workspaces rearrange panels per job: Editing for cutting, Color for Lumetri, Audio for mixing, Graphics for titles, Captions and Graphics for subtitles. Reset a messy workspace with Window, then Workspaces, then Reset to Saved Layout. Premiere Pro requires a paid Creative Cloud subscription; install it from the Creative Cloud app.</p>\n"
    },
    {
      "heading": "Projects Reference Media",
      "html": "<p>A project file (.prproj) stores decisions — cuts, effects, titles — plus references to media files. It does not contain your video. Move or rename a media file and Premiere reports it offline (red screen) until you relink. This design keeps projects small and originals untouched, but demands folder discipline.</p>\n<p>Keep one folder per project with subfolders: Footage, Audio, Graphics, Exports, Project. Copy media in before importing, and never reorganize mid-project. Save with Ctrl/Cmd+S often; Premiere also keeps auto-saves you can recover from the Auto-Save folder.</p>\n"
    },
    {
      "heading": "Sequences: Your Timelines",
      "html": "<p>A sequence is a timeline with a frame size and frame rate holding arranged clips on video and audio tracks. Projects hold many sequences: rough cuts, versions, social cutdowns. Dragging a first clip to an empty Timeline offers a sequence matching that clip — accept it while learning.</p>\n<p>Tracks stack: higher video tracks cover lower ones; audio tracks mix together. The playhead marks the current moment. Everything in editing is placing clips relative to the playhead and each other.</p>\n"
    },
    {
      "heading": "Your Practice Setup",
      "html": "<p>Make a Premiere Practice folder now, with the subfolders above. Gather 5–10 short clips (phone video is perfect) plus one music track you have rights to use. Practice media you own avoids copyright problems when you share exports.</p>\n<p>This app cannot grade your editing. Each module's assignments end with an exported file and a rubric: duration, cuts, levels, captions, export settings. Judge honestly against the rubric — that self-check is the skill employers test.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Create a Premiere Pro project in an organized folder structure.</li>\n<li>Name the Project, Source Monitor, Program Monitor, and Timeline panels and their jobs.</li>\n<li>Explain that projects reference media without moving or changing original files.</li>\n<li>Save, reopen, and relink media in a project without losing edits.</li>\n<li>Import clips and play a first sequence, then export a short test video.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> Importing media scattered across the computer, then moving it. One project folder, media copied in first.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Editing without saving. Ctrl/Cmd+S after every meaningful change.</div>\n<p><strong>Ready-to-Work link:</strong> If you can reopen your project with no offline media and export a test clip, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Project panel",
      "def": "Panel listing media and sequences in the project."
    },
    {
      "term": "Source Monitor",
      "def": "Panel previewing a single source clip."
    },
    {
      "term": "Program Monitor",
      "def": "Panel showing the edited sequence."
    },
    {
      "term": "Timeline",
      "def": "Panel where clips are arranged on tracks over time."
    },
    {
      "term": "Sequence",
      "def": "A timeline with frame size and frame rate holding arranged clips."
    },
    {
      "term": "Project file (.prproj)",
      "def": "File storing editing decisions and media references, not video itself."
    },
    {
      "term": "Offline media",
      "def": "Media Premiere cannot find because files moved or renamed."
    },
    {
      "term": "Relink",
      "def": "Pointing offline media to its new file location."
    },
    {
      "term": "Playhead",
      "def": "The line marking the current moment in the Timeline."
    },
    {
      "term": "Workspace",
      "def": "A saved panel layout for a kind of work."
    },
    {
      "term": "Track",
      "def": "A horizontal lane holding video or audio clips in a sequence."
    },
    {
      "term": "Auto-save",
      "def": "Automatic project backups Premiere writes periodically."
    }
  ],
  "video": {
    "title": "Premiere Pro Tutorial for Beginners (Edit Faster with AI)",
    "embedUrl": "https://www.youtube.com/embed/h6oxKf7m3OM",
    "note": "A beginner Premiere tour with workspace guidance. Create your practice project alongside it and find all four core panels.",
    "more": [
      {
        "title": "How to Create A Custom Workspace In Adobe Premiere Pro",
        "embedUrl": "https://www.youtube.com/embed/f2-tnS0lZFg",
        "url": "https://www.youtube.com/watch?v=f2-tnS0lZFg",
        "note": "Creating a custom workspace once panels make sense."
      },
      {
        "title": "Premiere Pro 2020 - Full Tutorial for Beginners in 12 MINUTES!",
        "embedUrl": "https://www.youtube.com/embed/QfxpDVRGeBM",
        "url": "https://www.youtube.com/watch?v=QfxpDVRGeBM",
        "note": "A 12-minute full beginner tutorial for a second pass."
      },
      {
        "title": "Learn Adobe Premiere Pro CC In Ten Minutes (Over The Shoulder Method)",
        "embedUrl": "https://www.youtube.com/embed/BlVWL26HK-8",
        "url": "https://www.youtube.com/watch?v=BlVWL26HK-8",
        "note": "Premiere in ten minutes over-the-shoulder for panel fluency."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Create a Premiere Practice folder with Footage, Audio, Graphics, Exports subfolders. Copy 5–10 short clips you own into Footage and one music file into Audio.</p>",
      "solution": "<p><strong>Rubric:</strong> Folder structure exists; media are copies inside the project folder, not scattered originals.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Premiere Pro and create a project named practice-01 saved inside Premiere Practice. Import your Footage and Audio folders into bins matching the folder names.</p>",
      "solution": "<p><strong>Rubric:</strong> Project panel shows Footage and Audio bins with your clips; no offline-media warnings.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Drag three clips to the Timeline, accept the matching sequence settings, and play the sequence start to finish. Save the project.</p>",
      "solution": "<p><strong>Rubric:</strong> The sequence plays three clips in order in the Program Monitor; the project reopens with everything online.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Export the sequence (File &gt; Export &gt; Media, H.264, Match Source) as test-01.mp4 into Exports. Play the MP4 outside Premiere.</p>",
      "solution": "<p><strong>Rubric:</strong> The MP4 plays with picture and sound; duration matches the sequence. Self-check the file; the app cannot grade edits.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Rename one Footage file outside Premiere, reopen the project, observe offline media, and relink it. Rename it back inside your folder discipline (update the link again).</p>",
      "solution": "<p><strong>Rubric:</strong> You cleared the offline warning via relink both times with edits intact.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Switch to the Color workspace, then reset the Editing workspace to its saved layout. Note where Lumetri Color and Essential Sound panels live.</p>",
      "solution": "<p><strong>Rubric:</strong> You can name the workspace for color work and for audio work and reset a messy layout without help.</p>"
    }
  ],
  "quiz": [
    {
      "q": "A project file (.prproj) contains:",
      "choices": [
        "Editing decisions plus references to media files",
        "Your video files",
        "Only titles",
        "Exported MP4s"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Projects reference media; they do not embed video. (b), (c), and (d) misdescribe the file."
    },
    {
      "q": "Red offline-media screens after moving files mean:",
      "choices": [
        "Edits are deleted",
        "The project is corrupt",
        "Premiere cannot find referenced files; relink them",
        "Exports failed"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Relinking restores references. (a), (b), and (d) misdiagnose it."
    },
    {
      "q": "The Program Monitor shows:",
      "choices": [
        "One source clip",
        "Your edited sequence as it plays",
        "Project files",
        "Audio only"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Program shows the sequence; Source shows single clips. (a) reverses them. (c) and (d) are wrong."
    },
    {
      "q": "Higher video tracks in the Timeline:",
      "choices": [
        "Play later",
        "Are muted",
        "Export first",
        "Cover lower video tracks where they overlap"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Stacking order decides visibility. (a), (b), and (c) are false."
    },
    {
      "q": "A messy panel layout is fixed by:",
      "choices": [
        "Reinstalling",
        "Deleting the project",
        "Window > Workspaces > Reset to Saved Layout",
        "Restarting the computer"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Workspace reset restores panels. (a), (b), and (d) are unnecessary or destructive."
    },
    {
      "q": "Media should be copied into the project folder before import because:",
      "choices": [
        "References stay stable; moving files later causes offline media",
        "Premiere requires it",
        "It compresses video",
        "It adds effects"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Stable paths protect references. (b) overstates. (c) and (d) are false."
    },
    {
      "q": "A sequence is defined by:",
      "choices": [
        "Its file name",
        "Its export preset",
        "Its bin",
        "Frame size, frame rate, and arranged tracks"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Size, rate, and tracks define a sequence. (a), (b), and (c) do not."
    },
    {
      "q": "Auto-saves help when:",
      "choices": [
        "Exports fail",
        "Premiere crashes; recover recent project states from Auto-Save",
        "Media moves",
        "Audio clips"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Auto-saves are crash insurance. (a), (c), and (d) are other problems."
    }
  ],
  "studyGuide": "\n<h3>Module 1 — Workspace and Projects: Quick Reference</h3>\n<p><strong>Core idea:</strong> Four panels, referenced media, disciplined folders, saved projects.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Project lists media; Source previews clips; Program shows the sequence; Timeline arranges.</li>\n<li>Projects store decisions + references, never video itself.</li>\n<li>One project folder: Footage, Audio, Graphics, Exports.</li>\n<li>Relink offline media; never move files mid-project.</li>\n<li>Reset workspaces instead of reinstalling.</li>\n</ul>\n<p><strong>Watch out:</strong> Scattered media and unsaved projects.</p>\n<p><strong>Self-check:</strong> Build practice-01, cut three clips, export test-01.mp4.</p>\n"
};
