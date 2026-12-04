// cmp199 - Module 4: A+ Core 2 Review: Operating Systems
module.exports = {
  "number": 4,
  "slug": "aplus-core2-os-review",
  "title": "A+ Core 2 Review: Operating Systems",
  "estTime": "3–4 hours",
  "objectives": [
    "Compare Windows editions and their distinguishing features.",
    "Explain file systems and partition styles: NTFS, FAT32, exFAT, GPT, MBR.",
    "Match Windows tools to jobs: Task Manager, Event Viewer, Disk and Device Manager.",
    "Distinguish sfc /scannow from chkdsk.",
    "Recall core macOS and Linux facts and commands."
  ],
  "sections": [
    {
      "heading": "Windows Editions and Installs",
      "html": "<p>Windows Home serves personal use; Pro adds BitLocker, Remote Desktop hosting, and domain join; Enterprise adds large-organisation management. A clean install wipes the drive; an in-place upgrade keeps files and apps. Back up first, always — install questions test the backup step as surely as the install type.</p>\n<p><strong>NTFS.</strong> The standard Windows file system, supporting large files, permissions, and journaling. </p>\n<p><strong>FAT32.</strong> An older file system that cannot hold a single file over 4 GB. </p>\n<p><strong>exFAT.</strong> A file system for flash drives handling large files across Windows and macOS. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Pro adds BitLocker, RDP hosting, domain join. Back up before any install.</div></p>\n"
    },
    {
      "heading": "File Systems and Partitions",
      "html": "<p>NTFS is the Windows standard. FAT32 cannot hold a file over 4 GB. exFAT handles large files on flash drives across Windows and macOS. GPT is the modern partition style supporting UEFI boot and disks over 2 TB; MBR stops at 2 TB. File-system questions hinge on the 4 GB and 2 TB limits.</p>\n<p><strong>GPT.</strong> The modern partition style supporting UEFI boot and disks over 2 TB. </p>\n<p><strong>MBR.</strong> The older partition style limited to 2 TB disks. </p>\n<p><strong>BitLocker.</strong> Windows drive encryption, available in Pro and above. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> FAT32 stops at 4 GB files; MBR stops at 2 TB disks. NTFS and GPT are the modern defaults.</div></p>\n"
    },
    {
      "heading": "Windows Tools",
      "html": "<p>Task Manager handles runaway processes; Event Viewer holds the logs; Device Manager manages drivers; Disk Management handles partitions. The commands matter: sfc /scannow repairs Windows system files, while chkdsk checks the disk for errors. Mixing those two up is a designed exam trap.</p>\n<p><strong>Task Manager.</strong> The Windows tool for viewing and ending running processes. </p>\n<p><strong>Event Viewer.</strong> The Windows tool for reading system and application logs. </p>\n<p><strong>Device Manager.</strong> The Windows tool for managing hardware drivers. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> sfc repairs system files; chkdsk checks the disk. Never swap them.</div></p>\n"
    },
    {
      "heading": "macOS and Linux",
      "html": "<p>macOS facts: System Settings, Finder, Time Machine for backup, Disk Utility, APFS file system. Linux commands: ls, pwd, cd, cp, mv, rm, chmod, grep, sudo, apt — with root holding full control. Cross-platform questions test whether you know which tool belongs to which system.</p>\n<p><strong>Disk Management.</strong> The Windows tool for partitions and drive letters. </p>\n<p><strong>sfc /scannow.</strong> The command that repairs Windows system files. </p>\n<p><strong>chkdsk.</strong> The command that checks a disk for file-system errors. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Time Machine and APFS are macOS; sudo and chmod are Linux. Know each system’s own tools.</div></p>\n"
    },
    {
      "heading": "Module Recap and Exam Tactics",
      "html": "<p>Operating systems is Core 2’s largest domain. Anchor on the limits (4 GB, 2 TB), the tool-job pairings, and the sfc/chkdsk distinction. When a stem describes symptoms, name the tool that reveals them: logs mean Event Viewer, drivers mean Device Manager, partitions mean Disk Management.</p>\n<p><strong>Time Machine.</strong> The macOS backup system. </p>\n<p><strong>APFS.</strong> The modern macOS file system. </p>\n<p><strong>sudo.</strong> The Linux command running another command with administrative rights. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Symptom to tool: logs–Event Viewer, drivers–Device Manager, partitions–Disk Management.</div></p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "NTFS",
      "def": "The standard Windows file system, supporting large files, permissions, and journaling."
    },
    {
      "term": "FAT32",
      "def": "An older file system that cannot hold a single file over 4 GB."
    },
    {
      "term": "exFAT",
      "def": "A file system for flash drives handling large files across Windows and macOS."
    },
    {
      "term": "GPT",
      "def": "The modern partition style supporting UEFI boot and disks over 2 TB."
    },
    {
      "term": "MBR",
      "def": "The older partition style limited to 2 TB disks."
    },
    {
      "term": "BitLocker",
      "def": "Windows drive encryption, available in Pro and above."
    },
    {
      "term": "Task Manager",
      "def": "The Windows tool for viewing and ending running processes."
    },
    {
      "term": "Event Viewer",
      "def": "The Windows tool for reading system and application logs."
    },
    {
      "term": "Device Manager",
      "def": "The Windows tool for managing hardware drivers."
    },
    {
      "term": "Disk Management",
      "def": "The Windows tool for partitions and drive letters."
    },
    {
      "term": "sfc /scannow",
      "def": "The command that repairs Windows system files."
    },
    {
      "term": "chkdsk",
      "def": "The command that checks a disk for file-system errors."
    },
    {
      "term": "Time Machine",
      "def": "The macOS backup system."
    },
    {
      "term": "APFS",
      "def": "The modern macOS file system."
    },
    {
      "term": "sudo",
      "def": "The Linux command running another command with administrative rights."
    }
  ],
  "video": {
    "title": "Operating Systems Overview - CompTIA A+ 220-1202 - 1.1",
    "embedUrl": "https://www.youtube.com/embed/IhcZqUs1IF8",
    "note": "Operating systems reviews for Core 2. Drill the file-system limits and the tool pairings.",
    "more": [
      {
        "title": "An Overview of Windows - CompTIA A+ 220-1202 - 1.3",
        "url": "https://www.youtube.com/watch?v=B7JZ6rfH06Q"
      },
      {
        "title": "Linux - CompTIA A+ 220-1202 - 1.9",
        "url": "https://www.youtube.com/watch?v=cpc3bHzWKG4"
      },
      {
        "title": "File Systems - CompTIA A+ 220-1202 - 1.1",
        "url": "https://www.youtube.com/watch?v=lwCu2rpXP1E"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In your own words, explain what “NTFS” means and why it matters in this module. Use one example from the module.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: NTFS — The standard Windows file system, supporting large files, permissions, and journaling. Step 2: It matters because it supports this objective: Compare Windows editions and their distinguishing features. Step 3: A good answer names the term correctly, explains it in plain words, and gives one real example from the module sections.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Compare “FAT32” and “exFAT”. How are they different, and when would you use each one?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: FAT32 — An older file system that cannot hold a single file over 4 GB. Step 2: exFAT — A file system for flash drives handling large files across Windows and macOS. Step 3: A good answer states both definitions accurately and gives one situation where each one is the right choice.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A user must copy a 6 GB video file to a FAT32 flash drive and it fails. Why, and which file system fixes it? A second user has a 3 TB disk initialised as MBR showing only 2 TB usable — why?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: FAT32 cannot hold files over 4 GB; the 6 GB file exceeds the limit. exFAT fixes it for flash drives. Step 2: MBR partitions stop at 2 TB, so the 3 TB disk shows 2 TB usable. Step 3: GPT is required for disks over 2 TB.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A classmate says they do not understand this module's main idea: “Explain file systems and partition styles: NTFS, FAT32, exFAT, GPT, MBR.” Explain it to them in three short sentences, in plain words.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Start with the plain idea — Explain file systems and partition styles: NTFS, FAT32, exFAT, GPT, MBR. Step 2: Give one concrete example from the module sections. Step 3: End with what the classmate should be able to do or spot after learning it. A good answer uses no jargon without explaining it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Write a short scenario (3–4 sentences) in which someone gets “BitLocker” wrong, and explain what the correct understanding or action would be.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: The scenario shows the mistake clearly. Step 2: The correct view is: BitLocker — Windows drive encryption, available in Pro and above. Step 3: The fix follows from that definition and from the module's accuracy and safety rules. A good answer names the mistake, the correct fact, and the correct action.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> What is the single most important accuracy or safety point in this module, and what could go wrong if someone ignores it?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Name the point — it comes from this module's objectives: Recall core macOS and Linux facts and commands. Step 2: Explain why it matters in plain words. Step 3: Describe one realistic consequence of ignoring it, and the correct habit instead. A good answer is specific to this module, not a general statement about being careful.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does the term “NTFS” mean?",
      "choices": [
        "An older file system that cannot hold a single file over 4 GB.",
        "The macOS backup system.",
        "Windows drive encryption, available in Pro and above.",
        "The standard Windows file system, supporting large files, permissions, and journaling."
      ],
      "answer": 3,
      "explanation": "Correct: (d). NTFS means: The standard Windows file system, supporting large files, permissions, and journaling. (a) is the definition of FAT32, not of NTFS. (b) is the definition of Time Machine, not of NTFS. (c) is the definition of BitLocker, not of NTFS."
    },
    {
      "q": "Which term means: The older partition style limited to 2 TB disks.",
      "choices": [
        "MBR",
        "Time Machine",
        "NTFS",
        "GPT"
      ],
      "answer": 0,
      "explanation": "Correct: (a). MBR is the term for: The older partition style limited to 2 TB disks. (b) Time Machine means The macOS backup system. (c) NTFS means The standard Windows file system, supporting large files, permissions, and journaling. (d) GPT means The modern partition style supporting UEFI boot and disks over 2 TB."
    },
    {
      "q": "Which of the following is TRUE about Device Manager?",
      "choices": [
        "The older partition style limited to 2 TB disks.",
        "A file system for flash drives handling large files across Windows and macOS.",
        "The Linux command running another command with administrative rights.",
        "The Windows tool for managing hardware drivers."
      ],
      "answer": 3,
      "explanation": "Correct: (d). Device Manager: The Windows tool for managing hardware drivers. (a) describes MBR, not Device Manager. (b) describes exFAT, not Device Manager. (c) describes sudo, not Device Manager."
    },
    {
      "q": "Which term means: A file system for flash drives handling large files across Windows and macOS.",
      "choices": [
        "exFAT",
        "APFS",
        "Task Manager",
        "Event Viewer"
      ],
      "answer": 0,
      "explanation": "Correct: (a). exFAT is the term for: A file system for flash drives handling large files across Windows and macOS. (b) APFS means The modern macOS file system. (c) Task Manager means The Windows tool for viewing and ending running processes. (d) Event Viewer means The Windows tool for reading system and application logs."
    },
    {
      "q": "What does the term “chkdsk” mean?",
      "choices": [
        "The Windows tool for viewing and ending running processes.",
        "A file system for flash drives handling large files across Windows and macOS.",
        "The Windows tool for reading system and application logs.",
        "The command that checks a disk for file-system errors."
      ],
      "answer": 3,
      "explanation": "Correct: (d). chkdsk means: The command that checks a disk for file-system errors. (a) is the definition of Task Manager, not of chkdsk. (b) is the definition of exFAT, not of chkdsk. (c) is the definition of Event Viewer, not of chkdsk."
    },
    {
      "q": "Which of the following is TRUE about Task Manager?",
      "choices": [
        "The modern macOS file system.",
        "The Windows tool for viewing and ending running processes.",
        "The Windows tool for reading system and application logs.",
        "The Windows tool for partitions and drive letters."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Task Manager: The Windows tool for viewing and ending running processes. (a) describes APFS, not Task Manager. (c) describes Event Viewer, not Task Manager. (d) describes Disk Management, not Task Manager."
    },
    {
      "q": "Windows system files are corrupt after a bad update. Which command repairs them?",
      "choices": [
        "chkdsk",
        "sfc /scannow",
        "format",
        "ipconfig"
      ],
      "answer": 1,
      "explanation": "Correct: (b). sfc /scannow repairs Windows system files. (a) is wrong: chkdsk checks the disk, not system files. (c) is wrong: formatting erases the drive. (d) is wrong: ipconfig shows network configuration."
    },
    {
      "q": "Which Windows edition feature set includes BitLocker and domain join?",
      "choices": [
        "Home",
        "Pro",
        "Any edition with a sticker",
        "None; those are Linux features"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Pro adds BitLocker, Remote Desktop hosting, and domain join over Home. (a) is wrong: Home lacks them. (c) is wrong: features follow editions, not stickers. (d) is wrong: both are Windows Pro features."
    }
  ],
  "studyGuide": "\n<h3>Module 4 — A+ Core 2 Review: Operating Systems: Quick Reference</h3>\n<p><strong>Core idea:</strong> Compare Windows editions and their distinguishing features.</p>\n<p><strong>Key terms:</strong> NTFS · FAT32 · exFAT · GPT · MBR · BitLocker · Task Manager · Event Viewer.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Compare Windows editions and their distinguishing features.</li>\n<li>Explain file systems and partition styles: NTFS, FAT32, exFAT, GPT, MBR.</li>\n<li>Match Windows tools to jobs: Task Manager, Event Viewer, Disk and Device Manager.</li>\n</ul>\n<p><strong>Watch out:</strong> sfc repairs system files; chkdsk checks the disk — the exam swaps them to trap you.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
