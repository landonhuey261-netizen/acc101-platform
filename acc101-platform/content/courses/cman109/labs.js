// cman109 — Scenario labs.
module.exports = [
  {
    "id": "cpm-forward-pass",
    "title": "CPM Forward Pass Lab",
    "introHtml": "<p>Network: A duration 3 starts the project. B duration 4 and C duration 2 both follow A. D duration 5 follows B and C. E duration 3 follows D. Use continuous time with ES of A = 0.</p>",
    "taskHtml": "<p>Run the forward pass and enter each computed value. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "cpm-forward-pass.csv",
    "csv": "Decision point,Your answer\n\"CALL - Enter ES of A.\",\n\"CALL - Enter EF of A.\",\n\"CALL - Enter ES of B.\",\n\"CALL - Enter EF of B.\",\n\"CALL - Enter ES of C.\",\n\"CALL - Enter EF of C.\",\n\"CALL - Enter ES of D (max of B and C EF).\",\n\"CALL - Enter EF of D.\",\n\"CALL - Enter ES of E.\",\n\"CALL - Enter EF of E.\",\n\"CALL - Enter project duration.\",\n\"CALL - Enter length of path A-C-D-E.\",\n",
    "rows": [
      {
        "label": "CALL - Enter ES of A.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cpm-forward-pass_0",
            "expected": 0,
            "hint": "First activity starts at 0."
          }
        ]
      },
      {
        "label": "CALL - Enter EF of A.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cpm-forward-pass_1",
            "expected": 3,
            "hint": "0 + 3."
          }
        ]
      },
      {
        "label": "CALL - Enter ES of B.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cpm-forward-pass_2",
            "expected": 3,
            "hint": "B starts at A EF."
          }
        ]
      },
      {
        "label": "CALL - Enter EF of B.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cpm-forward-pass_3",
            "expected": 7,
            "hint": "3 + 4."
          }
        ]
      },
      {
        "label": "CALL - Enter ES of C.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cpm-forward-pass_4",
            "expected": 3,
            "hint": "C starts at A EF."
          }
        ]
      },
      {
        "label": "CALL - Enter EF of C.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cpm-forward-pass_5",
            "expected": 5,
            "hint": "3 + 2."
          }
        ]
      },
      {
        "label": "CALL - Enter ES of D (max of B and C EF).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cpm-forward-pass_6",
            "expected": 7,
            "hint": "max(7, 5)."
          }
        ]
      },
      {
        "label": "CALL - Enter EF of D.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cpm-forward-pass_7",
            "expected": 12,
            "hint": "7 + 5."
          }
        ]
      },
      {
        "label": "CALL - Enter ES of E.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cpm-forward-pass_8",
            "expected": 12,
            "hint": "E starts at D EF."
          }
        ]
      },
      {
        "label": "CALL - Enter EF of E.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cpm-forward-pass_9",
            "expected": 15,
            "hint": "12 + 3."
          }
        ]
      },
      {
        "label": "CALL - Enter project duration.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cpm-forward-pass_10",
            "expected": 15,
            "hint": "EF of final activity E."
          }
        ]
      },
      {
        "label": "CALL - Enter length of path A-C-D-E.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cpm-forward-pass_11",
            "expected": 13,
            "hint": "3 + 2 + 5 + 3."
          }
        ]
      }
    ]
  },
  {
    "id": "float-calculation",
    "title": "Float Calculation Lab",
    "introHtml": "<p>Use the same network as the forward-pass lab: A3, B4 and C2 after A, D5 after B and C, E3 after D. Project duration is 15. Run the backward pass and compute float.</p>",
    "taskHtml": "<p>Enter each computed value. Total float = LS - ES. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "float-calculation.csv",
    "csv": "Decision point,Your answer\n\"CALL - Enter LF of E.\",\n\"CALL - Enter LS of E.\",\n\"CALL - Enter LF of D.\",\n\"CALL - Enter LS of D.\",\n\"CALL - Enter LF of B.\",\n\"CALL - Enter LS of B.\",\n\"CALL - Enter LF of C.\",\n\"CALL - Enter LS of C.\",\n\"CALL - Enter total float of C.\",\n\"CALL - Enter total float of B.\",\n\"CALL - Enter free float of C (D ES 7 - C EF 5).\",\n\"CALL - C delays 3 days with float 2. Enter project extension in days.\",\n",
    "rows": [
      {
        "label": "CALL - Enter LF of E.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "float-calculation_0",
            "expected": 15,
            "hint": "Final LF equals project duration."
          }
        ]
      },
      {
        "label": "CALL - Enter LS of E.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "float-calculation_1",
            "expected": 12,
            "hint": "15 - 3."
          }
        ]
      },
      {
        "label": "CALL - Enter LF of D.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "float-calculation_2",
            "expected": 12,
            "hint": "D LF equals E LS."
          }
        ]
      },
      {
        "label": "CALL - Enter LS of D.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "float-calculation_3",
            "expected": 7,
            "hint": "12 - 5."
          }
        ]
      },
      {
        "label": "CALL - Enter LF of B.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "float-calculation_4",
            "expected": 7,
            "hint": "B LF equals D LS."
          }
        ]
      },
      {
        "label": "CALL - Enter LS of B.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "float-calculation_5",
            "expected": 3,
            "hint": "7 - 4."
          }
        ]
      },
      {
        "label": "CALL - Enter LF of C.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "float-calculation_6",
            "expected": 7,
            "hint": "C LF equals D LS."
          }
        ]
      },
      {
        "label": "CALL - Enter LS of C.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "float-calculation_7",
            "expected": 5,
            "hint": "7 - 2."
          }
        ]
      },
      {
        "label": "CALL - Enter total float of C.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "float-calculation_8",
            "expected": 2,
            "hint": "LS 5 - ES 3."
          }
        ]
      },
      {
        "label": "CALL - Enter total float of B.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "float-calculation_9",
            "expected": 0,
            "hint": "LS 3 - ES 3."
          }
        ]
      },
      {
        "label": "CALL - Enter free float of C (D ES 7 - C EF 5).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "float-calculation_10",
            "expected": 2,
            "hint": "7 - 5."
          }
        ]
      },
      {
        "label": "CALL - C delays 3 days with float 2. Enter project extension in days.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "float-calculation_11",
            "expected": 1,
            "hint": "3 - 2."
          }
        ]
      }
    ]
  },
  {
    "id": "earned-value",
    "title": "Earned Value Lab",
    "introHtml": "<p>At the status date: BAC $200,000, PV $100,000, EV $80,000, AC $100,000. Compute earned value measures. Enter CPI and SPI as percents (for example, 80 means 0.80).</p>",
    "taskHtml": "<p>Enter each computed value. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "earned-value.csv",
    "csv": "Decision point,Your answer\n\"CALL - Enter CV in dollars (EV - AC).\",\n\"CALL - Enter SV in dollars (EV - PV).\",\n\"CALL - Enter CPI as a percent (EV / AC x 100).\",\n\"CALL - Enter SPI as a percent (EV / PV x 100).\",\n\"CALL - Enter percent complete (EV / BAC x 100).\",\n\"CALL - Enter percent spent (AC / BAC x 100).\",\n\"CALL - Enter EAC in dollars (BAC / CPI, CPI = 0.80).\",\n\"CALL - Enter ETC in dollars (EAC - AC).\",\n\"CALL - Enter VAC in dollars (BAC - EAC).\",\n\"CALL - Enter remaining budgeted work in dollars (BAC - EV).\",\n\"CALL - Alternative EAC if overrun was one-time: AC + (BAC - EV). Enter dollars.\",\n\"CALL - Enter earned value EV in dollars.\",\n",
    "rows": [
      {
        "label": "CALL - Enter CV in dollars (EV - AC).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "earned-value_0",
            "expected": -20000,
            "hint": "80000 - 100000."
          }
        ]
      },
      {
        "label": "CALL - Enter SV in dollars (EV - PV).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "earned-value_1",
            "expected": -20000,
            "hint": "80000 - 100000."
          }
        ]
      },
      {
        "label": "CALL - Enter CPI as a percent (EV / AC x 100).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "earned-value_2",
            "expected": 80,
            "hint": "80000 / 100000 x 100."
          }
        ]
      },
      {
        "label": "CALL - Enter SPI as a percent (EV / PV x 100).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "earned-value_3",
            "expected": 80,
            "hint": "80000 / 100000 x 100."
          }
        ]
      },
      {
        "label": "CALL - Enter percent complete (EV / BAC x 100).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "earned-value_4",
            "expected": 40,
            "hint": "80000 / 200000 x 100."
          }
        ]
      },
      {
        "label": "CALL - Enter percent spent (AC / BAC x 100).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "earned-value_5",
            "expected": 50,
            "hint": "100000 / 200000 x 100."
          }
        ]
      },
      {
        "label": "CALL - Enter EAC in dollars (BAC / CPI, CPI = 0.80).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "earned-value_6",
            "expected": 250000,
            "hint": "200000 / 0.80."
          }
        ]
      },
      {
        "label": "CALL - Enter ETC in dollars (EAC - AC).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "earned-value_7",
            "expected": 150000,
            "hint": "250000 - 100000."
          }
        ]
      },
      {
        "label": "CALL - Enter VAC in dollars (BAC - EAC).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "earned-value_8",
            "expected": -50000,
            "hint": "200000 - 250000."
          }
        ]
      },
      {
        "label": "CALL - Enter remaining budgeted work in dollars (BAC - EV).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "earned-value_9",
            "expected": 120000,
            "hint": "200000 - 80000."
          }
        ]
      },
      {
        "label": "CALL - Alternative EAC if overrun was one-time: AC + (BAC - EV). Enter dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "earned-value_10",
            "expected": 220000,
            "hint": "100000 + 120000."
          }
        ]
      },
      {
        "label": "CALL - Enter earned value EV in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "earned-value_11",
            "expected": 80000,
            "hint": "EV is given as $80,000."
          }
        ]
      }
    ]
  }
];
