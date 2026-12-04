// cmp113 - Module 4: Cleaning Data: Duplicates, Blanks, Text & Types
module.exports = {
  "number": 4,
  "slug": "cleaning-data",
  "title": "Cleaning Data: Duplicates, Blanks, Text & Types",
  "estTime": "3–4 hours",
  "objectives": [
    "Explain why raw data must be cleaned before analysis.",
    "Find and remove duplicate records safely.",
    "Handle blank cells without silently distorting results.",
    "Fix text problems such as extra spaces and inconsistent capitalisation.",
    "Convert values stored as text into real numbers and dates."
  ],
  "sections": [
    {
      "heading": "Why Cleaning Comes First",
      "html": "<p>Raw data is messy because humans typed it, systems exported it, and nobody checked it. The same customer appears twice with different spellings; prices arrive as text with currency symbols; dates mix two formats. Analysis on dirty data does not produce slightly wrong answers — it produces confident, wrong answers. Cleaning is not housekeeping; it is the analysis’s foundation.</p>\n<p><strong>Data cleaning.</strong> Finding and fixing errors, duplicates, blanks, and inconsistencies in raw data before analysis. </p>\n<p><strong>Duplicate.</strong> The same record appearing more than once in a dataset, which inflates counts and totals if kept. </p>\n<p><strong>Missing value.</strong> A blank or absent entry where a value should be, which may mean zero, unknown, or not applicable. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Garbage in, garbage out. An hour of cleaning beats a week of defending a wrong chart.</div></p>\n"
    },
    {
      "heading": "Duplicates: The Same Record Twice",
      "html": "<p>A duplicate is the same record appearing more than once, often from a double submission or a merged file. Duplicates inflate counts and totals, so a “best-selling product” may just be the one entered twice. Before removing duplicates, decide what makes two rows the same — usually a key such as an order number — and keep a copy of the raw file so the removal can be undone.</p>\n<p><strong>TRIM.</strong> A function that removes extra spaces from text, leaving single spaces between words. </p>\n<p><strong>Data type.</strong> The kind of value a cell holds — number, text, or date — which decides what calculations it can join. </p>\n<p><strong>Text number.</strong> A number stored as text, which looks numeric but will not sum or average until converted. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Define “same” by a key, remove duplicates on a copy, and keep the raw file untouched.</div></p>\n"
    },
    {
      "heading": "Blanks and Missing Values",
      "html": "<p>A blank cell can mean zero, unknown, or not applicable — and each meaning needs different handling. Treating blanks as zero drags averages down; deleting rows with blanks can remove exactly the cases you need. The safe habit is to count the blanks, decide what they mean, and write that decision down where anyone reading the analysis can see it.</p>\n<p><strong>Consistency.</strong> The same value always written the same way, so categories match and group correctly. </p>\n<p><strong>Outlier (data entry).</strong> A value far from the rest that may be a typing error, such as 9999 in a column of prices under 100. </p>\n<p><strong>Validation.</strong> Rules that check data as it is entered or imported, rejecting values that cannot be right. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> A blank is information about missingness. Count it, decide what it means, and document the decision.</div></p>\n"
    },
    {
      "heading": "Text and Type Problems",
      "html": "<p>Text hides traps: “North”, “north”, and “North ” are three different values to a computer. TRIM removes extra spaces and consistent capitalisation makes categories match. Types matter just as much: a price stored as text will not sum, and a date stored as text will not sort. Converting types early — numbers to numbers, dates to dates — prevents a whole family of silent errors.</p>\n<p><strong>Raw copy.</strong> An untouched copy of the original data kept so cleaning steps can be checked or undone. </p>\n<p><strong>Deduplication.</strong> Removing duplicate records by a defined key so each real record appears once. </p>\n<p><strong>Standardise.</strong> Rewriting values into one consistent form, such as one spelling and capitalisation for each category. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Same value, same spelling, same type. Most “mystery” spreadsheet errors are text or type problems in disguise.</div></p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p>You can now clean duplicates, blanks, text, and types before analysing. Common mistakes: cleaning the only copy of the raw data, removing duplicates by eye instead of by key, and letting blanks quietly become zeros. Keep three habits: work on a copy, clean by rule not by eye, and note every decision. Clean data is not perfect data — it is data whose problems you know and have handled openly.</p>\n<p><strong>Import.</strong> Bringing data from another file or system into a spreadsheet or analysis tool. </p>\n<p><strong>Delimiter.</strong> The character that separates values in a text file, usually a comma in a CSV file. </p>\n<p><strong>Cleaning log.</strong> A short written record of what was changed during cleaning and why, kept with the analysis. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Work on a copy, clean by rule, document decisions. That is the whole cleaning discipline.</div></p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Data cleaning",
      "def": "Finding and fixing errors, duplicates, blanks, and inconsistencies in raw data before analysis."
    },
    {
      "term": "Duplicate",
      "def": "The same record appearing more than once in a dataset, which inflates counts and totals if kept."
    },
    {
      "term": "Missing value",
      "def": "A blank or absent entry where a value should be, which may mean zero, unknown, or not applicable."
    },
    {
      "term": "TRIM",
      "def": "A function that removes extra spaces from text, leaving single spaces between words."
    },
    {
      "term": "Data type",
      "def": "The kind of value a cell holds — number, text, or date — which decides what calculations it can join."
    },
    {
      "term": "Text number",
      "def": "A number stored as text, which looks numeric but will not sum or average until converted."
    },
    {
      "term": "Consistency",
      "def": "The same value always written the same way, so categories match and group correctly."
    },
    {
      "term": "Outlier (data entry)",
      "def": "A value far from the rest that may be a typing error, such as 9999 in a column of prices under 100."
    },
    {
      "term": "Validation",
      "def": "Rules that check data as it is entered or imported, rejecting values that cannot be right."
    },
    {
      "term": "Raw copy",
      "def": "An untouched copy of the original data kept so cleaning steps can be checked or undone."
    },
    {
      "term": "Deduplication",
      "def": "Removing duplicate records by a defined key so each real record appears once."
    },
    {
      "term": "Standardise",
      "def": "Rewriting values into one consistent form, such as one spelling and capitalisation for each category."
    },
    {
      "term": "Import",
      "def": "Bringing data from another file or system into a spreadsheet or analysis tool."
    },
    {
      "term": "Delimiter",
      "def": "The character that separates values in a text file, usually a comma in a CSV file."
    },
    {
      "term": "Cleaning log",
      "def": "A short written record of what was changed during cleaning and why, kept with the analysis."
    }
  ],
  "video": {
    "title": "10 Excel Data Cleaning Techniques You NEED Before Analyzing Data",
    "embedUrl": "https://www.youtube.com/embed/AQ-GBVyuAX4",
    "note": "Ten practical data-cleaning techniques. Try each one on a messy practice file and keep a cleaning log as you go.",
    "more": [
      {
        "title": "Excel Formulas and Functions Tutorial",
        "url": "https://www.youtube.com/watch?v=Jl0Qk63z2ZY"
      },
      {
        "title": "Pandas & Python for Data Analysis by Example – Full Course for Beginners",
        "url": "https://www.youtube.com/watch?v=gtjxAH8uaP0"
      },
      {
        "title": "Introduction to Statistics",
        "url": "https://www.youtube.com/watch?v=XZo4xyJXCak"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In your own words, explain what “Data cleaning” means and why it matters in this module. Use one example from the module.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Data cleaning — Finding and fixing errors, duplicates, blanks, and inconsistencies in raw data before analysis. Step 2: It matters because it supports this objective: Explain why raw data must be cleaned before analysis. Step 3: A good answer names the term correctly, explains it in plain words, and gives one real example from the module sections.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Compare “Duplicate” and “Missing value”. How are they different, and when would you use each one?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Duplicate — The same record appearing more than once in a dataset, which inflates counts and totals if kept. Step 2: Missing value — A blank or absent entry where a value should be, which may mean zero, unknown, or not applicable. Step 3: A good answer states both definitions accurately and gives one situation where each one is the right choice.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A customer list has 500 rows. Checking by customer number finds 35 duplicate rows and 12 rows with a blank email. After removing duplicates, how many unique customers remain? What percentage of the remaining rows have a blank email?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Unique customers = 500 − 35 = 465. Step 2: Blank-email share = 12 ÷ 465 ≈ 0.0258. Step 3: About 2.6% of unique customers have no email recorded.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A classmate says they do not understand this module's main idea: “Find and remove duplicate records safely.” Explain it to them in three short sentences, in plain words.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Start with the plain idea — Find and remove duplicate records safely. Step 2: Give one concrete example from the module sections. Step 3: End with what the classmate should be able to do or spot after learning it. A good answer uses no jargon without explaining it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Write a short scenario (3–4 sentences) in which someone gets “Text number” wrong, and explain what the correct understanding or action would be.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: The scenario shows the mistake clearly. Step 2: The correct view is: Text number — A number stored as text, which looks numeric but will not sum or average until converted. Step 3: The fix follows from that definition and from the module's accuracy and safety rules. A good answer names the mistake, the correct fact, and the correct action.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> What is the single most important accuracy or safety point in this module, and what could go wrong if someone ignores it?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Name the point — it comes from this module's objectives: Convert values stored as text into real numbers and dates. Step 2: Explain why it matters in plain words. Step 3: Describe one realistic consequence of ignoring it, and the correct habit instead. A good answer is specific to this module, not a general statement about being careful.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does the term “Data cleaning” mean?",
      "choices": [
        "Finding and fixing errors, duplicates, blanks, and inconsistencies in raw data before analysis.",
        "The same record appearing more than once in a dataset, which inflates counts and totals if kept.",
        "Bringing data from another file or system into a spreadsheet or analysis tool.",
        "A number stored as text, which looks numeric but will not sum or average until converted."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Data cleaning means: Finding and fixing errors, duplicates, blanks, and inconsistencies in raw data before analysis. (b) is the definition of Duplicate, not of Data cleaning. (c) is the definition of Import, not of Data cleaning. (d) is the definition of Text number, not of Data cleaning."
    },
    {
      "q": "Which term means: The kind of value a cell holds — number, text, or date — which decides what calculations it can join.",
      "choices": [
        "Import",
        "Data cleaning",
        "Data type",
        "TRIM"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Data type is the term for: The kind of value a cell holds — number, text, or date — which decides what calculations it can join. (a) Import means Bringing data from another file or system into a spreadsheet or analysis tool. (b) Data cleaning means Finding and fixing errors, duplicates, blanks, and inconsistencies in raw data before analysis. (d) TRIM means A function that removes extra spaces from text, leaving single spaces between words."
    },
    {
      "q": "Which of the following is TRUE about Validation?",
      "choices": [
        "The kind of value a cell holds — number, text, or date — which decides what calculations it can join.",
        "Rules that check data as it is entered or imported, rejecting values that cannot be right.",
        "A blank or absent entry where a value should be, which may mean zero, unknown, or not applicable.",
        "A short written record of what was changed during cleaning and why, kept with the analysis."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Validation: Rules that check data as it is entered or imported, rejecting values that cannot be right. (a) describes Data type, not Validation. (c) describes Missing value, not Validation. (d) describes Cleaning log, not Validation."
    },
    {
      "q": "Which term means: A blank or absent entry where a value should be, which may mean zero, unknown, or not applicable.",
      "choices": [
        "Delimiter",
        "Consistency",
        "Outlier (data entry)",
        "Missing value"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Missing value is the term for: A blank or absent entry where a value should be, which may mean zero, unknown, or not applicable. (a) Delimiter means The character that separates values in a text file, usually a comma in a CSV file. (b) Consistency means The same value always written the same way, so categories match and group correctly. (c) Outlier (data entry) means A value far from the rest that may be a typing error, such as 9999 in a column of prices under 100."
    },
    {
      "q": "What does the term “Standardise” mean?",
      "choices": [
        "The same value always written the same way, so categories match and group correctly.",
        "A blank or absent entry where a value should be, which may mean zero, unknown, or not applicable.",
        "Rewriting values into one consistent form, such as one spelling and capitalisation for each category.",
        "A value far from the rest that may be a typing error, such as 9999 in a column of prices under 100."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Standardise means: Rewriting values into one consistent form, such as one spelling and capitalisation for each category. (a) is the definition of Consistency, not of Standardise. (b) is the definition of Missing value, not of Standardise. (d) is the definition of Outlier (data entry), not of Standardise."
    },
    {
      "q": "Which of the following is TRUE about Consistency?",
      "choices": [
        "The same value always written the same way, so categories match and group correctly.",
        "The character that separates values in a text file, usually a comma in a CSV file.",
        "A value far from the rest that may be a typing error, such as 9999 in a column of prices under 100.",
        "An untouched copy of the original data kept so cleaning steps can be checked or undone."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Consistency: The same value always written the same way, so categories match and group correctly. (b) describes Delimiter, not Consistency. (c) describes Outlier (data entry), not Consistency. (d) describes Raw copy, not Consistency."
    },
    {
      "q": "Before cleaning a sales file, Priya saves an untouched copy named sales_raw.csv. Why?",
      "choices": [
        "To make the file smaller",
        "Because spreadsheets require two files",
        "To hide the data from colleagues",
        "So cleaning steps can be checked or undone against the original"
      ],
      "answer": 3,
      "explanation": "Correct: (d). A raw copy lets anyone verify or reverse cleaning decisions. (a) is wrong: a copy does not shrink anything. (b) is wrong: no such requirement exists. (c) is wrong: the copy is for transparency, not secrecy."
    },
    {
      "q": "A region column contains “North”, “north”, and “North ” (with a trailing space). A COUNTIF for “North” undercounts. What is the correct fix?",
      "choices": [
        "Add the three counts together by hand each time",
        "Standardise the values — trim spaces and use one capitalisation — then count",
        "Delete the rows that do not match",
        "Change COUNTIF to SUM"
      ],
      "answer": 1,
      "explanation": "Correct: (b). The computer treats the three spellings as different values, so cleaning them into one form fixes every count at once. (a) is wrong: manual patching breaks again next month. (c) is wrong: deleting valid rows loses data. (d) is wrong: SUM cannot count categories."
    }
  ],
  "studyGuide": "\n<h3>Module 4 — Cleaning Data: Duplicates, Blanks, Text & Types: Quick Reference</h3>\n<p><strong>Core idea:</strong> Explain why raw data must be cleaned before analysis.</p>\n<p><strong>Key terms:</strong> Data cleaning · Duplicate · Missing value · TRIM · Data type · Text number · Consistency · Outlier (data entry).</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Explain why raw data must be cleaned before analysis.</li>\n<li>Find and remove duplicate records safely.</li>\n<li>Handle blank cells without silently distorting results.</li>\n</ul>\n<p><strong>Watch out:</strong> Never clean the only copy of raw data — always keep an untouched original.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
