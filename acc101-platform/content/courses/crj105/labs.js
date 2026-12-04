// crj105 — Scenario labs.
module.exports = [
  {
    "id": "patrol-priorities",
    "title": "Patrol Priorities Lab",
    "introHtml": "<p>A fictional shift supervisor must allocate limited patrol time. Choose the best priority for each situation.</p>",
    "taskHtml": "<p>Read each fictional situation and enter the number of the best answer from the options printed in the row.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "patrol-priorities.csv",
    "csv": "Decision point,Your answer\n\"CALL - Calls exceed available units and a life-safety emergency is pending. Send the closest unit to: 1) Delayed report 2) Life-safety emergency 3) Routine check 4) Meeting\",\n\"CALL - Repeated thefts cluster at one lot during evening hours. Best use of free time: 1) Random driving 2) Directed patrol at the lot 3) Station paperwork only 4) Citywide stops\",\n\"CALL - A minor incident has no suspect, evidence, or danger. Best option: 1) Emergency response 2) Alternative reporting 3) Search 4) Arrest\",\n\"CALL - Residents identify speeding near a school as their priority. Best next step: 1) Ignore input 2) Joint problem solving 3) Mass arrests 4) Close the street\",\n\"CALL - A new officer's reports repeatedly omit witness names. Supervisor should: 1) Ignore 2) Coach and review reports 3) Promote 4) Assign more calls\",\n\"CALL - Data show crashes at one intersection on Friday nights. Best focus: 1) Dangerous driving there then 2) Minor equipment citywide 3) Foot patrol downtown 4) Records audit\",\n\"CALL - A problem improves after lighting and patrol changes. Assessment should: 1) Assume success 2) Compare before and after 3) Count meetings 4) Stop monitoring\",\n\"CALL - Officers spend every minute on calls with no proactive time. Leaders should: 1) Demand more arrests 2) Analyze workload and staffing 3) End community work 4) Hide data\",\n\"CALL - A victim needs follow-up after repeated incidents. Best action: 1) Close silently 2) Victim follow-up and prevention 3) Blame victim 4) Wait a year\",\n\"CALL - A stop is complete and no further justification exists. Officer should: 1) Extend detention 2) End the stop 3) Search anyway 4) Demand answers\",\n\"CALL - A neighborhood meeting collects complaints. Credibility requires: 1) No response 2) Follow-through and report-back 3) Promises beyond authority 4) Blaming residents\",\n\"CALL - A sergeant notices repeated complaints about one officer. Best step: 1) Hide them 2) Review patterns and intervene 3) Transfer silently 4) Punish complainants\",\n",
    "rows": [
      {
        "label": "CALL - Calls exceed available units and a life-safety emergency is pending. Send the closest unit to: 1) Delayed report 2) Life-safety emergency 3) Routine check 4) Meeting",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "patrol-priorities_0",
            "expected": 2,
            "hint": "Life safety takes precedence in triage."
          }
        ]
      },
      {
        "label": "CALL - Repeated thefts cluster at one lot during evening hours. Best use of free time: 1) Random driving 2) Directed patrol at the lot 3) Station paperwork only 4) Citywide stops",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "patrol-priorities_1",
            "expected": 2,
            "hint": "Focused presence matches the problem."
          }
        ]
      },
      {
        "label": "CALL - A minor incident has no suspect, evidence, or danger. Best option: 1) Emergency response 2) Alternative reporting 3) Search 4) Arrest",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "patrol-priorities_2",
            "expected": 2,
            "hint": "Alternative reporting preserves emergency capacity."
          }
        ]
      },
      {
        "label": "CALL - Residents identify speeding near a school as their priority. Best next step: 1) Ignore input 2) Joint problem solving 3) Mass arrests 4) Close the street",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "patrol-priorities_3",
            "expected": 2,
            "hint": "Partnership sets and addresses priorities."
          }
        ]
      },
      {
        "label": "CALL - A new officer's reports repeatedly omit witness names. Supervisor should: 1) Ignore 2) Coach and review reports 3) Promote 4) Assign more calls",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "patrol-priorities_4",
            "expected": 2,
            "hint": "Supervision corrects performance early."
          }
        ]
      },
      {
        "label": "CALL - Data show crashes at one intersection on Friday nights. Best focus: 1) Dangerous driving there then 2) Minor equipment citywide 3) Foot patrol downtown 4) Records audit",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "patrol-priorities_5",
            "expected": 1,
            "hint": "Enforcement should target harm patterns."
          }
        ]
      },
      {
        "label": "CALL - A problem improves after lighting and patrol changes. Assessment should: 1) Assume success 2) Compare before and after 3) Count meetings 4) Stop monitoring",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "patrol-priorities_6",
            "expected": 2,
            "hint": "Assessment compares conditions over time."
          }
        ]
      },
      {
        "label": "CALL - Officers spend every minute on calls with no proactive time. Leaders should: 1) Demand more arrests 2) Analyze workload and staffing 3) End community work 4) Hide data",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "patrol-priorities_7",
            "expected": 2,
            "hint": "Workload analysis reveals capacity limits."
          }
        ]
      },
      {
        "label": "CALL - A victim needs follow-up after repeated incidents. Best action: 1) Close silently 2) Victim follow-up and prevention 3) Blame victim 4) Wait a year",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "patrol-priorities_8",
            "expected": 2,
            "hint": "Repeat victimization calls for follow-up."
          }
        ]
      },
      {
        "label": "CALL - A stop is complete and no further justification exists. Officer should: 1) Extend detention 2) End the stop 3) Search anyway 4) Demand answers",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "patrol-priorities_9",
            "expected": 2,
            "hint": "Stops must stay within their mission."
          }
        ]
      },
      {
        "label": "CALL - A neighborhood meeting collects complaints. Credibility requires: 1) No response 2) Follow-through and report-back 3) Promises beyond authority 4) Blaming residents",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "patrol-priorities_10",
            "expected": 2,
            "hint": "Follow-through builds trust."
          }
        ]
      },
      {
        "label": "CALL - A sergeant notices repeated complaints about one officer. Best step: 1) Hide them 2) Review patterns and intervene 3) Transfer silently 4) Punish complainants",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "patrol-priorities_11",
            "expected": 2,
            "hint": "Early intervention addresses patterns."
          }
        ]
      }
    ]
  },
  {
    "id": "sara-workshop",
    "title": "SARA Workshop Lab",
    "introHtml": "<p>A fictional team is solving a recurring neighborhood problem. Place each action in the correct SARA stage.</p>",
    "taskHtml": "<p>Read each fictional action and enter the number of its SARA stage from the options printed in every row.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "sara-workshop.csv",
    "csv": "Decision point,Your answer\n\"CALL - Ranking repeat locations by harm and frequency. Options: 1) Scanning 2) Analysis 3) Response 4) Assessment\",\n\"CALL - Interviewing residents to learn why a corner draws disorder. Options: 1) Scanning 2) Analysis 3) Response 4) Assessment\",\n\"CALL - Installing lighting and changing cash-handling routines. Options: 1) Scanning 2) Analysis 3) Response 4) Assessment\",\n\"CALL - Comparing calls before and after the changes. Options: 1) Scanning 2) Analysis 3) Response 4) Assessment\",\n\"CALL - Mapping thefts to find a micro-place concentration. Options: 1) Scanning 2) Analysis 3) Response 4) Assessment\",\n\"CALL - Testing whether poor sight lines explain the problem. Options: 1) Scanning 2) Analysis 3) Response 4) Assessment\",\n\"CALL - Coordinating outreach and targeted enforcement. Options: 1) Scanning 2) Analysis 3) Response 4) Assessment\",\n\"CALL - Watching whether the problem moved to a nearby street. Options: 1) Scanning 2) Analysis 3) Response 4) Assessment\",\n\"CALL - Selecting repeat vehicle thefts as the priority problem. Options: 1) Scanning 2) Analysis 3) Response 4) Assessment\",\n\"CALL - Reviewing timelines to find routines and triggers. Options: 1) Scanning 2) Analysis 3) Response 4) Assessment\",\n\"CALL - Asking a landlord to improve access control. Options: 1) Scanning 2) Analysis 3) Response 4) Assessment\",\n\"CALL - Deciding benefits justify continuing the strategy. Options: 1) Scanning 2) Analysis 3) Response 4) Assessment\",\n",
    "rows": [
      {
        "label": "CALL - Ranking repeat locations by harm and frequency. Options: 1) Scanning 2) Analysis 3) Response 4) Assessment",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sara-workshop_0",
            "expected": 1,
            "hint": "Prioritizing problems is scanning."
          }
        ]
      },
      {
        "label": "CALL - Interviewing residents to learn why a corner draws disorder. Options: 1) Scanning 2) Analysis 3) Response 4) Assessment",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sara-workshop_1",
            "expected": 2,
            "hint": "Examining causes is analysis."
          }
        ]
      },
      {
        "label": "CALL - Installing lighting and changing cash-handling routines. Options: 1) Scanning 2) Analysis 3) Response 4) Assessment",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sara-workshop_2",
            "expected": 3,
            "hint": "Implementing solutions is response."
          }
        ]
      },
      {
        "label": "CALL - Comparing calls before and after the changes. Options: 1) Scanning 2) Analysis 3) Response 4) Assessment",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sara-workshop_3",
            "expected": 4,
            "hint": "Checking results is assessment."
          }
        ]
      },
      {
        "label": "CALL - Mapping thefts to find a micro-place concentration. Options: 1) Scanning 2) Analysis 3) Response 4) Assessment",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sara-workshop_4",
            "expected": 1,
            "hint": "Identifying concentration supports scanning."
          }
        ]
      },
      {
        "label": "CALL - Testing whether poor sight lines explain the problem. Options: 1) Scanning 2) Analysis 3) Response 4) Assessment",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sara-workshop_5",
            "expected": 2,
            "hint": "Testing explanations is analysis."
          }
        ]
      },
      {
        "label": "CALL - Coordinating outreach and targeted enforcement. Options: 1) Scanning 2) Analysis 3) Response 4) Assessment",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sara-workshop_6",
            "expected": 3,
            "hint": "Combined interventions form the response."
          }
        ]
      },
      {
        "label": "CALL - Watching whether the problem moved to a nearby street. Options: 1) Scanning 2) Analysis 3) Response 4) Assessment",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sara-workshop_7",
            "expected": 4,
            "hint": "Displacement checks belong to assessment."
          }
        ]
      },
      {
        "label": "CALL - Selecting repeat vehicle thefts as the priority problem. Options: 1) Scanning 2) Analysis 3) Response 4) Assessment",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sara-workshop_8",
            "expected": 1,
            "hint": "Choosing the problem is scanning."
          }
        ]
      },
      {
        "label": "CALL - Reviewing timelines to find routines and triggers. Options: 1) Scanning 2) Analysis 3) Response 4) Assessment",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sara-workshop_9",
            "expected": 2,
            "hint": "Routine analysis explains patterns."
          }
        ]
      },
      {
        "label": "CALL - Asking a landlord to improve access control. Options: 1) Scanning 2) Analysis 3) Response 4) Assessment",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sara-workshop_10",
            "expected": 3,
            "hint": "Place-manager action is a response."
          }
        ]
      },
      {
        "label": "CALL - Deciding benefits justify continuing the strategy. Options: 1) Scanning 2) Analysis 3) Response 4) Assessment",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sara-workshop_11",
            "expected": 4,
            "hint": "Judging value completes assessment."
          }
        ]
      }
    ]
  },
  {
    "id": "professional-conduct",
    "title": "Professional Conduct Lab",
    "introHtml": "<p>Fictional officers face everyday professional choices. Choose the most professional and lawful response.</p>",
    "taskHtml": "<p>Read each fictional situation and enter the number of the best answer from the options printed in the row.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "professional-conduct.csv",
    "csv": "Decision point,Your answer\n\"CALL - An officer realizes a report contains a factual error. Best action: 1) Hide it 2) Correct it transparently 3) Blame a witness 4) Delete the report\",\n\"CALL - A business offers free benefits for preferential service. Officer should: 1) Accept quietly 2) Decline under policy 3) Demand more 4) Trade enforcement\",\n\"CALL - A driver is angry but compliant during a stop. Officer should: 1) Escalate 2) Stay calm and explain 3) Extend detention 4) Threaten arrest\",\n\"CALL - An officer observes a colleague using unnecessary force. Duty requires: 1) Silence 2) Intervene and report 3) Record for entertainment 4) Leave\",\n\"CALL - Force was used and the person reports pain. Officers should: 1) Ignore 2) Render or summon aid 3) Delay care 4) Hide injury\",\n\"CALL - A camera failed to record a required contact. Officer should: 1) Conceal failure 2) Document it 3) Delete logs 4) Blame dispatch\",\n\"CALL - A resident in crisis needs services and no crime is alleged. Best response: 1) Arrest for convenience 2) Crisis response and referral 3) Ignore 4) Threaten force\",\n\"CALL - A supervisor sees a pattern of complaints. Best step: 1) Suppress data 2) Assess and coach 3) Punish complainants 4) Transfer silently\",\n\"CALL - An officer is ordered to falsify a record. Officer should: 1) Obey 2) Refuse and report through channels 3) Falsify neatly 4) Ask a peer to do it\",\n\"CALL - Video contradicts an officer's memory. Officer should: 1) Deny video 2) Follow review policy and correct record 3) Delete video 4) Threaten witnesses\",\n\"CALL - A case involves an officer's close relative. Officer should: 1) Handle it personally 2) Recuse for conflict 3) Hide relationship 4) Favor relative\",\n\"CALL - A new tool produces frequent errors. Agency should: 1) Expand blindly 2) Test, oversee, and audit 3) Hide errors 4) Blame users\",\n",
    "rows": [
      {
        "label": "CALL - An officer realizes a report contains a factual error. Best action: 1) Hide it 2) Correct it transparently 3) Blame a witness 4) Delete the report",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "professional-conduct_0",
            "expected": 2,
            "hint": "Integrity requires transparent correction."
          }
        ]
      },
      {
        "label": "CALL - A business offers free benefits for preferential service. Officer should: 1) Accept quietly 2) Decline under policy 3) Demand more 4) Trade enforcement",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "professional-conduct_1",
            "expected": 2,
            "hint": "Gratuities can compromise impartiality."
          }
        ]
      },
      {
        "label": "CALL - A driver is angry but compliant during a stop. Officer should: 1) Escalate 2) Stay calm and explain 3) Extend detention 4) Threaten arrest",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "professional-conduct_2",
            "expected": 2,
            "hint": "Professional communication maintains control."
          }
        ]
      },
      {
        "label": "CALL - An officer observes a colleague using unnecessary force. Duty requires: 1) Silence 2) Intervene and report 3) Record for entertainment 4) Leave",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "professional-conduct_3",
            "expected": 2,
            "hint": "Intervention and reporting are professional duties."
          }
        ]
      },
      {
        "label": "CALL - Force was used and the person reports pain. Officers should: 1) Ignore 2) Render or summon aid 3) Delay care 4) Hide injury",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "professional-conduct_4",
            "expected": 2,
            "hint": "Custody creates a duty of care."
          }
        ]
      },
      {
        "label": "CALL - A camera failed to record a required contact. Officer should: 1) Conceal failure 2) Document it 3) Delete logs 4) Blame dispatch",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "professional-conduct_5",
            "expected": 2,
            "hint": "Activation policy requires documentation."
          }
        ]
      },
      {
        "label": "CALL - A resident in crisis needs services and no crime is alleged. Best response: 1) Arrest for convenience 2) Crisis response and referral 3) Ignore 4) Threaten force",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "professional-conduct_6",
            "expected": 2,
            "hint": "Crisis intervention prioritizes safety and services."
          }
        ]
      },
      {
        "label": "CALL - A supervisor sees a pattern of complaints. Best step: 1) Suppress data 2) Assess and coach 3) Punish complainants 4) Transfer silently",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "professional-conduct_7",
            "expected": 2,
            "hint": "Early intervention uses patterns constructively."
          }
        ]
      },
      {
        "label": "CALL - An officer is ordered to falsify a record. Officer should: 1) Obey 2) Refuse and report through channels 3) Falsify neatly 4) Ask a peer to do it",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "professional-conduct_8",
            "expected": 2,
            "hint": "Unlawful orders must not be obeyed."
          }
        ]
      },
      {
        "label": "CALL - Video contradicts an officer's memory. Officer should: 1) Deny video 2) Follow review policy and correct record 3) Delete video 4) Threaten witnesses",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "professional-conduct_9",
            "expected": 2,
            "hint": "Accuracy governs reporting."
          }
        ]
      },
      {
        "label": "CALL - A case involves an officer's close relative. Officer should: 1) Handle it personally 2) Recuse for conflict 3) Hide relationship 4) Favor relative",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "professional-conduct_10",
            "expected": 2,
            "hint": "Conflicts require recusal."
          }
        ]
      },
      {
        "label": "CALL - A new tool produces frequent errors. Agency should: 1) Expand blindly 2) Test, oversee, and audit 3) Hide errors 4) Blame users",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "professional-conduct_11",
            "expected": 2,
            "hint": "Technology needs oversight and evaluation."
          }
        ]
      }
    ]
  }
];
