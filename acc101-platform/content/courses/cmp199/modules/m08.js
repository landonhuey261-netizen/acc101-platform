// cmp199 - Module 8: Data Analysis Review: Pivots, Charts & Statistics
module.exports = {
  "number": 8,
  "slug": "data-review-pivots-charts-stats",
  "title": "Data Analysis Review: Pivots, Charts & Statistics",
  "estTime": "3–4 hours",
  "objectives": [
    "Build and verify pivot summaries: refresh, range, grand total.",
    "Choose chart types by question and spot truncated axes.",
    "Compute mean, median, and spread and choose the honest typical value.",
    "Handle outliers by investigation, not deletion.",
    "Judge samples, correlation claims, and misleading percentages."
  ],
  "sections": [
    {
      "heading": "Pivots Under Examination",
      "html": "<p>Pivot questions test three habits: refresh after source edits, confirm the source range covers all rows, and check the grand total against a plain SUM. They also test measure choice — sum, count, and average tell different stories, and the honest answer names the measure. A pivot that disagrees with its source sum is missing rows until proven otherwise.</p>\n<p><strong>Pivot table.</strong> A spreadsheet tool that groups records by category and summarises a value for each group, without formulas. </p>\n<p><strong>Grouping.</strong> Collecting records that share a category value, such as all sales in one region, so they can be summarised together. </p>\n<p><strong>Grand total.</strong> The overall total across all groups in a pivot table, used to check the pivot against the source data. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Refresh, range, grand-total check. Name the measure — sum, count, or average.</div></p>\n"
    },
    {
      "heading": "Charts Under Examination",
      "html": "<p>Chart questions test type choice (bars compare, lines trend, scatter relates) and honesty checks (bar axes start at zero, titles state messages, units and sources are named). The truncated-axis calculation appears often: visible lengths from a cut axis exaggerate differences. Compute the true ratio before believing any dramatic chart.</p>\n<p><strong>Value field.</strong> The field placed in a pivot’s values area, whose numbers are summed, counted, or averaged per group. </p>\n<p><strong>Row field.</strong> The field placed in a pivot’s rows area, defining the main groups down the side of the summary. </p>\n<p><strong>Bar chart.</strong> A chart that compares amounts across categories using rectangles whose lengths represent values. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Type by question, bars from zero, true ratios computed. Dramatic charts get checked, not believed.</div></p>\n"
    },
    {
      "heading": "Statistics Under Examination",
      "html": "<p>Mean, median, mode; spread by range and standard deviation; outliers investigated, never silently deleted. Skewed data needs the median. Sampling questions ask who is missing; correlation questions ask for the third factor; percentage questions ask for the base. These five reflexes answer most statistics scenarios.</p>\n<p><strong>Line chart.</strong> A chart that shows how a value changes over time by connecting points with a line. </p>\n<p><strong>Scatter plot.</strong> A chart that plots pairs of numbers as points to show how two variables relate. </p>\n<p><strong>Pie chart.</strong> A circular chart showing shares of a whole as slices; readable only with a few categories. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Median for skew, investigate outliers, ask who is missing, hunt the third factor, demand the base.</div></p>\n"
    },
    {
      "heading": "Computed Review",
      "html": "<p>Expect median-versus-mean calculations, pivot averages, and truncated-axis ratios. Work sorted lists carefully for medians, divide totals by counts for averages, and compare visible lengths with true values for axis tricks. Each computed question rewards the same discipline: steps written, magnitudes checked.</p>\n<p><strong>Axis.</strong> A reference line on a chart, horizontal or vertical, against which values are measured. </p>\n<p><strong>Mean.</strong> The average found by adding all values and dividing by how many there are. </p>\n<p><strong>Median.</strong> The middle value of sorted data, with half the values below it and half above. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Sort for medians, divide for averages, compare ratios for axes. Steps written, magnitudes checked.</div></p>\n"
    },
    {
      "heading": "Module Recap and Exam Tactics",
      "html": "<p>This review covers cmp113 Modules 5–10. Statistics scenarios reward scepticism: the impressive number usually hides a small base, a biased sample, or a cut axis. Answer the question the data can support, not the headline someone wants.</p>\n<p><strong>Mode.</strong> The value that appears most often in a dataset. </p>\n<p><strong>Range.</strong> The difference between the largest and smallest values in a dataset. </p>\n<p><strong>Standard deviation.</strong> A measure of spread giving the typical distance of values from their mean. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Scepticism is a statistics skill. Size every claim to its evidence.</div></p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Pivot table",
      "def": "A spreadsheet tool that groups records by category and summarises a value for each group, without formulas."
    },
    {
      "term": "Grouping",
      "def": "Collecting records that share a category value, such as all sales in one region, so they can be summarised together."
    },
    {
      "term": "Grand total",
      "def": "The overall total across all groups in a pivot table, used to check the pivot against the source data."
    },
    {
      "term": "Value field",
      "def": "The field placed in a pivot’s values area, whose numbers are summed, counted, or averaged per group."
    },
    {
      "term": "Row field",
      "def": "The field placed in a pivot’s rows area, defining the main groups down the side of the summary."
    },
    {
      "term": "Bar chart",
      "def": "A chart that compares amounts across categories using rectangles whose lengths represent values."
    },
    {
      "term": "Line chart",
      "def": "A chart that shows how a value changes over time by connecting points with a line."
    },
    {
      "term": "Scatter plot",
      "def": "A chart that plots pairs of numbers as points to show how two variables relate."
    },
    {
      "term": "Pie chart",
      "def": "A circular chart showing shares of a whole as slices; readable only with a few categories."
    },
    {
      "term": "Axis",
      "def": "A reference line on a chart, horizontal or vertical, against which values are measured."
    },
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
    }
  ],
  "video": {
    "title": "How to Analyze Your Data with Excel's Pivot Tables (101-Level Beginner Tutorial & Practice File)",
    "embedUrl": "https://www.youtube.com/embed/Zn_HTOFPrPA",
    "note": "Pivot and statistics reviews. Recompute every example; the exam will ask you to.",
    "more": [
      {
        "title": "Pivot Table Excel Tutorial",
        "url": "https://www.youtube.com/watch?v=m0wI61ahfLc"
      },
      {
        "title": "Mean, Median, and Mode: Measures of Central Tendency: Crash Course Statistics #3",
        "url": "https://www.youtube.com/watch?v=kn83BA7cRNM"
      },
      {
        "title": "How to spot a misleading graph - Lea Gaslowitz",
        "url": "https://www.youtube.com/watch?v=E91bGT9BjYk"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In your own words, explain what “Pivot table” means and why it matters in this module. Use one example from the module.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Pivot table — A spreadsheet tool that groups records by category and summarises a value for each group, without formulas. Step 2: It matters because it supports this objective: Build and verify pivot summaries: refresh, range, grand total. Step 3: A good answer names the term correctly, explains it in plain words, and gives one real example from the module sections.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Compare “Grouping” and “Grand total”. How are they different, and when would you use each one?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Grouping — Collecting records that share a category value, such as all sales in one region, so they can be summarised together. Step 2: Grand total — The overall total across all groups in a pivot table, used to check the pivot against the source data. Step 3: A good answer states both definitions accurately and gives one situation where each one is the right choice.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Sales: 30, 32, 31, 33, 29, 30, 210. Find the median and the mean (rounded). Which describes a typical day?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Sorted: 29, 30, 30, 31, 32, 33, 210; median = 31. Step 2: Total = 395; mean = 395 ÷ 7 ≈ 56. Step 3: The median (31) describes a typical day; the 210 outlier drags the mean to 56.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A classmate says they do not understand this module's main idea: “Choose chart types by question and spot truncated axes.” Explain it to them in three short sentences, in plain words.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Start with the plain idea — Choose chart types by question and spot truncated axes. Step 2: Give one concrete example from the module sections. Step 3: End with what the classmate should be able to do or spot after learning it. A good answer uses no jargon without explaining it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Write a short scenario (3–4 sentences) in which someone gets “Bar chart” wrong, and explain what the correct understanding or action would be.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: The scenario shows the mistake clearly. Step 2: The correct view is: Bar chart — A chart that compares amounts across categories using rectangles whose lengths represent values. Step 3: The fix follows from that definition and from the module's accuracy and safety rules. A good answer names the mistake, the correct fact, and the correct action.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> What is the single most important accuracy or safety point in this module, and what could go wrong if someone ignores it?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Name the point — it comes from this module's objectives: Judge samples, correlation claims, and misleading percentages. Step 2: Explain why it matters in plain words. Step 3: Describe one realistic consequence of ignoring it, and the correct habit instead. A good answer is specific to this module, not a general statement about being careful.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Capstone review: what does the term “Pivot table” mean?",
      "choices": [
        "A spreadsheet tool that groups records by category and summarises a value for each group, without formulas.",
        "A chart that shows how a value changes over time by connecting points with a line.",
        "The overall total across all groups in a pivot table, used to check the pivot against the source data.",
        "The value that appears most often in a dataset."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Pivot table means: A spreadsheet tool that groups records by category and summarises a value for each group, without formulas. (b) is the definition of Line chart, not of Pivot table. (c) is the definition of Grand total, not of Pivot table. (d) is the definition of Mode, not of Pivot table."
    },
    {
      "q": "Capstone review: which term means: The field placed in a pivot’s rows area, defining the main groups down the side of the summary.",
      "choices": [
        "Bar chart",
        "Grand total",
        "Line chart",
        "Row field"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Row field is the term for: The field placed in a pivot’s rows area, defining the main groups down the side of the summary. (a) Bar chart means A chart that compares amounts across categories using rectangles whose lengths represent values. (b) Grand total means The overall total across all groups in a pivot table, used to check the pivot against the source data. (c) Line chart means A chart that shows how a value changes over time by connecting points with a line."
    },
    {
      "q": "Which of the following is TRUE about Pie chart?",
      "choices": [
        "A reference line on a chart, horizontal or vertical, against which values are measured.",
        "A circular chart showing shares of a whole as slices; readable only with a few categories.",
        "The field placed in a pivot’s rows area, defining the main groups down the side of the summary.",
        "The middle value of sorted data, with half the values below it and half above."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Pie chart: A circular chart showing shares of a whole as slices; readable only with a few categories. (a) describes Axis, not Pie chart. (c) describes Row field, not Pie chart. (d) describes Median, not Pie chart."
    },
    {
      "q": "Capstone review: which term means: The overall total across all groups in a pivot table, used to check the pivot against the source data.",
      "choices": [
        "Grouping",
        "Standard deviation",
        "Value field",
        "Grand total"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Grand total is the term for: The overall total across all groups in a pivot table, used to check the pivot against the source data. (a) Grouping means Collecting records that share a category value, such as all sales in one region, so they can be summarised together. (b) Standard deviation means A measure of spread giving the typical distance of values from their mean. (c) Value field means The field placed in a pivot’s values area, whose numbers are summed, counted, or averaged per group."
    },
    {
      "q": "What does the term “Median” mean?",
      "choices": [
        "The middle value of sorted data, with half the values below it and half above.",
        "The field placed in a pivot’s rows area, defining the main groups down the side of the summary.",
        "A reference line on a chart, horizontal or vertical, against which values are measured.",
        "Collecting records that share a category value, such as all sales in one region, so they can be summarised together."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Median means: The middle value of sorted data, with half the values below it and half above. (b) is the definition of Row field, not of Median. (c) is the definition of Axis, not of Median. (d) is the definition of Grouping, not of Median."
    },
    {
      "q": "Which of the following is TRUE about Line chart?",
      "choices": [
        "A chart that plots pairs of numbers as points to show how two variables relate.",
        "The average found by adding all values and dividing by how many there are.",
        "A measure of spread giving the typical distance of values from their mean.",
        "A chart that shows how a value changes over time by connecting points with a line."
      ],
      "answer": 3,
      "explanation": "Correct: (d). Line chart: A chart that shows how a value changes over time by connecting points with a line. (a) describes Scatter plot, not Line chart. (b) describes Mean, not Line chart. (c) describes Standard deviation, not Line chart."
    },
    {
      "q": "A pivot grand total is 58,000 but SUM of the source column is 61,500. The likely cause:",
      "choices": [
        "The pivot averages",
        "The source range misses rows",
        "The data needs sorting",
        "Grand totals are always smaller"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Rows outside the source range are ignored. (a) is wrong: an average would differ wildly. (c) is wrong: order does not change totals. (d) is wrong: correct pivots match the source sum."
    },
    {
      "q": "Ice-cream sales and pool visits rise together each summer. The correct conclusion:",
      "choices": [
        "Ice cream causes pool visits",
        "Correlation, likely both driven by hot weather; causation is unproven",
        "Pool visits cause ice-cream sales",
        "The data is fabricated"
      ],
      "answer": 1,
      "explanation": "Correct: (b). A third factor explains the correlation. (a) and (c) leap to causation. (d) is wrong: the pattern needs no fabrication."
    }
  ],
  "studyGuide": "\n<h3>Module 8 — Data Analysis Review: Pivots, Charts & Statistics: Quick Reference</h3>\n<p><strong>Core idea:</strong> Build and verify pivot summaries: refresh, range, grand total.</p>\n<p><strong>Key terms:</strong> Pivot table · Grouping · Grand total · Value field · Row field · Bar chart · Line chart · Scatter plot.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Build and verify pivot summaries: refresh, range, grand total.</li>\n<li>Choose chart types by question and spot truncated axes.</li>\n<li>Compute mean, median, and spread and choose the honest typical value.</li>\n</ul>\n<p><strong>Watch out:</strong> Dramatic numbers hide small bases, biased samples, or cut axes — check all three.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
