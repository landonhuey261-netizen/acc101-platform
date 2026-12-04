// cman102 — Scenario labs.
module.exports = [
  {
    "id": "document-set-decisions",
    "title": "Document Set Decisions Lab",
    "introHtml": "<p>A fictional commercial set arrives for preconstruction review. Make the document-control calls that keep pricing and building on current, complete information.</p>",
    "taskHtml": "<p>Enter the option number or computed value for each row. Check counts against the index before trusting any sheet.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "document-set-decisions.csv",
    "csv": "Decision point,Your answer\n\"CALL - Index lists 64 sheets; 60 in hand. Enter missing sheet count.\",\n\"CALL - Sheets: G3 C5 A16 S8 M6 E5 P4. Enter total sheets.\",\n\"CALL - Drawings conflict with specifications. Correct action? 1) Build cheaper 2) RFI for written answer 3) Ignore specs 4) Ask supplier\",\n\"CALL - Revision changes 5 of 50 sheets. Enter percent changed.\",\n\"CALL - Door schedule lists 18 doors; plans show 17 tags. Enter mismatch count.\",\n\"CALL - Which sheet prefix is structural? 1) A 2) S 3) M 4) E\",\n\"CALL - Before trusting a sheet, first check: 1) Paint color 2) Title block revision 3) Bid price 4) Crew size\",\n\"CALL - Submittals approved 54 of 72. Enter approved percent.\",\n\"CALL - RFI log: 50 total, 45 answered. Enter percent answered.\",\n\"CALL - Detail callout 4/A-501 means: 1) Sheet 4 2) Detail 4 on A-501 3) Room 501 4) Grid 4\",\n\"CALL - Tile rooms 100, 80, 120 sq ft. Enter total tile area.\",\n\"CALL - Superseded sheets in field sets must be: 1) Kept 2) Removed or stamped void 3) Priced 4) Ignored\",\n",
    "rows": [
      {
        "label": "CALL - Index lists 64 sheets; 60 in hand. Enter missing sheet count.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "document-set-decisions_0",
            "expected": 4,
            "hint": "Index total minus sheets in hand."
          }
        ]
      },
      {
        "label": "CALL - Sheets: G3 C5 A16 S8 M6 E5 P4. Enter total sheets.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "document-set-decisions_1",
            "expected": 47,
            "hint": "Add all discipline counts."
          }
        ]
      },
      {
        "label": "CALL - Drawings conflict with specifications. Correct action? 1) Build cheaper 2) RFI for written answer 3) Ignore specs 4) Ask supplier",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "document-set-decisions_2",
            "expected": 2,
            "hint": "Conflicts resolve by written clarification."
          }
        ]
      },
      {
        "label": "CALL - Revision changes 5 of 50 sheets. Enter percent changed.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "document-set-decisions_3",
            "expected": 10,
            "hint": "5 divided by 50 times 100."
          }
        ]
      },
      {
        "label": "CALL - Door schedule lists 18 doors; plans show 17 tags. Enter mismatch count.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "document-set-decisions_4",
            "expected": 1,
            "hint": "Schedule count minus plan count."
          }
        ]
      },
      {
        "label": "CALL - Which sheet prefix is structural? 1) A 2) S 3) M 4) E",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "document-set-decisions_5",
            "expected": 2,
            "hint": "Discipline letters: S is structural."
          }
        ]
      },
      {
        "label": "CALL - Before trusting a sheet, first check: 1) Paint color 2) Title block revision 3) Bid price 4) Crew size",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "document-set-decisions_6",
            "expected": 2,
            "hint": "Currency and identity live in the title block."
          }
        ]
      },
      {
        "label": "CALL - Submittals approved 54 of 72. Enter approved percent.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "document-set-decisions_7",
            "expected": 75,
            "hint": "54 divided by 72 times 100."
          }
        ]
      },
      {
        "label": "CALL - RFI log: 50 total, 45 answered. Enter percent answered.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "document-set-decisions_8",
            "expected": 90,
            "hint": "45 divided by 50 times 100."
          }
        ]
      },
      {
        "label": "CALL - Detail callout 4/A-501 means: 1) Sheet 4 2) Detail 4 on A-501 3) Room 501 4) Grid 4",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "document-set-decisions_9",
            "expected": 2,
            "hint": "Detail number over sheet number."
          }
        ]
      },
      {
        "label": "CALL - Tile rooms 100, 80, 120 sq ft. Enter total tile area.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "document-set-decisions_10",
            "expected": 300,
            "hint": "Add the three room areas."
          }
        ]
      },
      {
        "label": "CALL - Superseded sheets in field sets must be: 1) Kept 2) Removed or stamped void 3) Priced 4) Ignored",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "document-set-decisions_11",
            "expected": 2,
            "hint": "Currency control removes stale instructions."
          }
        ]
      }
    ]
  },
  {
    "id": "scale-conversions",
    "title": "Scale Conversions Lab",
    "introHtml": "<p>Verify scale against written dimensions, then convert measurements. Written dimensions govern; scaled values are checks only.</p>",
    "taskHtml": "<p>Use real feet = measured inches divided by scale inches per foot. Enter each computed value.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "scale-conversions.csv",
    "csv": "Decision point,Your answer\n\"CALL - Scale 1/4 in. = 1 ft; measurement 8 in. Enter real feet.\",\n\"CALL - Scale 1/8 in. = 1 ft; measurement 5 in. Enter real feet.\",\n\"CALL - Scale 3/16 in. = 1 ft; measurement 3 in. Enter real feet.\",\n\"CALL - Written 36 ft measures 4.5 in. Enter scale denominator (scale is 1/X in. per ft; enter X).\",\n\"CALL - Room measures 4 in. by 3 in. at 1/4 in./ft. Enter real area in square feet.\",\n\"CALL - Room measures 2 in. by 2 in. at 1/8 in./ft. Enter real area in square feet.\",\n\"CALL - Scale 1/2 in. = 1 ft; measurement 6 in. Enter real feet.\",\n\"CALL - Written 24 ft measures 6 in. Enter scale denominator X for 1/X in. per ft.\",\n\"CALL - Wall measures 10 in. at 1/4 in./ft. Enter real feet.\",\n\"CALL - Dimension string 7+5+8 ft. Enter overall feet the string must match.\",\n\"CALL - Room 12 ft by 9 ft from written dimensions. Enter area in square feet.\",\n\"CALL - At 1/8 in./ft, a 40 ft wall measures how many inches? Enter inches.\",\n",
    "rows": [
      {
        "label": "CALL - Scale 1/4 in. = 1 ft; measurement 8 in. Enter real feet.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "scale-conversions_0",
            "expected": 32,
            "hint": "8 divided by 0.25."
          }
        ]
      },
      {
        "label": "CALL - Scale 1/8 in. = 1 ft; measurement 5 in. Enter real feet.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "scale-conversions_1",
            "expected": 40,
            "hint": "5 divided by 0.125."
          }
        ]
      },
      {
        "label": "CALL - Scale 3/16 in. = 1 ft; measurement 3 in. Enter real feet.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "scale-conversions_2",
            "expected": 16,
            "hint": "3 divided by 0.1875."
          }
        ]
      },
      {
        "label": "CALL - Written 36 ft measures 4.5 in. Enter scale denominator (scale is 1/X in. per ft; enter X).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "scale-conversions_3",
            "expected": 8,
            "hint": "4.5/36 = 0.125 = 1/8."
          }
        ]
      },
      {
        "label": "CALL - Room measures 4 in. by 3 in. at 1/4 in./ft. Enter real area in square feet.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "scale-conversions_4",
            "expected": 192,
            "hint": "16 ft by 12 ft."
          }
        ]
      },
      {
        "label": "CALL - Room measures 2 in. by 2 in. at 1/8 in./ft. Enter real area in square feet.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "scale-conversions_5",
            "expected": 256,
            "hint": "16 ft by 16 ft."
          }
        ]
      },
      {
        "label": "CALL - Scale 1/2 in. = 1 ft; measurement 6 in. Enter real feet.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "scale-conversions_6",
            "expected": 12,
            "hint": "6 divided by 0.5."
          }
        ]
      },
      {
        "label": "CALL - Written 24 ft measures 6 in. Enter scale denominator X for 1/X in. per ft.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "scale-conversions_7",
            "expected": 4,
            "hint": "6/24 = 0.25 = 1/4."
          }
        ]
      },
      {
        "label": "CALL - Wall measures 10 in. at 1/4 in./ft. Enter real feet.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "scale-conversions_8",
            "expected": 40,
            "hint": "10 divided by 0.25."
          }
        ]
      },
      {
        "label": "CALL - Dimension string 7+5+8 ft. Enter overall feet the string must match.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "scale-conversions_9",
            "expected": 20,
            "hint": "Add the segments."
          }
        ]
      },
      {
        "label": "CALL - Room 12 ft by 9 ft from written dimensions. Enter area in square feet.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "scale-conversions_10",
            "expected": 108,
            "hint": "Length times width."
          }
        ]
      },
      {
        "label": "CALL - At 1/8 in./ft, a 40 ft wall measures how many inches? Enter inches.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "scale-conversions_11",
            "expected": 5,
            "hint": "40 times 0.125."
          }
        ]
      }
    ]
  },
  {
    "id": "takeoff-from-plans-workpaper",
    "title": "Takeoff from Plans Workpaper Lab",
    "introHtml": "<p>Measure a fictional plan set: walls, footings, steel, code loads, and submittal timing. State waste only where the row asks for it.</p>",
    "taskHtml": "<p>Compute each quantity step by step and enter the numeric result.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "takeoff-from-plans-workpaper.csv",
    "csv": "Decision point,Your answer\n\"CALL - Wall 44 ft by 10 ft, openings 40 sq ft. Enter net wall area.\",\n\"CALL - Footings: 6 count at 2 CY each. Enter total CY.\",\n\"CALL - Beam W16x36, 20 ft, 3 count. Enter total weight in pounds.\",\n\"CALL - Floor 1,800 sq ft at 20 sq ft/person. Enter occupant load.\",\n\"CALL - Exit width: 120 occupants at 0.2 in. each. Enter inches.\",\n\"CALL - Waste pipe fall 1/4 in./ft over 36 ft. Enter fall in inches.\",\n\"CALL - Net flooring 600 sq ft, waste 10%. Enter order area.\",\n\"CALL - Paint 1,750 sq ft at 350 sq ft/gal, one coat. Enter gallons.\",\n\"CALL - Install Week 22; lead chain 8 weeks. Enter latest start week.\",\n\"CALL - RFI sent Day 12, target 7 days, answered Day 23. Enter days late.\",\n\"CALL - Studs 16 in. OC over 40 ft. Enter stud count with ends.\",\n\"CALL - Slab 30x20x0.5 ft. Enter cubic yards rounded to nearest whole yard.\",\n",
    "rows": [
      {
        "label": "CALL - Wall 44 ft by 10 ft, openings 40 sq ft. Enter net wall area.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-from-plans-workpaper_0",
            "expected": 400,
            "hint": "440 minus 40."
          }
        ]
      },
      {
        "label": "CALL - Footings: 6 count at 2 CY each. Enter total CY.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-from-plans-workpaper_1",
            "expected": 12,
            "hint": "Schedule volume times count."
          }
        ]
      },
      {
        "label": "CALL - Beam W16x36, 20 ft, 3 count. Enter total weight in pounds.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-from-plans-workpaper_2",
            "expected": 2160,
            "hint": "36 times 20 times 3."
          }
        ]
      },
      {
        "label": "CALL - Floor 1,800 sq ft at 20 sq ft/person. Enter occupant load.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-from-plans-workpaper_3",
            "expected": 90,
            "hint": "Area divided by factor."
          }
        ]
      },
      {
        "label": "CALL - Exit width: 120 occupants at 0.2 in. each. Enter inches.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-from-plans-workpaper_4",
            "expected": 24,
            "hint": "Load times width factor."
          }
        ]
      },
      {
        "label": "CALL - Waste pipe fall 1/4 in./ft over 36 ft. Enter fall in inches.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-from-plans-workpaper_5",
            "expected": 9,
            "hint": "36 times 0.25."
          }
        ]
      },
      {
        "label": "CALL - Net flooring 600 sq ft, waste 10%. Enter order area.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-from-plans-workpaper_6",
            "expected": 660,
            "hint": "600 times 1.10."
          }
        ]
      },
      {
        "label": "CALL - Paint 1,750 sq ft at 350 sq ft/gal, one coat. Enter gallons.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-from-plans-workpaper_7",
            "expected": 5,
            "hint": "Area divided by coverage."
          }
        ]
      },
      {
        "label": "CALL - Install Week 22; lead chain 8 weeks. Enter latest start week.",
        "cells": [
          ""
        ],
          "inputs": [
          {
            "col": 1,
            "key": "takeoff-from-plans-workpaper_8",
            "expected": 14,
            "hint": "Install week minus lead chain."
          }
        ]
      },
      {
        "label": "CALL - RFI sent Day 12, target 7 days, answered Day 23. Enter days late.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-from-plans-workpaper_9",
            "expected": 4,
            "hint": "Target Day 19; 23 minus 19."
          }
        ]
      },
      {
        "label": "CALL - Studs 16 in. OC over 40 ft. Enter stud count with ends.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-from-plans-workpaper_10",
            "expected": 31,
            "hint": "30 spaces plus one."
          }
        ]
      },
      {
        "label": "CALL - Slab 30x20x0.5 ft. Enter cubic yards rounded to nearest whole yard.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-from-plans-workpaper_11",
            "expected": 11,
            "hint": "300 cubic feet / 27 = 11.1, nearest whole 11."
          }
        ]
      }
    ]
  }
];
