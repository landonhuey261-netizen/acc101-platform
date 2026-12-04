// cmp113 - Module 9: Statistics Basics I: Averages, Spread & Outliers
module.exports = {
  "number": 9,
  "slug": "statistics-basics-1",
  "title": "Statistics Basics I: Averages, Spread & Outliers",
  "estTime": "3–4 hours",
  "objectives": [
    "Calculate and interpret the mean, median, and mode.",
    "Explain when the median describes a typical value better than the mean.",
    "Describe spread using range and a plain idea of standard deviation.",
    "Identify outliers and decide whether they are errors or real extremes.",
    "Explain why an average alone can mislead."
  ],
  "sections": [
    {
      "heading": "Three Averages: Mean, Median, Mode",
      "html": "<p>The mean adds all values and divides by how many there are. The median is the middle value when data is sorted. The mode is the most common value. Each answers “what is typical?” differently: the mean uses every value, the median resists extremes, and the mode suits categories. Knowing all three lets you pick the one that tells the truth about your data.</p>\n<p><strong>Mean.</strong> The average found by adding all values and dividing by how many there are. </p>\n<p><strong>Median.</strong> The middle value of sorted data, with half the values below it and half above. </p>\n<p><strong>Mode.</strong> The value that appears most often in a dataset. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Mean uses everything, median resists extremes, mode counts categories. Pick by the data, not by habit.</div></p>\n"
    },
    {
      "heading": "When the Mean Misleads",
      "html": "<p>One extreme value drags the mean toward it. Nine people earning 30,000 and one earning 930,000 have a mean income of 120,000 — a figure nobody in the group actually earns. The median, 30,000, describes the typical person honestly. Whenever data is skewed by extremes, report the median beside the mean, or the mean alone will mislead.</p>\n<p><strong>Range.</strong> The difference between the largest and smallest values in a dataset. </p>\n<p><strong>Standard deviation.</strong> A measure of spread giving the typical distance of values from their mean. </p>\n<p><strong>Outlier.</strong> A value far from the rest of the data, which may be an error or a genuine extreme. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Skewed data needs the median. A mean dragged by one extreme describes nobody.</div></p>\n"
    },
    {
      "heading": "Spread: How Far Values Scatter",
      "html": "<p>Two groups can share a mean and behave completely differently: one tightly clustered, one scattered wide. The range — largest minus smallest — gives a quick sense of spread. Standard deviation measures the typical distance from the mean: small means values huddle near the average, large means they scatter. Spread is half the story every average hides.</p>\n<p><strong>Skew.</strong> An imbalance in data where a few extreme values pull the mean away from the typical value. </p>\n<p><strong>Distribution.</strong> The pattern of how values are spread out, such as clustered, even, or skewed. </p>\n<p><strong>Typical value.</strong> A single number chosen to represent the centre of data, such as the median. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> An average without spread is half a story. Always ask how far values scatter around it.</div></p>\n"
    },
    {
      "heading": "Outliers: Errors or Real Extremes?",
      "html": "<p>An outlier is a value far from the rest. It might be a typing error (a price of 9999 among prices under 100), a genuine extreme (a bulk order), or the most interesting case in the data. The rule is investigate, never silently delete: check the source, decide with evidence, and record what you did. Deleting real extremes to make averages prettier is falsifying data.</p>\n<p><strong>Quartile.</strong> One of the values dividing sorted data into four equal parts; the middle quartile is the median. </p>\n<p><strong>Interquartile range.</strong> The spread of the middle half of sorted data, from the first to the third quartile. </p>\n<p><strong>Variance.</strong> The average of the squared distances from the mean; its square root is the standard deviation. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Investigate outliers; never delete them quietly. An extreme value is a question, not an inconvenience.</div></p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p>You can now compute the three averages, describe spread, and handle outliers honestly. Common mistakes: reporting only the mean for skewed data, deleting outliers without checking, and comparing groups by averages while ignoring spread. The honest habit is to report a typical value and a spread together — “median 30,000, most values between 25,000 and 40,000” beats any single number.</p>\n<p><strong>Robust.</strong> Describing a measure, like the median, that extreme values barely change. </p>\n<p><strong>Centre.</strong> Where data values cluster, described by the mean, median, or mode. </p>\n<p><strong>Spread.</strong> How far data values scatter around the centre, described by range or standard deviation. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Typical value plus spread, reported together. That pairing is honest statistics in miniature.</div></p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Mean",
      "def": "The average found by adding all values and dividing by how many there are."
    },
    {
      "term": "Median",
      "def": "The middle value of sorted data, with half the values below it and half above."
    },
    {
      "term": "Mode",
      "def": "The value that appears most often in a dataset."
    },
    {
      "term": "Range",
      "def": "The difference between the largest and smallest values in a dataset."
    },
    {
      "term": "Standard deviation",
      "def": "A measure of spread giving the typical distance of values from their mean."
    },
    {
      "term": "Outlier",
      "def": "A value far from the rest of the data, which may be an error or a genuine extreme."
    },
    {
      "term": "Skew",
      "def": "An imbalance in data where a few extreme values pull the mean away from the typical value."
    },
    {
      "term": "Distribution",
      "def": "The pattern of how values are spread out, such as clustered, even, or skewed."
    },
    {
      "term": "Typical value",
      "def": "A single number chosen to represent the centre of data, such as the median."
    },
    {
      "term": "Quartile",
      "def": "One of the values dividing sorted data into four equal parts; the middle quartile is the median."
    },
    {
      "term": "Interquartile range",
      "def": "The spread of the middle half of sorted data, from the first to the third quartile."
    },
    {
      "term": "Variance",
      "def": "The average of the squared distances from the mean; its square root is the standard deviation."
    },
    {
      "term": "Robust",
      "def": "Describing a measure, like the median, that extreme values barely change."
    },
    {
      "term": "Centre",
      "def": "Where data values cluster, described by the mean, median, or mode."
    },
    {
      "term": "Spread",
      "def": "How far data values scatter around the centre, described by range or standard deviation."
    }
  ],
  "video": {
    "title": "Mean, Median, and Mode: Measures of Central Tendency: Crash Course Statistics #3",
    "embedUrl": "https://www.youtube.com/embed/kn83BA7cRNM",
    "note": "Mean, median, and mode from Crash Course Statistics. Watch for the examples where the mean misleads.",
    "more": [
      {
        "title": "Statistics intro: Mean, median, and mode | Data and statistics | 6th grade | Khan Academy",
        "url": "https://www.youtube.com/watch?v=h8EYEJ32oQ8"
      },
      {
        "title": "Finding mean, median, and mode | Descriptive statistics | Probability and Statistics | Khan Academy",
        "url": "https://www.youtube.com/watch?v=k3aKKasOmIw"
      },
      {
        "title": "Statistics: The average | Descriptive statistics | Probability and Statistics | Khan Academy",
        "url": "https://www.youtube.com/watch?v=uhxtUt_-GyM"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In your own words, explain what “Mean” means and why it matters in this module. Use one example from the module.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Mean — The average found by adding all values and dividing by how many there are. Step 2: It matters because it supports this objective: Calculate and interpret the mean, median, and mode. Step 3: A good answer names the term correctly, explains it in plain words, and gives one real example from the module sections.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Compare “Median” and “Mode”. How are they different, and when would you use each one?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Median — The middle value of sorted data, with half the values below it and half above. Step 2: Mode — The value that appears most often in a dataset. Step 3: A good answer states both definitions accurately and gives one situation where each one is the right choice.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Daily sales for seven days are 40, 42, 38, 41, 39, 40, 280. Find the mean and the median. Which better describes a typical day, and why?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Total = 40+42+38+41+39+40+280 = 520; mean = 520 ÷ 7 ≈ 74.3. Step 2: Sorted: 38, 39, 40, 40, 41, 42, 280; median = 40. Step 3: The median better describes a typical day because one extreme day (280) drags the mean far above every normal day.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A classmate says they do not understand this module's main idea: “Explain when the median describes a typical value better than the mean.” Explain it to them in three short sentences, in plain words.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Start with the plain idea — Explain when the median describes a typical value better than the mean. Step 2: Give one concrete example from the module sections. Step 3: End with what the classmate should be able to do or spot after learning it. A good answer uses no jargon without explaining it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Write a short scenario (3–4 sentences) in which someone gets “Outlier” wrong, and explain what the correct understanding or action would be.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: The scenario shows the mistake clearly. Step 2: The correct view is: Outlier — A value far from the rest of the data, which may be an error or a genuine extreme. Step 3: The fix follows from that definition and from the module's accuracy and safety rules. A good answer names the mistake, the correct fact, and the correct action.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> What is the single most important accuracy or safety point in this module, and what could go wrong if someone ignores it?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Name the point — it comes from this module's objectives: Explain why an average alone can mislead. Step 2: Explain why it matters in plain words. Step 3: Describe one realistic consequence of ignoring it, and the correct habit instead. A good answer is specific to this module, not a general statement about being careful.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does the term “Mean” mean?",
      "choices": [
        "The average found by adding all values and dividing by how many there are.",
        "A single number chosen to represent the centre of data, such as the median.",
        "The difference between the largest and smallest values in a dataset.",
        "The value that appears most often in a dataset."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Mean means: The average found by adding all values and dividing by how many there are. (b) is the definition of Typical value, not of Mean. (c) is the definition of Range, not of Mean. (d) is the definition of Mode, not of Mean."
    },
    {
      "q": "Which term means: A measure of spread giving the typical distance of values from their mean.",
      "choices": [
        "Robust",
        "Median",
        "Standard deviation",
        "Distribution"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Standard deviation is the term for: A measure of spread giving the typical distance of values from their mean. (a) Robust means Describing a measure, like the median, that extreme values barely change. (b) Median means The middle value of sorted data, with half the values below it and half above. (d) Distribution means The pattern of how values are spread out, such as clustered, even, or skewed."
    },
    {
      "q": "Which of the following is TRUE about Typical value?",
      "choices": [
        "Where data values cluster, described by the mean, median, or mode.",
        "A single number chosen to represent the centre of data, such as the median.",
        "How far data values scatter around the centre, described by range or standard deviation.",
        "Describing a measure, like the median, that extreme values barely change."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Typical value: A single number chosen to represent the centre of data, such as the median. (a) describes Centre, not Typical value. (c) describes Spread, not Typical value. (d) describes Robust, not Typical value."
    },
    {
      "q": "Which term means: The value that appears most often in a dataset.",
      "choices": [
        "Median",
        "Spread",
        "Distribution",
        "Mode"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Mode is the term for: The value that appears most often in a dataset. (a) Median means The middle value of sorted data, with half the values below it and half above. (b) Spread means How far data values scatter around the centre, described by range or standard deviation. (c) Distribution means The pattern of how values are spread out, such as clustered, even, or skewed."
    },
    {
      "q": "What does the term “Variance” mean?",
      "choices": [
        "Where data values cluster, described by the mean, median, or mode.",
        "The middle value of sorted data, with half the values below it and half above.",
        "The average of the squared distances from the mean; its square root is the standard deviation.",
        "Describing a measure, like the median, that extreme values barely change."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Variance means: The average of the squared distances from the mean; its square root is the standard deviation. (a) is the definition of Centre, not of Variance. (b) is the definition of Median, not of Variance. (d) is the definition of Robust, not of Variance."
    },
    {
      "q": "Which of the following is TRUE about Skew?",
      "choices": [
        "An imbalance in data where a few extreme values pull the mean away from the typical value.",
        "The spread of the middle half of sorted data, from the first to the third quartile.",
        "The pattern of how values are spread out, such as clustered, even, or skewed.",
        "A value far from the rest of the data, which may be an error or a genuine extreme."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Skew: An imbalance in data where a few extreme values pull the mean away from the typical value. (b) describes Interquartile range, not Skew. (c) describes Distribution, not Skew. (d) describes Outlier, not Skew."
    },
    {
      "q": "A town’s mean income is 120,000 but the median is 35,000. What does this tell you?",
      "choices": [
        "Most people earn about 120,000",
        "The data must be wrong",
        "The median is always the larger number",
        "A few very high incomes pull the mean up; the typical income is nearer 35,000"
      ],
      "answer": 3,
      "explanation": "Correct: (d). A mean far above the median signals skew from high extremes. (a) is wrong: the mean describes nobody when data is skewed. (b) is wrong: skew is a real pattern, not an error. (c) is wrong: either can be larger depending on the skew direction."
    },
    {
      "q": "A price column contains one value of 9,999 among prices under 100. What is the correct first action?",
      "choices": [
        "Delete the row immediately",
        "Investigate the value against its source before deciding",
        "Replace it with the average",
        "Ignore it and report the mean"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Outliers are investigated first: it may be a typo or a real bulk order. (a) is wrong: deleting without checking can erase real data. (c) is wrong: inventing a replacement falsifies the record. (d) is wrong: the mean would be badly distorted by the extreme."
    }
  ],
  "studyGuide": "\n<h3>Module 9 — Statistics Basics I: Averages, Spread & Outliers: Quick Reference</h3>\n<p><strong>Core idea:</strong> Calculate and interpret the mean, median, and mode.</p>\n<p><strong>Key terms:</strong> Mean · Median · Mode · Range · Standard deviation · Outlier · Skew · Distribution.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Calculate and interpret the mean, median, and mode.</li>\n<li>Explain when the median describes a typical value better than the mean.</li>\n<li>Describe spread using range and a plain idea of standard deviation.</li>\n</ul>\n<p><strong>Watch out:</strong> Report a typical value and a spread together — never an average alone.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
