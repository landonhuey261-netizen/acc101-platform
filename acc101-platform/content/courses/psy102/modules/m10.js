// psy102 - Module 10: t-Tests & Group Comparisons
module.exports = {
  "number": 10,
  "slug": "t-tests-and-group-comparisons",
  "title": "t-Tests & Group Comparisons",
  "estTime": "3-4 hours",
  "objectives": [
    "Define and use these key terms accurately: t-test, independent-samples t-test, and paired-samples t-test.",
    "Explain the main ideas in comparing two means and independent-samples t-test in plain language.",
    "Compare pooled variance with Welch's t-test and give an everyday example of each.",
    "Apply assumption and standard error of the difference to a short fictional case without labeling any real person.",
    "Evaluate one limit or common misunderstanding connected with t-tests and group comparisons."
  ],
  "sections": [
    {
      "heading": "Comparing two means",
      "html": "<p>A t-test compares group means while accounting for variability and sample size. The t statistic expresses the mean difference relative to its standard error. Larger absolute t values indicate differences less compatible with the null hypothesis of equal population means, given the test's assumptions and design structure.</p>\n<p>Raw mean differences alone can mislead. A five-point gap means little when scores vary wildly and samples are tiny, but much when scores are consistent and samples large. The t-test formalizes that intuition. Students should always report group means, standard deviations, and sample sizes beside any t-test result.</p>"
    },
    {
      "heading": "Independent-samples t-test",
      "html": "<p>The independent-samples t-test compares means from two separate groups, such as fictional students assigned to two study methods. It assumes independent observations, roughly normal distributions within groups, and, in its classic form, similar variances. Violations call for adjustments or alternative procedures chosen before peeking at outcomes.</p>\n<p>Random assignment strengthens causal interpretation of group differences, while pre-existing groups leave confounds open. The test itself cannot repair design weaknesses. State how groups were formed in every report. Readers need that information to judge whether a significant difference reflects the treatment or the people who entered each group.</p>"
    },
    {
      "heading": "Paired-samples t-test",
      "html": "<p>The paired-samples t-test compares two measurements from the same cases, such as before and after scores. Analysis focuses on difference scores, which removes stable individual differences from the comparison. Pairing often increases power when before and after scores correlate strongly within individuals across the study period.</p>\n<p>Compute each person's difference first, then test whether the mean difference differs from zero. Mixing paired data into an independent test wastes information and can misstate precision. Always match the test to the design. In labs, label pairs clearly so differences are computed for the right cases.</p>"
    },
    {
      "heading": "Assumptions and robustness",
      "html": "<p>t-tests assume independence, appropriate measurement, and distributions that are not severely non-normal, especially with small samples. Outliers can distort means and standard deviations, so inspect data before testing. Robust alternatives and transformations exist, but choices should be justified by design and data structure, not by which result looks best.</p>\n<p>Large samples make mean comparisons more robust through the central limit theorem, yet independence violations remain serious. Repeated measurements treated as independent inflate false positives. Checking assumptions is part of the analysis, not an optional decoration. Report checks and any remedies so readers can evaluate the conclusions fairly.</p>"
    },
    {
      "heading": "Effect sizes for mean differences",
      "html": "<p>Cohen's d expresses a mean difference in standard-deviation units, aiding interpretation across studies. Rough benchmarks call 0.2 small, 0.5 medium, and 0.8 large, but context decides importance. A small effect on a cheap, safe intervention may matter more than a large effect on a costly one.</p>\n<p>Report confidence intervals for mean differences alongside p-values. The interval shows plausible effect magnitudes and precision. In lab conclusions, combine the decision, the effect size, and one limitation. That trio prevents the common error of treating significance as synonymous with importance, truth, or practical value.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "t-test",
      "def": "a test comparing means relative to sampling variability"
    },
    {
      "term": "independent-samples t-test",
      "def": "a t-test comparing two separate groups"
    },
    {
      "term": "paired-samples t-test",
      "def": "a t-test comparing paired measurements from the same cases"
    },
    {
      "term": "Cohen's d",
      "def": "a standardized mean difference in standard-deviation units"
    },
    {
      "term": "difference score",
      "def": "one measurement subtracted from another for the same case"
    }
  ],
  "video": {
    "title": "T-Tests: A Matched Pair Made in Heaven: Crash Course Statistics #27",
    "embedUrl": "https://www.youtube.com/embed/AGh66ZPpOSQ",
    "note": "Watch for the core ideas of this module in plain language, then connect each example back to the terms and cases in the reading.",
    "more": [
      {
        "title": "Chi-Square Tests: Crash Course Statistics #29",
        "embedUrl": "https://www.youtube.com/embed/7_cs1YlZoug",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "Intro to Intelligence Tests: What is an IQ Test, and Why Do We Use Them? w/ Dr. Warne (2025)",
        "embedUrl": "https://www.youtube.com/embed/spBY6mVmUGc",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "P-values and significance tests | AP Statistics | Khan Academy",
        "embedUrl": "https://www.youtube.com/embed/KS6KEWaoOOE",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Write a one-page summary of t-tests and group comparisons in your own words, defining t-test, independent-samples t-test, and paired-samples t-test as you use them.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: t-test; independent-samples t-test; paired-samples t-test. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Create a table comparing pooled variance and Welch's t-test: definition, everyday example, and one way the two can be confused.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: t-test; independent-samples t-test; paired-samples t-test. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Invent a brief fictional case and explain how assumption and standard error of the difference appear in it; do not describe or label any real person.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: t-test; independent-samples t-test; paired-samples t-test. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Find a headline, advertisement, or social media claim related to t-tests and group comparisons and write five sentences on what evidence would be needed to trust it.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: t-test; independent-samples t-test; paired-samples t-test. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Make five flashcards for Cohen's d, difference score, degrees of freedom, mean difference, and robustness, each with a definition on one side and a new example on the other.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: t-test; independent-samples t-test; paired-samples t-test. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Given fictional group means, standard deviations, and sample sizes, compute Cohen's d, state which t-test fits the design, and write a cautious conclusion.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: t-test; independent-samples t-test; paired-samples t-test. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    }
  ],
  "quiz": [
    {
      "q": "In t-Tests & Group Comparisons, what does “pooled variance” mean?",
      "choices": [
        "a combined variance estimate from two groups",
        "a condition required for a statistical procedure to work properly",
        "a t-test version not assuming equal variances",
        "the estimated variability of a mean difference"
      ],
      "answer": 0,
      "explanation": "Correct: (a). pooled variance means: a combined variance estimate from two groups"
    },
    {
      "q": "In t-Tests & Group Comparisons, what does “Welch's t-test” mean?",
      "choices": [
        "a value reflecting sample size in the t distribution",
        "a condition required for a statistical procedure to work properly",
        "the estimated variability of a mean difference",
        "a t-test version not assuming equal variances"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Welch's t-test means: a t-test version not assuming equal variances"
    },
    {
      "q": "In t-Tests & Group Comparisons, what does “assumption” mean?",
      "choices": [
        "a condition required for a statistical procedure to work properly",
        "a value reflecting sample size in the t distribution",
        "one group mean subtracted from another",
        "the estimated variability of a mean difference"
      ],
      "answer": 0,
      "explanation": "Correct: (a). assumption means: a condition required for a statistical procedure to work properly"
    },
    {
      "q": "In t-Tests & Group Comparisons, what does “standard error of the difference” mean?",
      "choices": [
        "one group mean subtracted from another",
        "the degree to which results withstand assumption violations",
        "the estimated variability of a mean difference",
        "a value reflecting sample size in the t distribution"
      ],
      "answer": 2,
      "explanation": "Correct: (c). standard error of the difference means: the estimated variability of a mean difference"
    },
    {
      "q": "A fictional paired test with twelve students bases its reference distribution on eleven independent pieces of information. Which concept from t-Tests & Group Comparisons does this best illustrate?",
      "choices": [
        "robustness",
        "practical significance",
        "mean difference",
        "degrees of freedom"
      ],
      "answer": 3,
      "explanation": "Correct: (d). This illustrates degrees of freedom: a value reflecting sample size in the t distribution"
    },
    {
      "q": "Fictional group averages of 84 and 79 produce a gap of five points. Which concept from t-Tests & Group Comparisons does this best illustrate?",
      "choices": [
        "mean difference",
        "practical significance",
        "pooled variance",
        "robustness"
      ],
      "answer": 0,
      "explanation": "Correct: (a). This illustrates mean difference: one group mean subtracted from another"
    },
    {
      "q": "A fictional conclusion stays similar after an outlier-sensitive check is run. Which concept from t-Tests & Group Comparisons does this best illustrate?",
      "choices": [
        "pooled variance",
        "practical significance",
        "Welch's t-test",
        "robustness"
      ],
      "answer": 3,
      "explanation": "Correct: (d). This illustrates robustness: the degree to which results withstand assumption violations"
    },
    {
      "q": "A fictional two-point gain matters because the intervention costs almost nothing. Which concept from t-Tests & Group Comparisons does this best illustrate?",
      "choices": [
        "practical significance",
        "assumption",
        "Welch's t-test",
        "pooled variance"
      ],
      "answer": 0,
      "explanation": "Correct: (a). This illustrates practical significance: whether an effect is large enough to matter in context"
    }
  ],
  "studyGuide": "<h3>t-Tests & Group Comparisons — Quick Reference</h3>\n<p><strong>Core ideas:</strong> t-test: a test comparing means relative to sampling variability; independent-samples t-test: a t-test comparing two separate groups; paired-samples t-test: a t-test comparing paired measurements from the same cases; Cohen's d: a standardized mean difference in standard-deviation units; difference score: one measurement subtracted from another for the same case</p>\n<p><strong>Self-check:</strong> Define and use these key terms accurately: t-test, independent-samples t-test, and paired-samples t-test. If you can do that without looking, you have this module.</p>"
};
