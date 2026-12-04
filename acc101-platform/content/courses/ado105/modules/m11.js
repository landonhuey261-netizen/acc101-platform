// ado105 - Module 11: Files, Fonts and Handoff
module.exports = {
  "number": 11,
  "slug": "files-fonts-and-handoff",
  "title": "Files, Fonts and Handoff",
  "estTime": "2–3 hours",
  "objectives": [
    "Save IDML for compatibility and explain when to use it.",
    "Manage fonts legally: Adobe Fonts activation vs licensed font files.",
    "Version documents and keep backups that survive disk failure.",
    "Hand off files with packages, print PDFs, and clear delivery notes.",
    "Archive a finished project so it can be reopened years later."
  ],
  "sections": [
    {
      "heading": "IDML and Version Compatibility",
      "html": "<p>InDesign documents open reliably in the version that made them and newer versions, but older versions cannot open newer files. IDML is an interchange format that older versions can open, at some risk of feature loss. Save IDML when a collaborator runs an older InDesign; otherwise exchange native files or PDFs.</p>\n<p>Save a copy as IDML at handoff milestones alongside the native file. The native file is your master; IDML is insurance. Never overwrite your only native file with an IDML round-trip, which can subtly alter layouts.</p>\n"
    },
    {
      "heading": "Fonts: Activation and Licensing",
      "html": "<p>Adobe Fonts activate through Creative Cloud and embed in PDFs under Adobe's licensing, but the font files themselves are not yours to redistribute. Purchased fonts carry their own licenses: embedding in PDFs is usually allowed, sending font files to printers may not be. When in doubt, deliver print PDFs with embedded fonts and keep font files out of packages unless the license permits.</p>\n<p>Missing fonts change line breaks and ruin layouts. Activate Adobe Fonts before opening documents that use them, and use Find Font (Type menu) to audit every font in a document before handoff. Outlining text to avoid fonts destroys editability and harms accessibility — a last resort, not a workflow.</p>\n"
    },
    {
      "heading": "Versioning and Backup",
      "html": "<p>Name versions explicitly (booklet-v1, booklet-v2) or keep dated folders; never rely on final-final naming. Back up with the 3-2-1 rule: three copies, two different media, one off-site (cloud storage counts). A project on one laptop drive is one failure away from gone.</p>\n<p>Back up the whole project folder — document, links, fonts info, exports — not just the .indd file. Test restores occasionally: an untested backup is a hope, not a backup.</p>\n"
    },
    {
      "heading": "Handoff and Archiving",
      "html": "<p>A professional handoff contains the print PDF, the packaged source (if agreed), and a delivery note stating trim size, bleed, page count, color (CMYK/spot), and PDF standard. Printers work from your note; missing specs cause delays and wrong output. Archive the same bundle when the job closes.</p>\n<p>Archive with a plain-text readme: what the job is, which file printed, which fonts and profiles were used. Future you, reopening the job in three years, is the audience. Archives without notes become archaeology.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Save IDML for compatibility and explain when to use it.</li>\n<li>Manage fonts legally: Adobe Fonts activation vs licensed font files.</li>\n<li>Version documents and keep backups that survive disk failure.</li>\n<li>Hand off files with packages, print PDFs, and clear delivery notes.</li>\n<li>Archive a finished project so it can be reopened years later.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> Sending font files without checking the license. Embed in PDFs; share files only when permitted.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Keeping the only copy on one drive. Follow 3-2-1 backup.</div>\n<p><strong>Ready-to-Work link:</strong> If a colleague on an older InDesign can open your IDML and your backup restores cleanly, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "IDML",
      "def": "InDesign interchange format older versions can open, with possible feature loss."
    },
    {
      "term": "Adobe Fonts",
      "def": "Fonts activated through Creative Cloud under Adobe's licensing."
    },
    {
      "term": "Font embedding",
      "def": "Including font data in a PDF so text renders without the font installed."
    },
    {
      "term": "Find Font",
      "def": "Tool listing every font in a document and its status."
    },
    {
      "term": "3-2-1 backup",
      "def": "Three copies, two media types, one off-site copy."
    },
    {
      "term": "Versioning",
      "def": "Naming and keeping successive document versions explicitly."
    },
    {
      "term": "Handoff",
      "def": "Delivering files plus specifications to a printer or collaborator."
    },
    {
      "term": "Delivery note",
      "def": "A written spec: trim, bleed, pages, color, and PDF standard."
    },
    {
      "term": "Archive",
      "def": "The closed-job bundle of source, output, and notes kept for future reopening."
    },
    {
      "term": "Outline text",
      "def": "Converting text to vector shapes; destroys editability and accessibility."
    },
    {
      "term": "Package",
      "def": "Collected document, links, and font info for transfer."
    },
    {
      "term": "Native file",
      "def": "The original .indd document, the editable master."
    }
  ],
  "video": {
    "title": "5 Amazing Things You Can Do In Adobe InDesign | Adobe Creative Cloud",
    "embedUrl": "https://www.youtube.com/embed/3mhUb-HHf9Y",
    "note": "Adobe's tour of InDesign capabilities including workflow features. Note the file and sharing behaviors you will use in handoff.",
    "more": [
      {
        "title": "A to Z of InDesign: Tips, Tricks and Hacks! | InDesign Tutorial",
        "embedUrl": "https://www.youtube.com/embed/P7MIKi663ok",
        "url": "https://www.youtube.com/watch?v=P7MIKi663ok",
        "note": "A-to-Z tips including file-handling shortcuts."
      },
      {
        "title": "10 InDesign Keyboard Shortcuts",
        "embedUrl": "https://www.youtube.com/embed/FclSU2_A_R4",
        "url": "https://www.youtube.com/watch?v=FclSU2_A_R4",
        "note": "Shortcuts that speed up packaging and export routines."
      },
      {
        "title": "Get Started with 10 Beginner Tips for InDesign",
        "embedUrl": "https://www.youtube.com/embed/mVW8AF2TMnw",
        "url": "https://www.youtube.com/watch?v=mVW8AF2TMnw",
        "note": "Beginner tips covering saving and document habits."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open booklet.indd and run Type &gt; Find Font. List every font used and its status. Activate any missing Adobe Fonts or replace missing fonts deliberately.</p>",
      "solution": "<p><strong>Rubric:</strong> Your list shows all fonts present with no missing warnings; replacements, if any, were style edits, not silent substitutions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Save a copy as IDML (File &gt; Save As &gt; InDesign Markup). Reopen the IDML and compare one page against the native file.</p>",
      "solution": "<p><strong>Rubric:</strong> The IDML opens and matches the native layout on the checked page; the native .indd remains untouched as master.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Create a dated project folder (booklet-2026-12) containing the native file, IDML, Links, print PDF, and a readme.txt stating trim, bleed, pages, color, and PDF standard.</p>",
      "solution": "<p><strong>Rubric:</strong> The folder is self-contained; readme.txt answers a printer's five questions without opening InDesign.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Copy the project folder to a second location (external drive or cloud folder). Then rename the original folder temporarily and open the document from the copy.</p>",
      "solution": "<p><strong>Rubric:</strong> The copied project opens with no missing links, proving the backup works. Restore the original name afterward.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Write the handoff email text (in a text file) to a printer: file names, trim size, bleed, page count, CMYK, PDF/X version, and deadline placeholder.</p>",
      "solution": "<p><strong>Rubric:</strong> The note is complete enough that a printer could output without asking questions. Save it as <em>handoff-note.txt</em>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Export a final print PDF from the archived copy (not the working file) and confirm it matches your earlier print PDF page for page.</p>",
      "solution": "<p><strong>Rubric:</strong> The archive reproduces the deliverable exactly — your archive is a working master, not a museum piece.</p>"
    }
  ],
  "quiz": [
    {
      "q": "A collaborator on an older InDesign cannot open your file. Send:",
      "choices": [
        "An IDML copy, keeping your native file as master",
        "The native file again",
        "A screenshot",
        "The PDF only, always"
      ],
      "answer": 0,
      "explanation": "Correct: (a). IDML opens in older versions. (b) repeats the failure. (c) is not editable. (d) may suffice for print but not for collaboration."
    },
    {
      "q": "Adobe Fonts in a print PDF:",
      "choices": [
        "Must be outlined",
        "Cannot embed",
        "Embed under Adobe licensing; font files themselves are not redistributed",
        "Require spot colors"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Embedding is licensed; file sharing is not. (a) harms text. (b) and (d) are false."
    },
    {
      "q": "3-2-1 backup means:",
      "choices": [
        "Three files, two folders, one computer",
        "Three copies, two media types, one off-site",
        "Three PDFs, two prints, one email",
        "Three fonts, two links, one document"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Copies on different media with one off-site survive single failures. (a), (c), and (d) misstate the rule."
    },
    {
      "q": "Outlining all text before handoff is bad because:",
      "choices": [
        "It enlarges bleed",
        "Printers refuse outlines",
        "It changes page count",
        "It destroys editability and accessibility"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Outlines freeze text as shapes. (a), (b), and (c) are not the core harm."
    },
    {
      "q": "A delivery note must state:",
      "choices": [
        "Your favorite font",
        "Your password",
        "Trim, bleed, page count, color, and PDF standard",
        "The weather"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Printers output from these specs. (a), (b), and (d) are irrelevant or unsafe."
    },
    {
      "q": "Find Font is used to:",
      "choices": [
        "Audit every font in a document and its status",
        "Download fonts",
        "Embed images",
        "Set bleed"
      ],
      "answer": 0,
      "explanation": "Correct: (a). It lists fonts and missing-font warnings. (b), (c), and (d) are other tools' jobs."
    },
    {
      "q": "An untested backup is risky because:",
      "choices": [
        "Backups expire",
        "Cloud storage deletes files",
        "Copies change colors",
        "Restore may fail when needed; only tested backups are trustworthy"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Testing proves restorability. (a), (b), and (c) are not the general risk."
    },
    {
      "q": "The native .indd file remains the master because:",
      "choices": [
        "It is smallest",
        "IDML round-trips can subtly alter layouts; native files preserve full fidelity",
        "Printers require it",
        "It embeds fonts"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Native fidelity beats interchange copies. (a) is false. (c) is usually false — printers take PDFs. (d) describes PDFs."
    }
  ],
  "studyGuide": "\n<h3>Module 11 — Files, Fonts and Handoff: Quick Reference</h3>\n<p><strong>Core idea:</strong> Native masters, IDML insurance, licensed fonts, tested backups, written specs.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>IDML for older versions; native .indd stays the master.</li>\n<li>Embed fonts in PDFs; share font files only when licenses permit.</li>\n<li>3-2-1: three copies, two media, one off-site; test restores.</li>\n<li>Handoff = print PDF + package (if agreed) + delivery note with specs.</li>\n<li>Archive with a readme so the job reopens years later.</li>\n</ul>\n<p><strong>Watch out:</strong> Outlining text or keeping one copy on one drive.</p>\n<p><strong>Self-check:</strong> Build the dated project folder with readme and handoff note; prove the backup opens cleanly.</p>\n"
};
