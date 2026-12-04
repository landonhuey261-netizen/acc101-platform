// cmp114 - Module 3: Cloud Storage, Sync & Sharing
module.exports = {
  "number": 3,
  "slug": "cloud-storage-sync-sharing",
  "title": "Cloud Storage, Sync & Sharing",
  "estTime": "3–4 hours",
  "objectives": [
    "Explain how cloud storage and file sync work.",
    "Tell the difference between sync, backup, and sharing.",
    "Set sharing permissions that match the intended audience.",
    "Explain version history and how it rescues overwritten work.",
    "Recognise the risks of sharing links set to “anyone with the link”."
  ],
  "sections": [
    {
      "heading": "Storage That Follows You",
      "html": "<p>Cloud storage keeps your files on the provider’s servers and syncs them to your devices. Edit a document on a laptop and the change appears on your phone, because both are looking at the same stored file. Sync watches for changes and copies them in both directions — which also means a deletion or a corrupted file syncs just as faithfully as a good edit.</p>\n<p><strong>Cloud storage.</strong> Keeping files on a provider’s servers, accessible from your devices over the internet. </p>\n<p><strong>Sync.</strong> Automatically copying changes between devices and cloud storage so all copies match. </p>\n<p><strong>Sharing permission.</strong> A setting deciding who may view or edit a shared file or folder. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Sync mirrors changes everywhere, including bad ones. That faithfulness is both its power and its danger.</div></p>\n"
    },
    {
      "heading": "Sync Is Not Backup",
      "html": "<p>Sync and backup solve different problems. Sync keeps devices consistent right now; backup keeps older copies you can return to later. If ransomware encrypts your files, sync helpfully encrypts every device’s copy too, while a proper backup still holds yesterday’s clean version. Version history narrows the gap but is not a full backup strategy, as the next module shows.</p>\n<p><strong>Anyone-with-the-link.</strong> A sharing setting where possession of the link alone grants access, with no sign-in required. </p>\n<p><strong>Version history.</strong> Stored earlier versions of a file that can be viewed or restored within a retention window. </p>\n<p><strong>Trash / recycle period.</strong> The limited time deleted cloud files remain recoverable before permanent removal. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Sync is about now; backup is about then. You need both, and one cannot replace the other.</div></p>\n"
    },
    {
      "heading": "Sharing With the Right People",
      "html": "<p>Sharing settings decide who can view or edit a file: specific people, anyone in an organisation, or anyone with the link. Each step outward trades safety for convenience. “Anyone with the link” means the link is the key — forwarded once, it opens for strangers. Match the setting to the audience: named people for anything sensitive, links only for material you would happily post in public.</p>\n<p><strong>Local copy.</strong> A file stored on your own device, which may sync with its cloud counterpart. </p>\n<p><strong>Conflict copy.</strong> A duplicate created when the same file is edited in two places before syncing completes. </p>\n<p><strong>Offline access.</strong> The ability to open synced files without a connection, using copies stored on the device. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> A sharing link is a key. Anyone-with-the-link means anyone who finds the key gets in.</div></p>\n"
    },
    {
      "heading": "Version History: The Quiet Rescue",
      "html": "<p>Cloud storage usually keeps earlier versions of files, letting you view or restore what a document looked like yesterday. Version history rescues overwritten paragraphs, bad edits, and accidental deletions within its retention window. It is a safety net with limits: versions expire, and deleted files leave the trash eventually. Know your provider’s windows before you need them.</p>\n<p><strong>Storage quota.</strong> The maximum amount of cloud storage an account may use under its plan. </p>\n<p><strong>Bandwidth.</strong> The rate at which data can move over a connection, limiting how fast sync completes. </p>\n<p><strong>Selective sync.</strong> Choosing which folders sync to a device, saving local space. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Version history rescues edits inside its window. Know the window before the day you need it.</div></p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p>You can now distinguish sync, backup, and sharing, and set permissions deliberately. Common mistakes: treating sync as a backup, sharing sensitive files by open link, and assuming deleted cloud files are recoverable forever. The habits that prevent all three: name your audience before sharing, keep a real backup, and check version and trash retention on every account you rely on.</p>\n<p><strong>Link expiry.</strong> A setting that makes a sharing link stop working after a chosen time. </p>\n<p><strong>Download permission.</strong> A sharing option controlling whether viewers may save their own copy of a file. </p>\n<p><strong>Ownership.</strong> Which account controls a file’s sharing settings and deletion, regardless of who can view it. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Name the audience, keep a backup, know the retention windows. Three habits, most cloud-storage disasters avoided.</div></p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Cloud storage",
      "def": "Keeping files on a provider’s servers, accessible from your devices over the internet."
    },
    {
      "term": "Sync",
      "def": "Automatically copying changes between devices and cloud storage so all copies match."
    },
    {
      "term": "Sharing permission",
      "def": "A setting deciding who may view or edit a shared file or folder."
    },
    {
      "term": "Anyone-with-the-link",
      "def": "A sharing setting where possession of the link alone grants access, with no sign-in required."
    },
    {
      "term": "Version history",
      "def": "Stored earlier versions of a file that can be viewed or restored within a retention window."
    },
    {
      "term": "Trash / recycle period",
      "def": "The limited time deleted cloud files remain recoverable before permanent removal."
    },
    {
      "term": "Local copy",
      "def": "A file stored on your own device, which may sync with its cloud counterpart."
    },
    {
      "term": "Conflict copy",
      "def": "A duplicate created when the same file is edited in two places before syncing completes."
    },
    {
      "term": "Offline access",
      "def": "The ability to open synced files without a connection, using copies stored on the device."
    },
    {
      "term": "Storage quota",
      "def": "The maximum amount of cloud storage an account may use under its plan."
    },
    {
      "term": "Bandwidth",
      "def": "The rate at which data can move over a connection, limiting how fast sync completes."
    },
    {
      "term": "Selective sync",
      "def": "Choosing which folders sync to a device, saving local space."
    },
    {
      "term": "Link expiry",
      "def": "A setting that makes a sharing link stop working after a chosen time."
    },
    {
      "term": "Download permission",
      "def": "A sharing option controlling whether viewers may save their own copy of a file."
    },
    {
      "term": "Ownership",
      "def": "Which account controls a file’s sharing settings and deletion, regardless of who can view it."
    }
  ],
  "video": {
    "title": "Want TOTAL peace of mind? Learn how to backup your PC like a PRO!",
    "embedUrl": "https://www.youtube.com/embed/kDYKLzm-EMo",
    "note": "Backing up and syncing files the safe way. Watch for the difference between keeping devices in sync and keeping recoverable copies.",
    "more": [
      {
        "title": "How to backup your files easily with this simple beginner's guide!",
        "url": "https://www.youtube.com/watch?v=vWmg3nRV_8Q"
      },
      {
        "title": "How to Backup Your Computer the Easy Way (and Protect Your Data)!",
        "url": "https://www.youtube.com/watch?v=HiOSZRBfbHo"
      },
      {
        "title": "Cloud Productivity Tools - CompTIA A+ 220-1202 - 1.11",
        "url": "https://www.youtube.com/watch?v=FTRbdIjK1DU"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In your own words, explain what “Cloud storage” means and why it matters in this module. Use one example from the module.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Cloud storage — Keeping files on a provider’s servers, accessible from your devices over the internet. Step 2: It matters because it supports this objective: Explain how cloud storage and file sync work. Step 3: A good answer names the term correctly, explains it in plain words, and gives one real example from the module sections.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Compare “Sync” and “Sharing permission”. How are they different, and when would you use each one?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Sync — Automatically copying changes between devices and cloud storage so all copies match. Step 2: Sharing permission — A setting deciding who may view or edit a shared file or folder. Step 3: A good answer states both definitions accurately and gives one situation where each one is the right choice.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A project folder holds 2,400 MB. Your connection uploads at 20 MB per second in ideal conditions, but real throughput is half that. Roughly how long will the first full sync take?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Real throughput = 20 ÷ 2 = 10 MB per second. Step 2: Time = 2,400 ÷ 10 = 240 seconds. Step 3: About 4 minutes for the first sync; later syncs move only changed files and are far quicker.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A classmate says they do not understand this module's main idea: “Tell the difference between sync, backup, and sharing.” Explain it to them in three short sentences, in plain words.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Start with the plain idea — Tell the difference between sync, backup, and sharing. Step 2: Give one concrete example from the module sections. Step 3: End with what the classmate should be able to do or spot after learning it. A good answer uses no jargon without explaining it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Write a short scenario (3–4 sentences) in which someone gets “Trash / recycle period” wrong, and explain what the correct understanding or action would be.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: The scenario shows the mistake clearly. Step 2: The correct view is: Trash / recycle period — The limited time deleted cloud files remain recoverable before permanent removal. Step 3: The fix follows from that definition and from the module's accuracy and safety rules. A good answer names the mistake, the correct fact, and the correct action.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> What is the single most important accuracy or safety point in this module, and what could go wrong if someone ignores it?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Name the point — it comes from this module's objectives: Recognise the risks of sharing links set to “anyone with the link”. Step 2: Explain why it matters in plain words. Step 3: Describe one realistic consequence of ignoring it, and the correct habit instead. A good answer is specific to this module, not a general statement about being careful.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does the term “Cloud storage” mean?",
      "choices": [
        "Keeping files on a provider’s servers, accessible from your devices over the internet.",
        "A setting that makes a sharing link stop working after a chosen time.",
        "Automatically copying changes between devices and cloud storage so all copies match.",
        "Choosing which folders sync to a device, saving local space."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Cloud storage means: Keeping files on a provider’s servers, accessible from your devices over the internet. (b) is the definition of Link expiry, not of Cloud storage. (c) is the definition of Sync, not of Cloud storage. (d) is the definition of Selective sync, not of Cloud storage."
    },
    {
      "q": "Which term means: Stored earlier versions of a file that can be viewed or restored within a retention window.",
      "choices": [
        "Conflict copy",
        "Selective sync",
        "Version history",
        "Trash / recycle period"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Version history is the term for: Stored earlier versions of a file that can be viewed or restored within a retention window. (a) Conflict copy means A duplicate created when the same file is edited in two places before syncing completes. (b) Selective sync means Choosing which folders sync to a device, saving local space. (d) Trash / recycle period means The limited time deleted cloud files remain recoverable before permanent removal."
    },
    {
      "q": "Which of the following is TRUE about Offline access?",
      "choices": [
        "Automatically copying changes between devices and cloud storage so all copies match.",
        "The ability to open synced files without a connection, using copies stored on the device.",
        "Keeping files on a provider’s servers, accessible from your devices over the internet.",
        "Which account controls a file’s sharing settings and deletion, regardless of who can view it."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Offline access: The ability to open synced files without a connection, using copies stored on the device. (a) describes Sync, not Offline access. (c) describes Cloud storage, not Offline access. (d) describes Ownership, not Offline access."
    },
    {
      "q": "Which term means: A setting deciding who may view or edit a shared file or folder.",
      "choices": [
        "Ownership",
        "Trash / recycle period",
        "Sync",
        "Sharing permission"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Sharing permission is the term for: A setting deciding who may view or edit a shared file or folder. (a) Ownership means Which account controls a file’s sharing settings and deletion, regardless of who can view it. (b) Trash / recycle period means The limited time deleted cloud files remain recoverable before permanent removal. (c) Sync means Automatically copying changes between devices and cloud storage so all copies match."
    },
    {
      "q": "What does the term “Selective sync” mean?",
      "choices": [
        "The limited time deleted cloud files remain recoverable before permanent removal.",
        "A sharing setting where possession of the link alone grants access, with no sign-in required.",
        "Choosing which folders sync to a device, saving local space.",
        "A setting deciding who may view or edit a shared file or folder."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Selective sync means: Choosing which folders sync to a device, saving local space. (a) is the definition of Trash / recycle period, not of Selective sync. (b) is the definition of Anyone-with-the-link, not of Selective sync. (d) is the definition of Sharing permission, not of Selective sync."
    },
    {
      "q": "Which of the following is TRUE about Local copy?",
      "choices": [
        "A file stored on your own device, which may sync with its cloud counterpart.",
        "A sharing setting where possession of the link alone grants access, with no sign-in required.",
        "Choosing which folders sync to a device, saving local space.",
        "The limited time deleted cloud files remain recoverable before permanent removal."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Local copy: A file stored on your own device, which may sync with its cloud counterpart. (b) describes Anyone-with-the-link, not Local copy. (c) describes Selective sync, not Local copy. (d) describes Trash / recycle period, not Local copy."
    },
    {
      "q": "Ransomware encrypts files on a laptop, and sync copies the encrypted versions to the cloud and a second computer. What would have protected the clean files?",
      "choices": [
        "A faster internet connection",
        "Sharing the folder more widely",
        "Renaming the files",
        "A real backup holding older clean versions, separate from sync"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Backup keeps earlier clean copies that sync cannot overwrite. (a) is wrong: speed does not preserve old versions. (b) is wrong: wider sharing spreads risk. (c) is wrong: names do not affect encryption."
    },
    {
      "q": "You must share a contract containing prices with one named client. Which sharing setting fits?",
      "choices": [
        "Anyone with the link can edit",
        "The named client only, view access",
        "Anyone in your organisation can edit",
        "Public on the web"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Named-person, view-only access matches a single intended reader of sensitive material. (a) is wrong: an open link can be forwarded to anyone. (c) is wrong: the whole organisation does not need a client’s contract. (d) is wrong: public posting exposes prices to competitors."
    }
  ],
  "studyGuide": "\n<h3>Module 3 — Cloud Storage, Sync & Sharing: Quick Reference</h3>\n<p><strong>Core idea:</strong> Explain how cloud storage and file sync work.</p>\n<p><strong>Key terms:</strong> Cloud storage · Sync · Sharing permission · Anyone-with-the-link · Version history · Trash / recycle period · Local copy · Conflict copy.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Explain how cloud storage and file sync work.</li>\n<li>Tell the difference between sync, backup, and sharing.</li>\n<li>Set sharing permissions that match the intended audience.</li>\n</ul>\n<p><strong>Watch out:</strong> Sync mirrors deletions and corruption too — it is not a backup.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
