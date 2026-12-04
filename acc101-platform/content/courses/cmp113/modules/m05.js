// cmp113 - Module 5: Sorting, Filtering & Finding Patterns
module.exports = {
  "number": 5,
  "slug": "sorting-filtering",
  "title": "Sorting, Filtering & Finding Patterns",
  "estTime": "3–4 hours",
  "objectives": [
    "Sort a table by one or more columns without breaking records apart.",
    "Filter a table to show only rows that meet conditions.",
    "Use conditional formatting to highlight values that need attention.",
    "Explain the difference between hiding rows and deleting them.",
    "Read a sorted, filtered table to find the largest, smallest, and unusual values."
  ],
  "sections": [
    {
      "heading": "Sorting: Putting Records in Order",
      "html": "<p>Sorting reorders whole records by the values in one column — sales from largest to smallest, names from A to Z. The golden rule is to sort the entire table, never one column alone, or rows tear apart and a customer inherits someone else’s order. Sorting by two columns, such as region then sales, reveals the best performer inside each group.</p>\n<p><strong>Sort.</strong> Reordering the records in a table by the values in one or more columns, such as largest sales first. </p>\n<p><strong>Filter.</strong> A rule that hides rows not meeting chosen conditions, without deleting them. </p>\n<p><strong>Ascending order.</strong> Sorting from smallest to largest, or A to Z. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Always sort the whole table. Sorting one column alone scrambles your records beyond repair.</div></p>\n"
    },
    {
      "heading": "Filtering: Showing Only What Matches",
      "html": "<p>A filter hides rows that do not meet your conditions: only this month, only one region, only orders over a threshold. Hidden rows are not deleted — clear the filter and everything returns. Filters answer “show me the cases where…” questions instantly, and they pair naturally with totals that count only visible rows when you need them.</p>\n<p><strong>Descending order.</strong> Sorting from largest to smallest, or Z to A. </p>\n<p><strong>Multi-level sort.</strong> Sorting by two or more columns in sequence, such as region first and then sales within each region. </p>\n<p><strong>Conditional formatting.</strong> Automatic colouring or styling of cells that meet a rule, such as highlighting negative values. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Filters hide; they never delete. Clear the filter and the full table is back.</div></p>\n"
    },
    {
      "heading": "Conditional Formatting: Letting Colour Speak",
      "html": "<p>Conditional formatting colours cells by rule: highlight every value below zero red, shade the top ten green, flag blanks yellow. Used sparingly, it turns a wall of numbers into a map of where to look. Used everywhere, it becomes noise. One or two rules aimed at the question beat a rainbow aimed at nothing.</p>\n<p><strong>Visible rows.</strong> The rows still shown after a filter is applied; hidden rows remain in the data. </p>\n<p><strong>Header row.</strong> The first row of a table containing the field names, which must stay fixed during sorting. </p>\n<p><strong>Top N.</strong> The N largest or smallest records in a table, such as the top 10 products by sales. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Colour is a highlighter, not decoration. One rule per question, aimed at what needs attention.</div></p>\n"
    },
    {
      "heading": "Finding Patterns and the Unusual",
      "html": "<p>Sorted and filtered views expose patterns: the top five products carrying half the revenue, the one region whose sales collapse every August, the single order worth more than the next ten combined. Unusual values deserve a question before a conclusion — a spike might be a promotion, a data error, or a one-off bulk order. Patterns suggest explanations; they do not prove them.</p>\n<p><strong>Threshold.</strong> A cut-off value used in a filter or rule, such as showing only orders above 100. </p>\n<p><strong>Pattern.</strong> A regularity in data, such as sales rising every December, that suggests an explanation worth checking. </p>\n<p><strong>Anomaly.</strong> A value or record that stands out from the pattern and deserves investigation before conclusions are drawn. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> A pattern is a clue, not a conclusion. Ask what could explain it before you act on it.</div></p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p>You can now sort safely, filter to the cases that matter, and highlight what needs attention. Common mistakes: sorting a single column and tearing records apart, forgetting a filter is on and reporting a partial total as the whole, and deleting filtered-out rows by accident. Build the habit of glancing at the row count after every filter — it tells you how much of the data you are actually seeing.</p>\n<p><strong>Freeze panes.</strong> Locking header rows or columns on screen so they stay visible while scrolling through a large table. </p>\n<p><strong>Subtotal.</strong> A total calculated for one group within a table, such as sales for a single region. </p>\n<p><strong>Clear filter.</strong> Removing filter conditions so all rows become visible again. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> After every filter, check how many rows remain visible. Totals lie when filters hide.</div></p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Sort",
      "def": "Reordering the records in a table by the values in one or more columns, such as largest sales first."
    },
    {
      "term": "Filter",
      "def": "A rule that hides rows not meeting chosen conditions, without deleting them."
    },
    {
      "term": "Ascending order",
      "def": "Sorting from smallest to largest, or A to Z."
    },
    {
      "term": "Descending order",
      "def": "Sorting from largest to smallest, or Z to A."
    },
    {
      "term": "Multi-level sort",
      "def": "Sorting by two or more columns in sequence, such as region first and then sales within each region."
    },
    {
      "term": "Conditional formatting",
      "def": "Automatic colouring or styling of cells that meet a rule, such as highlighting negative values."
    },
    {
      "term": "Visible rows",
      "def": "The rows still shown after a filter is applied; hidden rows remain in the data."
    },
    {
      "term": "Header row",
      "def": "The first row of a table containing the field names, which must stay fixed during sorting."
    },
    {
      "term": "Top N",
      "def": "The N largest or smallest records in a table, such as the top 10 products by sales."
    },
    {
      "term": "Threshold",
      "def": "A cut-off value used in a filter or rule, such as showing only orders above 100."
    },
    {
      "term": "Pattern",
      "def": "A regularity in data, such as sales rising every December, that suggests an explanation worth checking."
    },
    {
      "term": "Anomaly",
      "def": "A value or record that stands out from the pattern and deserves investigation before conclusions are drawn."
    },
    {
      "term": "Freeze panes",
      "def": "Locking header rows or columns on screen so they stay visible while scrolling through a large table."
    },
    {
      "term": "Subtotal",
      "def": "A total calculated for one group within a table, such as sales for a single region."
    },
    {
      "term": "Clear filter",
      "def": "Removing filter conditions so all rows become visible again."
    }
  ],
  "video": {
    "title": "Excel Formulas and Functions Tutorial",
    "embedUrl": "https://www.youtube.com/embed/Jl0Qk63z2ZY",
    "note": "Formula and data-handling practice that pairs with sorting and filtering. Rebuild the examples and watch how totals respond to filters.",
    "more": [
      {
        "title": "10 Excel Data Cleaning Techniques You NEED Before Analyzing Data",
        "url": "https://www.youtube.com/watch?v=AQ-GBVyuAX4"
      },
      {
        "title": "Charts Are Like Pasta - Data Visualization Part 1: Crash Course Statistics #5",
        "url": "https://www.youtube.com/watch?v=hEWY6kkBdpo"
      },
      {
        "title": "Introduction to Statistics",
        "url": "https://www.youtube.com/watch?v=XZo4xyJXCak"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In your own words, explain what “Sort” means and why it matters in this module. Use one example from the module.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Sort — Reordering the records in a table by the values in one or more columns, such as largest sales first. Step 2: It matters because it supports this objective: Sort a table by one or more columns without breaking records apart. Step 3: A good answer names the term correctly, explains it in plain words, and gives one real example from the module sections.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Compare “Filter” and “Ascending order”. How are they different, and when would you use each one?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Filter — A rule that hides rows not meeting chosen conditions, without deleting them. Step 2: Ascending order — Sorting from smallest to largest, or A to Z. Step 3: A good answer states both definitions accurately and gives one situation where each one is the right choice.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A table has 1,200 orders. Filtering to one region leaves 300 visible rows, and filtering those to orders over 100 leaves 75. What percentage of all orders are in that region and over 100?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: The final visible count is 75 out of 1,200 total. Step 2: 75 ÷ 1,200 = 0.0625. Step 3: 6.25% of all orders are in that region and over 100.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A classmate says they do not understand this module's main idea: “Filter a table to show only rows that meet conditions.” Explain it to them in three short sentences, in plain words.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Start with the plain idea — Filter a table to show only rows that meet conditions. Step 2: Give one concrete example from the module sections. Step 3: End with what the classmate should be able to do or spot after learning it. A good answer uses no jargon without explaining it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Write a short scenario (3–4 sentences) in which someone gets “Conditional formatting” wrong, and explain what the correct understanding or action would be.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: The scenario shows the mistake clearly. Step 2: The correct view is: Conditional formatting — Automatic colouring or styling of cells that meet a rule, such as highlighting negative values. Step 3: The fix follows from that definition and from the module's accuracy and safety rules. A good answer names the mistake, the correct fact, and the correct action.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> What is the single most important accuracy or safety point in this module, and what could go wrong if someone ignores it?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Name the point — it comes from this module's objectives: Read a sorted, filtered table to find the largest, smallest, and unusual values. Step 2: Explain why it matters in plain words. Step 3: Describe one realistic consequence of ignoring it, and the correct habit instead. A good answer is specific to this module, not a general statement about being careful.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does the term “Sort” mean?",
      "choices": [
        "Reordering the records in a table by the values in one or more columns, such as largest sales first.",
        "The rows still shown after a filter is applied; hidden rows remain in the data.",
        "The N largest or smallest records in a table, such as the top 10 products by sales.",
        "A regularity in data, such as sales rising every December, that suggests an explanation worth checking."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Sort means: Reordering the records in a table by the values in one or more columns, such as largest sales first. (b) is the definition of Visible rows, not of Sort. (c) is the definition of Top N, not of Sort. (d) is the definition of Pattern, not of Sort."
    },
    {
      "q": "Which term means: Sorting by two or more columns in sequence, such as region first and then sales within each region.",
      "choices": [
        "Filter",
        "Ascending order",
        "Multi-level sort",
        "Top N"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Multi-level sort is the term for: Sorting by two or more columns in sequence, such as region first and then sales within each region. (a) Filter means A rule that hides rows not meeting chosen conditions, without deleting them. (b) Ascending order means Sorting from smallest to largest, or A to Z. (d) Top N means The N largest or smallest records in a table, such as the top 10 products by sales."
    },
    {
      "q": "Which of the following is TRUE about Top N?",
      "choices": [
        "The first row of a table containing the field names, which must stay fixed during sorting.",
        "The N largest or smallest records in a table, such as the top 10 products by sales.",
        "Automatic colouring or styling of cells that meet a rule, such as highlighting negative values.",
        "A total calculated for one group within a table, such as sales for a single region."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Top N: The N largest or smallest records in a table, such as the top 10 products by sales. (a) describes Header row, not Top N. (c) describes Conditional formatting, not Top N. (d) describes Subtotal, not Top N."
    },
    {
      "q": "Which term means: Sorting from smallest to largest, or A to Z.",
      "choices": [
        "Header row",
        "Clear filter",
        "Top N",
        "Ascending order"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Ascending order is the term for: Sorting from smallest to largest, or A to Z. (a) Header row means The first row of a table containing the field names, which must stay fixed during sorting. (b) Clear filter means Removing filter conditions so all rows become visible again. (c) Top N means The N largest or smallest records in a table, such as the top 10 products by sales."
    },
    {
      "q": "What does the term “Anomaly” mean?",
      "choices": [
        "The first row of a table containing the field names, which must stay fixed during sorting.",
        "Sorting from smallest to largest, or A to Z.",
        "A value or record that stands out from the pattern and deserves investigation before conclusions are drawn.",
        "A rule that hides rows not meeting chosen conditions, without deleting them."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Anomaly means: A value or record that stands out from the pattern and deserves investigation before conclusions are drawn. (a) is the definition of Header row, not of Anomaly. (b) is the definition of Ascending order, not of Anomaly. (d) is the definition of Filter, not of Anomaly."
    },
    {
      "q": "Which of the following is TRUE about Visible rows?",
      "choices": [
        "The rows still shown after a filter is applied; hidden rows remain in the data.",
        "A regularity in data, such as sales rising every December, that suggests an explanation worth checking.",
        "A total calculated for one group within a table, such as sales for a single region.",
        "The first row of a table containing the field names, which must stay fixed during sorting."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Visible rows: The rows still shown after a filter is applied; hidden rows remain in the data. (b) describes Pattern, not Visible rows. (c) describes Subtotal, not Visible rows. (d) describes Header row, not Visible rows."
    },
    {
      "q": "Sam sorts only the “sales” column of a table, leaving names and dates in place. What has gone wrong?",
      "choices": [
        "Nothing — sorting one column is standard",
        "The table is now filtered",
        "The header row moved to the bottom",
        "Records are torn apart: sales values now sit beside the wrong names and dates"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Sorting must move whole records together; sorting one column alone mismatches every row. (a) is wrong: this is the classic sorting disaster. (b) is wrong: no filter was applied. (c) is wrong: the header is not the issue — the records are scrambled."
    },
    {
      "q": "A report shows total sales of 40,000, but the full table sums to 65,000. A filter for one region is still switched on. What is the correct action?",
      "choices": [
        "Report 40,000 as the company total",
        "Clear the filter, check the visible row count, and recalculate the total",
        "Delete the hidden rows so the numbers agree",
        "Add 25,000 to the report by hand"
      ],
      "answer": 1,
      "explanation": "Correct: (b). The 40,000 covers only visible rows; clearing the filter restores the full total. (a) is wrong: a partial total reported as the whole misleads. (c) is wrong: deleting hidden rows destroys valid data. (d) is wrong: hand-adjusted totals hide the real cause."
    }
  ],
  "studyGuide": "\n<h3>Module 5 — Sorting, Filtering & Finding Patterns: Quick Reference</h3>\n<p><strong>Core idea:</strong> Sort a table by one or more columns without breaking records apart.</p>\n<p><strong>Key terms:</strong> Sort · Filter · Ascending order · Descending order · Multi-level sort · Conditional formatting · Visible rows · Header row.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Sort a table by one or more columns without breaking records apart.</li>\n<li>Filter a table to show only rows that meet conditions.</li>\n<li>Use conditional formatting to highlight values that need attention.</li>\n</ul>\n<p><strong>Watch out:</strong> Always check the visible row count after filtering before trusting any total.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
