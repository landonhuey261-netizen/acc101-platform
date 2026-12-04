// crj108 — Scenario labs.
module.exports = [
  {
    "id": "rates-and-averages",
    "title": "Rates & Averages Computation Lab",
    "introHtml": "<p>A fictional analyst is summarizing supervision data. Compute each value exactly as described.</p>",
    "taskHtml": "<p>Enter the computed value for each row. Show your work on the CSV workpaper if you wish.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "rates-and-averages.csv",
    "csv": "Decision point,Your answer\n\"COMPUTED - Values: 2, 4, 6, 8. Enter the mean.\",\n\"COMPUTED - Values: 3, 5, 9, 11. Enter the median.\",\n\"COMPUTED - 18 of 60 participants completed a program. Enter the percent completed.\",\n\"COMPUTED - 45 events in a population of 15,000. Enter the rate per 1,000 residents.\",\n\"COMPUTED - Values: 4, 7, 7, 10. Enter the mode.\",\n\"COMPUTED - Values: 12, 5, 19, 8. Enter the range.\",\n\"COMPUTED - A count rises from 80 to 100. Enter the percent increase.\",\n\"COMPUTED - 36 of 48 cases met a deadline. Enter the percent meeting the deadline.\",\n\"COMPUTED - Values: 10, 15, 20, 25, 30. Enter the mean.\",\n\"COMPUTED - Values: 6, 9, 12, 15, 18. Enter the median.\",\n\"COMPUTED - 24 events in a population of 8,000. Enter the rate per 10,000 residents.\",\n\"COMPUTED - A program group has an 18 percent outcome rate and a comparison group has 24 percent. Enter the difference in percentage points.\",\n",
    "rows": [
      {
        "label": "COMPUTED - Values: 2, 4, 6, 8. Enter the mean.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rates-and-averages_0",
            "expected": 5,
            "hint": "Add the values and divide by four."
          }
        ]
      },
      {
        "label": "COMPUTED - Values: 3, 5, 9, 11. Enter the median.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rates-and-averages_1",
            "expected": 7,
            "hint": "Average the two middle values, 5 and 9."
          }
        ]
      },
      {
        "label": "COMPUTED - 18 of 60 participants completed a program. Enter the percent completed.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rates-and-averages_2",
            "expected": 30,
            "hint": "18 divided by 60, multiplied by 100."
          }
        ]
      },
      {
        "label": "COMPUTED - 45 events in a population of 15,000. Enter the rate per 1,000 residents.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rates-and-averages_3",
            "expected": 3,
            "hint": "45 divided by 15,000, multiplied by 1,000."
          }
        ]
      },
      {
        "label": "COMPUTED - Values: 4, 7, 7, 10. Enter the mode.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rates-and-averages_4",
            "expected": 7,
            "hint": "The mode is the most frequent value."
          }
        ]
      },
      {
        "label": "COMPUTED - Values: 12, 5, 19, 8. Enter the range.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rates-and-averages_5",
            "expected": 14,
            "hint": "Maximum 19 minus minimum 5."
          }
        ]
      },
      {
        "label": "COMPUTED - A count rises from 80 to 100. Enter the percent increase.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rates-and-averages_6",
            "expected": 25,
            "hint": "The increase of 20 divided by the starting 80, multiplied by 100."
          }
        ]
      },
      {
        "label": "COMPUTED - 36 of 48 cases met a deadline. Enter the percent meeting the deadline.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rates-and-averages_7",
            "expected": 75,
            "hint": "36 divided by 48, multiplied by 100."
          }
        ]
      },
      {
        "label": "COMPUTED - Values: 10, 15, 20, 25, 30. Enter the mean.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rates-and-averages_8",
            "expected": 20,
            "hint": "The sum is 100, divided by five values."
          }
        ]
      },
      {
        "label": "COMPUTED - Values: 6, 9, 12, 15, 18. Enter the median.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rates-and-averages_9",
            "expected": 12,
            "hint": "The middle value of five ordered values."
          }
        ]
      },
      {
        "label": "COMPUTED - 24 events in a population of 8,000. Enter the rate per 10,000 residents.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rates-and-averages_10",
            "expected": 30,
            "hint": "24 divided by 8,000, multiplied by 10,000."
          }
        ]
      },
      {
        "label": "COMPUTED - A program group has an 18 percent outcome rate and a comparison group has 24 percent. Enter the difference in percentage points.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rates-and-averages_11",
            "expected": 6,
            "hint": "24 minus 18 equals 6 percentage points."
          }
        ]
      }
    ]
  },
  {
    "id": "design-identification",
    "title": "Study Design Identification Lab",
    "introHtml": "<p>A fictional class reviews short study descriptions. Identify the design element in each row.</p>",
    "taskHtml": "<p>Enter the number of the best answer from the options printed in each row.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "design-identification.csv",
    "csv": "Decision point,Your answer\n\"CALL - A fictional study randomly assigns reminder texts and measures court attendance. The outcome is the: 1) Independent variable 2) Dependent variable 3) Sampling frame 4) Mode\",\n\"CALL - In the same fictional study, reminder texts are the: 1) Dependent variable 2) Independent variable 3) Median 4) Population\",\n\"CALL - Participants are placed into conditions by coin flip. This is: 1) Random sampling 2) Random assignment 3) Replication 4) Attrition\",\n\"CALL - A fictional survey finds two measures rise together with no manipulation. The design is: 1) Experimental 2) Correlational 3) Randomized trial 4) Case study\",\n\"CALL - A fictional program group starts with lower risk than the comparison group. This threatens: 1) Internal validity through selection bias 2) The mode 3) The sampling frame only 4) Nothing\",\n\"CALL - A fictional study counts a missed appointment only when no notice was given. This is an: 1) Operational definition 2) Theory 3) Population 4) Effect size\",\n\"CALL - Two counties adopt a policy in different years and outcomes are compared. This is a: 1) Quasi-experiment 2) Randomized trial 3) Survey 4) Case study\",\n\"CALL - A fictional sample includes only program completers. The main concern is: 1) Sampling bias 2) Random assignment 3) Replication 4) High validity\",\n\"CALL - A fictional questionnaire asks whether staff are helpful and available in one item. The flaw is: 1) Double-barreled question 2) Random sampling 3) High response rate 4) Replication\",\n\"CALL - A fictional tool gives similar scores across trained raters. This supports: 1) Reliability 2) Causation 3) Sampling bias 4) Attrition\",\n\"CALL - A fictional attendance count is used to claim behavior change without other evidence. The concern is: 1) Validity 2) Mode 3) Range 4) Geocoding\",\n\"CALL - A fictional report gives an effect range rather than one exact number. This is a: 1) Confidence interval 2) Mode 3) Sampling frame 4) Hypothesis\",\n",
    "rows": [
      {
        "label": "CALL - A fictional study randomly assigns reminder texts and measures court attendance. The outcome is the: 1) Independent variable 2) Dependent variable 3) Sampling frame 4) Mode",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "design-identification_0",
            "expected": 2,
            "hint": "Attendance is the measured outcome."
          }
        ]
      },
      {
        "label": "CALL - In the same fictional study, reminder texts are the: 1) Dependent variable 2) Independent variable 3) Median 4) Population",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "design-identification_1",
            "expected": 2,
            "hint": "The manipulated factor is the independent variable."
          }
        ]
      },
      {
        "label": "CALL - Participants are placed into conditions by coin flip. This is: 1) Random sampling 2) Random assignment 3) Replication 4) Attrition",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "design-identification_2",
            "expected": 2,
            "hint": "Chance placement into conditions is random assignment."
          }
        ]
      },
      {
        "label": "CALL - A fictional survey finds two measures rise together with no manipulation. The design is: 1) Experimental 2) Correlational 3) Randomized trial 4) Case study",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "design-identification_3",
            "expected": 2,
            "hint": "No manipulation means the relationship is correlational."
          }
        ]
      },
      {
        "label": "CALL - A fictional program group starts with lower risk than the comparison group. This threatens: 1) Internal validity through selection bias 2) The mode 3) The sampling frame only 4) Nothing",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "design-identification_4",
            "expected": 1,
            "hint": "Unequal starting risk is selection bias."
          }
        ]
      },
      {
        "label": "CALL - A fictional study counts a missed appointment only when no notice was given. This is an: 1) Operational definition 2) Theory 3) Population 4) Effect size",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "design-identification_5",
            "expected": 1,
            "hint": "It states exactly how the concept is measured."
          }
        ]
      },
      {
        "label": "CALL - Two counties adopt a policy in different years and outcomes are compared. This is a: 1) Quasi-experiment 2) Randomized trial 3) Survey 4) Case study",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "design-identification_6",
            "expected": 1,
            "hint": "Comparison without random assignment is quasi-experimental."
          }
        ]
      },
      {
        "label": "CALL - A fictional sample includes only program completers. The main concern is: 1) Sampling bias 2) Random assignment 3) Replication 4) High validity",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "design-identification_7",
            "expected": 1,
            "hint": "Completers differ systematically from all starters."
          }
        ]
      },
      {
        "label": "CALL - A fictional questionnaire asks whether staff are helpful and available in one item. The flaw is: 1) Double-barreled question 2) Random sampling 3) High response rate 4) Replication",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "design-identification_8",
            "expected": 1,
            "hint": "One item asks about two things."
          }
        ]
      },
      {
        "label": "CALL - A fictional tool gives similar scores across trained raters. This supports: 1) Reliability 2) Causation 3) Sampling bias 4) Attrition",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "design-identification_9",
            "expected": 1,
            "hint": "Consistency across raters supports reliability."
          }
        ]
      },
      {
        "label": "CALL - A fictional attendance count is used to claim behavior change without other evidence. The concern is: 1) Validity 2) Mode 3) Range 4) Geocoding",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "design-identification_10",
            "expected": 1,
            "hint": "Attendance may not measure behavior change."
          }
        ]
      },
      {
        "label": "CALL - A fictional report gives an effect range rather than one exact number. This is a: 1) Confidence interval 2) Mode 3) Sampling frame 4) Hypothesis",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "design-identification_11",
            "expected": 1,
            "hint": "A range of compatible values is a confidence interval."
          }
        ]
      }
    ]
  },
  {
    "id": "program-evaluation",
    "title": "Program Evaluation Lab",
    "introHtml": "<p>A fictional agency evaluates a supervision program. Compute outcomes and choose sound interpretations.</p>",
    "taskHtml": "<p>Enter the computed value or option number for each row.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "program-evaluation.csv",
    "csv": "Decision point,Your answer\n\"COMPUTED - 30 of 100 program participants were reconvicted. Enter the percent reconvicted.\",\n\"COMPUTED - 40 of 100 comparison participants were reconvicted. Enter the percent reconvicted.\",\n\"COMPUTED - Program rate 30 percent, comparison rate 40 percent. Enter the absolute difference in percentage points.\",\n\"COMPUTED - Program rate 30 percent, comparison rate 40 percent. Enter the relative reduction as a percent of the comparison rate.\",\n\"COMPUTED - 72 of 90 enrolled participants completed. Enter the percent completing.\",\n\"COMPUTED - Session counts: 8, 10, 12, 10. Enter the mean number of sessions.\",\n\"CALL - A fictional evaluation tracks attendance and session quality. This is: 1) Process evaluation 2) Outcome evaluation 3) Random sampling 4) Replication\",\n\"CALL - A fictional evaluation compares employment six months after release. This is: 1) Outcome evaluation 2) Process evaluation 3) Sampling frame 4) Mode\",\n\"CALL - A fictional program loses higher-risk participants before follow-up. The concern is: 1) Attrition bias 2) Higher validity 3) Replication 4) Random assignment\",\n\"CALL - A fictional report claims causation from a simple correlation. The error is: 1) Ignoring confounders 2) Using a denominator 3) Reporting a median 4) Peer review\",\n\"COMPUTED - A rate falls from 50 percent to 40 percent. Enter the difference in percentage points.\",\n\"COMPUTED - A rate falls from 50 percent to 40 percent. Enter the relative reduction as a percent.\",\n",
    "rows": [
      {
        "label": "COMPUTED - 30 of 100 program participants were reconvicted. Enter the percent reconvicted.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "program-evaluation_0",
            "expected": 30,
            "hint": "30 divided by 100, multiplied by 100."
          }
        ]
      },
      {
        "label": "COMPUTED - 40 of 100 comparison participants were reconvicted. Enter the percent reconvicted.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "program-evaluation_1",
            "expected": 40,
            "hint": "40 divided by 100, multiplied by 100."
          }
        ]
      },
      {
        "label": "COMPUTED - Program rate 30 percent, comparison rate 40 percent. Enter the absolute difference in percentage points.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "program-evaluation_2",
            "expected": 10,
            "hint": "40 minus 30 equals 10 percentage points."
          }
        ]
      },
      {
        "label": "COMPUTED - Program rate 30 percent, comparison rate 40 percent. Enter the relative reduction as a percent of the comparison rate.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "program-evaluation_3",
            "expected": 25,
            "hint": "10 divided by 40, multiplied by 100."
          }
        ]
      },
      {
        "label": "COMPUTED - 72 of 90 enrolled participants completed. Enter the percent completing.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "program-evaluation_4",
            "expected": 80,
            "hint": "72 divided by 90, multiplied by 100."
          }
        ]
      },
      {
        "label": "COMPUTED - Session counts: 8, 10, 12, 10. Enter the mean number of sessions.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "program-evaluation_5",
            "expected": 10,
            "hint": "The sum is 40, divided by four."
          }
        ]
      },
      {
        "label": "CALL - A fictional evaluation tracks attendance and session quality. This is: 1) Process evaluation 2) Outcome evaluation 3) Random sampling 4) Replication",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "program-evaluation_6",
            "expected": 1,
            "hint": "Attendance and fidelity are process measures."
          }
        ]
      },
      {
        "label": "CALL - A fictional evaluation compares employment six months after release. This is: 1) Outcome evaluation 2) Process evaluation 3) Sampling frame 4) Mode",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "program-evaluation_7",
            "expected": 1,
            "hint": "Employment after release is an outcome."
          }
        ]
      },
      {
        "label": "CALL - A fictional program loses higher-risk participants before follow-up. The concern is: 1) Attrition bias 2) Higher validity 3) Replication 4) Random assignment",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "program-evaluation_8",
            "expected": 1,
            "hint": "Unequal loss distorts comparisons."
          }
        ]
      },
      {
        "label": "CALL - A fictional report claims causation from a simple correlation. The error is: 1) Ignoring confounders 2) Using a denominator 3) Reporting a median 4) Peer review",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "program-evaluation_9",
            "expected": 1,
            "hint": "Correlation alone cannot rule out third variables."
          }
        ]
      },
      {
        "label": "COMPUTED - A rate falls from 50 percent to 40 percent. Enter the difference in percentage points.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "program-evaluation_10",
            "expected": 10,
            "hint": "50 minus 40 equals 10 percentage points."
          }
        ]
      },
      {
        "label": "COMPUTED - A rate falls from 50 percent to 40 percent. Enter the relative reduction as a percent.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "program-evaluation_11",
            "expected": 20,
            "hint": "10 divided by 50, multiplied by 100."
          }
        ]
      }
    ]
  }
];
