// cman201 — Scenario labs.
module.exports = [
  {
    "id": "capstone-estimate-workpaper",
    "title": "Capstone Estimate Workpaper Lab",
    "introHtml": "<p>A fictional capstone estimate is being checked. Compute each takeoff and pricing value.</p>",
    "taskHtml": "<p>Compute each value from the numbers in the row and enter the plain number.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "capstone-estimate-workpaper.csv",
    "csv": "Decision point,Your answer\n\"COMPUTED - Slab 27 ft by 30 ft by 0.5 ft thick. Enter volume in cubic yards.\",\n\"COMPUTED - Wall 40 ft long by 10 ft high. Enter area in square feet.\",\n\"COMPUTED - Net tile 800 square feet with 10% waste. Enter order quantity in square feet.\",\n\"COMPUTED - Concrete 15 cubic yards at $180 per cubic yard. Enter material cost in dollars.\",\n\"COMPUTED - Crew of 5 at $32 per hour for 8 hours. Enter daily labor cost in dollars before burden.\",\n\"COMPUTED - Direct costs $350,000 with 12% markup. Enter price in dollars before contingency.\",\n\"COMPUTED - Price before contingency $392,000 plus 5% contingency on that price. Enter total in dollars.\",\n\"COMPUTED - Unit price item $65 per unit for 240 units. Enter extended cost in dollars.\",\n\"COMPUTED - Equipment rental $900 per day for 12 days. Enter rental cost in dollars.\",\n\"COMPUTED - Subcontract quotes $48,000, $52,000, and $50,000. Enter the low quote in dollars.\",\n\"COMPUTED - Estimate total $411,600 over 2,400 square feet. Enter cost per square foot in dollars.\",\n\"COMPUTED - Labor $120,000, material $180,000, equipment $50,000, subcontracts $100,000. Enter direct cost total in dollars.\",\n",
    "rows": [
      {
        "label": "COMPUTED - Slab 27 ft by 30 ft by 0.5 ft thick. Enter volume in cubic yards.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-estimate-workpaper_0",
            "expected": 15,
            "hint": "27 x 30 x 0.5 = 405 cubic feet; 405 / 27 = 15."
          }
        ]
      },
      {
        "label": "COMPUTED - Wall 40 ft long by 10 ft high. Enter area in square feet.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-estimate-workpaper_1",
            "expected": 400,
            "hint": "40 x 10."
          }
        ]
      },
      {
        "label": "COMPUTED - Net tile 800 square feet with 10% waste. Enter order quantity in square feet.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-estimate-workpaper_2",
            "expected": 880,
            "hint": "800 x 1.10."
          }
        ]
      },
      {
        "label": "COMPUTED - Concrete 15 cubic yards at $180 per cubic yard. Enter material cost in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-estimate-workpaper_3",
            "expected": 2700,
            "hint": "15 x 180."
          }
        ]
      },
      {
        "label": "COMPUTED - Crew of 5 at $32 per hour for 8 hours. Enter daily labor cost in dollars before burden.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-estimate-workpaper_4",
            "expected": 1280,
            "hint": "5 x 32 x 8."
          }
        ]
      },
      {
        "label": "COMPUTED - Direct costs $350,000 with 12% markup. Enter price in dollars before contingency.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-estimate-workpaper_5",
            "expected": 392000,
            "hint": "350,000 x 1.12."
          }
        ]
      },
      {
        "label": "COMPUTED - Price before contingency $392,000 plus 5% contingency on that price. Enter total in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-estimate-workpaper_6",
            "expected": 411600,
            "hint": "392,000 x 1.05."
          }
        ]
      },
      {
        "label": "COMPUTED - Unit price item $65 per unit for 240 units. Enter extended cost in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-estimate-workpaper_7",
            "expected": 15600,
            "hint": "65 x 240."
          }
        ]
      },
      {
        "label": "COMPUTED - Equipment rental $900 per day for 12 days. Enter rental cost in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-estimate-workpaper_8",
            "expected": 10800,
            "hint": "900 x 12."
          }
        ]
      },
      {
        "label": "COMPUTED - Subcontract quotes $48,000, $52,000, and $50,000. Enter the low quote in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-estimate-workpaper_9",
            "expected": 48000,
            "hint": "Lowest of the three quotes."
          }
        ]
      },
      {
        "label": "COMPUTED - Estimate total $411,600 over 2,400 square feet. Enter cost per square foot in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-estimate-workpaper_10",
            "expected": 171.5,
            "hint": "411,600 / 2,400 = 171.5."
          }
        ]
      },
      {
        "label": "COMPUTED - Labor $120,000, material $180,000, equipment $50,000, subcontracts $100,000. Enter direct cost total in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-estimate-workpaper_11",
            "expected": 450000,
            "hint": "Add the four direct costs."
          }
        ]
      }
    ]
  },
  {
    "id": "capstone-schedule-workpaper",
    "title": "Capstone Schedule Workpaper Lab",
    "introHtml": "<p>A fictional capstone schedule is being checked. Compute durations, paths, and float.</p>",
    "taskHtml": "<p>Compute each value from the numbers in the row and enter the plain number.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "capstone-schedule-workpaper.csv",
    "csv": "Decision point,Your answer\n\"COMPUTED - Quantity 900 units at 150 units per day. Enter duration in days.\",\n\"COMPUTED - Path A: 5 + 8 + 10 days. Enter path length in days.\",\n\"COMPUTED - Path B: 5 + 6 + 9 days. Enter path length in days.\",\n\"COMPUTED - Path A is 23 days and Path B is 20 days. Enter float for Path B in days.\",\n\"COMPUTED - An activity starts day 11 with duration 6 days using finish = start + duration - 1. Enter finish day.\",\n\"COMPUTED - Critical path is 40 days. A critical activity slips 3 days with no recovery. Enter new project duration in days.\",\n\"COMPUTED - Noncritical activity has 5 days float and slips 2 days. Enter remaining float in days.\",\n\"COMPUTED - Crew production doubles from 100 to 200 units per day for 800 units. Enter new duration in days.\",\n\"COMPUTED - Baseline finish day 60 and forecast finish day 66. Enter delay in days.\",\n\"COMPUTED - Activities: excavation 4 days, foundations 6 days, framing 12 days in sequence. Enter total in days.\",\n\"COMPUTED - A successor starts 2 days after its predecessor starts (start-to-start with 2-day lag). Predecessor starts day 5. Enter successor start day.\",\n\"COMPUTED - Float is 0 on the longest path. Enter 1 if that path is critical, 2 if it is not.\",\n",
    "rows": [
      {
        "label": "COMPUTED - Quantity 900 units at 150 units per day. Enter duration in days.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-schedule-workpaper_0",
            "expected": 6,
            "hint": "900 / 150."
          }
        ]
      },
      {
        "label": "COMPUTED - Path A: 5 + 8 + 10 days. Enter path length in days.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-schedule-workpaper_1",
            "expected": 23,
            "hint": "Add the durations."
          }
        ]
      },
      {
        "label": "COMPUTED - Path B: 5 + 6 + 9 days. Enter path length in days.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-schedule-workpaper_2",
            "expected": 20,
            "hint": "Add the durations."
          }
        ]
      },
      {
        "label": "COMPUTED - Path A is 23 days and Path B is 20 days. Enter float for Path B in days.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-schedule-workpaper_3",
            "expected": 3,
            "hint": "23 - 20."
          }
        ]
      },
      {
        "label": "COMPUTED - An activity starts day 11 with duration 6 days using finish = start + duration - 1. Enter finish day.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-schedule-workpaper_4",
            "expected": 16,
            "hint": "11 + 6 - 1."
          }
        ]
      },
      {
        "label": "COMPUTED - Critical path is 40 days. A critical activity slips 3 days with no recovery. Enter new project duration in days.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-schedule-workpaper_5",
            "expected": 43,
            "hint": "40 + 3."
          }
        ]
      },
      {
        "label": "COMPUTED - Noncritical activity has 5 days float and slips 2 days. Enter remaining float in days.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-schedule-workpaper_6",
            "expected": 3,
            "hint": "5 - 2."
          }
        ]
      },
      {
        "label": "COMPUTED - Crew production doubles from 100 to 200 units per day for 800 units. Enter new duration in days.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-schedule-workpaper_7",
            "expected": 4,
            "hint": "800 / 200."
          }
        ]
      },
      {
        "label": "COMPUTED - Baseline finish day 60 and forecast finish day 66. Enter delay in days.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-schedule-workpaper_8",
            "expected": 6,
            "hint": "66 - 60."
          }
        ]
      },
      {
        "label": "COMPUTED - Activities: excavation 4 days, foundations 6 days, framing 12 days in sequence. Enter total in days.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-schedule-workpaper_9",
            "expected": 22,
            "hint": "4 + 6 + 12."
          }
        ]
      },
      {
        "label": "COMPUTED - A successor starts 2 days after its predecessor starts (start-to-start with 2-day lag). Predecessor starts day 5. Enter successor start day.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-schedule-workpaper_10",
            "expected": 7,
            "hint": "5 + 2."
          }
        ]
      },
      {
        "label": "COMPUTED - Float is 0 on the longest path. Enter 1 if that path is critical, 2 if it is not.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-schedule-workpaper_11",
            "expected": 1,
            "hint": "Zero float on the longest path means critical."
          }
        ]
      }
    ]
  },
  {
    "id": "capstone-safety-workpaper",
    "title": "Capstone Safety Plan Workpaper Lab",
    "introHtml": "<p>A fictional capstone safety plan is being checked against the project phases. Make the correct call for each item.</p>",
    "taskHtml": "<p>Read each fictional item and enter the number of the best action from the options printed in the row.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "capstone-safety-workpaper.csv",
    "csv": "Decision point,Your answer\n\"CALL - Excavation phase begins. Plan must name: 1) Only the budget 2) Competent person, protective systems, and inspection routine 3) Only finishes 4) Only the schedule\",\n\"CALL - Deck work at 9 feet is scheduled. Plan must include: 1) Fall protection and rescue method 2) Nothing 3) Faster work 4) A poster only\",\n\"CALL - Concrete cutting is scheduled. Plan must include: 1) Dry cutting 2) Silica controls such as wet methods 3) No controls 4) Night work only\",\n\"CALL - Crane picks occur near a public sidewalk. Plan must include: 1) No barriers 2) Exclusion zones and spotters 3) Faster picks 4) Untrained signalers\",\n\"CALL - Schedule shows night work in summer heat. Plan must include: 1) No water 2) Heat controls and emergency response 3) Longer shifts only 4) No breaks\",\n\"CALL - New subcontractor mobilizes. First safety step? 1) Start immediately 2) Orientation and plan review 3) Skip paperwork 4) Work alone\",\n\"CALL - Electrical rough-in begins. Plan must address: 1) Energized work controls and lockout procedures 2) Nothing 3) Paint colors 4) Parking only\",\n\"CALL - A phase changes from structure to interiors. Plan action? 1) Keep old hazards only 2) Update hazards and controls for the new phase 3) Delete the plan 4) Stop inspections\",\n\"CALL - Emergency assembly point is blocked by stored material. Best call? 1) Leave it 2) Clear and keep it accessible 3) Move the drill 4) Ignore it\",\n\"CALL - Toolbox talks are planned weekly. Best content? 1) Generic lectures 2) Current phase hazards and controls 3) Budget reports 4) Sports scores\",\n\"CALL - A hazard is found during inspection. Plan requires: 1) Note and forget 2) Correct, assign owner, verify 3) Hide it 4) Bill it\",\n\"CALL - Capstone safety plan and schedule describe different methods. Best call? 1) Submit both 2) Revise so methods agree 3) Delete the schedule 4) Ignore the conflict\",\n",
    "rows": [
      {
        "label": "CALL - Excavation phase begins. Plan must name: 1) Only the budget 2) Competent person, protective systems, and inspection routine 3) Only finishes 4) Only the schedule",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-safety-workpaper_0",
            "expected": 2,
            "hint": "Excavation needs named competent person and protection."
          }
        ]
      },
      {
        "label": "CALL - Deck work at 9 feet is scheduled. Plan must include: 1) Fall protection and rescue method 2) Nothing 3) Faster work 4) A poster only",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-safety-workpaper_1",
            "expected": 1,
            "hint": "Fall protection plus rescue planning."
          }
        ]
      },
      {
        "label": "CALL - Concrete cutting is scheduled. Plan must include: 1) Dry cutting 2) Silica controls such as wet methods 3) No controls 4) Night work only",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-safety-workpaper_2",
            "expected": 2,
            "hint": "Silica controls belong in the plan."
          }
        ]
      },
      {
        "label": "CALL - Crane picks occur near a public sidewalk. Plan must include: 1) No barriers 2) Exclusion zones and spotters 3) Faster picks 4) Untrained signalers",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-safety-workpaper_3",
            "expected": 2,
            "hint": "Public protection requires zones and spotters."
          }
        ]
      },
      {
        "label": "CALL - Schedule shows night work in summer heat. Plan must include: 1) No water 2) Heat controls and emergency response 3) Longer shifts only 4) No breaks",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-safety-workpaper_4",
            "expected": 2,
            "hint": "Heat controls are required planning."
          }
        ]
      },
      {
        "label": "CALL - New subcontractor mobilizes. First safety step? 1) Start immediately 2) Orientation and plan review 3) Skip paperwork 4) Work alone",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-safety-workpaper_5",
            "expected": 2,
            "hint": "Orientation precedes work."
          }
        ]
      },
      {
        "label": "CALL - Electrical rough-in begins. Plan must address: 1) Energized work controls and lockout procedures 2) Nothing 3) Paint colors 4) Parking only",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-safety-workpaper_6",
            "expected": 1,
            "hint": "Electrical controls belong in the plan."
          }
        ]
      },
      {
        "label": "CALL - A phase changes from structure to interiors. Plan action? 1) Keep old hazards only 2) Update hazards and controls for the new phase 3) Delete the plan 4) Stop inspections",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-safety-workpaper_7",
            "expected": 2,
            "hint": "Plans update with phases."
          }
        ]
      },
      {
        "label": "CALL - Emergency assembly point is blocked by stored material. Best call? 1) Leave it 2) Clear and keep it accessible 3) Move the drill 4) Ignore it",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-safety-workpaper_8",
            "expected": 2,
            "hint": "Emergency routes stay accessible."
          }
        ]
      },
      {
        "label": "CALL - Toolbox talks are planned weekly. Best content? 1) Generic lectures 2) Current phase hazards and controls 3) Budget reports 4) Sports scores",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-safety-workpaper_9",
            "expected": 2,
            "hint": "Talks address current work."
          }
        ]
      },
      {
        "label": "CALL - A hazard is found during inspection. Plan requires: 1) Note and forget 2) Correct, assign owner, verify 3) Hide it 4) Bill it",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-safety-workpaper_10",
            "expected": 2,
            "hint": "Correct and verify hazards."
          }
        ]
      },
      {
        "label": "CALL - Capstone safety plan and schedule describe different methods. Best call? 1) Submit both 2) Revise so methods agree 3) Delete the schedule 4) Ignore the conflict",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capstone-safety-workpaper_11",
            "expected": 2,
            "hint": "Deliverables must agree."
          }
        ]
      }
    ]
  }
];
