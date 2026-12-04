// cmp113 — Scenario labs.
// Each row is checked on a single numeric input in column 1: an option number or a computed value.
module.exports = [
  {
    "id": "clean-and-summarise-sales",
    "title": "Clean and Summarise a Sales File",
    "introHtml": "<p><strong>Scenario — a messy sales export.</strong> You have received a sales file with duplicate rows, inconsistent region spellings, blank cells, and prices stored as text. Your task: clean it safely, then summarise it. This lab teaches knowledge and decision-making only; the app cannot run your spreadsheet, so work each number on paper before entering it.</p>",
    "taskHtml": "<p><strong>Step 0 — Safety first.</strong> Before changing anything: keep an untouched copy of the raw file, and remove or mask customer names and emails before the file is shared with anyone. Cleaning decisions get written in a cleaning log. Enter the number of the correct option, or the computed value where the row asks for one.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "PRIVACY CALL — Before you clean or share the sales file, what do you do first? 1) Email the raw file to the whole team 2) Save an untouched raw copy and remove customer names and emails from the working copy 3) Delete every row with a blank cell 4) Sort the file and start totalling",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "clean-and-summarise-sales_1",
            "expected": 2,
            "hint": "Keep the raw original safe and strip identifiers before sharing. Emailing raw personal data (1) spreads risk, deleting blank rows (3) destroys evidence, and totalling dirty data (4) produces confident wrong answers."
          }
        ]
      },
      {
        "label": "DECISION — Two rows share the same order number and identical details. Your call: 1) Keep both; more data is better 2) Treat them as duplicates by order-number key and keep one, noting it in the cleaning log 3) Average the two rows 4) Delete both rows",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "clean-and-summarise-sales_2",
            "expected": 2,
            "hint": "Duplicates inflate totals. Deduplicate by a defined key on the working copy and log the decision."
          }
        ]
      },
      {
        "label": "COMPUTED — The file has 640 rows. Deduplication by order number removes 40 rows. How many unique orders remain? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "clean-and-summarise-sales_3",
            "expected": 600,
            "hint": "640 − 40 = 600 unique orders."
          }
        ]
      },
      {
        "label": "DECISION — The region column contains “North”, “north”, and “North ” with a trailing space. Your call: 1) Count them as three regions 2) Standardise spelling and trim spaces so they become one value 3) Delete the rows that differ 4) Rename the column",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "clean-and-summarise-sales_4",
            "expected": 2,
            "hint": "Standardise text so categories match; otherwise counts split silently."
          }
        ]
      },
      {
        "label": "COMPUTED — After cleaning, North sales are 120, 200, 50, and 130. What does SUMIF for North return? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "clean-and-summarise-sales_5",
            "expected": 500,
            "hint": "120 + 200 + 50 + 130 = 500."
          }
        ]
      },
      {
        "label": "DECISION — A price cell contains the text “£45” and will not sum. Your call: 1) Leave it; totals will skip it 2) Convert it to the number 45 so it joins calculations 3) Type the total by hand 4) Delete the product",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "clean-and-summarise-sales_6",
            "expected": 2,
            "hint": "Text numbers must be converted to real numbers or totals silently omit them."
          }
        ]
      },
      {
        "label": "COMPUTED — Of 600 unique orders, 30 have a blank region. What percentage have a blank region? (Enter the number, e.g. 5 for 5%.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "clean-and-summarise-sales_7",
            "expected": 5,
            "hint": "30 ÷ 600 = 0.05 = 5%."
          }
        ]
      },
      {
        "label": "DECISION — Blank regions: what is the responsible handling? 1) Treat blanks as zero sales 2) Count them, decide what blank means, and document the decision 3) Fill them with “North” 4) Hide the rows and report the total as complete",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "clean-and-summarise-sales_8",
            "expected": 2,
            "hint": "Blanks mean unknown, not zero. Count, decide, and document."
          }
        ]
      },
      {
        "label": "COMPUTED — Daily sales: 40, 42, 38, 41, 39, 40, 280. What is the median? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "clean-and-summarise-sales_9",
            "expected": 40,
            "hint": "Sorted: 38, 39, 40, 40, 41, 42, 280. The middle value is 40."
          }
        ]
      },
      {
        "label": "DECISION — The 280 day: your call? 1) Delete it so the average looks normal 2) Investigate it against the source — it may be a bulk order or an error 3) Replace it with 40 4) Ignore it and report the mean only",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "clean-and-summarise-sales_10",
            "expected": 2,
            "hint": "Outliers are investigated, never silently deleted or replaced."
          }
        ]
      },
      {
        "label": "COMPUTED — The seven days total 520. What is the mean, rounded to the nearest whole number? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "clean-and-summarise-sales_11",
            "expected": 74,
            "hint": "520 ÷ 7 ≈ 74.3, which rounds to 74. The median (40) better describes a typical day."
          }
        ]
      },
      {
        "label": "DECISION — You share results with the team. What do you send? 1) The raw file with customer emails 2) A summary with sources, cleaning decisions, and limits stated 3) Only the largest number 4) The file with duplicates restored",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "clean-and-summarise-sales_12",
            "expected": 2,
            "hint": "Share summaries with methods and limits stated, not raw personal data."
          }
        ]
      }
    ]
  },
  {
    "id": "pivot-and-chart-decisions",
    "title": "Pivot Tables and Honest Charts",
    "introHtml": "<p><strong>Scenario — the monthly review.</strong> Management wants sales by region and month, plus a chart for the meeting. You will build the pivot logic and check the chart for honesty. This app cannot run your spreadsheet; work each number on paper first.</p>",
    "taskHtml": "<p><strong>Step 0 — Accuracy first.</strong> Before presenting anything: confirm the pivot source range covers all data rows, refresh the pivot after any source edit, and check the chart axis starts at zero for bars. Enter the option number or computed value for each row.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "ACCURACY CALL — Before building the pivot, what do you check first? 1) The chart colours 2) That the source data is clean and the source range covers every row 3) The meeting time 4) The file name",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pivot-and-chart-decisions_1",
            "expected": 2,
            "hint": "A pivot over dirty or partial data summarises the wrong thing. Clean data and a complete range come first."
          }
        ]
      },
      {
        "label": "COMPUTED — North: 12,000 from 40 orders. What is the average order value? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pivot-and-chart-decisions_2",
            "expected": 300,
            "hint": "12,000 ÷ 40 = 300."
          }
        ]
      },
      {
        "label": "COMPUTED — South: 9,000 from 20 orders. What is the average order value? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pivot-and-chart-decisions_3",
            "expected": 450,
            "hint": "9,000 ÷ 20 = 450. South leads on average despite lower total sales."
          }
        ]
      },
      {
        "label": "DECISION — Management asks “which region performs best?” Your honest answer: 1) North, because its total is highest, full stop 2) It depends on the measure: North leads on total sales, South on average order value — state both 3) South, because averages are always right 4) Refuse to answer",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pivot-and-chart-decisions_4",
            "expected": 2,
            "hint": "Sum and average tell different stories; name the measure used."
          }
        ]
      },
      {
        "label": "DECISION — New rows were added to the source data but the pivot totals did not change. Your call: 1) Rebuild the chart 2) Refresh the pivot table 3) Sort the source data 4) Change the summary to count",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pivot-and-chart-decisions_5",
            "expected": 2,
            "hint": "Pivots update on refresh, not automatically."
          }
        ]
      },
      {
        "label": "COMPUTED — The pivot grand total is 58,000; a plain SUM of the source column gives 61,500. How much is the pivot missing? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pivot-and-chart-decisions_6",
            "expected": 3500,
            "hint": "61,500 − 58,000 = 3,500. The source range is missing rows."
          }
        ]
      },
      {
        "label": "DECISION — The missing 3,500 most likely means: 1) The pivot is averaging 2) The source range does not include all data rows 3) The data needs sorting 4) Grand totals are always smaller",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pivot-and-chart-decisions_7",
            "expected": 2,
            "hint": "Rows outside the source range are ignored by the pivot."
          }
        ]
      },
      {
        "label": "DECISION — For “sales by month over two years”, the right chart is: 1) Pie chart 2) Line chart 3) Bar chart with axis starting at 90 4) 3D pie chart",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pivot-and-chart-decisions_8",
            "expected": 2,
            "hint": "Trends over time belong on line charts."
          }
        ]
      },
      {
        "label": "COMPUTED — A bar chart compares 96 and 100 with the axis starting at 90. The visible lengths are 6 and 10. How many times taller does the second bar look? (Enter a number like 1.67.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pivot-and-chart-decisions_9",
            "expected": 1.67,
            "hint": "10 ÷ 6 ≈ 1.67. The true ratio is 100 ÷ 96 ≈ 1.04 — the truncated axis exaggerates a 4% gap."
          }
        ]
      },
      {
        "label": "DECISION — The chart for the meeting shows the 96-vs-100 bars with the axis at 90. Your call: 1) Present it; it looks dramatic 2) Fix the axis to start at zero before presenting 3) Add 3D effects 4) Remove the data labels",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pivot-and-chart-decisions_10",
            "expected": 2,
            "hint": "Bar charts start at zero; truncated axes mislead."
          }
        ]
      },
      {
        "label": "COMPUTED — Regional shares: North 50%, South 30%, East 20% of 200,000 total sales. What are East sales? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pivot-and-chart-decisions_11",
            "expected": 40000,
            "hint": "20% of 200,000 = 40,000."
          }
        ]
      },
      {
        "label": "DECISION — The final chart is ready. Before the meeting you: 1) Trust it because it looks polished 2) Read its numbers back against the data table and confirm title, units, and source are stated 3) Remove the source note 4) Send it without checking",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pivot-and-chart-decisions_12",
            "expected": 2,
            "hint": "Check every chart against its numbers; title, units, and source must stand alone."
          }
        ]
      }
    ]
  },
  {
    "id": "pandas-and-privacy-lab",
    "title": "pandas Logic and Privacy-Safe Reporting",
    "introHtml": "<p><strong>Scenario — repeating the monthly analysis.</strong> The monthly sales analysis must now run every month on fresh data, so it is being rewritten as a pandas script. This app cannot run code; you will reason about the script’s logic and the privacy rules for its output. Run real code later in free Python and VS Code on your own computer.</p>",
    "taskHtml": "<p><strong>Step 0 — Privacy first.</strong> Before any data enters a script or report: remove names, emails, and account numbers, and merge groups too small to protect individuals. Enter the option number or computed value for each row.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "PRIVACY CALL — The script will process customer-level sales. Your first step: 1) Load the raw file with names and emails 2) Remove direct identifiers and keep only the fields the analysis needs 3) Email the file to yourself 4) Publish the raw data for transparency",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pandas-and-privacy-lab_1",
            "expected": 2,
            "hint": "Data minimisation: keep only needed fields, strip identifiers before analysis or sharing."
          }
        ]
      },
      {
        "label": "COMPUTED — A DataFrame has 1,000 rows. Filtering region == \"North\" keeps 260 rows. What percentage of rows are North? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pandas-and-privacy-lab_2",
            "expected": 26,
            "hint": "260 ÷ 1,000 = 0.26 = 26%."
          }
        ]
      },
      {
        "label": "DECISION — The region column contains “North” and “north”. groupby will: 1) Merge them automatically 2) Create two separate groups, splitting the total 3) Crash 4) Keep only the first",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pandas-and-privacy-lab_3",
            "expected": 2,
            "hint": "Grouping treats different spellings as different categories. Clean before grouping."
          }
        ]
      },
      {
        "label": "COMPUTED — North sales total 52,000 across 260 rows. What is the mean North sale per row? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pandas-and-privacy-lab_4",
            "expected": 200,
            "hint": "52,000 ÷ 260 = 200."
          }
        ]
      },
      {
        "label": "DECISION — df[df[\"sales\"]>100] does what? 1) Deletes rows over 100 2) Returns a new table of rows where sales exceed 100 3) Sorts by sales 4) Adds 100 to every sale",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pandas-and-privacy-lab_5",
            "expected": 2,
            "hint": "A boolean filter returns rows meeting the condition; the original table is unchanged."
          }
        ]
      },
      {
        "label": "COMPUTED — groupby(\"product\") on the North subset yields 13 groups. The full North subset has 260 rows. If the largest group has 65 rows, what share of North rows is it? (Enter the percentage number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pandas-and-privacy-lab_6",
            "expected": 25,
            "hint": "65 ÷ 260 = 0.25 = 25%."
          }
        ]
      },
      {
        "label": "DECISION — Why rewrite the spreadsheet analysis as a script? 1) Scripts are always more accurate 2) The same steps rerun identically each month on fresh data 3) Spreadsheets cannot group data 4) Code removes the need for cleaning",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pandas-and-privacy-lab_7",
            "expected": 2,
            "hint": "Repeatability is the script’s advantage; cleaning is still required."
          }
        ]
      },
      {
        "label": "DECISION — The script errors because a column is named \"Sales \" with a trailing space. Your call: 1) Rename the column consistently in the cleaning step 2) Rewrite the whole analysis 3) Ignore the error 4) Add more data",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pandas-and-privacy-lab_8",
            "expected": 1,
            "hint": "Column-name mismatches are cleaning problems; standardise names first."
          }
        ]
      },
      {
        "label": "COMPUTED — A satisfaction breakdown has a department of 2 people, both dissatisfied. Publishing “100% dissatisfied” for that department exposes them. Groups below 5 are merged. The merged group has 2 + 18 = 20 people, of whom 5 are dissatisfied. What percentage is dissatisfied? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pandas-and-privacy-lab_9",
            "expected": 25,
            "hint": "5 ÷ 20 = 0.25 = 25%. Merging protects the pair while keeping the overall picture."
          }
        ]
      },
      {
        "label": "DECISION — A colleague asks for the raw customer file “for a quick look”. Your response: 1) Send it 2) Send an anonymised summary and ask what question they need answered 3) Rename the file and send it 4) Print it",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pandas-and-privacy-lab_10",
            "expected": 2,
            "hint": "Share summaries or anonymised data, not raw personal data."
          }
        ]
      },
      {
        "label": "COMPUTED — You spot-check 20 AI-written figure claims in the report draft and find 3 wrong. What percentage were wrong? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pandas-and-privacy-lab_11",
            "expected": 15,
            "hint": "3 ÷ 20 = 0.15 = 15%. Every claim that matters needs verification."
          }
        ]
      },
      {
        "label": "DECISION — The report is ready to share. It must include: 1) Only the headline number 2) Sources, methods, cleaning decisions, and limits 3) The raw data appendix with emails 4) No dates, to stay timeless",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pandas-and-privacy-lab_12",
            "expected": 2,
            "hint": "Responsible reporting states sources, methods, and limits — and dates its data."
          }
        ]
      }
    ]
  }
];
