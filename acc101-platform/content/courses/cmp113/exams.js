// cmp113 - Exams
module.exports = {
  "midterm": {
    "title": "Midterm Exam",
    "minutes": 75,
    "coverage": "Modules 1–6",
    "questions": [
      {
        "module": 1,
        "q": "A student is asked to define “Data” on a test. Which answer is correct?",
        "choices": [
          "Facts recorded in a structured way, such as numbers, words, or dates in a table.",
          "A program for working with data in a grid of rows and columns, such as Excel or Google Sheets.",
          "One row in a table: all the facts about a single thing, such as one sale or one customer.",
          "A field whose values can differ from record to record, such as the price of each sale."
        ],
        "answer": 0,
        "explanation": "Correct: (a). Data means: Facts recorded in a structured way, such as numbers, words, or dates in a table. (b) is the definition of Spreadsheet, not of Data. (c) is the definition of Record, not of Data. (d) is the definition of Variable, not of Data."
      },
      {
        "module": 1,
        "q": "During a review, a classmate describes something as: “Data organised so each row is one record, each column is one variable, and each cell holds one value.” Which term are they describing?",
        "choices": [
          "Value",
          "Field",
          "Tidy data",
          "Numeric data"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Tidy data is the term for: Data organised so each row is one record, each column is one variable, and each cell holds one value. (a) Value means The single piece of information stored in one cell, where a row and a column meet. (b) Field means One column in a table: a single kind of fact recorded for every record, such as price or date. (d) Numeric data means Data made of numbers that can be added, averaged, or compared by size, such as prices or counts."
      },
      {
        "module": 1,
        "q": "Which of the following is TRUE about Date data?",
        "choices": [
          "The single piece of information stored in one cell, where a row and a column meet.",
          "Data that records points in time, which can be sorted and subtracted to find durations.",
          "One column in a table: a single kind of fact recorded for every record, such as price or date.",
          "Data as it was first collected, before any cleaning, sorting, or calculation has been done."
        ],
        "answer": 1,
        "explanation": "Correct: (b). Date data: Data that records points in time, which can be sorted and subtracted to find durations. (a) describes Value, not Date data. (c) describes Field, not Date data. (d) describes Raw data, not Date data."
      },
      {
        "module": 1,
        "q": "Exam scenario: Maya wants to know whether her bakery sells more on weekends. What should she do first?",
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
        "module": 1,
        "q": "During a review, a classmate describes something as: “A program for working with data in a grid of rows and columns, such as Excel or Google Sheets.” Which term are they describing?",
        "choices": [
          "Raw data",
          "Record",
          "Spreadsheet",
          "Categorical data"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Spreadsheet is the term for: A program for working with data in a grid of rows and columns, such as Excel or Google Sheets. (a) Raw data means Data as it was first collected, before any cleaning, sorting, or calculation has been done. (b) Record means One row in a table: all the facts about a single thing, such as one sale or one customer. (d) Categorical data means Data made of labels or groups, such as product names or regions, which can be counted but not averaged."
      },
      {
        "module": 2,
        "q": "A student is asked to define “Formula” on a test. Which answer is correct?",
        "choices": [
          "An instruction in a cell, starting with =, that calculates a value from other cells.",
          "One grid page inside a workbook, shown as a tab at the bottom of the window.",
          "A symbol that performs a calculation in a formula, such as + for add, * for multiply, and / for divide.",
          "The small square at a selected cell’s corner; dragging it copies the cell’s formula or pattern to neighbouring cells."
        ],
        "answer": 0,
        "explanation": "Correct: (a). Formula means: An instruction in a cell, starting with =, that calculates a value from other cells. (b) is the definition of Worksheet, not of Formula. (c) is the definition of Operator, not of Formula. (d) is the definition of Fill handle, not of Formula."
      },
      {
        "module": 2,
        "q": "During a review, a classmate describes something as: “A rectangular block of cells, written with a colon, such as A1:A10 for ten cells in a column.” Which term are they describing?",
        "choices": [
          "#VALUE!",
          "Operator",
          "Workbook",
          "Range"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Range is the term for: A rectangular block of cells, written with a colon, such as A1:A10 for ten cells in a column. (a) #VALUE! means An error shown when a formula tries to do maths on text or another unsuitable value. (b) Operator means A symbol that performs a calculation in a formula, such as + for add, * for multiply, and / for divide. (c) Workbook means A spreadsheet file containing one or more worksheets."
      },
      {
        "module": 2,
        "q": "Which of the following is TRUE about Hard-coded value?",
        "choices": [
          "A rectangular block of cells, written with a colon, such as A1:A10 for ten cells in a column.",
          "A number typed directly into a formula or cell instead of being calculated, which goes stale when inputs change.",
          "An error shown when a formula tries to do maths on text or another unsuitable value.",
          "An instruction in a cell, starting with =, that calculates a value from other cells."
        ],
        "answer": 1,
        "explanation": "Correct: (b). Hard-coded value: A number typed directly into a formula or cell instead of being calculated, which goes stale when inputs change. (a) describes Range, not Hard-coded value. (c) describes #VALUE!, not Hard-coded value. (d) describes Formula, not Hard-coded value."
      },
      {
        "module": 2,
        "q": "Exam scenario: Leo copies the formula =A2*$B$1 down ten rows. What happens to the two references?",
        "choices": [
          "A2 becomes A3, A4, and so on, while $B$1 stays fixed",
          "Both stay fixed",
          "A2 stays fixed while $B$1 moves",
          "Both move down one row each time"
        ],
        "answer": 0,
        "explanation": "Correct: (a). A2 is relative, so it moves with each row; $B$1 is absolute, so it stays fixed. (b) is wrong: the relative reference does change. (c) reverses the two behaviours. (d) is wrong: the dollar signs prevent $B$1 from moving."
      },
      {
        "module": 3,
        "q": "A student is asked to define “COUNT” on a test. Which answer is correct?",
        "choices": [
          "A function that adds only the values in a range whose matching cells meet a given condition.",
          "A modern lookup function that searches one range for a key and returns the matching value from another range.",
          "A function that counts how many cells in a range contain numbers.",
          "A function that counts only the cells in a range that meet a given condition."
        ],
        "answer": 2,
        "explanation": "Correct: (c). COUNT means: A function that counts how many cells in a range contain numbers. (a) is the definition of SUMIF, not of COUNT. (b) is the definition of XLOOKUP, not of COUNT. (d) is the definition of COUNTIF, not of COUNT."
      },
      {
        "module": 3,
        "q": "During a review, a classmate describes something as: “The value used to identify a record in a lookup, such as a product code or customer number.” Which term are they describing?",
        "choices": [
          "XLOOKUP",
          "Key",
          "Nested function",
          "IF function"
        ],
        "answer": 1,
        "explanation": "Correct: (b). Key is the term for: The value used to identify a record in a lookup, such as a product code or customer number. (a) XLOOKUP means A modern lookup function that searches one range for a key and returns the matching value from another range. (c) Nested function means A function placed inside another function’s arguments, so one calculation feeds into the next. (d) IF function means A function that tests a condition and returns one value if true and another if false."
      },
      {
        "module": 3,
        "q": "Which of the following is TRUE about SUM?",
        "choices": [
          "A modern lookup function that searches one range for a key and returns the matching value from another range.",
          "A named, built-in calculation in a spreadsheet, such as SUM or AVERAGE, that takes arguments and returns a result.",
          "A function that counts only the cells in a range that meet a given condition.",
          "A function that adds all the numbers in a range."
        ],
        "answer": 3,
        "explanation": "Correct: (d). SUM: A function that adds all the numbers in a range. (a) describes XLOOKUP, not SUM. (b) describes Function, not SUM. (c) describes COUNTIF, not SUM."
      },
      {
        "module": 3,
        "q": "Exam scenario: A manager wants the total sales for the South region only. Which formula fits best?",
        "choices": [
          "=SUM(D2:D100)",
          "=COUNTIF(C2:C100,\"South\")",
          "=SUMIF(C2:C100,\"South\",D2:D100)",
          "=AVERAGE(D2:D100)"
        ],
        "answer": 2,
        "explanation": "Correct: (c). SUMIF adds only the sales whose region matches South. (a) is wrong: SUM totals every region. (b) is wrong: COUNTIF counts rows, it does not add sales. (d) is wrong: AVERAGE gives a mean across all regions, not a South total."
      },
      {
        "module": 4,
        "q": "A student is asked to define “Consistency” on a test. Which answer is correct?",
        "choices": [
          "The same value always written the same way, so categories match and group correctly.",
          "The same record appearing more than once in a dataset, which inflates counts and totals if kept.",
          "The kind of value a cell holds — number, text, or date — which decides what calculations it can join.",
          "Removing duplicate records by a defined key so each real record appears once."
        ],
        "answer": 0,
        "explanation": "Correct: (a). Consistency means: The same value always written the same way, so categories match and group correctly. (b) is the definition of Duplicate, not of Consistency. (c) is the definition of Data type, not of Consistency. (d) is the definition of Deduplication, not of Consistency."
      },
      {
        "module": 4,
        "q": "During a review, a classmate describes something as: “A short written record of what was changed during cleaning and why, kept with the analysis.” Which term are they describing?",
        "choices": [
          "Delimiter",
          "Standardise",
          "Deduplication",
          "Cleaning log"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Cleaning log is the term for: A short written record of what was changed during cleaning and why, kept with the analysis. (a) Delimiter means The character that separates values in a text file, usually a comma in a CSV file. (b) Standardise means Rewriting values into one consistent form, such as one spelling and capitalisation for each category. (c) Deduplication means Removing duplicate records by a defined key so each real record appears once."
      },
      {
        "module": 4,
        "q": "Which statement about Consistency is correct?",
        "choices": [
          "A number stored as text, which looks numeric but will not sum or average until converted.",
          "The same value always written the same way, so categories match and group correctly.",
          "A value far from the rest that may be a typing error, such as 9999 in a column of prices under 100.",
          "The kind of value a cell holds — number, text, or date — which decides what calculations it can join."
        ],
        "answer": 1,
        "explanation": "Correct: (b). Consistency: The same value always written the same way, so categories match and group correctly. (a) describes Text number, not Consistency. (c) describes Outlier (data entry), not Consistency. (d) describes Data type, not Consistency."
      },
      {
        "module": 4,
        "q": "Exam scenario: Before cleaning a sales file, Priya saves an untouched copy named sales_raw.csv. Why?",
        "choices": [
          "So cleaning steps can be checked or undone against the original",
          "To make the file smaller",
          "Because spreadsheets require two files",
          "To hide the data from colleagues"
        ],
        "answer": 0,
        "explanation": "Correct: (a). A raw copy lets anyone verify or reverse cleaning decisions. (b) is wrong: a copy does not shrink anything. (c) is wrong: no such requirement exists. (d) is wrong: the copy is for transparency, not secrecy."
      },
      {
        "module": 5,
        "q": "A student is asked to define “Top N” on a test. Which answer is correct?",
        "choices": [
          "A total calculated for one group within a table, such as sales for a single region.",
          "Sorting by two or more columns in sequence, such as region first and then sales within each region.",
          "The N largest or smallest records in a table, such as the top 10 products by sales.",
          "The first row of a table containing the field names, which must stay fixed during sorting."
        ],
        "answer": 2,
        "explanation": "Correct: (c). Top N means: The N largest or smallest records in a table, such as the top 10 products by sales. (a) is the definition of Subtotal, not of Top N. (b) is the definition of Multi-level sort, not of Top N. (d) is the definition of Header row, not of Top N."
      },
      {
        "module": 5,
        "q": "During a review, a classmate describes something as: “Sorting from smallest to largest, or A to Z.” Which term are they describing?",
        "choices": [
          "Filter",
          "Ascending order",
          "Freeze panes",
          "Top N"
        ],
        "answer": 1,
        "explanation": "Correct: (b). Ascending order is the term for: Sorting from smallest to largest, or A to Z. (a) Filter means A rule that hides rows not meeting chosen conditions, without deleting them. (c) Freeze panes means Locking header rows or columns on screen so they stay visible while scrolling through a large table. (d) Top N means The N largest or smallest records in a table, such as the top 10 products by sales."
      },
      {
        "module": 5,
        "q": "Which of the following is TRUE about Pattern?",
        "choices": [
          "Removing filter conditions so all rows become visible again.",
          "Automatic colouring or styling of cells that meet a rule, such as highlighting negative values.",
          "The first row of a table containing the field names, which must stay fixed during sorting.",
          "A regularity in data, such as sales rising every December, that suggests an explanation worth checking."
        ],
        "answer": 3,
        "explanation": "Correct: (d). Pattern: A regularity in data, such as sales rising every December, that suggests an explanation worth checking. (a) describes Clear filter, not Pattern. (b) describes Conditional formatting, not Pattern. (c) describes Header row, not Pattern."
      },
      {
        "module": 5,
        "q": "Exam scenario: Sam sorts only the “sales” column of a table, leaving names and dates in place. What has gone wrong?",
        "choices": [
          "Nothing — sorting one column is standard",
          "The table is now filtered",
          "Records are torn apart: sales values now sit beside the wrong names and dates",
          "The header row moved to the bottom"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Sorting must move whole records together; sorting one column alone mismatches every row. (a) is wrong: this is the classic sorting disaster. (b) is wrong: no filter was applied. (d) is wrong: the header is not the issue — the records are scrambled."
      },
      {
        "module": 6,
        "q": "A student is asked to define “Cross-tabulation” on a test. Which answer is correct?",
        "choices": [
          "A summary table showing one category against another, such as region by month.",
          "Viewing the individual records behind one pivot total to inspect what makes it up.",
          "Combining many values into one summary number, such as a sum, count, or average.",
          "The field placed in a pivot’s rows area, defining the main groups down the side of the summary."
        ],
        "answer": 0,
        "explanation": "Correct: (a). Cross-tabulation means: A summary table showing one category against another, such as region by month. (b) is the definition of Drill down, not of Cross-tabulation. (c) is the definition of Aggregation, not of Cross-tabulation. (d) is the definition of Row field, not of Cross-tabulation."
      },
      {
        "module": 6,
        "q": "During a review, a classmate describes something as: “The field placed in a pivot’s columns area, splitting each group across the top of the summary.” Which term are they describing?",
        "choices": [
          "Slicer",
          "Grouping",
          "Calculated field",
          "Column field"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Column field is the term for: The field placed in a pivot’s columns area, splitting each group across the top of the summary. (a) Slicer means A clickable control that filters a pivot table by category values. (b) Grouping means Collecting records that share a category value, such as all sales in one region, so they can be summarised together. (c) Calculated field means A custom formula added inside a pivot table to derive a new value from existing fields."
      },
      {
        "module": 6,
        "q": "Which of the following is TRUE about Aggregation?",
        "choices": [
          "A clickable control that filters a pivot table by category values.",
          "Combining many values into one summary number, such as a sum, count, or average.",
          "The field placed in a pivot’s rows area, defining the main groups down the side of the summary.",
          "The field placed in a pivot’s values area, whose numbers are summed, counted, or averaged per group."
        ],
        "answer": 1,
        "explanation": "Correct: (b). Aggregation: Combining many values into one summary number, such as a sum, count, or average. (a) describes Slicer, not Aggregation. (c) describes Row field, not Aggregation. (d) describes Value field, not Aggregation."
      },
      {
        "module": 6,
        "q": "Exam scenario: After adding 50 new rows to the source data, a pivot table still shows the old totals. What is the fix?",
        "choices": [
          "Refresh the pivot table so it recalculates from the current source data",
          "Rebuild the pivot from scratch",
          "Change the summary from sum to count",
          "Sort the source data"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Pivots read source data on refresh, so refreshing picks up the new rows. (b) is wrong: rebuilding is unnecessary when a refresh suffices. (c) is wrong: changing the summary answers a different question. (d) is wrong: sorting does not update pivot totals."
      }
    ]
  },
  "final": {
    "title": "Final Exam",
    "minutes": 120,
    "coverage": "Modules 1–12",
    "questions": [
      {
        "module": 1,
        "q": "During a review, a classmate describes something as: “One column in a table: a single kind of fact recorded for every record, such as price or date.” Which term are they describing?",
        "choices": [
          "Data",
          "Data analysis",
          "Field",
          "Numeric data"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Field is the term for: One column in a table: a single kind of fact recorded for every record, such as price or date. (a) Data means Facts recorded in a structured way, such as numbers, words, or dates in a table. (b) Data analysis means The process of inspecting and summarising data to answer a question or support a decision. (d) Numeric data means Data made of numbers that can be added, averaged, or compared by size, such as prices or counts."
      },
      {
        "module": 1,
        "q": "A student is asked to define “CSV file” on a test. Which answer is correct?",
        "choices": [
          "Data that records points in time, which can be sorted and subtracted to find durations.",
          "A plain-text file that stores a table as rows of values separated by commas; almost every data tool can open one.",
          "The single piece of information stored in one cell, where a row and a column meet.",
          "A program for working with data in a grid of rows and columns, such as Excel or Google Sheets."
        ],
        "answer": 1,
        "explanation": "Correct: (b). CSV file means: A plain-text file that stores a table as rows of values separated by commas; almost every data tool can open one. (a) is the definition of Date data, not of CSV file. (c) is the definition of Value, not of CSV file. (d) is the definition of Spreadsheet, not of CSV file."
      },
      {
        "module": 1,
        "q": "Which of the following is TRUE about Numeric data?",
        "choices": [
          "Data organised so each row is one record, each column is one variable, and each cell holds one value.",
          "One row in a table: all the facts about a single thing, such as one sale or one customer.",
          "The specific decision or problem an analysis is meant to answer, stated in plain words before work begins.",
          "Data made of numbers that can be added, averaged, or compared by size, such as prices or counts."
        ],
        "answer": 3,
        "explanation": "Correct: (d). Numeric data: Data made of numbers that can be added, averaged, or compared by size, such as prices or counts. (a) describes Tidy data, not Numeric data. (b) describes Record, not Numeric data. (c) describes Analysis question, not Numeric data."
      },
      {
        "module": 1,
        "q": "Final scenario: A table has one row per customer, but the “address” cell contains street, city, and postcode together. What is wrong with this table?",
        "choices": [
          "Nothing — one cell can hold several facts",
          "It has too many records",
          "It is not tidy: one cell holds three values that should be separate fields",
          "The customer names should be numbers"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Tidy data keeps one value per cell, so street, city, and postcode belong in separate fields. (a) is wrong: cramming values together breaks sorting and filtering by city. (b) is wrong: the number of records is not the problem. (d) is wrong: names are correctly categorical data."
      },
      {
        "module": 2,
        "q": "In a study group, a classmate describes something as: “A rectangular block of cells, written with a colon, such as A1:A10 for ten cells in a column.” Which term are they describing?",
        "choices": [
          "Range",
          "#VALUE!",
          "Relative reference",
          "Hard-coded value"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Range is the term for: A rectangular block of cells, written with a colon, such as A1:A10 for ten cells in a column. (b) #VALUE! means An error shown when a formula tries to do maths on text or another unsuitable value. (c) Relative reference means A cell reference that changes when a formula is copied, so =A1 becomes =A2 one row down. (d) Hard-coded value means A number typed directly into a formula or cell instead of being calculated, which goes stale when inputs change."
      },
      {
        "module": 2,
        "q": "A student is asked to define “Relative reference” on a test. Which answer is correct?",
        "choices": [
          "The name of a cell, made of its column letter and row number, used to refer to it in formulas.",
          "One box in a spreadsheet grid, identified by its column letter and row number, such as B4.",
          "A cell reference fixed with dollar signs, such as $B$1, that does not change when a formula is copied.",
          "A cell reference that changes when a formula is copied, so =A1 becomes =A2 one row down."
        ],
        "answer": 3,
        "explanation": "Correct: (d). Relative reference means: A cell reference that changes when a formula is copied, so =A1 becomes =A2 one row down. (a) is the definition of Cell address, not of Relative reference. (b) is the definition of Cell, not of Relative reference. (c) is the definition of Absolute reference, not of Relative reference."
      },
      {
        "module": 2,
        "q": "Which of the following is TRUE about Operator?",
        "choices": [
          "The small square at a selected cell’s corner; dragging it copies the cell’s formula or pattern to neighbouring cells.",
          "A symbol that performs a calculation in a formula, such as + for add, * for multiply, and / for divide.",
          "The spreadsheet automatically updating every formula result when an input cell changes.",
          "A spreadsheet file containing one or more worksheets."
        ],
        "answer": 1,
        "explanation": "Correct: (b). Operator: A symbol that performs a calculation in a formula, such as + for add, * for multiply, and / for divide. (a) describes Fill handle, not Operator. (c) describes Recalculation, not Operator. (d) describes Workbook, not Operator."
      },
      {
        "module": 3,
        "q": "During a review, a classmate describes something as: “Functions that return the smallest and largest values in a range.” Which term are they describing?",
        "choices": [
          "MIN and MAX",
          "Argument",
          "Condition",
          "COUNT"
        ],
        "answer": 0,
        "explanation": "Correct: (a). MIN and MAX is the term for: Functions that return the smallest and largest values in a range. (b) Argument means A value passed into a function inside its brackets, such as the range in SUM(A1:A10). (c) Condition means A test that is either true or false, such as B2>=50, used by IF, COUNTIF, and SUMIF. (d) COUNT means A function that counts how many cells in a range contain numbers."
      },
      {
        "module": 3,
        "q": "A student is asked to define “XLOOKUP” on a test. Which answer is correct?",
        "choices": [
          "Functions that return the smallest and largest values in a range.",
          "A value passed into a function inside its brackets, such as the range in SUM(A1:A10).",
          "A modern lookup function that searches one range for a key and returns the matching value from another range.",
          "An error shown when a lookup cannot find its key in the search range."
        ],
        "answer": 2,
        "explanation": "Correct: (c). XLOOKUP means: A modern lookup function that searches one range for a key and returns the matching value from another range. (a) is the definition of MIN and MAX, not of XLOOKUP. (b) is the definition of Argument, not of XLOOKUP. (d) is the definition of #N/A, not of XLOOKUP."
      },
      {
        "module": 3,
        "q": "Which of the following is TRUE about Key?",
        "choices": [
          "A function that adds only the values in a range whose matching cells meet a given condition.",
          "The value used to identify a record in a lookup, such as a product code or customer number.",
          "A function that returns the mean of the numbers in a range: their total divided by how many there are.",
          "An error shown when a lookup cannot find its key in the search range."
        ],
        "answer": 1,
        "explanation": "Correct: (b). Key: The value used to identify a record in a lookup, such as a product code or customer number. (a) describes SUMIF, not Key. (c) describes AVERAGE, not Key. (d) describes #N/A, not Key."
      },
      {
        "module": 4,
        "q": "During a review, a classmate describes something as: “A function that removes extra spaces from text, leaving single spaces between words.” Which term are they describing?",
        "choices": [
          "Raw copy",
          "Text number",
          "Consistency",
          "TRIM"
        ],
        "answer": 3,
        "explanation": "Correct: (d). TRIM is the term for: A function that removes extra spaces from text, leaving single spaces between words. (a) Raw copy means An untouched copy of the original data kept so cleaning steps can be checked or undone. (b) Text number means A number stored as text, which looks numeric but will not sum or average until converted. (c) Consistency means The same value always written the same way, so categories match and group correctly."
      },
      {
        "module": 4,
        "q": "A student is asked to define “Missing value” on a test. Which answer is correct?",
        "choices": [
          "Finding and fixing errors, duplicates, blanks, and inconsistencies in raw data before analysis.",
          "A number stored as text, which looks numeric but will not sum or average until converted.",
          "A blank or absent entry where a value should be, which may mean zero, unknown, or not applicable.",
          "Removing duplicate records by a defined key so each real record appears once."
        ],
        "answer": 2,
        "explanation": "Correct: (c). Missing value means: A blank or absent entry where a value should be, which may mean zero, unknown, or not applicable. (a) is the definition of Data cleaning, not of Missing value. (b) is the definition of Text number, not of Missing value. (d) is the definition of Deduplication, not of Missing value."
      },
      {
        "module": 4,
        "q": "Which of the following is TRUE about Delimiter?",
        "choices": [
          "The character that separates values in a text file, usually a comma in a CSV file.",
          "Removing duplicate records by a defined key so each real record appears once.",
          "An untouched copy of the original data kept so cleaning steps can be checked or undone.",
          "A function that removes extra spaces from text, leaving single spaces between words."
        ],
        "answer": 0,
        "explanation": "Correct: (a). Delimiter: The character that separates values in a text file, usually a comma in a CSV file. (b) describes Deduplication, not Delimiter. (c) describes Raw copy, not Delimiter. (d) describes TRIM, not Delimiter."
      },
      {
        "module": 4,
        "q": "Final scenario: A region column contains “North”, “north”, and “North ” (with a trailing space). A COUNTIF for “North” undercounts. What is the correct fix?",
        "choices": [
          "Add the three counts together by hand each time",
          "Delete the rows that do not match",
          "Change COUNTIF to SUM",
          "Standardise the values — trim spaces and use one capitalisation — then count"
        ],
        "answer": 3,
        "explanation": "Correct: (d). The computer treats the three spellings as different values, so cleaning them into one form fixes every count at once. (a) is wrong: manual patching breaks again next month. (b) is wrong: deleting valid rows loses data. (c) is wrong: SUM cannot count categories."
      },
      {
        "module": 5,
        "q": "During a review, a classmate describes something as: “The N largest or smallest records in a table, such as the top 10 products by sales.” Which term are they describing?",
        "choices": [
          "Filter",
          "Top N",
          "Threshold",
          "Clear filter"
        ],
        "answer": 1,
        "explanation": "Correct: (b). Top N is the term for: The N largest or smallest records in a table, such as the top 10 products by sales. (a) Filter means A rule that hides rows not meeting chosen conditions, without deleting them. (c) Threshold means A cut-off value used in a filter or rule, such as showing only orders above 100. (d) Clear filter means Removing filter conditions so all rows become visible again."
      },
      {
        "module": 5,
        "q": "A student is asked to define “Threshold” on a test. Which answer is correct?",
        "choices": [
          "A cut-off value used in a filter or rule, such as showing only orders above 100.",
          "The rows still shown after a filter is applied; hidden rows remain in the data.",
          "Removing filter conditions so all rows become visible again.",
          "A regularity in data, such as sales rising every December, that suggests an explanation worth checking."
        ],
        "answer": 0,
        "explanation": "Correct: (a). Threshold means: A cut-off value used in a filter or rule, such as showing only orders above 100. (b) is the definition of Visible rows, not of Threshold. (c) is the definition of Clear filter, not of Threshold. (d) is the definition of Pattern, not of Threshold."
      },
      {
        "module": 5,
        "q": "Which of the following is TRUE about Sort?",
        "choices": [
          "Locking header rows or columns on screen so they stay visible while scrolling through a large table.",
          "Automatic colouring or styling of cells that meet a rule, such as highlighting negative values.",
          "Reordering the records in a table by the values in one or more columns, such as largest sales first.",
          "A cut-off value used in a filter or rule, such as showing only orders above 100."
        ],
        "answer": 2,
        "explanation": "Correct: (c). Sort: Reordering the records in a table by the values in one or more columns, such as largest sales first. (a) describes Freeze panes, not Sort. (b) describes Conditional formatting, not Sort. (d) describes Threshold, not Sort."
      },
      {
        "module": 6,
        "q": "During a review, a classmate describes something as: “Viewing the individual records behind one pivot total to inspect what makes it up.” Which term are they describing?",
        "choices": [
          "Cross-tabulation",
          "Drill down",
          "Value field",
          "Row field"
        ],
        "answer": 1,
        "explanation": "Correct: (b). Drill down is the term for: Viewing the individual records behind one pivot total to inspect what makes it up. (a) Cross-tabulation means A summary table showing one category against another, such as region by month. (c) Value field means The field placed in a pivot’s values area, whose numbers are summed, counted, or averaged per group. (d) Row field means The field placed in a pivot’s rows area, defining the main groups down the side of the summary."
      },
      {
        "module": 6,
        "q": "A student is asked to define “Grouping” on a test. Which answer is correct?",
        "choices": [
          "A clickable control that filters a pivot table by category values.",
          "The field placed in a pivot’s rows area, defining the main groups down the side of the summary.",
          "The cells of raw data a pivot table summarises; rows outside it are ignored.",
          "Collecting records that share a category value, such as all sales in one region, so they can be summarised together."
        ],
        "answer": 3,
        "explanation": "Correct: (d). Grouping means: Collecting records that share a category value, such as all sales in one region, so they can be summarised together. (a) is the definition of Slicer, not of Grouping. (b) is the definition of Row field, not of Grouping. (c) is the definition of Source range, not of Grouping."
      },
      {
        "module": 6,
        "q": "Which of the following is TRUE about Grand total?",
        "choices": [
          "A clickable control that filters a pivot table by category values.",
          "The field placed in a pivot’s rows area, defining the main groups down the side of the summary.",
          "The overall total across all groups in a pivot table, used to check the pivot against the source data.",
          "A pivot calculation that averages a value per group; group averages must not be averaged again."
        ],
        "answer": 2,
        "explanation": "Correct: (c). Grand total: The overall total across all groups in a pivot table, used to check the pivot against the source data. (a) describes Slicer, not Grand total. (b) describes Row field, not Grand total. (d) describes Average summary, not Grand total."
      },
      {
        "module": 7,
        "q": "During a review, a classmate describes something as: “A circular chart showing shares of a whole as slices; readable only with a few categories.” Which term are they describing?",
        "choices": [
          "Pie chart",
          "Dual axis",
          "Series",
          "Cherry-picking"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Pie chart is the term for: A circular chart showing shares of a whole as slices; readable only with a few categories. (b) Dual axis means A chart with two vertical axes on different scales, which can fake or hide relationships. (c) Series means One set of related values plotted in a chart, such as sales for a single region. (d) Cherry-picking means Selecting only the data that supports a claim while hiding data that does not."
      },
      {
        "module": 7,
        "q": "A student is asked to define “Series” on a test. Which answer is correct?",
        "choices": [
          "Selecting only the data that supports a claim while hiding data that does not.",
          "The measurement scale of a value, such as pounds, dollars, or percent, stated on the axis.",
          "A chart with two vertical axes on different scales, which can fake or hide relationships.",
          "One set of related values plotted in a chart, such as sales for a single region."
        ],
        "answer": 3,
        "explanation": "Correct: (d). Series means: One set of related values plotted in a chart, such as sales for a single region. (a) is the definition of Cherry-picking, not of Series. (b) is the definition of Unit, not of Series. (c) is the definition of Dual axis, not of Series."
      },
      {
        "module": 7,
        "q": "Which of the following is TRUE about Axis?",
        "choices": [
          "An axis that does not start at zero, which can exaggerate small differences in bar charts.",
          "A reference line on a chart, horizontal or vertical, against which values are measured.",
          "A chart with two vertical axes on different scales, which can fake or hide relationships.",
          "A circular chart showing shares of a whole as slices; readable only with a few categories."
        ],
        "answer": 1,
        "explanation": "Correct: (b). Axis: A reference line on a chart, horizontal or vertical, against which values are measured. (a) describes Truncated axis, not Axis. (c) describes Dual axis, not Axis. (d) describes Pie chart, not Axis."
      },
      {
        "module": 7,
        "q": "Final scenario: A rival’s chart makes their 102 sales look double your 100 sales. What should you check first?",
        "choices": [
          "Whether the vertical axis starts at zero",
          "The chart’s colours",
          "The font of the title",
          "The number of data labels"
        ],
        "answer": 0,
        "explanation": "Correct: (a). A truncated axis exaggerates small differences, which is the classic way to make 102 look double 100. (b) is wrong: colour does not change bar lengths. (c) is wrong: fonts do not distort values. (d) is wrong: labels report values; they do not stretch bars."
      },
      {
        "module": 8,
        "q": "During a review, a classmate describes something as: “The people a report is written for, whose decisions decide which numbers belong in it.” Which term are they describing?",
        "choices": [
          "White space",
          "Executive summary",
          "Audience",
          "KPI"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Audience is the term for: The people a report is written for, whose decisions decide which numbers belong in it. (a) White space means Empty space in a layout that separates items so readers can scan without strain. (b) Executive summary means A short opening section giving a report’s main findings before the supporting detail. (d) KPI means A key performance indicator: one of a few chosen measures that track progress toward a goal."
      },
      {
        "module": 8,
        "q": "A student is asked to define “Dashboard” on a test. Which answer is correct?",
        "choices": [
          "A report that lets readers move from a summary number into the detailed records behind it.",
          "A one-screen display of the key numbers needed to monitor or run something, designed for a quick glance.",
          "The value a metric is aiming for, shown beside the actual value so progress can be judged.",
          "A key performance indicator: one of a few chosen measures that track progress toward a goal."
        ],
        "answer": 1,
        "explanation": "Correct: (b). Dashboard means: A one-screen display of the key numbers needed to monitor or run something, designed for a quick glance. (a) is the definition of Drill-down report, not of Dashboard. (c) is the definition of Target, not of Dashboard. (d) is the definition of KPI, not of Dashboard."
      },
      {
        "module": 8,
        "q": "Which statement about White space is correct?",
        "choices": [
          "What a dataset includes and excludes, such as which stores or dates, stated as a limit of the report.",
          "The value a metric is aiming for, shown beside the actual value so progress can be judged.",
          "A measured number used to track something, such as orders per day or average basket value.",
          "Empty space in a layout that separates items so readers can scan without strain."
        ],
        "answer": 3,
        "explanation": "Correct: (d). White space: Empty space in a layout that separates items so readers can scan without strain. (a) describes Coverage, not White space. (b) describes Target, not White space. (c) describes Metric, not White space."
      },
      {
        "module": 9,
        "q": "During a review, a classmate describes something as: “Where data values cluster, described by the mean, median, or mode.” Which term are they describing?",
        "choices": [
          "Variance",
          "Interquartile range",
          "Centre",
          "Skew"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Centre is the term for: Where data values cluster, described by the mean, median, or mode. (a) Variance means The average of the squared distances from the mean; its square root is the standard deviation. (b) Interquartile range means The spread of the middle half of sorted data, from the first to the third quartile. (d) Skew means An imbalance in data where a few extreme values pull the mean away from the typical value."
      },
      {
        "module": 9,
        "q": "A student is asked to define “Distribution” on a test. Which answer is correct?",
        "choices": [
          "The pattern of how values are spread out, such as clustered, even, or skewed.",
          "Where data values cluster, described by the mean, median, or mode.",
          "One of the values dividing sorted data into four equal parts; the middle quartile is the median.",
          "Describing a measure, like the median, that extreme values barely change."
        ],
        "answer": 0,
        "explanation": "Correct: (a). Distribution means: The pattern of how values are spread out, such as clustered, even, or skewed. (b) is the definition of Centre, not of Distribution. (c) is the definition of Quartile, not of Distribution. (d) is the definition of Robust, not of Distribution."
      },
      {
        "module": 9,
        "q": "Which statement about Typical value is correct?",
        "choices": [
          "The pattern of how values are spread out, such as clustered, even, or skewed.",
          "A measure of spread giving the typical distance of values from their mean.",
          "An imbalance in data where a few extreme values pull the mean away from the typical value.",
          "A single number chosen to represent the centre of data, such as the median."
        ],
        "answer": 3,
        "explanation": "Correct: (d). Typical value: A single number chosen to represent the centre of data, such as the median. (a) describes Distribution, not Typical value. (b) describes Standard deviation, not Typical value. (c) describes Skew, not Typical value."
      },
      {
        "module": 10,
        "q": "During a review, a classmate describes something as: “A sample chosen so every member of the population has an equal chance of being picked.” Which term are they describing?",
        "choices": [
          "Population",
          "Random sample",
          "Sampling bias",
          "Margin of error"
        ],
        "answer": 1,
        "explanation": "Correct: (b). Random sample is the term for: A sample chosen so every member of the population has an equal chance of being picked. (a) Population means The whole group a study wants to describe, such as all customers of a shop. (c) Sampling bias means A systematic flaw where the sample differs from the population, distorting results. (d) Margin of error means The range of uncertainty around a sample estimate, shrinking as the sample grows."
      },
      {
        "module": 10,
        "q": "A student is asked to define “Estimate” on a test. Which answer is correct?",
        "choices": [
          "A value calculated from a sample to approximate the population value, always carrying some uncertainty.",
          "The tendency of extreme measurements to be followed by more typical ones, without any intervention.",
          "A sample chosen so every member of the population has an equal chance of being picked.",
          "A relationship where one thing actually produces a change in another."
        ],
        "answer": 0,
        "explanation": "Correct: (a). Estimate means: A value calculated from a sample to approximate the population value, always carrying some uncertainty. (b) is the definition of Regression to the mean, not of Estimate. (c) is the definition of Random sample, not of Estimate. (d) is the definition of Causation, not of Estimate."
      },
      {
        "module": 10,
        "q": "Which of the following is TRUE about Statistical significance?",
        "choices": [
          "A systematic flaw where the sample differs from the population, distorting results.",
          "The arithmetic difference between two percentages, such as 40% to 45% being five percentage points.",
          "A judgement that an observed pattern is unlikely to be pure chance, given the sample size.",
          "The smaller group actually measured, used to estimate facts about the population."
        ],
        "answer": 2,
        "explanation": "Correct: (c). Statistical significance: A judgement that an observed pattern is unlikely to be pure chance, given the sample size. (a) describes Sampling bias, not Statistical significance. (b) describes Percentage point, not Statistical significance. (d) describes Sample, not Statistical significance."
      },
      {
        "module": 10,
        "q": "Final scenario: An advert claims “complaints down 50%!” — from 2 complaints to 1. What is the problem?",
        "choices": [
          "The percentage is calculated incorrectly",
          "The percentage hides a tiny base: a change of one complaint is being dressed as a dramatic fall",
          "Percentages should never be used",
          "Complaints cannot be counted"
        ],
        "answer": 1,
        "explanation": "Correct: (b). 2 to 1 is indeed 50%, but the base rate makes it meaningless as evidence. (a) is wrong: the arithmetic is correct; the framing misleads. (c) is wrong: percentages are fine with honest bases. (d) is wrong: complaints are countable — the issue is the tiny count."
      },
      {
        "module": 11,
        "q": "During a review, a classmate describes something as: “A function attached to an object, called with a dot, such as df.sort_values(\"sales\").” Which term are they describing?",
        "choices": [
          "Index",
          "Library",
          "DataFrame",
          "Method"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Method is the term for: A function attached to an object, called with a dot, such as df.sort_values(\"sales\"). (a) Index means The row labels of a DataFrame, used to identify and align records. (b) Library means A reusable collection of code, such as pandas, that adds ready-made tools to a language. (c) DataFrame means The pandas table object: rows and columns of labelled data, like a tidy spreadsheet table."
      },
      {
        "module": 11,
        "q": "A student is asked to define “groupby” on a test. Which answer is correct?",
        "choices": [
          "One column of a DataFrame, holding a single variable’s values.",
          "A Python library for working with tabular data, built around the DataFrame.",
          "The pandas operation that groups rows by a category so each group can be summarised, like a pivot table.",
          "A function attached to an object, called with a dot, such as df.sort_values(\"sales\")."
        ],
        "answer": 2,
        "explanation": "Correct: (c). groupby means: The pandas operation that groups rows by a category so each group can be summarised, like a pivot table. (a) is the definition of Series, not of groupby. (b) is the definition of pandas, not of groupby. (d) is the definition of Method, not of groupby."
      },
      {
        "module": 11,
        "q": "Which of the following is TRUE about Reproducibility?",
        "choices": [
          "The property that running the same script on the same data gives the same result every time.",
          "The row labels of a DataFrame, used to identify and align records.",
          "A saved file of code instructions that can be run repeatedly to perform the same analysis.",
          "The pandas function that loads a CSV file into a DataFrame."
        ],
        "answer": 0,
        "explanation": "Correct: (a). Reproducibility: The property that running the same script on the same data gives the same result every time. (b) describes Index, not Reproducibility. (c) describes Script, not Reproducibility. (d) describes read_csv, not Reproducibility."
      },
      {
        "module": 12,
        "q": "During a review, a classmate describes something as: “Personal data needing extra protection, such as health, financial, or location information.” Which term are they describing?",
        "choices": [
          "Data breach",
          "Data privacy",
          "Retention",
          "Sensitive data"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Sensitive data is the term for: Personal data needing extra protection, such as health, financial, or location information. (a) Data breach means An incident where personal data is accessed, copied, or exposed without authorisation. (b) Data privacy means Protecting personal information by controlling how it is collected, stored, accessed, shared, and deleted. (c) Retention means How long data is kept before deletion; responsible practice keeps it only as long as the purpose requires."
      },
      {
        "module": 12,
        "q": "A student is asked to define “Sensitive data” on a test. Which answer is correct?",
        "choices": [
          "The person personal data is about, who holds rights over how it is used.",
          "Personal data needing extra protection, such as health, financial, or location information.",
          "Removing or altering identifying details so individuals cannot reasonably be identified from shared data.",
          "Protecting personal information by controlling how it is collected, stored, accessed, shared, and deleted."
        ],
        "answer": 1,
        "explanation": "Correct: (b). Sensitive data means: Personal data needing extra protection, such as health, financial, or location information. (a) is the definition of Data subject, not of Sensitive data. (c) is the definition of Anonymisation, not of Sensitive data. (d) is the definition of Data privacy, not of Sensitive data."
      },
      {
        "module": 12,
        "q": "Which of the following is TRUE about Data subject?",
        "choices": [
          "The person personal data is about, who holds rights over how it is used.",
          "A systematic slant in data or analysis that treats some groups unfairly.",
          "An incident where personal data is accessed, copied, or exposed without authorisation.",
          "How long data is kept before deletion; responsible practice keeps it only as long as the purpose requires."
        ],
        "answer": 0,
        "explanation": "Correct: (a). Data subject: The person personal data is about, who holds rights over how it is used. (b) describes Bias (data), not Data subject. (c) describes Data breach, not Data subject. (d) describes Retention, not Data subject."
      }
    ]
  }
};
