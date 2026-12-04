// cmp114 - Module 9: Checking AI Work: Errors, Bias & Verification
module.exports = {
  "number": 9,
  "slug": "checking-ai-work",
  "title": "Checking AI Work: Errors, Bias & Verification",
  "estTime": "3–4 hours",
  "objectives": [
    "Verify AI factual claims against independent sources.",
    "Check AI arithmetic and data handling by recomputing key figures.",
    "Recognise biased or one-sided AI output and correct for it.",
    "Explain why asking the same AI to check itself is not verification.",
    "Keep a record of what was AI-generated and what was verified."
  ],
  "sections": [
    {
      "heading": "Verification Is a Procedure, Not a Feeling",
      "html": "<p>Checking AI work means comparing claims with sources that do not come from the AI: the original document, a reference work, a calculation you redo yourself. Reading output and thinking “sounds right” is not verification — fluency is exactly what the model produces whether it is right or wrong. Build the habit claim by claim: names, numbers, dates, and quotes get checked; opinions get weighed.</p>\n<p><strong>Verification (AI).</strong> Checking AI output against independent sources or recomputation before relying on it. </p>\n<p><strong>Independent source.</strong> Evidence that does not originate from the AI output being checked, such as the original document. </p>\n<p><strong>Spot-check.</strong> Verifying a sample of items thoroughly to judge the reliability of the whole. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Verification compares output with independent sources. “Sounds right” is the hallucination’s camouflage.</div></p>\n"
    },
    {
      "heading": "Numbers Need Recomputing",
      "html": "<p>AI tools handle arithmetic unreliably when it is buried in prose. A summary that says “sales rose 40%” may have divided by the wrong base. Recompute every figure that matters from the source data — the spreadsheet skills from cmp113 exist for exactly this. If the AI transformed data, spot-check rows against the original. Numbers that will be acted on must be numbers you have reproduced.</p>\n<p><strong>Loaded question.</strong> A question framed to steer toward a particular answer, which AI tools tend to follow. </p>\n<p><strong>Counterargument.</strong> The strongest case against a position, requested to test one-sided output. </p>\n<p><strong>Confirmation bias.</strong> Favouring information that agrees with what one already believes, including AI output that agrees. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Recompute figures that matter. AI arithmetic in prose is a claim, not a calculation.</div></p>\n"
    },
    {
      "heading": "Bias and One-Sided Output",
      "html": "<p>Models absorb the slants of their training data and the framing of your prompt. Ask a loaded question and you will receive a loaded answer, fluently argued. Counter it by requesting counterarguments, checking whose perspective is missing, and comparing with sources from more than one viewpoint. Bias rarely announces itself; it arrives as the obviously reasonable answer to a slanted question.</p>\n<p><strong>Provenance.</strong> The record of where content came from and how it was produced and checked. </p>\n<p><strong>Recomputation.</strong> Redoing a calculation from source data to confirm a stated figure. </p>\n<p><strong>Citation check.</strong> Confirming that a cited source exists and actually supports the claim attached to it. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Loaded prompts return loaded answers. Ask for the other side and check who is missing.</div></p>\n"
    },
    {
      "heading": "Why Self-Checking Fails",
      "html": "<p>Asking the same model “are you sure?” mostly produces a more confident restatement, because the model predicts agreeable text, not truth. Real verification is independent: a different source, a recomputation, a human expert. Even a second AI tool is only weak evidence — models share training data and failure modes. Independence is the ingredient that makes a check worth anything.</p>\n<p><strong>Error rate.</strong> The share of checked items found wrong, used to judge how much trust output deserves. </p>\n<p><strong>Human in the loop.</strong> A person reviewing and approving automated or AI output before it takes effect. </p>\n<p><strong>Overreliance.</strong> Trusting AI output beyond what its verified accuracy justifies. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> The model cannot verify itself. Independent sources are the only real check.</div></p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p>You can now verify claims, recompute numbers, and correct for bias. Common mistakes: treating the model’s confidence as accuracy, verifying against another AI summary, and losing track of which parts of a document were machine-generated. Keep a simple record — what the AI drafted, what you checked, what you changed — and your AI-assisted work stays defensible.</p>\n<p><strong>Cross-check.</strong> Comparing two independent sources or methods for the same fact. </p>\n<p><strong>Red-teaming.</strong> Deliberately probing a system for failures and biases before relying on it. </p>\n<p><strong>Disclosure.</strong> Stating that AI assisted in producing work, where honesty or policy requires it. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Record what the AI drafted and what you verified. Defensible work shows its checking.</div></p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Verification (AI)",
      "def": "Checking AI output against independent sources or recomputation before relying on it."
    },
    {
      "term": "Independent source",
      "def": "Evidence that does not originate from the AI output being checked, such as the original document."
    },
    {
      "term": "Spot-check",
      "def": "Verifying a sample of items thoroughly to judge the reliability of the whole."
    },
    {
      "term": "Loaded question",
      "def": "A question framed to steer toward a particular answer, which AI tools tend to follow."
    },
    {
      "term": "Counterargument",
      "def": "The strongest case against a position, requested to test one-sided output."
    },
    {
      "term": "Confirmation bias",
      "def": "Favouring information that agrees with what one already believes, including AI output that agrees."
    },
    {
      "term": "Provenance",
      "def": "The record of where content came from and how it was produced and checked."
    },
    {
      "term": "Recomputation",
      "def": "Redoing a calculation from source data to confirm a stated figure."
    },
    {
      "term": "Citation check",
      "def": "Confirming that a cited source exists and actually supports the claim attached to it."
    },
    {
      "term": "Error rate",
      "def": "The share of checked items found wrong, used to judge how much trust output deserves."
    },
    {
      "term": "Human in the loop",
      "def": "A person reviewing and approving automated or AI output before it takes effect."
    },
    {
      "term": "Overreliance",
      "def": "Trusting AI output beyond what its verified accuracy justifies."
    },
    {
      "term": "Cross-check",
      "def": "Comparing two independent sources or methods for the same fact."
    },
    {
      "term": "Red-teaming",
      "def": "Deliberately probing a system for failures and biases before relying on it."
    },
    {
      "term": "Disclosure",
      "def": "Stating that AI assisted in producing work, where honesty or policy requires it."
    }
  ],
  "video": {
    "title": "Prompt Engineering Overview",
    "embedUrl": "https://www.youtube.com/embed/dOxUroR57xs",
    "note": "Prompting and critical reading together: how output framing steers answers, and why independent checking matters.",
    "more": [
      {
        "title": "Prompt Engineering Tutorial – Master ChatGPT and LLM Responses",
        "url": "https://www.youtube.com/watch?v=_ZvnD73m40o"
      },
      {
        "title": "How to spot a misleading graph - Lea Gaslowitz",
        "url": "https://www.youtube.com/watch?v=E91bGT9BjYk"
      },
      {
        "title": "What is Data Ethics? (Easiest Explanation)",
        "url": "https://www.youtube.com/watch?v=30GnLFv6boc"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In your own words, explain what “Verification (AI)” means and why it matters in this module. Use one example from the module.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Verification (AI) — Checking AI output against independent sources or recomputation before relying on it. Step 2: It matters because it supports this objective: Verify AI factual claims against independent sources. Step 3: A good answer names the term correctly, explains it in plain words, and gives one real example from the module sections.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Compare “Independent source” and “Spot-check”. How are they different, and when would you use each one?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Independent source — Evidence that does not originate from the AI output being checked, such as the original document. Step 2: Spot-check — Verifying a sample of items thoroughly to judge the reliability of the whole. Step 3: A good answer states both definitions accurately and gives one situation where each one is the right choice.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> You spot-check 25 AI-generated product descriptions against source data and find 5 with wrong specifications. What is the observed error rate, and what should happen to the remaining unchecked descriptions?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Error rate = 5 ÷ 25 = 0.20, so 20% of checked items were wrong. Step 2: At that rate, about 1 in 5 unchecked descriptions likely contains an error. Step 3: None should be published unchecked; all need verification or the generation process needs fixing first.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A classmate says they do not understand this module's main idea: “Check AI arithmetic and data handling by recomputing key figures.” Explain it to them in three short sentences, in plain words.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Start with the plain idea — Check AI arithmetic and data handling by recomputing key figures. Step 2: Give one concrete example from the module sections. Step 3: End with what the classmate should be able to do or spot after learning it. A good answer uses no jargon without explaining it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Write a short scenario (3–4 sentences) in which someone gets “Confirmation bias” wrong, and explain what the correct understanding or action would be.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: The scenario shows the mistake clearly. Step 2: The correct view is: Confirmation bias — Favouring information that agrees with what one already believes, including AI output that agrees. Step 3: The fix follows from that definition and from the module's accuracy and safety rules. A good answer names the mistake, the correct fact, and the correct action.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> What is the single most important accuracy or safety point in this module, and what could go wrong if someone ignores it?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Name the point — it comes from this module's objectives: Keep a record of what was AI-generated and what was verified. Step 2: Explain why it matters in plain words. Step 3: Describe one realistic consequence of ignoring it, and the correct habit instead. A good answer is specific to this module, not a general statement about being careful.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does the term “Verification (AI)” mean?",
      "choices": [
        "Checking AI output against independent sources or recomputation before relying on it.",
        "Confirming that a cited source exists and actually supports the claim attached to it.",
        "A question framed to steer toward a particular answer, which AI tools tend to follow.",
        "Verifying a sample of items thoroughly to judge the reliability of the whole."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Verification (AI) means: Checking AI output against independent sources or recomputation before relying on it. (b) is the definition of Citation check, not of Verification (AI). (c) is the definition of Loaded question, not of Verification (AI). (d) is the definition of Spot-check, not of Verification (AI)."
    },
    {
      "q": "Which term means: The strongest case against a position, requested to test one-sided output.",
      "choices": [
        "Cross-check",
        "Independent source",
        "Counterargument",
        "Recomputation"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Counterargument is the term for: The strongest case against a position, requested to test one-sided output. (a) Cross-check means Comparing two independent sources or methods for the same fact. (b) Independent source means Evidence that does not originate from the AI output being checked, such as the original document. (d) Recomputation means Redoing a calculation from source data to confirm a stated figure."
    },
    {
      "q": "Which of the following is TRUE about Citation check?",
      "choices": [
        "Deliberately probing a system for failures and biases before relying on it.",
        "Confirming that a cited source exists and actually supports the claim attached to it.",
        "Stating that AI assisted in producing work, where honesty or policy requires it.",
        "Comparing two independent sources or methods for the same fact."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Citation check: Confirming that a cited source exists and actually supports the claim attached to it. (a) describes Red-teaming, not Citation check. (c) describes Disclosure, not Citation check. (d) describes Cross-check, not Citation check."
    },
    {
      "q": "Which term means: Verifying a sample of items thoroughly to judge the reliability of the whole.",
      "choices": [
        "Independent source",
        "Disclosure",
        "Recomputation",
        "Spot-check"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Spot-check is the term for: Verifying a sample of items thoroughly to judge the reliability of the whole. (a) Independent source means Evidence that does not originate from the AI output being checked, such as the original document. (b) Disclosure means Stating that AI assisted in producing work, where honesty or policy requires it. (c) Recomputation means Redoing a calculation from source data to confirm a stated figure."
    },
    {
      "q": "What does the term “Overreliance” mean?",
      "choices": [
        "Deliberately probing a system for failures and biases before relying on it.",
        "Evidence that does not originate from the AI output being checked, such as the original document.",
        "Trusting AI output beyond what its verified accuracy justifies.",
        "Comparing two independent sources or methods for the same fact."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Overreliance means: Trusting AI output beyond what its verified accuracy justifies. (a) is the definition of Red-teaming, not of Overreliance. (b) is the definition of Independent source, not of Overreliance. (d) is the definition of Cross-check, not of Overreliance."
    },
    {
      "q": "Which of the following is TRUE about Provenance?",
      "choices": [
        "The record of where content came from and how it was produced and checked.",
        "A person reviewing and approving automated or AI output before it takes effect.",
        "Redoing a calculation from source data to confirm a stated figure.",
        "Favouring information that agrees with what one already believes, including AI output that agrees."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Provenance: The record of where content came from and how it was produced and checked. (b) describes Human in the loop, not Provenance. (c) describes Recomputation, not Provenance. (d) describes Confirmation bias, not Provenance."
    },
    {
      "q": "An AI answer states a statistic confidently. You ask the same AI “are you sure?” and it repeats the figure. What has been verified?",
      "choices": [
        "The statistic is now confirmed",
        "The statistic is probably wrong",
        "The model has checked its sources",
        "Nothing — the same model restating itself is not independent verification"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Self-agreement adds no evidence; verification needs an independent source. (a) is wrong: repetition is not confirmation. (b) is wrong: the figure might be right — it simply remains unverified. (c) is wrong: the model predicts text; it does not consult sources unless given them."
    },
    {
      "q": "An AI summary claims revenue grew 40%. Source data shows revenue rose from 50,000 to 60,000. What does recomputation show?",
      "choices": [
        "40% is correct",
        "Growth is (60,000−50,000)÷50,000 = 20%; the AI figure is wrong",
        "Growth cannot be calculated",
        "Growth is 10%"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Recomputing from source data gives 20%, exposing the AI’s error. (a) is wrong: 40% would require revenue of 70,000. (c) is wrong: both figures are given. (d) is wrong: 10,000 on a base of 50,000 is 20%, not 10%."
    }
  ],
  "studyGuide": "\n<h3>Module 9 — Checking AI Work: Errors, Bias & Verification: Quick Reference</h3>\n<p><strong>Core idea:</strong> Verify AI factual claims against independent sources.</p>\n<p><strong>Key terms:</strong> Verification (AI) · Independent source · Spot-check · Loaded question · Counterargument · Confirmation bias · Provenance · Recomputation.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Verify AI factual claims against independent sources.</li>\n<li>Check AI arithmetic and data handling by recomputing key figures.</li>\n<li>Recognise biased or one-sided AI output and correct for it.</li>\n</ul>\n<p><strong>Watch out:</strong> The model cannot verify itself — only independent sources count as a check.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
