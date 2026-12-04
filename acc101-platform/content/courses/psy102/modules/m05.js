// psy102 - Module 5: Variability: Range, Variance & Standard Deviation
module.exports = {
  "number": 5,
  "slug": "variability-range-variance-and-standard-deviation",
  "title": "Variability: Range, Variance & Standard Deviation",
  "estTime": "3-4 hours",
  "objectives": [
    "Define and use these key terms accurately: range, variance, and standard deviation.",
    "Explain the main ideas in why spread matters and range and interquartile range in plain language.",
    "Compare population variance with sample variance and give an everyday example of each.",
    "Apply degrees of freedom and outlier to a short fictional case without labeling any real person.",
    "Evaluate one limit or common misunderstanding connected with measures of variability."
  ],
  "sections": [
    {
      "heading": "Why spread matters",
      "html": "<p>Two distributions can share a mean yet differ sharply in consistency. Variability measures describe how far scores spread around the center. Teachers, clinicians, and researchers need spread to judge reliability, risk, and whether an average represents most cases or merely balances extremes that cancel each other out.</p>\n<p>Consider fictional quiz scores clustered between 78 and 82 versus scores spread from 40 to 100. Both might average near 80, but instruction should differ. Spread also feeds standard errors and effect sizes later, so mastering it now prevents confusion when inferential statistics build on these foundations.</p>"
    },
    {
      "heading": "Range and interquartile range",
      "html": "<p>The range is the highest score minus the lowest score. It is simple but depends entirely on two extreme values, so one outlier can inflate it dramatically. The interquartile range covers the middle fifty percent of scores and resists outliers, pairing naturally with the median for skewed data.</p>\n<p>Report the range with the actual minimum and maximum so readers see what drives it. For small samples, the range is unstable and grows as more cases are added. Comparing ranges across unequal sample sizes is therefore unfair unless the limitation is stated clearly in the report.</p>"
    },
    {
      "heading": "Variance step by step",
      "html": "<p>Variance summarizes squared distances from the mean. For a population, add the squared deviations and divide by the number of scores. For a sample estimating population variance, divide by the count minus one, which corrects the tendency of samples to underestimate population spread. State which version you computed.</p>\n<p>Squaring deviations makes all contributions positive and weights large distances heavily. The resulting units are squared, which are hard to interpret directly. That is why variance is often reported alongside the standard deviation. Careful lab work shows each deviation and its square so arithmetic errors can be traced.</p>"
    },
    {
      "heading": "Standard deviation",
      "html": "<p>The standard deviation is the square root of the variance, returning spread to the original units of measurement. In roughly normal distributions, about sixty-eight percent of scores fall within one standard deviation of the mean. Larger standard deviations mean scores are more dispersed and averages are less representative.</p>\n<p>For population scores 2, 4, 4, 4, 5, 5, 7, and 9, the mean is 5 and the population standard deviation is 2. Always label population or sample versions in your work. Mixing them silently changes results and can flip later test decisions in borderline cases.</p>"
    },
    {
      "heading": "Choosing and reporting spread",
      "html": "<p>Pair the mean with the standard deviation for roughly symmetric data, and the median with the interquartile range for skewed data. Report sample size, units, and any outlier handling. A spread measure without context invites misreading, especially when scores come from different scales or different populations being compared.</p>\n<p>Check calculations by asking whether the standard deviation is plausible relative to the range. A standard deviation larger than the range signals an arithmetic error. Such sanity checks catch mistakes before submission. In labs, show deviations in a table; the table is both a calculation aid and an audit trail.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "range",
      "def": "the highest score minus the lowest score"
    },
    {
      "term": "variance",
      "def": "the average squared distance of scores from the mean"
    },
    {
      "term": "standard deviation",
      "def": "the square root of the variance, in original units"
    },
    {
      "term": "interquartile range",
      "def": "the spread of the middle fifty percent of scores"
    },
    {
      "term": "deviation",
      "def": "a score minus the mean"
    }
  ],
  "video": {
    "title": "Variance and standard deviation of a discrete random variable | AP Statistics | Khan Academy",
    "embedUrl": "https://www.youtube.com/embed/2egl_5c8i-g",
    "note": "Watch for the core ideas of this module in plain language, then connect each example back to the terms and cases in the reading.",
    "more": [
      {
        "title": "Calculating the Mean, Variance and Standard Deviation, Clearly Explained!!!",
        "embedUrl": "https://www.youtube.com/embed/SzZ6GpcfoQY",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "Statistics: Standard deviation | Descriptive statistics | Probability and Statistics | Khan Academy",
        "embedUrl": "https://www.youtube.com/embed/HvDqbzu0i0E",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "What is Variance in Statistics?  Learn the Variance Formula and Calculating Statistical Variance!",
        "embedUrl": "https://www.youtube.com/embed/sOb9b_AtwDg",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Write a one-page summary of measures of variability in your own words, defining range, variance, and standard deviation as you use them.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: range; variance; standard deviation. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Create a table comparing population variance and sample variance: definition, everyday example, and one way the two can be confused.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: range; variance; standard deviation. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Invent a brief fictional case and explain how degrees of freedom and outlier appear in it; do not describe or label any real person.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: range; variance; standard deviation. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Find a headline, advertisement, or social media claim related to measures of variability and write five sentences on what evidence would be needed to trust it.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: range; variance; standard deviation. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Make five flashcards for interquartile range, deviation, dispersion, squared deviation, and consistency, each with a definition on one side and a new example on the other.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: range; variance; standard deviation. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Compute the range, variance, and standard deviation by hand for an eight-score fictional set, showing a deviation table and labeling population or sample.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: range; variance; standard deviation. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    }
  ],
  "quiz": [
    {
      "q": "In Variability: Range, Variance & Standard Deviation, what does “population variance” mean?",
      "choices": [
        "the number of values free to vary in a calculation",
        "variance computed by dividing squared deviations by the population count",
        "variance computed by dividing squared deviations by the count minus one",
        "an extreme value far from most scores"
      ],
      "answer": 1,
      "explanation": "Correct: (b). population variance means: variance computed by dividing squared deviations by the population count"
    },
    {
      "q": "In Variability: Range, Variance & Standard Deviation, what does “sample variance” mean?",
      "choices": [
        "variance computed by dividing squared deviations by the count minus one",
        "the number of values free to vary in a calculation",
        "an extreme value far from most scores",
        "the spread of scores in a distribution"
      ],
      "answer": 0,
      "explanation": "Correct: (a). sample variance means: variance computed by dividing squared deviations by the count minus one"
    },
    {
      "q": "In Variability: Range, Variance & Standard Deviation, what does “degrees of freedom” mean?",
      "choices": [
        "the number of values free to vary in a calculation",
        "the spread of scores in a distribution",
        "an extreme value far from most scores",
        "a deviation multiplied by itself"
      ],
      "answer": 0,
      "explanation": "Correct: (a). degrees of freedom means: the number of values free to vary in a calculation"
    },
    {
      "q": "In Variability: Range, Variance & Standard Deviation, what does “outlier” mean?",
      "choices": [
        "an extreme value far from most scores",
        "the degree to which scores cluster tightly",
        "a deviation multiplied by itself",
        "the spread of scores in a distribution"
      ],
      "answer": 0,
      "explanation": "Correct: (a). outlier means: an extreme value far from most scores"
    },
    {
      "q": "Fictional finishing times spread widely across a marathon field. Which concept from Variability: Range, Variance & Standard Deviation does this best illustrate?",
      "choices": [
        "squared deviation",
        "dispersion",
        "consistency",
        "quartile"
      ],
      "answer": 1,
      "explanation": "Correct: (b). This illustrates dispersion: the spread of scores in a distribution"
    },
    {
      "q": "A fictional score three points above the mean contributes nine to the sum. Which concept from Variability: Range, Variance & Standard Deviation does this best illustrate?",
      "choices": [
        "consistency",
        "population variance",
        "squared deviation",
        "quartile"
      ],
      "answer": 2,
      "explanation": "Correct: (c). This illustrates squared deviation: a deviation multiplied by itself"
    },
    {
      "q": "A fictional archer's arrows land in a tight group near the target center. Which concept from Variability: Range, Variance & Standard Deviation does this best illustrate?",
      "choices": [
        "quartile",
        "consistency",
        "sample variance",
        "population variance"
      ],
      "answer": 1,
      "explanation": "Correct: (b). This illustrates consistency: the degree to which scores cluster tightly"
    },
    {
      "q": "A fictional report lists the score below which one quarter of students fall. Which concept from Variability: Range, Variance & Standard Deviation does this best illustrate?",
      "choices": [
        "population variance",
        "sample variance",
        "quartile",
        "degrees of freedom"
      ],
      "answer": 2,
      "explanation": "Correct: (c). This illustrates quartile: a value dividing ordered scores into quarters"
    }
  ],
  "studyGuide": "<h3>Variability: Range, Variance & Standard Deviation — Quick Reference</h3>\n<p><strong>Core ideas:</strong> range: the highest score minus the lowest score; variance: the average squared distance of scores from the mean; standard deviation: the square root of the variance, in original units; interquartile range: the spread of the middle fifty percent of scores; deviation: a score minus the mean</p>\n<p><strong>Self-check:</strong> Define and use these key terms accurately: range, variance, and standard deviation. If you can do that without looking, you have this module.</p>"
};
