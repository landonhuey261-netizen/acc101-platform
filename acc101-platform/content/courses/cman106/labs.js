// cman106 — Scenario labs.
module.exports = [
  {
    "id": "beam-reactions",
    "title": "Beam Reactions Lab",
    "introHtml": "<p>A fictional framing package needs support reactions checked before members are ordered.</p>",
    "taskHtml": "<p>Use moment equilibrium about a support, then check vertical balance. Enter kips unless stated.</p><p>Enter the computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "beam-reactions.csv",
    "csv": "Decision point,Your answer\n\"CALL - Span 20 ft, 10 kip load at midspan. Enter left reaction in kips.\",\n\"CALL - Span 24 ft, 12 kip load 8 ft from left. Enter right reaction in kips.\",\n\"CALL - Span 24 ft, 12 kip load 8 ft from left. Enter left reaction in kips.\",\n\"CALL - Uniform 0.5 kips/ft on 20 ft span. Enter each reaction in kips.\",\n\"CALL - Uniform 1.2 kips/ft on 25 ft span. Enter total load in kips.\",\n\"CALL - Span 16 ft, loads 4 kips at 4 ft and 4 kips at 12 ft. Enter right reaction in kips.\",\n\"CALL - Span 30 ft, 15 kip load 10 ft from left. Enter left reaction in kips.\",\n\"CALL - Span 12 ft, 6 kip load 9 ft from left. Enter right reaction in kips.\",\n\"CALL - Downward loads total 18 kips; reactions 10 and 8 kips. Enter 1 if balanced or 0 if not.\",\n\"CALL - Uniform 2 kips/ft on 15 ft span. Enter each reaction in kips.\",\n\"CALL - Span 40 ft, 20 kip load at midspan. Enter each reaction in kips.\",\n\"CALL - Span 18 ft, 9 kip load 6 ft from left. Enter left reaction in kips.\",\n",
    "rows": [
      {
        "label": "CALL - Span 20 ft, 10 kip load at midspan. Enter left reaction in kips.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "beam-reactions_0",
            "expected": 5,
            "hint": "10 x 10 / 20."
          }
        ]
      },
      {
        "label": "CALL - Span 24 ft, 12 kip load 8 ft from left. Enter right reaction in kips.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "beam-reactions_1",
            "expected": 4,
            "hint": "12 x 8 / 24."
          }
        ]
      },
      {
        "label": "CALL - Span 24 ft, 12 kip load 8 ft from left. Enter left reaction in kips.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "beam-reactions_2",
            "expected": 8,
            "hint": "12 - 4."
          }
        ]
      },
      {
        "label": "CALL - Uniform 0.5 kips/ft on 20 ft span. Enter each reaction in kips.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "beam-reactions_3",
            "expected": 5,
            "hint": "Total 10 kips; half each."
          }
        ]
      },
      {
        "label": "CALL - Uniform 1.2 kips/ft on 25 ft span. Enter total load in kips.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "beam-reactions_4",
            "expected": 30,
            "hint": "1.2 x 25."
          }
        ]
      },
      {
        "label": "CALL - Span 16 ft, loads 4 kips at 4 ft and 4 kips at 12 ft. Enter right reaction in kips.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "beam-reactions_5",
            "expected": 4,
            "hint": "Moments: (16 + 48) / 16."
          }
        ]
      },
      {
        "label": "CALL - Span 30 ft, 15 kip load 10 ft from left. Enter left reaction in kips.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "beam-reactions_6",
            "expected": 10,
            "hint": "Right is 5; left is 15 - 5."
          }
        ]
      },
      {
        "label": "CALL - Span 12 ft, 6 kip load 9 ft from left. Enter right reaction in kips.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "beam-reactions_7",
            "expected": 4.5,
            "hint": "6 x 9 / 12."
          }
        ]
      },
      {
        "label": "CALL - Downward loads total 18 kips; reactions 10 and 8 kips. Enter 1 if balanced or 0 if not.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "beam-reactions_8",
            "expected": 1,
            "hint": "10 + 8 = 18."
          }
        ]
      },
      {
        "label": "CALL - Uniform 2 kips/ft on 15 ft span. Enter each reaction in kips.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "beam-reactions_9",
            "expected": 15,
            "hint": "Total 30 kips; half each."
          }
        ]
      },
      {
        "label": "CALL - Span 40 ft, 20 kip load at midspan. Enter each reaction in kips.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "beam-reactions_10",
            "expected": 10,
            "hint": "20 x 20 / 40."
          }
        ]
      },
      {
        "label": "CALL - Span 18 ft, 9 kip load 6 ft from left. Enter left reaction in kips.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "beam-reactions_11",
            "expected": 6,
            "hint": "Right is 3; left is 9 - 3."
          }
        ]
      }
    ]
  },
  {
    "id": "stress-moment-deflection",
    "title": "Stress, Moment & Deflection Lab",
    "introHtml": "<p>A fictional member package needs stresses, moments, and deflection limits verified.</p>",
    "taskHtml": "<p>Compute stress as force over area, moments from the standard formulas, and limits from span ratios.</p><p>Enter the computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "stress-moment-deflection.csv",
    "csv": "Decision point,Your answer\n\"CALL - Bar 50,000 lb on 2.5 sq in. Enter stress in psi.\",\n\"CALL - Bar stretches 0.05 in. over 25 in. Enter strain.\",\n\"CALL - P 20 kips, L 16 ft midspan. Enter maximum moment in kip-ft.\",\n\"CALL - w 1.5 kips/ft, L 20 ft. Enter maximum moment in kip-ft.\",\n\"CALL - Span 24 ft at L/360. Enter deflection limit in inches.\",\n\"CALL - Deflection 0.6 in. on 20 ft span. Enter the span divisor (L divided by deflection).\",\n\"CALL - Column 180 kips on 15 sq in. Enter stress in ksi.\",\n\"CALL - Bearing 72,000 lb on 36 sq in. Enter stress in psi.\",\n\"CALL - Span doubles under uniform load. Enter moment multiplier.\",\n\"CALL - Yield 50 ksi, working stress 25 ksi. Enter simple safety factor.\",\n\"CALL - Reaction 9 kips at 6 ft from load point. Enter moment under load in kip-ft.\",\n\"CALL - Roof span 40 ft at L/240. Enter deflection limit in inches.\",\n",
    "rows": [
      {
        "label": "CALL - Bar 50,000 lb on 2.5 sq in. Enter stress in psi.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stress-moment-deflection_0",
            "expected": 20000,
            "hint": "50,000 divided by 2.5."
          }
        ]
      },
      {
        "label": "CALL - Bar stretches 0.05 in. over 25 in. Enter strain.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stress-moment-deflection_1",
            "expected": 0.002,
            "hint": "0.05 divided by 25."
          }
        ]
      },
      {
        "label": "CALL - P 20 kips, L 16 ft midspan. Enter maximum moment in kip-ft.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stress-moment-deflection_2",
            "expected": 80,
            "hint": "20 x 16 / 4."
          }
        ]
      },
      {
        "label": "CALL - w 1.5 kips/ft, L 20 ft. Enter maximum moment in kip-ft.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stress-moment-deflection_3",
            "expected": 75,
            "hint": "1.5 x 400 / 8."
          }
        ]
      },
      {
        "label": "CALL - Span 24 ft at L/360. Enter deflection limit in inches.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stress-moment-deflection_4",
            "expected": 0.8,
            "hint": "288 divided by 360."
          }
        ]
      },
      {
        "label": "CALL - Deflection 0.6 in. on 20 ft span. Enter the span divisor (L divided by deflection).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stress-moment-deflection_5",
            "expected": 400,
            "hint": "240 divided by 0.6."
          }
        ]
      },
      {
        "label": "CALL - Column 180 kips on 15 sq in. Enter stress in ksi.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stress-moment-deflection_6",
            "expected": 12,
            "hint": "180 divided by 15."
          }
        ]
      },
      {
        "label": "CALL - Bearing 72,000 lb on 36 sq in. Enter stress in psi.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stress-moment-deflection_7",
            "expected": 2000,
            "hint": "72,000 divided by 36."
          }
        ]
      },
      {
        "label": "CALL - Span doubles under uniform load. Enter moment multiplier.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stress-moment-deflection_8",
            "expected": 4,
            "hint": "Moment follows span squared."
          }
        ]
      },
      {
        "label": "CALL - Yield 50 ksi, working stress 25 ksi. Enter simple safety factor.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stress-moment-deflection_9",
            "expected": 2,
            "hint": "50 divided by 25."
          }
        ]
      },
      {
        "label": "CALL - Reaction 9 kips at 6 ft from load point. Enter moment under load in kip-ft.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stress-moment-deflection_10",
            "expected": 54,
            "hint": "9 x 6."
          }
        ]
      },
      {
        "label": "CALL - Roof span 40 ft at L/240. Enter deflection limit in inches.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stress-moment-deflection_11",
            "expected": 2,
            "hint": "480 divided by 240."
          }
        ]
      }
    ]
  },
  {
    "id": "load-path-drawings",
    "title": "Load Path & Drawings Lab",
    "introHtml": "<p>A fictional drawing review checks tributary loads, member counts, and schedule compliance.</p>",
    "taskHtml": "<p>Compute loads and counts from the stated dimensions; enter 1 for compliant or 0 for noncompliant where asked.</p><p>Enter the computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "load-path-drawings.csv",
    "csv": "Decision point,Your answer\n\"CALL - Floor load 60 psf, tributary width 10 ft. Enter line load in lb/ft.\",\n\"CALL - Tributary area 20 ft x 15 ft at 50 psf. Enter total load in lb.\",\n\"CALL - Joists 16 in. spacing across 24 ft including edges. Enter joist count.\",\n\"CALL - Truss span 42 ft, panels 6 ft. Enter panel count.\",\n\"CALL - Five bays at 28 ft. Enter total length in feet.\",\n\"CALL - Base plate 24 in., bolt pattern 16 in. centered. Enter edge distance per side in inches.\",\n\"CALL - Schedule requires 14 in. column; delivered column is 16 in. Enter 1 if compliant or 0 if not.\",\n\"CALL - Slab 12 ft x 18 ft x 6 in. Enter CY.\",\n\"CALL - Beam 45 lb/ft, 20 ft long. Enter weight in lb.\",\n\"CALL - Braced bay 15 ft wide, 20 ft tall. Enter diagonal in feet.\",\n\"CALL - Hanger needs 12 nails; 12 installed. Enter 1 if compliant or 0 if not.\",\n\"CALL - Footing scheduled 5 ft x 5 ft; formed 5 ft x 4 ft. Enter area shortfall percent.\",\n",
    "rows": [
      {
        "label": "CALL - Floor load 60 psf, tributary width 10 ft. Enter line load in lb/ft.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "load-path-drawings_0",
            "expected": 600,
            "hint": "60 x 10."
          }
        ]
      },
      {
        "label": "CALL - Tributary area 20 ft x 15 ft at 50 psf. Enter total load in lb.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "load-path-drawings_1",
            "expected": 15000,
            "hint": "300 x 50."
          }
        ]
      },
      {
        "label": "CALL - Joists 16 in. spacing across 24 ft including edges. Enter joist count.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "load-path-drawings_2",
            "expected": 19,
            "hint": "288 / 16 = 18 spaces; +1."
          }
        ]
      },
      {
        "label": "CALL - Truss span 42 ft, panels 6 ft. Enter panel count.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "load-path-drawings_3",
            "expected": 7,
            "hint": "42 divided by 6."
          }
        ]
      },
      {
        "label": "CALL - Five bays at 28 ft. Enter total length in feet.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "load-path-drawings_4",
            "expected": 140,
            "hint": "5 x 28."
          }
        ]
      },
      {
        "label": "CALL - Base plate 24 in., bolt pattern 16 in. centered. Enter edge distance per side in inches.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "load-path-drawings_5",
            "expected": 4,
            "hint": "(24 - 16) / 2."
          }
        ]
      },
      {
        "label": "CALL - Schedule requires 14 in. column; delivered column is 16 in. Enter 1 if compliant or 0 if not.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "load-path-drawings_6",
            "expected": 0,
            "hint": "Delivered size does not match schedule."
          }
        ]
      },
      {
        "label": "CALL - Slab 12 ft x 18 ft x 6 in. Enter CY.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "load-path-drawings_7",
            "expected": 4,
            "hint": "108 cu ft divided by 27."
          }
        ]
      },
      {
        "label": "CALL - Beam 45 lb/ft, 20 ft long. Enter weight in lb.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "load-path-drawings_8",
            "expected": 900,
            "hint": "45 x 20."
          }
        ]
      },
      {
        "label": "CALL - Braced bay 15 ft wide, 20 ft tall. Enter diagonal in feet.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "load-path-drawings_9",
            "expected": 25,
            "hint": "Square root of 225 + 400."
          }
        ]
      },
      {
        "label": "CALL - Hanger needs 12 nails; 12 installed. Enter 1 if compliant or 0 if not.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "load-path-drawings_10",
            "expected": 1,
            "hint": "All specified nails installed."
          }
        ]
      },
      {
        "label": "CALL - Footing scheduled 5 ft x 5 ft; formed 5 ft x 4 ft. Enter area shortfall percent.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "load-path-drawings_11",
            "expected": 20,
            "hint": "Formed 20 vs 25 sq ft; 5/25 x 100."
          }
        ]
      }
    ]
  }
];
