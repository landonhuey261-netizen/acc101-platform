// cman112 — Scenario labs.
module.exports = [
  {
    "id": "safety-plan-checklist-calls",
    "title": "Safety Plan Checklist Calls Lab",
    "introHtml": "<p>A fictional site team is completing its safety-plan checklist before mobilization. Make the correct call for each item.</p>",
    "taskHtml": "<p>Read each fictional item and enter the number of the best action from the options printed in the row.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "safety-plan-checklist-calls.csv",
    "csv": "Decision point,Your answer\n\"CALL - Work will occur 8 feet above a lower level at an open edge. Required first? 1) Nothing 2) Fall protection planned and installed 3) Faster work 4) A warning sign only\",\n\"CALL - A trench will be 6 feet deep in ordinary soil. Required before entry? 1) Nothing 2) A protective system 3) A ladder only 4) Speed\",\n\"CALL - Rain fell overnight on an open trench. Before entry: 1) Enter immediately 2) Competent-person reinspection 3) Add more workers 4) Remove shoring\",\n\"CALL - A new worker arrives with no site orientation. Best call? 1) Start work now 2) Orient before starting work 3) Orient next month 4) Skip orientation\",\n\"CALL - A floor opening is created by one trade. Immediate action? 1) Leave it 2) Cover or guard it at once 3) Mark it next week 4) Cover it with loose plywood unsecured\",\n\"CALL - A damaged extension cord is found. Best call? 1) Tape and use 2) Remove from service 3) Use it in wet areas 4) Ignore it\",\n\"CALL - Concrete cutting will create silica dust. Best control set? 1) Dry cutting, no controls 2) Wet methods and ventilation with respiratory protection as needed 3) Faster cutting 4) Open windows only\",\n\"CALL - A worker shows confusion and hot dry skin in extreme heat. Best call? 1) Rest alone and continue 2) Emergency medical response at once 3) More work 4) Cold drink only and no evaluation\",\n\"CALL - Equipment will work near overhead power lines. First step? 1) Guess clearances 2) Plan clearances and controls before work 3) Raise the boom to test 4) Ignore lines\",\n\"CALL - A near miss is reported. Best response? 1) Punish the reporter 2) Investigate and correct the cause 3) Hide the report 4) Ignore it\",\n\"CALL - A harness shows cut webbing at inspection. Best call? 1) Use it anyway 2) Remove it from service 3) Tape it 4) Lend it to another worker\",\n\"CALL - Multiple employers share one work area. Required? 1) Each ignores the others 2) Coordinate hazards and controls 3) The smallest firm decides all 4) No communication\",\n",
    "rows": [
      {
        "label": "CALL - Work will occur 8 feet above a lower level at an open edge. Required first? 1) Nothing 2) Fall protection planned and installed 3) Faster work 4) A warning sign only",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "safety-plan-checklist-calls_0",
            "expected": 2,
            "hint": "Fall protection is required at 6 feet in construction."
          }
        ]
      },
      {
        "label": "CALL - A trench will be 6 feet deep in ordinary soil. Required before entry? 1) Nothing 2) A protective system 3) A ladder only 4) Speed",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "safety-plan-checklist-calls_1",
            "expected": 2,
            "hint": "Trenches 5 feet or more need protective systems unless in stable rock."
          }
        ]
      },
      {
        "label": "CALL - Rain fell overnight on an open trench. Before entry: 1) Enter immediately 2) Competent-person reinspection 3) Add more workers 4) Remove shoring",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "safety-plan-checklist-calls_2",
            "expected": 2,
            "hint": "Conditions changed, so reinspect."
          }
        ]
      },
      {
        "label": "CALL - A new worker arrives with no site orientation. Best call? 1) Start work now 2) Orient before starting work 3) Orient next month 4) Skip orientation",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "safety-plan-checklist-calls_3",
            "expected": 2,
            "hint": "Orientation comes before work."
          }
        ]
      },
      {
        "label": "CALL - A floor opening is created by one trade. Immediate action? 1) Leave it 2) Cover or guard it at once 3) Mark it next week 4) Cover it with loose plywood unsecured",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "safety-plan-checklist-calls_4",
            "expected": 2,
            "hint": "Openings need immediate secured protection."
          }
        ]
      },
      {
        "label": "CALL - A damaged extension cord is found. Best call? 1) Tape and use 2) Remove from service 3) Use it in wet areas 4) Ignore it",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "safety-plan-checklist-calls_5",
            "expected": 2,
            "hint": "Damaged cords are removed from service."
          }
        ]
      },
      {
        "label": "CALL - Concrete cutting will create silica dust. Best control set? 1) Dry cutting, no controls 2) Wet methods and ventilation with respiratory protection as needed 3) Faster cutting 4) Open windows only",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "safety-plan-checklist-calls_6",
            "expected": 2,
            "hint": "Wet methods and ventilation control silica."
          }
        ]
      },
      {
        "label": "CALL - A worker shows confusion and hot dry skin in extreme heat. Best call? 1) Rest alone and continue 2) Emergency medical response at once 3) More work 4) Cold drink only and no evaluation",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "safety-plan-checklist-calls_7",
            "expected": 2,
            "hint": "Possible heat stroke is a medical emergency."
          }
        ]
      },
      {
        "label": "CALL - Equipment will work near overhead power lines. First step? 1) Guess clearances 2) Plan clearances and controls before work 3) Raise the boom to test 4) Ignore lines",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "safety-plan-checklist-calls_8",
            "expected": 2,
            "hint": "Plan clearances before work near lines."
          }
        ]
      },
      {
        "label": "CALL - A near miss is reported. Best response? 1) Punish the reporter 2) Investigate and correct the cause 3) Hide the report 4) Ignore it",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "safety-plan-checklist-calls_9",
            "expected": 2,
            "hint": "Near misses are investigated and corrected."
          }
        ]
      },
      {
        "label": "CALL - A harness shows cut webbing at inspection. Best call? 1) Use it anyway 2) Remove it from service 3) Tape it 4) Lend it to another worker",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "safety-plan-checklist-calls_10",
            "expected": 2,
            "hint": "Damaged fall protection is removed from service."
          }
        ]
      },
      {
        "label": "CALL - Multiple employers share one work area. Required? 1) Each ignores the others 2) Coordinate hazards and controls 3) The smallest firm decides all 4) No communication",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "safety-plan-checklist-calls_11",
            "expected": 2,
            "hint": "Multi-employer sites require coordination."
          }
        ]
      }
    ]
  },
  {
    "id": "hazard-control-calls",
    "title": "Hazard Recognition & Control Calls Lab",
    "introHtml": "<p>A fictional crew is reviewing hazards before starting work. Identify the hazard focus or best control for each item.</p>",
    "taskHtml": "<p>Read each fictional item and enter the number of the best answer from the options printed in the row.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "hazard-control-calls.csv",
    "csv": "Decision point,Your answer\n\"CALL - A worker falls from a leading edge. Focus-four category? 1) Falls 2) Struck-by 3) Electrocution 4) Caught-in\",\n\"CALL - A swinging load strikes a worker. Focus-four category? 1) Falls 2) Struck-by 3) Electrocution 4) Caught-in\",\n\"CALL - A boom contacts an energized line. Focus-four category? 1) Falls 2) Struck-by 3) Electrocution 4) Caught-in\",\n\"CALL - A worker is pinned between equipment and a wall. Focus-four category? 1) Falls 2) Struck-by 3) Electrocution 4) Caught-in or between\",\n\"CALL - Best control order for silica dust? 1) Respirator only 2) Wet cutting and ventilation first, respirator as needed 3) Dry sweeping 4) No control\",\n\"CALL - A pre-task plan is most useful when it covers: 1) Last month's work 2) Today's steps, hazards, and controls 3) Only the budget 4) Only attendance\",\n\"CALL - Guardrails protect workers mainly because they: 1) Require perfect behavior 2) Work passively for everyone 3) Look professional 4) Replace training\",\n\"CALL - A trench wall shows cracks and slumping. Best call? 1) Enter quickly 2) Remove workers and reassess protection 3) Add spoil at the edge 4) Ignore cracks\",\n\"CALL - Hearing protection is needed most when: 1) Workers whisper easily 2) Workers must shout at arm's length 3) The site is quiet 4) Only on Mondays\",\n\"CALL - Stored energy before maintenance must be: 1) Ignored 2) Released or restrained 3) Increased 4) Hidden\",\n\"CALL - A job hazard analysis should be reviewed when: 1) Never 2) Conditions or methods change 3) Only after injuries 4) Once a year regardless\",\n\"CALL - The strongest fall-protection approach where feasible is: 1) Warning lines alone 2) Guardrails or restraint preventing the fall 3) Harnesses with no anchor plan 4) Working faster\",\n",
    "rows": [
      {
        "label": "CALL - A worker falls from a leading edge. Focus-four category? 1) Falls 2) Struck-by 3) Electrocution 4) Caught-in",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "hazard-control-calls_0",
            "expected": 1,
            "hint": "Falls are their own focus-four category."
          }
        ]
      },
      {
        "label": "CALL - A swinging load strikes a worker. Focus-four category? 1) Falls 2) Struck-by 3) Electrocution 4) Caught-in",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "hazard-control-calls_1",
            "expected": 2,
            "hint": "Moving objects striking workers are struck-by hazards."
          }
        ]
      },
      {
        "label": "CALL - A boom contacts an energized line. Focus-four category? 1) Falls 2) Struck-by 3) Electrocution 4) Caught-in",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "hazard-control-calls_2",
            "expected": 3,
            "hint": "Electrical contact is electrocution risk."
          }
        ]
      },
      {
        "label": "CALL - A worker is pinned between equipment and a wall. Focus-four category? 1) Falls 2) Struck-by 3) Electrocution 4) Caught-in or between",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "hazard-control-calls_3",
            "expected": 4,
            "hint": "Pinned between objects is caught-in or between."
          }
        ]
      },
      {
        "label": "CALL - Best control order for silica dust? 1) Respirator only 2) Wet cutting and ventilation first, respirator as needed 3) Dry sweeping 4) No control",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "hazard-control-calls_4",
            "expected": 2,
            "hint": "Engineering controls come before respirators."
          }
        ]
      },
      {
        "label": "CALL - A pre-task plan is most useful when it covers: 1) Last month's work 2) Today's steps, hazards, and controls 3) Only the budget 4) Only attendance",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "hazard-control-calls_5",
            "expected": 2,
            "hint": "Pre-task plans address today's work."
          }
        ]
      },
      {
        "label": "CALL - Guardrails protect workers mainly because they: 1) Require perfect behavior 2) Work passively for everyone 3) Look professional 4) Replace training",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "hazard-control-calls_6",
            "expected": 2,
            "hint": "Passive protection works without worker action."
          }
        ]
      },
      {
        "label": "CALL - A trench wall shows cracks and slumping. Best call? 1) Enter quickly 2) Remove workers and reassess protection 3) Add spoil at the edge 4) Ignore cracks",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "hazard-control-calls_7",
            "expected": 2,
            "hint": "Warning signs require removal and reassessment."
          }
        ]
      },
      {
        "label": "CALL - Hearing protection is needed most when: 1) Workers whisper easily 2) Workers must shout at arm's length 3) The site is quiet 4) Only on Mondays",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "hazard-control-calls_8",
            "expected": 2,
            "hint": "Shouting at arm's length signals high noise."
          }
        ]
      },
      {
        "label": "CALL - Stored energy before maintenance must be: 1) Ignored 2) Released or restrained 3) Increased 4) Hidden",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "hazard-control-calls_9",
            "expected": 2,
            "hint": "Stored energy is released or restrained."
          }
        ]
      },
      {
        "label": "CALL - A job hazard analysis should be reviewed when: 1) Never 2) Conditions or methods change 3) Only after injuries 4) Once a year regardless",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "hazard-control-calls_10",
            "expected": 2,
            "hint": "Changes trigger review."
          }
        ]
      },
      {
        "label": "CALL - The strongest fall-protection approach where feasible is: 1) Warning lines alone 2) Guardrails or restraint preventing the fall 3) Harnesses with no anchor plan 4) Working faster",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "hazard-control-calls_11",
            "expected": 2,
            "hint": "Prevention beats arrest where feasible."
          }
        ]
      }
    ]
  },
  {
    "id": "incident-quality-calls",
    "title": "Incident, Quality & Ethics Calls Lab",
    "introHtml": "<p>A fictional project team is handling incidents, quality checks, and ethical decisions. Make the correct call.</p>",
    "taskHtml": "<p>Read each fictional item and enter the number of the best action from the options printed in the row.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "incident-quality-calls.csv",
    "csv": "Decision point,Your answer\n\"CALL - An injury occurs. First actions? 1) Blame the worker 2) Care for the injured, secure the scene, notify 3) Hide evidence 4) Continue work unchanged\",\n\"CALL - Investigation finds only 'worker error' with a missing guard. Best conclusion? 1) Close it 2) Address the missing guard as a system cause 3) Punish and close 4) Delete the report\",\n\"CALL - A recordable injury is discovered late. Best call? 1) Leave it unrecorded 2) Record it accurately 3) Record a lesser category 4) Wait a year\",\n\"CALL - Corrective action is assigned but never verified. Status? 1) Closed 2) Still open until verified in the field 3) Closed by memo 4) Irrelevant\",\n\"CALL - Reinforcement is ready and concrete is scheduled. Quality step? 1) Pour now 2) Inspect reinforcement first 3) Cover and inspect later 4) Skip inspection\",\n\"CALL - A mockup is rejected for workmanship. Best call? 1) Build all units anyway 2) Correct the standard before production 3) Hide the mockup 4) Bill it as extra\",\n\"CALL - Test results are falsified by a supplier. Manager duty? 1) Accept quietly 2) Reject the work and report through proper channels 3) Use the material 4) Alter records\",\n\"CALL - A manager owns part of a bidding supplier. Required? 1) Hide it 2) Disclose and step aside from selection 3) Favor the supplier 4) Raise rival bids\",\n\"CALL - Progress is behind and the owner asks for status. Ethical response? 1) Report false progress 2) Report honestly with a recovery plan 3) Blame others only 4) Stay silent\",\n\"CALL - A defect pattern repeats across rooms. Best response? 1) Fix each silently 2) Find and correct the process cause 3) Stop inspecting 4) Cover the work\",\n\"CALL - A worker reports a hazard and fears punishment. Leader response? 1) Punish 2) Thank, act, and protect the reporter 3) Ignore 4) Transfer the worker\",\n\"CALL - Schedule pressure urges skipping a safety inspection. Correct call? 1) Skip it 2) Perform the inspection 3) Sign without inspecting 4) Inspect next month\",\n",
    "rows": [
      {
        "label": "CALL - An injury occurs. First actions? 1) Blame the worker 2) Care for the injured, secure the scene, notify 3) Hide evidence 4) Continue work unchanged",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "incident-quality-calls_0",
            "expected": 2,
            "hint": "Care, secure, and notify come first."
          }
        ]
      },
      {
        "label": "CALL - Investigation finds only 'worker error' with a missing guard. Best conclusion? 1) Close it 2) Address the missing guard as a system cause 3) Punish and close 4) Delete the report",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "incident-quality-calls_1",
            "expected": 2,
            "hint": "System causes must be corrected."
          }
        ]
      },
      {
        "label": "CALL - A recordable injury is discovered late. Best call? 1) Leave it unrecorded 2) Record it accurately 3) Record a lesser category 4) Wait a year",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "incident-quality-calls_2",
            "expected": 2,
            "hint": "Accurate recording is required."
          }
        ]
      },
      {
        "label": "CALL - Corrective action is assigned but never verified. Status? 1) Closed 2) Still open until verified in the field 3) Closed by memo 4) Irrelevant",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "incident-quality-calls_3",
            "expected": 2,
            "hint": "Verification closes corrective action."
          }
        ]
      },
      {
        "label": "CALL - Reinforcement is ready and concrete is scheduled. Quality step? 1) Pour now 2) Inspect reinforcement first 3) Cover and inspect later 4) Skip inspection",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "incident-quality-calls_4",
            "expected": 2,
            "hint": "Inspect before covering work."
          }
        ]
      },
      {
        "label": "CALL - A mockup is rejected for workmanship. Best call? 1) Build all units anyway 2) Correct the standard before production 3) Hide the mockup 4) Bill it as extra",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "incident-quality-calls_5",
            "expected": 2,
            "hint": "Agree the standard before repeating work."
          }
        ]
      },
      {
        "label": "CALL - Test results are falsified by a supplier. Manager duty? 1) Accept quietly 2) Reject the work and report through proper channels 3) Use the material 4) Alter records",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "incident-quality-calls_6",
            "expected": 2,
            "hint": "Falsified results require rejection and reporting."
          }
        ]
      },
      {
        "label": "CALL - A manager owns part of a bidding supplier. Required? 1) Hide it 2) Disclose and step aside from selection 3) Favor the supplier 4) Raise rival bids",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "incident-quality-calls_7",
            "expected": 2,
            "hint": "Disclose conflicts and step aside."
          }
        ]
      },
      {
        "label": "CALL - Progress is behind and the owner asks for status. Ethical response? 1) Report false progress 2) Report honestly with a recovery plan 3) Blame others only 4) Stay silent",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "incident-quality-calls_8",
            "expected": 2,
            "hint": "Honest reporting with a plan is the duty."
          }
        ]
      },
      {
        "label": "CALL - A defect pattern repeats across rooms. Best response? 1) Fix each silently 2) Find and correct the process cause 3) Stop inspecting 4) Cover the work",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "incident-quality-calls_9",
            "expected": 2,
            "hint": "Patterns reveal process causes."
          }
        ]
      },
      {
        "label": "CALL - A worker reports a hazard and fears punishment. Leader response? 1) Punish 2) Thank, act, and protect the reporter 3) Ignore 4) Transfer the worker",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "incident-quality-calls_10",
            "expected": 2,
            "hint": "Protect and act on reports."
          }
        ]
      },
      {
        "label": "CALL - Schedule pressure urges skipping a safety inspection. Correct call? 1) Skip it 2) Perform the inspection 3) Sign without inspecting 4) Inspect next month",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "incident-quality-calls_11",
            "expected": 2,
            "hint": "Inspections are never signed without performance."
          }
        ]
      }
    ]
  }
];
