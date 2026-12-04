// psy102 - Module 11: ANOVA, Chi-Square & Effect Sizes
module.exports = {
  "number": 11,
  "slug": "anova-chi-square-and-effect-sizes",
  "title": "ANOVA, Chi-Square & Effect Sizes",
  "estTime": "3-4 hours",
  "objectives": [
    "Define and use these key terms accurately: ANOVA, F ratio, and chi-square test.",
    "Explain the main ideas in why anova exists and the f ratio in plain language.",
    "Compare between-group variability with within-group variability and give an everyday example of each.",
    "Apply post hoc test and expected count to a short fictional case without labeling any real person.",
    "Evaluate one limit or common misunderstanding connected with ANOVA, chi-square, and effect sizes."
  ],
  "sections": [
    {
      "heading": "Why ANOVA exists",
      "html": "<p>Analysis of variance, or ANOVA, compares means across three or more groups without inflating false positives through many pairwise t-tests. It partitions variability into between-group and within-group components. A significant result indicates that not all population means are equal, without specifying which groups differ from one another.</p>\n<p>Running separate t-tests for every pair multiplies error risk. ANOVA provides one overall test first, followed by planned comparisons or post hoc tests with corrections. Students should state the number of groups, group sizes, and the follow-up strategy before interpreting which specific differences deserve attention in the report.</p>"
    },
    {
      "heading": "The F ratio",
      "html": "<p>The F ratio compares between-group variability with within-group variability. When group means differ more than expected from individual variation alone, F grows and the p-value shrinks. Degrees of freedom reflect group count and sample size, shaping the reference distribution used to judge the observed ratio.</p>\n<p>ANOVA assumptions mirror t-test assumptions: independence, roughly normal residuals, and similar variances. Effect sizes such as eta squared estimate the proportion of variance associated with group membership. Report group means and standard deviations so readers can see the pattern behind the omnibus test result and judge importance.</p>"
    },
    {
      "heading": "Chi-square for categorical data",
      "html": "<p>Chi-square tests analyze counts in categories. A chi-square test of independence asks whether two categorical variables are associated in a contingency table. A goodness-of-fit test asks whether observed counts match expected proportions. Expected counts should generally be at least five per cell for the approximation to work well.</p>\n<p>For example, a fictional study might cross study location preference with pass or fail status. The test compares observed counts with counts expected under independence. Significant results show association, not causation. Report the table itself, because percentages alone can hide small counts and unstable cells.</p>"
    },
    {
      "heading": "Effect sizes across designs",
      "html": "<p>Effect sizes quantify magnitude on comparable scales: Cohen's d for mean differences, r for correlations, eta squared for ANOVA, and Cramer's V for categorical associations. Benchmarks are rough guides, not verdicts. The same numerical size can be trivial in one context and decisive in another with different stakes.</p>\n<p>Meta-analysis combines effect sizes across studies to estimate overall magnitude and consistency. Students should practice translating effects into plain language: how many points, how much overlap, or how many additional successes per hundred cases. Plain translations prevent both exaggeration and dismissal of genuinely useful findings in research reports.</p>"
    },
    {
      "heading": "Choosing the right test",
      "html": "<p>Test choice follows design and measurement: t-tests for two means, ANOVA for several means, chi-square for category counts, and correlation for paired quantitative variables. Paired versus independent structure matters as much as variable type. Write the design in one sentence before selecting any test in lab work.</p>\n<p>When assumptions fail badly, nonparametric alternatives or transformations may fit better, with their own assumptions and interpretations. Software cannot choose responsibly for you. The analyst must justify the procedure, report checks, and present effect sizes with uncertainty. That discipline separates statistical literacy from button pressing in any field.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "ANOVA",
      "def": "a test comparing means across three or more groups"
    },
    {
      "term": "F ratio",
      "def": "between-group variability divided by within-group variability"
    },
    {
      "term": "chi-square test",
      "def": "a test comparing observed and expected category counts"
    },
    {
      "term": "eta squared",
      "def": "the proportion of variance associated with an effect"
    },
    {
      "term": "contingency table",
      "def": "a table cross-classifying cases by two categorical variables"
    }
  ],
  "video": {
    "title": "Chi-square statistic for hypothesis testing | AP Statistics | Khan Academy",
    "embedUrl": "https://www.youtube.com/embed/jABsbNBPXIk",
    "note": "Watch for the core ideas of this module in plain language, then connect each example back to the terms and cases in the reading.",
    "more": [
      {
        "title": "Test of Independence Using Chi-Square Distribution",
        "embedUrl": "https://www.youtube.com/embed/y5nxiL6civU",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "Chi-Square Test [Simply explained]",
        "embedUrl": "https://www.youtube.com/embed/rpKzq64GA9Y",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "Chi Square Test",
        "embedUrl": "https://www.youtube.com/embed/HKDqlYSLt68",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Write a one-page summary of ANOVA, chi-square, and effect sizes in your own words, defining ANOVA, F ratio, and chi-square test as you use them.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: ANOVA; F ratio; chi-square test. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Create a table comparing between-group variability and within-group variability: definition, everyday example, and one way the two can be confused.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: ANOVA; F ratio; chi-square test. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Invent a brief fictional case and explain how post hoc test and expected count appear in it; do not describe or label any real person.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: ANOVA; F ratio; chi-square test. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Find a headline, advertisement, or social media claim related to ANOVA, chi-square, and effect sizes and write five sentences on what evidence would be needed to trust it.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: ANOVA; F ratio; chi-square test. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Make five flashcards for eta squared, contingency table, Cramer's V, omnibus test, and nonparametric test, each with a definition on one side and a new example on the other.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: ANOVA; F ratio; chi-square test. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Choose and justify tests for three fictional designs, one with four group means, one with category counts, and one with paired scores.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: ANOVA; F ratio; chi-square test. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    }
  ],
  "quiz": [
    {
      "q": "In ANOVA, Chi-Square & Effect Sizes, what does “between-group variability” mean?",
      "choices": [
        "variation among group means",
        "a follow-up comparison after a significant overall test",
        "the count predicted under a null hypothesis in a table cell",
        "variation among scores inside each group"
      ],
      "answer": 0,
      "explanation": "Correct: (a). between-group variability means: variation among group means"
    },
    {
      "q": "In ANOVA, Chi-Square & Effect Sizes, what does “within-group variability” mean?",
      "choices": [
        "an effect size for categorical associations",
        "a follow-up comparison after a significant overall test",
        "the count predicted under a null hypothesis in a table cell",
        "variation among scores inside each group"
      ],
      "answer": 3,
      "explanation": "Correct: (d). within-group variability means: variation among scores inside each group"
    },
    {
      "q": "In ANOVA, Chi-Square & Effect Sizes, what does “post hoc test” mean?",
      "choices": [
        "an effect size for categorical associations",
        "a follow-up comparison after a significant overall test",
        "an overall test of whether any differences exist",
        "the count predicted under a null hypothesis in a table cell"
      ],
      "answer": 1,
      "explanation": "Correct: (b). post hoc test means: a follow-up comparison after a significant overall test"
    },
    {
      "q": "In ANOVA, Chi-Square & Effect Sizes, what does “expected count” mean?",
      "choices": [
        "an effect size for categorical associations",
        "the count predicted under a null hypothesis in a table cell",
        "an overall test of whether any differences exist",
        "a test not assuming a specific population distribution shape"
      ],
      "answer": 1,
      "explanation": "Correct: (b). expected count means: the count predicted under a null hypothesis in a table cell"
    },
    {
      "q": "A fictional report summarizes the strength of association between major and club membership. Which concept from ANOVA, Chi-Square & Effect Sizes does this best illustrate?",
      "choices": [
        "nonparametric test",
        "omnibus test",
        "Cramer's V",
        "meta-analysis"
      ],
      "answer": 2,
      "explanation": "Correct: (c). This illustrates Cramer's V: an effect size for categorical associations"
    },
    {
      "q": "A fictional ANOVA first asks whether the four group means differ at all. Which concept from ANOVA, Chi-Square & Effect Sizes does this best illustrate?",
      "choices": [
        "omnibus test",
        "between-group variability",
        "meta-analysis",
        "nonparametric test"
      ],
      "answer": 0,
      "explanation": "Correct: (a). This illustrates omnibus test: an overall test of whether any differences exist"
    },
    {
      "q": "A fictional analysis ranks scores because the distribution is strongly skewed. Which concept from ANOVA, Chi-Square & Effect Sizes does this best illustrate?",
      "choices": [
        "between-group variability",
        "within-group variability",
        "nonparametric test",
        "meta-analysis"
      ],
      "answer": 2,
      "explanation": "Correct: (c). This illustrates nonparametric test: a test not assuming a specific population distribution shape"
    },
    {
      "q": "A fictional review averages results from thirty trials of a reading program. Which concept from ANOVA, Chi-Square & Effect Sizes does this best illustrate?",
      "choices": [
        "post hoc test",
        "between-group variability",
        "within-group variability",
        "meta-analysis"
      ],
      "answer": 3,
      "explanation": "Correct: (d). This illustrates meta-analysis: a synthesis combining effect sizes across studies"
    }
  ],
  "studyGuide": "<h3>ANOVA, Chi-Square & Effect Sizes — Quick Reference</h3>\n<p><strong>Core ideas:</strong> ANOVA: a test comparing means across three or more groups; F ratio: between-group variability divided by within-group variability; chi-square test: a test comparing observed and expected category counts; eta squared: the proportion of variance associated with an effect; contingency table: a table cross-classifying cases by two categorical variables</p>\n<p><strong>Self-check:</strong> Define and use these key terms accurately: ANOVA, F ratio, and chi-square test. If you can do that without looking, you have this module.</p>"
};
