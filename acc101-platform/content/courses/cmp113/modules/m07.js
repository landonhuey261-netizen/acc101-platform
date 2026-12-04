// cmp113 - Module 7: Charts That Tell the Truth
module.exports = {
  "number": 7,
  "slug": "charts-that-tell-the-truth",
  "title": "Charts That Tell the Truth",
  "estTime": "3–4 hours",
  "objectives": [
    "Choose the right chart type for a comparison, a trend, and a share.",
    "Label axes, units, and sources so a chart can stand alone.",
    "Explain how a truncated axis or a 3D effect misleads readers.",
    "Use colour to highlight one message instead of decorating everything.",
    "Check a chart against its underlying numbers before sharing it."
  ],
  "sections": [
    {
      "heading": "Match the Chart to the Question",
      "html": "<p>Each chart type answers one kind of question. Bar charts compare amounts across categories. Line charts show change over time. Scatter plots show how two numbers move together. Pie charts show shares of a whole — and only work with a few slices. Choosing the chart before the question produces pretty pictures that answer nothing; choose by question and the chart nearly picks itself.</p>\n<p><strong>Bar chart.</strong> A chart that compares amounts across categories using rectangles whose lengths represent values. </p>\n<p><strong>Line chart.</strong> A chart that shows how a value changes over time by connecting points with a line. </p>\n<p><strong>Scatter plot.</strong> A chart that plots pairs of numbers as points to show how two variables relate. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Compare with bars, trend with lines, relate with scatter, share with pies (few slices only).</div></p>\n"
    },
    {
      "heading": "Titles, Axes, and Units",
      "html": "<p>A chart must stand alone: a title that states the message, axis labels with units, and a note of the data source and date range. “Sales” is not a title; “Monthly sales rose after the March price cut” is. A reader who must guess what the numbers mean will guess wrong, and a chart that needs its author standing beside it has failed.</p>\n<p><strong>Pie chart.</strong> A circular chart showing shares of a whole as slices; readable only with a few categories. </p>\n<p><strong>Axis.</strong> A reference line on a chart, horizontal or vertical, against which values are measured. </p>\n<p><strong>Truncated axis.</strong> An axis that does not start at zero, which can exaggerate small differences in bar charts. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Title states the message, axes carry units, source is named. A chart should explain itself.</div></p>\n"
    },
    {
      "heading": "How Charts Lie",
      "html": "<p>The oldest trick is the truncated axis: start the vertical axis at 90 instead of 0 and a small rise looks like a mountain. Other tricks include cherry-picked date ranges, dual axes that fake a relationship, and 3D effects that distort slice sizes. You will meet these in the wild; your job is to spot them in others’ charts and never use them in your own.</p>\n<p><strong>Data label.</strong> Text on a chart showing the exact value of a bar, point, or slice. </p>\n<p><strong>Legend.</strong> A key explaining what each colour or symbol in a chart represents. </p>\n<p><strong>Series.</strong> One set of related values plotted in a chart, such as sales for a single region. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Bar charts start at zero. If a chart makes a small change look huge, check where the axis begins.</div></p>\n"
    },
    {
      "heading": "Colour With a Purpose",
      "html": "<p>Colour is a spotlight. Grey out the background series and colour the one that matters, and the reader’s eye lands exactly where the story is. Colouring every bar differently forces the reader to decode a legend for no gain. Keep palettes simple, consistent across a report, and readable for colour-blind readers by not relying on red-versus-green alone.</p>\n<p><strong>Unit.</strong> The measurement scale of a value, such as pounds, dollars, or percent, stated on the axis. </p>\n<p><strong>Cherry-picking.</strong> Selecting only the data that supports a claim while hiding data that does not. </p>\n<p><strong>Dual axis.</strong> A chart with two vertical axes on different scales, which can fake or hide relationships. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> One highlight colour, everything else quiet. Colour should point, not decorate.</div></p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p>You can now choose chart types by question, label them completely, and spot the common distortions. The most common mistake is the pie chart with twelve slices nobody can compare. The second is a bar chart whose axis starts far from zero. Before sharing any chart, read its numbers back from the data table — if the picture and the numbers disagree, the picture is wrong.</p>\n<p><strong>Colour palette.</strong> The set of colours used in a chart or report, kept consistent so colours keep their meaning. </p>\n<p><strong>Source note.</strong> A line under a chart naming where the data came from and the period it covers. </p>\n<p><strong>Visual distortion.</strong> Any design choice, such as 3D effects or a cut axis, that makes values look different from their true size. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Check every chart against its numbers. The data is the truth; the chart is only its portrait.</div></p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Bar chart",
      "def": "A chart that compares amounts across categories using rectangles whose lengths represent values."
    },
    {
      "term": "Line chart",
      "def": "A chart that shows how a value changes over time by connecting points with a line."
    },
    {
      "term": "Scatter plot",
      "def": "A chart that plots pairs of numbers as points to show how two variables relate."
    },
    {
      "term": "Pie chart",
      "def": "A circular chart showing shares of a whole as slices; readable only with a few categories."
    },
    {
      "term": "Axis",
      "def": "A reference line on a chart, horizontal or vertical, against which values are measured."
    },
    {
      "term": "Truncated axis",
      "def": "An axis that does not start at zero, which can exaggerate small differences in bar charts."
    },
    {
      "term": "Data label",
      "def": "Text on a chart showing the exact value of a bar, point, or slice."
    },
    {
      "term": "Legend",
      "def": "A key explaining what each colour or symbol in a chart represents."
    },
    {
      "term": "Series",
      "def": "One set of related values plotted in a chart, such as sales for a single region."
    },
    {
      "term": "Unit",
      "def": "The measurement scale of a value, such as pounds, dollars, or percent, stated on the axis."
    },
    {
      "term": "Cherry-picking",
      "def": "Selecting only the data that supports a claim while hiding data that does not."
    },
    {
      "term": "Dual axis",
      "def": "A chart with two vertical axes on different scales, which can fake or hide relationships."
    },
    {
      "term": "Colour palette",
      "def": "The set of colours used in a chart or report, kept consistent so colours keep their meaning."
    },
    {
      "term": "Source note",
      "def": "A line under a chart naming where the data came from and the period it covers."
    },
    {
      "term": "Visual distortion",
      "def": "Any design choice, such as 3D effects or a cut axis, that makes values look different from their true size."
    }
  ],
  "video": {
    "title": "Charts Are Like Pasta - Data Visualization Part 1: Crash Course Statistics #5",
    "embedUrl": "https://www.youtube.com/embed/hEWY6kkBdpo",
    "note": "How chart types map to questions, from Crash Course Statistics. Note the warnings about misleading graphs as you watch.",
    "more": [
      {
        "title": "How To Choose The Right Graph (Types of Graphs and When To Use Them)",
        "url": "https://www.youtube.com/watch?v=o7F-tbBl_hA"
      },
      {
        "title": "How to spot a misleading graph - Lea Gaslowitz",
        "url": "https://www.youtube.com/watch?v=E91bGT9BjYk"
      },
      {
        "title": "Hans Rosling's 200 Countries, 200 Years, 4 Minutes - The Joy of Stats - BBC",
        "url": "https://www.youtube.com/watch?v=jbkSRLYSojo"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In your own words, explain what “Bar chart” means and why it matters in this module. Use one example from the module.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Bar chart — A chart that compares amounts across categories using rectangles whose lengths represent values. Step 2: It matters because it supports this objective: Choose the right chart type for a comparison, a trend, and a share. Step 3: A good answer names the term correctly, explains it in plain words, and gives one real example from the module sections.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Compare “Line chart” and “Scatter plot”. How are they different, and when would you use each one?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Line chart — A chart that shows how a value changes over time by connecting points with a line. Step 2: Scatter plot — A chart that plots pairs of numbers as points to show how two variables relate. Step 3: A good answer states both definitions accurately and gives one situation where each one is the right choice.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A bar chart shows two bars: 96 and 100. The vertical axis starts at 90, so the visible bar lengths are 6 and 10 units. How many times taller does the second bar look, and what is the true ratio of the values?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Visible lengths are 96−90=6 and 100−90=10, so the second bar looks 10÷6 ≈ 1.67 times taller. Step 2: The true ratio is 100÷96 ≈ 1.04. Step 3: The truncated axis makes a 4% difference look like a 67% difference.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A classmate says they do not understand this module's main idea: “Label axes, units, and sources so a chart can stand alone.” Explain it to them in three short sentences, in plain words.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Start with the plain idea — Label axes, units, and sources so a chart can stand alone. Step 2: Give one concrete example from the module sections. Step 3: End with what the classmate should be able to do or spot after learning it. A good answer uses no jargon without explaining it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Write a short scenario (3–4 sentences) in which someone gets “Truncated axis” wrong, and explain what the correct understanding or action would be.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: The scenario shows the mistake clearly. Step 2: The correct view is: Truncated axis — An axis that does not start at zero, which can exaggerate small differences in bar charts. Step 3: The fix follows from that definition and from the module's accuracy and safety rules. A good answer names the mistake, the correct fact, and the correct action.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> What is the single most important accuracy or safety point in this module, and what could go wrong if someone ignores it?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Name the point — it comes from this module's objectives: Check a chart against its underlying numbers before sharing it. Step 2: Explain why it matters in plain words. Step 3: Describe one realistic consequence of ignoring it, and the correct habit instead. A good answer is specific to this module, not a general statement about being careful.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does the term “Bar chart” mean?",
      "choices": [
        "A chart that compares amounts across categories using rectangles whose lengths represent values.",
        "A chart with two vertical axes on different scales, which can fake or hide relationships.",
        "A line under a chart naming where the data came from and the period it covers.",
        "A chart that shows how a value changes over time by connecting points with a line."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Bar chart means: A chart that compares amounts across categories using rectangles whose lengths represent values. (b) is the definition of Dual axis, not of Bar chart. (c) is the definition of Source note, not of Bar chart. (d) is the definition of Line chart, not of Bar chart."
    },
    {
      "q": "Which term means: A reference line on a chart, horizontal or vertical, against which values are measured.",
      "choices": [
        "Colour palette",
        "Truncated axis",
        "Axis",
        "Line chart"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Axis is the term for: A reference line on a chart, horizontal or vertical, against which values are measured. (a) Colour palette means The set of colours used in a chart or report, kept consistent so colours keep their meaning. (b) Truncated axis means An axis that does not start at zero, which can exaggerate small differences in bar charts. (d) Line chart means A chart that shows how a value changes over time by connecting points with a line."
    },
    {
      "q": "Which of the following is TRUE about Series?",
      "choices": [
        "Selecting only the data that supports a claim while hiding data that does not.",
        "One set of related values plotted in a chart, such as sales for a single region.",
        "An axis that does not start at zero, which can exaggerate small differences in bar charts.",
        "A chart that plots pairs of numbers as points to show how two variables relate."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Series: One set of related values plotted in a chart, such as sales for a single region. (a) describes Cherry-picking, not Series. (c) describes Truncated axis, not Series. (d) describes Scatter plot, not Series."
    },
    {
      "q": "Which term means: A chart that plots pairs of numbers as points to show how two variables relate.",
      "choices": [
        "Truncated axis",
        "Series",
        "Colour palette",
        "Scatter plot"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Scatter plot is the term for: A chart that plots pairs of numbers as points to show how two variables relate. (a) Truncated axis means An axis that does not start at zero, which can exaggerate small differences in bar charts. (b) Series means One set of related values plotted in a chart, such as sales for a single region. (c) Colour palette means The set of colours used in a chart or report, kept consistent so colours keep their meaning."
    },
    {
      "q": "What does the term “Dual axis” mean?",
      "choices": [
        "An axis that does not start at zero, which can exaggerate small differences in bar charts.",
        "A chart that plots pairs of numbers as points to show how two variables relate.",
        "A chart with two vertical axes on different scales, which can fake or hide relationships.",
        "A circular chart showing shares of a whole as slices; readable only with a few categories."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Dual axis means: A chart with two vertical axes on different scales, which can fake or hide relationships. (a) is the definition of Truncated axis, not of Dual axis. (b) is the definition of Scatter plot, not of Dual axis. (d) is the definition of Pie chart, not of Dual axis."
    },
    {
      "q": "Which of the following is TRUE about Data label?",
      "choices": [
        "Text on a chart showing the exact value of a bar, point, or slice.",
        "A chart with two vertical axes on different scales, which can fake or hide relationships.",
        "A chart that compares amounts across categories using rectangles whose lengths represent values.",
        "The measurement scale of a value, such as pounds, dollars, or percent, stated on the axis."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Data label: Text on a chart showing the exact value of a bar, point, or slice. (b) describes Dual axis, not Data label. (c) describes Bar chart, not Data label. (d) describes Unit, not Data label."
    },
    {
      "q": "You must show how monthly sales changed over two years. Which chart fits best?",
      "choices": [
        "Pie chart",
        "Scatter plot",
        "Bar chart with a truncated axis",
        "Line chart"
      ],
      "answer": 3,
      "explanation": "Correct: (d). A line chart shows change over time. (a) is wrong: pies show shares of a whole, not trends. (b) is wrong: scatter plots relate two numeric variables, not a time trend. (c) is wrong: a truncated axis distorts the comparison."
    },
    {
      "q": "A rival’s chart makes their 102 sales look double your 100 sales. What should you check first?",
      "choices": [
        "The chart’s colours",
        "Whether the vertical axis starts at zero",
        "The font of the title",
        "The number of data labels"
      ],
      "answer": 1,
      "explanation": "Correct: (b). A truncated axis exaggerates small differences, which is the classic way to make 102 look double 100. (a) is wrong: colour does not change bar lengths. (c) is wrong: fonts do not distort values. (d) is wrong: labels report values; they do not stretch bars."
    }
  ],
  "studyGuide": "\n<h3>Module 7 — Charts That Tell the Truth: Quick Reference</h3>\n<p><strong>Core idea:</strong> Choose the right chart type for a comparison, a trend, and a share.</p>\n<p><strong>Key terms:</strong> Bar chart · Line chart · Scatter plot · Pie chart · Axis · Truncated axis · Data label · Legend.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Choose the right chart type for a comparison, a trend, and a share.</li>\n<li>Label axes, units, and sources so a chart can stand alone.</li>\n<li>Explain how a truncated axis or a 3D effect misleads readers.</li>\n</ul>\n<p><strong>Watch out:</strong> Bar charts must start at zero — check the axis before believing any dramatic difference.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
