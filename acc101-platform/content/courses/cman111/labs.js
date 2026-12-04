// cman111 — Scenario labs.
module.exports = [
  {
    "id": "own-vs-rent-math",
    "title": "Own vs Rent Math Lab",
    "introHtml": "<p>A fictional contractor is deciding whether to own or rent equipment. Compute each value exactly as described.</p>",
    "taskHtml": "<p>Compute each value from the numbers in the row and enter the plain number.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "own-vs-rent-math.csv",
    "csv": "Decision point,Your answer\n\"COMPUTED - Machine cost $90,000, salvage $15,000, life 5 years. Enter straight-line yearly depreciation in dollars.\",\n\"COMPUTED - Yearly depreciation is $15,000 and other yearly ownership costs total $5,000. Enter total yearly ownership fixed cost in dollars.\",\n\"COMPUTED - Rent is $700 per day and owning variable cost is $100 per day used. Enter daily savings from owning on a used day in dollars.\",\n\"COMPUTED - Yearly fixed ownership cost is $18,000 and daily savings versus renting are $600. Enter break-even days per year.\",\n\"COMPUTED - A machine is used 45 days per year. Renting costs $700 per day. Enter yearly rental cost in dollars.\",\n\"COMPUTED - Owning costs $18,000 fixed plus $100 per day for 45 days. Enter yearly owning cost in dollars.\",\n\"COMPUTED - Renting costs $31,500 per year and owning costs $22,500 per year. Enter yearly savings from owning in dollars.\",\n\"COMPUTED - A machine costs $200,000 with $40,000 salvage over 8 years. Enter yearly depreciation in dollars.\",\n\"COMPUTED - Utilization is 120 days out of 240 available days. Enter utilization percent.\",\n\"COMPUTED - Break-even is 30 days and expected use is 12 days. Enter 1 if renting is cheaper, 2 if owning is cheaper.\",\n\"COMPUTED - Fuel is $90 per day, maintenance $60 per day, repairs average $50 per day. Enter daily operating cost in dollars.\",\n\"COMPUTED - Fixed cost $24,000 per year spread over 60 used days. Enter fixed cost per used day in dollars.\",\n",
    "rows": [
      {
        "label": "COMPUTED - Machine cost $90,000, salvage $15,000, life 5 years. Enter straight-line yearly depreciation in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "own-vs-rent-math_0",
            "expected": 15000,
            "hint": "(90,000 - 15,000) / 5."
          }
        ]
      },
      {
        "label": "COMPUTED - Yearly depreciation is $15,000 and other yearly ownership costs total $5,000. Enter total yearly ownership fixed cost in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "own-vs-rent-math_1",
            "expected": 20000,
            "hint": "15,000 + 5,000."
          }
        ]
      },
      {
        "label": "COMPUTED - Rent is $700 per day and owning variable cost is $100 per day used. Enter daily savings from owning on a used day in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "own-vs-rent-math_2",
            "expected": 600,
            "hint": "700 - 100."
          }
        ]
      },
      {
        "label": "COMPUTED - Yearly fixed ownership cost is $18,000 and daily savings versus renting are $600. Enter break-even days per year.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "own-vs-rent-math_3",
            "expected": 30,
            "hint": "18,000 / 600."
          }
        ]
      },
      {
        "label": "COMPUTED - A machine is used 45 days per year. Renting costs $700 per day. Enter yearly rental cost in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "own-vs-rent-math_4",
            "expected": 31500,
            "hint": "700 x 45."
          }
        ]
      },
      {
        "label": "COMPUTED - Owning costs $18,000 fixed plus $100 per day for 45 days. Enter yearly owning cost in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "own-vs-rent-math_5",
            "expected": 22500,
            "hint": "18,000 + 100 x 45."
          }
        ]
      },
      {
        "label": "COMPUTED - Renting costs $31,500 per year and owning costs $22,500 per year. Enter yearly savings from owning in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "own-vs-rent-math_6",
            "expected": 9000,
            "hint": "31,500 - 22,500."
          }
        ]
      },
      {
        "label": "COMPUTED - A machine costs $200,000 with $40,000 salvage over 8 years. Enter yearly depreciation in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "own-vs-rent-math_7",
            "expected": 20000,
            "hint": "(200,000 - 40,000) / 8."
          }
        ]
      },
      {
        "label": "COMPUTED - Utilization is 120 days out of 240 available days. Enter utilization percent.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "own-vs-rent-math_8",
            "expected": 50,
            "hint": "120 / 240 x 100."
          }
        ]
      },
      {
        "label": "COMPUTED - Break-even is 30 days and expected use is 12 days. Enter 1 if renting is cheaper, 2 if owning is cheaper.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "own-vs-rent-math_9",
            "expected": 1,
            "hint": "Use below break-even favors renting."
          }
        ]
      },
      {
        "label": "COMPUTED - Fuel is $90 per day, maintenance $60 per day, repairs average $50 per day. Enter daily operating cost in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "own-vs-rent-math_10",
            "expected": 200,
            "hint": "90 + 60 + 50."
          }
        ]
      },
      {
        "label": "COMPUTED - Fixed cost $24,000 per year spread over 60 used days. Enter fixed cost per used day in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "own-vs-rent-math_11",
            "expected": 400,
            "hint": "24,000 / 60."
          }
        ]
      }
    ]
  },
  {
    "id": "working-capital-cash-math",
    "title": "Working Capital & Cash Math Lab",
    "introHtml": "<p>A fictional contractor is reviewing short-term financial strength and monthly cash flow. Compute each value.</p>",
    "taskHtml": "<p>Compute each value from the numbers in the row and enter the plain number.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "working-capital-cash-math.csv",
    "csv": "Decision point,Your answer\n\"COMPUTED - Current assets $650,000 and current liabilities $410,000. Enter working capital in dollars.\",\n\"COMPUTED - Assets $1,200,000 and liabilities $750,000. Enter equity in dollars.\",\n\"COMPUTED - Revenue $3,000,000 and direct costs $2,550,000. Enter gross profit in dollars.\",\n\"COMPUTED - Gross profit $450,000 on revenue $3,000,000. Enter gross margin percent.\",\n\"COMPUTED - Collections $280,000 and cash payments $255,000 this month. Enter net cash flow in dollars.\",\n\"COMPUTED - Earned revenue $500,000 and billings $460,000. Enter underbilling in dollars.\",\n\"COMPUTED - Billings $620,000 and earned revenue $580,000. Enter overbilling in dollars.\",\n\"COMPUTED - Beginning cash $60,000, inflows $280,000, outflows $255,000. Enter ending cash in dollars.\",\n\"COMPUTED - Receivables are $180,000 and monthly billings average $90,000. Enter months of billings in receivables.\",\n\"COMPUTED - Backlog $4,800,000 performed at $400,000 per month. Enter months of backlog.\",\n\"COMPUTED - Fixed costs $45,000 per month and contribution is $15,000 per job. Enter jobs per month to break even.\",\n\"COMPUTED - Current assets $500,000 and current liabilities $250,000. Enter current ratio as a plain number (for example 2 means 2 to 1).\",\n",
    "rows": [
      {
        "label": "COMPUTED - Current assets $650,000 and current liabilities $410,000. Enter working capital in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "working-capital-cash-math_0",
            "expected": 240000,
            "hint": "650,000 - 410,000."
          }
        ]
      },
      {
        "label": "COMPUTED - Assets $1,200,000 and liabilities $750,000. Enter equity in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "working-capital-cash-math_1",
            "expected": 450000,
            "hint": "1,200,000 - 750,000."
          }
        ]
      },
      {
        "label": "COMPUTED - Revenue $3,000,000 and direct costs $2,550,000. Enter gross profit in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "working-capital-cash-math_2",
            "expected": 450000,
            "hint": "3,000,000 - 2,550,000."
          }
        ]
      },
      {
        "label": "COMPUTED - Gross profit $450,000 on revenue $3,000,000. Enter gross margin percent.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "working-capital-cash-math_3",
            "expected": 15,
            "hint": "450,000 / 3,000,000 x 100."
          }
        ]
      },
      {
        "label": "COMPUTED - Collections $280,000 and cash payments $255,000 this month. Enter net cash flow in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "working-capital-cash-math_4",
            "expected": 25000,
            "hint": "280,000 - 255,000."
          }
        ]
      },
      {
        "label": "COMPUTED - Earned revenue $500,000 and billings $460,000. Enter underbilling in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "working-capital-cash-math_5",
            "expected": 40000,
            "hint": "500,000 - 460,000."
          }
        ]
      },
      {
        "label": "COMPUTED - Billings $620,000 and earned revenue $580,000. Enter overbilling in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "working-capital-cash-math_6",
            "expected": 40000,
            "hint": "620,000 - 580,000."
          }
        ]
      },
      {
        "label": "COMPUTED - Beginning cash $60,000, inflows $280,000, outflows $255,000. Enter ending cash in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "working-capital-cash-math_7",
            "expected": 85000,
            "hint": "60,000 + 280,000 - 255,000."
          }
        ]
      },
      {
        "label": "COMPUTED - Receivables are $180,000 and monthly billings average $90,000. Enter months of billings in receivables.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "working-capital-cash-math_8",
            "expected": 2,
            "hint": "180,000 / 90,000."
          }
        ]
      },
      {
        "label": "COMPUTED - Backlog $4,800,000 performed at $400,000 per month. Enter months of backlog.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "working-capital-cash-math_9",
            "expected": 12,
            "hint": "4,800,000 / 400,000."
          }
        ]
      },
      {
        "label": "COMPUTED - Fixed costs $45,000 per month and contribution is $15,000 per job. Enter jobs per month to break even.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "working-capital-cash-math_10",
            "expected": 3,
            "hint": "45,000 / 15,000."
          }
        ]
      },
      {
        "label": "COMPUTED - Current assets $500,000 and current liabilities $250,000. Enter current ratio as a plain number (for example 2 means 2 to 1).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "working-capital-cash-math_11",
            "expected": 2,
            "hint": "500,000 / 250,000."
          }
        ]
      }
    ]
  },
  {
    "id": "investment-time-value-math",
    "title": "Investment & Time Value Math Lab",
    "introHtml": "<p>A fictional contractor is comparing investments and payment timing. Compute each value.</p>",
    "taskHtml": "<p>Compute each value from the numbers in the row and enter the plain number.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "investment-time-value-math.csv",
    "csv": "Decision point,Your answer\n\"COMPUTED - Future value of $20,000 at 10% for 1 year. Enter dollars.\",\n\"COMPUTED - Future value of $20,000 at 10% for 2 years compounded. Enter dollars.\",\n\"COMPUTED - Present value of $12,100 due in 2 years at 10%. Enter dollars.\",\n\"COMPUTED - Simple interest on $10,000 at 5% for 3 years. Enter interest in dollars.\",\n\"COMPUTED - Investment $60,000 saves $15,000 per year. Enter simple payback in years.\",\n\"COMPUTED - Present value of inflows $130,000 minus investment $100,000. Enter net present value in dollars.\",\n\"COMPUTED - Option A life-cycle cost $210,000 and Option B $195,000. Enter 1 for A or 2 for B as the lower-cost choice.\",\n\"COMPUTED - First cost $80,000, maintenance $5,000 per year for 4 years, no salvage. Enter undiscounted life-cycle cost in dollars.\",\n\"COMPUTED - A payment of $11,000 in 1 year at 10% discount. Enter present value in dollars.\",\n\"COMPUTED - $5,000 grows at 10% for 1 year, then the new balance grows 10% again. Enter final balance in dollars.\",\n\"COMPUTED - Savings $8,000 per year repay a $40,000 investment. Enter payback in years.\",\n\"COMPUTED - Net present value is positive $12,000. Enter 1 if the investment beats the discount rate, 2 if it does not.\",\n",
    "rows": [
      {
        "label": "COMPUTED - Future value of $20,000 at 10% for 1 year. Enter dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "investment-time-value-math_0",
            "expected": 22000,
            "hint": "20,000 x 1.10."
          }
        ]
      },
      {
        "label": "COMPUTED - Future value of $20,000 at 10% for 2 years compounded. Enter dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "investment-time-value-math_1",
            "expected": 24200,
            "hint": "20,000 x 1.10 x 1.10."
          }
        ]
      },
      {
        "label": "COMPUTED - Present value of $12,100 due in 2 years at 10%. Enter dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "investment-time-value-math_2",
            "expected": 10000,
            "hint": "12,100 / 1.21."
          }
        ]
      },
      {
        "label": "COMPUTED - Simple interest on $10,000 at 5% for 3 years. Enter interest in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "investment-time-value-math_3",
            "expected": 1500,
            "hint": "10,000 x 0.05 x 3."
          }
        ]
      },
      {
        "label": "COMPUTED - Investment $60,000 saves $15,000 per year. Enter simple payback in years.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "investment-time-value-math_4",
            "expected": 4,
            "hint": "60,000 / 15,000."
          }
        ]
      },
      {
        "label": "COMPUTED - Present value of inflows $130,000 minus investment $100,000. Enter net present value in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "investment-time-value-math_5",
            "expected": 30000,
            "hint": "130,000 - 100,000."
          }
        ]
      },
      {
        "label": "COMPUTED - Option A life-cycle cost $210,000 and Option B $195,000. Enter 1 for A or 2 for B as the lower-cost choice.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "investment-time-value-math_6",
            "expected": 2,
            "hint": "195,000 is lower."
          }
        ]
      },
      {
        "label": "COMPUTED - First cost $80,000, maintenance $5,000 per year for 4 years, no salvage. Enter undiscounted life-cycle cost in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "investment-time-value-math_7",
            "expected": 100000,
            "hint": "80,000 + 5,000 x 4."
          }
        ]
      },
      {
        "label": "COMPUTED - A payment of $11,000 in 1 year at 10% discount. Enter present value in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "investment-time-value-math_8",
            "expected": 10000,
            "hint": "11,000 / 1.10."
          }
        ]
      },
      {
        "label": "COMPUTED - $5,000 grows at 10% for 1 year, then the new balance grows 10% again. Enter final balance in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "investment-time-value-math_9",
            "expected": 6050,
            "hint": "5,000 x 1.10 x 1.10."
          }
        ]
      },
      {
        "label": "COMPUTED - Savings $8,000 per year repay a $40,000 investment. Enter payback in years.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "investment-time-value-math_10",
            "expected": 5,
            "hint": "40,000 / 8,000."
          }
        ]
      },
      {
        "label": "COMPUTED - Net present value is positive $12,000. Enter 1 if the investment beats the discount rate, 2 if it does not.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "investment-time-value-math_11",
            "expected": 1,
            "hint": "Positive NPV beats the discount rate."
          }
        ]
      }
    ]
  }
];
