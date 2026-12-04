// cmp199 - Module 10: Cloud Review: Models, Storage, Backup & Virtualization
module.exports = {
  "number": 10,
  "slug": "cloud-review-models-storage-virt",
  "title": "Cloud Review: Models, Storage, Backup & Virtualization",
  "estTime": "3–4 hours",
  "objectives": [
    "Place services into IaaS, PaaS, and SaaS and state who manages what.",
    "Distinguish sync, sharing, and backup, and set permissions deliberately.",
    "Design backups by the 3-2-1 rule with tested restores.",
    "Explain VMs, hypervisors, and containers at review speed.",
    "Compute cloud costs: hourly servers, storage overages, backup storage."
  ],
  "sections": [
    {
      "heading": "Service Models, Reviewed",
      "html": "<p>IaaS rents infrastructure you manage; PaaS rents a platform for your code; SaaS rents finished software. Shared responsibility never changes: the provider secures the cloud, you secure your data, accounts, and configuration. Model questions describe a need — control, code-only, or ready-made — and the model follows.</p>\n<p><strong>IaaS.</strong> Infrastructure as a Service: renting virtual servers, storage, and networking that you configure and manage. </p>\n<p><strong>PaaS.</strong> Platform as a Service: renting a managed platform for building and running applications without managing servers. </p>\n<p><strong>SaaS.</strong> Software as a Service: finished software used over the internet, fully run by the provider. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> IaaS control, PaaS code, SaaS ready-made. Your data and accounts are always your responsibility.</div></p>\n"
    },
    {
      "heading": "Storage, Sync, Sharing, Reviewed",
      "html": "<p>Sync mirrors changes including deletions; sharing settings decide audiences, with anyone-with-the-link as the riskiest; version history rescues edits inside its window. None of these is a backup. Storage scenarios test the sync-versus-backup distinction and permission matching: named people for sensitive files.</p>\n<p><strong>Public cloud.</strong> Cloud infrastructure owned by a provider and shared among many customers. </p>\n<p><strong>Private cloud.</strong> Cloud infrastructure dedicated to a single organisation, whether on its premises or hosted for it alone. </p>\n<p><strong>Cloud storage.</strong> Keeping files on a provider’s servers, accessible from your devices over the internet. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Sync is not backup; links are keys. Match permissions to the intended audience.</div></p>\n"
    },
    {
      "heading": "Backup and Virtualization, Reviewed",
      "html": "<p>Backups follow 3-2-1 — three copies, two media, one off site — with restore tests proving they work. Full, incremental, and differential trade backup speed against restore effort. Virtualization: hypervisors create isolated VMs (type 1 on hardware, type 2 on a desktop OS); containers share a kernel and isolate less deeply; snapshots are not backups.</p>\n<p><strong>Sync.</strong> Automatically copying changes between devices and cloud storage so all copies match. </p>\n<p><strong>Sharing permission.</strong> A setting deciding who may view or edit a shared file or folder. </p>\n<p><strong>Anyone-with-the-link.</strong> A sharing setting where possession of the link alone grants access, with no sign-in required. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> 3-2-1 with tested restores. Snapshots share the VM’s fate and are not backups.</div></p>\n"
    },
    {
      "heading": "Computed Review",
      "html": "<p>Expect hourly-cost multiplications, storage overages, and incremental-versus-differential storage totals. Convert days to hours carefully, subtract included allowances before pricing overages, and sum differential growth day by day. Unit discipline — GB versus hours versus currency — prevents most slips.</p>\n<p><strong>Version history.</strong> Stored earlier versions of a file that can be viewed or restored within a retention window. </p>\n<p><strong>Backup.</strong> A copy of data kept so the original can be restored after loss or damage. </p>\n<p><strong>Restore.</strong> Copying backed-up data back into place after loss, making it usable again. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Convert units first, subtract allowances, then multiply. Unit discipline prevents cost errors.</div></p>\n"
    },
    {
      "heading": "Module Recap and Exam Tactics",
      "html": "<p>This review covers cmp114 Modules 1–5. Cloud scenarios reward the responsibility split: whatever the model, the customer’s data, accounts, and configuration remain the customer’s. When in doubt, choose the answer that keeps a tested, off-site backup.</p>\n<p><strong>3-2-1 rule.</strong> A backup guideline: three copies, on two different media, with one copy off site. </p>\n<p><strong>Full backup.</strong> A backup copying all selected data; slow to create, fastest to restore. </p>\n<p><strong>Incremental backup.</strong> A backup copying only data changed since the last backup; restoring needs the full backup plus each incremental. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> The responsibility split decides cloud scenarios. Tested off-site backups win ties.</div></p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "IaaS",
      "def": "Infrastructure as a Service: renting virtual servers, storage, and networking that you configure and manage."
    },
    {
      "term": "PaaS",
      "def": "Platform as a Service: renting a managed platform for building and running applications without managing servers."
    },
    {
      "term": "SaaS",
      "def": "Software as a Service: finished software used over the internet, fully run by the provider."
    },
    {
      "term": "Public cloud",
      "def": "Cloud infrastructure owned by a provider and shared among many customers."
    },
    {
      "term": "Private cloud",
      "def": "Cloud infrastructure dedicated to a single organisation, whether on its premises or hosted for it alone."
    },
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
      "term": "Backup",
      "def": "A copy of data kept so the original can be restored after loss or damage."
    },
    {
      "term": "Restore",
      "def": "Copying backed-up data back into place after loss, making it usable again."
    },
    {
      "term": "3-2-1 rule",
      "def": "A backup guideline: three copies, on two different media, with one copy off site."
    },
    {
      "term": "Full backup",
      "def": "A backup copying all selected data; slow to create, fastest to restore."
    },
    {
      "term": "Incremental backup",
      "def": "A backup copying only data changed since the last backup; restoring needs the full backup plus each incremental."
    }
  ],
  "video": {
    "title": "Cloud Computing Services Models - IaaS PaaS SaaS Explained",
    "embedUrl": "https://www.youtube.com/embed/36zducUX16w",
    "note": "Cloud models and virtualization reviews. State who manages what for each example.",
    "more": [
      {
        "title": "IaaS vs PaaS vs SaaS: Who Controls What?",
        "url": "https://www.youtube.com/watch?v=IXG8cNr9AA8"
      },
      {
        "title": "Virtualization Services - CompTIA A+ 220-1201 - 4.1",
        "url": "https://www.youtube.com/watch?v=wPB_C7hOY-8"
      },
      {
        "title": "Want TOTAL peace of mind? Learn how to backup your PC like a PRO!",
        "url": "https://www.youtube.com/watch?v=kDYKLzm-EMo"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In your own words, explain what “IaaS” means and why it matters in this module. Use one example from the module.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: IaaS — Infrastructure as a Service: renting virtual servers, storage, and networking that you configure and manage. Step 2: It matters because it supports this objective: Place services into IaaS, PaaS, and SaaS and state who manages what. Step 3: A good answer names the term correctly, explains it in plain words, and gives one real example from the module sections.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Compare “PaaS” and “SaaS”. How are they different, and when would you use each one?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: PaaS — Platform as a Service: renting a managed platform for building and running applications without managing servers. Step 2: SaaS — Software as a Service: finished software used over the internet, fully run by the provider. Step 3: A good answer states both definitions accurately and gives one situation where each one is the right choice.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A server costs 0.04 per hour. It should run 10 hours a day for 20 days but is left on for 30 full days. What is the intended cost, the actual cost, and the waste?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Intended: 10 × 20 = 200 hours × 0.04 = 8.00. Step 2: Actual: 30 × 24 = 720 hours × 0.04 = 28.80. Step 3: Waste = 28.80 − 8.00 = 20.80.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A classmate says they do not understand this module's main idea: “Distinguish sync, sharing, and backup, and set permissions deliberately.” Explain it to them in three short sentences, in plain words.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Start with the plain idea — Distinguish sync, sharing, and backup, and set permissions deliberately. Step 2: Give one concrete example from the module sections. Step 3: End with what the classmate should be able to do or spot after learning it. A good answer uses no jargon without explaining it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Write a short scenario (3–4 sentences) in which someone gets “Cloud storage” wrong, and explain what the correct understanding or action would be.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: The scenario shows the mistake clearly. Step 2: The correct view is: Cloud storage — Keeping files on a provider’s servers, accessible from your devices over the internet. Step 3: The fix follows from that definition and from the module's accuracy and safety rules. A good answer names the mistake, the correct fact, and the correct action.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> What is the single most important accuracy or safety point in this module, and what could go wrong if someone ignores it?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Name the point — it comes from this module's objectives: Compute cloud costs: hourly servers, storage overages, backup storage. Step 2: Explain why it matters in plain words. Step 3: Describe one realistic consequence of ignoring it, and the correct habit instead. A good answer is specific to this module, not a general statement about being careful.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Capstone review: what does the term “IaaS” mean?",
      "choices": [
        "Platform as a Service: renting a managed platform for building and running applications without managing servers.",
        "Cloud infrastructure owned by a provider and shared among many customers.",
        "Infrastructure as a Service: renting virtual servers, storage, and networking that you configure and manage.",
        "Copying backed-up data back into place after loss, making it usable again."
      ],
      "answer": 2,
      "explanation": "Correct: (c). IaaS means: Infrastructure as a Service: renting virtual servers, storage, and networking that you configure and manage. (a) is the definition of PaaS, not of IaaS. (b) is the definition of Public cloud, not of IaaS. (d) is the definition of Restore, not of IaaS."
    },
    {
      "q": "Capstone review: which term means: Cloud infrastructure dedicated to a single organisation, whether on its premises or hosted for it alone.",
      "choices": [
        "Private cloud",
        "Anyone-with-the-link",
        "Sharing permission",
        "Backup"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Private cloud is the term for: Cloud infrastructure dedicated to a single organisation, whether on its premises or hosted for it alone. (b) Anyone-with-the-link means A sharing setting where possession of the link alone grants access, with no sign-in required. (c) Sharing permission means A setting deciding who may view or edit a shared file or folder. (d) Backup means A copy of data kept so the original can be restored after loss or damage."
    },
    {
      "q": "Which of the following is TRUE about Anyone-with-the-link?",
      "choices": [
        "Cloud infrastructure dedicated to a single organisation, whether on its premises or hosted for it alone.",
        "Platform as a Service: renting a managed platform for building and running applications without managing servers.",
        "A sharing setting where possession of the link alone grants access, with no sign-in required.",
        "A copy of data kept so the original can be restored after loss or damage."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Anyone-with-the-link: A sharing setting where possession of the link alone grants access, with no sign-in required. (a) describes Private cloud, not Anyone-with-the-link. (b) describes PaaS, not Anyone-with-the-link. (d) describes Backup, not Anyone-with-the-link."
    },
    {
      "q": "Capstone review: which term means: Software as a Service: finished software used over the internet, fully run by the provider.",
      "choices": [
        "Private cloud",
        "SaaS",
        "Restore",
        "Incremental backup"
      ],
      "answer": 1,
      "explanation": "Correct: (b). SaaS is the term for: Software as a Service: finished software used over the internet, fully run by the provider. (a) Private cloud means Cloud infrastructure dedicated to a single organisation, whether on its premises or hosted for it alone. (c) Restore means Copying backed-up data back into place after loss, making it usable again. (d) Incremental backup means A backup copying only data changed since the last backup; restoring needs the full backup plus each incremental."
    },
    {
      "q": "What does the term “Restore” mean?",
      "choices": [
        "Cloud infrastructure owned by a provider and shared among many customers.",
        "A backup guideline: three copies, on two different media, with one copy off site.",
        "Copying backed-up data back into place after loss, making it usable again.",
        "Stored earlier versions of a file that can be viewed or restored within a retention window."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Restore means: Copying backed-up data back into place after loss, making it usable again. (a) is the definition of Public cloud, not of Restore. (b) is the definition of 3-2-1 rule, not of Restore. (d) is the definition of Version history, not of Restore."
    },
    {
      "q": "Which of the following is TRUE about Sync?",
      "choices": [
        "Platform as a Service: renting a managed platform for building and running applications without managing servers.",
        "Automatically copying changes between devices and cloud storage so all copies match.",
        "Copying backed-up data back into place after loss, making it usable again.",
        "Software as a Service: finished software used over the internet, fully run by the provider."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Sync: Automatically copying changes between devices and cloud storage so all copies match. (a) describes PaaS, not Sync. (c) describes Restore, not Sync. (d) describes SaaS, not Sync."
    },
    {
      "q": "A team wants to deploy code without managing servers or operating systems. The model is:",
      "choices": [
        "IaaS",
        "PaaS",
        "SaaS",
        "Private cloud hardware"
      ],
      "answer": 1,
      "explanation": "Correct: (b). PaaS provides the managed platform; the team brings code. (a) is wrong: IaaS means managing the OS. (c) is wrong: SaaS is finished software, not a deployment platform. (d) is wrong: owning hardware is the opposite of the requirement."
    },
    {
      "q": "Ransomware encrypts a synced folder and sync spreads the damage. What would have preserved clean files?",
      "choices": [
        "Faster sync",
        "A tested backup with older versions, separate from sync",
        "Wider sharing",
        "A second sync account"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Backups hold pre-attack versions sync cannot overwrite. (a) spreads damage faster. (c) widens exposure. (d) mirrors the same encrypted state."
    }
  ],
  "studyGuide": "\n<h3>Module 10 — Cloud Review: Models, Storage, Backup & Virtualization: Quick Reference</h3>\n<p><strong>Core idea:</strong> Place services into IaaS, PaaS, and SaaS and state who manages what.</p>\n<p><strong>Key terms:</strong> IaaS · PaaS · SaaS · Public cloud · Private cloud · Cloud storage · Sync · Sharing permission.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Place services into IaaS, PaaS, and SaaS and state who manages what.</li>\n<li>Distinguish sync, sharing, and backup, and set permissions deliberately.</li>\n<li>Design backups by the 3-2-1 rule with tested restores.</li>\n</ul>\n<p><strong>Watch out:</strong> Snapshots are not backups, and sync is not backup — tested off-site copies are.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
