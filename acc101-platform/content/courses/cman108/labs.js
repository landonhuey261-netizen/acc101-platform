// cman108 — Scenario labs.
module.exports = [
  {
    "id": "unit-price-buildup",
    "title": "Unit Price Build-Up Lab",
    "introHtml": "<p>Build unit prices and extensions for fictional work items. Enter each computed value.</p>",
    "taskHtml": "<p>Enter the computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "unit-price-buildup.csv",
    "csv": "Decision point,Your answer\n\"CALL - Labor unit 0.05 hr/unit at $40/hr. Enter labor cost per unit in dollars.\",\n\"CALL - Material $3.50/unit, equipment $0.50/unit, labor $2.00/unit. Enter direct unit cost in dollars.\",\n\"CALL - Extend $6/unit over 1,500 units. Enter dollars.\",\n\"CALL - Equipment $120/hr, output 40 units/hr. Enter equipment cost per unit in dollars.\",\n\"CALL - Material rises $0.50 in a $6.00 unit price. Enter new direct unit cost in dollars.\",\n\"CALL - Loaded price: $6.50 direct plus 10% markup. Enter dollars per unit.\",\n\"CALL - Extend $7.15/unit over 1,000 units. Enter dollars.\",\n\"CALL - Crew $280/hr, output 70 units/hr. Enter crew cost per unit in dollars.\",\n\"CALL - Labor unit 0.125 hr/unit at $48/hr. Enter labor cost per unit in dollars.\",\n\"CALL - Parts: labor $6, material $9, equipment $3. Enter direct unit cost in dollars.\",\n\"CALL - Extend $18/unit over 250 units. Enter dollars.\",\n\"CALL - Direct unit cost $18 with 25% markup. Enter loaded unit price in dollars.\",\n",
    "rows": [
      {
        "label": "CALL - Labor unit 0.05 hr/unit at $40/hr. Enter labor cost per unit in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "unit-price-buildup_0",
            "expected": 2,
            "hint": "0.05 x 40."
          }
        ]
      },
      {
        "label": "CALL - Material $3.50/unit, equipment $0.50/unit, labor $2.00/unit. Enter direct unit cost in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "unit-price-buildup_1",
            "expected": 6,
            "hint": "Add the three parts."
          }
        ]
      },
      {
        "label": "CALL - Extend $6/unit over 1,500 units. Enter dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "unit-price-buildup_2",
            "expected": 9000,
            "hint": "1500 x 6."
          }
        ]
      },
      {
        "label": "CALL - Equipment $120/hr, output 40 units/hr. Enter equipment cost per unit in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "unit-price-buildup_3",
            "expected": 3,
            "hint": "120 / 40."
          }
        ]
      },
      {
        "label": "CALL - Material rises $0.50 in a $6.00 unit price. Enter new direct unit cost in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "unit-price-buildup_4",
            "expected": 6.5,
            "hint": "6.00 + 0.50."
          }
        ]
      },
      {
        "label": "CALL - Loaded price: $6.50 direct plus 10% markup. Enter dollars per unit.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "unit-price-buildup_5",
            "expected": 7.15,
            "hint": "6.50 x 1.10."
          }
        ]
      },
      {
        "label": "CALL - Extend $7.15/unit over 1,000 units. Enter dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "unit-price-buildup_6",
            "expected": 7150,
            "hint": "1000 x 7.15."
          }
        ]
      },
      {
        "label": "CALL - Crew $280/hr, output 70 units/hr. Enter crew cost per unit in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "unit-price-buildup_7",
            "expected": 4,
            "hint": "280 / 70."
          }
        ]
      },
      {
        "label": "CALL - Labor unit 0.125 hr/unit at $48/hr. Enter labor cost per unit in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "unit-price-buildup_8",
            "expected": 6,
            "hint": "0.125 x 48."
          }
        ]
      },
      {
        "label": "CALL - Parts: labor $6, material $9, equipment $3. Enter direct unit cost in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "unit-price-buildup_9",
            "expected": 18,
            "hint": "6 + 9 + 3."
          }
        ]
      },
      {
        "label": "CALL - Extend $18/unit over 250 units. Enter dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "unit-price-buildup_10",
            "expected": 4500,
            "hint": "250 x 18."
          }
        ]
      },
      {
        "label": "CALL - Direct unit cost $18 with 25% markup. Enter loaded unit price in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "unit-price-buildup_11",
            "expected": 22.5,
            "hint": "18 x 1.25."
          }
        ]
      }
    ]
  },
  {
    "id": "markup-margin",
    "title": "Markup vs Margin Lab",
    "introHtml": "<p>Price fictional jobs using correct markup and margin formulas. Price = cost / (1 - margin); markup = profit / cost.</p>",
    "taskHtml": "<p>Enter the computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "markup-margin.csv",
    "csv": "Decision point,Your answer\n\"CALL - Cost $8,000, target margin 20%. Enter price in dollars.\",\n\"CALL - Cost $8,000, price $10,000. Enter profit in dollars.\",\n\"CALL - Profit $2,000 on cost $8,000. Enter markup percent.\",\n\"CALL - Profit $2,000 on price $10,000. Enter margin percent.\",\n\"CALL - Cost $5,000, target margin 25%. Enter price in dollars.\",\n\"CALL - Cost $12,000, markup 25%. Enter price in dollars.\",\n\"CALL - Cost $4,000, markup 20%. Enter price in dollars.\",\n\"CALL - Price $4,800, profit $800. Enter margin percent rounded to nearest whole percent.\",\n\"CALL - Price $20,000, margin 30%. Enter profit in dollars.\",\n\"CALL - Price $20,000, profit $6,000. Enter cost in dollars.\",\n\"CALL - Cost $10,000, target margin 50%. Enter price in dollars.\",\n\"CALL - Cost $10,000, price $20,000. Enter markup percent.\",\n",
    "rows": [
      {
        "label": "CALL - Cost $8,000, target margin 20%. Enter price in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "markup-margin_0",
            "expected": 10000,
            "hint": "8000 / 0.80."
          }
        ]
      },
      {
        "label": "CALL - Cost $8,000, price $10,000. Enter profit in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "markup-margin_1",
            "expected": 2000,
            "hint": "10000 - 8000."
          }
        ]
      },
      {
        "label": "CALL - Profit $2,000 on cost $8,000. Enter markup percent.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "markup-margin_2",
            "expected": 25,
            "hint": "2000 / 8000 x 100."
          }
        ]
      },
      {
        "label": "CALL - Profit $2,000 on price $10,000. Enter margin percent.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "markup-margin_3",
            "expected": 20,
            "hint": "2000 / 10000 x 100."
          }
        ]
      },
      {
        "label": "CALL - Cost $5,000, target margin 25%. Enter price in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "markup-margin_4",
            "expected": 6667,
            "hint": "5000 / 0.75 = 6666.67, rounded to nearest dollar."
          }
        ]
      },
      {
        "label": "CALL - Cost $12,000, markup 25%. Enter price in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "markup-margin_5",
            "expected": 15000,
            "hint": "12000 x 1.25."
          }
        ]
      },
      {
        "label": "CALL - Cost $4,000, markup 20%. Enter price in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "markup-margin_6",
            "expected": 4800,
            "hint": "4000 x 1.20."
          }
        ]
      },
      {
        "label": "CALL - Price $4,800, profit $800. Enter margin percent rounded to nearest whole percent.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "markup-margin_7",
            "expected": 17,
            "hint": "800 / 4800 = 16.7%, rounds to 17."
          }
        ]
      },
      {
        "label": "CALL - Price $20,000, margin 30%. Enter profit in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "markup-margin_8",
            "expected": 6000,
            "hint": "0.30 x 20000."
          }
        ]
      },
      {
        "label": "CALL - Price $20,000, profit $6,000. Enter cost in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "markup-margin_9",
            "expected": 14000,
            "hint": "20000 - 6000."
          }
        ]
      },
      {
        "label": "CALL - Cost $10,000, target margin 50%. Enter price in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "markup-margin_10",
            "expected": 20000,
            "hint": "10000 / 0.50."
          }
        ]
      },
      {
        "label": "CALL - Cost $10,000, price $20,000. Enter markup percent.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "markup-margin_11",
            "expected": 100,
            "hint": "10000 / 10000 x 100."
          }
        ]
      }
    ]
  },
  {
    "id": "variance-change-order",
    "title": "Variance & Change Order Lab",
    "introHtml": "<p>Compute budget variances, forecasts, and change-order prices. Variance = budget - actual.</p>",
    "taskHtml": "<p>Enter the computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "variance-change-order.csv",
    "csv": "Decision point,Your answer\n\"CALL - Budget $50,000, actual $55,000. Enter variance in dollars (budget - actual).\",\n\"CALL - Budget $80,000, actual $72,000. Enter variance in dollars.\",\n\"CALL - Variance -$5,000 on budget $50,000. Enter percent variance.\",\n\"CALL - Actual $90,000, cost to finish $70,000. Enter forecast in dollars.\",\n\"CALL - Budget $200,000, forecast $220,000. Enter variance in dollars.\",\n\"CALL - Installed 400 of 1,000 units. Enter percent complete.\",\n\"CALL - Remaining 600 units at $8. Enter cost to finish in dollars.\",\n\"CALL - Change direct cost $10,000, markup 15%. Enter change price in dollars.\",\n\"CALL - Deleted direct cost $8,000, credit with 15% markup. Enter credit in dollars.\",\n\"CALL - Sub change $20,000, GC markup 10%. Enter price in dollars.\",\n\"CALL - Change adds 5 days at $800/day. Enter time cost in dollars.\",\n\"CALL - Labor 20 hr at $45 plus materials $600 plus equipment $200. Enter direct cost in dollars.\",\n",
    "rows": [
      {
        "label": "CALL - Budget $50,000, actual $55,000. Enter variance in dollars (budget - actual).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "variance-change-order_0",
            "expected": -5000,
            "hint": "50000 - 55000."
          }
        ]
      },
      {
        "label": "CALL - Budget $80,000, actual $72,000. Enter variance in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "variance-change-order_1",
            "expected": 8000,
            "hint": "80000 - 72000."
          }
        ]
      },
      {
        "label": "CALL - Variance -$5,000 on budget $50,000. Enter percent variance.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "variance-change-order_2",
            "expected": -10,
            "hint": "-5000 / 50000 x 100."
          }
        ]
      },
      {
        "label": "CALL - Actual $90,000, cost to finish $70,000. Enter forecast in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "variance-change-order_3",
            "expected": 160000,
            "hint": "90000 + 70000."
          }
        ]
      },
      {
        "label": "CALL - Budget $200,000, forecast $220,000. Enter variance in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "variance-change-order_4",
            "expected": -20000,
            "hint": "200000 - 220000."
          }
        ]
      },
      {
        "label": "CALL - Installed 400 of 1,000 units. Enter percent complete.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "variance-change-order_5",
            "expected": 40,
            "hint": "400 / 1000 x 100."
          }
        ]
      },
      {
        "label": "CALL - Remaining 600 units at $8. Enter cost to finish in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "variance-change-order_6",
            "expected": 4800,
            "hint": "600 x 8."
          }
        ]
      },
      {
        "label": "CALL - Change direct cost $10,000, markup 15%. Enter change price in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "variance-change-order_7",
            "expected": 11500,
            "hint": "10000 x 1.15."
          }
        ]
      },
      {
        "label": "CALL - Deleted direct cost $8,000, credit with 15% markup. Enter credit in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "variance-change-order_8",
            "expected": 9200,
            "hint": "8000 x 1.15."
          }
        ]
      },
      {
        "label": "CALL - Sub change $20,000, GC markup 10%. Enter price in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "variance-change-order_9",
            "expected": 22000,
            "hint": "20000 x 1.10."
          }
        ]
      },
      {
        "label": "CALL - Change adds 5 days at $800/day. Enter time cost in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "variance-change-order_10",
            "expected": 4000,
            "hint": "5 x 800."
          }
        ]
      },
      {
        "label": "CALL - Labor 20 hr at $45 plus materials $600 plus equipment $200. Enter direct cost in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "variance-change-order_11",
            "expected": 1700,
            "hint": "900 + 600 + 200."
          }
        ]
      }
    ]
  }
];
