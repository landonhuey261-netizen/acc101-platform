// psy102 - Module 6: Normal Distribution & z-Scores
module.exports = {
  "number": 6,
  "slug": "normal-distribution-and-z-scores",
  "title": "Normal Distribution & z-Scores",
  "estTime": "3-4 hours",
  "objectives": [
    "Define and use these key terms accurately: normal distribution, z-score, and standard normal distribution.",
    "Explain the main ideas in the normal curve and standardizing with z-scores in plain language.",
    "Compare empirical rule with raw score and give an everyday example of each.",
    "Apply relative standing and ceiling effect to a short fictional case without labeling any real person.",
    "Evaluate one limit or common misunderstanding connected with the normal distribution and z-scores."
  ],
  "sections": [
    {
      "heading": "The normal curve",
      "html": "<p>The normal distribution is a symmetric, bell-shaped distribution defined by its mean and standard deviation. Many natural and psychological variables approximate it, though none matches perfectly. Its mathematical properties let researchers convert scores to percentiles and probabilities when the approximation is reasonable for the data at hand.</p>\n<p>In a normal distribution, about sixty-eight percent of scores fall within one standard deviation of the mean, about ninety-five percent within two, and about ninety-nine point seven percent within three. These benchmarks help judge whether a score is ordinary or unusual within a specified reference group.</p>"
    },
    {
      "heading": "Standardizing with z-scores",
      "html": "<p>A z-score expresses how many standard deviations a score lies from the mean: subtract the mean, then divide by the standard deviation. Positive z-scores sit above the mean, negative ones below. Standardizing lets researchers compare scores from different scales on a common metric of relative standing.</p>\n<p>With a mean of 50 and a standard deviation of 10, a score of 70 has a z-score of 2, and a score of 35 has a z-score of negative 1.5. The units cancel, leaving pure distance. Always report the original mean and standard deviation beside any z-score.</p>"
    },
    {
      "heading": "Percentiles from z-scores",
      "html": "<p>The standard normal distribution has a mean of zero and a standard deviation of one. Tables or software convert z-scores to proportions and percentiles. A z-score of 1 corresponds roughly to the eighty-fourth percentile, meaning about eighty-four percent of scores fall at or below that point.</p>\n<p>Percentiles describe standing, not raw performance. The same raw score can yield different percentiles in different reference groups. When comparing students across tests, convert each score within its own distribution first. Skipping that step makes harder tests look like weaker students, an unfair and common reporting error.</p>"
    },
    {
      "heading": "When normality fails",
      "html": "<p>Real data can be skewed, bimodal, or heavy-tailed, and normal-based percentiles then mislead. Check shape with graphs before applying z-score probabilities. Transformations or nonparametric summaries may fit better. A z-score can still describe distance from the mean, but percentile claims require the distributional assumption to hold.</p>\n<p>Ceiling effects, where many scores pile at the maximum, also break normality. Easy tests produce this pattern. Researchers should report the pile-up and consider harder measures. Honest analysis names the limitation rather than letting precise-looking percentiles imply accuracy the data cannot support in that situation.</p>"
    },
    {
      "heading": "Using z-scores responsibly",
      "html": "<p>Z-scores support fair comparisons, screening cutoffs, and later inferential procedures. They do not measure worth, effort, or potential. A low z-score signals relative standing in one distribution at one time, and measurement error means nearby scores should not be overinterpreted as meaningful differences between people.</p>\n<p>In labs, show the subtraction and division steps and state whether the standard deviation is a population or sample value. Keep sign discipline: scores below the mean must produce negative z-scores. A quick plausibility check catches most errors before they propagate into percentile or probability statements.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "normal distribution",
      "def": "a symmetric bell-shaped distribution defined by mean and standard deviation"
    },
    {
      "term": "z-score",
      "def": "a score expressed as standard deviations from the mean"
    },
    {
      "term": "standard normal distribution",
      "def": "the normal distribution with mean zero and standard deviation one"
    },
    {
      "term": "percentile",
      "def": "the percentage of scores at or below a given value"
    },
    {
      "term": "standardization",
      "def": "converting scores to a common scale using mean and standard deviation"
    }
  ],
  "video": {
    "title": "Intro to Standard Z-Score & Normal Distribution in Statistics",
    "embedUrl": "https://www.youtube.com/embed/OavI_GiQUtI",
    "note": "Watch for the core ideas of this module in plain language, then connect each example back to the terms and cases in the reading.",
    "more": [
      {
        "title": "Z-Scores, Standardization, and the Standard Normal Distribution (5.3)",
        "embedUrl": "https://www.youtube.com/embed/2tuBREK_mgE",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "Statistics Lecture 6.3: The Standard Normal Distribution.  Using z-score, Standard Score",
        "embedUrl": "https://www.youtube.com/embed/-Lj6SvaVGr4",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "Normal Distribution: Calculating Probabilities/Areas (z-table)",
        "embedUrl": "https://www.youtube.com/embed/p_KApjpyBHE",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Write a one-page summary of the normal distribution and z-scores in your own words, defining normal distribution, z-score, and standard normal distribution as you use them.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: normal distribution; z-score; standard normal distribution. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Create a table comparing empirical rule and raw score: definition, everyday example, and one way the two can be confused.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: normal distribution; z-score; standard normal distribution. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Invent a brief fictional case and explain how relative standing and ceiling effect appear in it; do not describe or label any real person.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: normal distribution; z-score; standard normal distribution. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Find a headline, advertisement, or social media claim related to the normal distribution and z-scores and write five sentences on what evidence would be needed to trust it.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: normal distribution; z-score; standard normal distribution. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Make five flashcards for percentile, standardization, floor effect, tail, and area under the curve, each with a definition on one side and a new example on the other.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: normal distribution; z-score; standard normal distribution. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Convert five fictional scores to z-scores using a stated mean and standard deviation, then explain in one sentence what each z-score does and does not mean.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: normal distribution; z-score; standard normal distribution. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    }
  ],
  "quiz": [
    {
      "q": "In Normal Distribution & z-Scores, what does “empirical rule” mean?",
      "choices": [
        "a pile-up of scores at the maximum possible value",
        "the original observed score before conversion",
        "a score's position compared with a reference group",
        "the approximate percentages within one, two, and three standard deviations"
      ],
      "answer": 3,
      "explanation": "Correct: (d). empirical rule means: the approximate percentages within one, two, and three standard deviations"
    },
    {
      "q": "In Normal Distribution & z-Scores, what does “raw score” mean?",
      "choices": [
        "a score's position compared with a reference group",
        "a pile-up of scores at the maximum possible value",
        "a pile-up of scores at the minimum possible value",
        "the original observed score before conversion"
      ],
      "answer": 3,
      "explanation": "Correct: (d). raw score means: the original observed score before conversion"
    },
    {
      "q": "In Normal Distribution & z-Scores, what does “relative standing” mean?",
      "choices": [
        "the thin end of a distribution far from the center",
        "a pile-up of scores at the minimum possible value",
        "a score's position compared with a reference group",
        "a pile-up of scores at the maximum possible value"
      ],
      "answer": 2,
      "explanation": "Correct: (c). relative standing means: a score's position compared with a reference group"
    },
    {
      "q": "In Normal Distribution & z-Scores, what does “ceiling effect” mean?",
      "choices": [
        "a pile-up of scores at the minimum possible value",
        "the thin end of a distribution far from the center",
        "the proportion of scores in a region of a distribution",
        "a pile-up of scores at the maximum possible value"
      ],
      "answer": 3,
      "explanation": "Correct: (d). ceiling effect means: a pile-up of scores at the maximum possible value"
    },
    {
      "q": "Fictional beginners all score near zero on an advanced placement test. Which concept from Normal Distribution & z-Scores does this best illustrate?",
      "choices": [
        "tail",
        "floor effect",
        "reference group",
        "area under the curve"
      ],
      "answer": 1,
      "explanation": "Correct: (b). This illustrates floor effect: a pile-up of scores at the minimum possible value"
    },
    {
      "q": "Fictional extreme scores appear in the far right end of the curve. Which concept from Normal Distribution & z-Scores does this best illustrate?",
      "choices": [
        "area under the curve",
        "tail",
        "reference group",
        "empirical rule"
      ],
      "answer": 1,
      "explanation": "Correct: (b). This illustrates tail: the thin end of a distribution far from the center"
    },
    {
      "q": "Shading part of a fictional curve shows the share of students above a cutoff. Which concept from Normal Distribution & z-Scores does this best illustrate?",
      "choices": [
        "empirical rule",
        "raw score",
        "reference group",
        "area under the curve"
      ],
      "answer": 3,
      "explanation": "Correct: (d). This illustrates area under the curve: the proportion of scores in a region of a distribution"
    },
    {
      "q": "A fictional percentile compares one student with all students in the same grade. Which concept from Normal Distribution & z-Scores does this best illustrate?",
      "choices": [
        "empirical rule",
        "raw score",
        "relative standing",
        "reference group"
      ],
      "answer": 3,
      "explanation": "Correct: (d). This illustrates reference group: the group against which a score is compared"
    }
  ],
  "studyGuide": "<h3>Normal Distribution & z-Scores — Quick Reference</h3>\n<p><strong>Core ideas:</strong> normal distribution: a symmetric bell-shaped distribution defined by mean and standard deviation; z-score: a score expressed as standard deviations from the mean; standard normal distribution: the normal distribution with mean zero and standard deviation one; percentile: the percentage of scores at or below a given value; standardization: converting scores to a common scale using mean and standard deviation</p>\n<p><strong>Self-check:</strong> Define and use these key terms accurately: normal distribution, z-score, and standard normal distribution. If you can do that without looking, you have this module.</p>"
};
