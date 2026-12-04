// cman104 — Scenario labs.
module.exports = [
  {
    "id": "concrete-quantity-strength",
    "title": "Concrete Quantity & Strength Lab",
    "introHtml": "<p>A fictional patio and footing pour needs quantities ordered and test results judged. Work each call from the numbers given.</p>",
    "taskHtml": "<p>Compute each value from the stated dimensions, ratios, and test data. Show units in your workpaper; enter the number only.</p><p>Enter the computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "concrete-quantity-strength.csv",
    "csv": "Decision point,Your answer\n\"CALL - Slab 20 ft x 15 ft x 4 in. thick. Enter concrete volume in cubic yards, rounded to one decimal.\",\n\"CALL - The 3.7 CY slab order adds 10% waste. Enter order quantity in CY, rounded to one decimal.\",\n\"CALL - Mix water 270 lb, cement 540 lb. Enter the water-cement ratio.\",\n\"CALL - Cylinder area 28.27 sq in. fails at 127,215 lb. Enter strength in psi.\",\n\"CALL - Specified strength 4,000 psi; breaks 4,200 and 4,400 psi. Enter the average in psi.\",\n\"CALL - Footing 4 ft x 4 ft x 1.5 ft. Enter volume in cubic yards, rounded to two decimals.\",\n\"CALL - Wall 60 ft x 8 ft x 8 in. Enter volume in CY, rounded to one decimal.\",\n\"CALL - Slump specified 3 to 5 in.; load tests 6 in. Enter 1 to accept or 0 to hold/reject.\",\n\"CALL - Pour needs 27 CY; trucks carry 9 CY. Enter truckloads required.\",\n\"CALL - 28-day break 4,600 psi vs specified 4,000 psi. Enter percent above specification.\",\n\"CALL - Cylinder 4 in. diameter, area 12.57 sq in., fails at 62,850 lb. Enter strength in psi.\",\n\"CALL - Batch uses 600 lb cement at w/c 0.45. Enter design water in pounds.\",\n",
    "rows": [
      {
        "label": "CALL - Slab 20 ft x 15 ft x 4 in. thick. Enter concrete volume in cubic yards, rounded to one decimal.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "concrete-quantity-strength_0",
            "expected": 3.7,
            "hint": "20 x 15 x (4/12) = 100 cu ft; divide by 27."
          }
        ]
      },
      {
        "label": "CALL - The 3.7 CY slab order adds 10% waste. Enter order quantity in CY, rounded to one decimal.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "concrete-quantity-strength_1",
            "expected": 4.1,
            "hint": "3.7 x 1.10 = 4.07, about 4.1 CY."
          }
        ]
      },
      {
        "label": "CALL - Mix water 270 lb, cement 540 lb. Enter the water-cement ratio.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "concrete-quantity-strength_2",
            "expected": 0.5,
            "hint": "Water divided by cement."
          }
        ]
      },
      {
        "label": "CALL - Cylinder area 28.27 sq in. fails at 127,215 lb. Enter strength in psi.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "concrete-quantity-strength_3",
            "expected": 4500,
            "hint": "Load divided by area."
          }
        ]
      },
      {
        "label": "CALL - Specified strength 4,000 psi; breaks 4,200 and 4,400 psi. Enter the average in psi.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "concrete-quantity-strength_4",
            "expected": 4300,
            "hint": "Add the breaks and divide by 2."
          }
        ]
      },
      {
        "label": "CALL - Footing 4 ft x 4 ft x 1.5 ft. Enter volume in cubic yards, rounded to two decimals.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "concrete-quantity-strength_5",
            "expected": 0.89,
            "hint": "4 x 4 x 1.5 = 24 cu ft; divide by 27."
          }
        ]
      },
      {
        "label": "CALL - Wall 60 ft x 8 ft x 8 in. Enter volume in CY, rounded to one decimal.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "concrete-quantity-strength_6",
            "expected": 11.9,
            "hint": "60 x 8 x (8/12) = 320 cu ft; divide by 27."
          }
        ]
      },
      {
        "label": "CALL - Slump specified 3 to 5 in.; load tests 6 in. Enter 1 to accept or 0 to hold/reject.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "concrete-quantity-strength_7",
            "expected": 0,
            "hint": "6 in. is outside the specified range."
          }
        ]
      },
      {
        "label": "CALL - Pour needs 27 CY; trucks carry 9 CY. Enter truckloads required.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "concrete-quantity-strength_8",
            "expected": 3,
            "hint": "27 divided by 9."
          }
        ]
      },
      {
        "label": "CALL - 28-day break 4,600 psi vs specified 4,000 psi. Enter percent above specification.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "concrete-quantity-strength_9",
            "expected": 15,
            "hint": "Excess 600 divided by 4,000, times 100."
          }
        ]
      },
      {
        "label": "CALL - Cylinder 4 in. diameter, area 12.57 sq in., fails at 62,850 lb. Enter strength in psi.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "concrete-quantity-strength_10",
            "expected": 5000,
            "hint": "Load divided by area."
          }
        ]
      },
      {
        "label": "CALL - Batch uses 600 lb cement at w/c 0.45. Enter design water in pounds.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "concrete-quantity-strength_11",
            "expected": 270,
            "hint": "0.45 x 600."
          }
        ]
      }
    ]
  },
  {
    "id": "masonry-wood-asphalt-quantities",
    "title": "Masonry, Wood & Asphalt Quantities Lab",
    "introHtml": "<p>A fictional site package includes a block wall, a lumber order, and a small parking lot. Compute each material call.</p>",
    "taskHtml": "<p>Use 1.125 blocks per square foot, board-foot math, and 145 lb per cubic foot for asphalt unless stated otherwise.</p><p>Enter the computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "masonry-wood-asphalt-quantities.csv",
    "csv": "Decision point,Your answer\n\"CALL - Block wall 40 ft x 10 ft, no openings. Enter blocks needed at 1.125 per sq ft.\",\n\"CALL - Add 5% waste to 450 blocks. Enter order quantity, rounded up.\",\n\"CALL - Pallets hold 90 blocks. Enter pallets for 473 blocks, rounded up.\",\n\"CALL - Board feet in one 2x8x10 ft board. Enter board feet.\",\n\"CALL - Order: 30 boards of 2x6x12 ft. Enter total board feet.\",\n\"CALL - Lumber at $1.50 per board foot for 360 board feet. Enter cost in dollars.\",\n\"CALL - Sheathing 24 ft x 10 ft wall with 4x8 ft panels. Enter panels before waste, rounded up.\",\n\"CALL - Asphalt lot 80 ft x 40 ft at 3 in. Enter cubic feet.\",\n\"CALL - Convert 800 cu ft at 145 lb/cu ft to tons, rounded to one decimal.\",\n\"CALL - Field density 137.75 vs lab 145 lb/cu ft. Enter percent compaction.\",\n\"CALL - Wall 50 ft x 8 ft with a 3 ft x 7 ft door. Enter net area in sq ft.\",\n\"CALL - Trucks carry 20 tons; job needs 58 tons. Enter truckloads, rounded up.\",\n",
    "rows": [
      {
        "label": "CALL - Block wall 40 ft x 10 ft, no openings. Enter blocks needed at 1.125 per sq ft.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "masonry-wood-asphalt-quantities_0",
            "expected": 450,
            "hint": "Area 400 sq ft times 1.125."
          }
        ]
      },
      {
        "label": "CALL - Add 5% waste to 450 blocks. Enter order quantity, rounded up.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "masonry-wood-asphalt-quantities_1",
            "expected": 473,
            "hint": "450 x 1.05 = 472.5, round up."
          }
        ]
      },
      {
        "label": "CALL - Pallets hold 90 blocks. Enter pallets for 473 blocks, rounded up.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "masonry-wood-asphalt-quantities_2",
            "expected": 6,
            "hint": "473 divided by 90 = 5.26, round up."
          }
        ]
      },
      {
        "label": "CALL - Board feet in one 2x8x10 ft board. Enter board feet.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "masonry-wood-asphalt-quantities_3",
            "expected": 13.33,
            "hint": "2 x 8 x 10 divided by 12."
          }
        ]
      },
      {
        "label": "CALL - Order: 30 boards of 2x6x12 ft. Enter total board feet.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "masonry-wood-asphalt-quantities_4",
            "expected": 360,
            "hint": "Each board is 12 board feet; times 30."
          }
        ]
      },
      {
        "label": "CALL - Lumber at $1.50 per board foot for 360 board feet. Enter cost in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "masonry-wood-asphalt-quantities_5",
            "expected": 540,
            "hint": "360 x 1.50."
          }
        ]
      },
      {
        "label": "CALL - Sheathing 24 ft x 10 ft wall with 4x8 ft panels. Enter panels before waste, rounded up.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "masonry-wood-asphalt-quantities_6",
            "expected": 8,
            "hint": "240 divided by 32 = 7.5, round up."
          }
        ]
      },
      {
        "label": "CALL - Asphalt lot 80 ft x 40 ft at 3 in. Enter cubic feet.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "masonry-wood-asphalt-quantities_7",
            "expected": 800,
            "hint": "80 x 40 x 0.25."
          }
        ]
      },
      {
        "label": "CALL - Convert 800 cu ft at 145 lb/cu ft to tons, rounded to one decimal.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "masonry-wood-asphalt-quantities_8",
            "expected": 58,
            "hint": "800 x 145 = 116,000 lb; divide by 2,000."
          }
        ]
      },
      {
        "label": "CALL - Field density 137.75 vs lab 145 lb/cu ft. Enter percent compaction.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "masonry-wood-asphalt-quantities_9",
            "expected": 95,
            "hint": "137.75 divided by 145, times 100."
          }
        ]
      },
      {
        "label": "CALL - Wall 50 ft x 8 ft with a 3 ft x 7 ft door. Enter net area in sq ft.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "masonry-wood-asphalt-quantities_10",
            "expected": 379,
            "hint": "400 minus 21."
          }
        ]
      },
      {
        "label": "CALL - Trucks carry 20 tons; job needs 58 tons. Enter truckloads, rounded up.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "masonry-wood-asphalt-quantities_11",
            "expected": 3,
            "hint": "58 divided by 20 = 2.9, round up."
          }
        ]
      }
    ]
  },
  {
    "id": "soils-foundations-workpaper",
    "title": "Soils & Foundations Workpaper Lab",
    "introHtml": "<p>A fictional foundation package needs compaction checks and footing sizing from geotechnical values.</p>",
    "taskHtml": "<p>Compute percent compaction, soil pressures, and footing sizes from the given loads and allowable pressures.</p><p>Enter the computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "soils-foundations-workpaper.csv",
    "csv": "Decision point,Your answer\n\"CALL - Field dry density 118.75, lab maximum 125 lb/cu ft. Enter percent compaction.\",\n\"CALL - Wet density 132 lb/cu ft at 10% moisture. Enter dry density.\",\n\"CALL - Column 75,000 lb on 3,000 psf soil. Enter required footing area in sq ft.\",\n\"CALL - Footing 5 ft x 5 ft carries 75,000 lb. Enter soil pressure in psf.\",\n\"CALL - Wall load 2,000 lb/ft on 2,000 psf soil. Enter footing width in feet.\",\n\"CALL - Liquid limit 50, plastic limit 22. Enter plasticity index.\",\n\"CALL - Wet sample 144 lb, dry 120 lb. Enter moisture content percent.\",\n\"CALL - Strip footing 80 ft x 2 ft x 1 ft. Enter CY, rounded to two decimals.\",\n\"CALL - Piles rated 90,000 lb; load 450,000 lb. Enter piles required.\",\n\"CALL - Pile cap 8 ft x 8 ft x 2 ft. Enter CY, rounded to two decimals.\",\n\"CALL - Specification requires 95% compaction; test gives 93%. Enter 1 for pass or 0 for fail.\",\n\"CALL - Column 120,000 lb on 4,000 psf soil. Enter footing area in sq ft.\",\n",
    "rows": [
      {
        "label": "CALL - Field dry density 118.75, lab maximum 125 lb/cu ft. Enter percent compaction.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "soils-foundations-workpaper_0",
            "expected": 95,
            "hint": "118.75 divided by 125, times 100."
          }
        ]
      },
      {
        "label": "CALL - Wet density 132 lb/cu ft at 10% moisture. Enter dry density.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "soils-foundations-workpaper_1",
            "expected": 120,
            "hint": "132 divided by 1.10."
          }
        ]
      },
      {
        "label": "CALL - Column 75,000 lb on 3,000 psf soil. Enter required footing area in sq ft.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "soils-foundations-workpaper_2",
            "expected": 25,
            "hint": "Load divided by allowable pressure."
          }
        ]
      },
      {
        "label": "CALL - Footing 5 ft x 5 ft carries 75,000 lb. Enter soil pressure in psf.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "soils-foundations-workpaper_3",
            "expected": 3000,
            "hint": "75,000 divided by 25."
          }
        ]
      },
      {
        "label": "CALL - Wall load 2,000 lb/ft on 2,000 psf soil. Enter footing width in feet.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "soils-foundations-workpaper_4",
            "expected": 1,
            "hint": "2,000 divided by 2,000."
          }
        ]
      },
      {
        "label": "CALL - Liquid limit 50, plastic limit 22. Enter plasticity index.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "soils-foundations-workpaper_5",
            "expected": 28,
            "hint": "50 minus 22."
          }
        ]
      },
      {
        "label": "CALL - Wet sample 144 lb, dry 120 lb. Enter moisture content percent.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "soils-foundations-workpaper_6",
            "expected": 20,
            "hint": "Water 24 divided by 120, times 100."
          }
        ]
      },
      {
        "label": "CALL - Strip footing 80 ft x 2 ft x 1 ft. Enter CY, rounded to two decimals.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "soils-foundations-workpaper_7",
            "expected": 5.93,
            "hint": "160 cu ft divided by 27."
          }
        ]
      },
      {
        "label": "CALL - Piles rated 90,000 lb; load 450,000 lb. Enter piles required.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "soils-foundations-workpaper_8",
            "expected": 5,
            "hint": "450,000 divided by 90,000."
          }
        ]
      },
      {
        "label": "CALL - Pile cap 8 ft x 8 ft x 2 ft. Enter CY, rounded to two decimals.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "soils-foundations-workpaper_9",
            "expected": 4.74,
            "hint": "128 cu ft divided by 27."
          }
        ]
      },
      {
        "label": "CALL - Specification requires 95% compaction; test gives 93%. Enter 1 for pass or 0 for fail.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "soils-foundations-workpaper_10",
            "expected": 0,
            "hint": "93% is below the 95% requirement."
          }
        ]
      },
      {
        "label": "CALL - Column 120,000 lb on 4,000 psf soil. Enter footing area in sq ft.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "soils-foundations-workpaper_11",
            "expected": 30,
            "hint": "120,000 divided by 4,000."
          }
        ]
      }
    ]
  }
];
