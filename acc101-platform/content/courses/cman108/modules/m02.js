// cman108 - Module 2: Productivity Adjustment Factors
module.exports = {
  "number": 2,
  "slug": "productivity-adjustment-factors",
  "title": "Productivity Adjustment Factors",
  "estTime": "3-4 hours",
  "objectives": [
    "Apply an efficiency factor to base output.",
    "Convert adjusted output into duration and labor hours.",
    "Explain common causes of productivity loss.",
    "Distinguish output factors from cost factors.",
    "Avoid double-counting adjustments."
  ],
  "sections": [
    {
      "heading": "Base rates assume base conditions",
      "html": "<p>Published or historical productivity rates assume some normal condition: reasonable access, steady materials, average weather, and a standard workweek. Real jobs differ. Adjustment factors correct the base rate for the conditions actually expected, such as congestion, height, weather, or overtime.</p>\n<p>An efficiency factor below 1.00 means output falls. A factor of 0.80 means the crew produces 80% of base output per hour. The factor multiplies output; it does not multiply cost directly, although cost per unit rises as output falls.</p>"
    },
    {
      "heading": "Adjusting output and duration",
      "html": "<p>Adjusted output equals base output times the efficiency factor. Base output 100 units per day at 0.80 efficiency gives 80 units per day. Duration then equals quantity divided by adjusted output: 400 units ÷ 80 = 5 days instead of 4 days at base output.</p>\n<p>Labor hours move the opposite way from output. If output falls to 80%, hours per unit rise by dividing by 0.80. A base labor unit of 0.10 hours per unit becomes 0.125 hours per unit. Keeping output and hours consistent prevents contradictions.</p>"
    },
    {
      "heading": "Common productivity influences",
      "html": "<p>Congestion, stacking of trades, restricted access, extreme weather, learning curves, and overtime fatigue all reduce output. Repetition and good staging can raise output above base on simple repetitive work. The estimator names each influence and assigns a factor rather than applying one vague penalty.</p>\n<p>Factors combine by multiplication when influences are independent. Congestion at 0.90 and weather at 0.95 combine to 0.855. Multiplying keeps each effect visible and auditable.</p>"
    },
    {
      "heading": "Overtime and fatigue",
      "html": "<p>Overtime adds hours but output per hour declines as fatigue accumulates over weeks. A crew on 50-hour weeks does not produce 25% more than on 40-hour weeks. Estimates for compressed schedules must carry both premium pay and reduced hourly output.</p>\n<p>Ignoring fatigue understates cost twice: premium is missed and hours are understated. Honest adjustment protects the bid and sets a schedule the crew can actually meet.</p>"
    },
    {
      "heading": "Avoiding double-counting",
      "html": "<p>Adjustment factors must not repeat the same effect. If the base rate already comes from congested downtown work, applying another congestion factor double-counts it. The estimate file should state the base condition and each factor applied.</p>\n<p>Field records close the loop. Actual output by condition teaches the firm its true factors. Over time, adjusted estimates converge on real production instead of hopeful production.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "efficiency factor",
      "def": "a multiplier correcting base output for conditions"
    },
    {
      "term": "base output",
      "def": "production rate under stated normal conditions"
    },
    {
      "term": "adjusted output",
      "def": "base output multiplied by the efficiency factor"
    },
    {
      "term": "labor unit",
      "def": "hours per unit; rises as output falls"
    },
    {
      "term": "stacking of trades",
      "def": "multiple crews working in the same area, reducing output"
    },
    {
      "term": "learning curve",
      "def": "output improvement as crews repeat similar work"
    },
    {
      "term": "fatigue factor",
      "def": "output loss from extended overtime"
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
        "title": "Construction Project Management Fundamentals (Build Show Live 2025)",
        "embedUrl": "https://www.youtube.com/embed/zZxVBhwTKqM",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "Construction Subcontractor Bidding: Margin vs Markup",
        "embedUrl": "https://www.youtube.com/embed/sXkFGPt9akU",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Base output 120 units/day, efficiency 0.75. Adjusted output?</p>",
      "solution": "<p><strong>Answer:</strong> 120 × 0.75 = 90 units per day.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Quantity 450 units at adjusted output 90/day. Duration?</p>",
      "solution": "<p><strong>Answer:</strong> 450 ÷ 90 = 5 days.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Base labor unit 0.10 hr/unit at efficiency 0.80. Adjusted labor unit?</p>",
      "solution": "<p><strong>Answer:</strong> 0.10 ÷ 0.80 = 0.125 hours per unit.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Combine factors 0.90 and 0.95. Combined factor?</p>",
      "solution": "<p><strong>Answer:</strong> 0.90 × 0.95 = 0.855.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Base output 200/day, combined factor 0.855. Adjusted output (round to whole units)?</p>",
      "solution": "<p><strong>Answer:</strong> 200 × 0.855 = 171 units per day.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Labor cost per unit at base: 0.10 hr × $40 = $4.00. At efficiency 0.80, labor cost per unit?</p>",
      "solution": "<p><strong>Answer:</strong> Adjusted hours 0.125 × $40 = $5.00 per unit.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Base output 100/day at efficiency 0.80 gives adjusted output:",
      "choices": [
        "125/day",
        "100/day",
        "80/day",
        "20/day"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 100 × 0.80 = 80 per day."
    },
    {
      "q": "Quantity 320 units at 80/day takes:",
      "choices": [
        "0.25 days",
        "25 days",
        "40 days",
        "4 days"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 320 ÷ 80 = 4 days."
    },
    {
      "q": "Base labor unit 0.20 hr/unit at efficiency 0.50 becomes:",
      "choices": [
        "0.40 hr/unit",
        "0.10 hr/unit",
        "0.20 hr/unit",
        "0.70 hr/unit"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 0.20 ÷ 0.50 = 0.40 hours per unit."
    },
    {
      "q": "An efficiency factor below 1.00 means:",
      "choices": [
        "Output rises",
        "Output falls below base",
        "Cost falls",
        "Crew size shrinks"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Factors under 1.00 reduce hourly output."
    },
    {
      "q": "Combined factor for 0.90 and 0.80 is:",
      "choices": [
        "1.70",
        "0.10",
        "0.72",
        "0.85"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 0.90 × 0.80 = 0.72."
    },
    {
      "q": "Stacking of trades usually:",
      "choices": [
        "Raises output",
        "Removes labor cost",
        "Ends the schedule",
        "Lowers productivity"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Congested overlapping crews interfere with each other."
    },
    {
      "q": "Base labor cost $5/unit at efficiency 0.80 becomes:",
      "choices": [
        "$6.25/unit",
        "$4.00/unit",
        "$5.00/unit",
        "$8.00/unit"
      ],
      "answer": 0,
      "explanation": "Correct: (a). $5 ÷ 0.80 = $6.25 per unit."
    },
    {
      "q": "Double-counting an adjustment means:",
      "choices": [
        "Using two crews",
        "Applying the same effect twice",
        "Pricing two alternates",
        "Checking twice"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Repeating one effect overstates the correction."
    }
  ],
  "studyGuide": "<h3>Productivity Adjustment Factors — Quick Reference</h3>\n<p><strong>Core ideas:</strong> efficiency factor: multiplier on base output; adjusted output: base output × factor; labor unit: hours per unit; divide by factor; stacking of trades: congestion from overlapping crews; learning curve: output gains from repetition; fatigue factor: overtime output loss</p>\n<p><strong>Self-check:</strong> Adjust output, duration, and labor hours with an efficiency factor. If you can do that without looking, you have this module. Review the worked assignment solutions, then redo one computation from this module without looking at the answer. Recall each key term and formula in your own words before taking the quiz.</p>"
};
