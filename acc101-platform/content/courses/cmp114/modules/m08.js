// cmp114 - Module 8: Prompting Well: Getting Useful Answers From AI
module.exports = {
  "number": 8,
  "slug": "prompting-well",
  "title": "Prompting Well: Getting Useful Answers From AI",
  "estTime": "3–4 hours",
  "objectives": [
    "Write a prompt with a clear task, context, and output format.",
    "Use examples in a prompt to steer style and structure.",
    "Break a large task into steps the model can handle reliably.",
    "Iterate: refine a prompt based on what the first output got wrong.",
    "Explain why vague prompts produce vague answers."
  ],
  "sections": [
    {
      "heading": "A Prompt Is a Brief",
      "html": "<p>A good prompt reads like a good brief to a colleague: the task, the context, the audience, and the format wanted. “Write something about our sale” produces mush. “Write a 60-word announcement of our spring sale for existing customers, friendly tone, ending with the closing date” produces something usable. The model cannot read your mind; it can only read your prompt.</p>\n<p><strong>Prompt engineering.</strong> The practice of crafting inputs to AI tools to get useful, reliable outputs. </p>\n<p><strong>Instruction.</strong> The part of a prompt stating the task to perform. </p>\n<p><strong>Context.</strong> Background information in a prompt that the model needs to answer appropriately. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Task, context, audience, format. A prompt with all four beats a clever one-liner every time.</div></p>\n"
    },
    {
      "heading": "Show, Don’t Just Tell: Examples",
      "html": "<p>Examples steer output more reliably than adjectives. Paste one paragraph in the style you want and ask for more like it; show two sample rows and ask for the pattern continued. The model is a prediction engine, and examples give it something concrete to predict from. When output style matters — reports, emails, summaries — one good example outperforms three paragraphs of description.</p>\n<p><strong>Output format.</strong> The requested shape of the answer, such as a list, table, or word limit. </p>\n<p><strong>Example (few-shot).</strong> Sample input-output pairs included in a prompt to demonstrate the desired pattern. </p>\n<p><strong>Zero-shot.</strong> Asking a model to perform a task with no examples provided. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> One example in the prompt beats three adjectives. Show the model what “good” looks like.</div></p>\n"
    },
    {
      "heading": "Break Big Tasks Into Steps",
      "html": "<p>Large requests produce shallow, error-prone output. Asking for an outline first, approving it, then drafting section by section gives you control points where errors are cheap to fix. Stepwise prompting also makes verification manageable: each step’s output is small enough to actually check. The model handles steps; you handle the whole.</p>\n<p><strong>Iteration.</strong> Refining a prompt through rounds of output, inspection, and correction. </p>\n<p><strong>Decomposition.</strong> Breaking a large task into smaller steps handled one at a time. </p>\n<p><strong>Role prompt.</strong> Instructing the model to answer from a stated perspective, such as a tutor or editor. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Outline, approve, draft, check — in steps. Small outputs are checkable outputs.</div></p>\n"
    },
    {
      "heading": "Iterate: The Second Prompt Fixes the First",
      "html": "<p>First outputs are starting points. “Shorter.” “Add the missing figures.” “Rewrite for beginners.” Each follow-up narrows the gap between what you got and what you need. Skilled prompting is a conversation with a fast, literal assistant: inspect, correct, and redirect. Judging AI by single-shot prompts is like judging a colleague by their first sentence.</p>\n<p><strong>Constraint.</strong> A limit stated in a prompt, such as length, tone, or topics to avoid. </p>\n<p><strong>System prompt.</strong> Standing instructions set before a conversation that shape all of the model’s responses. </p>\n<p><strong>Temperature.</strong> A setting controlling output randomness: lower for consistency, higher for variety. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Expect to iterate. The skill is not the first prompt — it is the correction that follows.</div></p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p>You can now brief, exemplify, decompose, and iterate prompts. Common mistakes: asking one vague question and accepting the vague answer, demanding final quality in one shot, and pasting sensitive data into prompts without thinking (the next modules cover that risk). Prompting well is mostly writing clearly — a skill that improves every other kind of communication you do.</p>\n<p><strong>Follow-up prompt.</strong> A later prompt that corrects, narrows, or extends an earlier output. </p>\n<p><strong>Ambiguity.</strong> Vagueness in a prompt that lets the model choose among unintended interpretations. </p>\n<p><strong>Grounding.</strong> Supplying source material in the prompt so the model answers from it rather than from memory. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Clear writing makes clear prompts. The model amplifies whatever clarity — or fog — you give it.</div></p>\n"
    }
  ],
  "keyTerms": [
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
      "term": "Zero-shot",
      "def": "Asking a model to perform a task with no examples provided."
    },
    {
      "term": "Iteration",
      "def": "Refining a prompt through rounds of output, inspection, and correction."
    },
    {
      "term": "Decomposition",
      "def": "Breaking a large task into smaller steps handled one at a time."
    },
    {
      "term": "Role prompt",
      "def": "Instructing the model to answer from a stated perspective, such as a tutor or editor."
    },
    {
      "term": "Constraint",
      "def": "A limit stated in a prompt, such as length, tone, or topics to avoid."
    },
    {
      "term": "System prompt",
      "def": "Standing instructions set before a conversation that shape all of the model’s responses."
    },
    {
      "term": "Temperature",
      "def": "A setting controlling output randomness: lower for consistency, higher for variety."
    },
    {
      "term": "Follow-up prompt",
      "def": "A later prompt that corrects, narrows, or extends an earlier output."
    },
    {
      "term": "Ambiguity",
      "def": "Vagueness in a prompt that lets the model choose among unintended interpretations."
    },
    {
      "term": "Grounding",
      "def": "Supplying source material in the prompt so the model answers from it rather than from memory."
    }
  ],
  "video": {
    "title": "Prompt Engineering Tutorial – Master ChatGPT and LLM Responses",
    "embedUrl": "https://www.youtube.com/embed/_ZvnD73m40o",
    "note": "A prompt-engineering masterclass. Note how examples and constraints transform the outputs, then practise iterating on one task.",
    "more": [
      {
        "title": "Prompt Engineering Overview",
        "url": "https://www.youtube.com/watch?v=dOxUroR57xs"
      },
      {
        "title": "How to Quantify Architectural Takeoff Using Drawings, ChatGPT & Excel in Under 50 Minutes",
        "url": "https://www.youtube.com/watch?v=CMQ3PuDeQMg"
      },
      {
        "title": "Practical Ways to Use AI in Your Small Business | Save Time, Improve Sales & Grow",
        "url": "https://www.youtube.com/watch?v=r5qof4JBb_g"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In your own words, explain what “Prompt engineering” means and why it matters in this module. Use one example from the module.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Prompt engineering — The practice of crafting inputs to AI tools to get useful, reliable outputs. Step 2: It matters because it supports this objective: Write a prompt with a clear task, context, and output format. Step 3: A good answer names the term correctly, explains it in plain words, and gives one real example from the module sections.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Compare “Instruction” and “Context”. How are they different, and when would you use each one?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Instruction — The part of a prompt stating the task to perform. Step 2: Context — Background information in a prompt that the model needs to answer appropriately. Step 3: A good answer states both definitions accurately and gives one situation where each one is the right choice.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A 2,000-word report draft is requested in one prompt and returns with 12 errors. Rewriting the request as 5 section prompts of 400 words each, checked one by one, catches errors per section. If each section prompt produces about 1 error, how many errors reach the final report after checking?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: One-shot: 12 errors in one unchecked block — all 12 reach the reader unless the whole draft is painstakingly checked. Step 2: Section approach: 5 sections × ~1 error, each caught at its checkpoint. Step 3: Errors reaching the final report: about 0, because each section is verified before the next begins.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A classmate says they do not understand this module's main idea: “Use examples in a prompt to steer style and structure.” Explain it to them in three short sentences, in plain words.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Start with the plain idea — Use examples in a prompt to steer style and structure. Step 2: Give one concrete example from the module sections. Step 3: End with what the classmate should be able to do or spot after learning it. A good answer uses no jargon without explaining it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Write a short scenario (3–4 sentences) in which someone gets “Zero-shot” wrong, and explain what the correct understanding or action would be.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: The scenario shows the mistake clearly. Step 2: The correct view is: Zero-shot — Asking a model to perform a task with no examples provided. Step 3: The fix follows from that definition and from the module's accuracy and safety rules. A good answer names the mistake, the correct fact, and the correct action.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> What is the single most important accuracy or safety point in this module, and what could go wrong if someone ignores it?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Name the point — it comes from this module's objectives: Explain why vague prompts produce vague answers. Step 2: Explain why it matters in plain words. Step 3: Describe one realistic consequence of ignoring it, and the correct habit instead. A good answer is specific to this module, not a general statement about being careful.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does the term “Prompt engineering” mean?",
      "choices": [
        "The practice of crafting inputs to AI tools to get useful, reliable outputs.",
        "Refining a prompt through rounds of output, inspection, and correction.",
        "Background information in a prompt that the model needs to answer appropriately.",
        "A later prompt that corrects, narrows, or extends an earlier output."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Prompt engineering means: The practice of crafting inputs to AI tools to get useful, reliable outputs. (b) is the definition of Iteration, not of Prompt engineering. (c) is the definition of Context, not of Prompt engineering. (d) is the definition of Follow-up prompt, not of Prompt engineering."
    },
    {
      "q": "Which term means: Sample input-output pairs included in a prompt to demonstrate the desired pattern.",
      "choices": [
        "Zero-shot",
        "Context",
        "Example (few-shot)",
        "Iteration"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Example (few-shot) is the term for: Sample input-output pairs included in a prompt to demonstrate the desired pattern. (a) Zero-shot means Asking a model to perform a task with no examples provided. (b) Context means Background information in a prompt that the model needs to answer appropriately. (d) Iteration means Refining a prompt through rounds of output, inspection, and correction."
    },
    {
      "q": "Which of the following is TRUE about Role prompt?",
      "choices": [
        "A limit stated in a prompt, such as length, tone, or topics to avoid.",
        "Instructing the model to answer from a stated perspective, such as a tutor or editor.",
        "Sample input-output pairs included in a prompt to demonstrate the desired pattern.",
        "A setting controlling output randomness: lower for consistency, higher for variety."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Role prompt: Instructing the model to answer from a stated perspective, such as a tutor or editor. (a) describes Constraint, not Role prompt. (c) describes Example (few-shot), not Role prompt. (d) describes Temperature, not Role prompt."
    },
    {
      "q": "Which term means: Background information in a prompt that the model needs to answer appropriately.",
      "choices": [
        "Instruction",
        "Grounding",
        "Output format",
        "Context"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Context is the term for: Background information in a prompt that the model needs to answer appropriately. (a) Instruction means The part of a prompt stating the task to perform. (b) Grounding means Supplying source material in the prompt so the model answers from it rather than from memory. (c) Output format means The requested shape of the answer, such as a list, table, or word limit."
    },
    {
      "q": "What does the term “Temperature” mean?",
      "choices": [
        "Sample input-output pairs included in a prompt to demonstrate the desired pattern.",
        "A limit stated in a prompt, such as length, tone, or topics to avoid.",
        "A setting controlling output randomness: lower for consistency, higher for variety.",
        "The part of a prompt stating the task to perform."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Temperature means: A setting controlling output randomness: lower for consistency, higher for variety. (a) is the definition of Example (few-shot), not of Temperature. (b) is the definition of Constraint, not of Temperature. (d) is the definition of Instruction, not of Temperature."
    },
    {
      "q": "Which of the following is TRUE about Iteration?",
      "choices": [
        "Refining a prompt through rounds of output, inspection, and correction.",
        "Breaking a large task into smaller steps handled one at a time.",
        "Standing instructions set before a conversation that shape all of the model’s responses.",
        "Supplying source material in the prompt so the model answers from it rather than from memory."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Iteration: Refining a prompt through rounds of output, inspection, and correction. (b) describes Decomposition, not Iteration. (c) describes System prompt, not Iteration. (d) describes Grounding, not Iteration."
    },
    {
      "q": "A prompt says only “Write about dogs.” The output is generic and useless. What is the best improvement?",
      "choices": [
        "Repeat the same prompt louder",
        "Switch to a different AI tool and repeat the prompt",
        "Ask for a longer answer",
        "Add task, context, audience, and format: for example, a 100-word guide for first-time owners on choosing a puppy"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Specific briefs produce specific output. (a) is wrong: repetition adds no information. (b) is wrong: the prompt, not the tool, is the problem. (c) is wrong: length without direction gives more mush."
    },
    {
      "q": "You need a report in your house style. Which prompting technique fits best?",
      "choices": [
        "Describe the style with many adjectives",
        "Paste one example paragraph in the house style and ask for output matching it",
        "Ask for the report twice and average the results",
        "Use the highest temperature setting"
      ],
      "answer": 1,
      "explanation": "Correct: (b). An example demonstrates style concretely for a prediction engine. (a) is wrong: adjectives are weaker than a sample. (c) is wrong: averaging texts is not a real technique. (d) is wrong: high randomness fights consistent style."
    }
  ],
  "studyGuide": "\n<h3>Module 8 — Prompting Well: Getting Useful Answers From AI: Quick Reference</h3>\n<p><strong>Core idea:</strong> Write a prompt with a clear task, context, and output format.</p>\n<p><strong>Key terms:</strong> Prompt engineering · Instruction · Context · Output format · Example (few-shot) · Zero-shot · Iteration · Decomposition.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Write a prompt with a clear task, context, and output format.</li>\n<li>Use examples in a prompt to steer style and structure.</li>\n<li>Break a large task into steps the model can handle reliably.</li>\n</ul>\n<p><strong>Watch out:</strong> Vague prompts produce vague answers — brief the model like a colleague.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
