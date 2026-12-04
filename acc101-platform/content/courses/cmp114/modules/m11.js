// cmp114 - Module 11: Building Safe Automations & AI Workflows
module.exports = {
  "number": 11,
  "slug": "safe-automations-ai-workflows",
  "title": "Building Safe Automations & AI Workflows",
  "estTime": "3–4 hours",
  "objectives": [
    "Design an AI workflow with a human review step where errors matter.",
    "Limit what data an automation or AI step can access.",
    "Test a workflow with edge cases before it touches real data.",
    "Set up failure alerts so silent breakage is noticed quickly.",
    "Explain why AI steps need stricter rails than deterministic steps."
  ],
  "sections": [
    {
      "heading": "Deterministic Steps Versus AI Steps",
      "html": "<p>A deterministic step does exactly the same thing every time: add this row, send that template. An AI step interprets: summarise this message, classify this ticket, draft this reply. Interpretation brings flexibility and variance — the same input can yield different outputs, and occasionally a wrong one. Workflows mixing both need rails sized for the AI step’s unpredictability, not the deterministic step’s reliability.</p>\n<p><strong>Deterministic step.</strong> A workflow step that always produces the same output for the same input. </p>\n<p><strong>AI step.</strong> A workflow step where a model interprets input, producing variable output that needs checking. </p>\n<p><strong>Review gate.</strong> A workflow point where a person must approve before the process continues. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Deterministic steps repeat; AI steps interpret. Rail the workflow for the interpretive parts.</div></p>\n"
    },
    {
      "heading": "Human Review Where Errors Matter",
      "html": "<p>Place a person between AI output and consequences whenever an error would cost money, trust, or safety: AI drafts the reply, a human approves sending; AI classifies the ticket, a human handles the sensitive categories. Low-stakes steps — tagging, filing, summarising for internal use — can run unattended with spot-checks. The review point is a design decision, made before launch, not after the first incident.</p>\n<p><strong>Edge case.</strong> An unusual input at the boundary of what a system expects, such as empty or oversized data. </p>\n<p><strong>Failure alert.</strong> A notification sent to a person when a workflow run errors or stops. </p>\n<p><strong>Run history.</strong> The log of a workflow’s past executions, showing successes, failures, and data handled. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> AI drafts, human approves — wherever an error would cost. Decide the review point before launch.</div></p>\n"
    },
    {
      "heading": "Least Access for Workflows",
      "html": "<p>An automation acts with the permissions of the accounts connected to it. Connect a workflow with full admin access and a bug — or a hijacked account — inherits that reach. Scope connections narrowly: the spreadsheet the workflow needs, the mailbox folder it reads, nothing more. The least-privilege principle from Module 6 applies to robots exactly as to people.</p>\n<p><strong>Scoped access.</strong> Permissions limited to only the resources a workflow needs. </p>\n<p><strong>Guardrail.</strong> A designed limit that prevents a workflow or AI step from causing harm when it errs. </p>\n<p><strong>Fallback.</strong> The planned alternative behaviour when a step fails, such as routing to a person. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Scope workflow access narrowly. A workflow’s bug inherits whatever permissions you gave it.</div></p>\n"
    },
    {
      "heading": "Testing Edge Cases and Watching Failures",
      "html": "<p>Test with the awkward cases: empty fields, duplicate events, unusually long text, the customer who writes in another language. Then monitor: failure alerts that message a human when a run errors, and a weekly glance at run history. Automations break silently when apps change their interfaces; the alert is how you learn before customers do.</p>\n<p><strong>Rate limit.</strong> A cap on how often a system may act, preventing runaway loops and cost spikes. </p>\n<p><strong>Loop (automation).</strong> A workflow triggering itself repeatedly, which rate limits and duplicate checks prevent. </p>\n<p><strong>Staging.</strong> Testing a workflow on sample or copied data before it acts on real data. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Test the awkward cases, alert on failures, review run history. Silent breakage is the default failure mode.</div></p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p>You can now build workflows that combine AI and deterministic steps safely. Common mistakes: letting AI send customer messages unreviewed, connecting workflows with admin accounts, and launching without failure alerts. The safe pattern is consistent: narrow access, human review at consequence points, edge-case tests, and monitoring. Automation should make work boring, not surprising.</p>\n<p><strong>Confidence threshold.</strong> A minimum certainty score below which an AI step routes work to a human instead of acting. </p>\n<p><strong>Audit trail.</strong> A record of what a workflow did, when, and with what data, kept for later review. </p>\n<p><strong>Kill switch.</strong> A quick way to disable a workflow immediately when it misbehaves. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Narrow access, human review, edge-case tests, failure alerts. Boring automation is good automation.</div></p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Deterministic step",
      "def": "A workflow step that always produces the same output for the same input."
    },
    {
      "term": "AI step",
      "def": "A workflow step where a model interprets input, producing variable output that needs checking."
    },
    {
      "term": "Review gate",
      "def": "A workflow point where a person must approve before the process continues."
    },
    {
      "term": "Edge case",
      "def": "An unusual input at the boundary of what a system expects, such as empty or oversized data."
    },
    {
      "term": "Failure alert",
      "def": "A notification sent to a person when a workflow run errors or stops."
    },
    {
      "term": "Run history",
      "def": "The log of a workflow’s past executions, showing successes, failures, and data handled."
    },
    {
      "term": "Scoped access",
      "def": "Permissions limited to only the resources a workflow needs."
    },
    {
      "term": "Guardrail",
      "def": "A designed limit that prevents a workflow or AI step from causing harm when it errs."
    },
    {
      "term": "Fallback",
      "def": "The planned alternative behaviour when a step fails, such as routing to a person."
    },
    {
      "term": "Rate limit",
      "def": "A cap on how often a system may act, preventing runaway loops and cost spikes."
    },
    {
      "term": "Loop (automation)",
      "def": "A workflow triggering itself repeatedly, which rate limits and duplicate checks prevent."
    },
    {
      "term": "Staging",
      "def": "Testing a workflow on sample or copied data before it acts on real data."
    },
    {
      "term": "Confidence threshold",
      "def": "A minimum certainty score below which an AI step routes work to a human instead of acting."
    },
    {
      "term": "Audit trail",
      "def": "A record of what a workflow did, when, and with what data, kept for later review."
    },
    {
      "term": "Kill switch",
      "def": "A quick way to disable a workflow immediately when it misbehaves."
    }
  ],
  "video": {
    "title": "Zapier AI Agent Tutorial | Build Your First AI Agent Step by Step (2026)",
    "embedUrl": "https://www.youtube.com/embed/_A80xAMOyxk",
    "note": "AI agents and automations in practice. Watch for where human review and scoped access appear in the design.",
    "more": [
      {
        "title": "AI for Small Business Owners: Where to Actually Start (Explained From Zero)",
        "url": "https://www.youtube.com/watch?v=QmMFrpS_L1k"
      },
      {
        "title": "Practical Ways to Use AI in Your Small Business | Save Time, Improve Sales & Grow",
        "url": "https://www.youtube.com/watch?v=r5qof4JBb_g"
      },
      {
        "title": "Webinar: How to Automate Manual Work in Excel Without Coding (Part 2)",
        "url": "https://www.youtube.com/watch?v=PS0cdWgmYvU"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In your own words, explain what “Deterministic step” means and why it matters in this module. Use one example from the module.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Deterministic step — A workflow step that always produces the same output for the same input. Step 2: It matters because it supports this objective: Design an AI workflow with a human review step where errors matter. Step 3: A good answer names the term correctly, explains it in plain words, and gives one real example from the module sections.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Compare “AI step” and “Review gate”. How are they different, and when would you use each one?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: AI step — A workflow step where a model interprets input, producing variable output that needs checking. Step 2: Review gate — A workflow point where a person must approve before the process continues. Step 3: A good answer states both definitions accurately and gives one situation where each one is the right choice.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> An AI workflow drafts replies to 500 customer messages a month. Spot-checks show 8% of drafts contain an error needing correction. With a human review gate catching all errors before sending, how many faulty replies reach customers? Without the gate?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Faulty drafts = 500 × 0.08 = 40 per month. Step 2: With the review gate catching them, faulty replies sent = 0. Step 3: Without the gate, about 40 faulty replies a month reach customers — the gate is the difference between an internal correction and a public error.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A classmate says they do not understand this module's main idea: “Limit what data an automation or AI step can access.” Explain it to them in three short sentences, in plain words.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Start with the plain idea — Limit what data an automation or AI step can access. Step 2: Give one concrete example from the module sections. Step 3: End with what the classmate should be able to do or spot after learning it. A good answer uses no jargon without explaining it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Write a short scenario (3–4 sentences) in which someone gets “Run history” wrong, and explain what the correct understanding or action would be.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: The scenario shows the mistake clearly. Step 2: The correct view is: Run history — The log of a workflow’s past executions, showing successes, failures, and data handled. Step 3: The fix follows from that definition and from the module's accuracy and safety rules. A good answer names the mistake, the correct fact, and the correct action.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> What is the single most important accuracy or safety point in this module, and what could go wrong if someone ignores it?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Name the point — it comes from this module's objectives: Explain why AI steps need stricter rails than deterministic steps. Step 2: Explain why it matters in plain words. Step 3: Describe one realistic consequence of ignoring it, and the correct habit instead. A good answer is specific to this module, not a general statement about being careful.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does the term “Deterministic step” mean?",
      "choices": [
        "A workflow step that always produces the same output for the same input.",
        "A workflow triggering itself repeatedly, which rate limits and duplicate checks prevent.",
        "The planned alternative behaviour when a step fails, such as routing to a person.",
        "A quick way to disable a workflow immediately when it misbehaves."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Deterministic step means: A workflow step that always produces the same output for the same input. (b) is the definition of Loop (automation), not of Deterministic step. (c) is the definition of Fallback, not of Deterministic step. (d) is the definition of Kill switch, not of Deterministic step."
    },
    {
      "q": "Which term means: A notification sent to a person when a workflow run errors or stops.",
      "choices": [
        "Staging",
        "Guardrail",
        "Failure alert",
        "Edge case"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Failure alert is the term for: A notification sent to a person when a workflow run errors or stops. (a) Staging means Testing a workflow on sample or copied data before it acts on real data. (b) Guardrail means A designed limit that prevents a workflow or AI step from causing harm when it errs. (d) Edge case means An unusual input at the boundary of what a system expects, such as empty or oversized data."
    },
    {
      "q": "Which of the following is TRUE about Fallback?",
      "choices": [
        "Permissions limited to only the resources a workflow needs.",
        "The planned alternative behaviour when a step fails, such as routing to a person.",
        "A cap on how often a system may act, preventing runaway loops and cost spikes.",
        "A notification sent to a person when a workflow run errors or stops."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Fallback: The planned alternative behaviour when a step fails, such as routing to a person. (a) describes Scoped access, not Fallback. (c) describes Rate limit, not Fallback. (d) describes Failure alert, not Fallback."
    },
    {
      "q": "Which term means: A workflow point where a person must approve before the process continues.",
      "choices": [
        "Kill switch",
        "Run history",
        "AI step",
        "Review gate"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Review gate is the term for: A workflow point where a person must approve before the process continues. (a) Kill switch means A quick way to disable a workflow immediately when it misbehaves. (b) Run history means The log of a workflow’s past executions, showing successes, failures, and data handled. (c) AI step means A workflow step where a model interprets input, producing variable output that needs checking."
    },
    {
      "q": "What does the term “Staging” mean?",
      "choices": [
        "A workflow step where a model interprets input, producing variable output that needs checking.",
        "A minimum certainty score below which an AI step routes work to a human instead of acting.",
        "Testing a workflow on sample or copied data before it acts on real data.",
        "A notification sent to a person when a workflow run errors or stops."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Staging means: Testing a workflow on sample or copied data before it acts on real data. (a) is the definition of AI step, not of Staging. (b) is the definition of Confidence threshold, not of Staging. (d) is the definition of Failure alert, not of Staging."
    },
    {
      "q": "Which of the following is TRUE about Scoped access?",
      "choices": [
        "Permissions limited to only the resources a workflow needs.",
        "A notification sent to a person when a workflow run errors or stops.",
        "A minimum certainty score below which an AI step routes work to a human instead of acting.",
        "A workflow step where a model interprets input, producing variable output that needs checking."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Scoped access: Permissions limited to only the resources a workflow needs. (b) describes Failure alert, not Scoped access. (c) describes Confidence threshold, not Scoped access. (d) describes AI step, not Scoped access."
    },
    {
      "q": "An AI workflow sends replies to customers automatically. Spot-checks find 8% contain errors. What is the correct design change?",
      "choices": [
        "Increase the sending speed",
        "Remove the spot-checks",
        "Give the workflow broader account access",
        "Add a human review gate so drafts are approved before sending"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Errors reaching customers demand a review point before the consequence. (a) is wrong: speed multiplies the harm. (b) is wrong: removing checks hides the problem. (c) is wrong: broader access increases risk without fixing accuracy."
    },
    {
      "q": "A workflow connected with a full admin account malfunctions and deletes shared files. Which design principle was violated?",
      "choices": [
        "Determinism",
        "Least privilege — the workflow held far more access than its job needed",
        "Iteration",
        "Elasticity"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Narrow scoping would have confined the damage to the workflow’s own resources. (a) is wrong: determinism concerns repeatable outputs. (c) is wrong: iteration is about refining prompts. (d) is wrong: elasticity concerns capacity scaling."
    }
  ],
  "studyGuide": "\n<h3>Module 11 — Building Safe Automations & AI Workflows: Quick Reference</h3>\n<p><strong>Core idea:</strong> Design an AI workflow with a human review step where errors matter.</p>\n<p><strong>Key terms:</strong> Deterministic step · AI step · Review gate · Edge case · Failure alert · Run history · Scoped access · Guardrail.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Design an AI workflow with a human review step where errors matter.</li>\n<li>Limit what data an automation or AI step can access.</li>\n<li>Test a workflow with edge cases before it touches real data.</li>\n</ul>\n<p><strong>Watch out:</strong> AI drafts, humans approve — wherever an error would reach a customer.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
