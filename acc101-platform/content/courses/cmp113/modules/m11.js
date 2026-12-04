// cmp113 - Module 11: Python & pandas: Data Analysis With Code
module.exports = {
  "number": 11,
  "slug": "python-and-pandas",
  "title": "Python & pandas: Data Analysis With Code",
  "estTime": "3–4 hours",
  "objectives": [
    "Explain what pandas is and why analysts use code for repeatable analysis.",
    "Describe a DataFrame, a Series, and the read_csv step.",
    "Filter, sort, and group data with pandas operations.",
    "Explain why this app cannot run code and where to run Python instead.",
    "Read a short pandas script and predict its output."
  ],
  "sections": [
    {
      "heading": "Why Code, When Spreadsheets Exist?",
      "html": "<p>Spreadsheets are excellent for exploring small tables by hand. Code wins when the same analysis must run every week on fresh data, when files grow past comfortable clicking, or when every step must be recorded and repeatable. A script is a recipe: run it again next month and the cleaning, grouping, and charting happen identically. That repeatability is why analysts learn pandas.</p>\n<p><strong>Python.</strong> A popular, beginner-friendly programming language widely used for data analysis. </p>\n<p><strong>pandas.</strong> A Python library for working with tabular data, built around the DataFrame. </p>\n<p><strong>DataFrame.</strong> The pandas table object: rows and columns of labelled data, like a tidy spreadsheet table. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Spreadsheets explore; scripts repeat. When the analysis must run again, write it as code.</div></p>\n"
    },
    {
      "heading": "DataFrames: Tables in Python",
      "html": "<p>pandas is a Python library for tabular data. Its central object, the DataFrame, is a table with rows, columns, and labels — the tidy table from Module 1, living in code. A Series is one column of that table. Loading data is one line: pd.read_csv(\"sales.csv\") turns a CSV file into a DataFrame ready for work.</p>\n<p><strong>Series.</strong> One column of a DataFrame, holding a single variable’s values. </p>\n<p><strong>read_csv.</strong> The pandas function that loads a CSV file into a DataFrame. </p>\n<p><strong>Script.</strong> A saved file of code instructions that can be run repeatedly to perform the same analysis. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> A DataFrame is a tidy table in code; read_csv loads it in one line.</div></p>\n"
    },
    {
      "heading": "Filtering, Sorting, and Grouping in Code",
      "html": "<p>The operations mirror spreadsheet skills. Filtering selects rows where a condition holds: df[df[\"region\"]==\"North\"]. Sorting orders rows by a column. Grouping — df.groupby(\"region\")[\"sales\"].sum() — is the pivot table in one line, producing totals per group. Every spreadsheet idea you already know has a pandas twin; only the spelling changes.</p>\n<p><strong>groupby.</strong> The pandas operation that groups rows by a category so each group can be summarised, like a pivot table. </p>\n<p><strong>Boolean filter.</strong> Selecting rows by a true-or-false condition, such as df[df[\"sales\"]>100]. </p>\n<p><strong>Method.</strong> A function attached to an object, called with a dot, such as df.sort_values(\"sales\"). </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Filter, sort, groupby: the spreadsheet moves you know, written as code.</div></p>\n"
    },
    {
      "heading": "Running Python: What This App Cannot Do",
      "html": "<p>This app teaches knowledge only — it cannot run or grade code. To practise, install Python and an editor such as VS Code on your own computer; both are free. Run each example from this module there, change a value, and watch the output change. Reading code here builds understanding; running it there builds skill. Both halves matter.</p>\n<p><strong>Index.</strong> The row labels of a DataFrame, used to identify and align records. </p>\n<p><strong>Library.</strong> A reusable collection of code, such as pandas, that adds ready-made tools to a language. </p>\n<p><strong>Notebook.</strong> An interactive document mixing code, output, and notes, commonly used for exploratory analysis. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> This app cannot run code. Install free Python and VS Code, and run every example yourself.</div></p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p>You can now read a short pandas script and predict what it produces. Common beginner mistakes: forgetting that filtering returns a new table rather than changing the original, mismatching column names by one letter or space, and grouping before cleaning so “North” and “north” become separate groups. Clean first, group second — in code exactly as in spreadsheets.</p>\n<p><strong>Reproducibility.</strong> The property that running the same script on the same data gives the same result every time. </p>\n<p><strong>Syntax.</strong> The exact spelling and punctuation rules a programming language requires. </p>\n<p><strong>Output.</strong> What a program produces when run, such as a printed table or a saved chart. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Clean before you group, in pandas as in spreadsheets. Code repeats your mistakes faithfully, too.</div></p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Python",
      "def": "A popular, beginner-friendly programming language widely used for data analysis."
    },
    {
      "term": "pandas",
      "def": "A Python library for working with tabular data, built around the DataFrame."
    },
    {
      "term": "DataFrame",
      "def": "The pandas table object: rows and columns of labelled data, like a tidy spreadsheet table."
    },
    {
      "term": "Series",
      "def": "One column of a DataFrame, holding a single variable’s values."
    },
    {
      "term": "read_csv",
      "def": "The pandas function that loads a CSV file into a DataFrame."
    },
    {
      "term": "Script",
      "def": "A saved file of code instructions that can be run repeatedly to perform the same analysis."
    },
    {
      "term": "groupby",
      "def": "The pandas operation that groups rows by a category so each group can be summarised, like a pivot table."
    },
    {
      "term": "Boolean filter",
      "def": "Selecting rows by a true-or-false condition, such as df[df[\"sales\"]>100]."
    },
    {
      "term": "Method",
      "def": "A function attached to an object, called with a dot, such as df.sort_values(\"sales\")."
    },
    {
      "term": "Index",
      "def": "The row labels of a DataFrame, used to identify and align records."
    },
    {
      "term": "Library",
      "def": "A reusable collection of code, such as pandas, that adds ready-made tools to a language."
    },
    {
      "term": "Notebook",
      "def": "An interactive document mixing code, output, and notes, commonly used for exploratory analysis."
    },
    {
      "term": "Reproducibility",
      "def": "The property that running the same script on the same data gives the same result every time."
    },
    {
      "term": "Syntax",
      "def": "The exact spelling and punctuation rules a programming language requires."
    },
    {
      "term": "Output",
      "def": "What a program produces when run, such as a printed table or a saved chart."
    }
  ],
  "video": {
    "title": "Complete Python Pandas Data Science Tutorial! (Reading CSV/Excel files, Sorting, Filtering, Groupby)",
    "embedUrl": "https://www.youtube.com/embed/vmEHCJofslg",
    "note": "A complete pandas tutorial covering reading files, sorting, filtering, and groupby. Run the examples in your own editor as you watch.",
    "more": [
      {
        "title": "Python Pandas Tutorial (Part 1): Getting Started with Data Analysis - Installation and Loading Data",
        "url": "https://www.youtube.com/watch?v=ZyhVh-qRZPA"
      },
      {
        "title": "Pandas & Python for Data Analysis by Example – Full Course for Beginners",
        "url": "https://www.youtube.com/watch?v=gtjxAH8uaP0"
      },
      {
        "title": "Python for Beginners – Full Course [Programming Tutorial]",
        "url": "https://www.youtube.com/watch?v=eWRfhZUzrAc"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In your own words, explain what “Python” means and why it matters in this module. Use one example from the module.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Python — A popular, beginner-friendly programming language widely used for data analysis. Step 2: It matters because it supports this objective: Explain what pandas is and why analysts use code for repeatable analysis. Step 3: A good answer names the term correctly, explains it in plain words, and gives one real example from the module sections.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Compare “pandas” and “DataFrame”. How are they different, and when would you use each one?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: pandas — A Python library for working with tabular data, built around the DataFrame. Step 2: DataFrame — The pandas table object: rows and columns of labelled data, like a tidy spreadsheet table. Step 3: A good answer states both definitions accurately and gives one situation where each one is the right choice.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A DataFrame has 1,000 rows. The filter df[df[\"region\"]==\"North\"] keeps 260 rows, and grouping those by product gives 13 groups. If North sales total 52,000, what is the average North sale per row, and what does the groupby result contain?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Average per North row = 52,000 ÷ 260 = 200. Step 2: The groupby result contains one row per product group — 13 rows — each with that product’s summarised North sales. Step 3: Filtering first, then grouping, mirrors filter-then-pivot in a spreadsheet.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A classmate says they do not understand this module's main idea: “Describe a DataFrame, a Series, and the read_csv step.” Explain it to them in three short sentences, in plain words.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Start with the plain idea — Describe a DataFrame, a Series, and the read_csv step. Step 2: Give one concrete example from the module sections. Step 3: End with what the classmate should be able to do or spot after learning it. A good answer uses no jargon without explaining it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Write a short scenario (3–4 sentences) in which someone gets “Script” wrong, and explain what the correct understanding or action would be.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: The scenario shows the mistake clearly. Step 2: The correct view is: Script — A saved file of code instructions that can be run repeatedly to perform the same analysis. Step 3: The fix follows from that definition and from the module's accuracy and safety rules. A good answer names the mistake, the correct fact, and the correct action.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> What is the single most important accuracy or safety point in this module, and what could go wrong if someone ignores it?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Name the point — it comes from this module's objectives: Read a short pandas script and predict its output. Step 2: Explain why it matters in plain words. Step 3: Describe one realistic consequence of ignoring it, and the correct habit instead. A good answer is specific to this module, not a general statement about being careful.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does the term “Python” mean?",
      "choices": [
        "A popular, beginner-friendly programming language widely used for data analysis.",
        "A reusable collection of code, such as pandas, that adds ready-made tools to a language.",
        "A function attached to an object, called with a dot, such as df.sort_values(\"sales\").",
        "What a program produces when run, such as a printed table or a saved chart."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Python means: A popular, beginner-friendly programming language widely used for data analysis. (b) is the definition of Library, not of Python. (c) is the definition of Method, not of Python. (d) is the definition of Output, not of Python."
    },
    {
      "q": "Which term means: The pandas function that loads a CSV file into a DataFrame.",
      "choices": [
        "Notebook",
        "Boolean filter",
        "read_csv",
        "Series"
      ],
      "answer": 2,
      "explanation": "Correct: (c). read_csv is the term for: The pandas function that loads a CSV file into a DataFrame. (a) Notebook means An interactive document mixing code, output, and notes, commonly used for exploratory analysis. (b) Boolean filter means Selecting rows by a true-or-false condition, such as df[df[\"sales\"]>100]. (d) Series means One column of a DataFrame, holding a single variable’s values."
    },
    {
      "q": "Which of the following is TRUE about Method?",
      "choices": [
        "The pandas operation that groups rows by a category so each group can be summarised, like a pivot table.",
        "A function attached to an object, called with a dot, such as df.sort_values(\"sales\").",
        "The row labels of a DataFrame, used to identify and align records.",
        "The pandas function that loads a CSV file into a DataFrame."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Method: A function attached to an object, called with a dot, such as df.sort_values(\"sales\"). (a) describes groupby, not Method. (c) describes Index, not Method. (d) describes read_csv, not Method."
    },
    {
      "q": "Which term means: The pandas table object: rows and columns of labelled data, like a tidy spreadsheet table.",
      "choices": [
        "Output",
        "Script",
        "pandas",
        "DataFrame"
      ],
      "answer": 3,
      "explanation": "Correct: (d). DataFrame is the term for: The pandas table object: rows and columns of labelled data, like a tidy spreadsheet table. (a) Output means What a program produces when run, such as a printed table or a saved chart. (b) Script means A saved file of code instructions that can be run repeatedly to perform the same analysis. (c) pandas means A Python library for working with tabular data, built around the DataFrame."
    },
    {
      "q": "What does the term “Notebook” mean?",
      "choices": [
        "A Python library for working with tabular data, built around the DataFrame.",
        "The property that running the same script on the same data gives the same result every time.",
        "An interactive document mixing code, output, and notes, commonly used for exploratory analysis.",
        "The pandas function that loads a CSV file into a DataFrame."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Notebook means: An interactive document mixing code, output, and notes, commonly used for exploratory analysis. (a) is the definition of pandas, not of Notebook. (b) is the definition of Reproducibility, not of Notebook. (d) is the definition of read_csv, not of Notebook."
    },
    {
      "q": "Which of the following is TRUE about groupby?",
      "choices": [
        "The pandas operation that groups rows by a category so each group can be summarised, like a pivot table.",
        "The pandas function that loads a CSV file into a DataFrame.",
        "The property that running the same script on the same data gives the same result every time.",
        "A Python library for working with tabular data, built around the DataFrame."
      ],
      "answer": 0,
      "explanation": "Correct: (a). groupby: The pandas operation that groups rows by a category so each group can be summarised, like a pivot table. (b) describes read_csv, not groupby. (c) describes Reproducibility, not groupby. (d) describes pandas, not groupby."
    },
    {
      "q": "A script runs df.groupby(\"region\")[\"sales\"].sum() on data where region contains both “North” and “north”. What happens?",
      "choices": [
        "pandas merges them automatically",
        "The script crashes",
        "Only the first group is kept",
        "They form two separate groups, splitting the North total"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Grouping treats different spellings as different categories, so the total splits. (a) is wrong: pandas does not guess that spellings match. (b) is wrong: the script runs fine — the result is silently wrong. (c) is wrong: both groups appear in the output."
    },
    {
      "q": "Why does this course tell you to install Python and VS Code instead of running code in the app?",
      "choices": [
        "The app charges for code execution",
        "The app teaches knowledge only and cannot run or grade code, so practice happens in a real editor on your computer",
        "Python only works inside VS Code",
        "Spreadsheets cannot open CSV files"
      ],
      "answer": 1,
      "explanation": "Correct: (b). The app cannot run or grade code; free Python and VS Code on your own machine are where examples are run. (a) is wrong: there is no such charge. (c) is wrong: Python runs in many editors. (d) is wrong: spreadsheets open CSV files readily."
    }
  ],
  "studyGuide": "\n<h3>Module 11 — Python & pandas: Data Analysis With Code: Quick Reference</h3>\n<p><strong>Core idea:</strong> Explain what pandas is and why analysts use code for repeatable analysis.</p>\n<p><strong>Key terms:</strong> Python · pandas · DataFrame · Series · read_csv · Script · groupby · Boolean filter.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Explain what pandas is and why analysts use code for repeatable analysis.</li>\n<li>Describe a DataFrame, a Series, and the read_csv step.</li>\n<li>Filter, sort, and group data with pandas operations.</li>\n</ul>\n<p><strong>Watch out:</strong> This app cannot run code — install free Python and VS Code and run every example yourself.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
