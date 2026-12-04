// cmp114 - Module 4: Backups & Recovery in the Cloud
module.exports = {
  "number": 4,
  "slug": "backups-and-recovery",
  "title": "Backups & Recovery in the Cloud",
  "estTime": "3–4 hours",
  "objectives": [
    "Explain the 3-2-1 backup rule in plain words.",
    "Tell the difference between full, incremental, and differential backups.",
    "Describe restore testing and why untested backups fail.",
    "Choose backup frequency and retention from how much data loss is acceptable.",
    "Explain cloud backup trade-offs: cost, speed, and trust."
  ],
  "sections": [
    {
      "heading": "Why Backups Exist",
      "html": "<p>Files are lost to disk failures, theft, ransomware, fire, and simple human error — the deleted folder is the commonest disaster of all. A backup is a copy kept so the original can be restored after loss. The question is never whether storage fails, but whether your copy survives the same event that took the original.</p>\n<p><strong>Backup.</strong> A copy of data kept so the original can be restored after loss or damage. </p>\n<p><strong>Restore.</strong> Copying backed-up data back into place after loss, making it usable again. </p>\n<p><strong>3-2-1 rule.</strong> A backup guideline: three copies, on two different media, with one copy off site. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> A backup is insurance against the day the original is gone. That day is a matter of when, not if.</div></p>\n"
    },
    {
      "heading": "The 3-2-1 Rule",
      "html": "<p>The classic rule: keep three copies of important data, on two different kinds of media, with one copy off site. Cloud backup supplies the off-site copy elegantly — a fire or theft at home cannot reach it. The rule’s logic is independence: copies that share a failure (same disk, same building, same account) are one copy wearing costumes.</p>\n<p><strong>Full backup.</strong> A backup copying all selected data; slow to create, fastest to restore. </p>\n<p><strong>Incremental backup.</strong> A backup copying only data changed since the last backup; restoring needs the full backup plus each incremental. </p>\n<p><strong>Differential backup.</strong> A backup copying data changed since the last full backup; restoring needs the full plus the latest differential. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Three copies, two media, one off site. Independence is what makes copies count.</div></p>\n"
    },
    {
      "heading": "Full, Incremental, Differential",
      "html": "<p>A full backup copies everything: slow to make, fastest to restore. An incremental backup copies only what changed since the last backup of any kind: fast to make, but restoring needs the full backup plus every incremental since. A differential copies what changed since the last full backup, sitting between the two. Cloud services blend these ideas, but the trade-off — backup speed versus restore speed — never disappears.</p>\n<p><strong>Off-site copy.</strong> A backup stored away from the original’s location, protecting against fire, theft, and flood. </p>\n<p><strong>Retention.</strong> How long backup copies are kept before older ones are deleted. </p>\n<p><strong>Recovery point.</strong> How recent the restored data will be; backing up daily means losing at most a day’s work. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Full is slow to make and fast to restore; incremental reverses it. Choose by which pain you prefer.</div></p>\n"
    },
    {
      "heading": "Testing Restores",
      "html": "<p>An untested backup is a hope, not a backup. Restores fail for dull reasons: the backup job silently stopped months ago, the encryption key is lost, the restored files are corrupt. Testing means actually restoring files to a spare location and opening them, on a schedule. The test takes minutes; discovering failure during a real disaster costs the data.</p>\n<p><strong>Recovery time.</strong> How long restoring takes before the data or system is usable again. </p>\n<p><strong>Restore test.</strong> Actually restoring files from backup to prove the backup works. </p>\n<p><strong>Backup schedule.</strong> The planned times and frequency at which backups run automatically. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Test restores on a schedule. Backups fail silently; only a restore proves they work.</div></p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p>You can now design a simple backup plan: 3-2-1 copies, a frequency matched to how much work you can afford to lose, and tested restores. Common mistakes: backing up to a drive that lives beside the computer it protects, never testing, and keeping the only backup in the same cloud account whose password is the thing that gets stolen. Separate the copies, separate the risks.</p>\n<p><strong>Encryption (backup).</strong> Scrambling backup data so it can only be read with the correct key, protecting it if stolen. </p>\n<p><strong>Snapshot.</strong> A point-in-time copy of a system or volume that can be restored to that moment. </p>\n<p><strong>Air gap.</strong> Physical or logical separation between a backup and the main system, so one attack cannot reach both. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Copies that share a risk share a fate. Separate locations, separate accounts, tested restores.</div></p>\n"
    }
  ],
  "keyTerms": [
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
    },
    {
      "term": "Differential backup",
      "def": "A backup copying data changed since the last full backup; restoring needs the full plus the latest differential."
    },
    {
      "term": "Off-site copy",
      "def": "A backup stored away from the original’s location, protecting against fire, theft, and flood."
    },
    {
      "term": "Retention",
      "def": "How long backup copies are kept before older ones are deleted."
    },
    {
      "term": "Recovery point",
      "def": "How recent the restored data will be; backing up daily means losing at most a day’s work."
    },
    {
      "term": "Recovery time",
      "def": "How long restoring takes before the data or system is usable again."
    },
    {
      "term": "Restore test",
      "def": "Actually restoring files from backup to prove the backup works."
    },
    {
      "term": "Backup schedule",
      "def": "The planned times and frequency at which backups run automatically."
    },
    {
      "term": "Encryption (backup)",
      "def": "Scrambling backup data so it can only be read with the correct key, protecting it if stolen."
    },
    {
      "term": "Snapshot",
      "def": "A point-in-time copy of a system or volume that can be restored to that moment."
    },
    {
      "term": "Air gap",
      "def": "Physical or logical separation between a backup and the main system, so one attack cannot reach both."
    }
  ],
  "video": {
    "title": "Want TOTAL peace of mind? Learn how to backup your PC like a PRO!",
    "embedUrl": "https://www.youtube.com/embed/kDYKLzm-EMo",
    "note": "Backing up like a professional. Note the emphasis on copies in separate places and on testing that restores work.",
    "more": [
      {
        "title": "How to Backup Your Computer the Easy Way (and Protect Your Data)!",
        "url": "https://www.youtube.com/watch?v=HiOSZRBfbHo"
      },
      {
        "title": "How to backup your files easily with this simple beginner's guide!",
        "url": "https://www.youtube.com/watch?v=vWmg3nRV_8Q"
      },
      {
        "title": "Cloud Computing In 6 Minutes | What Is Cloud Computing? | Cloud Computing Explained | Simplilearn",
        "url": "https://www.youtube.com/watch?v=M988_fsOSWo"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In your own words, explain what “Backup” means and why it matters in this module. Use one example from the module.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Backup — A copy of data kept so the original can be restored after loss or damage. Step 2: It matters because it supports this objective: Explain the 3-2-1 backup rule in plain words. Step 3: A good answer names the term correctly, explains it in plain words, and gives one real example from the module sections.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Compare “Restore” and “3-2-1 rule”. How are they different, and when would you use each one?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Restore — Copying backed-up data back into place after loss, making it usable again. Step 2: 3-2-1 rule — A backup guideline: three copies, on two different media, with one copy off site. Step 3: A good answer states both definitions accurately and gives one situation where each one is the right choice.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A studio backs up 80 GB fully each Sunday. Each weekday, 4 GB of data changes. Compare the week’s backup storage for daily incrementals versus daily differentials (Monday to Saturday, 6 days).</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Incrementals store each day’s change once: 6 × 4 = 24 GB, plus the 80 GB full = 104 GB total. Step 2: Differentials store all changes since Sunday: 4+8+12+16+20+24 = 84 GB, plus 80 = 164 GB. Step 3: Incrementals use less storage but need more pieces to restore.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A classmate says they do not understand this module's main idea: “Tell the difference between full, incremental, and differential backups.” Explain it to them in three short sentences, in plain words.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Start with the plain idea — Tell the difference between full, incremental, and differential backups. Step 2: Give one concrete example from the module sections. Step 3: End with what the classmate should be able to do or spot after learning it. A good answer uses no jargon without explaining it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Write a short scenario (3–4 sentences) in which someone gets “Differential backup” wrong, and explain what the correct understanding or action would be.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: The scenario shows the mistake clearly. Step 2: The correct view is: Differential backup — A backup copying data changed since the last full backup; restoring needs the full plus the latest differential. Step 3: The fix follows from that definition and from the module's accuracy and safety rules. A good answer names the mistake, the correct fact, and the correct action.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> What is the single most important accuracy or safety point in this module, and what could go wrong if someone ignores it?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Name the point — it comes from this module's objectives: Explain cloud backup trade-offs: cost, speed, and trust. Step 2: Explain why it matters in plain words. Step 3: Describe one realistic consequence of ignoring it, and the correct habit instead. A good answer is specific to this module, not a general statement about being careful.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does the term “Backup” mean?",
      "choices": [
        "A copy of data kept so the original can be restored after loss or damage.",
        "Copying backed-up data back into place after loss, making it usable again.",
        "Scrambling backup data so it can only be read with the correct key, protecting it if stolen.",
        "A backup copying data changed since the last full backup; restoring needs the full plus the latest differential."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Backup means: A copy of data kept so the original can be restored after loss or damage. (b) is the definition of Restore, not of Backup. (c) is the definition of Encryption (backup), not of Backup. (d) is the definition of Differential backup, not of Backup."
    },
    {
      "q": "Which term means: A backup copying only data changed since the last backup; restoring needs the full backup plus each incremental.",
      "choices": [
        "Encryption (backup)",
        "Backup",
        "Incremental backup",
        "Full backup"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Incremental backup is the term for: A backup copying only data changed since the last backup; restoring needs the full backup plus each incremental. (a) Encryption (backup) means Scrambling backup data so it can only be read with the correct key, protecting it if stolen. (b) Backup means A copy of data kept so the original can be restored after loss or damage. (d) Full backup means A backup copying all selected data; slow to create, fastest to restore."
    },
    {
      "q": "Which of the following is TRUE about Recovery point?",
      "choices": [
        "A backup copying only data changed since the last backup; restoring needs the full backup plus each incremental.",
        "How recent the restored data will be; backing up daily means losing at most a day’s work.",
        "A backup guideline: three copies, on two different media, with one copy off site.",
        "Physical or logical separation between a backup and the main system, so one attack cannot reach both."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Recovery point: How recent the restored data will be; backing up daily means losing at most a day’s work. (a) describes Incremental backup, not Recovery point. (c) describes 3-2-1 rule, not Recovery point. (d) describes Air gap, not Recovery point."
    },
    {
      "q": "Which term means: A backup guideline: three copies, on two different media, with one copy off site.",
      "choices": [
        "Snapshot",
        "Off-site copy",
        "Retention",
        "3-2-1 rule"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 3-2-1 rule is the term for: A backup guideline: three copies, on two different media, with one copy off site. (a) Snapshot means A point-in-time copy of a system or volume that can be restored to that moment. (b) Off-site copy means A backup stored away from the original’s location, protecting against fire, theft, and flood. (c) Retention means How long backup copies are kept before older ones are deleted."
    },
    {
      "q": "What does the term “Backup schedule” mean?",
      "choices": [
        "A backup stored away from the original’s location, protecting against fire, theft, and flood.",
        "A backup guideline: three copies, on two different media, with one copy off site.",
        "The planned times and frequency at which backups run automatically.",
        "How long backup copies are kept before older ones are deleted."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Backup schedule means: The planned times and frequency at which backups run automatically. (a) is the definition of Off-site copy, not of Backup schedule. (b) is the definition of 3-2-1 rule, not of Backup schedule. (d) is the definition of Retention, not of Backup schedule."
    },
    {
      "q": "Which of the following is TRUE about Off-site copy?",
      "choices": [
        "A backup stored away from the original’s location, protecting against fire, theft, and flood.",
        "A point-in-time copy of a system or volume that can be restored to that moment.",
        "How long backup copies are kept before older ones are deleted.",
        "How long restoring takes before the data or system is usable again."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Off-site copy: A backup stored away from the original’s location, protecting against fire, theft, and flood. (b) describes Snapshot, not Off-site copy. (c) describes Retention, not Off-site copy. (d) describes Recovery time, not Off-site copy."
    },
    {
      "q": "A photographer keeps backups on an external drive sitting beside the computer. Which part of the 3-2-1 rule is missing?",
      "choices": [
        "Three copies",
        "Two media types",
        "Daily frequency",
        "One copy off site — a fire or theft would take both"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Both copies share one location, so a single fire or theft destroys everything. (a) is wrong: the count of copies is not the stated problem. (b) is wrong: the media differ already. (c) is wrong: frequency is not part of the 3-2-1 rule."
    },
    {
      "q": "A backup job has reported success for months, but a test restore finds the files unreadable. What lesson does this teach?",
      "choices": [
        "Backups are useless",
        "Only a tested restore proves a backup works; success messages are not proof",
        "Cloud backup is always unreliable",
        "Restores should never be attempted"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Silent corruption is exactly why restore testing exists. (a) is wrong: the failure was in verification, not in the idea of backups. (c) is wrong: one bad job does not condemn a medium. (d) is wrong: attempting restores in tests is the correct habit."
    }
  ],
  "studyGuide": "\n<h3>Module 4 — Backups & Recovery in the Cloud: Quick Reference</h3>\n<p><strong>Core idea:</strong> Explain the 3-2-1 backup rule in plain words.</p>\n<p><strong>Key terms:</strong> Backup · Restore · 3-2-1 rule · Full backup · Incremental backup · Differential backup · Off-site copy · Retention.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Explain the 3-2-1 backup rule in plain words.</li>\n<li>Tell the difference between full, incremental, and differential backups.</li>\n<li>Describe restore testing and why untested backups fail.</li>\n</ul>\n<p><strong>Watch out:</strong> An untested backup is a hope. Restore files on a schedule to prove the backup works.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
