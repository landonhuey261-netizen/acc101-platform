// cmp199 - Module 5: A+ Core 2 Review: Security
module.exports = {
  "number": 5,
  "slug": "aplus-core2-security-review",
  "title": "A+ Core 2 Review: Security",
  "estTime": "3–4 hours",
  "objectives": [
    "Classify malware types by behaviour: virus, worm, Trojan, ransomware, and more.",
    "Recite the malware removal order.",
    "Identify social-engineering attacks by name.",
    "Apply authentication factors and least privilege.",
    "Secure a SOHO network with the standard checklist."
  ],
  "sections": [
    {
      "heading": "Malware by Behaviour",
      "html": "<p>A virus attaches to a file; a worm spreads by itself; a Trojan pretends to be useful; ransomware encrypts files for payment — restore from backup, do not pay; spyware watches; a keylogger records keystrokes; a rootkit hides deep in the system. Classification questions describe behaviour and ask for the name. Behaviour is the fingerprint.</p>\n<p><strong>Virus.</strong> Malware that attaches to a file and spreads when the file runs. </p>\n<p><strong>Worm.</strong> Malware that spreads by itself across networks without user action. </p>\n<p><strong>Trojan.</strong> Malware disguised as useful software. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Virus attaches, worm self-spreads, Trojan pretends, ransomware encrypts. Behaviour names the malware.</div></p>\n"
    },
    {
      "heading": "Malware Removal Order",
      "html": "<p>Identify the malware; quarantine the system; disable System Restore; remediate in Safe Mode; schedule scans and updates; re-enable System Restore and create a new restore point; educate the user. If removal fails, a clean install from known-good media is the safe answer. Order questions are unforgiving — learn the sequence cold.</p>\n<p><strong>Ransomware.</strong> Malware that encrypts files and demands payment; the remedy is restoring from backup. </p>\n<p><strong>Rootkit.</strong> Malware that hides deep in the system to avoid detection. </p>\n<p><strong>Quarantine.</strong> Isolating an infected system or file so it cannot spread or act. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Identify, quarantine, disable restore, remediate in Safe Mode, scan and update, restore point, educate.</div></p>\n"
    },
    {
      "heading": "Social Engineering",
      "html": "<p>Phishing arrives by email or message; vishing by voice call; smishing by text; whaling targets executives; pretexting uses a false story; tailgating follows someone through a door; shoulder surfing watches typing; dumpster diving searches rubbish; baiting leaves an infected USB stick to be found. Name the channel and the trick, and the answer names itself.</p>\n<p><strong>Safe Mode.</strong> A minimal Windows startup used for remediation work. </p>\n<p><strong>Phishing.</strong> Fraudulent messages pretending to be trustworthy to steal credentials or money. </p>\n<p><strong>Vishing.</strong> Voice-call phishing. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Phishing–email, vishing–voice, smishing–text, whaling–executive. Channel plus trick equals name.</div></p>\n"
    },
    {
      "heading": "Authentication and Access",
      "html": "<p>Authentication factors: something you know, have, or are. MFA is the strongest defence against stolen passwords. Least privilege limits every account to its job. BitLocker encrypts the whole drive against theft. Security questions reward defence in depth: several modest controls beat one strong one with a single point of failure.</p>\n<p><strong>Smishing.</strong> Text-message phishing. </p>\n<p><strong>Whaling.</strong> Phishing targeted at executives. </p>\n<p><strong>Tailgating.</strong> Following an authorised person through a secured door. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Know, have, are — combine them. MFA plus least privilege plus encryption is defence in depth.</div></p>\n"
    },
    {
      "heading": "Module Recap and Exam Tactics",
      "html": "<p>Secure the SOHO checklist: change the admin password, WPA3, guest network for visitors, firmware updates, WPS off, firewall on. Security scenarios ask what a professional does next; choose the answer that contains damage first, then cleans, then prevents. Paying ransomware is never the answer.</p>\n<p><strong>MFA.</strong> Multi-factor authentication: requiring two or more kinds of identity proof. </p>\n<p><strong>Least privilege.</strong> Granting only the access a job needs. </p>\n<p><strong>WPS.</strong> A convenience Wi-Fi setup feature with known weaknesses; best disabled. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Contain first, clean second, prevent third. Never pay ransomware — restore from backup.</div></p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Virus",
      "def": "Malware that attaches to a file and spreads when the file runs."
    },
    {
      "term": "Worm",
      "def": "Malware that spreads by itself across networks without user action."
    },
    {
      "term": "Trojan",
      "def": "Malware disguised as useful software."
    },
    {
      "term": "Ransomware",
      "def": "Malware that encrypts files and demands payment; the remedy is restoring from backup."
    },
    {
      "term": "Rootkit",
      "def": "Malware that hides deep in the system to avoid detection."
    },
    {
      "term": "Quarantine",
      "def": "Isolating an infected system or file so it cannot spread or act."
    },
    {
      "term": "Safe Mode",
      "def": "A minimal Windows startup used for remediation work."
    },
    {
      "term": "Phishing",
      "def": "Fraudulent messages pretending to be trustworthy to steal credentials or money."
    },
    {
      "term": "Vishing",
      "def": "Voice-call phishing."
    },
    {
      "term": "Smishing",
      "def": "Text-message phishing."
    },
    {
      "term": "Whaling",
      "def": "Phishing targeted at executives."
    },
    {
      "term": "Tailgating",
      "def": "Following an authorised person through a secured door."
    },
    {
      "term": "MFA",
      "def": "Multi-factor authentication: requiring two or more kinds of identity proof."
    },
    {
      "term": "Least privilege",
      "def": "Granting only the access a job needs."
    },
    {
      "term": "WPS",
      "def": "A convenience Wi-Fi setup feature with known weaknesses; best disabled."
    }
  ],
  "video": {
    "title": "Malware - CompTIA A+ 220-1202 - 2.4",
    "embedUrl": "https://www.youtube.com/embed/lB5VwnsUG3E",
    "note": "Malware and social-engineering reviews. Recite the removal order until it is automatic.",
    "more": [
      {
        "title": "Social Engineering - CompTIA A+ 220-1202 - 2.5",
        "url": "https://www.youtube.com/watch?v=9xtzpbY1n9I"
      },
      {
        "title": "Securing a SOHO Network - CompTIA A+ 220-1202 - 2.10",
        "url": "https://www.youtube.com/watch?v=pq_CKhYYYVQ"
      },
      {
        "title": "Windows Security Settings - CompTIA A+ 220-1202 - 2.2",
        "url": "https://www.youtube.com/watch?v=SR7tw10W5YU"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In your own words, explain what “Virus” means and why it matters in this module. Use one example from the module.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Virus — Malware that attaches to a file and spreads when the file runs. Step 2: It matters because it supports this objective: Classify malware types by behaviour: virus, worm, Trojan, ransomware, and more. Step 3: A good answer names the term correctly, explains it in plain words, and gives one real example from the module sections.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Compare “Worm” and “Trojan”. How are they different, and when would you use each one?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Worm — Malware that spreads by itself across networks without user action. Step 2: Trojan — Malware disguised as useful software. Step 3: A good answer states both definitions accurately and gives one situation where each one is the right choice.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A user’s files are encrypted by ransomware. Backups exist from last night. The ransom demand is 500. What is the correct course, and what is lost?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Do not pay — payment funds criminals and may not restore files. Step 2: Quarantine the machine, remediate or clean-install, then restore from last night’s backup. Step 3: At most one day’s work is lost — the backup frequency set that limit in advance.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A classmate says they do not understand this module's main idea: “Recite the malware removal order.” Explain it to them in three short sentences, in plain words.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Start with the plain idea — Recite the malware removal order. Step 2: Give one concrete example from the module sections. Step 3: End with what the classmate should be able to do or spot after learning it. A good answer uses no jargon without explaining it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Write a short scenario (3–4 sentences) in which someone gets “Quarantine” wrong, and explain what the correct understanding or action would be.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: The scenario shows the mistake clearly. Step 2: The correct view is: Quarantine — Isolating an infected system or file so it cannot spread or act. Step 3: The fix follows from that definition and from the module's accuracy and safety rules. A good answer names the mistake, the correct fact, and the correct action.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> What is the single most important accuracy or safety point in this module, and what could go wrong if someone ignores it?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Name the point — it comes from this module's objectives: Secure a SOHO network with the standard checklist. Step 2: Explain why it matters in plain words. Step 3: Describe one realistic consequence of ignoring it, and the correct habit instead. A good answer is specific to this module, not a general statement about being careful.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does the term “Virus” mean?",
      "choices": [
        "A minimal Windows startup used for remediation work.",
        "Voice-call phishing.",
        "Phishing targeted at executives.",
        "Malware that attaches to a file and spreads when the file runs."
      ],
      "answer": 3,
      "explanation": "Correct: (d). Virus means: Malware that attaches to a file and spreads when the file runs. (a) is the definition of Safe Mode, not of Virus. (b) is the definition of Vishing, not of Virus. (c) is the definition of Whaling, not of Virus."
    },
    {
      "q": "Which term means: Malware that hides deep in the system to avoid detection.",
      "choices": [
        "Worm",
        "Rootkit",
        "Trojan",
        "Vishing"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Rootkit is the term for: Malware that hides deep in the system to avoid detection. (a) Worm means Malware that spreads by itself across networks without user action. (c) Trojan means Malware disguised as useful software. (d) Vishing means Voice-call phishing."
    },
    {
      "q": "Which of the following is TRUE about Vishing?",
      "choices": [
        "Fraudulent messages pretending to be trustworthy to steal credentials or money.",
        "Isolating an infected system or file so it cannot spread or act.",
        "Granting only the access a job needs.",
        "Voice-call phishing."
      ],
      "answer": 3,
      "explanation": "Correct: (d). Vishing: Voice-call phishing. (a) describes Phishing, not Vishing. (b) describes Quarantine, not Vishing. (c) describes Least privilege, not Vishing."
    },
    {
      "q": "Which term means: Malware disguised as useful software.",
      "choices": [
        "Phishing",
        "Trojan",
        "WPS",
        "Vishing"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Trojan is the term for: Malware disguised as useful software. (a) Phishing means Fraudulent messages pretending to be trustworthy to steal credentials or money. (c) WPS means A convenience Wi-Fi setup feature with known weaknesses; best disabled. (d) Vishing means Voice-call phishing."
    },
    {
      "q": "What does the term “Tailgating” mean?",
      "choices": [
        "Fraudulent messages pretending to be trustworthy to steal credentials or money.",
        "Malware disguised as useful software.",
        "Following an authorised person through a secured door.",
        "Malware that spreads by itself across networks without user action."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Tailgating means: Following an authorised person through a secured door. (a) is the definition of Phishing, not of Tailgating. (b) is the definition of Trojan, not of Tailgating. (d) is the definition of Worm, not of Tailgating."
    },
    {
      "q": "Which of the following is TRUE about Safe Mode?",
      "choices": [
        "A minimal Windows startup used for remediation work.",
        "Phishing targeted at executives.",
        "Granting only the access a job needs.",
        "Fraudulent messages pretending to be trustworthy to steal credentials or money."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Safe Mode: A minimal Windows startup used for remediation work. (b) describes Whaling, not Safe Mode. (c) describes Least privilege, not Safe Mode. (d) describes Phishing, not Safe Mode."
    },
    {
      "q": "Malware spreads across the office network with no user opening anything. What type is it?",
      "choices": [
        "Virus",
        "Worm",
        "Trojan",
        "Keylogger"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Self-spreading without user action defines a worm. (a) is wrong: viruses need a host file to run. (c) is wrong: Trojans rely on users installing them. (d) is wrong: keyloggers record keystrokes rather than spread."
    },
    {
      "q": "In malware removal, what comes immediately after identifying the malware?",
      "choices": [
        "Educate the user",
        "Quarantine the infected system",
        "Create a restore point",
        "Reinstall every application"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Containment follows identification. (a) is wrong: education closes the process. (c) is wrong: restore points come after remediation. (d) is wrong: wholesale reinstall is not the next step."
    }
  ],
  "studyGuide": "\n<h3>Module 5 — A+ Core 2 Review: Security: Quick Reference</h3>\n<p><strong>Core idea:</strong> Classify malware types by behaviour: virus, worm, Trojan, ransomware, and more.</p>\n<p><strong>Key terms:</strong> Virus · Worm · Trojan · Ransomware · Rootkit · Quarantine · Safe Mode · Phishing.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Classify malware types by behaviour: virus, worm, Trojan, ransomware, and more.</li>\n<li>Recite the malware removal order.</li>\n<li>Identify social-engineering attacks by name.</li>\n</ul>\n<p><strong>Watch out:</strong> Contain first, clean second, prevent third — and never pay ransomware.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
