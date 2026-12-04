// cman105 — Scenario labs.
module.exports = [
  {
    "id": "leveling-computations",
    "title": "Leveling Computations Lab",
    "introHtml": "<p>A fictional crew levels from a benchmark to set floor and pipe elevations. Compute each elevation with the height-of-instrument method.</p>",
    "taskHtml": "<p>HI equals known elevation plus backsight; new elevation equals HI minus foresight. Enter elevations in feet.</p><p>Enter the computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "leveling-computations.csv",
    "csv": "Decision point,Your answer\n\"CALL - Benchmark 100.00 ft, BS 4.00 ft. Enter HI.\",\n\"CALL - HI 104.00 ft, FS 2.50 ft. Enter point elevation.\",\n\"CALL - Benchmark 250.00, BS 5.25. Enter HI.\",\n\"CALL - HI 255.25, FS 6.25 to turning point. Enter TP elevation.\",\n\"CALL - TP 249.00, BS 3.75. Enter new HI.\",\n\"CALL - HI 252.75, FS 1.75 to stake. Enter stake elevation.\",\n\"CALL - Loop starts 300.00 and closes computed 300.04. Enter misclosure in feet.\",\n\"CALL - HI 512.60; target elevation 510.00. Enter required rod reading.\",\n\"CALL - Benchmark 88.00, BS 2.20, FS 4.70. Enter elevation.\",\n\"CALL - Point is 3.40 ft above benchmark 150.00. Enter elevation.\",\n\"CALL - HI 205.10, FS 5.10. Enter elevation.\",\n\"CALL - Floor hub must be 100.50; HI is 103.00. Enter rod reading to set it.\",\n",
    "rows": [
      {
        "label": "CALL - Benchmark 100.00 ft, BS 4.00 ft. Enter HI.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "leveling-computations_0",
            "expected": 104,
            "hint": "100 + 4."
          }
        ]
      },
      {
        "label": "CALL - HI 104.00 ft, FS 2.50 ft. Enter point elevation.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "leveling-computations_1",
            "expected": 101.5,
            "hint": "104 - 2.5."
          }
        ]
      },
      {
        "label": "CALL - Benchmark 250.00, BS 5.25. Enter HI.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "leveling-computations_2",
            "expected": 255.25,
            "hint": "250 + 5.25."
          }
        ]
      },
      {
        "label": "CALL - HI 255.25, FS 6.25 to turning point. Enter TP elevation.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "leveling-computations_3",
            "expected": 249,
            "hint": "255.25 - 6.25."
          }
        ]
      },
      {
        "label": "CALL - TP 249.00, BS 3.75. Enter new HI.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "leveling-computations_4",
            "expected": 252.75,
            "hint": "249 + 3.75."
          }
        ]
      },
      {
        "label": "CALL - HI 252.75, FS 1.75 to stake. Enter stake elevation.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "leveling-computations_5",
            "expected": 251,
            "hint": "252.75 - 1.75."
          }
        ]
      },
      {
        "label": "CALL - Loop starts 300.00 and closes computed 300.04. Enter misclosure in feet.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "leveling-computations_6",
            "expected": 0.04,
            "hint": "300.04 - 300.00."
          }
        ]
      },
      {
        "label": "CALL - HI 512.60; target elevation 510.00. Enter required rod reading.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "leveling-computations_7",
            "expected": 2.6,
            "hint": "512.60 - 510.00."
          }
        ]
      },
      {
        "label": "CALL - Benchmark 88.00, BS 2.20, FS 4.70. Enter elevation.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "leveling-computations_8",
            "expected": 85.5,
            "hint": "HI 90.20 minus 4.70."
          }
        ]
      },
      {
        "label": "CALL - Point is 3.40 ft above benchmark 150.00. Enter elevation.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "leveling-computations_9",
            "expected": 153.4,
            "hint": "150 + 3.40."
          }
        ]
      },
      {
        "label": "CALL - HI 205.10, FS 5.10. Enter elevation.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "leveling-computations_10",
            "expected": 200,
            "hint": "205.10 - 5.10."
          }
        ]
      },
      {
        "label": "CALL - Floor hub must be 100.50; HI is 103.00. Enter rod reading to set it.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "leveling-computations_11",
            "expected": 2.5,
            "hint": "103.00 - 100.50."
          }
        ]
      }
    ]
  },
  {
    "id": "earthwork-volumes",
    "title": "Earthwork Volumes Lab",
    "introHtml": "<p>A fictional grading package needs cut and fill quantities with swell and shrinkage adjustments.</p>",
    "taskHtml": "<p>Use average-end-area volumes and the stated swell or shrinkage factors. Enter cubic yards unless stated.</p><p>Enter the computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "earthwork-volumes.csv",
    "csv": "Decision point,Your answer\n\"CALL - Sections 120 and 160 sq ft, 50 ft apart. Enter volume in CY, rounded to one decimal.\",\n\"CALL - Sections 80 and 80 sq ft, 54 ft apart. Enter CY.\",\n\"CALL - 600 bank CY swell 25%. Enter loose CY.\",\n\"CALL - 1,500 bank CY shrink 10%. Enter compacted CY.\",\n\"CALL - Trench 150 ft, average section 9 sq ft. Enter CY.\",\n\"CALL - Cut 4,000 bank CY, shrinkage 15%. Enter compacted yield in CY.\",\n\"CALL - Fill needs 3,400 compacted CY; yield is 3,400 CY. Enter 1 if cut is sufficient or 0 if not.\",\n\"CALL - Trucks haul 12 loose CY; loose total 750 CY. Enter loads, rounded up.\",\n\"CALL - Pad 100 ft x 60 ft cut 2 ft deep average. Enter CY, rounded to one decimal.\",\n\"CALL - Sections 200 and 100 sq ft, 27 ft apart. Enter CY.\",\n\"CALL - 900 loose CY at 20% swell came from how many bank CY?\",\n\"CALL - Fill area 50 ft x 40 ft, 3 ft deep compacted. Enter compacted CY, rounded to one decimal.\",\n",
    "rows": [
      {
        "label": "CALL - Sections 120 and 160 sq ft, 50 ft apart. Enter volume in CY, rounded to one decimal.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "earthwork-volumes_0",
            "expected": 259.3,
            "hint": "Average 140 x 50 = 7,000 cu ft; divide by 27."
          }
        ]
      },
      {
        "label": "CALL - Sections 80 and 80 sq ft, 54 ft apart. Enter CY.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "earthwork-volumes_1",
            "expected": 160,
            "hint": "80 x 54 = 4,320 cu ft; divide by 27."
          }
        ]
      },
      {
        "label": "CALL - 600 bank CY swell 25%. Enter loose CY.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "earthwork-volumes_2",
            "expected": 750,
            "hint": "600 x 1.25."
          }
        ]
      },
      {
        "label": "CALL - 1,500 bank CY shrink 10%. Enter compacted CY.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "earthwork-volumes_3",
            "expected": 1350,
            "hint": "1,500 x 0.90."
          }
        ]
      },
      {
        "label": "CALL - Trench 150 ft, average section 9 sq ft. Enter CY.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "earthwork-volumes_4",
            "expected": 50,
            "hint": "1,350 cu ft divided by 27."
          }
        ]
      },
      {
        "label": "CALL - Cut 4,000 bank CY, shrinkage 15%. Enter compacted yield in CY.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "earthwork-volumes_5",
            "expected": 3400,
            "hint": "4,000 x 0.85."
          }
        ]
      },
      {
        "label": "CALL - Fill needs 3,400 compacted CY; yield is 3,400 CY. Enter 1 if cut is sufficient or 0 if not.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "earthwork-volumes_6",
            "expected": 1,
            "hint": "Yield exactly meets need."
          }
        ]
      },
      {
        "label": "CALL - Trucks haul 12 loose CY; loose total 750 CY. Enter loads, rounded up.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "earthwork-volumes_7",
            "expected": 63,
            "hint": "750 divided by 12 = 62.5, round up."
          }
        ]
      },
      {
        "label": "CALL - Pad 100 ft x 60 ft cut 2 ft deep average. Enter CY, rounded to one decimal.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "earthwork-volumes_8",
            "expected": 444.4,
            "hint": "12,000 cu ft divided by 27."
          }
        ]
      },
      {
        "label": "CALL - Sections 200 and 100 sq ft, 27 ft apart. Enter CY.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "earthwork-volumes_9",
            "expected": 150,
            "hint": "Average 150 x 27 = 4,050 cu ft; divide by 27."
          }
        ]
      },
      {
        "label": "CALL - 900 loose CY at 20% swell came from how many bank CY?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "earthwork-volumes_10",
            "expected": 750,
            "hint": "900 divided by 1.20."
          }
        ]
      },
      {
        "label": "CALL - Fill area 50 ft x 40 ft, 3 ft deep compacted. Enter compacted CY, rounded to one decimal.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "earthwork-volumes_11",
            "expected": 222.2,
            "hint": "6,000 cu ft divided by 27."
          }
        ]
      }
    ]
  },
  {
    "id": "layout-grading-utilities",
    "title": "Layout, Grading & Utilities Lab",
    "introHtml": "<p>A fictional building pad needs layout checks, grade elevations, and pipe slopes verified before work proceeds.</p>",
    "taskHtml": "<p>Compute diagonals, slopes, inverts, and station distances from the given values.</p><p>Enter the computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "layout-grading-utilities.csv",
    "csv": "Decision point,Your answer\n\"CALL - Foundation 30 ft x 40 ft. Enter diagonal in feet.\",\n\"CALL - 3-4-5 check scaled by 3: enter the diagonal measurement in feet.\",\n\"CALL - Rectangle diagonals read 50.0 and 50.8 ft. Enter 1 if square or 0 if out of square.\",\n\"CALL - Swale from 110.00 ft falls 1.5% over 100 ft. Enter end elevation.\",\n\"CALL - Pipe invert drops 0.90 ft over 90 ft. Enter slope percent.\",\n\"CALL - Pipe slope 2% over 60 ft from invert 95.00. Enter ending invert.\",\n\"CALL - Ground 104.00, pipe top 100.00. Enter cover in feet.\",\n\"CALL - Station 4+50 to station 7+00. Enter distance in feet.\",\n\"CALL - PC at 10+00, curve length 320 ft. Enter PT station as feet from origin.\",\n\"CALL - Ramp rises 2 ft at 5% slope. Enter horizontal length in feet.\",\n\"CALL - Coordinates differ by 36 ft north and 48 ft east. Enter distance in feet.\",\n\"CALL - Grade rises 4% over 75 ft from 200.00. Enter end elevation.\",\n",
    "rows": [
      {
        "label": "CALL - Foundation 30 ft x 40 ft. Enter diagonal in feet.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "layout-grading-utilities_0",
            "expected": 50,
            "hint": "Square root of 900 + 1,600."
          }
        ]
      },
      {
        "label": "CALL - 3-4-5 check scaled by 3: enter the diagonal measurement in feet.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "layout-grading-utilities_1",
            "expected": 15,
            "hint": "5 x 3."
          }
        ]
      },
      {
        "label": "CALL - Rectangle diagonals read 50.0 and 50.8 ft. Enter 1 if square or 0 if out of square.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "layout-grading-utilities_2",
            "expected": 0,
            "hint": "Diagonals must be equal."
          }
        ]
      },
      {
        "label": "CALL - Swale from 110.00 ft falls 1.5% over 100 ft. Enter end elevation.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "layout-grading-utilities_3",
            "expected": 108.5,
            "hint": "Drop 1.50 ft."
          }
        ]
      },
      {
        "label": "CALL - Pipe invert drops 0.90 ft over 90 ft. Enter slope percent.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "layout-grading-utilities_4",
            "expected": 1,
            "hint": "0.90 divided by 90, times 100."
          }
        ]
      },
      {
        "label": "CALL - Pipe slope 2% over 60 ft from invert 95.00. Enter ending invert.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "layout-grading-utilities_5",
            "expected": 93.8,
            "hint": "Drop 1.20 ft."
          }
        ]
      },
      {
        "label": "CALL - Ground 104.00, pipe top 100.00. Enter cover in feet.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "layout-grading-utilities_6",
            "expected": 4,
            "hint": "104 - 100."
          }
        ]
      },
      {
        "label": "CALL - Station 4+50 to station 7+00. Enter distance in feet.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "layout-grading-utilities_7",
            "expected": 250,
            "hint": "700 - 450."
          }
        ]
      },
      {
        "label": "CALL - PC at 10+00, curve length 320 ft. Enter PT station as feet from origin.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "layout-grading-utilities_8",
            "expected": 1320,
            "hint": "1,000 + 320."
          }
        ]
      },
      {
        "label": "CALL - Ramp rises 2 ft at 5% slope. Enter horizontal length in feet.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "layout-grading-utilities_9",
            "expected": 40,
            "hint": "2 divided by 0.05."
          }
        ]
      },
      {
        "label": "CALL - Coordinates differ by 36 ft north and 48 ft east. Enter distance in feet.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "layout-grading-utilities_10",
            "expected": 60,
            "hint": "Square root of 1,296 + 2,304."
          }
        ]
      },
      {
        "label": "CALL - Grade rises 4% over 75 ft from 200.00. Enter end elevation.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "layout-grading-utilities_11",
            "expected": 203,
            "hint": "Rise 3.00 ft."
          }
        ]
      }
    ]
  }
];
