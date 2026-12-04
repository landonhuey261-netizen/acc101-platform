// cmp114 - Module 7: AI Tools: What They Are and What They Are Not
module.exports = {
  "number": 7,
  "slug": "ai-tools-what-they-are",
  "title": "AI Tools: What They Are and What They Are Not",
  "estTime": "3–4 hours",
  "objectives": [
    "Explain in plain words what a large language model does.",
    "Describe how AI tools generate text by predicting likely continuations.",
    "Name jobs AI tools do well and jobs they do badly.",
    "Explain hallucination: fluent output that is simply wrong.",
    "State the rule that AI output is a draft to verify, not an answer to trust."
  ],
  "sections": [
    {
      "heading": "What a Language Model Actually Does",
      "html": "<p>A large language model is software trained on vast amounts of text to predict what words plausibly come next. Given a prompt, it generates a fluent continuation — an answer, a summary, a poem — by chaining those predictions. It has no beliefs, no memory of your conversation beyond what it is shown, and no direct line to the truth. Fluency is its talent; accuracy is your job to check.</p>\n<p><strong>Artificial intelligence (AI).</strong> Software that performs tasks associated with human intelligence, such as understanding language or recognising patterns. </p>\n<p><strong>Large language model (LLM).</strong> An AI model trained on large amounts of text to predict and generate plausible language. </p>\n<p><strong>Prompt.</strong> The input text given to an AI tool, instructing or asking it to produce something. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> A language model predicts plausible text. Plausible and true are different things — checking is your job.</div></p>\n"
    },
    {
      "heading": "What AI Tools Do Well",
      "html": "<p>AI tools shine at drafting, summarising, rephrasing, brainstorming, explaining at a chosen level, and transforming text between formats. They are tireless first-draft machines: outlines, email drafts, meeting summaries, code skeletons, and study questions all arrive in seconds. Used as a fast assistant whose work you review, they multiply a careful person’s output.</p>\n<p><strong>Training data.</strong> The material an AI model learned from, whose patterns and biases shape its outputs. </p>\n<p><strong>Hallucination.</strong> AI output that is fluent and confident but factually false. </p>\n<p><strong>Generative AI.</strong> AI that creates new content — text, images, or code — rather than only classifying existing content. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Draft, summarise, rephrase, brainstorm: AI’s home ground. First drafts in seconds, final judgement yours.</div></p>\n"
    },
    {
      "heading": "What AI Tools Do Badly",
      "html": "<p>The same tools stumble at exact facts, current events beyond their training, arithmetic done silently, citations (which they may invent), and any task where a confident tone hides a wrong answer. They also mirror the biases of their training data. Knowing the failure modes is not pessimism; it is the operating manual. Every AI user needs a mental list of “never trust without checking”.</p>\n<p><strong>Token.</strong> A chunk of text, roughly a word-piece, that a language model reads and generates. </p>\n<p><strong>Context window.</strong> The amount of text a model can consider at once, including the prompt and conversation. </p>\n<p><strong>Fine-tuning.</strong> Additional training that adapts a general model to a narrower task or style. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Facts, figures, citations, current events: verify before use. Confidence is not evidence.</div></p>\n"
    },
    {
      "heading": "Hallucination: Fluent and Wrong",
      "html": "<p>Hallucination is the name for AI output that reads perfectly and is factually false — a invented book title, a law that does not exist, a statistic from nowhere. It happens because the model optimises for plausible text, not verified truth. The defence is procedural: treat every factual claim as unverified until an independent source confirms it, especially names, numbers, dates, and quotes.</p>\n<p><strong>Bias (AI).</strong> Systematic slant in AI outputs inherited from training data or design choices. </p>\n<p><strong>Draft.</strong> Preliminary output meant to be reviewed and revised before use. </p>\n<p><strong>Verification.</strong> Checking AI output against independent, trustworthy sources before relying on it. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Hallucinated text sounds exactly like true text. Only checking against sources tells them apart.</div></p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p>You can now describe AI tools accurately: prediction engines that draft fluently and err confidently. Common mistakes include pasting AI output into reports unchecked, asking AI for citations and trusting them, and treating a model’s agreement as confirmation. The working rule for this whole course: AI proposes, you verify, you decide. Keep that order and the tool stays an asset.</p>\n<p><strong>Knowledge cutoff.</strong> The date beyond which a model’s training data does not extend, limiting its current knowledge. </p>\n<p><strong>Chatbot.</strong> A conversational interface to an AI model, answering prompts in dialogue form. </p>\n<p><strong>Inference.</strong> The act of running a trained model to produce output for a given input. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> AI proposes, you verify, you decide. That order is the whole discipline of safe AI use.</div></p>\n"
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
      "term": "Generative AI",
      "def": "AI that creates new content — text, images, or code — rather than only classifying existing content."
    },
    {
      "term": "Token",
      "def": "A chunk of text, roughly a word-piece, that a language model reads and generates."
    },
    {
      "term": "Context window",
      "def": "The amount of text a model can consider at once, including the prompt and conversation."
    },
    {
      "term": "Fine-tuning",
      "def": "Additional training that adapts a general model to a narrower task or style."
    },
    {
      "term": "Bias (AI)",
      "def": "Systematic slant in AI outputs inherited from training data or design choices."
    },
    {
      "term": "Draft",
      "def": "Preliminary output meant to be reviewed and revised before use."
    },
    {
      "term": "Verification",
      "def": "Checking AI output against independent, trustworthy sources before relying on it."
    },
    {
      "term": "Knowledge cutoff",
      "def": "The date beyond which a model’s training data does not extend, limiting its current knowledge."
    },
    {
      "term": "Chatbot",
      "def": "A conversational interface to an AI model, answering prompts in dialogue form."
    },
    {
      "term": "Inference",
      "def": "The act of running a trained model to produce output for a given input."
    }
  ],
  "video": {
    "title": "Prompt Engineering Tutorial – Master ChatGPT and LLM Responses",
    "embedUrl": "https://www.youtube.com/embed/_ZvnD73m40o",
    "note": "Prompt engineering and practical AI use. Watch how the presenters treat outputs as drafts to shape, not answers to accept.",
    "more": [
      {
        "title": "Prompt Engineering Overview",
        "url": "https://www.youtube.com/watch?v=dOxUroR57xs"
      },
      {
        "title": "Practical Ways to Use AI in Your Small Business | Save Time, Improve Sales & Grow",
        "url": "https://www.youtube.com/watch?v=r5qof4JBb_g"
      },
      {
        "title": "AI for Small Business Owners: Where to Actually Start (Explained From Zero)",
        "url": "https://www.youtube.com/watch?v=QmMFrpS_L1k"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In your own words, explain what “Artificial intelligence (AI)” means and why it matters in this module. Use one example from the module.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Artificial intelligence (AI) — Software that performs tasks associated with human intelligence, such as understanding language or recognising patterns. Step 2: It matters because it supports this objective: Explain in plain words what a large language model does. Step 3: A good answer names the term correctly, explains it in plain words, and gives one real example from the module sections.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Compare “Large language model (LLM)” and “Prompt”. How are they different, and when would you use each one?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Large language model (LLM) — An AI model trained on large amounts of text to predict and generate plausible language. Step 2: Prompt — The input text given to an AI tool, instructing or asking it to produce something. Step 3: A good answer states both definitions accurately and gives one situation where each one is the right choice.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> An AI summary of a report contains 20 factual claims. Checking against the source finds 3 wrong. What percentage of claims were wrong, and what does that imply for using the other 17 unchecked?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Wrong share = 3 ÷ 20 = 0.15, so 15% of claims were wrong. Step 2: A 15% error rate means roughly 1 in 7 claims fails — far too high to trust the rest unchecked. Step 3: Every claim that matters must be verified against the source before use.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A classmate says they do not understand this module's main idea: “Describe how AI tools generate text by predicting likely continuations.” Explain it to them in three short sentences, in plain words.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Start with the plain idea — Describe how AI tools generate text by predicting likely continuations. Step 2: Give one concrete example from the module sections. Step 3: End with what the classmate should be able to do or spot after learning it. A good answer uses no jargon without explaining it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Write a short scenario (3–4 sentences) in which someone gets “Generative AI” wrong, and explain what the correct understanding or action would be.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: The scenario shows the mistake clearly. Step 2: The correct view is: Generative AI — AI that creates new content — text, images, or code — rather than only classifying existing content. Step 3: The fix follows from that definition and from the module's accuracy and safety rules. A good answer names the mistake, the correct fact, and the correct action.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> What is the single most important accuracy or safety point in this module, and what could go wrong if someone ignores it?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Name the point — it comes from this module's objectives: State the rule that AI output is a draft to verify, not an answer to trust. Step 2: Explain why it matters in plain words. Step 3: Describe one realistic consequence of ignoring it, and the correct habit instead. A good answer is specific to this module, not a general statement about being careful.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does the term “Artificial intelligence (AI)” mean?",
      "choices": [
        "Software that performs tasks associated with human intelligence, such as understanding language or recognising patterns.",
        "Checking AI output against independent, trustworthy sources before relying on it.",
        "A conversational interface to an AI model, answering prompts in dialogue form.",
        "An AI model trained on large amounts of text to predict and generate plausible language."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Artificial intelligence (AI) means: Software that performs tasks associated with human intelligence, such as understanding language or recognising patterns. (b) is the definition of Verification, not of Artificial intelligence (AI). (c) is the definition of Chatbot, not of Artificial intelligence (AI). (d) is the definition of Large language model (LLM), not of Artificial intelligence (AI)."
    },
    {
      "q": "Which term means: AI output that is fluent and confident but factually false.",
      "choices": [
        "Knowledge cutoff",
        "Generative AI",
        "Hallucination",
        "Large language model (LLM)"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Hallucination is the term for: AI output that is fluent and confident but factually false. (a) Knowledge cutoff means The date beyond which a model’s training data does not extend, limiting its current knowledge. (b) Generative AI means AI that creates new content — text, images, or code — rather than only classifying existing content. (d) Large language model (LLM) means An AI model trained on large amounts of text to predict and generate plausible language."
    },
    {
      "q": "Which of the following is TRUE about Fine-tuning?",
      "choices": [
        "Preliminary output meant to be reviewed and revised before use.",
        "Additional training that adapts a general model to a narrower task or style.",
        "AI that creates new content — text, images, or code — rather than only classifying existing content.",
        "The input text given to an AI tool, instructing or asking it to produce something."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Fine-tuning: Additional training that adapts a general model to a narrower task or style. (a) describes Draft, not Fine-tuning. (c) describes Generative AI, not Fine-tuning. (d) describes Prompt, not Fine-tuning."
    },
    {
      "q": "Which term means: The input text given to an AI tool, instructing or asking it to produce something.",
      "choices": [
        "Generative AI",
        "Fine-tuning",
        "Knowledge cutoff",
        "Prompt"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Prompt is the term for: The input text given to an AI tool, instructing or asking it to produce something. (a) Generative AI means AI that creates new content — text, images, or code — rather than only classifying existing content. (b) Fine-tuning means Additional training that adapts a general model to a narrower task or style. (c) Knowledge cutoff means The date beyond which a model’s training data does not extend, limiting its current knowledge."
    },
    {
      "q": "What does the term “Verification” mean?",
      "choices": [
        "AI that creates new content — text, images, or code — rather than only classifying existing content.",
        "The input text given to an AI tool, instructing or asking it to produce something.",
        "Checking AI output against independent, trustworthy sources before relying on it.",
        "The material an AI model learned from, whose patterns and biases shape its outputs."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Verification means: Checking AI output against independent, trustworthy sources before relying on it. (a) is the definition of Generative AI, not of Verification. (b) is the definition of Prompt, not of Verification. (d) is the definition of Training data, not of Verification."
    },
    {
      "q": "Which of the following is TRUE about Token?",
      "choices": [
        "A chunk of text, roughly a word-piece, that a language model reads and generates.",
        "Checking AI output against independent, trustworthy sources before relying on it.",
        "Software that performs tasks associated with human intelligence, such as understanding language or recognising patterns.",
        "Systematic slant in AI outputs inherited from training data or design choices."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Token: A chunk of text, roughly a word-piece, that a language model reads and generates. (b) describes Verification, not Token. (c) describes Artificial intelligence (AI), not Token. (d) describes Bias (AI), not Token."
    },
    {
      "q": "An AI tool cites a study with authors, a journal, and a year — but the study does not exist. What is this called, and what is the correct response?",
      "choices": [
        "A software crash; restart the tool",
        "A training success; publish the citation",
        "A privacy breach; delete the account",
        "Hallucination; treat all citations as unverified until checked in a real source"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Invented references are classic hallucinations, and citations must be verified independently. (a) is wrong: the tool worked as designed — plausibly, not truthfully. (b) is wrong: publishing a fake citation spreads falsehood. (c) is wrong: no personal data was exposed."
    },
    {
      "q": "Which task is the best fit for an AI tool used as a drafting assistant?",
      "choices": [
        "Certifying that a contract is legally safe",
        "Producing a first draft of a meeting summary for a human to review and correct",
        "Calculating payroll with no checking",
        "Deciding a medical diagnosis"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Drafting for human review plays to AI’s strengths with verification built in. (a) is wrong: legal safety needs qualified judgement. (c) is wrong: unchecked arithmetic on pay invites costly errors. (d) is wrong: diagnosis requires accountable professional judgement."
    }
  ],
  "studyGuide": "\n<h3>Module 7 — AI Tools: What They Are and What They Are Not: Quick Reference</h3>\n<p><strong>Core idea:</strong> Explain in plain words what a large language model does.</p>\n<p><strong>Key terms:</strong> Artificial intelligence (AI) · Large language model (LLM) · Prompt · Training data · Hallucination · Generative AI · Token · Context window.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Explain in plain words what a large language model does.</li>\n<li>Describe how AI tools generate text by predicting likely continuations.</li>\n<li>Name jobs AI tools do well and jobs they do badly.</li>\n</ul>\n<p><strong>Watch out:</strong> AI output is a draft to verify, never an answer to trust — especially facts, figures, and citations.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
