// cmp113 - Module 1: Thinking in Data: Questions, Tables & Tidy Data
module.exports = {
  "number": 1,
  "slug": "thinking-in-data",
  "title": "Thinking in Data: Questions, Tables & Tidy Data",
  "estTime": "3–4 hours",
  "objectives": [
    "Explain what data analysis is and the steps of a simple analysis.",
    "Describe a tidy table: one row per record, one column per variable.",
    "Tell the difference between a record, a field, and a value.",
    "Choose a question that data can actually answer.",
    "Explain why the question comes before the tool."
  ],
  "sections": [
    {
      "heading": "Start With a Question, Not a Spreadsheet",
      "html": "<p>Data analysis begins with a decision someone needs to make. A shop owner asking “which products should I stop stocking?” has a question data can answer; opening a spreadsheet and staring at numbers does not. Write the question down in plain words first, because every later step — what to collect, what to clean, what to chart — depends on it.</p>\n<p><strong>Data.</strong> Facts recorded in a structured way, such as numbers, words, or dates in a table. </p>\n<p><strong>Data analysis.</strong> The process of inspecting and summarising data to answer a question or support a decision. </p>\n<p><strong>Record.</strong> One row in a table: all the facts about a single thing, such as one sale or one customer. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> A clear question turns a pile of numbers into an analysis. Without one, you are just looking at numbers.</div></p>\n"
    },
    {
      "heading": "Rows, Columns, and Tidy Data",
      "html": "<p>Most useful data fits in a table. In a tidy table, each row is one record (one sale, one customer, one day), each column is one variable (date, product, price), and each cell holds one value. Tidy data is boring on purpose: because every table follows the same rules, the same tools work on all of them.</p>\n<p><strong>Field.</strong> One column in a table: a single kind of fact recorded for every record, such as price or date. </p>\n<p><strong>Value.</strong> The single piece of information stored in one cell, where a row and a column meet. </p>\n<p><strong>Tidy data.</strong> Data organised so each row is one record, each column is one variable, and each cell holds one value. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> One row per record, one column per variable, one value per cell. That is tidy data.</div></p>\n"
    },
    {
      "heading": "Kinds of Data: Numbers, Categories, and Dates",
      "html": "<p>Columns come in kinds, and the kind decides what maths makes sense. A price is a number you can add and average. A product name is a category you can count and group. A date is a point in time you can sort and subtract. Averaging product names or adding dates produces nonsense, so name each column’s kind before you calculate anything.</p>\n<p><strong>Variable.</strong> A field whose values can differ from record to record, such as the price of each sale. </p>\n<p><strong>Numeric data.</strong> Data made of numbers that can be added, averaged, or compared by size, such as prices or counts. </p>\n<p><strong>Categorical data.</strong> Data made of labels or groups, such as product names or regions, which can be counted but not averaged. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Numbers get averaged, categories get counted, dates get sorted. Mixing up the kinds is the fastest route to a wrong answer.</div></p>\n"
    },
    {
      "heading": "The Five Steps of a Simple Analysis",
      "html": "<p>A simple analysis runs in five steps: ask the question, gather the data, clean it, analyse it, and communicate the answer. Beginners usually rush to step four. Professionals spend most of their time on steps one to three, because a perfect calculation on the wrong data still gives the wrong answer.</p>\n<p><strong>Date data.</strong> Data that records points in time, which can be sorted and subtracted to find durations. </p>\n<p><strong>Dataset.</strong> A collection of related data, usually one table or a set of tables about the same subject. </p>\n<p><strong>CSV file.</strong> A plain-text file that stores a table as rows of values separated by commas; almost every data tool can open one. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Ask, gather, clean, analyse, communicate — in that order, every time.</div></p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p>You can now describe data analysis as answering a question with a tidy table, and you know the five steps. The most common beginner mistake is collecting data before knowing the question, which wastes time and often collects the wrong columns entirely. The second is untidy data: totals typed inside the data, merged cells, and two facts crammed into one cell.</p>\n<p><strong>Spreadsheet.</strong> A program for working with data in a grid of rows and columns, such as Excel or Google Sheets. </p>\n<p><strong>Analysis question.</strong> The specific decision or problem an analysis is meant to answer, stated in plain words before work begins. </p>\n<p><strong>Raw data.</strong> Data as it was first collected, before any cleaning, sorting, or calculation has been done. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Question first, tidy table second, tools third. Keep that order and most beginner errors disappear.</div></p>\n"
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
      "term": "Tidy data",
      "def": "Data organised so each row is one record, each column is one variable, and each cell holds one value."
    },
    {
      "term": "Variable",
      "def": "A field whose values can differ from record to record, such as the price of each sale."
    },
    {
      "term": "Numeric data",
      "def": "Data made of numbers that can be added, averaged, or compared by size, such as prices or counts."
    },
    {
      "term": "Categorical data",
      "def": "Data made of labels or groups, such as product names or regions, which can be counted but not averaged."
    },
    {
      "term": "Date data",
      "def": "Data that records points in time, which can be sorted and subtracted to find durations."
    },
    {
      "term": "Dataset",
      "def": "A collection of related data, usually one table or a set of tables about the same subject."
    },
    {
      "term": "CSV file",
      "def": "A plain-text file that stores a table as rows of values separated by commas; almost every data tool can open one."
    },
    {
      "term": "Spreadsheet",
      "def": "A program for working with data in a grid of rows and columns, such as Excel or Google Sheets."
    },
    {
      "term": "Analysis question",
      "def": "The specific decision or problem an analysis is meant to answer, stated in plain words before work begins."
    },
    {
      "term": "Raw data",
      "def": "Data as it was first collected, before any cleaning, sorting, or calculation has been done."
    }
  ],
  "video": {
    "title": "Introduction to Statistics",
    "embedUrl": "https://www.youtube.com/embed/XZo4xyJXCak",
    "note": "An introduction to statistics and data. Watch how the presenter turns raw numbers into answers, and note how every example starts with a question.",
    "more": [
      {
        "title": "Statistical questions | Data and statistics | 6th grade | Khan Academy",
        "url": "https://www.youtube.com/watch?v=OjzfQDFf7Uk"
      },
      {
        "title": "3. SQL Tables, Rows and Columns Explained for Beginners | SQL Tutorial",
        "url": "https://www.youtube.com/watch?v=VRylLmD7LBA"
      },
      {
        "title": "What is FRED? | Federal Reserve Economic Data",
        "url": "https://www.youtube.com/watch?v=1GKe5ghKJMc"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In your own words, explain what “Data” means and why it matters in this module. Use one example from the module.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Data — Facts recorded in a structured way, such as numbers, words, or dates in a table. Step 2: It matters because it supports this objective: Explain what data analysis is and the steps of a simple analysis. Step 3: A good answer names the term correctly, explains it in plain words, and gives one real example from the module sections.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Compare “Data analysis” and “Record”. How are they different, and when would you use each one?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Data analysis — The process of inspecting and summarising data to answer a question or support a decision. Step 2: Record — One row in a table: all the facts about a single thing, such as one sale or one customer. Step 3: A good answer states both definitions accurately and gives one situation where each one is the right choice.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A tidy sales table has 240 records and 6 fields. How many values does the table hold in total? Show your working.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Each record has one value per field, so values = records × fields. Step 2: 240 × 6 = 1,440. Step 3: The table holds 1,440 values.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A classmate says they do not understand this module's main idea: “Describe a tidy table: one row per record, one column per variable.” Explain it to them in three short sentences, in plain words.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Start with the plain idea — Describe a tidy table: one row per record, one column per variable. Step 2: Give one concrete example from the module sections. Step 3: End with what the classmate should be able to do or spot after learning it. A good answer uses no jargon without explaining it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Write a short scenario (3–4 sentences) in which someone gets “Tidy data” wrong, and explain what the correct understanding or action would be.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: The scenario shows the mistake clearly. Step 2: The correct view is: Tidy data — Data organised so each row is one record, each column is one variable, and each cell holds one value. Step 3: The fix follows from that definition and from the module's accuracy and safety rules. A good answer names the mistake, the correct fact, and the correct action.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> What is the single most important accuracy or safety point in this module, and what could go wrong if someone ignores it?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Name the point — it comes from this module's objectives: Explain why the question comes before the tool. Step 2: Explain why it matters in plain words. Step 3: Describe one realistic consequence of ignoring it, and the correct habit instead. A good answer is specific to this module, not a general statement about being careful.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does the term “Data” mean?",
      "choices": [
        "Facts recorded in a structured way, such as numbers, words, or dates in a table.",
        "A field whose values can differ from record to record, such as the price of each sale.",
        "Data made of numbers that can be added, averaged, or compared by size, such as prices or counts.",
        "Data as it was first collected, before any cleaning, sorting, or calculation has been done."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Data means: Facts recorded in a structured way, such as numbers, words, or dates in a table. (b) is the definition of Variable, not of Data. (c) is the definition of Numeric data, not of Data. (d) is the definition of Raw data, not of Data."
    },
    {
      "q": "Which term means: The single piece of information stored in one cell, where a row and a column meet.",
      "choices": [
        "Dataset",
        "Tidy data",
        "Value",
        "Field"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Value is the term for: The single piece of information stored in one cell, where a row and a column meet. (a) Dataset means A collection of related data, usually one table or a set of tables about the same subject. (b) Tidy data means Data organised so each row is one record, each column is one variable, and each cell holds one value. (d) Field means One column in a table: a single kind of fact recorded for every record, such as price or date."
    },
    {
      "q": "Which of the following is TRUE about Categorical data?",
      "choices": [
        "A program for working with data in a grid of rows and columns, such as Excel or Google Sheets.",
        "Data made of labels or groups, such as product names or regions, which can be counted but not averaged.",
        "A plain-text file that stores a table as rows of values separated by commas; almost every data tool can open one.",
        "Data made of numbers that can be added, averaged, or compared by size, such as prices or counts."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Categorical data: Data made of labels or groups, such as product names or regions, which can be counted but not averaged. (a) describes Spreadsheet, not Categorical data. (c) describes CSV file, not Categorical data. (d) describes Numeric data, not Categorical data."
    },
    {
      "q": "Which term means: One row in a table: all the facts about a single thing, such as one sale or one customer.",
      "choices": [
        "Data analysis",
        "Value",
        "Date data",
        "Record"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Record is the term for: One row in a table: all the facts about a single thing, such as one sale or one customer. (a) Data analysis means The process of inspecting and summarising data to answer a question or support a decision. (b) Value means The single piece of information stored in one cell, where a row and a column meet. (c) Date data means Data that records points in time, which can be sorted and subtracted to find durations."
    },
    {
      "q": "What does the term “CSV file” mean?",
      "choices": [
        "A program for working with data in a grid of rows and columns, such as Excel or Google Sheets.",
        "Data that records points in time, which can be sorted and subtracted to find durations.",
        "A plain-text file that stores a table as rows of values separated by commas; almost every data tool can open one.",
        "Data organised so each row is one record, each column is one variable, and each cell holds one value."
      ],
      "answer": 2,
      "explanation": "Correct: (c). CSV file means: A plain-text file that stores a table as rows of values separated by commas; almost every data tool can open one. (a) is the definition of Spreadsheet, not of CSV file. (b) is the definition of Date data, not of CSV file. (d) is the definition of Tidy data, not of CSV file."
    },
    {
      "q": "Which of the following is TRUE about Variable?",
      "choices": [
        "A field whose values can differ from record to record, such as the price of each sale.",
        "A collection of related data, usually one table or a set of tables about the same subject.",
        "A plain-text file that stores a table as rows of values separated by commas; almost every data tool can open one.",
        "Data made of numbers that can be added, averaged, or compared by size, such as prices or counts."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Variable: A field whose values can differ from record to record, such as the price of each sale. (b) describes Dataset, not Variable. (c) describes CSV file, not Variable. (d) describes Numeric data, not Variable."
    },
    {
      "q": "Maya wants to know whether her bakery sells more on weekends. What should she do first?",
      "choices": [
        "Buy chart software and make a dashboard",
        "Average every number in her sales file",
        "Delete old records so the file is smaller",
        "Write down the exact question and what data would answer it"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Analysis starts with the question: comparing weekend and weekday sales needs daily sales totals grouped by day type. (a) is wrong: tools come after the question. (b) is wrong: averaging everything answers no specific question. (c) is wrong: deleting records destroys evidence she may need."
    },
    {
      "q": "A table has one row per customer, but the “address” cell contains street, city, and postcode together. What is wrong with this table?",
      "choices": [
        "Nothing — one cell can hold several facts",
        "It is not tidy: one cell holds three values that should be separate fields",
        "It has too many records",
        "The customer names should be numbers"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Tidy data keeps one value per cell, so street, city, and postcode belong in separate fields. (a) is wrong: cramming values together breaks sorting and filtering by city. (c) is wrong: the number of records is not the problem. (d) is wrong: names are correctly categorical data."
    }
  ],
  "studyGuide": "\n<h3>Module 1 — Thinking in Data: Questions, Tables & Tidy Data: Quick Reference</h3>\n<p><strong>Core idea:</strong> Explain what data analysis is and the steps of a simple analysis.</p>\n<p><strong>Key terms:</strong> Data · Data analysis · Record · Field · Value · Tidy data · Variable · Numeric data.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Explain what data analysis is and the steps of a simple analysis.</li>\n<li>Describe a tidy table: one row per record, one column per variable.</li>\n<li>Tell the difference between a record, a field, and a value.</li>\n</ul>\n<p><strong>Watch out:</strong> Do not collect or clean data before you can state the question in one sentence.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
