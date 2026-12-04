// cmp199 - Module 11: AI & Automation Review: Prompts, Workflows & Cost Control
module.exports = {
  "number": 11,
  "slug": "ai-automation-review",
  "title": "AI & Automation Review: Prompts, Workflows & Cost Control",
  "estTime": "3–4 hours",
  "objectives": [
    "Describe what language models do and why hallucinations happen.",
    "Write prompts with task, context, audience, format, and examples.",
    "Verify AI output independently and recompute its figures.",
    "Design trigger-action workflows with filters, duplicate handling, and review gates.",
    "Control cloud and automation costs with budgets, alerts, and reviews."
  ],
  "sections": [
    {
      "heading": "AI Behaviour, Reviewed",
      "html": "<p>Language models predict plausible text; hallucination is fluent falsehood. AI drafts, summarises, and transforms well; facts, figures, and citations need verification. The exam tests the operating rule — AI proposes, you verify, you decide — in scenarios where the tempting answer trusts the output.</p>\n<p><strong>Artificial intelligence (AI).</strong> Software that performs tasks associated with human intelligence, such as understanding language or recognising patterns. </p>\n<p><strong>Large language model (LLM).</strong> An AI model trained on large amounts of text to predict and generate plausible language. </p>\n<p><strong>Prompt.</strong> The input text given to an AI tool, instructing or asking it to produce something. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> AI proposes, you verify, you decide. Confidence is not evidence.</div></p>\n"
    },
    {
      "heading": "Prompting and Verification, Reviewed",
      "html": "<p>Good prompts carry task, context, audience, format, and examples; big tasks decompose into checked steps; iteration corrects first drafts. Verification is independent: sources and recomputation, never the model grading itself. Spot-check error rates decide how much trust output deserves.</p>\n<p><strong>Training data.</strong> The material an AI model learned from, whose patterns and biases shape its outputs. </p>\n<p><strong>Hallucination.</strong> AI output that is fluent and confident but factually false. </p>\n<p><strong>Prompt engineering.</strong> The practice of crafting inputs to AI tools to get useful, reliable outputs. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Brief clearly, decompose, iterate — then verify independently. Error rates set the trust level.</div></p>\n"
    },
    {
      "heading": "Automation Safety, Reviewed",
      "html": "<p>Workflows are triggers plus actions, designed on paper, filtered, duplicate-proofed, and tested on edge cases. AI steps interpret, so they need review gates where errors matter, scoped access, failure alerts, and run-history reviews. Automation scenarios reward the design that fails safely and visibly.</p>\n<p><strong>Instruction.</strong> The part of a prompt stating the task to perform. </p>\n<p><strong>Context.</strong> Background information in a prompt that the model needs to answer appropriately. </p>\n<p><strong>Output format.</strong> The requested shape of the answer, such as a list, table, or word limit. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Design on paper, filter, deduplicate, gate AI output, alert on failure. Fail safely and visibly.</div></p>\n"
    },
    {
      "heading": "Cost Control, Reviewed",
      "html": "<p>Costs scale with usage: compute hours, storage, transfer, automation tasks. Budgets with alerts catch growth early; itemised reviews find idle resources; quarterly reviews remove access and resources no longer needed. Computed questions multiply rates by volumes — convert units before multiplying.</p>\n<p><strong>Example (few-shot).</strong> Sample input-output pairs included in a prompt to demonstrate the desired pattern. </p>\n<p><strong>Automation.</strong> Using software to perform a sequence of steps automatically when a trigger event occurs. </p>\n<p><strong>Trigger.</strong> The event that starts an automated workflow, such as a form submission or a new file. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Budgets alert, reviews remove. Costs scale with volume; convert units before multiplying.</div></p>\n"
    },
    {
      "heading": "Module Recap and Exam Tactics",
      "html": "<p>This review covers cmp114 Modules 6–12. Security habits recur throughout: MFA, least privilege, tested backups, personal data kept out of prompts. When two designs both work, choose the one with narrower access and a human gate before consequences.</p>\n<p><strong>Action.</strong> A step a workflow performs after triggering, such as sending an email or adding a row. </p>\n<p><strong>Workflow.</strong> A designed sequence of triggers, conditions, and actions that completes a task. </p>\n<p><strong>API.</strong> An interface through which software systems exchange data and commands; automation tools connect through APIs. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Narrower access and a human gate win ties. Security habits recur in every scenario.</div></p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Artificial intelligence (AI)",
      "def": "Software that performs tasks associated with human intelligence, such as understanding language or recognising patterns."
    },
    {
      "term": "Large language model (LLM)",
      "def": "An AI model trained on large amounts of text to predict and generate plausible language."
    },
    {
      "term": "Prompt",
      "def": "The input text given to an AI tool, instructing or asking it to produce something."
    },
    {
      "term": "Training data",
      "def": "The material an AI model learned from, whose patterns and biases shape its outputs."
    },
    {
      "term": "Hallucination",
      "def": "AI output that is fluent and confident but factually false."
    },
    {
      "term": "Prompt engineering",
      "def": "The practice of crafting inputs to AI tools to get useful, reliable outputs."
    },
    {
      "term": "Instruction",
      "def": "The part of a prompt stating the task to perform."
    },
    {
      "term": "Context",
      "def": "Background information in a prompt that the model needs to answer appropriately."
    },
    {
      "term": "Output format",
      "def": "The requested shape of the answer, such as a list, table, or word limit."
    },
    {
      "term": "Example (few-shot)",
      "def": "Sample input-output pairs included in a prompt to demonstrate the desired pattern."
    },
    {
      "term": "Automation",
      "def": "Using software to perform a sequence of steps automatically when a trigger event occurs."
    },
    {
      "term": "Trigger",
      "def": "The event that starts an automated workflow, such as a form submission or a new file."
    },
    {
      "term": "Action",
      "def": "A step a workflow performs after triggering, such as sending an email or adding a row."
    },
    {
      "term": "Workflow",
      "def": "A designed sequence of triggers, conditions, and actions that completes a task."
    },
    {
      "term": "API",
      "def": "An interface through which software systems exchange data and commands; automation tools connect through APIs."
    }
  ],
  "video": {
    "title": "Prompt Engineering Tutorial – Master ChatGPT and LLM Responses",
    "embedUrl": "https://www.youtube.com/embed/_ZvnD73m40o",
    "note": "Prompting and automation reviews. Watch for review gates and scoped access in every design.",
    "more": [
      {
        "title": "Prompt Engineering Overview",
        "url": "https://www.youtube.com/watch?v=dOxUroR57xs"
      },
      {
        "title": "Zapier AI Agent Tutorial | Build Your First AI Agent Step by Step (2026)",
        "url": "https://www.youtube.com/watch?v=_A80xAMOyxk"
      },
      {
        "title": "Cybersecurity for Beginners: How to Get Started in 2026",
        "url": "https://www.youtube.com/watch?v=7jSYXvOOD_M"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In your own words, explain what “Artificial intelligence (AI)” means and why it matters in this module. Use one example from the module.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Artificial intelligence (AI) — Software that performs tasks associated with human intelligence, such as understanding language or recognising patterns. Step 2: It matters because it supports this objective: Describe what language models do and why hallucinations happen. Step 3: A good answer names the term correctly, explains it in plain words, and gives one real example from the module sections.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Compare “Large language model (LLM)” and “Prompt”. How are they different, and when would you use each one?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Large language model (LLM) — An AI model trained on large amounts of text to predict and generate plausible language. Step 2: Prompt — The input text given to an AI tool, instructing or asking it to produce something. Step 3: A good answer states both definitions accurately and gives one situation where each one is the right choice.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A workflow uses 4 tasks per order. Orders: 250 a month. The plan includes 800 tasks; overage costs 0.01 per task. What is the monthly overage cost?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Tasks used = 250 × 4 = 1,000. Step 2: Overage = 1,000 − 800 = 200 tasks. Step 3: Cost = 200 × 0.01 = 2.00 per month.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A classmate says they do not understand this module's main idea: “Write prompts with task, context, audience, format, and examples.” Explain it to them in three short sentences, in plain words.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Start with the plain idea — Write prompts with task, context, audience, format, and examples. Step 2: Give one concrete example from the module sections. Step 3: End with what the classmate should be able to do or spot after learning it. A good answer uses no jargon without explaining it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Write a short scenario (3–4 sentences) in which someone gets “Prompt engineering” wrong, and explain what the correct understanding or action would be.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: The scenario shows the mistake clearly. Step 2: The correct view is: Prompt engineering — The practice of crafting inputs to AI tools to get useful, reliable outputs. Step 3: The fix follows from that definition and from the module's accuracy and safety rules. A good answer names the mistake, the correct fact, and the correct action.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> What is the single most important accuracy or safety point in this module, and what could go wrong if someone ignores it?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Name the point — it comes from this module's objectives: Control cloud and automation costs with budgets, alerts, and reviews. Step 2: Explain why it matters in plain words. Step 3: Describe one realistic consequence of ignoring it, and the correct habit instead. A good answer is specific to this module, not a general statement about being careful.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Capstone review: what does the term “Artificial intelligence (AI)” mean?",
      "choices": [
        "Using software to perform a sequence of steps automatically when a trigger event occurs.",
        "The requested shape of the answer, such as a list, table, or word limit.",
        "An interface through which software systems exchange data and commands; automation tools connect through APIs.",
        "Software that performs tasks associated with human intelligence, such as understanding language or recognising patterns."
      ],
      "answer": 3,
      "explanation": "Correct: (d). Artificial intelligence (AI) means: Software that performs tasks associated with human intelligence, such as understanding language or recognising patterns. (a) is the definition of Automation, not of Artificial intelligence (AI). (b) is the definition of Output format, not of Artificial intelligence (AI). (c) is the definition of API, not of Artificial intelligence (AI)."
    },
    {
      "q": "Capstone review: which term means: AI output that is fluent and confident but factually false.",
      "choices": [
        "Trigger",
        "Hallucination",
        "Context",
        "Training data"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Hallucination is the term for: AI output that is fluent and confident but factually false. (a) Trigger means The event that starts an automated workflow, such as a form submission or a new file. (c) Context means Background information in a prompt that the model needs to answer appropriately. (d) Training data means The material an AI model learned from, whose patterns and biases shape its outputs."
    },
    {
      "q": "Which of the following is TRUE about Output format?",
      "choices": [
        "The part of a prompt stating the task to perform.",
        "Sample input-output pairs included in a prompt to demonstrate the desired pattern.",
        "AI output that is fluent and confident but factually false.",
        "The requested shape of the answer, such as a list, table, or word limit."
      ],
      "answer": 3,
      "explanation": "Correct: (d). Output format: The requested shape of the answer, such as a list, table, or word limit. (a) describes Instruction, not Output format. (b) describes Example (few-shot), not Output format. (c) describes Hallucination, not Output format."
    },
    {
      "q": "Capstone review: which term means: The input text given to an AI tool, instructing or asking it to produce something.",
      "choices": [
        "API",
        "Prompt engineering",
        "Prompt",
        "Large language model (LLM)"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Prompt is the term for: The input text given to an AI tool, instructing or asking it to produce something. (a) API means An interface through which software systems exchange data and commands; automation tools connect through APIs. (b) Prompt engineering means The practice of crafting inputs to AI tools to get useful, reliable outputs. (d) Large language model (LLM) means An AI model trained on large amounts of text to predict and generate plausible language."
    },
    {
      "q": "What does the term “Trigger” mean?",
      "choices": [
        "An AI model trained on large amounts of text to predict and generate plausible language.",
        "A step a workflow performs after triggering, such as sending an email or adding a row.",
        "AI output that is fluent and confident but factually false.",
        "The event that starts an automated workflow, such as a form submission or a new file."
      ],
      "answer": 3,
      "explanation": "Correct: (d). Trigger means: The event that starts an automated workflow, such as a form submission or a new file. (a) is the definition of Large language model (LLM), not of Trigger. (b) is the definition of Action, not of Trigger. (c) is the definition of Hallucination, not of Trigger."
    },
    {
      "q": "Which of the following is TRUE about Instruction?",
      "choices": [
        "AI output that is fluent and confident but factually false.",
        "A step a workflow performs after triggering, such as sending an email or adding a row.",
        "The part of a prompt stating the task to perform.",
        "An AI model trained on large amounts of text to predict and generate plausible language."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Instruction: The part of a prompt stating the task to perform. (a) describes Hallucination, not Instruction. (b) describes Action, not Instruction. (d) describes Large language model (LLM), not Instruction."
    },
    {
      "q": "An AI answer invents a citation. The correct response:",
      "choices": [
        "Publish it; citations add credibility",
        "Treat it as hallucination and verify every citation in a real source",
        "Ask the AI to confirm it",
        "Remove all citations from future work"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Invented references are hallucinations; citations require independent checks. (a) spreads falsehood. (c) is self-verification, which proves nothing. (d) overcorrects; verified citations remain valuable."
    },
    {
      "q": "An AI workflow emails customers directly and 8% of drafts contain errors. The fix:",
      "choices": [
        "Send faster",
        "Add a human review gate before sending",
        "Widen account access",
        "Remove spot-checks"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Review gates intercept errors before consequences. (a) multiplies harm. (c) increases risk. (d) hides the problem."
    }
  ],
  "studyGuide": "\n<h3>Module 11 — AI & Automation Review: Prompts, Workflows & Cost Control: Quick Reference</h3>\n<p><strong>Core idea:</strong> Describe what language models do and why hallucinations happen.</p>\n<p><strong>Key terms:</strong> Artificial intelligence (AI) · Large language model (LLM) · Prompt · Training data · Hallucination · Prompt engineering · Instruction · Context.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Describe what language models do and why hallucinations happen.</li>\n<li>Write prompts with task, context, audience, format, and examples.</li>\n<li>Verify AI output independently and recompute its figures.</li>\n</ul>\n<p><strong>Watch out:</strong> The model cannot verify itself — independent sources and recomputation only.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
