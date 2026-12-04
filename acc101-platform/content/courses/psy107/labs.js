// psy107 — Scenario labs.
module.exports = [
  {
    "id": "attribution-vignettes",
    "title": "Attribution Lab: Fictional Vignettes",
    "introHtml": "<p>All people in this lab are fictional. You will practice choosing the best-supported explanation for each short scene.</p>",
    "taskHtml": "<p>For each CALL row, choose the option number that best fits the evidence given. Prefer situational evidence when the vignette provides it, and choose insufficient information when evidence is too thin.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "attribution-vignettes.csv",
    "csv": "Decision point,Your answer\n\"CALL - Fictional Ana arrives late after her train was cancelled and roads flooded. Best explanation: 1) Dispositional - Ana is careless 2) Situational - transport disruption caused lateness 3) Self-serving bias 4) Priming\",\n\"CALL - Fictional Ben calls a late classmate lazy without asking about night-shift work. This best shows: 1) Situational attribution 2) Fundamental attribution error 3) Accurate trait judgment 4) Self-affirmation\",\n\"CALL - Fictional Cara credits her skill for a win and blames officials for a loss. This pattern is: 1) Self-serving bias 2) Informational influence 3) Groupthink 4) Catharsis\",\n\"CALL - Fictional Dan sees a stranger frown once with no context. Best response: 1) Conclude Dan is hostile 2) Conclude stranger is rude 3) Insufficient information - need more evidence 4) Apply self-serving bias\",\n\"CALL - Fictional Eva explains her own lateness by traffic but calls a late friend irresponsible. This is: 1) Actor-observer difference 2) Mere exposure 3) Obedience 4) Social loafing\",\n\"CALL - Fictional Finn expects libraries to be quiet and interprets whispers as rude. The framework guiding him is: 1) Schema 2) Reactance 3) Tolerance 4) Hypomania\",\n\"CALL - Fictional Gia reads ocean words, then completes a word task with sea-related answers. This illustrates: 1) Group polarization 2) Priming 3) Discrimination 4) Rumination\",\n\"CALL - Fictional Hugo's car breaks down on the highway. Best explanation for his lateness: 1) Dispositional laziness 2) Situational breakdown 3) Self-serving bias 4) Stereotype threat\",\n\"CALL - Fictional Ivy studies nightly, seeks feedback, and improves steadily. Best explanation: 1) Situational luck only 2) Dispositional effort and habits 3) Fundamental attribution error 4) Diffusion of responsibility\",\n\"CALL - Fictional Jay blames a teammate's error on incompetence without checking faulty equipment logs. Best caution: 1) Check situational evidence before trait claims 2) Always prefer trait claims 3) Ignore equipment 4) Assume priming\",\n",
    "rows": [
      {
        "label": "CALL - Fictional Ana arrives late after her train was cancelled and roads flooded. Best explanation: 1) Dispositional - Ana is careless 2) Situational - transport disruption caused lateness 3) Self-serving bias 4) Priming",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "attribution-vignettes_0",
            "expected": 2,
            "hint": "Use the concrete situational evidence provided."
          }
        ]
      },
      {
        "label": "CALL - Fictional Ben calls a late classmate lazy without asking about night-shift work. This best shows: 1) Situational attribution 2) Fundamental attribution error 3) Accurate trait judgment 4) Self-affirmation",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "attribution-vignettes_1",
            "expected": 2,
            "hint": "Traits were assumed while situation was ignored."
          }
        ]
      },
      {
        "label": "CALL - Fictional Cara credits her skill for a win and blames officials for a loss. This pattern is: 1) Self-serving bias 2) Informational influence 3) Groupthink 4) Catharsis",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "attribution-vignettes_2",
            "expected": 1,
            "hint": "Success internal, failure external."
          }
        ]
      },
      {
        "label": "CALL - Fictional Dan sees a stranger frown once with no context. Best response: 1) Conclude Dan is hostile 2) Conclude stranger is rude 3) Insufficient information - need more evidence 4) Apply self-serving bias",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "attribution-vignettes_3",
            "expected": 3,
            "hint": "One cue cannot support a trait claim."
          }
        ]
      },
      {
        "label": "CALL - Fictional Eva explains her own lateness by traffic but calls a late friend irresponsible. This is: 1) Actor-observer difference 2) Mere exposure 3) Obedience 4) Social loafing",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "attribution-vignettes_4",
            "expected": 1,
            "hint": "Own behavior situational, other's dispositional."
          }
        ]
      },
      {
        "label": "CALL - Fictional Finn expects libraries to be quiet and interprets whispers as rude. The framework guiding him is: 1) Schema 2) Reactance 3) Tolerance 4) Hypomania",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "attribution-vignettes_5",
            "expected": 1,
            "hint": "Prior expectations organize interpretation."
          }
        ]
      },
      {
        "label": "CALL - Fictional Gia reads ocean words, then completes a word task with sea-related answers. This illustrates: 1) Group polarization 2) Priming 3) Discrimination 4) Rumination",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "attribution-vignettes_6",
            "expected": 2,
            "hint": "Recent exposure activated related thoughts."
          }
        ]
      },
      {
        "label": "CALL - Fictional Hugo's car breaks down on the highway. Best explanation for his lateness: 1) Dispositional laziness 2) Situational breakdown 3) Self-serving bias 4) Stereotype threat",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "attribution-vignettes_7",
            "expected": 2,
            "hint": "Mechanical failure is situational evidence."
          }
        ]
      },
      {
        "label": "CALL - Fictional Ivy studies nightly, seeks feedback, and improves steadily. Best explanation: 1) Situational luck only 2) Dispositional effort and habits 3) Fundamental attribution error 4) Diffusion of responsibility",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "attribution-vignettes_8",
            "expected": 2,
            "hint": "Repeated behavior supports a habit explanation."
          }
        ]
      },
      {
        "label": "CALL - Fictional Jay blames a teammate's error on incompetence without checking faulty equipment logs. Best caution: 1) Check situational evidence before trait claims 2) Always prefer trait claims 3) Ignore equipment 4) Assume priming",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "attribution-vignettes_9",
            "expected": 1,
            "hint": "Verify circumstances first."
          }
        ]
      }
    ]
  },
  {
    "id": "persuasion-spotting",
    "title": "Persuasion-Spotting Lab",
    "introHtml": "<p>You will examine fictional messages and identify the persuasion route or tactic each one uses.</p>",
    "taskHtml": "<p>For each CALL row, choose the option number naming the tactic or route best illustrated. Focus on whether evidence or superficial cues drive the appeal.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "persuasion-spotting.csv",
    "csv": "Decision point,Your answer\n\"CALL - An ad lists battery test data, methods, and comparisons for buyers to evaluate. Route: 1) Central route 2) Peripheral route 3) Reactance 4) Social loafing\",\n\"CALL - A drink sells through sleek packaging and a famous athlete's photo. Route: 1) Central route 2) Peripheral route 3) Effort justification 4) Individuation\",\n\"CALL - A sign says 'You are forbidden to enjoy this exhibit' and visitors want to see it more. This shows: 1) Reactance 2) Altruism 3) Priming only 4) Conformity\",\n\"CALL - After signing a tiny petition, a resident agrees to host a meeting. Tactic: 1) Door-in-the-face 2) Foot-in-the-door 3) Groupthink 4) Scapegoating\",\n\"CALL - After refusing weekend volunteering, a student agrees to one afternoon. Tactic: 1) Foot-in-the-door 2) Door-in-the-face 3) Mere exposure 4) Obedience\",\n\"CALL - A nurse's handwashing talk persuades more than an advertiser's identical script. Key factor: 1) Source credibility 2) Deindividuation 3) Tolerance 4) Rumination\",\n\"CALL - A voter studies policy evidence and changes position after checking sources. Route: 1) Peripheral route 2) Central route 3) Bystander effect 4) Catharsis\",\n\"CALL - A shopper buys because 'everyone stylish owns one' with no product data. Route: 1) Central route 2) Peripheral route 3) Self-affirmation 4) Contact hypothesis\",\n\"CALL - COMPUTED - A campaign reaches 40 people; 10 change attitudes. Percent changed? Enter the value.\",\n\"CALL - COMPUTED - Of 80 viewers, 60 recall a slogan. Percent recalling? Enter the value.\",\n",
    "rows": [
      {
        "label": "CALL - An ad lists battery test data, methods, and comparisons for buyers to evaluate. Route: 1) Central route 2) Peripheral route 3) Reactance 4) Social loafing",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "persuasion-spotting_0",
            "expected": 1,
            "hint": "Argument quality is central."
          }
        ]
      },
      {
        "label": "CALL - A drink sells through sleek packaging and a famous athlete's photo. Route: 1) Central route 2) Peripheral route 3) Effort justification 4) Individuation",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "persuasion-spotting_1",
            "expected": 2,
            "hint": "Cues replace evidence."
          }
        ]
      },
      {
        "label": "CALL - A sign says 'You are forbidden to enjoy this exhibit' and visitors want to see it more. This shows: 1) Reactance 2) Altruism 3) Priming only 4) Conformity",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "persuasion-spotting_2",
            "expected": 1,
            "hint": "Threatened freedom increases desire."
          }
        ]
      },
      {
        "label": "CALL - After signing a tiny petition, a resident agrees to host a meeting. Tactic: 1) Door-in-the-face 2) Foot-in-the-door 3) Groupthink 4) Scapegoating",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "persuasion-spotting_3",
            "expected": 2,
            "hint": "Small agreement precedes larger one."
          }
        ]
      },
      {
        "label": "CALL - After refusing weekend volunteering, a student agrees to one afternoon. Tactic: 1) Foot-in-the-door 2) Door-in-the-face 3) Mere exposure 4) Obedience",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "persuasion-spotting_4",
            "expected": 2,
            "hint": "Large refusal precedes smaller agreement."
          }
        ]
      },
      {
        "label": "CALL - A nurse's handwashing talk persuades more than an advertiser's identical script. Key factor: 1) Source credibility 2) Deindividuation 3) Tolerance 4) Rumination",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "persuasion-spotting_5",
            "expected": 1,
            "hint": "Expertise and trust matter."
          }
        ]
      },
      {
        "label": "CALL - A voter studies policy evidence and changes position after checking sources. Route: 1) Peripheral route 2) Central route 3) Bystander effect 4) Catharsis",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "persuasion-spotting_6",
            "expected": 2,
            "hint": "Thoughtful processing occurred."
          }
        ]
      },
      {
        "label": "CALL - A shopper buys because 'everyone stylish owns one' with no product data. Route: 1) Central route 2) Peripheral route 3) Self-affirmation 4) Contact hypothesis",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "persuasion-spotting_7",
            "expected": 2,
            "hint": "Popularity cue dominates."
          }
        ]
      },
      {
        "label": "CALL - COMPUTED - A campaign reaches 40 people; 10 change attitudes. Percent changed? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "persuasion-spotting_8",
            "expected": 25,
            "hint": "10 divided by 40 equals 25 percent."
          }
        ]
      },
      {
        "label": "CALL - COMPUTED - Of 80 viewers, 60 recall a slogan. Percent recalling? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "persuasion-spotting_9",
            "expected": 75,
            "hint": "60 divided by 80 equals 75 percent."
          }
        ]
      }
    ]
  },
  {
    "id": "group-decision",
    "title": "Group Decision Lab",
    "introHtml": "<p>Fictional teams face choices under time pressure. You will identify group processes and check simple decision data.</p>",
    "taskHtml": "<p>For CALL rows choose the best process label. For COMPUTED rows enter the numeric value. Consider dissent, effort tracking, and discussion effects.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "group-decision.csv",
    "csv": "Decision point,Your answer\n\"CALL - A team ignores warning data because nobody challenges the leader. Process: 1) Groupthink 2) Social facilitation 3) Altruism 4) Priming\",\n\"CALL - Mild supporters become strongly supportive after discussion together. Process: 1) Social loafing 2) Group polarization 3) Reactance 4) Self-disclosure\",\n\"CALL - One member coasts in a six-person crew because effort is untracked. Process: 1) Social loafing 2) Groupthink 3) Obedience 4) Individuation\",\n\"CALL - A practiced pianist performs a familiar piece better before an audience. Process: 1) Deindividuation 2) Social facilitation 3) Scapegoating 4) Rumination\",\n\"CALL - Anonymous commenters post harsher remarks than face to face. Process: 1) Deindividuation 2) Central route 3) Equity theory 4) Tolerance\",\n\"CALL - A member is assigned to argue against the plan to surface flaws. Role: 1) Devil's advocate 2) Bystander 3) Scapegoat 4) Model\",\n\"CALL - COMPUTED - Five members rate a plan 6, 8, 7, 9, 5. Mean rating? Enter the value.\",\n\"CALL - COMPUTED - A team needs 4 of 6 votes to pass. Votes in favor are 5. Votes above threshold? Enter the value.\",\n\"CALL - A group lists alternatives, seeks outside views, and records dissent. This best prevents: 1) Groupthink 2) Facilitation 3) Exposure 4) Priming\",\n\"CALL - Members share only information everyone already knows. Risk: 1) Shared-information bias 2) Self-affirmation 3) Mere exposure 4) Catharsis\",\n",
    "rows": [
      {
        "label": "CALL - A team ignores warning data because nobody challenges the leader. Process: 1) Groupthink 2) Social facilitation 3) Altruism 4) Priming",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "group-decision_0",
            "expected": 1,
            "hint": "Agreement pressure suppresses dissent."
          }
        ]
      },
      {
        "label": "CALL - Mild supporters become strongly supportive after discussion together. Process: 1) Social loafing 2) Group polarization 3) Reactance 4) Self-disclosure",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "group-decision_1",
            "expected": 2,
            "hint": "Discussion strengthened initial lean."
          }
        ]
      },
      {
        "label": "CALL - One member coasts in a six-person crew because effort is untracked. Process: 1) Social loafing 2) Groupthink 3) Obedience 4) Individuation",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "group-decision_2",
            "expected": 1,
            "hint": "Untracked effort reduces contribution."
          }
        ]
      },
      {
        "label": "CALL - A practiced pianist performs a familiar piece better before an audience. Process: 1) Deindividuation 2) Social facilitation 3) Scapegoating 4) Rumination",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "group-decision_3",
            "expected": 2,
            "hint": "Simple tasks improve with audience."
          }
        ]
      },
      {
        "label": "CALL - Anonymous commenters post harsher remarks than face to face. Process: 1) Deindividuation 2) Central route 3) Equity theory 4) Tolerance",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "group-decision_4",
            "expected": 1,
            "hint": "Anonymity reduces restraint."
          }
        ]
      },
      {
        "label": "CALL - A member is assigned to argue against the plan to surface flaws. Role: 1) Devil's advocate 2) Bystander 3) Scapegoat 4) Model",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "group-decision_5",
            "expected": 1,
            "hint": "Structured dissent improves decisions."
          }
        ]
      },
      {
        "label": "CALL - COMPUTED - Five members rate a plan 6, 8, 7, 9, 5. Mean rating? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "group-decision_6",
            "expected": 7,
            "hint": "Sum 35 divided by 5 equals 7."
          }
        ]
      },
      {
        "label": "CALL - COMPUTED - A team needs 4 of 6 votes to pass. Votes in favor are 5. Votes above threshold? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "group-decision_7",
            "expected": 1,
            "hint": "5 minus 4 equals 1."
          }
        ]
      },
      {
        "label": "CALL - A group lists alternatives, seeks outside views, and records dissent. This best prevents: 1) Groupthink 2) Facilitation 3) Exposure 4) Priming",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "group-decision_8",
            "expected": 1,
            "hint": "Procedures protect critical evaluation."
          }
        ]
      },
      {
        "label": "CALL - Members share only information everyone already knows. Risk: 1) Shared-information bias 2) Self-affirmation 3) Mere exposure 4) Catharsis",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "group-decision_9",
            "expected": 1,
            "hint": "Unique knowledge stays hidden."
          }
        ]
      }
    ]
  }
];
