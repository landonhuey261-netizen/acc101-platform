// cmp114 - Module 12: Security, Privacy & Cloud Cost Control
module.exports = {
  "number": 12,
  "slug": "security-privacy-cost-control",
  "title": "Security, Privacy & Cloud Cost Control",
  "estTime": "3–4 hours",
  "objectives": [
    "Apply the core cloud security habits: MFA, updates, least privilege, backups.",
    "Decide what data may go into AI tools and what must stay out.",
    "Explain how cloud bills grow: usage, storage, data transfer, and forgotten resources.",
    "Set budgets and alerts so cost surprises are caught early.",
    "Review accounts periodically and remove unused resources and access."
  ],
  "sections": [
    {
      "heading": "The Core Security Habits",
      "html": "<p>Cloud security rests on a short list done consistently: MFA on every account, unique passwords in a manager, software kept updated, least-privilege access, and tested backups. Most breaches exploit the basics — a reused password, an unpatched system, an over-privileged account — not exotic flaws. The habits are boring, which is precisely why they work: attackers go where the basics are missing.</p>\n<p><strong>Budget alert.</strong> A notification sent when cloud spending reaches a set fraction of a budget. </p>\n<p><strong>Data transfer cost.</strong> Charges for moving data out of a cloud service, a common hidden cost. </p>\n<p><strong>Idle resource.</strong> A cloud resource that is running and billed but doing no useful work. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> MFA, unique passwords, updates, least privilege, tested backups. Breaches exploit missing basics, not exotic flaws.</div></p>\n"
    },
    {
      "heading": "What May Go Into AI Tools",
      "html": "<p>Text pasted into an AI tool leaves your machine and may be stored or reviewed under the provider’s terms. Customer personal data, passwords, financial records, and confidential documents do not belong in prompts unless the tool’s data terms explicitly protect them and your organisation permits it. Anonymise examples, use invented sample data for testing, and treat every prompt as a small publication decision.</p>\n<p><strong>Right-sizing.</strong> Matching a resource’s capacity to its actual need, shrinking oversized resources to save cost. </p>\n<p><strong>Data terms.</strong> A provider’s stated rules for how submitted data is stored, used, and protected. </p>\n<p><strong>Confidential data.</strong> Information whose exposure would harm people or an organisation, requiring strict handling. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Treat every prompt as a publication decision. Personal and confidential data stays out unless terms and policy clearly allow it.</div></p>\n"
    },
    {
      "heading": "How Cloud Bills Grow",
      "html": "<p>Cloud costs accumulate from compute time, storage volume, data transfer out, and premium features — plus the silent category: forgotten resources still running. A test server left on, snapshots piling up, a storage tier never revisited. Pay-as-you-go means the meter runs until you stop it. Monthly bill review, itemised by service, is how waste is found while it is still small.</p>\n<p><strong>Anonymised example.</strong> Sample data with identifying details removed or invented, safe for testing and prompts. </p>\n<p><strong>Account review.</strong> A scheduled check of accounts, access, resources, and bills to remove what is no longer needed. </p>\n<p><strong>Patch.</strong> An update that fixes flaws, including security holes, in software. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> The meter runs until you stop it. Forgotten resources are the commonest cloud waste.</div></p>\n"
    },
    {
      "heading": "Budgets, Alerts, and Reviews",
      "html": "<p>Set a budget per account or project and alerts at fractions of it — half spent, nearly spent — so surprises arrive as emails, not invoices. Review quarterly: unused resources deleted, oversized ones shrunk, departed users removed, sharing settings audited. Cost control and security control are the same meeting: both ask “what is running, who can reach it, and is it still needed?”</p>\n<p><strong>Encryption in transit.</strong> Scrambling data while it travels over a network so it cannot be read en route. </p>\n<p><strong>Encryption at rest.</strong> Scrambling stored data so stolen disks or copies remain unreadable without the key. </p>\n<p><strong>Cost allocation.</strong> Attributing cloud spending to projects or teams so waste has an owner. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Budgets with alerts, quarterly reviews of resources and access. Cost and security ask the same questions.</div></p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p>You can now run cloud and AI tools with the core security habits, data discipline, and cost controls in place. Common mistakes: pasting customer data into a chatbot, leaving test resources running for months, and never reviewing who holds access. The closing habit of this course is a periodic review — resources, access, bills, backups — because cloud environments drift, and drift is where both breaches and bills grow.</p>\n<p><strong>Free tier.</strong> A limited amount of cloud service offered without charge, often with usage caps. </p>\n<p><strong>Overage.</strong> Usage beyond an included allowance, billed at additional rates. </p>\n<p><strong>Deprovisioning.</strong> Removing resources and access that are no longer needed, stopping their cost and risk. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Review resources, access, bills, and backups on a schedule. Drift is where breaches and bills grow.</div></p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Budget alert",
      "def": "A notification sent when cloud spending reaches a set fraction of a budget."
    },
    {
      "term": "Data transfer cost",
      "def": "Charges for moving data out of a cloud service, a common hidden cost."
    },
    {
      "term": "Idle resource",
      "def": "A cloud resource that is running and billed but doing no useful work."
    },
    {
      "term": "Right-sizing",
      "def": "Matching a resource’s capacity to its actual need, shrinking oversized resources to save cost."
    },
    {
      "term": "Data terms",
      "def": "A provider’s stated rules for how submitted data is stored, used, and protected."
    },
    {
      "term": "Confidential data",
      "def": "Information whose exposure would harm people or an organisation, requiring strict handling."
    },
    {
      "term": "Anonymised example",
      "def": "Sample data with identifying details removed or invented, safe for testing and prompts."
    },
    {
      "term": "Account review",
      "def": "A scheduled check of accounts, access, resources, and bills to remove what is no longer needed."
    },
    {
      "term": "Patch",
      "def": "An update that fixes flaws, including security holes, in software."
    },
    {
      "term": "Encryption in transit",
      "def": "Scrambling data while it travels over a network so it cannot be read en route."
    },
    {
      "term": "Encryption at rest",
      "def": "Scrambling stored data so stolen disks or copies remain unreadable without the key."
    },
    {
      "term": "Cost allocation",
      "def": "Attributing cloud spending to projects or teams so waste has an owner."
    },
    {
      "term": "Free tier",
      "def": "A limited amount of cloud service offered without charge, often with usage caps."
    },
    {
      "term": "Overage",
      "def": "Usage beyond an included allowance, billed at additional rates."
    },
    {
      "term": "Deprovisioning",
      "def": "Removing resources and access that are no longer needed, stopping their cost and risk."
    }
  ],
  "video": {
    "title": "Cybersecurity for Beginners: How to Get Started in 2026",
    "embedUrl": "https://www.youtube.com/embed/7jSYXvOOD_M",
    "note": "Cybersecurity essentials for beginners. Connect each habit to the cloud and AI accounts you now know how to run.",
    "more": [
      {
        "title": "Introduction To Cyber Security | Cyber Security Training For Beginners | CyberSecurity | Simplilearn",
        "url": "https://www.youtube.com/watch?v=z5nc9MDbvkw"
      },
      {
        "title": "NIST Cybersecurity Framework Explained",
        "url": "https://www.youtube.com/watch?v=q0tBR0Iv-kE"
      },
      {
        "title": "What is Two-Factor Authentication? (2FA)",
        "url": "https://www.youtube.com/watch?v=0mvCeNsTa1g"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In your own words, explain what “Budget alert” means and why it matters in this module. Use one example from the module.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Budget alert — A notification sent when cloud spending reaches a set fraction of a budget. Step 2: It matters because it supports this objective: Apply the core cloud security habits: MFA, updates, least privilege, backups. Step 3: A good answer names the term correctly, explains it in plain words, and gives one real example from the module sections.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Compare “Data transfer cost” and “Idle resource”. How are they different, and when would you use each one?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Data transfer cost — Charges for moving data out of a cloud service, a common hidden cost. Step 2: Idle resource — A cloud resource that is running and billed but doing no useful work. Step 3: A good answer states both definitions accurately and gives one situation where each one is the right choice.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A project’s cloud bill is 120 this month: compute 70, storage 20, data transfer 10, and a forgotten test server 20. The budget is 100. If the test server is deleted and compute is right-sized down by 15, what is the new monthly bill, and is it within budget?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Remove the test server: 120 − 20 = 100. Step 2: Right-size compute: 100 − 15 = 85. Step 3: The new bill is 85, within the 100 budget — found by itemised review, not by cutting needed services.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A classmate says they do not understand this module's main idea: “Decide what data may go into AI tools and what must stay out.” Explain it to them in three short sentences, in plain words.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Start with the plain idea — Decide what data may go into AI tools and what must stay out. Step 2: Give one concrete example from the module sections. Step 3: End with what the classmate should be able to do or spot after learning it. A good answer uses no jargon without explaining it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Write a short scenario (3–4 sentences) in which someone gets “Confidential data” wrong, and explain what the correct understanding or action would be.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: The scenario shows the mistake clearly. Step 2: The correct view is: Confidential data — Information whose exposure would harm people or an organisation, requiring strict handling. Step 3: The fix follows from that definition and from the module's accuracy and safety rules. A good answer names the mistake, the correct fact, and the correct action.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> What is the single most important accuracy or safety point in this module, and what could go wrong if someone ignores it?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Name the point — it comes from this module's objectives: Review accounts periodically and remove unused resources and access. Step 2: Explain why it matters in plain words. Step 3: Describe one realistic consequence of ignoring it, and the correct habit instead. A good answer is specific to this module, not a general statement about being careful.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does the term “Budget alert” mean?",
      "choices": [
        "A notification sent when cloud spending reaches a set fraction of a budget.",
        "A scheduled check of accounts, access, resources, and bills to remove what is no longer needed.",
        "Sample data with identifying details removed or invented, safe for testing and prompts.",
        "Usage beyond an included allowance, billed at additional rates."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Budget alert means: A notification sent when cloud spending reaches a set fraction of a budget. (b) is the definition of Account review, not of Budget alert. (c) is the definition of Anonymised example, not of Budget alert. (d) is the definition of Overage, not of Budget alert."
    },
    {
      "q": "Which term means: A provider’s stated rules for how submitted data is stored, used, and protected.",
      "choices": [
        "Data transfer cost",
        "Free tier",
        "Data terms",
        "Encryption in transit"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Data terms is the term for: A provider’s stated rules for how submitted data is stored, used, and protected. (a) Data transfer cost means Charges for moving data out of a cloud service, a common hidden cost. (b) Free tier means A limited amount of cloud service offered without charge, often with usage caps. (d) Encryption in transit means Scrambling data while it travels over a network so it cannot be read en route."
    },
    {
      "q": "Which of the following is TRUE about Patch?",
      "choices": [
        "A cloud resource that is running and billed but doing no useful work.",
        "An update that fixes flaws, including security holes, in software.",
        "Attributing cloud spending to projects or teams so waste has an owner.",
        "A scheduled check of accounts, access, resources, and bills to remove what is no longer needed."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Patch: An update that fixes flaws, including security holes, in software. (a) describes Idle resource, not Patch. (c) describes Cost allocation, not Patch. (d) describes Account review, not Patch."
    },
    {
      "q": "Which term means: A cloud resource that is running and billed but doing no useful work.",
      "choices": [
        "Right-sizing",
        "Anonymised example",
        "Overage",
        "Idle resource"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Idle resource is the term for: A cloud resource that is running and billed but doing no useful work. (a) Right-sizing means Matching a resource’s capacity to its actual need, shrinking oversized resources to save cost. (b) Anonymised example means Sample data with identifying details removed or invented, safe for testing and prompts. (c) Overage means Usage beyond an included allowance, billed at additional rates."
    },
    {
      "q": "What does the term “Cost allocation” mean?",
      "choices": [
        "A scheduled check of accounts, access, resources, and bills to remove what is no longer needed.",
        "A notification sent when cloud spending reaches a set fraction of a budget.",
        "Attributing cloud spending to projects or teams so waste has an owner.",
        "Usage beyond an included allowance, billed at additional rates."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Cost allocation means: Attributing cloud spending to projects or teams so waste has an owner. (a) is the definition of Account review, not of Cost allocation. (b) is the definition of Budget alert, not of Cost allocation. (d) is the definition of Overage, not of Cost allocation."
    },
    {
      "q": "Which of the following is TRUE about Anonymised example?",
      "choices": [
        "Sample data with identifying details removed or invented, safe for testing and prompts.",
        "An update that fixes flaws, including security holes, in software.",
        "Scrambling stored data so stolen disks or copies remain unreadable without the key.",
        "A scheduled check of accounts, access, resources, and bills to remove what is no longer needed."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Anonymised example: Sample data with identifying details removed or invented, safe for testing and prompts. (b) describes Patch, not Anonymised example. (c) describes Encryption at rest, not Anonymised example. (d) describes Account review, not Anonymised example."
    },
    {
      "q": "An employee pastes a spreadsheet of customer names, emails, and purchase histories into a public AI chatbot to “summarise it”. What is the problem?",
      "choices": [
        "None — chatbots are private by default",
        "The summary will be too short",
        "The spreadsheet is too large for a prompt",
        "Personal data left the organisation’s control; prompts must exclude personal data unless terms and policy clearly protect it"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Pasted data is governed by the tool’s data terms and may be stored or reviewed; personal data needs explicit protection and permission. (a) is wrong: public tools are not automatically private. (b) is wrong: length is not the risk. (c) is wrong: size does not change the privacy duty."
    },
    {
      "q": "A cloud bill jumps from 80 to 190 in a month with no change in business activity. What is the first investigation step?",
      "choices": [
        "Pay it and hope next month improves",
        "Review the itemised bill by service to find what grew — often a forgotten or idle resource",
        "Delete the whole account",
        "Turn off MFA to save time"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Itemised review locates the growth, which is commonly an idle resource still billing. (a) is wrong: unexplained growth repeats. (c) is wrong: destroying the account destroys needed services. (d) is wrong: MFA has nothing to do with billing."
    }
  ],
  "studyGuide": "\n<h3>Module 12 — Security, Privacy & Cloud Cost Control: Quick Reference</h3>\n<p><strong>Core idea:</strong> Apply the core cloud security habits: MFA, updates, least privilege, backups.</p>\n<p><strong>Key terms:</strong> Budget alert · Data transfer cost · Idle resource · Right-sizing · Data terms · Confidential data · Anonymised example · Account review.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Apply the core cloud security habits: MFA, updates, least privilege, backups.</li>\n<li>Decide what data may go into AI tools and what must stay out.</li>\n<li>Explain how cloud bills grow: usage, storage, data transfer, and forgotten resources.</li>\n</ul>\n<p><strong>Watch out:</strong> Treat every AI prompt as a publication decision — personal data stays out unless terms and policy clearly allow it.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
