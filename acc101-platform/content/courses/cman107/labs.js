// cman107 — Scenario labs.
module.exports = [
  {
    "id": "takeoff-quantities",
    "title": "Takeoff Quantities Lab",
    "introHtml": "<p>Compute takeoff quantities for a small fictional building. Enter the computed value for each row; use 27 cubic feet per cubic yard.</p>",
    "taskHtml": "<p>Work each quantity step by step, then enter the number. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "takeoff-quantities.csv",
    "csv": "Decision point,Your answer\n\"CALL - Slab 27 ft x 10 ft x 1 ft thick. Enter cubic yards of concrete.\",\n\"CALL - Footing 54 ft x 2 ft x 1 ft. Enter cubic feet.\",\n\"CALL - Footing above: enter cubic yards.\",\n\"CALL - Wall 40 ft x 10 ft with 40 sq ft of openings. Enter net square feet.\",\n\"CALL - Blocks at 1.125 per sq ft for 360 sq ft. Enter block count.\",\n\"CALL - Beam at 25 lb/ft, 16 ft long. Enter weight in pounds.\",\n\"CALL - Lumber 2x6, 12 ft long. Enter board feet.\",\n\"CALL - Room 18 ft x 10 ft. Enter square yards of flooring.\",\n\"CALL - Paint 800 sq ft at 400 sq ft/gal, 2 coats. Enter gallons.\",\n\"CALL - Drywall 640 sq ft, sheets 32 sq ft. Enter sheet count.\",\n\"CALL - Trench 81 ft x 3 ft x 3 ft. Enter cubic yards.\",\n\"CALL - Concrete neat 10 cy plus 10% waste. Enter order cubic yards.\",\n",
    "rows": [
      {
        "label": "CALL - Slab 27 ft x 10 ft x 1 ft thick. Enter cubic yards of concrete.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-quantities_0",
            "expected": 10,
            "hint": "Volume = 270 cubic feet; divide by 27."
          }
        ]
      },
      {
        "label": "CALL - Footing 54 ft x 2 ft x 1 ft. Enter cubic feet.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-quantities_1",
            "expected": 108,
            "hint": "Multiply length x width x depth."
          }
        ]
      },
      {
        "label": "CALL - Footing above: enter cubic yards.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-quantities_2",
            "expected": 4,
            "hint": "108 cubic feet divided by 27."
          }
        ]
      },
      {
        "label": "CALL - Wall 40 ft x 10 ft with 40 sq ft of openings. Enter net square feet.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-quantities_3",
            "expected": 360,
            "hint": "400 minus 40."
          }
        ]
      },
      {
        "label": "CALL - Blocks at 1.125 per sq ft for 360 sq ft. Enter block count.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-quantities_4",
            "expected": 405,
            "hint": "360 x 1.125."
          }
        ]
      },
      {
        "label": "CALL - Beam at 25 lb/ft, 16 ft long. Enter weight in pounds.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-quantities_5",
            "expected": 400,
            "hint": "25 x 16."
          }
        ]
      },
      {
        "label": "CALL - Lumber 2x6, 12 ft long. Enter board feet.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-quantities_6",
            "expected": 12,
            "hint": "2 x 6 x 12 / 12."
          }
        ]
      },
      {
        "label": "CALL - Room 18 ft x 10 ft. Enter square yards of flooring.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-quantities_7",
            "expected": 20,
            "hint": "180 sq ft / 9."
          }
        ]
      },
      {
        "label": "CALL - Paint 800 sq ft at 400 sq ft/gal, 2 coats. Enter gallons.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-quantities_8",
            "expected": 4,
            "hint": "2 gallons per coat x 2 coats."
          }
        ]
      },
      {
        "label": "CALL - Drywall 640 sq ft, sheets 32 sq ft. Enter sheet count.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-quantities_9",
            "expected": 20,
            "hint": "640 / 32."
          }
        ]
      },
      {
        "label": "CALL - Trench 81 ft x 3 ft x 3 ft. Enter cubic yards.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-quantities_10",
            "expected": 27,
            "hint": "729 cubic feet / 27."
          }
        ]
      },
      {
        "label": "CALL - Concrete neat 10 cy plus 10% waste. Enter order cubic yards.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-quantities_11",
            "expected": 11,
            "hint": "10 x 1.10."
          }
        ]
      }
    ]
  },
  {
    "id": "crew-productivity",
    "title": "Crew Productivity Lab",
    "introHtml": "<p>Use crew output and labor units to compute durations and labor hours for fictional work items.</p>",
    "taskHtml": "<p>Enter the computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "crew-productivity.csv",
    "csv": "Decision point,Your answer\n\"CALL - Quantity 500 units, output 50/day. Enter duration in days.\",\n\"CALL - Crew $300/hr, output 15 units/hr. Enter cost per unit in dollars.\",\n\"CALL - Labor unit 0.25 hr/sq ft, 400 sq ft. Enter labor hours.\",\n\"CALL - 240 labor hours, crew provides 40 hr/day. Enter days.\",\n\"CALL - Crew of 5 produces 250 sq ft/day. Enter sq ft per worker per day.\",\n\"CALL - Base output 100/day, factor 0.8. Enter adjusted output per day.\",\n\"CALL - Quantity 400 units at adjusted 80/day. Enter days.\",\n\"CALL - Wage $30/hr, burden 40%. Enter burdened rate in dollars.\",\n\"CALL - Labor unit 0.1 hr/unit at $42/hr, 200 units. Enter labor cost in dollars.\",\n\"CALL - Crew cost $180/hr, 4 workers. Enter composite rate in dollars.\",\n\"CALL - Overtime 8 hr at time-and-a-half on $40/hr. Enter cost in dollars.\",\n\"CALL - Output 30 cy/day, quantity 90 cy. Enter days.\",\n",
    "rows": [
      {
        "label": "CALL - Quantity 500 units, output 50/day. Enter duration in days.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "crew-productivity_0",
            "expected": 10,
            "hint": "500 / 50."
          }
        ]
      },
      {
        "label": "CALL - Crew $300/hr, output 15 units/hr. Enter cost per unit in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "crew-productivity_1",
            "expected": 20,
            "hint": "300 / 15."
          }
        ]
      },
      {
        "label": "CALL - Labor unit 0.25 hr/sq ft, 400 sq ft. Enter labor hours.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "crew-productivity_2",
            "expected": 100,
            "hint": "0.25 x 400."
          }
        ]
      },
      {
        "label": "CALL - 240 labor hours, crew provides 40 hr/day. Enter days.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "crew-productivity_3",
            "expected": 6,
            "hint": "240 / 40."
          }
        ]
      },
      {
        "label": "CALL - Crew of 5 produces 250 sq ft/day. Enter sq ft per worker per day.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "crew-productivity_4",
            "expected": 50,
            "hint": "250 / 5."
          }
        ]
      },
      {
        "label": "CALL - Base output 100/day, factor 0.8. Enter adjusted output per day.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "crew-productivity_5",
            "expected": 80,
            "hint": "100 x 0.8."
          }
        ]
      },
      {
        "label": "CALL - Quantity 400 units at adjusted 80/day. Enter days.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "crew-productivity_6",
            "expected": 5,
            "hint": "400 / 80."
          }
        ]
      },
      {
        "label": "CALL - Wage $30/hr, burden 40%. Enter burdened rate in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "crew-productivity_7",
            "expected": 42,
            "hint": "30 x 1.40."
          }
        ]
      },
      {
        "label": "CALL - Labor unit 0.1 hr/unit at $42/hr, 200 units. Enter labor cost in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "crew-productivity_8",
            "expected": 840,
            "hint": "0.1 x 42 x 200."
          }
        ]
      },
      {
        "label": "CALL - Crew cost $180/hr, 4 workers. Enter composite rate in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "crew-productivity_9",
            "expected": 45,
            "hint": "180 / 4."
          }
        ]
      },
      {
        "label": "CALL - Overtime 8 hr at time-and-a-half on $40/hr. Enter cost in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "crew-productivity_10",
            "expected": 480,
            "hint": "40 x 1.5 x 8."
          }
        ]
      },
      {
        "label": "CALL - Output 30 cy/day, quantity 90 cy. Enter days.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "crew-productivity_11",
            "expected": 3,
            "hint": "90 / 30."
          }
        ]
      }
    ]
  },
  {
    "id": "bid-buildup",
    "title": "Bid Build-Up Lab",
    "introHtml": "<p>Build a fictional bid from extensions, subtotals, markup, and bond. Enter each computed dollar value.</p>",
    "taskHtml": "<p>Enter the computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "bid-buildup.csv",
    "csv": "Decision point,Your answer\n\"CALL - Concrete 20 cy at $150/cy. Enter extension in dollars.\",\n\"CALL - Labor 100 hr at $42/hr. Enter labor cost in dollars.\",\n\"CALL - Materials $5,000 plus delivery $200. Enter delivered cost in dollars.\",\n\"CALL - Direct subtotal: 3000 + 4200 + 5200. Enter dollars.\",\n\"CALL - Job overhead $600 added to $12,400. Enter subtotal in dollars.\",\n\"CALL - Markup 10% on $13,000. Enter markup dollars.\",\n\"CALL - Bid before bond: $13,000 + $1,300. Enter dollars.\",\n\"CALL - Bond premium 1% of $14,300. Enter dollars.\",\n\"CALL - Final bid with bond. Enter dollars.\",\n\"CALL - Add alternate $1,000 accepted. Enter new total in dollars.\",\n\"CALL - Sub B $9,000 excluding $500 work. Enter normalized dollars.\",\n\"CALL - Unit price $25, quantity 40. Enter extension in dollars.\",\n",
    "rows": [
      {
        "label": "CALL - Concrete 20 cy at $150/cy. Enter extension in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bid-buildup_0",
            "expected": 3000,
            "hint": "20 x 150."
          }
        ]
      },
      {
        "label": "CALL - Labor 100 hr at $42/hr. Enter labor cost in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bid-buildup_1",
            "expected": 4200,
            "hint": "100 x 42."
          }
        ]
      },
      {
        "label": "CALL - Materials $5,000 plus delivery $200. Enter delivered cost in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bid-buildup_2",
            "expected": 5200,
            "hint": "5000 + 200."
          }
        ]
      },
      {
        "label": "CALL - Direct subtotal: 3000 + 4200 + 5200. Enter dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bid-buildup_3",
            "expected": 12400,
            "hint": "Add the three lines."
          }
        ]
      },
      {
        "label": "CALL - Job overhead $600 added to $12,400. Enter subtotal in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bid-buildup_4",
            "expected": 13000,
            "hint": "12400 + 600."
          }
        ]
      },
      {
        "label": "CALL - Markup 10% on $13,000. Enter markup dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bid-buildup_5",
            "expected": 1300,
            "hint": "0.10 x 13000."
          }
        ]
      },
      {
        "label": "CALL - Bid before bond: $13,000 + $1,300. Enter dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bid-buildup_6",
            "expected": 14300,
            "hint": "Add markup to subtotal."
          }
        ]
      },
      {
        "label": "CALL - Bond premium 1% of $14,300. Enter dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bid-buildup_7",
            "expected": 143,
            "hint": "0.01 x 14300."
          }
        ]
      },
      {
        "label": "CALL - Final bid with bond. Enter dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bid-buildup_8",
            "expected": 14443,
            "hint": "14300 + 143."
          }
        ]
      },
      {
        "label": "CALL - Add alternate $1,000 accepted. Enter new total in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bid-buildup_9",
            "expected": 15443,
            "hint": "14443 + 1000."
          }
        ]
      },
      {
        "label": "CALL - Sub B $9,000 excluding $500 work. Enter normalized dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bid-buildup_10",
            "expected": 9500,
            "hint": "9000 + 500."
          }
        ]
      },
      {
        "label": "CALL - Unit price $25, quantity 40. Enter extension in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "bid-buildup_11",
            "expected": 1000,
            "hint": "25 x 40."
          }
        ]
      }
    ]
  }
];
