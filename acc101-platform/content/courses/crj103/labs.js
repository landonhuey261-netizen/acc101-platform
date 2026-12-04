// crj103 — Scenario labs.
module.exports = [
  {
    "id": "element-analysis",
    "title": "Element Analysis Lab",
    "introHtml": "<p>A fictional statute provides: a person commits theft by knowingly taking another’s property with intent to deprive permanently. Test each fictional scenario against the elements.</p>",
    "taskHtml": "<p>Read each fictional row and enter the number of the element or conclusion that best fits. Use the options printed in every row.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "element-analysis.csv",
    "csv": "Decision point,Your answer\n\"CALL - A fictional person takes a neighbor’s bike knowing it is the neighbor’s and intending to keep it. Options: 1) Theft proved 2) No act 3) No intent 4) Mistake of fact 5) Strict liability\",\n\"CALL - A fictional person takes an identical umbrella honestly believing it is their own. Options: 1) Theft proved 2) No act 3) No intent 4) Felony murder 5) Attempt\",\n\"CALL - A fictional person borrows a tool intending to return it tomorrow. Options: 1) Theft proved 2) No intent to deprive permanently 3) Robbery 4) Burglary 5) Attempt\",\n\"CALL - A fictional person thinks about stealing a bike but does nothing. Options: 1) Theft proved 2) Attempt 3) No actus reus 4) Conspiracy 5) Accomplice\",\n\"CALL - A fictional person waits outside a shop at night with tools, planning to enter and steal. Options: 1) Theft proved 2) Attempt 3) No act 4) Solicitation 5) Duress\",\n\"CALL - A fictional person asks a friend to steal a bike for her. Options: 1) Solicitation 2) Theft proved 3) No act 4) Necessity 5) Mistake\",\n\"CALL - Two fictional people agree to steal bikes and one buys a lock cutter. Options: 1) Attempt 2) Conspiracy 3) Theft proved 4) Duress 5) No act\",\n\"CALL - A fictional lookout warns a thief when staff approach, intending the theft to succeed. Options: 1) Principal 2) Accomplice 3) Bystander 4) Attempt 5) Solicitation\",\n\"CALL - A fictional bystander merely watches a theft without helping. Options: 1) Accomplice 2) Principal 3) No accomplice liability 4) Conspiracy 5) Attempt\",\n\"CALL - A fictional person takes property under an imminent threat of deadly harm. Options: 1) Theft proved 2) Duress 3) Mistake 4) Attempt 5) Necessity\",\n\"CALL - A fictional person breaks a cabin lock to escape a lethal storm, taking shelter only. Options: 1) Theft proved 2) Necessity 3) Duress 4) Attempt 5) Robbery\",\n\"CALL - A fictional person takes their own bike from a rack. Options: 1) Theft proved 2) Property of another missing 3) Attempt 4) Robbery 5) Burglary\",\n",
    "rows": [
      {
        "label": "CALL - A fictional person takes a neighbor’s bike knowing it is the neighbor’s and intending to keep it. Options: 1) Theft proved 2) No act 3) No intent 4) Mistake of fact 5) Strict liability",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "element-analysis_0",
            "expected": 1,
            "hint": "All elements are present."
          }
        ]
      },
      {
        "label": "CALL - A fictional person takes an identical umbrella honestly believing it is their own. Options: 1) Theft proved 2) No act 3) No intent 4) Felony murder 5) Attempt",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "element-analysis_1",
            "expected": 3,
            "hint": "The mental element fails."
          }
        ]
      },
      {
        "label": "CALL - A fictional person borrows a tool intending to return it tomorrow. Options: 1) Theft proved 2) No intent to deprive permanently 3) Robbery 4) Burglary 5) Attempt",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "element-analysis_2",
            "expected": 2,
            "hint": "Permanent deprivation is required."
          }
        ]
      },
      {
        "label": "CALL - A fictional person thinks about stealing a bike but does nothing. Options: 1) Theft proved 2) Attempt 3) No actus reus 4) Conspiracy 5) Accomplice",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "element-analysis_3",
            "expected": 3,
            "hint": "Thoughts alone are not crimes."
          }
        ]
      },
      {
        "label": "CALL - A fictional person waits outside a shop at night with tools, planning to enter and steal. Options: 1) Theft proved 2) Attempt 3) No act 4) Solicitation 5) Duress",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "element-analysis_4",
            "expected": 2,
            "hint": "A substantial step plus intent."
          }
        ]
      },
      {
        "label": "CALL - A fictional person asks a friend to steal a bike for her. Options: 1) Solicitation 2) Theft proved 3) No act 4) Necessity 5) Mistake",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "element-analysis_5",
            "expected": 1,
            "hint": "The request completes this offense."
          }
        ]
      },
      {
        "label": "CALL - Two fictional people agree to steal bikes and one buys a lock cutter. Options: 1) Attempt 2) Conspiracy 3) Theft proved 4) Duress 5) No act",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "element-analysis_6",
            "expected": 2,
            "hint": "Agreement plus an overt act."
          }
        ]
      },
      {
        "label": "CALL - A fictional lookout warns a thief when staff approach, intending the theft to succeed. Options: 1) Principal 2) Accomplice 3) Bystander 4) Attempt 5) Solicitation",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "element-analysis_7",
            "expected": 2,
            "hint": "Intentional aid makes this party liable."
          }
        ]
      },
      {
        "label": "CALL - A fictional bystander merely watches a theft without helping. Options: 1) Accomplice 2) Principal 3) No accomplice liability 4) Conspiracy 5) Attempt",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "element-analysis_8",
            "expected": 3,
            "hint": "Mere presence is not enough."
          }
        ]
      },
      {
        "label": "CALL - A fictional person takes property under an imminent threat of deadly harm. Options: 1) Theft proved 2) Duress 3) Mistake 4) Attempt 5) Necessity",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "element-analysis_9",
            "expected": 2,
            "hint": "Compulsion by threat excuses."
          }
        ]
      },
      {
        "label": "CALL - A fictional person breaks a cabin lock to escape a lethal storm, taking shelter only. Options: 1) Theft proved 2) Necessity 3) Duress 4) Attempt 5) Robbery",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "element-analysis_10",
            "expected": 2,
            "hint": "The greater harm is avoided."
          }
        ]
      },
      {
        "label": "CALL - A fictional person takes their own bike from a rack. Options: 1) Theft proved 2) Property of another missing 3) Attempt 4) Robbery 5) Burglary",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "element-analysis_11",
            "expected": 2,
            "hint": "The property element fails."
          }
        ]
      }
    ]
  },
  {
    "id": "mens-rea-classification",
    "title": "Mens Rea Classification Lab",
    "introHtml": "<p>Classify the mental state in each fictional scenario using the four Model Penal Code levels.</p>",
    "taskHtml": "<p>Read each fictional row and enter the number of the best-fitting mental state. Use the options printed in every row.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "mens-rea-classification.csv",
    "csv": "Decision point,Your answer\n\"CALL - A fictional person plans for days to damage a rival’s car. Options: 1) Purpose 2) Knowledge 3) Recklessness 4) Negligence\",\n\"CALL - A fictional seller is practically certain goods are stolen and sells them. Options: 1) Purpose 2) Knowledge 3) Recklessness 4) Negligence\",\n\"CALL - A fictional driver sees children nearby and speeds anyway. Options: 1) Purpose 2) Knowledge 3) Recklessness 4) Negligence\",\n\"CALL - A fictional worker fails to notice a risk any reasonable worker would see. Options: 1) Purpose 2) Knowledge 3) Recklessness 4) Negligence\",\n\"CALL - A fictional courier refuses to inspect a package he strongly suspects is contraband. Options: 1) Negligence 2) Willful blindness 3) Purpose 4) Mistake\",\n\"CALL - A fictional person enters a building intending to steal inside. Options: 1) General intent 2) Specific intent 3) Negligence 4) Strict liability\",\n\"CALL - A fictional vendor is fined for selling without a permit regardless of intent. Options: 1) Purpose 2) Recklessness 3) Strict liability 4) Knowledge\",\n\"CALL - A fictional person takes an umbrella honestly believing it is theirs. Options: 1) Purpose 2) Mistake negating intent 3) Recklessness 4) Knowledge\",\n\"CALL - A fictional actor wants a result and knows it will certainly follow. Options: 1) Purpose 2) Negligence 3) Recklessness 4) Mistake\",\n\"CALL - A fictional hunter fires toward rustling brush without checking, aware someone might be there. Options: 1) Purpose 2) Knowledge 3) Recklessness 4) Negligence\",\n\"CALL - A fictional homeowner leaves a pool gate open, unaware of a risk a reasonable owner would see. Options: 1) Purpose 2) Knowledge 3) Recklessness 4) Negligence\",\n\"CALL - A fictional person acts to help a friend, the reason for the act, while intending the act itself. Options: 1) Motive 2) Mens rea 3) Actus reus 4) Causation\",\n",
    "rows": [
      {
        "label": "CALL - A fictional person plans for days to damage a rival’s car. Options: 1) Purpose 2) Knowledge 3) Recklessness 4) Negligence",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mens-rea-classification_0",
            "expected": 1,
            "hint": "A conscious objective is shown."
          }
        ]
      },
      {
        "label": "CALL - A fictional seller is practically certain goods are stolen and sells them. Options: 1) Purpose 2) Knowledge 3) Recklessness 4) Negligence",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mens-rea-classification_1",
            "expected": 2,
            "hint": "Practical certainty defines this level."
          }
        ]
      },
      {
        "label": "CALL - A fictional driver sees children nearby and speeds anyway. Options: 1) Purpose 2) Knowledge 3) Recklessness 4) Negligence",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mens-rea-classification_2",
            "expected": 3,
            "hint": "The risk is seen and disregarded."
          }
        ]
      },
      {
        "label": "CALL - A fictional worker fails to notice a risk any reasonable worker would see. Options: 1) Purpose 2) Knowledge 3) Recklessness 4) Negligence",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mens-rea-classification_3",
            "expected": 4,
            "hint": "The risk is not perceived."
          }
        ]
      },
      {
        "label": "CALL - A fictional courier refuses to inspect a package he strongly suspects is contraband. Options: 1) Negligence 2) Willful blindness 3) Purpose 4) Mistake",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mens-rea-classification_4",
            "expected": 2,
            "hint": "Deliberate avoidance is the key."
          }
        ]
      },
      {
        "label": "CALL - A fictional person enters a building intending to steal inside. Options: 1) General intent 2) Specific intent 3) Negligence 4) Strict liability",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mens-rea-classification_5",
            "expected": 2,
            "hint": "A further result is intended."
          }
        ]
      },
      {
        "label": "CALL - A fictional vendor is fined for selling without a permit regardless of intent. Options: 1) Purpose 2) Recklessness 3) Strict liability 4) Knowledge",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mens-rea-classification_6",
            "expected": 3,
            "hint": "No mental state is required."
          }
        ]
      },
      {
        "label": "CALL - A fictional person takes an umbrella honestly believing it is theirs. Options: 1) Purpose 2) Mistake negating intent 3) Recklessness 4) Knowledge",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mens-rea-classification_7",
            "expected": 2,
            "hint": "The belief defeats the mental element."
          }
        ]
      },
      {
        "label": "CALL - A fictional actor wants a result and knows it will certainly follow. Options: 1) Purpose 2) Negligence 3) Recklessness 4) Mistake",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mens-rea-classification_8",
            "expected": 1,
            "hint": "Desire plus certainty is the highest level."
          }
        ]
      },
      {
        "label": "CALL - A fictional hunter fires toward rustling brush without checking, aware someone might be there. Options: 1) Purpose 2) Knowledge 3) Recklessness 4) Negligence",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mens-rea-classification_9",
            "expected": 3,
            "hint": "Awareness of risk is present."
          }
        ]
      },
      {
        "label": "CALL - A fictional homeowner leaves a pool gate open, unaware of a risk a reasonable owner would see. Options: 1) Purpose 2) Knowledge 3) Recklessness 4) Negligence",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mens-rea-classification_10",
            "expected": 4,
            "hint": "Failure to perceive the risk."
          }
        ]
      },
      {
        "label": "CALL - A fictional person acts to help a friend, the reason for the act, while intending the act itself. Options: 1) Motive 2) Mens rea 3) Actus reus 4) Causation",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mens-rea-classification_11",
            "expected": 1,
            "hint": "Why the person acted is this concept."
          }
        ]
      }
    ]
  },
  {
    "id": "offense-classification",
    "title": "Offense Classification Lab",
    "introHtml": "<p>Classify each fictional scenario under the offense categories from this course.</p>",
    "taskHtml": "<p>Read each fictional row and enter the number of the best-fitting offense. Use the options printed in every row.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "offense-classification.csv",
    "csv": "Decision point,Your answer\n\"CALL - A fictional person threatens a clerk and takes register money. Options: 1) Larceny 2) Robbery 3) Burglary 4) Extortion 5) Assault\",\n\"CALL - A fictional person enters a closed shop at night intending to steal. Options: 1) Larceny 2) Robbery 3) Burglary 4) Extortion 5) Assault\",\n\"CALL - A fictional person demands money by threatening to reveal secrets next week. Options: 1) Robbery 2) Extortion 3) Larceny 4) Burglary 5) Battery\",\n\"CALL - A fictional person swings a bottle at another, who ducks in fear. Options: 1) Battery 2) Assault 3) Robbery 4) Larceny 5) Arson\",\n\"CALL - A fictional person shoves a stranger to the ground. Options: 1) Assault 2) Battery 3) Robbery 4) Burglary 5) Extortion\",\n\"CALL - A fictional person takes a neighbor’s tools intending to keep them. Options: 1) Larceny 2) Robbery 3) Burglary 4) Arson 5) Assault\",\n\"CALL - A fictional person maliciously sets fire to a warehouse. Options: 1) Burglary 2) Arson 3) Larceny 4) Robbery 5) Assault\",\n\"CALL - A fictional treasurer pockets donations entrusted to her. Options: 1) Larceny 2) Embezzlement 3) Robbery 4) Burglary 5) Extortion\",\n\"CALL - A fictional seller invents investment returns to obtain client money. Options: 1) Fraud 2) Larceny 3) Robbery 4) Burglary 5) Assault\",\n\"CALL - A fictional death occurs during an armed robbery though unintended. Options: 1) Manslaughter 2) Felony murder 3) Assault 4) Robbery only 5) No liability\",\n\"CALL - A fictional person kills in sudden passion after adequate provocation. Options: 1) Murder 2) Voluntary manslaughter 3) Involuntary manslaughter 4) Assault 5) No liability\",\n\"CALL - A fictional death results from grossly negligent equipment handling. Options: 1) Murder 2) Voluntary manslaughter 3) Involuntary manslaughter 4) Robbery 5) No liability\",\n",
    "rows": [
      {
        "label": "CALL - A fictional person threatens a clerk and takes register money. Options: 1) Larceny 2) Robbery 3) Burglary 4) Extortion 5) Assault",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "offense-classification_0",
            "expected": 2,
            "hint": "Force against a person to take property."
          }
        ]
      },
      {
        "label": "CALL - A fictional person enters a closed shop at night intending to steal. Options: 1) Larceny 2) Robbery 3) Burglary 4) Extortion 5) Assault",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "offense-classification_1",
            "expected": 3,
            "hint": "Entry with intent is the crux."
          }
        ]
      },
      {
        "label": "CALL - A fictional person demands money by threatening to reveal secrets next week. Options: 1) Robbery 2) Extortion 3) Larceny 4) Burglary 5) Battery",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "offense-classification_2",
            "expected": 2,
            "hint": "Future threats define this offense."
          }
        ]
      },
      {
        "label": "CALL - A fictional person swings a bottle at another, who ducks in fear. Options: 1) Battery 2) Assault 3) Robbery 4) Larceny 5) Arson",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "offense-classification_3",
            "expected": 2,
            "hint": "Apprehension without contact."
          }
        ]
      },
      {
        "label": "CALL - A fictional person shoves a stranger to the ground. Options: 1) Assault 2) Battery 3) Robbery 4) Burglary 5) Extortion",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "offense-classification_4",
            "expected": 2,
            "hint": "Actual unlawful touching occurred."
          }
        ]
      },
      {
        "label": "CALL - A fictional person takes a neighbor’s tools intending to keep them. Options: 1) Larceny 2) Robbery 3) Burglary 4) Arson 5) Assault",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "offense-classification_5",
            "expected": 1,
            "hint": "Taking with intent to deprive."
          }
        ]
      },
      {
        "label": "CALL - A fictional person maliciously sets fire to a warehouse. Options: 1) Burglary 2) Arson 3) Larceny 4) Robbery 5) Assault",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "offense-classification_6",
            "expected": 2,
            "hint": "Malicious burning of a structure."
          }
        ]
      },
      {
        "label": "CALL - A fictional treasurer pockets donations entrusted to her. Options: 1) Larceny 2) Embezzlement 3) Robbery 4) Burglary 5) Extortion",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "offense-classification_7",
            "expected": 2,
            "hint": "Conversion by one lawfully in possession."
          }
        ]
      },
      {
        "label": "CALL - A fictional seller invents investment returns to obtain client money. Options: 1) Fraud 2) Larceny 3) Robbery 4) Burglary 5) Assault",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "offense-classification_8",
            "expected": 1,
            "hint": "Deception obtains the property."
          }
        ]
      },
      {
        "label": "CALL - A fictional death occurs during an armed robbery though unintended. Options: 1) Manslaughter 2) Felony murder 3) Assault 4) Robbery only 5) No liability",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "offense-classification_9",
            "expected": 2,
            "hint": "Death during a predicate felony."
          }
        ]
      },
      {
        "label": "CALL - A fictional person kills in sudden passion after adequate provocation. Options: 1) Murder 2) Voluntary manslaughter 3) Involuntary manslaughter 4) Assault 5) No liability",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "offense-classification_10",
            "expected": 2,
            "hint": "Provocation mitigates the killing."
          }
        ]
      },
      {
        "label": "CALL - A fictional death results from grossly negligent equipment handling. Options: 1) Murder 2) Voluntary manslaughter 3) Involuntary manslaughter 4) Robbery 5) No liability",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "offense-classification_11",
            "expected": 3,
            "hint": "Unintentional killing through gross negligence."
          }
        ]
      }
    ]
  }
];
