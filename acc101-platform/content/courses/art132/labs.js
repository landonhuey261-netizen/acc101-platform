// art132 — Pottery Wheel Throwing: original studio labs
module.exports = [
  {
    "id": "wheel-process-lab",
    "title": "Wheel Process Lab",
    "introHtml": "<p><strong>Case — one lump, one pot, every decision in order.</strong> You sit at a studio wheel with wedged clay and a plan for a cylinder. Work the process decisions in sequence: safety, setup, centering, opening, pulling, and finishing — and check every call before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Safety first.</strong> Before any throwing decision: clay dust, loose clothing, and studio rules come first. The first scored row is that safety decision. This lab teaches knowledge only; the app cannot see or grade your pots, and real throwing needs studio clay, a wheel, and supervision.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each call on paper before entering it. At the wheel, order is technique.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "SAFETY CALL — Dry trimming dust covers your wheel area. Your call: 1) Dry-sweep it quickly 2) Wet-clean it and follow studio dust rules 3) Blow it away with a fan 4) Ignore it",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "proc_safety",
            "expected": 2,
            "hint": "Wet cleaning keeps silica dust out of the air."
          }
        ]
      },
      {
        "label": "Your wedged lump cut open shows bubbles and streaks. Next step: 1) Throw it anyway 2) Wedge more until the cut face is even 3) Soak it 4) Speed up the wheel",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "proc_wedge",
            "expected": 2,
            "hint": "Even clay centers; bubbly clay fights every step."
          }
        ]
      },
      {
        "label": "COMPUTED — You plan 3 cone cycles for centering and have completed 1. Enter how many cycles remain.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "proc_cones",
            "expected": 2,
            "hint": "3 minus 1 equals 2 cycles remaining."
          }
        ]
      },
      {
        "label": "A lump taps your hand once per revolution. The clay is: 1) Centered 2) Off center, with a high spot passing your hand 3) Too dry 4) Ready to open",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "proc_tap",
            "expected": 2,
            "hint": "The tap marks the high spot; hold still and let rotation shave it."
          }
        ]
      },
      {
        "label": "Hands keep being pushed around while centering. Best fix: 1) Push harder with arms 2) Brace elbows and lean body weight into steady hands 3) Stop the wheel 4) Flood with water",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "proc_brace",
            "expected": 2,
            "hint": "Braced skeletons hold hands still; muscles alone lose."
          }
        ]
      },
      {
        "label": "COMPUTED — A needle check shows your floor is 2 units thick and you want 3 units for trimming. Enter how many more units of floor clay to leave next time.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "proc_floor",
            "expected": 1,
            "hint": "3 minus 2 equals 1 more unit."
          }
        ]
      },
      {
        "label": "Opening drifts from the true middle. The likely result is: 1) Even walls 2) Uneven floors and lopsided walls 3) Taller pots 4) Stronger rims",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "proc_drift",
            "expected": 2,
            "hint": "Drift misaligns every later step."
          }
        ]
      },
      {
        "label": "A wall flares outward after the second pull. Your call: 1) Open wider 2) Collar gently back to vertical 3) Pull faster 4) Add slurry",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "proc_collar",
            "expected": 2,
            "hint": "Collaring restores vertical walls."
          }
        ]
      },
      {
        "label": "COMPUTED — You planned 3 pulls and finished 2. Enter how many pulls remain in the plan.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "proc_pulls",
            "expected": 1,
            "hint": "3 minus 2 equals 1 pull remaining."
          }
        ]
      },
      {
        "label": "Slurry pools inside the pot. Next step: 1) Leave it to soften clay 2) Sponge it out 3) Add more water 4) Wire off immediately",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "proc_slurry",
            "expected": 2,
            "hint": "Pooled slurry weakens floors and walls."
          }
        ]
      },
      {
        "label": "The rim rises and falls past a steady finger with a constant gap. The fault is: 1) Off-center clay 2) An uneven rim on a true pot 3) A thin floor 4) A dry bat",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "proc_rim",
            "expected": 2,
            "hint": "Constant gap with moving rim means trim the rim level and compress it."
          }
        ]
      },
      {
        "label": "COMPUTED — Your cylinder target height is 12 cm and it measures 10 cm. Enter how many centimeters short it is.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "proc_height",
            "expected": 2,
            "hint": "12 minus 10 equals 2 centimeters short."
          }
        ]
      }
    ]
  },
  {
    "id": "form-measurement-lab",
    "title": "Form Measurement Lab",
    "introHtml": "<p><strong>Case — a set that must match after firing.</strong> Your studio wants four bowls that finish the same size. Work the measurements in order: thrown size, shrinkage arithmetic with clearly labeled example percentages, and set matching — and check every number before you enter it. Example percentages in this lab teach arithmetic only; real shrinkage depends on the clay body and firing, per maker and studio guidance.</p>",
    "taskHtml": "<p><strong>Step 0 — Measure before you throw.</strong> Before any size decision: name the finished size you want. Thrown size follows from it. The first scored row is that planning decision. This lab teaches knowledge only; the app cannot measure your pots.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each number on paper before entering it. In sets, the measurements are the matching.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "PLANNING CALL — To finish at a chosen size after shrinkage, thrown size must be: 1) Smaller than finished size 2) Larger than finished size 3) Exactly finished size 4) Unrelated to finished size",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "meas_plan",
            "expected": 2,
            "hint": "Clay shrinks, so thrown pieces start larger."
          }
        ]
      },
      {
        "label": "COMPUTED — Example only: a bowl thrown at 20 cm diameter shrinks by an example 10 percent. Enter the finished diameter in centimeters.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "meas_shrink_d",
            "expected": 18,
            "hint": "10 percent of 20 is 2; 20 minus 2 equals 18. Example percentage only."
          }
        ]
      },
      {
        "label": "COMPUTED — Example only: you want a finished height of 18 cm with an example 10 percent shrinkage. Enter the thrown height in centimeters.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "meas_throw_h",
            "expected": 20,
            "hint": "18 divided by 0.9 equals 20. Example percentage only."
          }
        ]
      },
      {
        "label": "COMPUTED — Example only: a thrown diameter of 10 cm shrinks by an example 10 percent. Enter the finished diameter in centimeters.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "meas_shrink_10",
            "expected": 9,
            "hint": "10 percent of 10 is 1; 10 minus 1 equals 9. Example percentage only."
          }
        ]
      },
      {
        "label": "Real shrinkage for your studio's clay should come from: 1) This lab's examples 2) Maker data and studio guidance for the actual clay 3) The wheel manual 4) Guesswork",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "meas_source",
            "expected": 2,
            "hint": "Maker ranges and studio experience govern real clay."
          }
        ]
      },
      {
        "label": "COMPUTED — Four set bowls measure 15, 15, 16, and 15 cm. Enter the diameter of the outlier bowl in centimeters.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "meas_outlier",
            "expected": 16,
            "hint": "Three bowls measure 15; the 16 cm bowl is the outlier."
          }
        ]
      },
      {
        "label": "COMPUTED — A mug rim measures 8 cm and its foot measures 4 cm. Enter the foot diameter as a percentage of the rim diameter.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "meas_foot_pct",
            "expected": 50,
            "hint": "4 of 8 is 50 percent."
          }
        ]
      },
      {
        "label": "Matching sets are controlled during throwing mainly by: 1) Memory 2) Equal clay weights, gauged heights, and caliper diameters 3) Glaze color 4) Kiln position",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "meas_match",
            "expected": 2,
            "hint": "Measurements during throwing create matching sets."
          }
        ]
      },
      {
        "label": "COMPUTED — Example only: a plate thrown at 25 cm finishes at 20 cm. Enter the example shrinkage in centimeters.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "meas_shrink_cm",
            "expected": 5,
            "hint": "25 minus 20 equals 5 centimeters. Example numbers only."
          }
        ]
      },
      {
        "label": "COMPUTED — A set needs 6 bowls and you have thrown 4 that pass. Enter how many more passing bowls you need.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "meas_more",
            "expected": 2,
            "hint": "6 minus 4 equals 2 more bowls."
          }
        ]
      },
      {
        "label": "COMPUTED — A cylinder measures 12 cm tall and 6 cm wide. Enter its height divided by its width.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "meas_ratio",
            "expected": 2,
            "hint": "12 divided by 6 equals 2."
          }
        ]
      },
      {
        "label": "COMPUTED — Example only: thrown height 10 cm with example 20 percent shrinkage. Enter the finished height in centimeters.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "meas_shrink20",
            "expected": 8,
            "hint": "20 percent of 10 is 2; 10 minus 2 equals 8. Example percentage only."
          }
        ]
      }
    ]
  },
  {
    "id": "troubleshooting-lab",
    "title": "Troubleshooting Lab",
    "introHtml": "<p><strong>Case — a session where everything goes wrong at once.</strong> Walls wobble, a rim waves, a floor cracks, and a handle pops. Work the diagnoses in order: preparation, centering, water, hands, and drying — and check every call before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Diagnose before you fix.</strong> Before any repair decision: name the likely cause. Fixes without causes repeat faults. The first scored row is that diagnosis decision. This lab teaches knowledge only; the app cannot see your pots.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each diagnosis on paper before entering it. In troubleshooting, the cause is the cure.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "DIAGNOSIS CALL — Walls are thick on one side of every pot today. Most likely cause: 1) Glaze choice 2) Off-center clay or drifting openings 3) Sharp trimming tools 4) Bat color",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "trouble_diag",
            "expected": 2,
            "hint": "Crooked starts make crooked walls."
          }
        ]
      },
      {
        "label": "A wall collapses at one band mid-pull. The band was probably: 1) Too thick 2) Thinned by uneven pulling 3) Compressed 4) Centered",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "trouble_collapse",
            "expected": 2,
            "hint": "Collapse begins at thin spots."
          }
        ]
      },
      {
        "label": "COMPUTED — Your fault log shows 5 faults: 3 from centering and 2 from water. Enter how many faults came from centering.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "trouble_log",
            "expected": 3,
            "hint": "The log states 3 centering faults."
          }
        ]
      },
      {
        "label": "A wall tears as your dry hand passes. First fix: 1) Pull faster 2) Wet hands and clay surface 3) Collar harder 4) Stop the wheel forever",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "trouble_tear",
            "expected": 2,
            "hint": "Tearing is friction; water restores glide."
          }
        ]
      },
      {
        "label": "A floor shows an S-crack after drying. Prevention next time: 1) Thicker uneven floors 2) Compressed even floors and slower drying 3) Faster drying 4) Deeper trimming",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "trouble_scrack",
            "expected": 2,
            "hint": "Compression and slow drying prevent floor cracks."
          }
        ]
      },
      {
        "label": "COMPUTED — You planned 10 practice centerings and finished 7. Enter how many remain.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "trouble_drill",
            "expected": 3,
            "hint": "10 minus 7 equals 3 centerings remaining."
          }
        ]
      },
      {
        "label": "A handle separates at the join during drying. Likely cause: 1) Matched moisture 2) Moisture mismatch or weak scoring 3) Rim compression 4) Slow drying",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "trouble_handle",
            "expected": 2,
            "hint": "Mismatched parts shrink apart."
          }
        ]
      },
      {
        "label": "A plate warps oval. The drying fix is: 1) Dry faster in open air 2) Dry slowly, flat, with rims covered evenly 3) Lift by the rim daily 4) Trim bone-dry",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "trouble_warp",
            "expected": 2,
            "hint": "Even, slow drying keeps plates round."
          }
        ]
      },
      {
        "label": "COMPUTED — Three pots fail: 1 cut-through floor, 1 collapse, 1 S-crack. Enter how many failures came from trimming depth.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "trouble_trimfail",
            "expected": 1,
            "hint": "Only the cut-through floor came from trimming depth."
          }
        ]
      },
      {
        "label": "A slumping wall is saturated with water. Best immediate move: 1) Pull again quickly 2) Sponge, collar gently, and reassess 3) Flood more 4) Open deeper",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "trouble_slump",
            "expected": 2,
            "hint": "Remove slurry and support the wall before deciding."
          }
        ]
      },
      {
        "label": "A rim gap pulses wider and narrower past your finger. The pot is: 1) True with an uneven rim 2) Off center; rim trimming will not save it 3) Too dry 4) Ready to trim feet",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "trouble_pulse",
            "expected": 2,
            "hint": "A pulsing gap means the body itself is off center."
          }
        ]
      },
      {
        "label": "COMPUTED — Your log lists 4 faults and you fixed 1 cause. Enter how many logged faults still need a drill.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "trouble_remaining",
            "expected": 3,
            "hint": "4 minus 1 equals 3 faults remaining."
          }
        ]
      }
    ]
  }
];
