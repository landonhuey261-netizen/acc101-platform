// cmp114 - Module 10: Automation Basics: Triggers, Actions & Workflows
module.exports = {
  "number": 10,
  "slug": "automation-basics",
  "title": "Automation Basics: Triggers, Actions & Workflows",
  "estTime": "3–4 hours",
  "objectives": [
    "Explain automation as trigger plus actions, with an everyday example.",
    "Describe how no-code automation tools connect apps.",
    "Design a simple workflow on paper before building it.",
    "Explain filters and conditions that stop a workflow running wrongly.",
    "State when automation is not worth it: rare, judgement-heavy, or unstable tasks."
  ],
  "sections": [
    {
      "heading": "Trigger Plus Actions",
      "html": "<p>Every automation has the same skeleton: a trigger (something happens) and actions (the system responds). A form is submitted, so a row is added to a spreadsheet and a thank-you email is sent. Naming the trigger precisely — which event, in which app, with what data — is most of the design work. Vague triggers produce workflows that fire at the wrong moments.</p>\n<p><strong>Automation.</strong> Using software to perform a sequence of steps automatically when a trigger event occurs. </p>\n<p><strong>Trigger.</strong> The event that starts an automated workflow, such as a form submission or a new file. </p>\n<p><strong>Action.</strong> A step a workflow performs after triggering, such as sending an email or adding a row. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Trigger plus actions. Design the trigger precisely and the rest follows.</div></p>\n"
    },
    {
      "heading": "How No-Code Tools Connect Apps",
      "html": "<p>Automation platforms connect to apps through their APIs, presenting triggers and actions as building blocks you assemble without code. You authorise the platform to act in your accounts, map fields from the trigger into the actions, and switch the workflow on. The platform then watches for the trigger around the clock — your laptop can be closed while it works.</p>\n<p><strong>Workflow.</strong> A designed sequence of triggers, conditions, and actions that completes a task. </p>\n<p><strong>API.</strong> An interface through which software systems exchange data and commands; automation tools connect through APIs. </p>\n<p><strong>No-code tool.</strong> Software that lets users build automations or apps by assembling blocks instead of writing code. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> No-code tools watch for triggers and run actions through app connections. You assemble; the platform operates.</div></p>\n"
    },
    {
      "heading": "Design on Paper First",
      "html": "<p>Before building, write the workflow in plain sentences: when X happens, do A, then B, unless C. Paper design exposes missing steps — the duplicate check, the failure notice, the “what if the field is empty?” — while they are still free to fix. Ten minutes of sentences saves an afternoon of debugging a workflow that was never properly thought through.</p>\n<p><strong>Filter (automation).</strong> A condition that stops a workflow unless the trigger event qualifies. </p>\n<p><strong>Field mapping.</strong> Matching data from a trigger into the fields an action needs, such as name into a greeting. </p>\n<p><strong>Test run.</strong> Executing a workflow with sample data to prove it behaves correctly before going live. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Write the workflow in sentences first. Paper is where missing steps are cheap.</div></p>\n"
    },
    {
      "heading": "Filters, Conditions, and Safety Rails",
      "html": "<p>Filters stop a workflow when the trigger event does not qualify: only orders over a threshold, only emails from customers, only rows with a status of “ready”. Conditions branch the path: if the amount is large, notify a manager; otherwise file it. Test runs with sample data prove the rails work before real events flow. An unfiltered workflow acts on everything, including the cases you forgot existed.</p>\n<p><strong>Duplicate handling.</strong> Designing a workflow to avoid repeating an action when the same event arrives twice. </p>\n<p><strong>Webhook.</strong> A message one system sends to another when an event occurs, often used as a trigger. </p>\n<p><strong>Task (automation billing).</strong> One executed action in a workflow run, often the unit automation platforms charge by. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Filters and conditions are safety rails. Test with sample data before real events flow.</div></p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p>You can now design trigger-action workflows with filters and test them safely. Common mistakes: automating a process nobody has stabilised, forgetting the duplicate case so customers get two emails, and automating a rare task whose setup costs more than years of doing it by hand. Automate frequent, rule-based, stable work — and keep a human in the loop wherever judgement matters.</p>\n<p><strong>Human in the loop.</strong> A workflow step where a person reviews or approves before the automation proceeds. </p>\n<p><strong>Error handling.</strong> Designing what a workflow does when a step fails, such as notifying a person instead of stopping silently. </p>\n<p><strong>Schedule trigger.</strong> A trigger that fires at set times, such as every morning at 8:00. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Automate frequent, stable, rule-based work. Rare or judgement-heavy tasks belong to people.</div></p>\n"
    }
  ],
  "keyTerms": [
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
    },
    {
      "term": "No-code tool",
      "def": "Software that lets users build automations or apps by assembling blocks instead of writing code."
    },
    {
      "term": "Filter (automation)",
      "def": "A condition that stops a workflow unless the trigger event qualifies."
    },
    {
      "term": "Field mapping",
      "def": "Matching data from a trigger into the fields an action needs, such as name into a greeting."
    },
    {
      "term": "Test run",
      "def": "Executing a workflow with sample data to prove it behaves correctly before going live."
    },
    {
      "term": "Duplicate handling",
      "def": "Designing a workflow to avoid repeating an action when the same event arrives twice."
    },
    {
      "term": "Webhook",
      "def": "A message one system sends to another when an event occurs, often used as a trigger."
    },
    {
      "term": "Task (automation billing)",
      "def": "One executed action in a workflow run, often the unit automation platforms charge by."
    },
    {
      "term": "Human in the loop",
      "def": "A workflow step where a person reviews or approves before the automation proceeds."
    },
    {
      "term": "Error handling",
      "def": "Designing what a workflow does when a step fails, such as notifying a person instead of stopping silently."
    },
    {
      "term": "Schedule trigger",
      "def": "A trigger that fires at set times, such as every morning at 8:00."
    }
  ],
  "video": {
    "title": "Zapier AI Agent Tutorial | Build Your First AI Agent Step by Step (2026)",
    "embedUrl": "https://www.youtube.com/embed/_A80xAMOyxk",
    "note": "Building a first automation step by step: triggers, actions, field mapping, and testing before publishing.",
    "more": [
      {
        "title": "Webinar: How to Automate Manual Work in Excel Without Coding (Part 2)",
        "url": "https://www.youtube.com/watch?v=PS0cdWgmYvU"
      },
      {
        "title": "Still Spending Hours on Excel Reports? Here's How AI Can Help You Work Faster. | ZaranTech",
        "url": "https://www.youtube.com/watch?v=7l252HqCsn8"
      },
      {
        "title": "Practical Ways to Use AI in Your Small Business | Save Time, Improve Sales & Grow",
        "url": "https://www.youtube.com/watch?v=r5qof4JBb_g"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In your own words, explain what “Automation” means and why it matters in this module. Use one example from the module.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Automation — Using software to perform a sequence of steps automatically when a trigger event occurs. Step 2: It matters because it supports this objective: Explain automation as trigger plus actions, with an everyday example. Step 3: A good answer names the term correctly, explains it in plain words, and gives one real example from the module sections.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Compare “Trigger” and “Action”. How are they different, and when would you use each one?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Trigger — The event that starts an automated workflow, such as a form submission or a new file. Step 2: Action — A step a workflow performs after triggering, such as sending an email or adding a row. Step 3: A good answer states both definitions accurately and gives one situation where each one is the right choice.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A workflow runs on each new order. The shop receives 300 orders a month, and each run uses 3 tasks (add row, send email, notify chat). The plan includes 1,000 tasks a month. Is the plan enough, and what happens in a month with 400 orders?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Monthly tasks = 300 × 3 = 900, within the 1,000 included. Step 2: At 400 orders: 400 × 3 = 1,200 tasks — 200 over the plan. Step 3: The shop must upgrade, trim actions, or accept overage charges; automation cost scales with volume.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A classmate says they do not understand this module's main idea: “Describe how no-code automation tools connect apps.” Explain it to them in three short sentences, in plain words.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Start with the plain idea — Describe how no-code automation tools connect apps. Step 2: Give one concrete example from the module sections. Step 3: End with what the classmate should be able to do or spot after learning it. A good answer uses no jargon without explaining it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Write a short scenario (3–4 sentences) in which someone gets “No-code tool” wrong, and explain what the correct understanding or action would be.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: The scenario shows the mistake clearly. Step 2: The correct view is: No-code tool — Software that lets users build automations or apps by assembling blocks instead of writing code. Step 3: The fix follows from that definition and from the module's accuracy and safety rules. A good answer names the mistake, the correct fact, and the correct action.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> What is the single most important accuracy or safety point in this module, and what could go wrong if someone ignores it?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Name the point — it comes from this module's objectives: State when automation is not worth it: rare, judgement-heavy, or unstable tasks. Step 2: Explain why it matters in plain words. Step 3: Describe one realistic consequence of ignoring it, and the correct habit instead. A good answer is specific to this module, not a general statement about being careful.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does the term “Automation” mean?",
      "choices": [
        "Using software to perform a sequence of steps automatically when a trigger event occurs.",
        "The event that starts an automated workflow, such as a form submission or a new file.",
        "A designed sequence of triggers, conditions, and actions that completes a task.",
        "One executed action in a workflow run, often the unit automation platforms charge by."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Automation means: Using software to perform a sequence of steps automatically when a trigger event occurs. (b) is the definition of Trigger, not of Automation. (c) is the definition of Workflow, not of Automation. (d) is the definition of Task (automation billing), not of Automation."
    },
    {
      "q": "Which term means: An interface through which software systems exchange data and commands; automation tools connect through APIs.",
      "choices": [
        "Test run",
        "Field mapping",
        "API",
        "Webhook"
      ],
      "answer": 2,
      "explanation": "Correct: (c). API is the term for: An interface through which software systems exchange data and commands; automation tools connect through APIs. (a) Test run means Executing a workflow with sample data to prove it behaves correctly before going live. (b) Field mapping means Matching data from a trigger into the fields an action needs, such as name into a greeting. (d) Webhook means A message one system sends to another when an event occurs, often used as a trigger."
    },
    {
      "q": "Which of the following is TRUE about Test run?",
      "choices": [
        "An interface through which software systems exchange data and commands; automation tools connect through APIs.",
        "Executing a workflow with sample data to prove it behaves correctly before going live.",
        "The event that starts an automated workflow, such as a form submission or a new file.",
        "A message one system sends to another when an event occurs, often used as a trigger."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Test run: Executing a workflow with sample data to prove it behaves correctly before going live. (a) describes API, not Test run. (c) describes Trigger, not Test run. (d) describes Webhook, not Test run."
    },
    {
      "q": "Which term means: A step a workflow performs after triggering, such as sending an email or adding a row.",
      "choices": [
        "API",
        "Task (automation billing)",
        "Schedule trigger",
        "Action"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Action is the term for: A step a workflow performs after triggering, such as sending an email or adding a row. (a) API means An interface through which software systems exchange data and commands; automation tools connect through APIs. (b) Task (automation billing) means One executed action in a workflow run, often the unit automation platforms charge by. (c) Schedule trigger means A trigger that fires at set times, such as every morning at 8:00."
    },
    {
      "q": "What does the term “Task (automation billing)” mean?",
      "choices": [
        "A designed sequence of triggers, conditions, and actions that completes a task.",
        "A workflow step where a person reviews or approves before the automation proceeds.",
        "One executed action in a workflow run, often the unit automation platforms charge by.",
        "Designing a workflow to avoid repeating an action when the same event arrives twice."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Task (automation billing) means: One executed action in a workflow run, often the unit automation platforms charge by. (a) is the definition of Workflow, not of Task (automation billing). (b) is the definition of Human in the loop, not of Task (automation billing). (d) is the definition of Duplicate handling, not of Task (automation billing)."
    },
    {
      "q": "Which of the following is TRUE about Filter (automation)?",
      "choices": [
        "A condition that stops a workflow unless the trigger event qualifies.",
        "The event that starts an automated workflow, such as a form submission or a new file.",
        "One executed action in a workflow run, often the unit automation platforms charge by.",
        "A step a workflow performs after triggering, such as sending an email or adding a row."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Filter (automation): A condition that stops a workflow unless the trigger event qualifies. (b) describes Trigger, not Filter (automation). (c) describes Task (automation billing), not Filter (automation). (d) describes Action, not Filter (automation)."
    },
    {
      "q": "A workflow emails a thank-you for every form submission, but customers who submit twice get two emails. What design element is missing?",
      "choices": [
        "A faster trigger",
        "A larger task allowance",
        "More actions",
        "Duplicate handling — checking whether the event was already processed"
      ],
      "answer": 3,
      "explanation": "Correct: (d). The workflow needs a check for already-processed submissions. (a) is wrong: speed does not prevent repeats. (b) is wrong: task volume is not the defect. (c) is wrong: more actions would multiply the problem."
    },
    {
      "q": "Which task is the best candidate for automation?",
      "choices": [
        "A yearly judgement call about a key client",
        "Copying each new web order into a spreadsheet and sending a standard confirmation, 300 times a month",
        "Deciding whether a complaint deserves a refund",
        "Writing the company’s annual strategy"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Frequent, rule-based, stable work is automation’s home ground. (a) is wrong: rare judgement calls do not repay setup. (c) is wrong: refund decisions need human judgement. (d) is wrong: strategy is creative, accountable work."
    }
  ],
  "studyGuide": "\n<h3>Module 10 — Automation Basics: Triggers, Actions & Workflows: Quick Reference</h3>\n<p><strong>Core idea:</strong> Explain automation as trigger plus actions, with an everyday example.</p>\n<p><strong>Key terms:</strong> Automation · Trigger · Action · Workflow · API · No-code tool · Filter (automation) · Field mapping.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Explain automation as trigger plus actions, with an everyday example.</li>\n<li>Describe how no-code automation tools connect apps.</li>\n<li>Design a simple workflow on paper before building it.</li>\n</ul>\n<p><strong>Watch out:</strong> Design the workflow in sentences on paper before building it — missing steps are cheapest there.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
