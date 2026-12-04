// cmp113 - Module 3: Everyday Functions: SUM, AVERAGE, IF, COUNTIF & Lookups
module.exports = {
  "number": 3,
  "slug": "everyday-functions",
  "title": "Everyday Functions: SUM, AVERAGE, IF, COUNTIF & Lookups",
  "estTime": "3–4 hours",
  "objectives": [
    "Use SUM, AVERAGE, MIN, MAX, and COUNT on a range of cells.",
    "Write an IF formula that returns different results for different cases.",
    "Count and add up only the rows that meet a condition with COUNTIF and SUMIF.",
    "Look up a value in a table with XLOOKUP or VLOOKUP.",
    "Combine functions to answer a two-part question."
  ],
  "sections": [
    {
      "heading": "Functions: Ready-Made Calculations",
      "html": "<p>A function is a named calculation built into the spreadsheet. =SUM(A1:A10) adds a range; =AVERAGE(A1:A10) finds its mean. Functions take arguments — the values in brackets — and return one result. Learning a dozen common functions covers most everyday analysis, because real questions are usually sums, averages, counts, and lookups in disguise.</p>\n<p><strong>Function.</strong> A named, built-in calculation in a spreadsheet, such as SUM or AVERAGE, that takes arguments and returns a result. </p>\n<p><strong>Argument.</strong> A value passed into a function inside its brackets, such as the range in SUM(A1:A10). </p>\n<p><strong>SUM.</strong> A function that adds all the numbers in a range. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> SUM, AVERAGE, MIN, MAX, COUNT: five functions that answer half of all spreadsheet questions.</div></p>\n"
    },
    {
      "heading": "IF: Making the Sheet Decide",
      "html": "<p>The IF function tests a condition and returns one value if it is true and another if it is false: =IF(B2>=50,\"Pass\",\"Fail\"). Conditions use comparisons such as >=, <, and =. IF turns a column of numbers into a column of decisions, and it is the building block for flags, grades, and warnings throughout a workbook.</p>\n<p><strong>AVERAGE.</strong> A function that returns the mean of the numbers in a range: their total divided by how many there are. </p>\n<p><strong>COUNT.</strong> A function that counts how many cells in a range contain numbers. </p>\n<p><strong>IF function.</strong> A function that tests a condition and returns one value if true and another if false. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> IF(condition, value if true, value if false). One test, two outcomes, no manual checking.</div></p>\n"
    },
    {
      "heading": "Counting and Adding With Conditions",
      "html": "<p>COUNTIF counts only the cells that meet a condition: =COUNTIF(C2:C100,\"North\") counts northern rows. SUMIF adds only matching rows: =SUMIF(C2:C100,\"North\",D2:D100) totals northern sales. These two functions answer the most common business question — “how much, for this group?” — without sorting or splitting the data.</p>\n<p><strong>Condition.</strong> A test that is either true or false, such as B2>=50, used by IF, COUNTIF, and SUMIF. </p>\n<p><strong>COUNTIF.</strong> A function that counts only the cells in a range that meet a given condition. </p>\n<p><strong>SUMIF.</strong> A function that adds only the values in a range whose matching cells meet a given condition. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> COUNTIF and SUMIF filter and calculate in one step. Reach for them whenever a question says “for this group”.</div></p>\n"
    },
    {
      "heading": "Lookups: Finding a Value in a Table",
      "html": "<p>A lookup finds a value in one table and returns related information from another column. XLOOKUP searches a column for a key, such as a product code, and returns the matching price. Lookups replace error-prone manual copying: the price list lives in one place, and every invoice pulls from it, so a price change updates everywhere at once.</p>\n<p><strong>Lookup.</strong> Finding a key value in a table and returning related information from another column of the same row. </p>\n<p><strong>XLOOKUP.</strong> A modern lookup function that searches one range for a key and returns the matching value from another range. </p>\n<p><strong>Key.</strong> The value used to identify a record in a lookup, such as a product code or customer number. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Store reference data once and look it up everywhere. One source of truth, zero stale copies.</div></p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p>You can now summarise ranges, make decisions with IF, filter with COUNTIF and SUMIF, and fetch values with lookups. Common mistakes: including the header row in a numeric range, mismatching the ranges in SUMIF so rows pair up wrongly, and looking up a key that has trailing spaces so the match fails. When a lookup returns #N/A, check the key for typos and spaces first.</p>\n<p><strong>#N/A.</strong> An error shown when a lookup cannot find its key in the search range. </p>\n<p><strong>MIN and MAX.</strong> Functions that return the smallest and largest values in a range. </p>\n<p><strong>Nested function.</strong> A function placed inside another function’s arguments, so one calculation feeds into the next. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> #N/A from a lookup usually means the key does not match exactly — check spelling and stray spaces before rewriting the formula.</div></p>\n"
    }
  ],
  "keyTerms": [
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
    },
    {
      "term": "IF function",
      "def": "A function that tests a condition and returns one value if true and another if false."
    },
    {
      "term": "Condition",
      "def": "A test that is either true or false, such as B2>=50, used by IF, COUNTIF, and SUMIF."
    },
    {
      "term": "COUNTIF",
      "def": "A function that counts only the cells in a range that meet a given condition."
    },
    {
      "term": "SUMIF",
      "def": "A function that adds only the values in a range whose matching cells meet a given condition."
    },
    {
      "term": "Lookup",
      "def": "Finding a key value in a table and returning related information from another column of the same row."
    },
    {
      "term": "XLOOKUP",
      "def": "A modern lookup function that searches one range for a key and returns the matching value from another range."
    },
    {
      "term": "Key",
      "def": "The value used to identify a record in a lookup, such as a product code or customer number."
    },
    {
      "term": "#N/A",
      "def": "An error shown when a lookup cannot find its key in the search range."
    },
    {
      "term": "MIN and MAX",
      "def": "Functions that return the smallest and largest values in a range."
    },
    {
      "term": "Nested function",
      "def": "A function placed inside another function’s arguments, so one calculation feeds into the next."
    }
  ],
  "video": {
    "title": "How to Use XLOOKUP in Excel (From Beginner to Advanced)",
    "embedUrl": "https://www.youtube.com/embed/A6Mt2LfJfz0",
    "note": "A thorough XLOOKUP walkthrough. Pause and rebuild each example in your own sheet — lookups are learned by doing.",
    "more": [
      {
        "title": "Excel Formulas and Functions Tutorial",
        "url": "https://www.youtube.com/watch?v=Jl0Qk63z2ZY"
      },
      {
        "title": "Excel: Intro to Formulas",
        "url": "https://www.youtube.com/watch?v=xc14gFFyiTw"
      },
      {
        "title": "Still Spending Hours on Excel Reports? Here's How AI Can Help You Work Faster. | ZaranTech",
        "url": "https://www.youtube.com/watch?v=7l252HqCsn8"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In your own words, explain what “Function” means and why it matters in this module. Use one example from the module.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Function — A named, built-in calculation in a spreadsheet, such as SUM or AVERAGE, that takes arguments and returns a result. Step 2: It matters because it supports this objective: Use SUM, AVERAGE, MIN, MAX, and COUNT on a range of cells. Step 3: A good answer names the term correctly, explains it in plain words, and gives one real example from the module sections.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Compare “Argument” and “SUM”. How are they different, and when would you use each one?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Argument — A value passed into a function inside its brackets, such as the range in SUM(A1:A10). Step 2: SUM — A function that adds all the numbers in a range. Step 3: A good answer states both definitions accurately and gives one situation where each one is the right choice.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Sales in D2:D6 are 120, 80, 200, 50, 150. Regions in C2:C6 are North, South, North, North, South. What does =SUMIF(C2:C6,\"North\",D2:D6) return? What does =COUNTIF(C2:C6,\"North\") return?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: North rows are 120, 200, and 50. Step 2: SUMIF adds them: 120 + 200 + 50 = 370. Step 3: COUNTIF counts them: 3.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A classmate says they do not understand this module's main idea: “Write an IF formula that returns different results for different cases.” Explain it to them in three short sentences, in plain words.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Start with the plain idea — Write an IF formula that returns different results for different cases. Step 2: Give one concrete example from the module sections. Step 3: End with what the classmate should be able to do or spot after learning it. A good answer uses no jargon without explaining it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Write a short scenario (3–4 sentences) in which someone gets “IF function” wrong, and explain what the correct understanding or action would be.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: The scenario shows the mistake clearly. Step 2: The correct view is: IF function — A function that tests a condition and returns one value if true and another if false. Step 3: The fix follows from that definition and from the module's accuracy and safety rules. A good answer names the mistake, the correct fact, and the correct action.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> What is the single most important accuracy or safety point in this module, and what could go wrong if someone ignores it?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Name the point — it comes from this module's objectives: Combine functions to answer a two-part question. Step 2: Explain why it matters in plain words. Step 3: Describe one realistic consequence of ignoring it, and the correct habit instead. A good answer is specific to this module, not a general statement about being careful.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does the term “Function” mean?",
      "choices": [
        "A named, built-in calculation in a spreadsheet, such as SUM or AVERAGE, that takes arguments and returns a result.",
        "An error shown when a lookup cannot find its key in the search range.",
        "A value passed into a function inside its brackets, such as the range in SUM(A1:A10).",
        "The value used to identify a record in a lookup, such as a product code or customer number."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Function means: A named, built-in calculation in a spreadsheet, such as SUM or AVERAGE, that takes arguments and returns a result. (b) is the definition of #N/A, not of Function. (c) is the definition of Argument, not of Function. (d) is the definition of Key, not of Function."
    },
    {
      "q": "Which term means: A function that counts how many cells in a range contain numbers.",
      "choices": [
        "COUNTIF",
        "Key",
        "COUNT",
        "IF function"
      ],
      "answer": 2,
      "explanation": "Correct: (c). COUNT is the term for: A function that counts how many cells in a range contain numbers. (a) COUNTIF means A function that counts only the cells in a range that meet a given condition. (b) Key means The value used to identify a record in a lookup, such as a product code or customer number. (d) IF function means A function that tests a condition and returns one value if true and another if false."
    },
    {
      "q": "Which of the following is TRUE about SUMIF?",
      "choices": [
        "A value passed into a function inside its brackets, such as the range in SUM(A1:A10).",
        "A function that adds only the values in a range whose matching cells meet a given condition.",
        "A named, built-in calculation in a spreadsheet, such as SUM or AVERAGE, that takes arguments and returns a result.",
        "A function placed inside another function’s arguments, so one calculation feeds into the next."
      ],
      "answer": 1,
      "explanation": "Correct: (b). SUMIF: A function that adds only the values in a range whose matching cells meet a given condition. (a) describes Argument, not SUMIF. (c) describes Function, not SUMIF. (d) describes Nested function, not SUMIF."
    },
    {
      "q": "Which term means: A function that adds all the numbers in a range.",
      "choices": [
        "Nested function",
        "IF function",
        "Argument",
        "SUM"
      ],
      "answer": 3,
      "explanation": "Correct: (d). SUM is the term for: A function that adds all the numbers in a range. (a) Nested function means A function placed inside another function’s arguments, so one calculation feeds into the next. (b) IF function means A function that tests a condition and returns one value if true and another if false. (c) Argument means A value passed into a function inside its brackets, such as the range in SUM(A1:A10)."
    },
    {
      "q": "What does the term “Key” mean?",
      "choices": [
        "A function that tests a condition and returns one value if true and another if false.",
        "A function that returns the mean of the numbers in a range: their total divided by how many there are.",
        "The value used to identify a record in a lookup, such as a product code or customer number.",
        "A function that adds all the numbers in a range."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Key means: The value used to identify a record in a lookup, such as a product code or customer number. (a) is the definition of IF function, not of Key. (b) is the definition of AVERAGE, not of Key. (d) is the definition of SUM, not of Key."
    },
    {
      "q": "Which of the following is TRUE about Condition?",
      "choices": [
        "A test that is either true or false, such as B2>=50, used by IF, COUNTIF, and SUMIF.",
        "A function that returns the mean of the numbers in a range: their total divided by how many there are.",
        "The value used to identify a record in a lookup, such as a product code or customer number.",
        "A function that tests a condition and returns one value if true and another if false."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Condition: A test that is either true or false, such as B2>=50, used by IF, COUNTIF, and SUMIF. (b) describes AVERAGE, not Condition. (c) describes Key, not Condition. (d) describes IF function, not Condition."
    },
    {
      "q": "A manager wants the total sales for the South region only. Which formula fits best?",
      "choices": [
        "=SUM(D2:D100)",
        "=COUNTIF(C2:C100,\"South\")",
        "=AVERAGE(D2:D100)",
        "=SUMIF(C2:C100,\"South\",D2:D100)"
      ],
      "answer": 3,
      "explanation": "Correct: (d). SUMIF adds only the sales whose region matches South. (a) is wrong: SUM totals every region. (b) is wrong: COUNTIF counts rows, it does not add sales. (c) is wrong: AVERAGE gives a mean across all regions, not a South total."
    },
    {
      "q": "An invoice uses XLOOKUP to fetch prices from a price list, but one product returns #N/A. The product code on the invoice is “AB-12 ” with a trailing space. What is the fix?",
      "choices": [
        "Change the price list prices",
        "Remove the trailing space so the key matches exactly",
        "Replace XLOOKUP with SUM",
        "Make the reference absolute"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Lookups match keys exactly, so the stray space makes “AB-12 ” a different key. (a) is wrong: prices are not the matching problem. (c) is wrong: SUM cannot fetch a price. (d) is wrong: absolute references affect copying, not matching."
    }
  ],
  "studyGuide": "\n<h3>Module 3 — Everyday Functions: SUM, AVERAGE, IF, COUNTIF & Lookups: Quick Reference</h3>\n<p><strong>Core idea:</strong> Use SUM, AVERAGE, MIN, MAX, and COUNT on a range of cells.</p>\n<p><strong>Key terms:</strong> Function · Argument · SUM · AVERAGE · COUNT · IF function · Condition · COUNTIF.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Use SUM, AVERAGE, MIN, MAX, and COUNT on a range of cells.</li>\n<li>Write an IF formula that returns different results for different cases.</li>\n<li>Count and add up only the rows that meet a condition with COUNTIF and SUMIF.</li>\n</ul>\n<p><strong>Watch out:</strong> Keep SUMIF ranges the same size and aligned, or rows will pair up with the wrong values.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
