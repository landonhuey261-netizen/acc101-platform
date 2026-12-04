// psy112 — Scenario labs.
module.exports = [
  {
    "id": "selection-fairness-lab",
    "title": "Selection Fairness Lab",
    "introHtml": "<p>Fictional hiring data test selection-rate arithmetic and fairness reasoning. Compute rates and choose sound conclusions.</p>",
    "taskHtml": "<p>For COMPUTED rows, enter the percentage value without a percent sign. For CALL rows, enter the best option number.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "selection-fairness-lab.csv",
    "csv": "Decision point,Your answer\n\"COMPUTED - Fictional Group A: 40 selected of 100 applicants. Selection rate percent? Enter the value.\",\n\"COMPUTED - Fictional Group B: 20 selected of 100 applicants. Selection rate percent? Enter the value.\",\n\"COMPUTED - Fictional Group C: 30 selected of 60 applicants. Selection rate percent? Enter the value.\",\n\"COMPUTED - Fictional Group D: 15 selected of 50 applicants. Selection rate percent? Enter the value.\",\n\"COMPUTED - Fictional stage: 45 advance of 90 applicants. Selection rate percent? Enter the value.\",\n\"CALL - Fictional rates differ sharply between groups: 1) Ignore 2) Investigate job relatedness and alternatives 3) Assume intent proven 4) Hide data\",\n\"CALL - Fictional interview uses identical job-based questions and anchored scales: 1) Unstructured 2) Structured 3) Random 4) Illegal everywhere\",\n\"CALL - Fictional criterion includes irrelevant popularity ratings: 1) Valid 2) Contaminated criterion 3) Perfect 4) Adverse impact\",\n\"CALL - Fictional hiring relies on one unvalidated quiz alone: 1) Best practice 2) Weak system needing validated multiple predictors 3) Fair by default 4) Job analysis\",\n\"COMPUTED - Fictional Group E: 24 selected of 80 applicants. Selection rate percent? Enter the value.\",\n",
    "rows": [
      {
        "label": "COMPUTED - Fictional Group A: 40 selected of 100 applicants. Selection rate percent? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "selection-fairness-lab_0",
            "expected": 40,
            "hint": "Divide selected by applicants, then multiply by 100."
          }
        ]
      },
      {
        "label": "COMPUTED - Fictional Group B: 20 selected of 100 applicants. Selection rate percent? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "selection-fairness-lab_1",
            "expected": 20,
            "hint": "Twenty hundredths equals twenty percent."
          }
        ]
      },
      {
        "label": "COMPUTED - Fictional Group C: 30 selected of 60 applicants. Selection rate percent? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "selection-fairness-lab_2",
            "expected": 50,
            "hint": "Thirty sixtieths equals one half."
          }
        ]
      },
      {
        "label": "COMPUTED - Fictional Group D: 15 selected of 50 applicants. Selection rate percent? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "selection-fairness-lab_3",
            "expected": 30,
            "hint": "Fifteen fiftieths equals three tenths."
          }
        ]
      },
      {
        "label": "COMPUTED - Fictional stage: 45 advance of 90 applicants. Selection rate percent? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "selection-fairness-lab_4",
            "expected": 50,
            "hint": "Forty-five ninetieths equals one half."
          }
        ]
      },
      {
        "label": "CALL - Fictional rates differ sharply between groups: 1) Ignore 2) Investigate job relatedness and alternatives 3) Assume intent proven 4) Hide data",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "selection-fairness-lab_5",
            "expected": 2,
            "hint": "Disparities trigger investigation duties."
          }
        ]
      },
      {
        "label": "CALL - Fictional interview uses identical job-based questions and anchored scales: 1) Unstructured 2) Structured 3) Random 4) Illegal everywhere",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "selection-fairness-lab_6",
            "expected": 2,
            "hint": "Standardization defines structure."
          }
        ]
      },
      {
        "label": "CALL - Fictional criterion includes irrelevant popularity ratings: 1) Valid 2) Contaminated criterion 3) Perfect 4) Adverse impact",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "selection-fairness-lab_7",
            "expected": 2,
            "hint": "Irrelevant factors contaminate criteria."
          }
        ]
      },
      {
        "label": "CALL - Fictional hiring relies on one unvalidated quiz alone: 1) Best practice 2) Weak system needing validated multiple predictors 3) Fair by default 4) Job analysis",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "selection-fairness-lab_8",
            "expected": 2,
            "hint": "Single unvalidated tools are insufficient."
          }
        ]
      },
      {
        "label": "COMPUTED - Fictional Group E: 24 selected of 80 applicants. Selection rate percent? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "selection-fairness-lab_9",
            "expected": 30,
            "hint": "Twenty-four eightieths equals three tenths."
          }
        ]
      }
    ]
  },
  {
    "id": "team-decision-lab",
    "title": "Team Decision Lab",
    "introHtml": "<p>Fictional teams face decision pitfalls and safety challenges. Choose structured remedies and sound diagnoses.</p>",
    "taskHtml": "<p>For each CALL row, enter the number of the best diagnosis or remedy.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "team-decision-lab.csv",
    "csv": "Decision point,Your answer\n\"CALL - Fictional committee suppresses dissent to preserve harmony: 1) Psychological safety 2) Groupthink 3) Job enrichment 4) Transfer\",\n\"CALL - Fictional member coasts because contributions are hidden: 1) Social loafing 2) Engagement 3) Equity 4) Vigilance\",\n\"CALL - Fictional team needs unshared information surfaced: 1) Discuss shared facts only 2) Solicit unique knowledge explicitly 3) Vote immediately 4) Punish questions\",\n\"CALL - Fictional nurses fear reporting errors: 1) High safety 2) Low psychological safety 3) High engagement 4) Strong culture fit\",\n\"CALL - Fictional team wants independent ideas before discussion: 1) Nominal group technique 2) Groupthink 3) Halo effect 4) Crowding out\",\n\"CALL - Fictional leader inspires vision and considers individuals: 1) Transactional only 2) Transformational leadership 3) Social proof 4) Job analysis\",\n\"CALL - Fictional team has conflicting goals and unclear roles: 1) Effective conditions 2) Missing compelling direction and structure 3) High safety 4) Strong transfer\",\n\"CALL - Fictional discussion pushes views to extremes: 1) Polarization 2) Reappraisal 3) Detachment 4) Benchmarking\",\n\"CALL - Fictional leader punishes messengers of bad news: 1) Builds safety 2) Destroys error reporting 3) Improves validity 4) Enriches jobs\",\n\"CALL - Fictional team building lacks diagnosis: 1) Best practice 2) Generic exercise unlikely to fix root causes 3) Evaluation 4) Pilot\",\n",
    "rows": [
      {
        "label": "CALL - Fictional committee suppresses dissent to preserve harmony: 1) Psychological safety 2) Groupthink 3) Job enrichment 4) Transfer",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "team-decision-lab_0",
            "expected": 2,
            "hint": "Harmony over dissent defines the pitfall."
          }
        ]
      },
      {
        "label": "CALL - Fictional member coasts because contributions are hidden: 1) Social loafing 2) Engagement 3) Equity 4) Vigilance",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "team-decision-lab_1",
            "expected": 1,
            "hint": "Hidden contributions reduce effort."
          }
        ]
      },
      {
        "label": "CALL - Fictional team needs unshared information surfaced: 1) Discuss shared facts only 2) Solicit unique knowledge explicitly 3) Vote immediately 4) Punish questions",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "team-decision-lab_2",
            "expected": 2,
            "hint": "Leaders must invite unshared information."
          }
        ]
      },
      {
        "label": "CALL - Fictional nurses fear reporting errors: 1) High safety 2) Low psychological safety 3) High engagement 4) Strong culture fit",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "team-decision-lab_3",
            "expected": 2,
            "hint": "Fear of punishment signals low safety."
          }
        ]
      },
      {
        "label": "CALL - Fictional team wants independent ideas before discussion: 1) Nominal group technique 2) Groupthink 3) Halo effect 4) Crowding out",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "team-decision-lab_4",
            "expected": 1,
            "hint": "Silent independent generation comes first."
          }
        ]
      },
      {
        "label": "CALL - Fictional leader inspires vision and considers individuals: 1) Transactional only 2) Transformational leadership 3) Social proof 4) Job analysis",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "team-decision-lab_5",
            "expected": 2,
            "hint": "Vision plus consideration identifies the approach."
          }
        ]
      },
      {
        "label": "CALL - Fictional team has conflicting goals and unclear roles: 1) Effective conditions 2) Missing compelling direction and structure 3) High safety 4) Strong transfer",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "team-decision-lab_6",
            "expected": 2,
            "hint": "Goal and role clarity are core conditions."
          }
        ]
      },
      {
        "label": "CALL - Fictional discussion pushes views to extremes: 1) Polarization 2) Reappraisal 3) Detachment 4) Benchmarking",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "team-decision-lab_7",
            "expected": 1,
            "hint": "Extremity shift names the pitfall."
          }
        ]
      },
      {
        "label": "CALL - Fictional leader punishes messengers of bad news: 1) Builds safety 2) Destroys error reporting 3) Improves validity 4) Enriches jobs",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "team-decision-lab_8",
            "expected": 2,
            "hint": "Punishing messengers silences reporting."
          }
        ]
      },
      {
        "label": "CALL - Fictional team building lacks diagnosis: 1) Best practice 2) Generic exercise unlikely to fix root causes 3) Evaluation 4) Pilot",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "team-decision-lab_9",
            "expected": 2,
            "hint": "Interventions must match diagnosed needs."
          }
        ]
      }
    ]
  },
  {
    "id": "career-path-planning-lab",
    "title": "Career Path Planning Lab",
    "introHtml": "<p>Fictional students plan psychology careers. Sequence training steps correctly and identify credential facts.</p>",
    "taskHtml": "<p>For each CALL row, enter the number of the correct step, order, or conclusion.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "career-path-planning-lab.csv",
    "csv": "Decision point,Your answer\n\"CALL - Correct order toward independent psychologist practice: 1) License then degree 2) Graduate degree, supervised hours, exams, state license 3) Certificate only 4) Job first, training never\",\n\"CALL - Fictional posting requires psychologist title: 1) Any certificate suffices 2) Verify doctoral training and state licensure 3) Bachelor degree alone 4) Social media following\",\n\"CALL - Student wants research career preparation: 1) Avoid statistics 2) Build methods, statistics, writing, and research experience 3) Skip mentors 4) Promise admission\",\n\"CALL - Program claims instant licensure without supervision: 1) Trust claim 2) Treat as fraudulent and check licensing board 3) Pay quickly 4) Skip verification\",\n\"CALL - Bachelor graduate seeks appropriate role: 1) Independent therapy 2) Supervised research assistant role 3) Psychologist title use 4) Unlicensed practice\",\n\"CALL - Choosing graduate programs wisely: 1) Ignore accreditation 2) Verify accreditation, outcomes, and licensure eligibility 3) Choose by slogans 4) Assume guarantees\",\n\"CALL - Practicum purpose: 1) Independent practice 2) Supervised skill building with client protection 3) Fee collection 4) Title use\",\n\"CALL - This foundations course grants: 1) Licensure 2) College credit 3) Knowledge and planning skills only 4) Job qualification\",\n\"CALL - Career exploration first step: 1) Random applications 2) Self-assessment plus informational interviews 3) Credential misrepresentation 4) Fee payment\",\n\"CALL - Continuing education purpose: 1) Replace licensure 2) Maintain competence after licensure 3) Avoid supervision forever 4) Grant titles\",\n",
    "rows": [
      {
        "label": "CALL - Correct order toward independent psychologist practice: 1) License then degree 2) Graduate degree, supervised hours, exams, state license 3) Certificate only 4) Job first, training never",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "career-path-planning-lab_0",
            "expected": 2,
            "hint": "Degree and supervision precede licensure."
          }
        ]
      },
      {
        "label": "CALL - Fictional posting requires psychologist title: 1) Any certificate suffices 2) Verify doctoral training and state licensure 3) Bachelor degree alone 4) Social media following",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "career-path-planning-lab_1",
            "expected": 2,
            "hint": "Titles are legally regulated."
          }
        ]
      },
      {
        "label": "CALL - Student wants research career preparation: 1) Avoid statistics 2) Build methods, statistics, writing, and research experience 3) Skip mentors 4) Promise admission",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "career-path-planning-lab_2",
            "expected": 2,
            "hint": "Research paths reward methods training."
          }
        ]
      },
      {
        "label": "CALL - Program claims instant licensure without supervision: 1) Trust claim 2) Treat as fraudulent and check licensing board 3) Pay quickly 4) Skip verification",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "career-path-planning-lab_3",
            "expected": 2,
            "hint": "Shortcuts contradict supervised training requirements."
          }
        ]
      },
      {
        "label": "CALL - Bachelor graduate seeks appropriate role: 1) Independent therapy 2) Supervised research assistant role 3) Psychologist title use 4) Unlicensed practice",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "career-path-planning-lab_4",
            "expected": 2,
            "hint": "Bachelor roles operate under supervision."
          }
        ]
      },
      {
        "label": "CALL - Choosing graduate programs wisely: 1) Ignore accreditation 2) Verify accreditation, outcomes, and licensure eligibility 3) Choose by slogans 4) Assume guarantees",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "career-path-planning-lab_5",
            "expected": 2,
            "hint": "Primary sources anchor program decisions."
          }
        ]
      },
      {
        "label": "CALL - Practicum purpose: 1) Independent practice 2) Supervised skill building with client protection 3) Fee collection 4) Title use",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "career-path-planning-lab_6",
            "expected": 2,
            "hint": "Supervision protects clients during training."
          }
        ]
      },
      {
        "label": "CALL - This foundations course grants: 1) Licensure 2) College credit 3) Knowledge and planning skills only 4) Job qualification",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "career-path-planning-lab_7",
            "expected": 3,
            "hint": "Course limits were stated from the start."
          }
        ]
      },
      {
        "label": "CALL - Career exploration first step: 1) Random applications 2) Self-assessment plus informational interviews 3) Credential misrepresentation 4) Fee payment",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "career-path-planning-lab_8",
            "expected": 2,
            "hint": "Exploration precedes applications."
          }
        ]
      },
      {
        "label": "CALL - Continuing education purpose: 1) Replace licensure 2) Maintain competence after licensure 3) Avoid supervision forever 4) Grant titles",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "career-path-planning-lab_9",
            "expected": 2,
            "hint": "Learning continues after licensing."
          }
        ]
      }
    ]
  }
];
