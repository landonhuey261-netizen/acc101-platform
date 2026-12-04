// crj106 — Scenario labs.
module.exports = [
  {
    "id": "charging-decisions",
    "title": "Charging Decisions Lab",
    "introHtml": "<p>A fictional prosecutor's office is screening cases. Choose the best next step for each file.</p>",
    "taskHtml": "<p>Read each fictional file and enter the number of the best answer from the options printed in the row.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "charging-decisions.csv",
    "csv": "Decision point,Your answer\n\"CALL - Evidence is strong, admissible, and the offense is serious. Best step: 1) File charges 2) Ignore file 3) Order trial without charges 4) Set sentence\",\n\"CALL - The only evidence came from an unlawful search likely to be suppressed. Best step: 1) File anyway 2) Decline or dismiss 3) Hide evidence 4) Threaten plea\",\n\"CALL - A first-time eligible case fits written diversion criteria. Best step: 1) Maximum charges 2) Offer diversion 3) Public shaming 4) Ignore victim\",\n\"CALL - A key witness becomes unavailable and proof collapses. Best step: 1) Force trial 2) Dismiss or reduce as evidence requires 3) Invent testimony 4) Delay forever\",\n\"CALL - Material impeachment evidence favors the defense. Prosecutor must: 1) Conceal it 2) Disclose it 3) Destroy it 4) Trade it\",\n\"CALL - Victim input supports restitution and treatment in a minor case. Best step: 1) Ignore input 2) Consider diversion with repair 3) Maximum custody 4) No screening\",\n\"CALL - Facts support probable cause but proof beyond a reasonable doubt is doubtful. Best step: 1) File felony regardless 2) Investigate further or decline 3) Promise conviction 4) Skip screening\",\n\"CALL - A plea offer would resolve a case with reduced exposure. Counsel must: 1) Hide offer 2) Communicate and advise 3) Decide for client 4) Threaten client\",\n\"CALL - A defendant maintains innocence but acknowledges strong proof. Possible plea where permitted: 1) Alford plea 2) Acquittal 3) Appeal 4) Expungement\",\n\"CALL - A judge finds a plea lacks factual basis. Judge should: 1) Accept anyway 2) Reject or defer plea 3) Sentence immediately 4) Order arrest\",\n\"CALL - Charges were filed to punish a defendant for demanding trial. This raises: 1) Vindictive prosecution concern 2) Proper discretion 3) Harmless error 4) Venue\",\n\"CALL - New evidence undermines the main identification. Best step: 1) Conceal it 2) Reassess charges and disclose 3) Rush trial 4) Increase charges\",\n",
    "rows": [
      {
        "label": "CALL - Evidence is strong, admissible, and the offense is serious. Best step: 1) File charges 2) Ignore file 3) Order trial without charges 4) Set sentence",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "charging-decisions_0",
            "expected": 1,
            "hint": "Provable serious cases warrant filing."
          }
        ]
      },
      {
        "label": "CALL - The only evidence came from an unlawful search likely to be suppressed. Best step: 1) File anyway 2) Decline or dismiss 3) Hide evidence 4) Threaten plea",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "charging-decisions_1",
            "expected": 2,
            "hint": "Unusable evidence cannot support ethical prosecution."
          }
        ]
      },
      {
        "label": "CALL - A first-time eligible case fits written diversion criteria. Best step: 1) Maximum charges 2) Offer diversion 3) Public shaming 4) Ignore victim",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "charging-decisions_2",
            "expected": 2,
            "hint": "Diversion fits eligible cases under policy."
          }
        ]
      },
      {
        "label": "CALL - A key witness becomes unavailable and proof collapses. Best step: 1) Force trial 2) Dismiss or reduce as evidence requires 3) Invent testimony 4) Delay forever",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "charging-decisions_3",
            "expected": 2,
            "hint": "Cases must rest on available proof."
          }
        ]
      },
      {
        "label": "CALL - Material impeachment evidence favors the defense. Prosecutor must: 1) Conceal it 2) Disclose it 3) Destroy it 4) Trade it",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "charging-decisions_4",
            "expected": 2,
            "hint": "Brady requires disclosure of material favorable evidence."
          }
        ]
      },
      {
        "label": "CALL - Victim input supports restitution and treatment in a minor case. Best step: 1) Ignore input 2) Consider diversion with repair 3) Maximum custody 4) No screening",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "charging-decisions_5",
            "expected": 2,
            "hint": "Victim input informs public-interest decisions."
          }
        ]
      },
      {
        "label": "CALL - Facts support probable cause but proof beyond a reasonable doubt is doubtful. Best step: 1) File felony regardless 2) Investigate further or decline 3) Promise conviction 4) Skip screening",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "charging-decisions_6",
            "expected": 2,
            "hint": "Charging requires provable cases."
          }
        ]
      },
      {
        "label": "CALL - A plea offer would resolve a case with reduced exposure. Counsel must: 1) Hide offer 2) Communicate and advise 3) Decide for client 4) Threaten client",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "charging-decisions_7",
            "expected": 2,
            "hint": "Clients decide after competent advice."
          }
        ]
      },
      {
        "label": "CALL - A defendant maintains innocence but acknowledges strong proof. Possible plea where permitted: 1) Alford plea 2) Acquittal 3) Appeal 4) Expungement",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "charging-decisions_8",
            "expected": 1,
            "hint": "Alford pleas maintain innocence while pleading guilty."
          }
        ]
      },
      {
        "label": "CALL - A judge finds a plea lacks factual basis. Judge should: 1) Accept anyway 2) Reject or defer plea 3) Sentence immediately 4) Order arrest",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "charging-decisions_9",
            "expected": 2,
            "hint": "Factual basis is required."
          }
        ]
      },
      {
        "label": "CALL - Charges were filed to punish a defendant for demanding trial. This raises: 1) Vindictive prosecution concern 2) Proper discretion 3) Harmless error 4) Venue",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "charging-decisions_10",
            "expected": 1,
            "hint": "Retaliation for rights can violate due process."
          }
        ]
      },
      {
        "label": "CALL - New evidence undermines the main identification. Best step: 1) Conceal it 2) Reassess charges and disclose 3) Rush trial 4) Increase charges",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "charging-decisions_11",
            "expected": 2,
            "hint": "New evidence requires reassessment and disclosure."
          }
        ]
      }
    ]
  },
  {
    "id": "trial-stage-sort",
    "title": "Trial Stage Sort Lab",
    "introHtml": "<p>A fictional trial is underway. Place each event at its correct stage.</p>",
    "taskHtml": "<p>Read each fictional event and enter the number of its stage from the options printed in every row.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "trial-stage-sort.csv",
    "csv": "Decision point,Your answer\n\"CALL - Lawyers question prospective jurors about bias. Options: 1) Selection 2) Evidence 3) Instructions 4) Verdict\",\n\"CALL - A witness describes observations on direct examination. Options: 1) Selection 2) Evidence 3) Instructions 4) Verdict\",\n\"CALL - The judge defines elements and burden of proof. Options: 1) Selection 2) Evidence 3) Instructions 4) Verdict\",\n\"CALL - Jurors unanimously acquit. Options: 1) Selection 2) Evidence 3) Instructions 4) Verdict\",\n\"CALL - A peremptory strike is challenged as discriminatory. Options: 1) Selection 2) Evidence 3) Instructions 4) Verdict\",\n\"CALL - Cross-examination explores a witness's bias. Options: 1) Selection 2) Evidence 3) Instructions 4) Verdict\",\n\"CALL - Counsel objects to a proposed instruction. Options: 1) Selection 2) Evidence 3) Instructions 4) Verdict\",\n\"CALL - The jury reports it cannot agree. Options: 1) Selection 2) Evidence 3) Instructions 4) Verdict\",\n\"CALL - Alternates are seated after selection. Options: 1) Selection 2) Evidence 3) Instructions 4) Verdict\",\n\"CALL - An exhibit is authenticated and admitted. Options: 1) Selection 2) Evidence 3) Instructions 4) Verdict\",\n\"CALL - The judge explains reasonable doubt. Options: 1) Selection 2) Evidence 3) Instructions 4) Verdict\",\n\"CALL - The judge polls jurors after decision. Options: 1) Selection 2) Evidence 3) Instructions 4) Verdict\",\n",
    "rows": [
      {
        "label": "CALL - Lawyers question prospective jurors about bias. Options: 1) Selection 2) Evidence 3) Instructions 4) Verdict",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "trial-stage-sort_0",
            "expected": 1,
            "hint": "Voir dire is selection."
          }
        ]
      },
      {
        "label": "CALL - A witness describes observations on direct examination. Options: 1) Selection 2) Evidence 3) Instructions 4) Verdict",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "trial-stage-sort_1",
            "expected": 2,
            "hint": "Testimony is evidence presentation."
          }
        ]
      },
      {
        "label": "CALL - The judge defines elements and burden of proof. Options: 1) Selection 2) Evidence 3) Instructions 4) Verdict",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "trial-stage-sort_2",
            "expected": 3,
            "hint": "Definitions come in instructions."
          }
        ]
      },
      {
        "label": "CALL - Jurors unanimously acquit. Options: 1) Selection 2) Evidence 3) Instructions 4) Verdict",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "trial-stage-sort_3",
            "expected": 4,
            "hint": "Acquittal is the verdict."
          }
        ]
      },
      {
        "label": "CALL - A peremptory strike is challenged as discriminatory. Options: 1) Selection 2) Evidence 3) Instructions 4) Verdict",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "trial-stage-sort_4",
            "expected": 1,
            "hint": "Batson challenges arise in selection."
          }
        ]
      },
      {
        "label": "CALL - Cross-examination explores a witness's bias. Options: 1) Selection 2) Evidence 3) Instructions 4) Verdict",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "trial-stage-sort_5",
            "expected": 2,
            "hint": "Cross-examination tests evidence."
          }
        ]
      },
      {
        "label": "CALL - Counsel objects to a proposed instruction. Options: 1) Selection 2) Evidence 3) Instructions 4) Verdict",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "trial-stage-sort_6",
            "expected": 3,
            "hint": "Instruction objections preserve issues."
          }
        ]
      },
      {
        "label": "CALL - The jury reports it cannot agree. Options: 1) Selection 2) Evidence 3) Instructions 4) Verdict",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "trial-stage-sort_7",
            "expected": 4,
            "hint": "A hung jury concerns the verdict stage."
          }
        ]
      },
      {
        "label": "CALL - Alternates are seated after selection. Options: 1) Selection 2) Evidence 3) Instructions 4) Verdict",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "trial-stage-sort_8",
            "expected": 1,
            "hint": "Alternates are chosen during selection."
          }
        ]
      },
      {
        "label": "CALL - An exhibit is authenticated and admitted. Options: 1) Selection 2) Evidence 3) Instructions 4) Verdict",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "trial-stage-sort_9",
            "expected": 2,
            "hint": "Admission occurs during proof."
          }
        ]
      },
      {
        "label": "CALL - The judge explains reasonable doubt. Options: 1) Selection 2) Evidence 3) Instructions 4) Verdict",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "trial-stage-sort_10",
            "expected": 3,
            "hint": "Burden explanations are instructions."
          }
        ]
      },
      {
        "label": "CALL - The judge polls jurors after decision. Options: 1) Selection 2) Evidence 3) Instructions 4) Verdict",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "trial-stage-sort_11",
            "expected": 4,
            "hint": "Polling follows the verdict."
          }
        ]
      }
    ]
  },
  {
    "id": "sentencing-choices",
    "title": "Sentencing Choices Lab",
    "introHtml": "<p>A fictional judge is selecting lawful sentencing components. Match each goal or situation to the best option.</p>",
    "taskHtml": "<p>Read each fictional situation and enter the number of the best answer from the options printed in the row.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "sentencing-choices.csv",
    "csv": "Decision point,Your answer\n\"CALL - The goal is compensating documented victim losses. Best component: 1) Restitution 2) Fine only 3) Appeal 4) Voir dire\",\n\"CALL - The goal is addressing substance-use causes with supervision. Best option: 1) Probation with treatment 2) No conditions 3) Higher bail 4) New trial\",\n\"CALL - A term is imposed but execution waits on compliance. This is: 1) Suspended sentence 2) Parole 3) Indictment 4) Discovery\",\n\"CALL - Release from prison before term expiration is: 1) Probation 2) Parole 3) Arraignment 4) Plea\",\n\"CALL - Similar cases receive very different terms without reasons. Concern: 1) Disparity 2) Venue 3) Hearsay 4) Standing\",\n\"CALL - A judge calculates a recommended range from offense and history. Tool: 1) Guidelines 2) Grand jury 3) Miranda 4) Frisk\",\n\"CALL - A defendant speaks personally before sentence. This is: 1) Allocution 2) Voir dire 3) Discovery 4) Indictment\",\n\"CALL - A probation violation is technical and low risk. Best response: 1) Automatic maximum custody 2) Graduated response 3) Ignore court 4) New indictment\",\n\"CALL - The goal is deserved proportionate punishment. Goal: 1) Retribution 2) Rehabilitation 3) Restoration 4) Diversion\",\n\"CALL - The goal is preventing offenses during confinement. Goal: 1) Deterrence 2) Incapacitation 3) Restoration 4) Mitigation\",\n\"CALL - A voluntary dialogue addresses harm and repair. Approach: 1) Restorative justice 2) Mandatory minimum 3) Appeal 4) Suppression\",\n\"CALL - A drug-court participant completes all phases. Result: 1) Graduation benefits 2) Automatic trial 3) Higher bail 4) New charges\",\n",
    "rows": [
      {
        "label": "CALL - The goal is compensating documented victim losses. Best component: 1) Restitution 2) Fine only 3) Appeal 4) Voir dire",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sentencing-choices_0",
            "expected": 1,
            "hint": "Restitution compensates victims."
          }
        ]
      },
      {
        "label": "CALL - The goal is addressing substance-use causes with supervision. Best option: 1) Probation with treatment 2) No conditions 3) Higher bail 4) New trial",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sentencing-choices_1",
            "expected": 1,
            "hint": "Supervision can require treatment."
          }
        ]
      },
      {
        "label": "CALL - A term is imposed but execution waits on compliance. This is: 1) Suspended sentence 2) Parole 3) Indictment 4) Discovery",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sentencing-choices_2",
            "expected": 1,
            "hint": "Suspension conditions execution on compliance."
          }
        ]
      },
      {
        "label": "CALL - Release from prison before term expiration is: 1) Probation 2) Parole 3) Arraignment 4) Plea",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sentencing-choices_3",
            "expected": 2,
            "hint": "Parole follows imprisonment."
          }
        ]
      },
      {
        "label": "CALL - Similar cases receive very different terms without reasons. Concern: 1) Disparity 2) Venue 3) Hearsay 4) Standing",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sentencing-choices_4",
            "expected": 1,
            "hint": "Unjustified differences are disparity."
          }
        ]
      },
      {
        "label": "CALL - A judge calculates a recommended range from offense and history. Tool: 1) Guidelines 2) Grand jury 3) Miranda 4) Frisk",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sentencing-choices_5",
            "expected": 1,
            "hint": "Guidelines structure ranges."
          }
        ]
      },
      {
        "label": "CALL - A defendant speaks personally before sentence. This is: 1) Allocution 2) Voir dire 3) Discovery 4) Indictment",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sentencing-choices_6",
            "expected": 1,
            "hint": "Allocution is the defendant's statement."
          }
        ]
      },
      {
        "label": "CALL - A probation violation is technical and low risk. Best response: 1) Automatic maximum custody 2) Graduated response 3) Ignore court 4) New indictment",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sentencing-choices_7",
            "expected": 2,
            "hint": "Graduated responses fit technical violations."
          }
        ]
      },
      {
        "label": "CALL - The goal is deserved proportionate punishment. Goal: 1) Retribution 2) Rehabilitation 3) Restoration 4) Diversion",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sentencing-choices_8",
            "expected": 1,
            "hint": "Retribution concerns deserved punishment."
          }
        ]
      },
      {
        "label": "CALL - The goal is preventing offenses during confinement. Goal: 1) Deterrence 2) Incapacitation 3) Restoration 4) Mitigation",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sentencing-choices_9",
            "expected": 2,
            "hint": "Custody incapacitates during the term."
          }
        ]
      },
      {
        "label": "CALL - A voluntary dialogue addresses harm and repair. Approach: 1) Restorative justice 2) Mandatory minimum 3) Appeal 4) Suppression",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sentencing-choices_10",
            "expected": 1,
            "hint": "Restorative justice centers repair."
          }
        ]
      },
      {
        "label": "CALL - A drug-court participant completes all phases. Result: 1) Graduation benefits 2) Automatic trial 3) Higher bail 4) New charges",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sentencing-choices_11",
            "expected": 1,
            "hint": "Completion earns program benefits."
          }
        ]
      }
    ]
  }
];
