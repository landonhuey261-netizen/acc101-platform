// cman110 — Scenario labs.
module.exports = [
  {
    "id": "submittal-rfi-log-decisions",
    "title": "Submittal & RFI Log Decisions Lab",
    "introHtml": "<p>A fictional project team is working through its submittal and RFI logs. Make the correct call for each log item.</p>",
    "taskHtml": "<p>Read each fictional log item and enter the number of the best action from the options printed in the row.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "submittal-rfi-log-decisions.csv",
    "csv": "Decision point,Your answer\n\"CALL - A pump submittal matches the specification and the reviewer approves it without notes. Log status? 1) Approved 2) Revise and resubmit 3) Rejected 4) RFI required\",\n\"CALL - A shop drawing omits required dimensions. Best reviewer action? 1) Approve 2) Approve as noted 3) Revise and resubmit 4) Ignore\",\n\"CALL - Drawings and specifications conflict at a doorway. Correct tool? 1) Submittal 2) RFI 3) Change order 4) Daily report\",\n\"CALL - An RFI answer clarifies the detail with no cost or time change. Next step? 1) Build per the clarification and log it 2) Bill extra work 3) Stop the job 4) Issue a claim\",\n\"CALL - A submittal is approved as noted. The contractor must: 1) Ignore the notes 2) Follow the notes and proceed 3) Resubmit from scratch 4) Order different material\",\n\"CALL - Material has a 10-week lead time and installation is in 9 weeks. Approval is still pending. Best call? 1) Wait quietly 2) Escalate the approval immediately 3) Order unapproved material 4) Cancel the item\",\n\"CALL - A subcontractor wants to order steel before shop-drawing approval. Correct call? 1) Allow it 2) Require approval first 3) Approve verbally 4) Skip the submittal\",\n\"CALL - An RFI asks a vague question with no drawing reference. Best response? 1) Guess the answer 2) Return it for a specific referenced question 3) Approve extra work 4) Close it silently\",\n\"CALL - A daily report is missing for three days last week. Correct action? 1) Backdate invented entries 2) Reconstruct honestly from records and note the gap 3) Leave it blank forever 4) Delete the log\",\n\"CALL - A submittal review has taken twice the contract review time. Best call? 1) Escalate with schedule impact stated 2) Order anyway 3) Stop all work 4) Remove the item from the log\",\n\"CALL - Two drawing revisions are on site. The crew should build from: 1) The older revision 2) Either one 3) The current revision 4) The subcontractor's copy\",\n\"CALL - An RFI answer requires work beyond the contract scope. Correct next step? 1) Proceed and bill later 2) Follow the change process for authorization 3) Ignore the answer 4) Treat the RFI as a change order\",\n",
    "rows": [
      {
        "label": "CALL - A pump submittal matches the specification and the reviewer approves it without notes. Log status? 1) Approved 2) Revise and resubmit 3) Rejected 4) RFI required",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "submittal-rfi-log-decisions_0",
            "expected": 1,
            "hint": "Approval without notes allows ordering to proceed."
          }
        ]
      },
      {
        "label": "CALL - A shop drawing omits required dimensions. Best reviewer action? 1) Approve 2) Approve as noted 3) Revise and resubmit 4) Ignore",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "submittal-rfi-log-decisions_1",
            "expected": 3,
            "hint": "Missing required information needs correction and resubmission."
          }
        ]
      },
      {
        "label": "CALL - Drawings and specifications conflict at a doorway. Correct tool? 1) Submittal 2) RFI 3) Change order 4) Daily report",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "submittal-rfi-log-decisions_2",
            "expected": 2,
            "hint": "Conflicts in the documents are clarified by RFI."
          }
        ]
      },
      {
        "label": "CALL - An RFI answer clarifies the detail with no cost or time change. Next step? 1) Build per the clarification and log it 2) Bill extra work 3) Stop the job 4) Issue a claim",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "submittal-rfi-log-decisions_3",
            "expected": 1,
            "hint": "A clarification with no change is logged and followed."
          }
        ]
      },
      {
        "label": "CALL - A submittal is approved as noted. The contractor must: 1) Ignore the notes 2) Follow the notes and proceed 3) Resubmit from scratch 4) Order different material",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "submittal-rfi-log-decisions_4",
            "expected": 2,
            "hint": "Approved as noted means proceed while following the notes."
          }
        ]
      },
      {
        "label": "CALL - Material has a 10-week lead time and installation is in 9 weeks. Approval is still pending. Best call? 1) Wait quietly 2) Escalate the approval immediately 3) Order unapproved material 4) Cancel the item",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "submittal-rfi-log-decisions_5",
            "expected": 2,
            "hint": "Lead time already exceeds time available, so escalate now."
          }
        ]
      },
      {
        "label": "CALL - A subcontractor wants to order steel before shop-drawing approval. Correct call? 1) Allow it 2) Require approval first 3) Approve verbally 4) Skip the submittal",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "submittal-rfi-log-decisions_6",
            "expected": 1,
            "hint": "Fabrication before approval risks building the wrong work."
          }
        ]
      },
      {
        "label": "CALL - An RFI asks a vague question with no drawing reference. Best response? 1) Guess the answer 2) Return it for a specific referenced question 3) Approve extra work 4) Close it silently",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "submittal-rfi-log-decisions_7",
            "expected": 2,
            "hint": "Specific referenced questions get usable answers."
          }
        ]
      },
      {
        "label": "CALL - A daily report is missing for three days last week. Correct action? 1) Backdate invented entries 2) Reconstruct honestly from records and note the gap 3) Leave it blank forever 4) Delete the log",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "submittal-rfi-log-decisions_8",
            "expected": 2,
            "hint": "Honest reconstruction with the gap noted protects the record."
          }
        ]
      },
      {
        "label": "CALL - A submittal review has taken twice the contract review time. Best call? 1) Escalate with schedule impact stated 2) Order anyway 3) Stop all work 4) Remove the item from the log",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "submittal-rfi-log-decisions_9",
            "expected": 1,
            "hint": "Escalate with documented schedule impact."
          }
        ]
      },
      {
        "label": "CALL - Two drawing revisions are on site. The crew should build from: 1) The older revision 2) Either one 3) The current revision 4) The subcontractor's copy",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "submittal-rfi-log-decisions_10",
            "expected": 3,
            "hint": "Only the current revision controls the work."
          }
        ]
      },
      {
        "label": "CALL - An RFI answer requires work beyond the contract scope. Correct next step? 1) Proceed and bill later 2) Follow the change process for authorization 3) Ignore the answer 4) Treat the RFI as a change order",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "submittal-rfi-log-decisions_11",
            "expected": 2,
            "hint": "Added scope needs change authorization, not just an RFI answer."
          }
        ]
      }
    ]
  },
  {
    "id": "payment-application-math",
    "title": "Payment Application Math Lab",
    "introHtml": "<p>A fictional contractor is preparing a monthly payment application. Compute each amount exactly as described.</p>",
    "taskHtml": "<p>Compute each value from the numbers in the row and enter the dollar amount or percent as a plain number.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "payment-application-math.csv",
    "csv": "Decision point,Your answer\n\"COMPUTED - Schedule-of-values item A is $120,000 and is 40% complete. Enter earned value in dollars.\",\n\"COMPUTED - Schedule-of-values item B is $250,000 and is 75% complete. Enter earned value in dollars.\",\n\"COMPUTED - Item A earned $48,000 and item B earned $187,500. Enter total earned to date in dollars.\",\n\"COMPUTED - Total earned is $235,500 and retainage is 10%. Enter retainage withheld in dollars.\",\n\"COMPUTED - Total earned is $235,500 and retainage withheld is $23,550. Enter cumulative amount payable in dollars.\",\n\"COMPUTED - Cumulative payable is $211,950 and previous payments total $150,000. Enter current amount due in dollars.\",\n\"COMPUTED - A $80,000 item was 25% complete last month and is 60% complete now. Enter this month's earned increase in dollars.\",\n\"COMPUTED - Contract sum is $600,000 and earned to date is $360,000. Enter percent complete for the contract.\",\n\"COMPUTED - Stored materials invoiced at $30,000 are payable at 100% under the contract. Enter payable stored-material amount in dollars.\",\n\"COMPUTED - Earned work is $100,000, stored materials payable are $30,000, and retainage is 10% on the combined $130,000. Enter amount payable in dollars.\",\n\"COMPUTED - An approved change adds $18,000 to a $600,000 contract sum. Enter revised contract sum in dollars.\",\n\"COMPUTED - Revised contract sum is $618,000 and earned to date is $309,000. Enter percent complete.\",\n",
    "rows": [
      {
        "label": "COMPUTED - Schedule-of-values item A is $120,000 and is 40% complete. Enter earned value in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "payment-application-math_0",
            "expected": 48000,
            "hint": "120,000 x 0.40."
          }
        ]
      },
      {
        "label": "COMPUTED - Schedule-of-values item B is $250,000 and is 75% complete. Enter earned value in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "payment-application-math_1",
            "expected": 187500,
            "hint": "250,000 x 0.75."
          }
        ]
      },
      {
        "label": "COMPUTED - Item A earned $48,000 and item B earned $187,500. Enter total earned to date in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "payment-application-math_2",
            "expected": 235500,
            "hint": "Add the two earned amounts."
          }
        ]
      },
      {
        "label": "COMPUTED - Total earned is $235,500 and retainage is 10%. Enter retainage withheld in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "payment-application-math_3",
            "expected": 23550,
            "hint": "235,500 x 0.10."
          }
        ]
      },
      {
        "label": "COMPUTED - Total earned is $235,500 and retainage withheld is $23,550. Enter cumulative amount payable in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "payment-application-math_4",
            "expected": 211950,
            "hint": "Subtract retainage from earned."
          }
        ]
      },
      {
        "label": "COMPUTED - Cumulative payable is $211,950 and previous payments total $150,000. Enter current amount due in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "payment-application-math_5",
            "expected": 61950,
            "hint": "Subtract previous payments."
          }
        ]
      },
      {
        "label": "COMPUTED - A $80,000 item was 25% complete last month and is 60% complete now. Enter this month's earned increase in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "payment-application-math_6",
            "expected": 28000,
            "hint": "80,000 x (0.60 - 0.25)."
          }
        ]
      },
      {
        "label": "COMPUTED - Contract sum is $600,000 and earned to date is $360,000. Enter percent complete for the contract.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "payment-application-math_7",
            "expected": 60,
            "hint": "360,000 / 600,000 x 100."
          }
        ]
      },
      {
        "label": "COMPUTED - Stored materials invoiced at $30,000 are payable at 100% under the contract. Enter payable stored-material amount in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "payment-application-math_8",
            "expected": 30000,
            "hint": "100% of 30,000."
          }
        ]
      },
      {
        "label": "COMPUTED - Earned work is $100,000, stored materials payable are $30,000, and retainage is 10% on the combined $130,000. Enter amount payable in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "payment-application-math_9",
            "expected": 117000,
            "hint": "130,000 x 0.90."
          }
        ]
      },
      {
        "label": "COMPUTED - An approved change adds $18,000 to a $600,000 contract sum. Enter revised contract sum in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "payment-application-math_10",
            "expected": 618000,
            "hint": "600,000 + 18,000."
          }
        ]
      },
      {
        "label": "COMPUTED - Revised contract sum is $618,000 and earned to date is $309,000. Enter percent complete.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "payment-application-math_11",
            "expected": 50,
            "hint": "309,000 / 618,000 x 100."
          }
        ]
      }
    ]
  },
  {
    "id": "change-order-closeout-decisions",
    "title": "Change Order & Closeout Decisions Lab",
    "introHtml": "<p>A fictional project is handling changes and approaching closeout. Make the correct call for each item.</p>",
    "taskHtml": "<p>Read each fictional item and enter the number of the best action, or the computed value where the row asks for one.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "change-order-closeout-decisions.csv",
    "csv": "Decision point,Your answer\n\"CALL - Owner verbally asks for added work. Contract requires written authorization. Best call? 1) Proceed and bill 2) Price it and get written authorization first 3) Refuse all changes 4) Hide it in the next application\",\n\"COMPUTED - Direct cost is $20,000 and allowed markup is 10%. Enter change price in dollars before time costs.\",\n\"CALL - A change adds work on the critical path. Time impact should be: 1) Guessed 2) Analyzed with schedule logic 3) Always zero 4) Always equal to direct cost\",\n\"COMPUTED - Contract sum $500,000 plus approved changes $35,000 minus a deductive change $5,000. Enter revised sum in dollars.\",\n\"CALL - Punch items remain but the building is usable for its purpose. This stage is: 1) Final acceptance 2) Substantial completion 3) Mobilization 4) Bid day\",\n\"CALL - A punch item reads only 'fix paint' with no location. Best call? 1) Accept it 2) Rewrite it with location and required correction 3) Delete it 4) Bill it as a change\",\n\"CALL - Final payment is requested but closeout documents are incomplete. Best call? 1) Pay in full 2) Complete required conditions first 3) Pay double 4) Cancel the contract\",\n\"COMPUTED - Retainage held is $40,000 and half is released at substantial completion. Enter released amount in dollars.\",\n\"CALL - A defect appears within the warranty period and terms. Correct action? 1) Ignore it 2) Give notice and correct under the warranty 3) Bill the owner as new work automatically 4) Blame the owner\",\n\"CALL - As-built drawings do not match installed piping. Best call? 1) Submit them anyway 2) Correct them to match actual installation 3) Delete the piping record 4) Bill a change\",\n\"COMPUTED - A change takes 6 added critical-path days and the contract allows 2 of them from float. Enter net added contract days.\",\n\"CALL - A dispute over a change is unresolved. First contract step is usually: 1) Litigation 2) Negotiation with records 3) Work stoppage 4) Silence\",\n",
    "rows": [
      {
        "label": "CALL - Owner verbally asks for added work. Contract requires written authorization. Best call? 1) Proceed and bill 2) Price it and get written authorization first 3) Refuse all changes 4) Hide it in the next application",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "change-order-closeout-decisions_0",
            "expected": 2,
            "hint": "Written authorization protects both parties."
          }
        ]
      },
      {
        "label": "COMPUTED - Direct cost is $20,000 and allowed markup is 10%. Enter change price in dollars before time costs.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "change-order-closeout-decisions_1",
            "expected": 22000,
            "hint": "20,000 x 1.10."
          }
        ]
      },
      {
        "label": "CALL - A change adds work on the critical path. Time impact should be: 1) Guessed 2) Analyzed with schedule logic 3) Always zero 4) Always equal to direct cost",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "change-order-closeout-decisions_2",
            "expected": 2,
            "hint": "Schedule logic determines time impact."
          }
        ]
      },
      {
        "label": "COMPUTED - Contract sum $500,000 plus approved changes $35,000 minus a deductive change $5,000. Enter revised sum in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "change-order-closeout-decisions_3",
            "expected": 530000,
            "hint": "500,000 + 35,000 - 5,000."
          }
        ]
      },
      {
        "label": "CALL - Punch items remain but the building is usable for its purpose. This stage is: 1) Final acceptance 2) Substantial completion 3) Mobilization 4) Bid day",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "change-order-closeout-decisions_4",
            "expected": 2,
            "hint": "Usable with minor items remaining is substantial completion."
          }
        ]
      },
      {
        "label": "CALL - A punch item reads only 'fix paint' with no location. Best call? 1) Accept it 2) Rewrite it with location and required correction 3) Delete it 4) Bill it as a change",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "change-order-closeout-decisions_5",
            "expected": 2,
            "hint": "Specific punch items get corrected."
          }
        ]
      },
      {
        "label": "CALL - Final payment is requested but closeout documents are incomplete. Best call? 1) Pay in full 2) Complete required conditions first 3) Pay double 4) Cancel the contract",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "change-order-closeout-decisions_6",
            "expected": 2,
            "hint": "Final payment follows completed conditions."
          }
        ]
      },
      {
        "label": "COMPUTED - Retainage held is $40,000 and half is released at substantial completion. Enter released amount in dollars.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "change-order-closeout-decisions_7",
            "expected": 20000,
            "hint": "40,000 x 0.50."
          }
        ]
      },
      {
        "label": "CALL - A defect appears within the warranty period and terms. Correct action? 1) Ignore it 2) Give notice and correct under the warranty 3) Bill the owner as new work automatically 4) Blame the owner",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "change-order-closeout-decisions_8",
            "expected": 2,
            "hint": "Warranty defects are corrected under warranty terms."
          }
        ]
      },
      {
        "label": "CALL - As-built drawings do not match installed piping. Best call? 1) Submit them anyway 2) Correct them to match actual installation 3) Delete the piping record 4) Bill a change",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "change-order-closeout-decisions_9",
            "expected": 2,
            "hint": "As-builts must show actual installation."
          }
        ]
      },
      {
        "label": "COMPUTED - A change takes 6 added critical-path days and the contract allows 2 of them from float. Enter net added contract days.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "change-order-closeout-decisions_10",
            "expected": 4,
            "hint": "6 - 2 = 4."
          }
        ]
      },
      {
        "label": "CALL - A dispute over a change is unresolved. First contract step is usually: 1) Litigation 2) Negotiation with records 3) Work stoppage 4) Silence",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "change-order-closeout-decisions_11",
            "expected": 2,
            "hint": "Negotiation with records comes first."
          }
        ]
      }
    ]
  }
];
