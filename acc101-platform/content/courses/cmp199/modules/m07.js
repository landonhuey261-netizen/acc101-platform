// cmp199 - Module 7: Data Analysis Review: Spreadsheets & Cleaning
module.exports = {
  "number": 7,
  "slug": "data-review-spreadsheets-cleaning",
  "title": "Data Analysis Review: Spreadsheets & Cleaning",
  "estTime": "3–4 hours",
  "objectives": [
    "Review tidy data, formulas, and references at capstone speed.",
    "Apply SUM, AVERAGE, IF, COUNTIF, SUMIF, and lookups to fresh scenarios.",
    "Clean duplicates, blanks, text, and types by rule.",
    "Compute cleaning and summary figures accurately.",
    "State the privacy steps that precede any sharing."
  ],
  "sections": [
    {
      "heading": "Tidy Data and Formulas, Reviewed",
      "html": "<p>Capstone review compresses cmp113: tidy tables (one row per record, one column per variable, one value per cell), formulas instead of typed totals, and references chosen deliberately — relative to travel, absolute ($B$1) to stay fixed. The capstone data exam tests these ideas in scenario form, so review by solving, not by rereading.</p>\n<p><strong>Data.</strong> Facts recorded in a structured way, such as numbers, words, or dates in a table. </p>\n<p><strong>Data analysis.</strong> The process of inspecting and summarising data to answer a question or support a decision. </p>\n<p><strong>Record.</strong> One row in a table: all the facts about a single thing, such as one sale or one customer. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Tidy first, formulas not typed totals, references chosen on purpose. Solve scenarios to review.</div></p>\n"
    },
    {
      "heading": "Functions in Scenarios",
      "html": "<p>SUM and AVERAGE summarise ranges; IF decides; COUNTIF and SUMIF filter while calculating; XLOOKUP fetches values by key from one source of truth. Exam scenarios describe a business question and ask for the function. Translate the words: “total for this group” means SUMIF; “how many match” means COUNTIF; “fetch the price” means a lookup.</p>\n<p><strong>Field.</strong> One column in a table: a single kind of fact recorded for every record, such as price or date. </p>\n<p><strong>Value.</strong> The single piece of information stored in one cell, where a row and a column meet. </p>\n<p><strong>Cell.</strong> One box in a spreadsheet grid, identified by its column letter and row number, such as B4. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> “Total for this group” is SUMIF; “how many match” is COUNTIF; “fetch by key” is a lookup.</div></p>\n"
    },
    {
      "heading": "Cleaning by Rule",
      "html": "<p>Keep a raw copy; deduplicate by key; count blanks and document what they mean; standardise text so categories match; convert text numbers to numbers. Cleaning questions test order and honesty: raw copy first, rules over eyeballing, decisions logged. A cleaning step that cannot be explained cannot be defended.</p>\n<p><strong>Cell address.</strong> The name of a cell, made of its column letter and row number, used to refer to it in formulas. </p>\n<p><strong>Formula.</strong> An instruction in a cell, starting with =, that calculates a value from other cells. </p>\n<p><strong>Relative reference.</strong> A cell reference that changes when a formula is copied, so =A1 becomes =A2 one row down. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Raw copy, key-based dedupe, documented blank handling, standardised text. Cleaning is a procedure.</div></p>\n"
    },
    {
      "heading": "Computed Review",
      "html": "<p>The capstone exam includes computed questions: totals after deduplication, SUMIF results, blank percentages. Work them in steps and sanity-check magnitudes — a percentage over 100 or a total smaller than its largest part signals an arithmetic slip. Speed comes from method, not from skipping steps.</p>\n<p><strong>Absolute reference.</strong> A cell reference fixed with dollar signs, such as $B$1, that does not change when a formula is copied. </p>\n<p><strong>Function.</strong> A named, built-in calculation in a spreadsheet, such as SUM or AVERAGE, that takes arguments and returns a result. </p>\n<p><strong>Argument.</strong> A value passed into a function inside its brackets, such as the range in SUM(A1:A10). </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Compute in steps, sanity-check the size. Method beats haste on computed questions.</div></p>\n"
    },
    {
      "heading": "Module Recap and Exam Tactics",
      "html": "<p>This review covers cmp113 Modules 1–4. The data-analysis practice exam draws heavily here. Revisit any term you cannot define aloud, and redo the module calculations until the steps are automatic. Privacy precedes sharing in every scenario: identifiers out, summaries shared.</p>\n<p><strong>SUM.</strong> A function that adds all the numbers in a range. </p>\n<p><strong>AVERAGE.</strong> A function that returns the mean of the numbers in a range: their total divided by how many there are. </p>\n<p><strong>COUNT.</strong> A function that counts how many cells in a range contain numbers. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> If you cannot define it aloud, restudy it. Privacy steps come before sharing, always.</div></p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Data",
      "def": "Facts recorded in a structured way, such as numbers, words, or dates in a table."
    },
    {
      "term": "Data analysis",
      "def": "The process of inspecting and summarising data to answer a question or support a decision."
    },
    {
      "term": "Record",
      "def": "One row in a table: all the facts about a single thing, such as one sale or one customer."
    },
    {
      "term": "Field",
      "def": "One column in a table: a single kind of fact recorded for every record, such as price or date."
    },
    {
      "term": "Value",
      "def": "The single piece of information stored in one cell, where a row and a column meet."
    },
    {
      "term": "Cell",
      "def": "One box in a spreadsheet grid, identified by its column letter and row number, such as B4."
    },
    {
      "term": "Cell address",
      "def": "The name of a cell, made of its column letter and row number, used to refer to it in formulas."
    },
    {
      "term": "Formula",
      "def": "An instruction in a cell, starting with =, that calculates a value from other cells."
    },
    {
      "term": "Relative reference",
      "def": "A cell reference that changes when a formula is copied, so =A1 becomes =A2 one row down."
    },
    {
      "term": "Absolute reference",
      "def": "A cell reference fixed with dollar signs, such as $B$1, that does not change when a formula is copied."
    },
    {
      "term": "Function",
      "def": "A named, built-in calculation in a spreadsheet, such as SUM or AVERAGE, that takes arguments and returns a result."
    },
    {
      "term": "Argument",
      "def": "A value passed into a function inside its brackets, such as the range in SUM(A1:A10)."
    },
    {
      "term": "SUM",
      "def": "A function that adds all the numbers in a range."
    },
    {
      "term": "AVERAGE",
      "def": "A function that returns the mean of the numbers in a range: their total divided by how many there are."
    },
    {
      "term": "COUNT",
      "def": "A function that counts how many cells in a range contain numbers."
    }
  ],
  "video": {
    "title": "Excel Formulas and Functions Tutorial",
    "embedUrl": "https://www.youtube.com/embed/Jl0Qk63z2ZY",
    "note": "Formula and cleaning reviews at capstone pace. Pause and solve each example before the presenter does.",
    "more": [
      {
        "title": "10 Excel Data Cleaning Techniques You NEED Before Analyzing Data",
        "url": "https://www.youtube.com/watch?v=AQ-GBVyuAX4"
      },
      {
        "title": "How to Use XLOOKUP in Excel (From Beginner to Advanced)",
        "url": "https://www.youtube.com/watch?v=A6Mt2LfJfz0"
      },
      {
        "title": "How to Analyze Your Data with Excel's Pivot Tables (101-Level Beginner Tutorial & Practice File)",
        "url": "https://www.youtube.com/watch?v=Zn_HTOFPrPA"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In your own words, explain what “Data” means and why it matters in this module. Use one example from the module.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Data — Facts recorded in a structured way, such as numbers, words, or dates in a table. Step 2: It matters because it supports this objective: Review tidy data, formulas, and references at capstone speed. Step 3: A good answer names the term correctly, explains it in plain words, and gives one real example from the module sections.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Compare “Data analysis” and “Record”. How are they different, and when would you use each one?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Data analysis — The process of inspecting and summarising data to answer a question or support a decision. Step 2: Record — One row in a table: all the facts about a single thing, such as one sale or one customer. Step 3: A good answer states both definitions accurately and gives one situation where each one is the right choice.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A file has 800 rows; deduplication removes 50. North sales after cleaning: 150, 250, 100. How many unique rows remain, and what does SUMIF for North return?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Unique rows = 800 − 50 = 750. Step 2: North total = 150 + 250 + 100 = 500. Step 3: SUMIF returns 500.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A classmate says they do not understand this module's main idea: “Apply SUM, AVERAGE, IF, COUNTIF, SUMIF, and lookups to fresh scenarios.” Explain it to them in three short sentences, in plain words.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Start with the plain idea — Apply SUM, AVERAGE, IF, COUNTIF, SUMIF, and lookups to fresh scenarios. Step 2: Give one concrete example from the module sections. Step 3: End with what the classmate should be able to do or spot after learning it. A good answer uses no jargon without explaining it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Write a short scenario (3–4 sentences) in which someone gets “Cell” wrong, and explain what the correct understanding or action would be.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: The scenario shows the mistake clearly. Step 2: The correct view is: Cell — One box in a spreadsheet grid, identified by its column letter and row number, such as B4. Step 3: The fix follows from that definition and from the module's accuracy and safety rules. A good answer names the mistake, the correct fact, and the correct action.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> What is the single most important accuracy or safety point in this module, and what could go wrong if someone ignores it?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Name the point — it comes from this module's objectives: State the privacy steps that precede any sharing. Step 2: Explain why it matters in plain words. Step 3: Describe one realistic consequence of ignoring it, and the correct habit instead. A good answer is specific to this module, not a general statement about being careful.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Capstone review: what does the term “Data” mean?",
      "choices": [
        "Facts recorded in a structured way, such as numbers, words, or dates in a table.",
        "A value passed into a function inside its brackets, such as the range in SUM(A1:A10).",
        "A function that returns the mean of the numbers in a range: their total divided by how many there are.",
        "The process of inspecting and summarising data to answer a question or support a decision."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Data means: Facts recorded in a structured way, such as numbers, words, or dates in a table. (b) is the definition of Argument, not of Data. (c) is the definition of AVERAGE, not of Data. (d) is the definition of Data analysis, not of Data."
    },
    {
      "q": "Capstone review: which term means: The single piece of information stored in one cell, where a row and a column meet.",
      "choices": [
        "SUM",
        "Cell",
        "Value",
        "Data analysis"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Value is the term for: The single piece of information stored in one cell, where a row and a column meet. (a) SUM means A function that adds all the numbers in a range. (b) Cell means One box in a spreadsheet grid, identified by its column letter and row number, such as B4. (d) Data analysis means The process of inspecting and summarising data to answer a question or support a decision."
    },
    {
      "q": "Which of the following is TRUE about Relative reference?",
      "choices": [
        "A cell reference that changes when a formula is copied, so =A1 becomes =A2 one row down.",
        "A named, built-in calculation in a spreadsheet, such as SUM or AVERAGE, that takes arguments and returns a result.",
        "One box in a spreadsheet grid, identified by its column letter and row number, such as B4.",
        "One row in a table: all the facts about a single thing, such as one sale or one customer."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Relative reference: A cell reference that changes when a formula is copied, so =A1 becomes =A2 one row down. (b) describes Function, not Relative reference. (c) describes Cell, not Relative reference. (d) describes Record, not Relative reference."
    },
    {
      "q": "Capstone review: which term means: One row in a table: all the facts about a single thing, such as one sale or one customer.",
      "choices": [
        "Cell",
        "Relative reference",
        "SUM",
        "Record"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Record is the term for: One row in a table: all the facts about a single thing, such as one sale or one customer. (a) Cell means One box in a spreadsheet grid, identified by its column letter and row number, such as B4. (b) Relative reference means A cell reference that changes when a formula is copied, so =A1 becomes =A2 one row down. (c) SUM means A function that adds all the numbers in a range."
    },
    {
      "q": "What does the term “Argument” mean?",
      "choices": [
        "One box in a spreadsheet grid, identified by its column letter and row number, such as B4.",
        "A value passed into a function inside its brackets, such as the range in SUM(A1:A10).",
        "One row in a table: all the facts about a single thing, such as one sale or one customer.",
        "One column in a table: a single kind of fact recorded for every record, such as price or date."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Argument means: A value passed into a function inside its brackets, such as the range in SUM(A1:A10). (a) is the definition of Cell, not of Argument. (c) is the definition of Record, not of Argument. (d) is the definition of Field, not of Argument."
    },
    {
      "q": "Which of the following is TRUE about Cell address?",
      "choices": [
        "A value passed into a function inside its brackets, such as the range in SUM(A1:A10).",
        "Facts recorded in a structured way, such as numbers, words, or dates in a table.",
        "A cell reference fixed with dollar signs, such as $B$1, that does not change when a formula is copied.",
        "The name of a cell, made of its column letter and row number, used to refer to it in formulas."
      ],
      "answer": 3,
      "explanation": "Correct: (d). Cell address: The name of a cell, made of its column letter and row number, used to refer to it in formulas. (a) describes Argument, not Cell address. (b) describes Data, not Cell address. (c) describes Absolute reference, not Cell address."
    },
    {
      "q": "A formula =A2*$B$1 is copied down ten rows. What happens to the references?",
      "choices": [
        "Both stay fixed",
        "A2 moves row by row; $B$1 stays fixed",
        "A2 stays; $B$1 moves",
        "Both move"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Relative references travel; absolute references stay. (a) is wrong: A2 changes. (c) reverses the behaviours. (d) is wrong: dollar signs fix $B$1."
    },
    {
      "q": "Before sharing a cleaned customer file with another team, the first step is:",
      "choices": [
        "Send the raw file",
        "Remove identifiers and share a summary with methods stated",
        "Delete blank rows",
        "Rename the file"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Privacy precedes sharing: identifiers out, summary shared. (a) spreads personal data. (c) destroys evidence without protecting anyone. (d) changes nothing about contents."
    }
  ],
  "studyGuide": "\n<h3>Module 7 — Data Analysis Review: Spreadsheets & Cleaning: Quick Reference</h3>\n<p><strong>Core idea:</strong> Review tidy data, formulas, and references at capstone speed.</p>\n<p><strong>Key terms:</strong> Data · Data analysis · Record · Field · Value · Cell · Cell address · Formula.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Review tidy data, formulas, and references at capstone speed.</li>\n<li>Apply SUM, AVERAGE, IF, COUNTIF, SUMIF, and lookups to fresh scenarios.</li>\n<li>Clean duplicates, blanks, text, and types by rule.</li>\n</ul>\n<p><strong>Watch out:</strong> Raw copy first, clean by rule, log decisions — in the exam as in practice.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
