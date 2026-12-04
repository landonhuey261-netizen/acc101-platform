// cman101 — Scenario labs.
module.exports = [
  {
    "id": "delivery-method-matching",
    "title": "Delivery Method Matching Lab",
    "introHtml": "<p>Four fictional owners need help choosing how to design and build. Match each situation to the delivery method that fits best.</p>",
    "taskHtml": "<p>Read each fictional situation and enter the number of the best-fit delivery method from the options printed in every row.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "delivery-method-matching.csv",
    "csv": "Decision point,Your answer\n\"CALL - A school district has complete drawings and must award to the lowest responsive bidder. Options: 1) Design-Bid-Build 2) Design-Build 3) CMAR 4) IPD\",\n\"CALL - A warehouse developer needs the fastest opening and can state performance requirements. Options: 1) Design-Bid-Build 2) Design-Build 3) CMAR 4) IPD\",\n\"CALL - A hospital owner wants builder cost advice during design plus a price ceiling before construction. Options: 1) Design-Bid-Build 2) Design-Build 3) CMAR 4) IPD\",\n\"CALL - Experienced partners agree to one shared contract with shared risk and reward. Options: 1) Design-Bid-Build 2) Design-Build 3) CMAR 4) IPD\",\n\"CALL - Design and construction must overlap so foundations start before interior details finish. Options: 1) Design-Bid-Build 2) Design-Build 3) CMAR 4) IPD\",\n\"CALL - The owner wants open-book pricing and the CM to hold subcontracts after a GMP is set. Options: 1) Design-Bid-Build 2) Design-Build 3) CMAR 4) IPD\",\n\"CALL - Bidding waits for finished documents so every contractor prices identical scope. Options: 1) Design-Bid-Build 2) Design-Build 3) CMAR 4) IPD\",\n\"CALL - The owner wants a single point of responsibility for design errors and construction defects. Options: 1) Design-Bid-Build 2) Design-Build 3) CMAR 4) IPD\",\n\"CALL - Decisions are made by the whole team for project outcomes, not contract defense. Options: 1) Design-Bid-Build 2) Design-Build 3) CMAR 4) IPD\",\n\"CALL - The builder joins last, after design is complete and bids are taken. Options: 1) Design-Bid-Build 2) Design-Build 3) CMAR 4) IPD\",\n\"CALL - The CM reviews constructability during design, then guarantees a maximum price. Options: 1) Design-Bid-Build 2) Design-Build 3) CMAR 4) IPD\",\n\"CALL - The designer works for the builder's team under one owner contract. Options: 1) Design-Bid-Build 2) Design-Build 3) CMAR 4) IPD\",\n",
    "rows": [
      {
        "label": "CALL - A school district has complete drawings and must award to the lowest responsive bidder. Options: 1) Design-Bid-Build 2) Design-Build 3) CMAR 4) IPD",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "delivery-method-matching_0",
            "expected": 1,
            "hint": "Complete documents plus low-bid award define the traditional sequential method."
          }
        ]
      },
      {
        "label": "CALL - A warehouse developer needs the fastest opening and can state performance requirements. Options: 1) Design-Bid-Build 2) Design-Build 3) CMAR 4) IPD",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "delivery-method-matching_1",
            "expected": 2,
            "hint": "Speed through overlap with a performance brief points to one design-build team."
          }
        ]
      },
      {
        "label": "CALL - A hospital owner wants builder cost advice during design plus a price ceiling before construction. Options: 1) Design-Bid-Build 2) Design-Build 3) CMAR 4) IPD",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "delivery-method-matching_2",
            "expected": 3,
            "hint": "Early advice plus a GMP ceiling is the CMAR pattern."
          }
        ]
      },
      {
        "label": "CALL - Experienced partners agree to one shared contract with shared risk and reward. Options: 1) Design-Bid-Build 2) Design-Build 3) CMAR 4) IPD",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "delivery-method-matching_3",
            "expected": 4,
            "hint": "One multi-party agreement with shared outcomes defines IPD."
          }
        ]
      },
      {
        "label": "CALL - Design and construction must overlap so foundations start before interior details finish. Options: 1) Design-Bid-Build 2) Design-Build 3) CMAR 4) IPD",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "delivery-method-matching_4",
            "expected": 2,
            "hint": "Overlapping packages under one team is design-build's schedule advantage."
          }
        ]
      },
      {
        "label": "CALL - The owner wants open-book pricing and the CM to hold subcontracts after a GMP is set. Options: 1) Design-Bid-Build 2) Design-Build 3) CMAR 4) IPD",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "delivery-method-matching_5",
            "expected": 3,
            "hint": "After the GMP, the CM at risk holds subcontracts and carries overage risk."
          }
        ]
      },
      {
        "label": "CALL - Bidding waits for finished documents so every contractor prices identical scope. Options: 1) Design-Bid-Build 2) Design-Build 3) CMAR 4) IPD",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "delivery-method-matching_6",
            "expected": 1,
            "hint": "Sequential design, bid, build gives true apples-to-apples bid competition."
          }
        ]
      },
      {
        "label": "CALL - The owner wants a single point of responsibility for design errors and construction defects. Options: 1) Design-Bid-Build 2) Design-Build 3) CMAR 4) IPD",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "delivery-method-matching_7",
            "expected": 2,
            "hint": "One contract for design and construction creates single-point responsibility."
          }
        ]
      },
      {
        "label": "CALL - Decisions are made by the whole team for project outcomes, not contract defense. Options: 1) Design-Bid-Build 2) Design-Build 3) CMAR 4) IPD",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "delivery-method-matching_8",
            "expected": 4,
            "hint": "Team-first decision making under shared risk is IPD."
          }
        ]
      },
      {
        "label": "CALL - The builder joins last, after design is complete and bids are taken. Options: 1) Design-Bid-Build 2) Design-Build 3) CMAR 4) IPD",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "delivery-method-matching_9",
            "expected": 1,
            "hint": "Latest builder involvement is the traditional sequential method."
          }
        ]
      },
      {
        "label": "CALL - The CM reviews constructability during design, then guarantees a maximum price. Options: 1) Design-Bid-Build 2) Design-Build 3) CMAR 4) IPD",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "delivery-method-matching_10",
            "expected": 3,
            "hint": "Constructability advice followed by a GMP is CMAR."
          }
        ]
      },
      {
        "label": "CALL - The designer works for the builder's team under one owner contract. Options: 1) Design-Bid-Build 2) Design-Build 3) CMAR 4) IPD",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "delivery-method-matching_11",
            "expected": 2,
            "hint": "Designer inside the builder's team under one contract is design-build."
          }
        ]
      }
    ]
  },
  {
    "id": "takeoff-quantities-basics",
    "title": "Takeoff Quantities Basics Lab",
    "introHtml": "<p>A fictional small project needs order quantities. Compute each value exactly as described; waste and rounding are stated in the row when they apply.</p>",
    "taskHtml": "<p>Work each computation step by step and enter the numeric result. Keep units straight: cubic feet divide by 27, square feet divide by 100 for roofing squares.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "takeoff-quantities-basics.csv",
    "csv": "Decision point,Your answer\n\"CALL - Slab 18 ft by 15 ft by 0.5 ft thick. Enter exact concrete in cubic yards.\",\n\"CALL - One board 2 in. by 8 in. by 12 ft. Enter board feet.\",\n\"CALL - Wall 30 ft by 10 ft with one 3 ft by 7 ft door. Enter net wall area in square feet.\",\n\"CALL - Roof area 2,600 square feet. Enter roofing squares before waste.\",\n\"CALL - Paint covers 350 sq ft per gallon; area 1,050 sq ft; two coats. Enter gallons.\",\n\"CALL - Studs 16 in. on center along 32 ft. Enter stud count including both ends.\",\n\"CALL - Flooring net 400 sq ft, waste 10%, boxes cover 20 sq ft. Enter boxes to order.\",\n\"CALL - Column load 60,000 lb; allowable bearing 2,000 psf. Enter minimum footing area in square feet.\",\n\"CALL - Footing 3 ft wide carries 6,000 lb per linear foot. Enter soil pressure in psf.\",\n\"CALL - Budget: labor 45,000, materials 60,000, equipment 10,000, general conditions 5,000. Enter total dollars.\",\n\"CALL - Subcontracts 720,000 of a 900,000 project. Enter subcontract percent.\",\n\"CALL - Planned 50 workdays; delays add 5 days with no overlap. Enter new duration in workdays.\",\n",
    "rows": [
      {
        "label": "CALL - Slab 18 ft by 15 ft by 0.5 ft thick. Enter exact concrete in cubic yards.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-quantities-basics_0",
            "expected": 5,
            "hint": "Volume is 135 cubic feet; divide by 27."
          }
        ]
      },
      {
        "label": "CALL - One board 2 in. by 8 in. by 12 ft. Enter board feet.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-quantities-basics_1",
            "expected": 16,
            "hint": "Use thickness times width times length divided by 12."
          }
        ]
      },
      {
        "label": "CALL - Wall 30 ft by 10 ft with one 3 ft by 7 ft door. Enter net wall area in square feet.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-quantities-basics_2",
            "expected": 279,
            "hint": "Gross 300 minus door 21."
          }
        ]
      },
      {
        "label": "CALL - Roof area 2,600 square feet. Enter roofing squares before waste.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-quantities-basics_3",
            "expected": 26,
            "hint": "One square is 100 square feet."
          }
        ]
      },
      {
        "label": "CALL - Paint covers 350 sq ft per gallon; area 1,050 sq ft; two coats. Enter gallons.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-quantities-basics_4",
            "expected": 6,
            "hint": "Three gallons per coat, times two coats."
          }
        ]
      },
      {
        "label": "CALL - Studs 16 in. on center along 32 ft. Enter stud count including both ends.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-quantities-basics_5",
            "expected": 25,
            "hint": "24 spaces plus one end stud."
          }
        ]
      },
      {
        "label": "CALL - Flooring net 400 sq ft, waste 10%, boxes cover 20 sq ft. Enter boxes to order.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-quantities-basics_6",
            "expected": 22,
            "hint": "Order area 440 divided by 20."
          }
        ]
      },
      {
        "label": "CALL - Column load 60,000 lb; allowable bearing 2,000 psf. Enter minimum footing area in square feet.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-quantities-basics_7",
            "expected": 30,
            "hint": "Load divided by allowable pressure."
          }
        ]
      },
      {
        "label": "CALL - Footing 3 ft wide carries 6,000 lb per linear foot. Enter soil pressure in psf.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-quantities-basics_8",
            "expected": 2000,
            "hint": "Load per foot divided by footing width."
          }
        ]
      },
      {
        "label": "CALL - Budget: labor 45,000, materials 60,000, equipment 10,000, general conditions 5,000. Enter total dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-quantities-basics_9",
            "expected": 120000,
            "hint": "Add all four categories."
          }
        ]
      },
      {
        "label": "CALL - Subcontracts 720,000 of a 900,000 project. Enter subcontract percent.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-quantities-basics_10",
            "expected": 80,
            "hint": "720,000 divided by 900,000 times 100."
          }
        ]
      },
      {
        "label": "CALL - Planned 50 workdays; delays add 5 days with no overlap. Enter new duration in workdays.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "takeoff-quantities-basics_11",
            "expected": 55,
            "hint": "Add lost days to planned duration."
          }
        ]
      }
    ]
  },
  {
    "id": "project-setup-decisions",
    "title": "Project Setup Decisions Lab",
    "introHtml": "<p>A fictional clinic addition is mobilizing. Make the setup, layout, permit, and communication calls a manager must get right in the first weeks.</p>",
    "taskHtml": "<p>Enter the option number or computed value for each row. Layout rows use the 3-4-5 triangle and diagonal checks from Module 7.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "project-setup-decisions.csv",
    "csv": "Decision point,Your answer\n\"CALL - Layout marks are 6 ft and 8 ft. Enter the diagonal in feet that confirms a right angle.\",\n\"CALL - Footprint 30 ft by 40 ft. Enter the diagonal in feet both diagonals should measure.\",\n\"CALL - Silt fence 200 ft at $4 per foot. Enter installed cost in dollars.\",\n\"CALL - Which comes first in the permit path? 1) Permit issuance 2) Plan review 3) Certificate of occupancy 4) Final inspection\",\n\"CALL - Review 10 days, corrections 5 days, re-review 5 days. Enter total business days to issuance.\",\n\"CALL - A duct conflicts with a beam on the drawings. Correct channel? 1) RFI 2) Submittal 3) Daily log only 4) Hallway promise\",\n\"CALL - Delay discovered Day 8; notice window 7 days. Enter the deadline day number.\",\n\"CALL - RFI log: 40 total, 34 answered. Enter percent answered.\",\n\"CALL - Inspection fails; corrections 2 days, re-inspection 1 day. Enter days covering work is delayed.\",\n\"CALL - Equipment lead time 20 weeks; needed week 28. Enter latest order week.\",\n\"CALL - Meeting closes 9 of 12 action items on time. Enter on-time percent.\",\n\"CALL - Before covering inspected framing, the work must be: 1) Painted 2) Approved by inspection 3) Photographed only 4) Paid for\",\n",
    "rows": [
      {
        "label": "CALL - Layout marks are 6 ft and 8 ft. Enter the diagonal in feet that confirms a right angle.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "project-setup-decisions_0",
            "expected": 10,
            "hint": "Scale 3-4-5 by two."
          }
        ]
      },
      {
        "label": "CALL - Footprint 30 ft by 40 ft. Enter the diagonal in feet both diagonals should measure.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "project-setup-decisions_1",
            "expected": 50,
            "hint": "Square root of 900 plus 1600."
          }
        ]
      },
      {
        "label": "CALL - Silt fence 200 ft at $4 per foot. Enter installed cost in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "project-setup-decisions_2",
            "expected": 800,
            "hint": "Multiply length by unit price."
          }
        ]
      },
      {
        "label": "CALL - Which comes first in the permit path? 1) Permit issuance 2) Plan review 3) Certificate of occupancy 4) Final inspection",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "project-setup-decisions_3",
            "expected": 2,
            "hint": "Review precedes issuance; inspections and occupancy follow."
          }
        ]
      },
      {
        "label": "CALL - Review 10 days, corrections 5 days, re-review 5 days. Enter total business days to issuance.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "project-setup-decisions_4",
            "expected": 20,
            "hint": "Add the three review-cycle segments."
          }
        ]
      },
      {
        "label": "CALL - A duct conflicts with a beam on the drawings. Correct channel? 1) RFI 2) Submittal 3) Daily log only 4) Hallway promise",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "project-setup-decisions_5",
            "expected": 1,
            "hint": "Document conflicts go to the designer by RFI."
          }
        ]
      },
      {
        "label": "CALL - Delay discovered Day 8; notice window 7 days. Enter the deadline day number.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "project-setup-decisions_6",
            "expected": 15,
            "hint": "Discovery day plus the notice window."
          }
        ]
      },
      {
        "label": "CALL - RFI log: 40 total, 34 answered. Enter percent answered.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "project-setup-decisions_7",
            "expected": 85,
            "hint": "34 divided by 40 times 100."
          }
        ]
      },
      {
        "label": "CALL - Inspection fails; corrections 2 days, re-inspection 1 day. Enter days covering work is delayed.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "project-setup-decisions_8",
            "expected": 3,
            "hint": "Corrections plus re-inspection must finish before covering."
          }
        ]
      },
      {
        "label": "CALL - Equipment lead time 20 weeks; needed week 28. Enter latest order week.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "project-setup-decisions_9",
            "expected": 8,
            "hint": "Need week minus lead time."
          }
        ]
      },
      {
        "label": "CALL - Meeting closes 9 of 12 action items on time. Enter on-time percent.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "project-setup-decisions_10",
            "expected": 75,
            "hint": "9 divided by 12 times 100."
          }
        ]
      },
      {
        "label": "CALL - Before covering inspected framing, the work must be: 1) Painted 2) Approved by inspection 3) Photographed only 4) Paid for",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "project-setup-decisions_11",
            "expected": 2,
            "hint": "Inspected work stays visible until approved."
          }
        ]
      }
    ]
  }
];
