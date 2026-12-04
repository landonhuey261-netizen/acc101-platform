// cmp199 - Module 9: Data Analysis Review: pandas, Ethics & Reporting
module.exports = {
  "number": 9,
  "slug": "data-review-pandas-ethics-reporting",
  "title": "Data Analysis Review: pandas, Ethics & Reporting",
  "estTime": "3–4 hours",
  "objectives": [
    "Read pandas operations: read_csv, boolean filters, groupby.",
    "Explain why scripts beat manual repetition for recurring analysis.",
    "Apply data minimisation and anonymisation before sharing.",
    "Build a message-first report with honest limits.",
    "State what this app cannot do and where real practice happens."
  ],
  "sections": [
    {
      "heading": "pandas Logic, Reviewed",
      "html": "<p>read_csv loads a table into a DataFrame; boolean filters select rows by condition; groupby summarises per category like a pivot. The exam tests reading code: given a snippet, predict the output. Clean before grouping — “North” and “north” split totals in code exactly as in spreadsheets. This app cannot run code; real practice happens in free Python and VS Code.</p>\n<p><strong>Python.</strong> A popular, beginner-friendly programming language widely used for data analysis. </p>\n<p><strong>pandas.</strong> A Python library for working with tabular data, built around the DataFrame. </p>\n<p><strong>DataFrame.</strong> The pandas table object: rows and columns of labelled data, like a tidy spreadsheet table. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> read_csv, filter, groupby — predict outputs. Clean before grouping, in code as in sheets.</div></p>\n"
    },
    {
      "heading": "Ethics and Privacy, Reviewed",
      "html": "<p>Privacy protects personal information; ethics governs fair use. Minimise collection, anonymise before sharing, merge groups too small to protect individuals, and remember combinations can re-identify. Ethics scenarios ask what may be shared and what must be withheld; the safe answer shares summaries, not raw personal data.</p>\n<p><strong>Series.</strong> One column of a DataFrame, holding a single variable’s values. </p>\n<p><strong>read_csv.</strong> The pandas function that loads a CSV file into a DataFrame. </p>\n<p><strong>Data privacy.</strong> Protecting personal information by controlling how it is collected, stored, accessed, shared, and deleted. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Minimise, anonymise, merge small groups. Share summaries, never raw personal data.</div></p>\n"
    },
    {
      "heading": "Reporting, Reviewed",
      "html": "<p>Dashboards carry few numbers, each with a comparison; reports lead with the takeaway and state sources, coverage, and data dates. A takeaway must claim no more than the numbers support. Reporting scenarios test overclaiming: the dramatic sentence the data cannot carry is always the wrong choice.</p>\n<p><strong>Data ethics.</strong> Using data fairly and responsibly, beyond merely obeying the law. </p>\n<p><strong>Personal data.</strong> Information relating to an identifiable person, such as a name, email address, or location. </p>\n<p><strong>Data minimisation.</strong> Collecting only the data a stated purpose actually needs. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Few numbers with comparisons; takeaways sized to evidence; sources and limits stated.</div></p>\n"
    },
    {
      "heading": "Computed Review",
      "html": "<p>Expect filter percentages, groupby averages, and small-group merging calculations. Percentages divide part by whole; group averages divide group totals by group counts; merged-group rates recompute from combined counts, never by averaging percentages. That last trap — averaging percentages — is a favourite.</p>\n<p><strong>Consent.</strong> A person’s clear agreement to a specific use of their data, given with understanding of that use. </p>\n<p><strong>Dashboard.</strong> A one-screen display of the key numbers needed to monitor or run something, designed for a quick glance. </p>\n<p><strong>KPI.</strong> A key performance indicator: one of a few chosen measures that track progress toward a goal. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Recompute merged rates from counts. Never average percentages.</div></p>\n"
    },
    {
      "heading": "Module Recap and Exam Tactics",
      "html": "<p>This review covers cmp113 Modules 8, 11, and 12. The data exam ends with ethics and reporting scenarios where the responsible, limited claim wins. When two answers both compute correctly, choose the one that protects people and states its limits.</p>\n<p><strong>Metric.</strong> A measured number used to track something, such as orders per day or average basket value. </p>\n<p><strong>Target.</strong> The value a metric is aiming for, shown beside the actual value so progress can be judged. </p>\n<p><strong>Comparison period.</strong> The earlier period a current number is measured against, such as the same month last year. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> When computations tie, choose the answer that protects people and states its limits.</div></p>\n"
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
      "term": "Data privacy",
      "def": "Protecting personal information by controlling how it is collected, stored, accessed, shared, and deleted."
    },
    {
      "term": "Data ethics",
      "def": "Using data fairly and responsibly, beyond merely obeying the law."
    },
    {
      "term": "Personal data",
      "def": "Information relating to an identifiable person, such as a name, email address, or location."
    },
    {
      "term": "Data minimisation",
      "def": "Collecting only the data a stated purpose actually needs."
    },
    {
      "term": "Consent",
      "def": "A person’s clear agreement to a specific use of their data, given with understanding of that use."
    },
    {
      "term": "Dashboard",
      "def": "A one-screen display of the key numbers needed to monitor or run something, designed for a quick glance."
    },
    {
      "term": "KPI",
      "def": "A key performance indicator: one of a few chosen measures that track progress toward a goal."
    },
    {
      "term": "Metric",
      "def": "A measured number used to track something, such as orders per day or average basket value."
    },
    {
      "term": "Target",
      "def": "The value a metric is aiming for, shown beside the actual value so progress can be judged."
    },
    {
      "term": "Comparison period",
      "def": "The earlier period a current number is measured against, such as the same month last year."
    }
  ],
  "video": {
    "title": "Complete Python Pandas Data Science Tutorial! (Reading CSV/Excel files, Sorting, Filtering, Groupby)",
    "embedUrl": "https://www.youtube.com/embed/vmEHCJofslg",
    "note": "pandas and data-ethics reviews. Predict each script’s output before it runs.",
    "more": [
      {
        "title": "Pandas & Python for Data Analysis by Example – Full Course for Beginners",
        "url": "https://www.youtube.com/watch?v=gtjxAH8uaP0"
      },
      {
        "title": "Data Privacy and Ethics Explained | How Companies Use Your Data",
        "url": "https://www.youtube.com/watch?v=a2ARXWLtszY"
      },
      {
        "title": "The best stats you've ever seen - Hans Rosling",
        "url": "https://www.youtube.com/watch?v=usdJgEwMinM"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In your own words, explain what “Python” means and why it matters in this module. Use one example from the module.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Python — A popular, beginner-friendly programming language widely used for data analysis. Step 2: It matters because it supports this objective: Read pandas operations: read_csv, boolean filters, groupby. Step 3: A good answer names the term correctly, explains it in plain words, and gives one real example from the module sections.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Compare “pandas” and “DataFrame”. How are they different, and when would you use each one?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: pandas — A Python library for working with tabular data, built around the DataFrame. Step 2: DataFrame — The pandas table object: rows and columns of labelled data, like a tidy spreadsheet table. Step 3: A good answer states both definitions accurately and gives one situation where each one is the right choice.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Group A: 5 dissatisfied of 20. Group B: 1 dissatisfied of 10. A report averages the percentages (25% and 10%) to claim 17.5%. What is the correct combined rate?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Combined dissatisfied = 5 + 1 = 6; combined people = 20 + 10 = 30. Step 2: Correct rate = 6 ÷ 30 = 20%. Step 3: Averaging percentages (17.5%) is wrong because the groups differ in size; recompute from counts.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A classmate says they do not understand this module's main idea: “Explain why scripts beat manual repetition for recurring analysis.” Explain it to them in three short sentences, in plain words.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Start with the plain idea — Explain why scripts beat manual repetition for recurring analysis. Step 2: Give one concrete example from the module sections. Step 3: End with what the classmate should be able to do or spot after learning it. A good answer uses no jargon without explaining it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Write a short scenario (3–4 sentences) in which someone gets “Data privacy” wrong, and explain what the correct understanding or action would be.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: The scenario shows the mistake clearly. Step 2: The correct view is: Data privacy — Protecting personal information by controlling how it is collected, stored, accessed, shared, and deleted. Step 3: The fix follows from that definition and from the module's accuracy and safety rules. A good answer names the mistake, the correct fact, and the correct action.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> What is the single most important accuracy or safety point in this module, and what could go wrong if someone ignores it?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Name the point — it comes from this module's objectives: State what this app cannot do and where real practice happens. Step 2: Explain why it matters in plain words. Step 3: Describe one realistic consequence of ignoring it, and the correct habit instead. A good answer is specific to this module, not a general statement about being careful.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Capstone review: what does the term “Python” mean?",
      "choices": [
        "Collecting only the data a stated purpose actually needs.",
        "One column of a DataFrame, holding a single variable’s values.",
        "A popular, beginner-friendly programming language widely used for data analysis.",
        "The pandas table object: rows and columns of labelled data, like a tidy spreadsheet table."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Python means: A popular, beginner-friendly programming language widely used for data analysis. (a) is the definition of Data minimisation, not of Python. (b) is the definition of Series, not of Python. (d) is the definition of DataFrame, not of Python."
    },
    {
      "q": "Capstone review: which term means: The pandas function that loads a CSV file into a DataFrame.",
      "choices": [
        "read_csv",
        "Metric",
        "pandas",
        "Personal data"
      ],
      "answer": 0,
      "explanation": "Correct: (a). read_csv is the term for: The pandas function that loads a CSV file into a DataFrame. (b) Metric means A measured number used to track something, such as orders per day or average basket value. (c) pandas means A Python library for working with tabular data, built around the DataFrame. (d) Personal data means Information relating to an identifiable person, such as a name, email address, or location."
    },
    {
      "q": "Which of the following is TRUE about Data minimisation?",
      "choices": [
        "The value a metric is aiming for, shown beside the actual value so progress can be judged.",
        "The earlier period a current number is measured against, such as the same month last year.",
        "Collecting only the data a stated purpose actually needs.",
        "A measured number used to track something, such as orders per day or average basket value."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Data minimisation: Collecting only the data a stated purpose actually needs. (a) describes Target, not Data minimisation. (b) describes Comparison period, not Data minimisation. (d) describes Metric, not Data minimisation."
    },
    {
      "q": "Capstone review: which term means: The pandas table object: rows and columns of labelled data, like a tidy spreadsheet table.",
      "choices": [
        "pandas",
        "DataFrame",
        "Comparison period",
        "Personal data"
      ],
      "answer": 1,
      "explanation": "Correct: (b). DataFrame is the term for: The pandas table object: rows and columns of labelled data, like a tidy spreadsheet table. (a) pandas means A Python library for working with tabular data, built around the DataFrame. (c) Comparison period means The earlier period a current number is measured against, such as the same month last year. (d) Personal data means Information relating to an identifiable person, such as a name, email address, or location."
    },
    {
      "q": "What does the term “KPI” mean?",
      "choices": [
        "The value a metric is aiming for, shown beside the actual value so progress can be judged.",
        "A Python library for working with tabular data, built around the DataFrame.",
        "A key performance indicator: one of a few chosen measures that track progress toward a goal.",
        "A measured number used to track something, such as orders per day or average basket value."
      ],
      "answer": 2,
      "explanation": "Correct: (c). KPI means: A key performance indicator: one of a few chosen measures that track progress toward a goal. (a) is the definition of Target, not of KPI. (b) is the definition of pandas, not of KPI. (d) is the definition of Metric, not of KPI."
    },
    {
      "q": "Which of the following is TRUE about Data ethics?",
      "choices": [
        "A one-screen display of the key numbers needed to monitor or run something, designed for a quick glance.",
        "Using data fairly and responsibly, beyond merely obeying the law.",
        "Information relating to an identifiable person, such as a name, email address, or location.",
        "Protecting personal information by controlling how it is collected, stored, accessed, shared, and deleted."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Data ethics: Using data fairly and responsibly, beyond merely obeying the law. (a) describes Dashboard, not Data ethics. (c) describes Personal data, not Data ethics. (d) describes Data privacy, not Data ethics."
    },
    {
      "q": "df[df[\"region\"]==\"North\"] returns what?",
      "choices": [
        "The original table with North rows deleted",
        "A new table containing only North rows",
        "A sorted table",
        "An error"
      ],
      "answer": 1,
      "explanation": "Correct: (b). A boolean filter returns rows meeting the condition. (a) reverses the logic. (c) is wrong: filtering does not sort. (d) is wrong: the syntax is valid."
    },
    {
      "q": "A report must break results down by a department of 2 people. The responsible approach:",
      "choices": [
        "Publish the pair’s results; accuracy first",
        "Merge the small group into a larger one so individuals cannot be identified",
        "Publish with names removed but department named",
        "Ask the pair to consent to exposure"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Aggregation protects small groups. (a) exposes individuals. (c) still identifies the pair through the department. (d) is wrong: consent under workplace pressure is not a safeguard."
    }
  ],
  "studyGuide": "\n<h3>Module 9 — Data Analysis Review: pandas, Ethics & Reporting: Quick Reference</h3>\n<p><strong>Core idea:</strong> Read pandas operations: read_csv, boolean filters, groupby.</p>\n<p><strong>Key terms:</strong> Python · pandas · DataFrame · Series · read_csv · Data privacy · Data ethics · Personal data.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Read pandas operations: read_csv, boolean filters, groupby.</li>\n<li>Explain why scripts beat manual repetition for recurring analysis.</li>\n<li>Apply data minimisation and anonymisation before sharing.</li>\n</ul>\n<p><strong>Watch out:</strong> Never average percentages — recompute combined rates from counts.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
