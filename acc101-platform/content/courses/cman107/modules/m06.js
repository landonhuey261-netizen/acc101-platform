// cman107 - Module 6: Crew Analysis & Productivity
module.exports = {
  "number": 6,
  "slug": "crew-analysis-and-productivity",
  "title": "Crew Analysis & Productivity",
  "estTime": "3-4 hours",
  "objectives": [
    "Define a crew and crew cost per hour.",
    "Compute daily output from crew production rates.",
    "Compute duration from quantity and output.",
    "Explain factors that raise or lower productivity.",
    "Balance crew size against duration and cost."
  ],
  "sections": [
    {
      "heading": "A crew is the unit of production",
      "html": "<p>Construction work is done by crews: a defined mix of workers and equipment that produces a measurable output. A concrete crew might include a foreman, two finishers, two laborers, and a pump. Estimating prices the crew as a unit because output depends on the mix, not on individuals alone.</p>\n<p>Crew cost per hour is the sum of each member’s burdened wage plus equipment hourly cost. A crew costing $320 per hour that places 8 cubic yards per hour produces concrete labor and equipment at $40 per cubic yard. That unit cost is the bridge to pricing.</p>"
    },
    {
      "heading": "Productivity links quantity to time",
      "html": "<p>Productivity states output per unit of time, such as 40 linear feet of wall per day. Duration equals quantity divided by daily output. A 400-linear-foot wall at 40 feet per day takes 10 working days with that crew.</p>\n<p>The same math runs backward for labor cost. Labor hours per unit, called a labor unit, times quantity gives total labor hours. A unit of 0.5 hours per square foot on 1,000 square feet means 500 labor hours. Both views must agree.</p>"
    },
    {
      "heading": "What changes productivity",
      "html": "<p>Weather, site access, congestion, material delays, crew experience, and overtime all move productivity. A crew working around other trades in a tight corridor produces less than the same crew on an open floor. Estimators adjust base rates for expected conditions instead of using best-day output.</p>\n<p>Overtime deserves special care: added hours raise output less than proportionally because fatigue grows. Pricing overtime at straight-time productivity understates cost. Honest adjustment factors protect both the bid and the schedule.</p>"
    },
    {
      "heading": "Crew size trade-offs",
      "html": "<p>Adding workers to a crew raises hourly cost but may raise output less than proportionally if the work face is limited. Doubling a crew in a small room can lower productivity per worker. The right crew size balances duration needs against unit cost.</p>\n<p>Sometimes a smaller crew over more days costs less total money, while a larger crew meets a deadline at higher unit cost. The estimator shows both options with numbers so management can choose knowingly.</p>"
    },
    {
      "heading": "Checking crew math",
      "html": "<p>Crew computations check each other. Duration from output should match labor hours from labor units divided by crew size and hours per day. If a job needs 500 labor hours and the crew has 5 workers at 8 hours per day, duration is 500 ÷ 40 = 12.5 days.</p>\n<p>Field feedback closes the loop: actual daily output is recorded and compared with the estimate. Crews that consistently beat or miss the rate teach the estimator the true production rate for the next bid.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "crew",
      "def": "a defined mix of workers and equipment producing measurable output"
    },
    {
      "term": "productivity",
      "def": "output per unit of time"
    },
    {
      "term": "labor unit",
      "def": "labor hours required per unit of work"
    },
    {
      "term": "duration",
      "def": "quantity divided by output rate"
    },
    {
      "term": "burdened wage",
      "def": "wage plus payroll taxes, insurance, and benefits"
    },
    {
      "term": "work face",
      "def": "the physical area where a crew can work"
    },
    {
      "term": "adjustment factor",
      "def": "a multiplier correcting a base rate for conditions"
    }
  ],
  "video": {
    "title": "3 Ways to Price a Contracting Job—and When to Use Each",
    "embedUrl": "https://www.youtube.com/embed/08VMC0J9Moo",
    "note": "Watch for the core ideas of this module in plain language, then connect each example back to the terms and worked problems in the reading.",
    "more": [
      {
        "title": "ScopeTakeoff.com Startup Guide | Trade Estimating Software",
        "embedUrl": "https://www.youtube.com/embed/j6Csn5DpeZw",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "Construction Subcontractor Bidding: Margin vs Markup",
        "embedUrl": "https://www.youtube.com/embed/sXkFGPt9akU",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "Construction Project Management Fundamentals (Build Show Live 2025)",
        "embedUrl": "https://www.youtube.com/embed/zZxVBhwTKqM",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> A crew costs $320 per hour and places 8 cubic yards per hour. What is the crew cost per cubic yard?</p>",
      "solution": "<p><strong>Answer:</strong> $320 ÷ 8 = $40 per cubic yard.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> A wall is 400 linear feet. Output is 40 feet per day. Duration?</p>",
      "solution": "<p><strong>Answer:</strong> 400 ÷ 40 = 10 working days.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Labor unit is 0.5 hours per square foot for 1,000 square feet. Total labor hours?</p>",
      "solution": "<p><strong>Answer:</strong> 0.5 × 1,000 = 500 labor hours.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> 500 labor hours, crew of 5 at 8 hours per day. Duration in days?</p>",
      "solution": "<p><strong>Answer:</strong> Crew hours per day = 40. 500 ÷ 40 = 12.5 days.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> A crew of 4 produces 200 square feet per day. Output per worker per day?</p>",
      "solution": "<p><strong>Answer:</strong> 200 ÷ 4 = 50 square feet per worker per day.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Base output is 100 units per day. Congestion factor is 0.8. Adjusted output and duration for 400 units?</p>",
      "solution": "<p><strong>Answer:</strong> Adjusted output = 100 × 0.8 = 80 per day. Duration = 400 ÷ 80 = 5 days.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Duration equals:",
      "choices": [
        "Output divided by quantity",
        "Crew cost times quantity",
        "Quantity divided by output rate",
        "Quantity times crew size"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Duration = quantity ÷ daily output."
    },
    {
      "q": "A crew places 10 cubic yards per hour at $300 per hour. Cost per cubic yard?",
      "choices": [
        "$3,000",
        "$300",
        "$10",
        "$30"
      ],
      "answer": 3,
      "explanation": "Correct: (d). $300 ÷ 10 = $30 per cubic yard."
    },
    {
      "q": "Labor unit 0.25 hr/sq ft on 800 sq ft gives:",
      "choices": [
        "200 labor hours",
        "3,200 hours",
        "100 hours",
        "50 hours"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 0.25 × 800 = 200 hours."
    },
    {
      "q": "Which factor most likely lowers productivity?",
      "choices": [
        "Open floor with clear access",
        "Congested work area with multiple trades",
        "Experienced steady crew",
        "Materials staged nearby"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Congestion and interference reduce output per hour."
    },
    {
      "q": "480 labor hours with a crew providing 48 hours per day takes:",
      "choices": [
        "23 days",
        "5 days",
        "10 days",
        "48 days"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 480 ÷ 48 = 10 days."
    },
    {
      "q": "A burdened wage includes:",
      "choices": [
        "Only the hourly wage",
        "Only overtime premium",
        "Material cost",
        "Wage plus taxes, insurance, and benefits"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Burden adds payroll taxes, insurance, and benefits to the wage."
    },
    {
      "q": "Doubling crew size in a tiny room may fail to double output because:",
      "choices": [
        "The work face limits how many can work effectively",
        "Workers refuse overtime",
        "Materials double in price",
        "Drawings change"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Limited space causes interference, so output rises less than crew size."
    },
    {
      "q": "Output 60 units/day, quantity 300 units. Duration?",
      "choices": [
        "0.2 days",
        "5 days",
        "18 days",
        "360 days"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 300 ÷ 60 = 5 days."
    }
  ],
  "studyGuide": "<h3>Crew Analysis & Productivity — Quick Reference</h3>\n<p><strong>Core ideas:</strong> crew: workers and equipment producing output; productivity: output per unit of time; labor unit: hours per unit of work; duration: quantity ÷ output rate; burdened wage: wage plus taxes and benefits; adjustment factor: multiplier for conditions</p>\n<p><strong>Self-check:</strong> Compute crew cost per unit, duration, and labor hours from a labor unit. If you can do that without looking, you have this module. Review the worked assignment solutions, then redo one computation from this module without looking at the answer. Recall each key term and formula in your own words before taking the quiz.</p>"
};
