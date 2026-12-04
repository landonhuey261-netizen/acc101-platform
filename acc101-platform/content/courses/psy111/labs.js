// psy111 — Scenario labs.
module.exports = [
  {
    "id": "stress-appraisal-lab",
    "title": "Stress Appraisal Lab",
    "introHtml": "<p>Fictional students face demands with different appraisals and resources. Classify each appraisal and coping direction.</p>",
    "taskHtml": "<p>For each CALL row, enter the number of the best classification. Use appraisal and coping concepts from the course.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "stress-appraisal-lab.csv",
    "csv": "Decision point,Your answer\n\"CALL - Fictional student sees an exam as hard but preparable with a study plan: 1) Threat appraisal 2) Challenge appraisal 3) Avoidance coping 4) Chronic stress\",\n\"CALL - Fictional student views a deadline as proof of failure with no options considered: 1) Challenge appraisal 2) Problem-focused coping 3) Threat appraisal 4) Savoring\",\n\"CALL - Fictional worker breaks a project into steps and books help: 1) Emotion-focused coping 2) Problem-focused coping 3) Rumination 4) Suppression\",\n\"CALL - Fictional character rests, talks with a friend, and reframes after uncontrollable bad news: 1) Problem-focused coping 2) Emotion-focused coping 3) Exposure 4) Task switching\",\n\"CALL - Months of caregiving strain without recovery in a fictional case: 1) Acute stress 2) Chronic stress 3) Challenge appraisal 4) Retrieval practice\",\n\"CALL - Brief heart pounding during a sudden brake, calming in minutes: 1) Chronic stress 2) Allostatic load 3) Acute stress 4) Loneliness\",\n\"CALL - Fictional student lists supportive friends and reasons to seek help: 1) Risk factors 2) Protective factors 3) Dark patterns 4) Distortions\",\n\"CALL - Fictional character leaves bills unopened for weeks as fees grow: 1) Problem-focused coping 2) Avoidance coping 3) Reappraisal 4) Acceptance\",\n\"CALL - Fictional student asks what resources and options exist for a demand: 1) Primary appraisal only 2) Secondary appraisal 3) Social proof 4) Shaping\",\n\"CALL - Fictional case shows chest pain during stress: 1) Continue coursework 2) Seek prompt medical evaluation 3) Reframe only 4) Ignore symptoms\",\n",
    "rows": [
      {
        "label": "CALL - Fictional student sees an exam as hard but preparable with a study plan: 1) Threat appraisal 2) Challenge appraisal 3) Avoidance coping 4) Chronic stress",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stress-appraisal-lab_0",
            "expected": 2,
            "hint": "Hard but preparable signals challenge."
          }
        ]
      },
      {
        "label": "CALL - Fictional student views a deadline as proof of failure with no options considered: 1) Challenge appraisal 2) Problem-focused coping 3) Threat appraisal 4) Savoring",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stress-appraisal-lab_1",
            "expected": 3,
            "hint": "Focus on harm without resources indicates threat."
          }
        ]
      },
      {
        "label": "CALL - Fictional worker breaks a project into steps and books help: 1) Emotion-focused coping 2) Problem-focused coping 3) Rumination 4) Suppression",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stress-appraisal-lab_2",
            "expected": 2,
            "hint": "Acting on the demand itself is the key."
          }
        ]
      },
      {
        "label": "CALL - Fictional character rests, talks with a friend, and reframes after uncontrollable bad news: 1) Problem-focused coping 2) Emotion-focused coping 3) Exposure 4) Task switching",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stress-appraisal-lab_3",
            "expected": 2,
            "hint": "Regulating feelings fits uncontrollable events."
          }
        ]
      },
      {
        "label": "CALL - Months of caregiving strain without recovery in a fictional case: 1) Acute stress 2) Chronic stress 3) Challenge appraisal 4) Retrieval practice",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stress-appraisal-lab_4",
            "expected": 2,
            "hint": "Duration over months defines the category."
          }
        ]
      },
      {
        "label": "CALL - Brief heart pounding during a sudden brake, calming in minutes: 1) Chronic stress 2) Allostatic load 3) Acute stress 4) Loneliness",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stress-appraisal-lab_5",
            "expected": 3,
            "hint": "Short and specific means acute."
          }
        ]
      },
      {
        "label": "CALL - Fictional student lists supportive friends and reasons to seek help: 1) Risk factors 2) Protective factors 3) Dark patterns 4) Distortions",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stress-appraisal-lab_6",
            "expected": 2,
            "hint": "Supports that aid safety are protective."
          }
        ]
      },
      {
        "label": "CALL - Fictional character leaves bills unopened for weeks as fees grow: 1) Problem-focused coping 2) Avoidance coping 3) Reappraisal 4) Acceptance",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stress-appraisal-lab_7",
            "expected": 2,
            "hint": "Escaping the demand worsens the problem."
          }
        ]
      },
      {
        "label": "CALL - Fictional student asks what resources and options exist for a demand: 1) Primary appraisal only 2) Secondary appraisal 3) Social proof 4) Shaping",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stress-appraisal-lab_8",
            "expected": 2,
            "hint": "Judging coping options is secondary appraisal."
          }
        ]
      },
      {
        "label": "CALL - Fictional case shows chest pain during stress: 1) Continue coursework 2) Seek prompt medical evaluation 3) Reframe only 4) Ignore symptoms",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stress-appraisal-lab_9",
            "expected": 2,
            "hint": "Chest pain always needs medical evaluation."
          }
        ]
      }
    ]
  },
  {
    "id": "habit-plan-lab",
    "title": "Habit Plan Lab",
    "introHtml": "<p>Fictional habit logs record planned and completed sessions. Compute adherence percentages and choose sound plan adjustments.</p>",
    "taskHtml": "<p>For COMPUTED rows, enter the percentage value without a percent sign. For CALL rows, enter the best option number.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "habit-plan-lab.csv",
    "csv": "Decision point,Your answer\n\"COMPUTED - Fictional log: 8 completed of 10 planned study sessions. Adherence percent? Enter the value.\",\n\"COMPUTED - Fictional log: 12 completed of 15 planned walks. Adherence percent? Enter the value.\",\n\"COMPUTED - Fictional log: 9 completed of 12 planned reviews. Adherence percent? Enter the value.\",\n\"COMPUTED - Fictional log: 14 completed of 20 planned sessions. Adherence percent? Enter the value.\",\n\"COMPUTED - Fictional log: 6 completed of 8 planned sessions. Adherence percent? Enter the value.\",\n\"COMPUTED - Fictional log: 18 completed of 24 planned sessions. Adherence percent? Enter the value.\",\n\"CALL - Fictional plan fails on busy days because steps are too large: 1) Shrink steps and add if-then plans 2) Quit entirely 3) Double the steps 4) Stop monitoring\",\n\"CALL - Fictional character misses two days after travel: 1) Treat lapse as failure 2) Use restart rule and resume small step 3) Abandon plan 4) Hide the log\",\n\"CALL - Fictional log shows cues are missing at the planned time: 1) Add stable cue and restructure environment 2) Rely on willpower only 3) Remove rewards 4) Stop tracking\",\n\"COMPUTED - Fictional log: 5 completed of 10 planned sessions. Adherence percent? Enter the value.\",\n",
    "rows": [
      {
        "label": "COMPUTED - Fictional log: 8 completed of 10 planned study sessions. Adherence percent? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "habit-plan-lab_0",
            "expected": 80,
            "hint": "Divide completed by planned, then multiply by 100."
          }
        ]
      },
      {
        "label": "COMPUTED - Fictional log: 12 completed of 15 planned walks. Adherence percent? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "habit-plan-lab_1",
            "expected": 80,
            "hint": "Twelve fifteenths simplifies to four fifths."
          }
        ]
      },
      {
        "label": "COMPUTED - Fictional log: 9 completed of 12 planned reviews. Adherence percent? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "habit-plan-lab_2",
            "expected": 75,
            "hint": "Nine twelfths equals three quarters."
          }
        ]
      },
      {
        "label": "COMPUTED - Fictional log: 14 completed of 20 planned sessions. Adherence percent? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "habit-plan-lab_3",
            "expected": 70,
            "hint": "Fourteen twentieths equals seven tenths."
          }
        ]
      },
      {
        "label": "COMPUTED - Fictional log: 6 completed of 8 planned sessions. Adherence percent? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "habit-plan-lab_4",
            "expected": 75,
            "hint": "Six eighths equals three quarters."
          }
        ]
      },
      {
        "label": "COMPUTED - Fictional log: 18 completed of 24 planned sessions. Adherence percent? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "habit-plan-lab_5",
            "expected": 75,
            "hint": "Eighteen twenty-fourths equals three quarters."
          }
        ]
      },
      {
        "label": "CALL - Fictional plan fails on busy days because steps are too large: 1) Shrink steps and add if-then plans 2) Quit entirely 3) Double the steps 4) Stop monitoring",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "habit-plan-lab_6",
            "expected": 1,
            "hint": "Smaller steps survive busy days."
          }
        ]
      },
      {
        "label": "CALL - Fictional character misses two days after travel: 1) Treat lapse as failure 2) Use restart rule and resume small step 3) Abandon plan 4) Hide the log",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "habit-plan-lab_7",
            "expected": 2,
            "hint": "Lapses are data, not failure."
          }
        ]
      },
      {
        "label": "CALL - Fictional log shows cues are missing at the planned time: 1) Add stable cue and restructure environment 2) Rely on willpower only 3) Remove rewards 4) Stop tracking",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "habit-plan-lab_8",
            "expected": 1,
            "hint": "Cues trigger routines reliably."
          }
        ]
      },
      {
        "label": "COMPUTED - Fictional log: 5 completed of 10 planned sessions. Adherence percent? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "habit-plan-lab_9",
            "expected": 50,
            "hint": "Five tenths equals one half."
          }
        ]
      }
    ]
  },
  {
    "id": "evidence-check-lab",
    "title": "Evidence Check Lab",
    "introHtml": "<p>Fictional wellness claims vary in design quality. Judge each claim by samples, comparisons, and effect sizes.</p>",
    "taskHtml": "<p>For each CALL row, enter the number of the strongest appraisal or conclusion.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "evidence-check-lab.csv",
    "csv": "Decision point,Your answer\n\"CALL - Fictional ad cites testimonials only for a happiness drink: 1) Strong proof 2) Weak evidence needing controlled studies 3) Meta-analysis 4) Replication\",\n\"CALL - Fictional trial randomly assigns participants and uses an active comparison: 1) Case study 2) Randomized controlled trial 3) Testimonial 4) Dark pattern\",\n\"CALL - Fictional finding shows tiny average gains with large cost: 1) Clinically important automatically 2) Ask whether gains matter in daily life 3) Proof of cure 4) Ignore effect size\",\n\"CALL - Fictional study of 20 students claims universal happiness rules: 1) Generalize freely 2) Question sample representativeness 3) Accept headline 4) Skip methods\",\n\"CALL - Fictional correlation links income and satisfaction: 1) Income alone causes happiness 2) Association needing causal caution 3) Proof money is irrelevant 4) Guaranteed individual outcome\",\n\"CALL - Fictional mindfulness ad promises total transformation: 1) Accept promise 2) Demand comparisons, effect sizes, and follow-up data 3) Buy immediately 4) Trust celebrity\",\n\"CALL - Fictional meta-analysis pools 40 trials with modest benefits: 1) Worthless 2) Stronger summary than one small study 3) Proof for every individual 4) Testimonial\",\n\"CALL - Fictional study drops out half its unhappy participants: 1) Ignore dropouts 2) Question bias from missing outcomes 3) Celebrate results 4) Assume success\",\n\"CALL - Fictional headline turns association into guaranteed cause: 1) Accurate 2) Exaggerated causal claim 3) Replication 4) Guideline\",\n\"CALL - Fictional low-risk practice shows small average benefit: 1) Promise for everyone 2) Modest group finding; personal fit decides value 3) Cure claim 4) Ignore uncertainty\",\n",
    "rows": [
      {
        "label": "CALL - Fictional ad cites testimonials only for a happiness drink: 1) Strong proof 2) Weak evidence needing controlled studies 3) Meta-analysis 4) Replication",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "evidence-check-lab_0",
            "expected": 2,
            "hint": "Testimonials cannot rule out bias or placebo effects."
          }
        ]
      },
      {
        "label": "CALL - Fictional trial randomly assigns participants and uses an active comparison: 1) Case study 2) Randomized controlled trial 3) Testimonial 4) Dark pattern",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "evidence-check-lab_1",
            "expected": 2,
            "hint": "Random assignment defines the design."
          }
        ]
      },
      {
        "label": "CALL - Fictional finding shows tiny average gains with large cost: 1) Clinically important automatically 2) Ask whether gains matter in daily life 3) Proof of cure 4) Ignore effect size",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "evidence-check-lab_2",
            "expected": 2,
            "hint": "Statistical and clinical significance differ."
          }
        ]
      },
      {
        "label": "CALL - Fictional study of 20 students claims universal happiness rules: 1) Generalize freely 2) Question sample representativeness 3) Accept headline 4) Skip methods",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "evidence-check-lab_3",
            "expected": 2,
            "hint": "Small narrow samples limit generalization."
          }
        ]
      },
      {
        "label": "CALL - Fictional correlation links income and satisfaction: 1) Income alone causes happiness 2) Association needing causal caution 3) Proof money is irrelevant 4) Guaranteed individual outcome",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "evidence-check-lab_4",
            "expected": 2,
            "hint": "Correlations allow third variables."
          }
        ]
      },
      {
        "label": "CALL - Fictional mindfulness ad promises total transformation: 1) Accept promise 2) Demand comparisons, effect sizes, and follow-up data 3) Buy immediately 4) Trust celebrity",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "evidence-check-lab_5",
            "expected": 2,
            "hint": "Strong claims require strong data."
          }
        ]
      },
      {
        "label": "CALL - Fictional meta-analysis pools 40 trials with modest benefits: 1) Worthless 2) Stronger summary than one small study 3) Proof for every individual 4) Testimonial",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "evidence-check-lab_6",
            "expected": 2,
            "hint": "Pooling trials strengthens overall estimates."
          }
        ]
      },
      {
        "label": "CALL - Fictional study drops out half its unhappy participants: 1) Ignore dropouts 2) Question bias from missing outcomes 3) Celebrate results 4) Assume success",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "evidence-check-lab_7",
            "expected": 2,
            "hint": "Dropouts can distort conclusions."
          }
        ]
      },
      {
        "label": "CALL - Fictional headline turns association into guaranteed cause: 1) Accurate 2) Exaggerated causal claim 3) Replication 4) Guideline",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "evidence-check-lab_8",
            "expected": 2,
            "hint": "Headlines often overstate causation."
          }
        ]
      },
      {
        "label": "CALL - Fictional low-risk practice shows small average benefit: 1) Promise for everyone 2) Modest group finding; personal fit decides value 3) Cure claim 4) Ignore uncertainty",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "evidence-check-lab_9",
            "expected": 2,
            "hint": "Group averages do not promise individual results."
          }
        ]
      }
    ]
  }
];
