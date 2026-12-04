// cmp113 - Module 6: Pivot Tables: Summarising Without Formulas
module.exports = {
  "number": 6,
  "slug": "pivot-tables",
  "title": "Pivot Tables: Summarising Without Formulas",
  "estTime": "3–4 hours",
  "objectives": [
    "Explain what a pivot table does and when to use one.",
    "Build a pivot table that totals a value by category.",
    "Add a second dimension to compare groups side by side.",
    "Change a pivot summary from sum to count or average.",
    "Refresh a pivot table after the source data changes."
  ],
  "sections": [
    {
      "heading": "What a Pivot Table Is",
      "html": "<p>A pivot table summarises a table by grouping rows and calculating a total, count, or average for each group — without writing a single formula. Drag “region” into rows and “sales” into values, and the spreadsheet produces total sales per region instantly. It is the fastest honest answer to “how much per group?” and the workhorse of everyday business analysis.</p>\n<p><strong>Pivot table.</strong> A spreadsheet tool that groups records by category and summarises a value for each group, without formulas. </p>\n<p><strong>Grouping.</strong> Collecting records that share a category value, such as all sales in one region, so they can be summarised together. </p>\n<p><strong>Grand total.</strong> The overall total across all groups in a pivot table, used to check the pivot against the source data. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Pivot tables group and summarise. If your question is “how much per group?”, start with a pivot.</div></p>\n"
    },
    {
      "heading": "Rows, Columns, Values, and Filters",
      "html": "<p>A pivot table has four areas. Rows hold the main grouping, such as product. Columns split each group further, such as by month. Values hold the number being summarised and how — sum, count, or average. Filters restrict the whole summary, such as to one year. Moving fields between areas reshapes the answer in seconds, which makes pivots ideal for exploring.</p>\n<p><strong>Value field.</strong> The field placed in a pivot’s values area, whose numbers are summed, counted, or averaged per group. </p>\n<p><strong>Row field.</strong> The field placed in a pivot’s rows area, defining the main groups down the side of the summary. </p>\n<p><strong>Column field.</strong> The field placed in a pivot’s columns area, splitting each group across the top of the summary. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Rows group, columns split, values calculate, filters restrict. Four areas, endless questions.</div></p>\n"
    },
    {
      "heading": "Sum, Count, or Average?",
      "html": "<p>The same pivot can answer different questions by changing how values are summarised. Sum of sales shows revenue per region; count of orders shows activity; average order value shows spending per order. Choosing wrongly misleads: a region can lead on total sales while trailing on average order value. State which summary you used wherever the pivot is shared.</p>\n<p><strong>Refresh.</strong> Updating a pivot table so it recalculates from the current source data. </p>\n<p><strong>Source range.</strong> The cells of raw data a pivot table summarises; rows outside it are ignored. </p>\n<p><strong>Count summary.</strong> A pivot calculation that counts records per group instead of adding their values. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Sum, count, and average tell different stories. Name the one you used, every time.</div></p>\n"
    },
    {
      "heading": "Refreshing and Trusting a Pivot",
      "html": "<p>A pivot table reads its source data when built or refreshed — it does not update itself as you type. After editing source data, refresh the pivot or it will report yesterday’s numbers. Trust also needs a check: compare the pivot’s grand total against a plain SUM of the source column. If they disagree, the pivot range is missing rows.</p>\n<p><strong>Average summary.</strong> A pivot calculation that averages a value per group; group averages must not be averaged again. </p>\n<p><strong>Cross-tabulation.</strong> A summary table showing one category against another, such as region by month. </p>\n<p><strong>Slicer.</strong> A clickable control that filters a pivot table by category values. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Refresh after every source edit, and check the grand total against a plain SUM. Two habits, no stale pivots.</div></p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p>You can now build, reshape, and verify pivot tables. Common mistakes: building a pivot over data with blank header cells, forgetting to refresh after edits, and averaging averages — taking the mean of group means, which weights small and large groups equally. When a pivot looks wrong, check the source range and the refresh state before rebuilding anything.</p>\n<p><strong>Calculated field.</strong> A custom formula added inside a pivot table to derive a new value from existing fields. </p>\n<p><strong>Drill down.</strong> Viewing the individual records behind one pivot total to inspect what makes it up. </p>\n<p><strong>Aggregation.</strong> Combining many values into one summary number, such as a sum, count, or average. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Wrong pivot? Check the source range first, then refresh. Most pivot errors live there.</div></p>\n"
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
      "term": "Column field",
      "def": "The field placed in a pivot’s columns area, splitting each group across the top of the summary."
    },
    {
      "term": "Refresh",
      "def": "Updating a pivot table so it recalculates from the current source data."
    },
    {
      "term": "Source range",
      "def": "The cells of raw data a pivot table summarises; rows outside it are ignored."
    },
    {
      "term": "Count summary",
      "def": "A pivot calculation that counts records per group instead of adding their values."
    },
    {
      "term": "Average summary",
      "def": "A pivot calculation that averages a value per group; group averages must not be averaged again."
    },
    {
      "term": "Cross-tabulation",
      "def": "A summary table showing one category against another, such as region by month."
    },
    {
      "term": "Slicer",
      "def": "A clickable control that filters a pivot table by category values."
    },
    {
      "term": "Calculated field",
      "def": "A custom formula added inside a pivot table to derive a new value from existing fields."
    },
    {
      "term": "Drill down",
      "def": "Viewing the individual records behind one pivot total to inspect what makes it up."
    },
    {
      "term": "Aggregation",
      "def": "Combining many values into one summary number, such as a sum, count, or average."
    }
  ],
  "video": {
    "title": "How to Analyze Your Data with Excel's Pivot Tables (101-Level Beginner Tutorial & Practice File)",
    "embedUrl": "https://www.youtube.com/embed/Zn_HTOFPrPA",
    "note": "A beginner pivot-table tutorial with a practice file. Build each summary yourself, then change sum to count and average to see the story change.",
    "more": [
      {
        "title": "Pivot Table Excel Tutorial",
        "url": "https://www.youtube.com/watch?v=m0wI61ahfLc"
      },
      {
        "title": "Excel Formulas and Functions Tutorial",
        "url": "https://www.youtube.com/watch?v=Jl0Qk63z2ZY"
      },
      {
        "title": "Charts Are Like Pasta - Data Visualization Part 1: Crash Course Statistics #5",
        "url": "https://www.youtube.com/watch?v=hEWY6kkBdpo"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In your own words, explain what “Pivot table” means and why it matters in this module. Use one example from the module.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Pivot table — A spreadsheet tool that groups records by category and summarises a value for each group, without formulas. Step 2: It matters because it supports this objective: Explain what a pivot table does and when to use one. Step 3: A good answer names the term correctly, explains it in plain words, and gives one real example from the module sections.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Compare “Grouping” and “Grand total”. How are they different, and when would you use each one?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Grouping — Collecting records that share a category value, such as all sales in one region, so they can be summarised together. Step 2: Grand total — The overall total across all groups in a pivot table, used to check the pivot against the source data. Step 3: A good answer states both definitions accurately and gives one situation where each one is the right choice.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A pivot table shows North sales of 12,000 from 40 orders and South sales of 9,000 from 20 orders. What is the average order value in each region, and which region has the higher average despite lower total sales?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: North average = 12,000 ÷ 40 = 300. Step 2: South average = 9,000 ÷ 20 = 450. Step 3: South has the higher average order value, even though North has higher total sales.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A classmate says they do not understand this module's main idea: “Build a pivot table that totals a value by category.” Explain it to them in three short sentences, in plain words.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Start with the plain idea — Build a pivot table that totals a value by category. Step 2: Give one concrete example from the module sections. Step 3: End with what the classmate should be able to do or spot after learning it. A good answer uses no jargon without explaining it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Write a short scenario (3–4 sentences) in which someone gets “Column field” wrong, and explain what the correct understanding or action would be.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: The scenario shows the mistake clearly. Step 2: The correct view is: Column field — The field placed in a pivot’s columns area, splitting each group across the top of the summary. Step 3: The fix follows from that definition and from the module's accuracy and safety rules. A good answer names the mistake, the correct fact, and the correct action.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> What is the single most important accuracy or safety point in this module, and what could go wrong if someone ignores it?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Name the point — it comes from this module's objectives: Refresh a pivot table after the source data changes. Step 2: Explain why it matters in plain words. Step 3: Describe one realistic consequence of ignoring it, and the correct habit instead. A good answer is specific to this module, not a general statement about being careful.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does the term “Pivot table” mean?",
      "choices": [
        "A spreadsheet tool that groups records by category and summarises a value for each group, without formulas.",
        "A clickable control that filters a pivot table by category values.",
        "The cells of raw data a pivot table summarises; rows outside it are ignored.",
        "The field placed in a pivot’s rows area, defining the main groups down the side of the summary."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Pivot table means: A spreadsheet tool that groups records by category and summarises a value for each group, without formulas. (b) is the definition of Slicer, not of Pivot table. (c) is the definition of Source range, not of Pivot table. (d) is the definition of Row field, not of Pivot table."
    },
    {
      "q": "Which term means: The field placed in a pivot’s rows area, defining the main groups down the side of the summary.",
      "choices": [
        "Column field",
        "Average summary",
        "Row field",
        "Value field"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Row field is the term for: The field placed in a pivot’s rows area, defining the main groups down the side of the summary. (a) Column field means The field placed in a pivot’s columns area, splitting each group across the top of the summary. (b) Average summary means A pivot calculation that averages a value per group; group averages must not be averaged again. (d) Value field means The field placed in a pivot’s values area, whose numbers are summed, counted, or averaged per group."
    },
    {
      "q": "Which of the following is TRUE about Count summary?",
      "choices": [
        "The field placed in a pivot’s columns area, splitting each group across the top of the summary.",
        "A pivot calculation that counts records per group instead of adding their values.",
        "Updating a pivot table so it recalculates from the current source data.",
        "The cells of raw data a pivot table summarises; rows outside it are ignored."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Count summary: A pivot calculation that counts records per group instead of adding their values. (a) describes Column field, not Count summary. (c) describes Refresh, not Count summary. (d) describes Source range, not Count summary."
    },
    {
      "q": "Which term means: The overall total across all groups in a pivot table, used to check the pivot against the source data.",
      "choices": [
        "Column field",
        "Pivot table",
        "Aggregation",
        "Grand total"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Grand total is the term for: The overall total across all groups in a pivot table, used to check the pivot against the source data. (a) Column field means The field placed in a pivot’s columns area, splitting each group across the top of the summary. (b) Pivot table means A spreadsheet tool that groups records by category and summarises a value for each group, without formulas. (c) Aggregation means Combining many values into one summary number, such as a sum, count, or average."
    },
    {
      "q": "What does the term “Slicer” mean?",
      "choices": [
        "A pivot calculation that averages a value per group; group averages must not be averaged again.",
        "The cells of raw data a pivot table summarises; rows outside it are ignored.",
        "A clickable control that filters a pivot table by category values.",
        "Updating a pivot table so it recalculates from the current source data."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Slicer means: A clickable control that filters a pivot table by category values. (a) is the definition of Average summary, not of Slicer. (b) is the definition of Source range, not of Slicer. (d) is the definition of Refresh, not of Slicer."
    },
    {
      "q": "Which of the following is TRUE about Refresh?",
      "choices": [
        "Updating a pivot table so it recalculates from the current source data.",
        "A summary table showing one category against another, such as region by month.",
        "The field placed in a pivot’s rows area, defining the main groups down the side of the summary.",
        "Collecting records that share a category value, such as all sales in one region, so they can be summarised together."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Refresh: Updating a pivot table so it recalculates from the current source data. (b) describes Cross-tabulation, not Refresh. (c) describes Row field, not Refresh. (d) describes Grouping, not Refresh."
    },
    {
      "q": "After adding 50 new rows to the source data, a pivot table still shows the old totals. What is the fix?",
      "choices": [
        "Rebuild the pivot from scratch",
        "Change the summary from sum to count",
        "Sort the source data",
        "Refresh the pivot table so it recalculates from the current source data"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Pivots read source data on refresh, so refreshing picks up the new rows. (a) is wrong: rebuilding is unnecessary when a refresh suffices. (b) is wrong: changing the summary answers a different question. (c) is wrong: sorting does not update pivot totals."
    },
    {
      "q": "A pivot’s grand total is 58,000 but a plain SUM of the source sales column gives 61,500. What is the most likely cause?",
      "choices": [
        "The pivot is using an average",
        "The pivot’s source range does not include all the data rows",
        "The source data needs sorting",
        "The grand total is always smaller"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Rows outside the source range are ignored, so the pivot undercounts. (a) is wrong: an average grand total would look entirely different, not slightly smaller. (c) is wrong: sort order does not change totals. (d) is wrong: a correct pivot grand total matches the source sum."
    }
  ],
  "studyGuide": "\n<h3>Module 6 — Pivot Tables: Summarising Without Formulas: Quick Reference</h3>\n<p><strong>Core idea:</strong> Explain what a pivot table does and when to use one.</p>\n<p><strong>Key terms:</strong> Pivot table · Grouping · Grand total · Value field · Row field · Column field · Refresh · Source range.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Explain what a pivot table does and when to use one.</li>\n<li>Build a pivot table that totals a value by category.</li>\n<li>Add a second dimension to compare groups side by side.</li>\n</ul>\n<p><strong>Watch out:</strong> Refresh the pivot after every source-data edit, and check the grand total against a plain SUM.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
