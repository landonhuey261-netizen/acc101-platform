// cmp113 - Module 10: Statistics Basics II: Sampling, Correlation & Misleading Numbers
module.exports = {
  "number": 10,
  "slug": "statistics-basics-2",
  "title": "Statistics Basics II: Sampling, Correlation & Misleading Numbers",
  "estTime": "3–4 hours",
  "objectives": [
    "Explain why a sample must represent the population it describes.",
    "Describe sampling bias and how it distorts results.",
    "Interpret correlation and explain why it does not prove causation.",
    "Spot common misleading-number tricks in reports and adverts.",
    "State a conclusion with its uncertainty instead of false precision."
  ],
  "sections": [
    {
      "heading": "Populations and Samples",
      "html": "<p>You rarely measure everyone. A survey of 400 customers stands in for 40,000; the 400 are the sample, the 40,000 the population. Sample results estimate the population with uncertainty that shrinks as the sample grows — but only if the sample resembles the population. A large biased sample is worse than a small fair one, because it is confidently wrong.</p>\n<p><strong>Population.</strong> The whole group a study wants to describe, such as all customers of a shop. </p>\n<p><strong>Sample.</strong> The smaller group actually measured, used to estimate facts about the population. </p>\n<p><strong>Sampling bias.</strong> A systematic flaw where the sample differs from the population, distorting results. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> A sample must resemble its population. Size cannot rescue bias.</div></p>\n"
    },
    {
      "heading": "Sampling Bias: Who Got Left Out?",
      "html": "<p>Bias creeps in through who can respond: an online-only survey misses customers without internet; a survey at the gym overstates exercise. Every sample should prompt the question “who is missing, and would they answer differently?” If the missing group differs, the conclusion must shrink to fit the people actually measured.</p>\n<p><strong>Random sample.</strong> A sample chosen so every member of the population has an equal chance of being picked. </p>\n<p><strong>Correlation.</strong> A measure, from −1 to +1, of how tightly two variables move together. </p>\n<p><strong>Causation.</strong> A relationship where one thing actually produces a change in another. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Ask who is missing from every sample. The missing group decides how far conclusions reach.</div></p>\n"
    },
    {
      "heading": "Correlation Is Not Causation",
      "html": "<p>Two things moving together — ice-cream sales and drownings both rise in summer — does not mean one causes the other; a third factor, hot weather, drives both. Correlation measures how tightly two variables move together, from −1 to +1. It is a clue that invites investigation, never proof of cause. Every “X causes Y” claim needs a mechanism and a test, not just a chart.</p>\n<p><strong>Confounding factor.</strong> A third variable that influences both of two correlated variables, creating a false appearance of cause. </p>\n<p><strong>Percentage point.</strong> The arithmetic difference between two percentages, such as 40% to 45% being five percentage points. </p>\n<p><strong>Base rate.</strong> The underlying frequency of something in a population, needed to judge whether a change is large. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Correlation suggests; causation must be shown. Always hunt for the third factor.</div></p>\n"
    },
    {
      "heading": "Misleading Numbers in the Wild",
      "html": "<p>Numbers mislead through selective percentages (“up 200%!” from 1 sale to 3), averages without spread, cherry-picked start dates, and precision theatre — “37.482% of users” from a sample of 40. Your defences are questions: compared with what, out of how many, over what period, and who was counted? A number that cannot answer those questions is marketing, not evidence.</p>\n<p><strong>Margin of error.</strong> The range of uncertainty around a sample estimate, shrinking as the sample grows. </p>\n<p><strong>Statistical significance.</strong> A judgement that an observed pattern is unlikely to be pure chance, given the sample size. </p>\n<p><strong>Anecdote.</strong> A single story or example, which cannot by itself describe a population. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Compared with what? Out of how many? Over what period? Three questions that defuse most misleading numbers.</div></p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p>You can now judge samples, read correlation cautiously, and interrogate suspicious numbers. The common mistakes are treating a convenient sample as representative, reading causation into correlation, and reporting estimates with more precision than the data supports. Honest statistics sounds like “about 6 in 10, based on 412 responses” — a claim sized to its evidence.</p>\n<p><strong>Selection effect.</strong> A distortion caused by how cases were chosen, such as surveying only satisfied customers. </p>\n<p><strong>Regression to the mean.</strong> The tendency of extreme measurements to be followed by more typical ones, without any intervention. </p>\n<p><strong>Estimate.</strong> A value calculated from a sample to approximate the population value, always carrying some uncertainty. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Size every claim to its evidence. Honest uncertainty beats false precision.</div></p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Population",
      "def": "The whole group a study wants to describe, such as all customers of a shop."
    },
    {
      "term": "Sample",
      "def": "The smaller group actually measured, used to estimate facts about the population."
    },
    {
      "term": "Sampling bias",
      "def": "A systematic flaw where the sample differs from the population, distorting results."
    },
    {
      "term": "Random sample",
      "def": "A sample chosen so every member of the population has an equal chance of being picked."
    },
    {
      "term": "Correlation",
      "def": "A measure, from −1 to +1, of how tightly two variables move together."
    },
    {
      "term": "Causation",
      "def": "A relationship where one thing actually produces a change in another."
    },
    {
      "term": "Confounding factor",
      "def": "A third variable that influences both of two correlated variables, creating a false appearance of cause."
    },
    {
      "term": "Percentage point",
      "def": "The arithmetic difference between two percentages, such as 40% to 45% being five percentage points."
    },
    {
      "term": "Base rate",
      "def": "The underlying frequency of something in a population, needed to judge whether a change is large."
    },
    {
      "term": "Margin of error",
      "def": "The range of uncertainty around a sample estimate, shrinking as the sample grows."
    },
    {
      "term": "Statistical significance",
      "def": "A judgement that an observed pattern is unlikely to be pure chance, given the sample size."
    },
    {
      "term": "Anecdote",
      "def": "A single story or example, which cannot by itself describe a population."
    },
    {
      "term": "Selection effect",
      "def": "A distortion caused by how cases were chosen, such as surveying only satisfied customers."
    },
    {
      "term": "Regression to the mean",
      "def": "The tendency of extreme measurements to be followed by more typical ones, without any intervention."
    },
    {
      "term": "Estimate",
      "def": "A value calculated from a sample to approximate the population value, always carrying some uncertainty."
    }
  ],
  "video": {
    "title": "Sampling from a Distribution, Clearly Explained!!!",
    "embedUrl": "https://www.youtube.com/embed/XLCWeSVzHUU",
    "note": "Sampling and p-values explained plainly by StatQuest. Focus on why sample size and fairness both matter.",
    "more": [
      {
        "title": "Hypothesis Testing and The Null Hypothesis, Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=0oc49DyA3hU"
      },
      {
        "title": "p-values: What they are and how to interpret them",
        "url": "https://www.youtube.com/watch?v=vemZtEM63GY"
      },
      {
        "title": "Introduction to sampling distributions | Sampling distributions | AP Statistics | Khan Academy",
        "url": "https://www.youtube.com/watch?v=z0Ry_3_qhDw"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In your own words, explain what “Population” means and why it matters in this module. Use one example from the module.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Population — The whole group a study wants to describe, such as all customers of a shop. Step 2: It matters because it supports this objective: Explain why a sample must represent the population it describes. Step 3: A good answer names the term correctly, explains it in plain words, and gives one real example from the module sections.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Compare “Sample” and “Sampling bias”. How are they different, and when would you use each one?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Sample — The smaller group actually measured, used to estimate facts about the population. Step 2: Sampling bias — A systematic flaw where the sample differs from the population, distorting results. Step 3: A good answer states both definitions accurately and gives one situation where each one is the right choice.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A shop surveys 200 customers and 120 say they are satisfied. What percentage is satisfied? If the shop has 5,000 customers, roughly how many satisfied customers does the survey suggest — and what caution applies?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: 120 ÷ 200 = 0.60, so 60% of respondents are satisfied. Step 2: Applied to 5,000 customers, that suggests about 3,000 satisfied customers. Step 3: The caution: the estimate holds only if the 200 resemble all 5,000, and it carries a margin of error — it is an estimate, not a count.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A classmate says they do not understand this module's main idea: “Describe sampling bias and how it distorts results.” Explain it to them in three short sentences, in plain words.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Start with the plain idea — Describe sampling bias and how it distorts results. Step 2: Give one concrete example from the module sections. Step 3: End with what the classmate should be able to do or spot after learning it. A good answer uses no jargon without explaining it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Write a short scenario (3–4 sentences) in which someone gets “Causation” wrong, and explain what the correct understanding or action would be.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: The scenario shows the mistake clearly. Step 2: The correct view is: Causation — A relationship where one thing actually produces a change in another. Step 3: The fix follows from that definition and from the module's accuracy and safety rules. A good answer names the mistake, the correct fact, and the correct action.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> What is the single most important accuracy or safety point in this module, and what could go wrong if someone ignores it?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Name the point — it comes from this module's objectives: State a conclusion with its uncertainty instead of false precision. Step 2: Explain why it matters in plain words. Step 3: Describe one realistic consequence of ignoring it, and the correct habit instead. A good answer is specific to this module, not a general statement about being careful.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does the term “Population” mean?",
      "choices": [
        "The whole group a study wants to describe, such as all customers of a shop.",
        "The smaller group actually measured, used to estimate facts about the population.",
        "A sample chosen so every member of the population has an equal chance of being picked.",
        "A single story or example, which cannot by itself describe a population."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Population means: The whole group a study wants to describe, such as all customers of a shop. (b) is the definition of Sample, not of Population. (c) is the definition of Random sample, not of Population. (d) is the definition of Anecdote, not of Population."
    },
    {
      "q": "Which term means: A measure, from −1 to +1, of how tightly two variables move together.",
      "choices": [
        "Base rate",
        "Percentage point",
        "Correlation",
        "Statistical significance"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Correlation is the term for: A measure, from −1 to +1, of how tightly two variables move together. (a) Base rate means The underlying frequency of something in a population, needed to judge whether a change is large. (b) Percentage point means The arithmetic difference between two percentages, such as 40% to 45% being five percentage points. (d) Statistical significance means A judgement that an observed pattern is unlikely to be pure chance, given the sample size."
    },
    {
      "q": "Which of the following is TRUE about Base rate?",
      "choices": [
        "A measure, from −1 to +1, of how tightly two variables move together.",
        "The underlying frequency of something in a population, needed to judge whether a change is large.",
        "The smaller group actually measured, used to estimate facts about the population.",
        "A judgement that an observed pattern is unlikely to be pure chance, given the sample size."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Base rate: The underlying frequency of something in a population, needed to judge whether a change is large. (a) describes Correlation, not Base rate. (c) describes Sample, not Base rate. (d) describes Statistical significance, not Base rate."
    },
    {
      "q": "Which term means: A systematic flaw where the sample differs from the population, distorting results.",
      "choices": [
        "Correlation",
        "Anecdote",
        "Estimate",
        "Sampling bias"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Sampling bias is the term for: A systematic flaw where the sample differs from the population, distorting results. (a) Correlation means A measure, from −1 to +1, of how tightly two variables move together. (b) Anecdote means A single story or example, which cannot by itself describe a population. (c) Estimate means A value calculated from a sample to approximate the population value, always carrying some uncertainty."
    },
    {
      "q": "What does the term “Anecdote” mean?",
      "choices": [
        "A sample chosen so every member of the population has an equal chance of being picked.",
        "A distortion caused by how cases were chosen, such as surveying only satisfied customers.",
        "A single story or example, which cannot by itself describe a population.",
        "The range of uncertainty around a sample estimate, shrinking as the sample grows."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Anecdote means: A single story or example, which cannot by itself describe a population. (a) is the definition of Random sample, not of Anecdote. (b) is the definition of Selection effect, not of Anecdote. (d) is the definition of Margin of error, not of Anecdote."
    },
    {
      "q": "Which of the following is TRUE about Confounding factor?",
      "choices": [
        "A third variable that influences both of two correlated variables, creating a false appearance of cause.",
        "The smaller group actually measured, used to estimate facts about the population.",
        "A single story or example, which cannot by itself describe a population.",
        "A systematic flaw where the sample differs from the population, distorting results."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Confounding factor: A third variable that influences both of two correlated variables, creating a false appearance of cause. (b) describes Sample, not Confounding factor. (c) describes Anecdote, not Confounding factor. (d) describes Sampling bias, not Confounding factor."
    },
    {
      "q": "Ice-cream sales and swimming-pool visits rise together every summer. What is the correct conclusion?",
      "choices": [
        "Ice cream causes pool visits",
        "Pool visits cause ice-cream sales",
        "The data must be fabricated",
        "The two are correlated, likely both driven by hot weather; correlation alone does not prove causation"
      ],
      "answer": 3,
      "explanation": "Correct: (d). A shared cause — summer heat — explains the correlation without either causing the other. (a) and (b) both leap from correlation to causation without evidence. (c) is wrong: a sensible pattern needs no fabrication to explain it."
    },
    {
      "q": "An advert claims “complaints down 50%!” — from 2 complaints to 1. What is the problem?",
      "choices": [
        "The percentage is calculated incorrectly",
        "The percentage hides a tiny base: a change of one complaint is being dressed as a dramatic fall",
        "Percentages should never be used",
        "Complaints cannot be counted"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 2 to 1 is indeed 50%, but the base rate makes it meaningless as evidence. (a) is wrong: the arithmetic is correct; the framing misleads. (c) is wrong: percentages are fine with honest bases. (d) is wrong: complaints are countable — the issue is the tiny count."
    }
  ],
  "studyGuide": "\n<h3>Module 10 — Statistics Basics II: Sampling, Correlation & Misleading Numbers: Quick Reference</h3>\n<p><strong>Core idea:</strong> Explain why a sample must represent the population it describes.</p>\n<p><strong>Key terms:</strong> Population · Sample · Sampling bias · Random sample · Correlation · Causation · Confounding factor · Percentage point.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Explain why a sample must represent the population it describes.</li>\n<li>Describe sampling bias and how it distorts results.</li>\n<li>Interpret correlation and explain why it does not prove causation.</li>\n</ul>\n<p><strong>Watch out:</strong> Correlation is a clue, never proof of cause — always look for the third factor.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
