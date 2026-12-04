// cmp113 - Module 2: Spreadsheet Foundations: Cells, Formulas & References
module.exports = {
  "number": 2,
  "slug": "spreadsheet-foundations",
  "title": "Spreadsheet Foundations: Cells, Formulas & References",
  "estTime": "3–4 hours",
  "objectives": [
    "Navigate a spreadsheet using cell addresses, rows, and columns.",
    "Write a formula that adds, subtracts, multiplies, and divides cell values.",
    "Explain the difference between a relative and an absolute reference.",
    "Use the fill handle to copy a formula down a column safely.",
    "Spot and fix common formula errors such as #DIV/0! and #VALUE!."
  ],
  "sections": [
    {
      "heading": "The Grid: Cells, Rows, and Columns",
      "html": "<p>A spreadsheet is a grid. Columns run down the sheet and are labelled with letters; rows run across and are numbered. Where a column and row meet is a cell, named by its address: B4 means column B, row 4. Every formula you write refers to cells by these addresses, so reading addresses fluently is the first skill.</p>\n<p><strong>Cell.</strong> One box in a spreadsheet grid, identified by its column letter and row number, such as B4. </p>\n<p><strong>Cell address.</strong> The name of a cell, made of its column letter and row number, used to refer to it in formulas. </p>\n<p><strong>Formula.</strong> An instruction in a cell, starting with =, that calculates a value from other cells. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> A cell address is column letter plus row number — B4, C12, AA7. Formulas speak in addresses.</div></p>\n"
    },
    {
      "heading": "Formulas: Teaching the Sheet to Calculate",
      "html": "<p>A formula starts with an equals sign and tells the sheet to calculate instead of store. =A1+A2 adds two cells; =A1*0.2 finds twenty percent of a value. The power of a formula is that it recalculates: change an input and every result that depends on it updates instantly. Typed totals go stale; formulas stay true.</p>\n<p><strong>Relative reference.</strong> A cell reference that changes when a formula is copied, so =A1 becomes =A2 one row down. </p>\n<p><strong>Absolute reference.</strong> A cell reference fixed with dollar signs, such as $B$1, that does not change when a formula is copied. </p>\n<p><strong>Fill handle.</strong> The small square at a selected cell’s corner; dragging it copies the cell’s formula or pattern to neighbouring cells. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> If a number can be calculated from other cells, it should be a formula, never typed by hand.</div></p>\n"
    },
    {
      "heading": "Relative and Absolute References",
      "html": "<p>When you copy a formula, relative references move with it: =A1+B1 copied one row down becomes =A2+B2, which is usually what you want. An absolute reference, written with dollar signs like $B$1, stays fixed when copied — perfect for a tax rate or a conversion factor that every row shares. Choosing wrongly is the most common spreadsheet bug.</p>\n<p><strong>Workbook.</strong> A spreadsheet file containing one or more worksheets. </p>\n<p><strong>Worksheet.</strong> One grid page inside a workbook, shown as a tab at the bottom of the window. </p>\n<p><strong>Range.</strong> A rectangular block of cells, written with a colon, such as A1:A10 for ten cells in a column. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Relative references travel; absolute references ($B$1) stay put. Decide which you need before you copy.</div></p>\n"
    },
    {
      "heading": "Copying Formulas With the Fill Handle",
      "html": "<p>The small square at a selected cell’s corner is the fill handle. Drag it down and the formula copies to every row, adjusting relative references as it goes. This one gesture turns a single correct formula into a thousand correct answers — and one wrong formula into a thousand wrong ones, so check the first few rows after every fill.</p>\n<p><strong>Operator.</strong> A symbol that performs a calculation in a formula, such as + for add, * for multiply, and / for divide. </p>\n<p><strong>Recalculation.</strong> The spreadsheet automatically updating every formula result when an input cell changes. </p>\n<p><strong>#DIV/0!.</strong> An error shown when a formula tries to divide by zero or by an empty cell. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Fill once, then check the first, middle, and last rows. A copied error multiplies quietly.</div></p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p>You can now write formulas, choose references, and copy them safely. Common mistakes: typing a total instead of a formula, forgetting the equals sign so the sheet stores text, and using a relative reference for a shared rate so it drifts down the column. When a cell shows an error like #DIV/0!, read it as a clue, not a failure — it names exactly what went wrong.</p>\n<p><strong>#VALUE!.</strong> An error shown when a formula tries to do maths on text or another unsuitable value. </p>\n<p><strong>Hard-coded value.</strong> A number typed directly into a formula or cell instead of being calculated, which goes stale when inputs change. </p>\n<p><strong>Input cell.</strong> A cell whose value is typed in by a person and used by formulas elsewhere in the sheet. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Errors are messages. #DIV/0! means a division by zero; #VALUE! means maths on text. Fix the cause, not the display.</div></p>\n"
    }
  ],
  "keyTerms": [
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
      "term": "Fill handle",
      "def": "The small square at a selected cell’s corner; dragging it copies the cell’s formula or pattern to neighbouring cells."
    },
    {
      "term": "Workbook",
      "def": "A spreadsheet file containing one or more worksheets."
    },
    {
      "term": "Worksheet",
      "def": "One grid page inside a workbook, shown as a tab at the bottom of the window."
    },
    {
      "term": "Range",
      "def": "A rectangular block of cells, written with a colon, such as A1:A10 for ten cells in a column."
    },
    {
      "term": "Operator",
      "def": "A symbol that performs a calculation in a formula, such as + for add, * for multiply, and / for divide."
    },
    {
      "term": "Recalculation",
      "def": "The spreadsheet automatically updating every formula result when an input cell changes."
    },
    {
      "term": "#DIV/0!",
      "def": "An error shown when a formula tries to divide by zero or by an empty cell."
    },
    {
      "term": "#VALUE!",
      "def": "An error shown when a formula tries to do maths on text or another unsuitable value."
    },
    {
      "term": "Hard-coded value",
      "def": "A number typed directly into a formula or cell instead of being calculated, which goes stale when inputs change."
    },
    {
      "term": "Input cell",
      "def": "A cell whose value is typed in by a person and used by formulas elsewhere in the sheet."
    }
  ],
  "video": {
    "title": "Excel Formulas and Functions Tutorial",
    "embedUrl": "https://www.youtube.com/embed/Jl0Qk63z2ZY",
    "note": "A clear tour of spreadsheet formulas and functions. Follow along in your own spreadsheet and try each formula as it appears.",
    "more": [
      {
        "title": "Excel: Intro to Formulas",
        "url": "https://www.youtube.com/watch?v=xc14gFFyiTw"
      },
      {
        "title": "How to Use XLOOKUP in Excel (From Beginner to Advanced)",
        "url": "https://www.youtube.com/watch?v=A6Mt2LfJfz0"
      },
      {
        "title": "Webinar: How to Automate Manual Work in Excel Without Coding (Part 2)",
        "url": "https://www.youtube.com/watch?v=PS0cdWgmYvU"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In your own words, explain what “Cell” means and why it matters in this module. Use one example from the module.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Cell — One box in a spreadsheet grid, identified by its column letter and row number, such as B4. Step 2: It matters because it supports this objective: Navigate a spreadsheet using cell addresses, rows, and columns. Step 3: A good answer names the term correctly, explains it in plain words, and gives one real example from the module sections.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Compare “Cell address” and “Formula”. How are they different, and when would you use each one?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Cell address — The name of a cell, made of its column letter and row number, used to refer to it in formulas. Step 2: Formula — An instruction in a cell, starting with =, that calculates a value from other cells. Step 3: A good answer states both definitions accurately and gives one situation where each one is the right choice.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Cell B2 holds a price of 80 and cell B1 holds a tax rate of 0.25. The formula in C2 is =B2*(1+$B$1). What value appears in C2? What would C3 show if the formula were copied down with a relative reference to B1 instead?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: C2 = 80 × (1 + 0.25) = 80 × 1.25 = 100. Step 2: With a relative reference, copying down one row changes $B$1 to B2, so C3 would use B2’s price as the rate — a wrong, drifting result. Step 3: The absolute reference keeps every row pointed at the one tax rate.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A classmate says they do not understand this module's main idea: “Write a formula that adds, subtracts, multiplies, and divides cell values.” Explain it to them in three short sentences, in plain words.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Start with the plain idea — Write a formula that adds, subtracts, multiplies, and divides cell values. Step 2: Give one concrete example from the module sections. Step 3: End with what the classmate should be able to do or spot after learning it. A good answer uses no jargon without explaining it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Write a short scenario (3–4 sentences) in which someone gets “Fill handle” wrong, and explain what the correct understanding or action would be.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: The scenario shows the mistake clearly. Step 2: The correct view is: Fill handle — The small square at a selected cell’s corner; dragging it copies the cell’s formula or pattern to neighbouring cells. Step 3: The fix follows from that definition and from the module's accuracy and safety rules. A good answer names the mistake, the correct fact, and the correct action.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> What is the single most important accuracy or safety point in this module, and what could go wrong if someone ignores it?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Name the point — it comes from this module's objectives: Spot and fix common formula errors such as #DIV/0! and #VALUE!. Step 2: Explain why it matters in plain words. Step 3: Describe one realistic consequence of ignoring it, and the correct habit instead. A good answer is specific to this module, not a general statement about being careful.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does the term “Cell” mean?",
      "choices": [
        "One box in a spreadsheet grid, identified by its column letter and row number, such as B4.",
        "An error shown when a formula tries to divide by zero or by an empty cell.",
        "A cell reference that changes when a formula is copied, so =A1 becomes =A2 one row down.",
        "A number typed directly into a formula or cell instead of being calculated, which goes stale when inputs change."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Cell means: One box in a spreadsheet grid, identified by its column letter and row number, such as B4. (b) is the definition of #DIV/0!, not of Cell. (c) is the definition of Relative reference, not of Cell. (d) is the definition of Hard-coded value, not of Cell."
    },
    {
      "q": "Which term means: A cell reference fixed with dollar signs, such as $B$1, that does not change when a formula is copied.",
      "choices": [
        "Range",
        "Input cell",
        "Absolute reference",
        "Fill handle"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Absolute reference is the term for: A cell reference fixed with dollar signs, such as $B$1, that does not change when a formula is copied. (a) Range means A rectangular block of cells, written with a colon, such as A1:A10 for ten cells in a column. (b) Input cell means A cell whose value is typed in by a person and used by formulas elsewhere in the sheet. (d) Fill handle means The small square at a selected cell’s corner; dragging it copies the cell’s formula or pattern to neighbouring cells."
    },
    {
      "q": "Which of the following is TRUE about Range?",
      "choices": [
        "An error shown when a formula tries to divide by zero or by an empty cell.",
        "A rectangular block of cells, written with a colon, such as A1:A10 for ten cells in a column.",
        "A cell whose value is typed in by a person and used by formulas elsewhere in the sheet.",
        "A symbol that performs a calculation in a formula, such as + for add, * for multiply, and / for divide."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Range: A rectangular block of cells, written with a colon, such as A1:A10 for ten cells in a column. (a) describes #DIV/0!, not Range. (c) describes Input cell, not Range. (d) describes Operator, not Range."
    },
    {
      "q": "Which term means: An instruction in a cell, starting with =, that calculates a value from other cells.",
      "choices": [
        "Recalculation",
        "Cell",
        "Range",
        "Formula"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Formula is the term for: An instruction in a cell, starting with =, that calculates a value from other cells. (a) Recalculation means The spreadsheet automatically updating every formula result when an input cell changes. (b) Cell means One box in a spreadsheet grid, identified by its column letter and row number, such as B4. (c) Range means A rectangular block of cells, written with a colon, such as A1:A10 for ten cells in a column."
    },
    {
      "q": "What does the term “#DIV/0!” mean?",
      "choices": [
        "The spreadsheet automatically updating every formula result when an input cell changes.",
        "A cell whose value is typed in by a person and used by formulas elsewhere in the sheet.",
        "An error shown when a formula tries to divide by zero or by an empty cell.",
        "A rectangular block of cells, written with a colon, such as A1:A10 for ten cells in a column."
      ],
      "answer": 2,
      "explanation": "Correct: (c). #DIV/0! means: An error shown when a formula tries to divide by zero or by an empty cell. (a) is the definition of Recalculation, not of #DIV/0!. (b) is the definition of Input cell, not of #DIV/0!. (d) is the definition of Range, not of #DIV/0!."
    },
    {
      "q": "Which of the following is TRUE about Workbook?",
      "choices": [
        "A spreadsheet file containing one or more worksheets.",
        "One box in a spreadsheet grid, identified by its column letter and row number, such as B4.",
        "The spreadsheet automatically updating every formula result when an input cell changes.",
        "The small square at a selected cell’s corner; dragging it copies the cell’s formula or pattern to neighbouring cells."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Workbook: A spreadsheet file containing one or more worksheets. (b) describes Cell, not Workbook. (c) describes Recalculation, not Workbook. (d) describes Fill handle, not Workbook."
    },
    {
      "q": "Leo copies the formula =A2*$B$1 down ten rows. What happens to the two references?",
      "choices": [
        "Both stay fixed",
        "A2 stays fixed while $B$1 moves",
        "Both move down one row each time",
        "A2 becomes A3, A4, and so on, while $B$1 stays fixed"
      ],
      "answer": 3,
      "explanation": "Correct: (d). A2 is relative, so it moves with each row; $B$1 is absolute, so it stays fixed. (a) is wrong: the relative reference does change. (b) reverses the two behaviours. (c) is wrong: the dollar signs prevent $B$1 from moving."
    },
    {
      "q": "A total cell shows #VALUE! after a new row is added. What is the most likely cause?",
      "choices": [
        "The computer is out of memory",
        "One of the cells in the formula contains text instead of a number",
        "The formula needs an absolute reference",
        "The worksheet is too large"
      ],
      "answer": 1,
      "explanation": "Correct: (b). #VALUE! means the formula tried to do maths on an unsuitable value, usually text in a numeric cell. (a) is wrong: memory problems do not produce this error. (c) is wrong: reference type does not cause #VALUE!. (d) is wrong: sheet size does not change a formula’s result type."
    }
  ],
  "studyGuide": "\n<h3>Module 2 — Spreadsheet Foundations: Cells, Formulas & References: Quick Reference</h3>\n<p><strong>Core idea:</strong> Navigate a spreadsheet using cell addresses, rows, and columns.</p>\n<p><strong>Key terms:</strong> Cell · Cell address · Formula · Relative reference · Absolute reference · Fill handle · Workbook · Worksheet.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Navigate a spreadsheet using cell addresses, rows, and columns.</li>\n<li>Write a formula that adds, subtracts, multiplies, and divides cell values.</li>\n<li>Explain the difference between a relative and an absolute reference.</li>\n</ul>\n<p><strong>Watch out:</strong> Never type a total that a formula could calculate — typed totals go stale the moment an input changes.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
