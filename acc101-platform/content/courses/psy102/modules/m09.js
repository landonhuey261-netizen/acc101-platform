// psy102 - Module 9: Hypothesis Testing & p-Values
module.exports = {
  "number": 9,
  "slug": "hypothesis-testing-and-p-values",
  "title": "Hypothesis Testing & p-Values",
  "estTime": "3-4 hours",
  "objectives": [
    "Define and use these key terms accurately: null hypothesis, alternative hypothesis, and p-value.",
    "Explain the main ideas in null and alternative hypotheses and what a p-value means in plain language.",
    "Compare Type I error with Type II error and give an everyday example of each.",
    "Apply significance level and effect size to a short fictional case without labeling any real person.",
    "Evaluate one limit or common misunderstanding connected with hypothesis testing and p-values."
  ],
  "sections": [
    {
      "heading": "Null and alternative hypotheses",
      "html": "<p>Hypothesis testing begins with a null hypothesis stating no effect or no difference in the population, and an alternative hypothesis stating that an effect exists. Researchers collect data and ask how compatible the results are with the null. The framework disciplines claims by forcing a clear comparison before data arrive.</p>\n<p>Hypotheses must be stated before seeing results to retain their meaning. Changing hypotheses after inspecting data turns testing into storytelling. Pre-registration helps by recording questions, measures, and analyses in advance. Students should practice writing both hypotheses for every lab, even when computations remain simple.</p>"
    },
    {
      "heading": "What a p-value means",
      "html": "<p>A p-value is the probability of obtaining results at least as extreme as those observed, assuming the null hypothesis is true. Small p-values indicate incompatibility with the null under the model assumptions. A p-value is not the probability that the null hypothesis is true or false.</p>\n<p>This distinction matters constantly. A p-value of 0.03 does not mean a ninety-seven percent chance the effect is real. It means such data would be uncommon if the null held. Correct interpretation combines the p-value with effect size, design quality, and replication evidence before drawing conclusions.</p>"
    },
    {
      "heading": "Alpha and decisions",
      "html": "<p>Researchers choose a significance level, alpha, often 0.05, before testing. If the p-value falls at or below alpha, the null is rejected; otherwise, researchers fail to reject it. Failing to reject is not proof of no effect, especially when samples are small or measures are noisy.</p>\n<p>Decisions are conventions for managing error, not discoveries of truth. Alpha 0.05 tolerates a five percent false-positive rate under the null across repeated tests. Stricter levels suit high-stakes claims. Reports should state alpha, the test used, and exact p-values when available rather than only significant or not.</p>"
    },
    {
      "heading": "Type I and Type II errors",
      "html": "<p>A Type I error rejects a true null hypothesis, claiming an effect that is not there. A Type II error fails to reject a false null, missing a real effect. Power is the probability of detecting an effect when it exists, rising with sample size and effect magnitude.</p>\n<p>Error trade-offs depend on consequences. Missing a helpful intervention and adopting a useless one both carry costs. Good planning estimates needed sample size before data collection. Students should name both error types for each lab decision and explain which error would matter more in that fictional scenario.</p>"
    },
    {
      "heading": "Limits of significance testing",
      "html": "<p>Statistical significance does not measure importance, causality, or truth. Tiny effects can be significant in huge samples, and important effects can miss significance in small ones. Multiple testing inflates false positives unless corrections are applied. Confidence intervals and effect sizes give a fuller picture than p-values alone.</p>\n<p>Questionable practices such as selective reporting distort the literature. Transparency about all measures, exclusions, and analyses protects readers. In this course, every test decision must be accompanied by an effect-size statement and a limitation. That habit prepares you to read research articles critically in later modules.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "null hypothesis",
      "def": "a statement of no effect or no difference in the population"
    },
    {
      "term": "alternative hypothesis",
      "def": "a statement that an effect or difference exists"
    },
    {
      "term": "p-value",
      "def": "the probability of results at least as extreme if the null were true"
    },
    {
      "term": "alpha",
      "def": "the significance level chosen before testing"
    },
    {
      "term": "statistical power",
      "def": "the probability of detecting an effect that exists"
    }
  ],
  "video": {
    "title": "Statistical Significance, the Null Hypothesis and P-Values Defined & Explained in One Minute",
    "embedUrl": "https://www.youtube.com/embed/nb75_GFPD9A",
    "note": "Watch for the core ideas of this module in plain language, then connect each example back to the terms and cases in the reading.",
    "more": [
      {
        "title": "P-Values, Null Hypothesis, and Alternative Hypothesis in 3 Minutes",
        "embedUrl": "https://www.youtube.com/embed/tdj-hoivzHQ",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "Hypothesis Testing and The Null Hypothesis, Clearly Explained!!!",
        "embedUrl": "https://www.youtube.com/embed/0oc49DyA3hU",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "Hypothesis Testing Problems - Z Test & T Statistics - One & Two Tailed Tests   2",
        "embedUrl": "https://www.youtube.com/embed/zJ8e_wAWUzE",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Write a one-page summary of hypothesis testing and p-values in your own words, defining null hypothesis, alternative hypothesis, and p-value as you use them.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: null hypothesis; alternative hypothesis; p-value. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Create a table comparing Type I error and Type II error: definition, everyday example, and one way the two can be confused.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: null hypothesis; alternative hypothesis; p-value. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Invent a brief fictional case and explain how significance level and effect size appear in it; do not describe or label any real person.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: null hypothesis; alternative hypothesis; p-value. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Find a headline, advertisement, or social media claim related to hypothesis testing and p-values and write five sentences on what evidence would be needed to trust it.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: null hypothesis; alternative hypothesis; p-value. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Make five flashcards for alpha, statistical power, multiple testing, pre-registration, and confidence interval, each with a definition on one side and a new example on the other.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: null hypothesis; alternative hypothesis; p-value. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> For three fictional results with stated p-values and alpha 0.05, write the decision, both possible errors, and one sentence on practical importance.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: null hypothesis; alternative hypothesis; p-value. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    }
  ],
  "quiz": [
    {
      "q": "In Hypothesis Testing & p-Values, what does “Type I error” mean?",
      "choices": [
        "the magnitude of an effect or difference",
        "failing to reject a false null hypothesis",
        "the threshold for rejecting the null hypothesis",
        "rejecting a true null hypothesis"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Type I error means: rejecting a true null hypothesis"
    },
    {
      "q": "In Hypothesis Testing & p-Values, what does “Type II error” mean?",
      "choices": [
        "the magnitude of an effect or difference",
        "conducting many tests, inflating false-positive risk",
        "the threshold for rejecting the null hypothesis",
        "failing to reject a false null hypothesis"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Type II error means: failing to reject a false null hypothesis"
    },
    {
      "q": "In Hypothesis Testing & p-Values, what does “significance level” mean?",
      "choices": [
        "recording hypotheses and analyses before data collection",
        "conducting many tests, inflating false-positive risk",
        "the threshold for rejecting the null hypothesis",
        "the magnitude of an effect or difference"
      ],
      "answer": 2,
      "explanation": "Correct: (c). significance level means: the threshold for rejecting the null hypothesis"
    },
    {
      "q": "In Hypothesis Testing & p-Values, what does “effect size” mean?",
      "choices": [
        "a range of plausible population values",
        "the magnitude of an effect or difference",
        "recording hypotheses and analyses before data collection",
        "conducting many tests, inflating false-positive risk"
      ],
      "answer": 1,
      "explanation": "Correct: (b). effect size means: the magnitude of an effect or difference"
    },
    {
      "q": "A fictional researcher runs twenty tests and highlights the one that looks promising. Which concept from Hypothesis Testing & p-Values does this best illustrate?",
      "choices": [
        "multiple testing",
        "pre-registration",
        "confidence interval",
        "fail to reject"
      ],
      "answer": 0,
      "explanation": "Correct: (a). This illustrates multiple testing: conducting many tests, inflating false-positive risk"
    },
    {
      "q": "A fictional team posts its study plan publicly before recruiting participants. Which concept from Hypothesis Testing & p-Values does this best illustrate?",
      "choices": [
        "confidence interval",
        "Type I error",
        "fail to reject",
        "pre-registration"
      ],
      "answer": 3,
      "explanation": "Correct: (d). This illustrates pre-registration: recording hypotheses and analyses before data collection"
    },
    {
      "q": "A fictional estimate places the true gain between two and six points. Which concept from Hypothesis Testing & p-Values does this best illustrate?",
      "choices": [
        "confidence interval",
        "Type I error",
        "Type II error",
        "fail to reject"
      ],
      "answer": 0,
      "explanation": "Correct: (a). This illustrates confidence interval: a range of plausible population values"
    },
    {
      "q": "A fictional report states that the data do not rule out no difference. Which concept from Hypothesis Testing & p-Values does this best illustrate?",
      "choices": [
        "Type II error",
        "Type I error",
        "fail to reject",
        "significance level"
      ],
      "answer": 2,
      "explanation": "Correct: (c). This illustrates fail to reject: the decision when evidence is insufficient against the null"
    }
  ],
  "studyGuide": "<h3>Hypothesis Testing & p-Values — Quick Reference</h3>\n<p><strong>Core ideas:</strong> null hypothesis: a statement of no effect or no difference in the population; alternative hypothesis: a statement that an effect or difference exists; p-value: the probability of results at least as extreme if the null were true; alpha: the significance level chosen before testing; statistical power: the probability of detecting an effect that exists</p>\n<p><strong>Self-check:</strong> Define and use these key terms accurately: null hypothesis, alternative hypothesis, and p-value. If you can do that without looking, you have this module.</p>"
};
