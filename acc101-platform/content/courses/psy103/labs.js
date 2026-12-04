// psy103 — Scenario labs.
module.exports = [
  {
    "id": "survey-question-quality",
    "title": "Survey Question Quality Lab",
    "introHtml": "<p>A fictional team is reviewing draft survey items before a pilot test. Classify the main quality problem in each item, or mark it clear.</p>",
    "taskHtml": "<p>Read each fictional item and enter the number of the best classification from the options printed in every row.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "survey-question-quality.csv",
    "csv": "Decision point,Your answer\n\"CALL - Item: How much did you enjoy our wonderful new program? Options: 1) Leading 2) Double-barreled 3) Vague 4) Loaded 5) Clear and acceptable\",\n\"CALL - Item: Are the staff friendly and efficient? Options: 1) Leading 2) Double-barreled 3) Vague 4) Loaded 5) Clear and acceptable\",\n\"CALL - Item: Do you exercise often? Options: 1) Leading 2) Double-barreled 3) Vague 4) Loaded 5) Clear and acceptable\",\n\"CALL - Item: Do you support wasteful spending on this project? Options: 1) Leading 2) Double-barreled 3) Vague 4) Loaded 5) Clear and acceptable\",\n\"CALL - Item: On how many of the past seven days did you study for at least twenty minutes? Options: 1) Leading 2) Double-barreled 3) Vague 4) Loaded 5) Clear and acceptable\",\n\"CALL - Item: Don't you agree that homework is useless? Options: 1) Leading 2) Double-barreled 3) Vague 4) Loaded 5) Clear and acceptable\",\n\"CALL - Item: Rate the speed and quality of the service. Options: 1) Leading 2) Double-barreled 3) Vague 4) Loaded 5) Clear and acceptable\",\n\"CALL - Item: Are you a heavy social media user? Options: 1) Leading 2) Double-barreled 3) Vague 4) Loaded 5) Clear and acceptable\",\n\"CALL - Item: Should corrupt officials be punished? Options: 1) Leading 2) Double-barreled 3) Vague 4) Loaded 5) Clear and acceptable\",\n\"CALL - Item: Which study location did you use most often last week: home, library, classroom, or other? Options: 1) Leading 2) Double-barreled 3) Vague 4) Loaded 5) Clear and acceptable\",\n",
    "rows": [
      {
        "label": "CALL - Item: How much did you enjoy our wonderful new program? Options: 1) Leading 2) Double-barreled 3) Vague 4) Loaded 5) Clear and acceptable",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "survey-question-quality_0",
            "expected": 1,
            "hint": "The item pushes respondents toward a positive answer."
          }
        ]
      },
      {
        "label": "CALL - Item: Are the staff friendly and efficient? Options: 1) Leading 2) Double-barreled 3) Vague 4) Loaded 5) Clear and acceptable",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "survey-question-quality_1",
            "expected": 2,
            "hint": "Two qualities are asked in one item."
          }
        ]
      },
      {
        "label": "CALL - Item: Do you exercise often? Options: 1) Leading 2) Double-barreled 3) Vague 4) Loaded 5) Clear and acceptable",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "survey-question-quality_2",
            "expected": 3,
            "hint": "Often has no shared definition across respondents."
          }
        ]
      },
      {
        "label": "CALL - Item: Do you support wasteful spending on this project? Options: 1) Leading 2) Double-barreled 3) Vague 4) Loaded 5) Clear and acceptable",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "survey-question-quality_3",
            "expected": 4,
            "hint": "Wasteful is an emotionally charged word."
          }
        ]
      },
      {
        "label": "CALL - Item: On how many of the past seven days did you study for at least twenty minutes? Options: 1) Leading 2) Double-barreled 3) Vague 4) Loaded 5) Clear and acceptable",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "survey-question-quality_4",
            "expected": 5,
            "hint": "The time frame and activity are specific."
          }
        ]
      },
      {
        "label": "CALL - Item: Don't you agree that homework is useless? Options: 1) Leading 2) Double-barreled 3) Vague 4) Loaded 5) Clear and acceptable",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "survey-question-quality_5",
            "expected": 1,
            "hint": "The wording pressures agreement."
          }
        ]
      },
      {
        "label": "CALL - Item: Rate the speed and quality of the service. Options: 1) Leading 2) Double-barreled 3) Vague 4) Loaded 5) Clear and acceptable",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "survey-question-quality_6",
            "expected": 2,
            "hint": "Speed and quality could receive different ratings."
          }
        ]
      },
      {
        "label": "CALL - Item: Are you a heavy social media user? Options: 1) Leading 2) Double-barreled 3) Vague 4) Loaded 5) Clear and acceptable",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "survey-question-quality_7",
            "expected": 3,
            "hint": "Heavy is undefined and means different amounts to different people."
          }
        ]
      },
      {
        "label": "CALL - Item: Should corrupt officials be punished? Options: 1) Leading 2) Double-barreled 3) Vague 4) Loaded 5) Clear and acceptable",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "survey-question-quality_8",
            "expected": 4,
            "hint": "Corrupt loads the question with a negative judgment."
          }
        ]
      },
      {
        "label": "CALL - Item: Which study location did you use most often last week: home, library, classroom, or other? Options: 1) Leading 2) Double-barreled 3) Vague 4) Loaded 5) Clear and acceptable",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "survey-question-quality_9",
            "expected": 5,
            "hint": "One behavior, one time frame, and clear options are given."
          }
        ]
      }
    ]
  },
  {
    "id": "variable-identification",
    "title": "Variable Identification Lab",
    "introHtml": "<p>A fictional methods class is labeling variables in short study descriptions. Identify the variable role or design feature named in each row.</p>",
    "taskHtml": "<p>Read each fictional description and enter the number of the best answer from the options printed in the row.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "variable-identification.csv",
    "csv": "Decision point,Your answer\n\"CALL - A fictional study assigns students to spaced or massed practice and measures delayed recall. The practice schedule is the: 1) Independent variable 2) Dependent variable 3) Confound 4) Population\",\n\"CALL - In that fictional study, delayed recall is the: 1) Independent variable 2) Dependent variable 3) Control group 4) Hypothesis\",\n\"CALL - A fictional study defines stress as a score on a named ten-item scale. This definition is: 1) A theory 2) An operational definition 3) A confound 4) A replication\",\n\"CALL - Morning classes get the new method and evening classes get the old method, so time of day varies with method. Time of day is a: 1) Dependent variable 2) Confound 3) Manipulation check 4) Percentile\",\n\"CALL - A fictional study measures sleep hours and grades without manipulating either. Sleep hours is best called a: 1) Predictor variable 2) Manipulated variable 3) Control group 4) Placebo\",\n\"CALL - Researchers ask participants to rate how different the two feedback timings felt. This is a: 1) Manipulation check 2) Dependent variable 3) Sampling frame 4) Debriefing\",\n\"CALL - A fictional experiment gives one group an inactive capsule identical to medication. The capsule is a: 1) Confound 2) Placebo 3) Hypothesis 4) Effect size\",\n\"CALL - Each fictional participant tries both headphone models in counterbalanced order. This is a: 1) Between-subjects design 2) Within-subjects design 3) Case study 4) Survey\",\n\"CALL - A fictional variable records number of correct answers from 0 to 20. This variable is: 1) Nominal 2) Discrete 3) Continuous with a true zero only 4) A confound\",\n\"CALL - A fictional study's main pre-specified outcome is delayed recall score. This is the: 1) Primary outcome 2) Third variable 3) Sampling bias 4) Demand characteristic\",\n",
    "rows": [
      {
        "label": "CALL - A fictional study assigns students to spaced or massed practice and measures delayed recall. The practice schedule is the: 1) Independent variable 2) Dependent variable 3) Confound 4) Population",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "variable-identification_0",
            "expected": 1,
            "hint": "The schedule is manipulated by the researcher."
          }
        ]
      },
      {
        "label": "CALL - In that fictional study, delayed recall is the: 1) Independent variable 2) Dependent variable 3) Control group 4) Hypothesis",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "variable-identification_1",
            "expected": 2,
            "hint": "Recall is the measured outcome."
          }
        ]
      },
      {
        "label": "CALL - A fictional study defines stress as a score on a named ten-item scale. This definition is: 1) A theory 2) An operational definition 3) A confound 4) A replication",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "variable-identification_2",
            "expected": 2,
            "hint": "It states how the construct will be measured."
          }
        ]
      },
      {
        "label": "CALL - Morning classes get the new method and evening classes get the old method, so time of day varies with method. Time of day is a: 1) Dependent variable 2) Confound 3) Manipulation check 4) Percentile",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "variable-identification_3",
            "expected": 2,
            "hint": "It varies with the treatment and offers another explanation."
          }
        ]
      },
      {
        "label": "CALL - A fictional study measures sleep hours and grades without manipulating either. Sleep hours is best called a: 1) Predictor variable 2) Manipulated variable 3) Control group 4) Placebo",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "variable-identification_4",
            "expected": 1,
            "hint": "In correlational work, variables predict rather than manipulate."
          }
        ]
      },
      {
        "label": "CALL - Researchers ask participants to rate how different the two feedback timings felt. This is a: 1) Manipulation check 2) Dependent variable 3) Sampling frame 4) Debriefing",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "variable-identification_5",
            "expected": 1,
            "hint": "It verifies the manipulation registered as intended."
          }
        ]
      },
      {
        "label": "CALL - A fictional experiment gives one group an inactive capsule identical to medication. The capsule is a: 1) Confound 2) Placebo 3) Hypothesis 4) Effect size",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "variable-identification_6",
            "expected": 2,
            "hint": "An inactive look-alike treatment is a placebo."
          }
        ]
      },
      {
        "label": "CALL - Each fictional participant tries both headphone models in counterbalanced order. This is a: 1) Between-subjects design 2) Within-subjects design 3) Case study 4) Survey",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "variable-identification_7",
            "expected": 2,
            "hint": "The same participants experience all conditions."
          }
        ]
      },
      {
        "label": "CALL - A fictional variable records number of correct answers from 0 to 20. This variable is: 1) Nominal 2) Discrete 3) Continuous with a true zero only 4) A confound",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "variable-identification_8",
            "expected": 2,
            "hint": "Counts of correct answers take separate whole-number values."
          }
        ]
      },
      {
        "label": "CALL - A fictional study's main pre-specified outcome is delayed recall score. This is the: 1) Primary outcome 2) Third variable 3) Sampling bias 4) Demand characteristic",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "variable-identification_9",
            "expected": 1,
            "hint": "The chief endpoint specified in advance is the primary outcome."
          }
        ]
      }
    ]
  },
  {
    "id": "ethics-decision",
    "title": "Ethics Decision Lab",
    "introHtml": "<p>A fictional research team is reviewing study plans before ethics submission. Choose the most ethical next step in each situation.</p>",
    "taskHtml": "<p>Read each fictional situation and enter the number of the best action from the options printed in the row.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "ethics-decision.csv",
    "csv": "Decision point,Your answer\n\"CALL - A fictional survey about trauma memories may distress participants, and no support plan exists. Best next step: 1) Proceed without changes 2) Add a distress protocol and referral information 3) Hide the topic in consent 4) Pay participants more to stay\",\n\"CALL - A fictional instructor implies grades depend on joining a study. Best next step: 1) Keep the implication 2) Remove pressure and offer a genuine alternative 3) Offer extra credit only to participants 4) Announce participants' names\",\n\"CALL - A fictional mild-deception study ends without explanation. Best next step: 1) Say nothing 2) Debrief participants and correct misconceptions 3) Deceive them again 4) Publish names with results\",\n\"CALL - A fictional data file contains names beside sensitive answers on an unsecured laptop. Best next step: 1) Email the file widely 2) Secure and de-identify the data 3) Post the file publicly 4) Ignore the risk\",\n\"CALL - A fictional study with children has guardian permission but never explains the study to the children. Best next step: 1) Proceed silently 2) Seek child assent with a simple explanation 3) Ask teachers to decide for children 4) Skip consent entirely\",\n\"CALL - A fictional participant asks to stop midway through a survey. Best next step: 1) Require completion 2) Allow withdrawal without penalty 3) Threaten loss of credit 4) Record answers anyway in secret\",\n\"CALL - A fictional consent form omits confidentiality limits about safety duties. Best next step: 1) Submit as written 2) Revise consent to state the limits 3) Promise absolute secrecy 4) Remove consent\",\n\"CALL - A fictional researcher notices two measures showed no effect and plans to omit them. Best next step: 1) Omit them quietly 2) Report all measures transparently 3) Invent better results 4) Change hypotheses silently\",\n\"CALL - A fictional observation study would record private conversations without consent. Best next step: 1) Record secretly 2) Redesign for public behavior or obtain consent 3) Publish transcripts with names 4) Pay bystanders to ignore it\",\n\"CALL - A fictional study's risks exceed everyday experiences with no added safeguards. Best next step: 1) Proceed for exciting results 2) Strengthen safeguards and seek ethics review 3) Hide risks from reviewers 4) Recruit more vulnerable participants\",\n",
    "rows": [
      {
        "label": "CALL - A fictional survey about trauma memories may distress participants, and no support plan exists. Best next step: 1) Proceed without changes 2) Add a distress protocol and referral information 3) Hide the topic in consent 4) Pay participants more to stay",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ethics-decision_0",
            "expected": 2,
            "hint": "Sensitive topics require planned safeguards."
          }
        ]
      },
      {
        "label": "CALL - A fictional instructor implies grades depend on joining a study. Best next step: 1) Keep the implication 2) Remove pressure and offer a genuine alternative 3) Offer extra credit only to participants 4) Announce participants' names",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ethics-decision_1",
            "expected": 2,
            "hint": "Consent must be voluntary and free of coercion."
          }
        ]
      },
      {
        "label": "CALL - A fictional mild-deception study ends without explanation. Best next step: 1) Say nothing 2) Debrief participants and correct misconceptions 3) Deceive them again 4) Publish names with results",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ethics-decision_2",
            "expected": 2,
            "hint": "Debriefing is required after deception."
          }
        ]
      },
      {
        "label": "CALL - A fictional data file contains names beside sensitive answers on an unsecured laptop. Best next step: 1) Email the file widely 2) Secure and de-identify the data 3) Post the file publicly 4) Ignore the risk",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ethics-decision_3",
            "expected": 2,
            "hint": "Confidentiality requires secure, de-identified storage."
          }
        ]
      },
      {
        "label": "CALL - A fictional study with children has guardian permission but never explains the study to the children. Best next step: 1) Proceed silently 2) Seek child assent with a simple explanation 3) Ask teachers to decide for children 4) Skip consent entirely",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ethics-decision_4",
            "expected": 2,
            "hint": "Children should assent in age-appropriate terms."
          }
        ]
      },
      {
        "label": "CALL - A fictional participant asks to stop midway through a survey. Best next step: 1) Require completion 2) Allow withdrawal without penalty 3) Threaten loss of credit 4) Record answers anyway in secret",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ethics-decision_5",
            "expected": 2,
            "hint": "Withdrawal rights apply throughout participation."
          }
        ]
      },
      {
        "label": "CALL - A fictional consent form omits confidentiality limits about safety duties. Best next step: 1) Submit as written 2) Revise consent to state the limits 3) Promise absolute secrecy 4) Remove consent",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ethics-decision_6",
            "expected": 2,
            "hint": "Limits to confidentiality must be disclosed in advance."
          }
        ]
      },
      {
        "label": "CALL - A fictional researcher notices two measures showed no effect and plans to omit them. Best next step: 1) Omit them quietly 2) Report all measures transparently 3) Invent better results 4) Change hypotheses silently",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ethics-decision_7",
            "expected": 2,
            "hint": "Selective reporting distorts the evidence."
          }
        ]
      },
      {
        "label": "CALL - A fictional observation study would record private conversations without consent. Best next step: 1) Record secretly 2) Redesign for public behavior or obtain consent 3) Publish transcripts with names 4) Pay bystanders to ignore it",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ethics-decision_8",
            "expected": 2,
            "hint": "Private behavior requires consent and privacy protection."
          }
        ]
      },
      {
        "label": "CALL - A fictional study's risks exceed everyday experiences with no added safeguards. Best next step: 1) Proceed for exciting results 2) Strengthen safeguards and seek ethics review 3) Hide risks from reviewers 4) Recruit more vulnerable participants",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ethics-decision_9",
            "expected": 2,
            "hint": "Greater risk demands stronger justification and review."
          }
        ]
      }
    ]
  }
];
