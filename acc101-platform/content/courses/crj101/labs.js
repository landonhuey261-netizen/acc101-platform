// crj101 — Scenario labs.
module.exports = [
  {
    "id": "case-flow",
    "title": "Case Flow Lab",
    "introHtml": "<p>Follow a fictional case through the system. Each row describes a stage or decision; choose the stage or actor that best fits.</p>",
    "taskHtml": "<p>Read each fictional row and enter the number of the best-fitting stage or actor. Use the options printed in every row.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "case-flow.csv",
    "csv": "Decision point,Your answer\n\"CALL - A fictional victim reports a stolen bicycle to the local department. Options: 1) Report 2) Arraignment 3) Sentencing 4) Appeal 5) Parole\",\n\"CALL - A fictional detective interviews witnesses and reviews video to identify a suspect. Options: 1) Booking 2) Investigation 3) Trial 4) Sentencing 5) Appeal\",\n\"CALL - Facts point to one fictional suspect, giving officers grounds to take the person into custody. Options: 1) Probable cause 2) Proof beyond a reasonable doubt 3) Sentencing 4) Discovery 5) Appeal\",\n\"CALL - Staff photograph and fingerprint a fictional arrestee and record the charge. Options: 1) Arraignment 2) Booking 3) Trial 4) Parole 5) Appeal\",\n\"CALL - A fictional judge explains charges and considers release conditions at the first appearance. Options: 1) Trial 2) Appeal 3) First appearance 4) Sentencing 5) Parole\",\n\"CALL - A fictional prosecutor reviews the file and files a reduced charge. Options: 1) Charging decision 2) Verdict 3) Sentencing 4) Appeal 5) Booking\",\n\"CALL - A fictional defendant hears the charges formally and pleads not guilty. Options: 1) Booking 2) Arraignment 3) Trial 4) Appeal 5) Parole\",\n\"CALL - Fictional attorneys exchange witness lists and reports before trial. Options: 1) Discovery 2) Sentencing 3) Appeal 4) Booking 5) Parole\",\n\"CALL - A fictional defendant pleads guilty to a lesser offense for a shorter sentence. Options: 1) Trial 2) Appeal 3) Plea bargaining 4) Booking 5) Parole\",\n\"CALL - A fictional jury decides the state proved guilt to the highest standard. Options: 1) Arraignment 2) Verdict 3) Booking 4) Appeal 5) Parole\",\n\"CALL - A fictional judge imposes probation and restitution after conviction. Options: 1) Sentencing 2) Booking 3) Discovery 4) Arraignment 5) Investigation\",\n\"CALL - A fictional convicted person asks a higher court to review a legal error at trial. Options: 1) Booking 2) Arraignment 3) Appeal 4) Investigation 5) First appearance\",\n",
    "rows": [
      {
        "label": "CALL - A fictional victim reports a stolen bicycle to the local department. Options: 1) Report 2) Arraignment 3) Sentencing 4) Appeal 5) Parole",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "case-flow_0",
            "expected": 1,
            "hint": "The case enters the system here."
          }
        ]
      },
      {
        "label": "CALL - A fictional detective interviews witnesses and reviews video to identify a suspect. Options: 1) Booking 2) Investigation 3) Trial 4) Sentencing 5) Appeal",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "case-flow_1",
            "expected": 2,
            "hint": "Evidence is being gathered."
          }
        ]
      },
      {
        "label": "CALL - Facts point to one fictional suspect, giving officers grounds to take the person into custody. Options: 1) Probable cause 2) Proof beyond a reasonable doubt 3) Sentencing 4) Discovery 5) Appeal",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "case-flow_2",
            "expected": 1,
            "hint": "This standard supports an arrest."
          }
        ]
      },
      {
        "label": "CALL - Staff photograph and fingerprint a fictional arrestee and record the charge. Options: 1) Arraignment 2) Booking 3) Trial 4) Parole 5) Appeal",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "case-flow_3",
            "expected": 2,
            "hint": "This is the administrative intake step."
          }
        ]
      },
      {
        "label": "CALL - A fictional judge explains charges and considers release conditions at the first appearance. Options: 1) Trial 2) Appeal 3) First appearance 4) Sentencing 5) Parole",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "case-flow_4",
            "expected": 3,
            "hint": "Bail and counsel are addressed here."
          }
        ]
      },
      {
        "label": "CALL - A fictional prosecutor reviews the file and files a reduced charge. Options: 1) Charging decision 2) Verdict 3) Sentencing 4) Appeal 5) Booking",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "case-flow_5",
            "expected": 1,
            "hint": "The government attorney chooses the charge."
          }
        ]
      },
      {
        "label": "CALL - A fictional defendant hears the charges formally and pleads not guilty. Options: 1) Booking 2) Arraignment 3) Trial 4) Appeal 5) Parole",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "case-flow_6",
            "expected": 2,
            "hint": "The plea is entered at this hearing."
          }
        ]
      },
      {
        "label": "CALL - Fictional attorneys exchange witness lists and reports before trial. Options: 1) Discovery 2) Sentencing 3) Appeal 4) Booking 5) Parole",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "case-flow_7",
            "expected": 1,
            "hint": "Evidence is shared pretrial."
          }
        ]
      },
      {
        "label": "CALL - A fictional defendant pleads guilty to a lesser offense for a shorter sentence. Options: 1) Trial 2) Appeal 3) Plea bargaining 4) Booking 5) Parole",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "case-flow_8",
            "expected": 3,
            "hint": "The plea is negotiated."
          }
        ]
      },
      {
        "label": "CALL - A fictional jury decides the state proved guilt to the highest standard. Options: 1) Arraignment 2) Verdict 3) Booking 4) Appeal 5) Parole",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "case-flow_9",
            "expected": 2,
            "hint": "The jury announces guilt or innocence."
          }
        ]
      },
      {
        "label": "CALL - A fictional judge imposes probation and restitution after conviction. Options: 1) Sentencing 2) Booking 3) Discovery 4) Arraignment 5) Investigation",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "case-flow_10",
            "expected": 1,
            "hint": "Punishment is imposed here."
          }
        ]
      },
      {
        "label": "CALL - A fictional convicted person asks a higher court to review a legal error at trial. Options: 1) Booking 2) Arraignment 3) Appeal 4) Investigation 5) First appearance",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "case-flow_11",
            "expected": 3,
            "hint": "A higher court reviews legal errors."
          }
        ]
      }
    ]
  },
  {
    "id": "system-components",
    "title": "System Components Lab",
    "introHtml": "<p>A fictional county is reorganizing its agencies. Match each function to the component or level of government responsible.</p>",
    "taskHtml": "<p>Read each fictional row and enter the number of the best-fitting component or level. Use the options printed in every row.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "system-components.csv",
    "csv": "Decision point,Your answer\n\"CALL - Fictional officers patrol neighborhoods and answer calls for service. Options: 1) Law enforcement 2) Courts 3) Corrections 4) Legislature 5) Victim services\",\n\"CALL - A fictional judge rules on whether evidence may be used at trial. Options: 1) Law enforcement 2) Courts 3) Corrections 4) Legislature 5) Victim services\",\n\"CALL - A fictional probation officer supervises a person sentenced in the community. Options: 1) Law enforcement 2) Courts 3) Corrections 4) Legislature 5) Victim services\",\n\"CALL - A fictional county facility holds people awaiting trial. Options: 1) Prison 2) Jail 3) Court 4) Academy 5) Legislature\",\n\"CALL - A fictional state facility holds people serving long felony sentences. Options: 1) Jail 2) Prison 3) Court 4) Academy 5) Legislature\",\n\"CALL - A fictional federal prosecutor files charges in a multi-state fraud case. Options: 1) U.S. Attorney 2) Sheriff 3) Public defender 4) Judge 5) Probation officer\",\n\"CALL - A fictional elected county official runs the jail and provides court security. Options: 1) U.S. Attorney 2) Sheriff 3) Public defender 4) Judge 5) Probation officer\",\n\"CALL - A fictional attorney defends an accused person who cannot afford counsel. Options: 1) Prosecutor 2) Judge 3) Public defender 4) Sheriff 5) Victim advocate\",\n\"CALL - A fictional board decides whether a prisoner may be released under supervision. Options: 1) Grand jury 2) Parole board 3) Trial court 4) Academy 5) Legislature\",\n\"CALL - A fictional legislature writes a new statute defining an offense. Options: 1) Courts 2) Corrections 3) Legislature 4) Law enforcement 5) Victim services\",\n\"CALL - A fictional staff member notifies a victim of hearing dates and services. Options: 1) Prosecutor 2) Victim advocate 3) Judge 4) Sheriff 5) Probation officer\",\n\"CALL - A fictional higher court reviews a trial court legal error. Options: 1) Trial court 2) Appellate court 3) Jail 4) Academy 5) Legislature\",\n",
    "rows": [
      {
        "label": "CALL - Fictional officers patrol neighborhoods and answer calls for service. Options: 1) Law enforcement 2) Courts 3) Corrections 4) Legislature 5) Victim services",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "system-components_0",
            "expected": 1,
            "hint": "Patrol is a police function."
          }
        ]
      },
      {
        "label": "CALL - A fictional judge rules on whether evidence may be used at trial. Options: 1) Law enforcement 2) Courts 3) Corrections 4) Legislature 5) Victim services",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "system-components_1",
            "expected": 2,
            "hint": "Judges rule on evidence."
          }
        ]
      },
      {
        "label": "CALL - A fictional probation officer supervises a person sentenced in the community. Options: 1) Law enforcement 2) Courts 3) Corrections 4) Legislature 5) Victim services",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "system-components_2",
            "expected": 3,
            "hint": "Probation is community corrections."
          }
        ]
      },
      {
        "label": "CALL - A fictional county facility holds people awaiting trial. Options: 1) Prison 2) Jail 3) Court 4) Academy 5) Legislature",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "system-components_3",
            "expected": 2,
            "hint": "Pretrial holding is a jail function."
          }
        ]
      },
      {
        "label": "CALL - A fictional state facility holds people serving long felony sentences. Options: 1) Jail 2) Prison 3) Court 4) Academy 5) Legislature",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "system-components_4",
            "expected": 2,
            "hint": "Long felony terms are served here."
          }
        ]
      },
      {
        "label": "CALL - A fictional federal prosecutor files charges in a multi-state fraud case. Options: 1) U.S. Attorney 2) Sheriff 3) Public defender 4) Judge 5) Probation officer",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "system-components_5",
            "expected": 1,
            "hint": "Federal prosecution has a specific title."
          }
        ]
      },
      {
        "label": "CALL - A fictional elected county official runs the jail and provides court security. Options: 1) U.S. Attorney 2) Sheriff 3) Public defender 4) Judge 5) Probation officer",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "system-components_6",
            "expected": 2,
            "hint": "This is the county sheriff role."
          }
        ]
      },
      {
        "label": "CALL - A fictional attorney defends an accused person who cannot afford counsel. Options: 1) Prosecutor 2) Judge 3) Public defender 4) Sheriff 5) Victim advocate",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "system-components_7",
            "expected": 3,
            "hint": "This attorney protects the accused."
          }
        ]
      },
      {
        "label": "CALL - A fictional board decides whether a prisoner may be released under supervision. Options: 1) Grand jury 2) Parole board 3) Trial court 4) Academy 5) Legislature",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "system-components_8",
            "expected": 2,
            "hint": "Release decisions belong to this board."
          }
        ]
      },
      {
        "label": "CALL - A fictional legislature writes a new statute defining an offense. Options: 1) Courts 2) Corrections 3) Legislature 4) Law enforcement 5) Victim services",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "system-components_9",
            "expected": 3,
            "hint": "Statutes come from this body."
          }
        ]
      },
      {
        "label": "CALL - A fictional staff member notifies a victim of hearing dates and services. Options: 1) Prosecutor 2) Victim advocate 3) Judge 4) Sheriff 5) Probation officer",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "system-components_10",
            "expected": 2,
            "hint": "This role supports victims."
          }
        ]
      },
      {
        "label": "CALL - A fictional higher court reviews a trial court legal error. Options: 1) Trial court 2) Appellate court 3) Jail 4) Academy 5) Legislature",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "system-components_11",
            "expected": 2,
            "hint": "Review of errors is appellate work."
          }
        ]
      }
    ]
  },
  {
    "id": "crime-data",
    "title": "Crime Data Lab",
    "introHtml": "<p>A fictional analyst is preparing a briefing. Match each statement to the data concept it illustrates.</p>",
    "taskHtml": "<p>Read each fictional row and enter the number of the best-fitting concept. Use the options printed in every row.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "crime-data.csv",
    "csv": "Decision point,Your answer\n\"CALL - Fictional thefts never reported to police appear in no official count. Options: 1) Dark figure of crime 2) Clearance rate 3) Crime rate 4) Triangulation 5) NIBRS\",\n\"CALL - A fictional agency submits incident records with victim, weapon, and circumstances. Options: 1) UCR summary 2) NIBRS 3) Victimization survey 4) Clearance rate 5) Dark figure\",\n\"CALL - Interviewers ask fictional households about crimes experienced in six months. Options: 1) NIBRS 2) UCR 3) Victimization survey 4) Clearance rate 5) Crime rate\",\n\"CALL - A fictional analyst compares cities using offenses per 100,000 residents. Options: 1) Raw count 2) Crime rate 3) Clearance rate 4) Dark figure 5) Triangulation\",\n\"CALL - A fictional department solved 30 percent of reported burglaries by arrest. Options: 1) Crime rate 2) Dark figure 3) Clearance rate 4) NIBRS 5) Triangulation\",\n\"CALL - A fictional researcher checks police data against survey data before concluding theft fell. Options: 1) Triangulation 2) Clearance rate 3) Dark figure 4) UCR 5) Crime rate\",\n\"CALL - A fictional trend jumps the year agencies switch reporting systems. Options: 1) Real surge 2) Coverage change 3) Clearance rate 4) Triangulation 5) Dark figure\",\n\"CALL - A fictional crackdown raises arrests while survey victimization stays flat. Options: 1) Enforcement effect 2) Crime rate 3) NIBRS 4) Dark figure 5) Clearance rate\",\n\"CALL - A fictional headline reports a 100 percent rise from two incidents to four. Options: 1) Base rate problem 2) Triangulation 3) NIBRS 4) Clearance rate 5) Dark figure\",\n\"CALL - A fictional survey cannot count homicides because victims cannot be interviewed. Options: 1) Survey limit 2) NIBRS strength 3) Clearance rate 4) Crime rate 5) Dark figure\",\n\"CALL - A fictional analyst states which source, offenses, places, and years a claim uses. Options: 1) Critical reading 2) Clearance rate 3) Dark figure 4) UCR 5) NIBRS\",\n\"CALL - A fictional summary program collected monthly totals before incident-based reporting. Options: 1) NIBRS 2) UCR 3) Victimization survey 4) Triangulation 5) Clearance rate\",\n",
    "rows": [
      {
        "label": "CALL - Fictional thefts never reported to police appear in no official count. Options: 1) Dark figure of crime 2) Clearance rate 3) Crime rate 4) Triangulation 5) NIBRS",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "crime-data_0",
            "expected": 1,
            "hint": "Unrecorded offenses form this gap."
          }
        ]
      },
      {
        "label": "CALL - A fictional agency submits incident records with victim, weapon, and circumstances. Options: 1) UCR summary 2) NIBRS 3) Victimization survey 4) Clearance rate 5) Dark figure",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "crime-data_1",
            "expected": 2,
            "hint": "Incident-level detail is the key."
          }
        ]
      },
      {
        "label": "CALL - Interviewers ask fictional households about crimes experienced in six months. Options: 1) NIBRS 2) UCR 3) Victimization survey 4) Clearance rate 5) Crime rate",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "crime-data_2",
            "expected": 3,
            "hint": "Households are surveyed directly."
          }
        ]
      },
      {
        "label": "CALL - A fictional analyst compares cities using offenses per 100,000 residents. Options: 1) Raw count 2) Crime rate 3) Clearance rate 4) Dark figure 5) Triangulation",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "crime-data_3",
            "expected": 2,
            "hint": "Population adjustment defines this."
          }
        ]
      },
      {
        "label": "CALL - A fictional department solved 30 percent of reported burglaries by arrest. Options: 1) Crime rate 2) Dark figure 3) Clearance rate 4) NIBRS 5) Triangulation",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "crime-data_4",
            "expected": 3,
            "hint": "Solved share is the clue."
          }
        ]
      },
      {
        "label": "CALL - A fictional researcher checks police data against survey data before concluding theft fell. Options: 1) Triangulation 2) Clearance rate 3) Dark figure 4) UCR 5) Crime rate",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "crime-data_5",
            "expected": 1,
            "hint": "Independent sources are compared."
          }
        ]
      },
      {
        "label": "CALL - A fictional trend jumps the year agencies switch reporting systems. Options: 1) Real surge 2) Coverage change 3) Clearance rate 4) Triangulation 5) Dark figure",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "crime-data_6",
            "expected": 2,
            "hint": "Administrative change can move totals."
          }
        ]
      },
      {
        "label": "CALL - A fictional crackdown raises arrests while survey victimization stays flat. Options: 1) Enforcement effect 2) Crime rate 3) NIBRS 4) Dark figure 5) Clearance rate",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "crime-data_7",
            "expected": 1,
            "hint": "Arrests measure enforcement too."
          }
        ]
      },
      {
        "label": "CALL - A fictional headline reports a 100 percent rise from two incidents to four. Options: 1) Base rate problem 2) Triangulation 3) NIBRS 4) Clearance rate 5) Dark figure",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "crime-data_8",
            "expected": 1,
            "hint": "Small bases inflate percentages."
          }
        ]
      },
      {
        "label": "CALL - A fictional survey cannot count homicides because victims cannot be interviewed. Options: 1) Survey limit 2) NIBRS strength 3) Clearance rate 4) Crime rate 5) Dark figure",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "crime-data_9",
            "expected": 1,
            "hint": "This is a known survey blind spot."
          }
        ]
      },
      {
        "label": "CALL - A fictional analyst states which source, offenses, places, and years a claim uses. Options: 1) Critical reading 2) Clearance rate 3) Dark figure 4) UCR 5) NIBRS",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "crime-data_10",
            "expected": 1,
            "hint": "These questions test a claim."
          }
        ]
      },
      {
        "label": "CALL - A fictional summary program collected monthly totals before incident-based reporting. Options: 1) NIBRS 2) UCR 3) Victimization survey 4) Triangulation 5) Clearance rate",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "crime-data_11",
            "expected": 2,
            "hint": "This was the older summary system."
          }
        ]
      }
    ]
  }
];
