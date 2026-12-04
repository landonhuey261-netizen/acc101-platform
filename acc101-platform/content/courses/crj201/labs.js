// crj201 — Scenario labs.
module.exports = [
  {
    "id": "research-design-lab",
    "title": "Research Design Lab",
    "introHtml": "<p>Fictional research questions require matched designs and computed planning values. Match each design and calculate each value.</p>",
    "taskHtml": "<p>For CALL rows, enter the best option number. For COMPUTED rows, enter the numeric value.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "research-design-lab.csv",
    "csv": "Decision point,Your answer\n\"CALL - Fictional question asks whether a simulated program causes outcome change with random assignment possible: 1) Correlational 2) Descriptive only 3) Experimental 4) Case study only\",\n\"CALL - Fictional question asks how patrol levels relate to incidents as they occur: 1) Experimental 2) Correlational 3) Quasi-experiment with manipulation 4) No design needed\",\n\"CALL - Fictional districts adopted a program at different times without random assignment: 1) Quasi-experiment 2) True experiment 3) Descriptive only 4) Survey of real officers\",\n\"COMPUTED - Fictional sample plan: 240 cases split equally into 4 groups. Cases per group? Enter the value.\",\n\"CALL - Fictional hypothesis compares two group means: 1) Chi-square logic 2) T-test logic 3) Correlation only 4) No test\",\n\"CALL - Fictional hypothesis relates two continuous variables: 1) Correlation logic 2) Chi-square only 3) Median only 4) No analysis\",\n\"COMPUTED - Fictional group: 36 of 48 cases completed the program. Percent completed? Enter the value.\",\n\"CALL - Fictional design confuses category codes with quantities in analysis: 1) Acceptable 2) Required 3) Error; match analysis to variable types 4) Improves validity\",\n\"COMPUTED - Fictional scores: 6, 8, 10, 12, 14. Mean? Enter the value.\",\n\"CALL - Fictional correlational result is reported with causal verbs: 1) Accurate 2) Overclaim; use association language 3) Stronger science 4) Required by reviewers\",\n\"COMPUTED - Fictional funnel: 500 reports produce 100 arrests. Percent arrested? Enter the value.\",\n\"CALL - Fictional proposal states design limits and fictional-data bounds honestly: 1) Weakness to hide 2) Formatting error 3) Reason to reject 4) Strength supporting credibility\",\n",
    "rows": [
      {
        "label": "CALL - Fictional question asks whether a simulated program causes outcome change with random assignment possible: 1) Correlational 2) Descriptive only 3) Experimental 4) Case study only",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "research-design-lab_0",
            "expected": 3,
            "hint": "Random assignment supports causal inference."
          }
        ]
      },
      {
        "label": "CALL - Fictional question asks how patrol levels relate to incidents as they occur: 1) Experimental 2) Correlational 3) Quasi-experiment with manipulation 4) No design needed",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "research-design-lab_1",
            "expected": 2,
            "hint": "Measured-as-occurring relationships use correlational logic."
          }
        ]
      },
      {
        "label": "CALL - Fictional districts adopted a program at different times without random assignment: 1) Quasi-experiment 2) True experiment 3) Descriptive only 4) Survey of real officers",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "research-design-lab_2",
            "expected": 1,
            "hint": "Non-random group comparisons are quasi-experiments."
          }
        ]
      },
      {
        "label": "COMPUTED - Fictional sample plan: 240 cases split equally into 4 groups. Cases per group? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "research-design-lab_3",
            "expected": 60,
            "hint": "Divide 240 by 4."
          }
        ]
      },
      {
        "label": "CALL - Fictional hypothesis compares two group means: 1) Chi-square logic 2) T-test logic 3) Correlation only 4) No test",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "research-design-lab_4",
            "expected": 2,
            "hint": "Two means call for t-test logic."
          }
        ]
      },
      {
        "label": "CALL - Fictional hypothesis relates two continuous variables: 1) Correlation logic 2) Chi-square only 3) Median only 4) No analysis",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "research-design-lab_5",
            "expected": 1,
            "hint": "Continuous relationships use correlation logic."
          }
        ]
      },
      {
        "label": "COMPUTED - Fictional group: 36 of 48 cases completed the program. Percent completed? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "research-design-lab_6",
            "expected": 75,
            "hint": "Thirty-six forty-eighths equals three quarters."
          }
        ]
      },
      {
        "label": "CALL - Fictional design confuses category codes with quantities in analysis: 1) Acceptable 2) Required 3) Error; match analysis to variable types 4) Improves validity",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "research-design-lab_7",
            "expected": 3,
            "hint": "Variable types govern analysis choices."
          }
        ]
      },
      {
        "label": "COMPUTED - Fictional scores: 6, 8, 10, 12, 14. Mean? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "research-design-lab_8",
            "expected": 10,
            "hint": "The sum is fifty across five scores."
          }
        ]
      },
      {
        "label": "CALL - Fictional correlational result is reported with causal verbs: 1) Accurate 2) Overclaim; use association language 3) Stronger science 4) Required by reviewers",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "research-design-lab_9",
            "expected": 2,
            "hint": "Correlational designs support association claims only."
          }
        ]
      },
      {
        "label": "COMPUTED - Fictional funnel: 500 reports produce 100 arrests. Percent arrested? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "research-design-lab_10",
            "expected": 20,
            "hint": "One hundred five-hundredths equals one fifth."
          }
        ]
      },
      {
        "label": "CALL - Fictional proposal states design limits and fictional-data bounds honestly: 1) Weakness to hide 2) Formatting error 3) Reason to reject 4) Strength supporting credibility",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "research-design-lab_11",
            "expected": 4,
            "hint": "Honest limits build reviewer trust."
          }
        ]
      }
    ]
  },
  {
    "id": "ethics-scenario-lab",
    "title": "Ethics Scenario Lab",
    "introHtml": "<p>Fictional capstone scenarios test ethics and professional-conduct judgment. Choose the compliant action in each case.</p>",
    "taskHtml": "<p>For each CALL row, enter the number of the ethical choice.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "ethics-scenario-lab.csv",
    "csv": "Decision point,Your answer\n\"CALL - Capstone student wants to interview real officers for data: 1) Proceed quietly 2) Refuse; use fictional data only 3) Promise secrecy without approval 4) Record without telling them\",\n\"CALL - Simulated consent form is drafted for a fictional proposal: 1) Administer to friends 2) Collect signatures 3) Keep as an educational appendix artifact only 4) Post it for real responses\",\n\"CALL - Fictional dataset contains invented records resembling real names: 1) Publish the names 2) Replace with clearly fictional identifiers and protect files 3) Share widely 4) Ignore privacy\",\n\"CALL - Proposal involves deceiving real people: 1) Approved for capstone 2) Hide it from reviewers 3) Debrief later without approval 4) Out of scope; redesign without deception or real people\",\n\"CALL - Student fabricates a citation to fill a literature gap: 1) Acceptable padding 2) Integrity violation; cite only read sources 3) Required 4) Harmless if plausible\",\n\"CALL - Future real research is contemplated after the capstone: 1) Start immediately 2) Rely on the capstone attestation 3) Seek institutional approval before recruitment 4) Skip consent\",\n\"CALL - Ethics plan omits storage, access, and disposal rules: 1) Complete as written 2) Add storage, access, and destruction details 3) Remove the ethics section 4) Invent an approval number\",\n\"CALL - Student copies proposal text from a source without attribution: 1) Plagiarism requiring correction and attribution 2) Acceptable paraphrase 3) Standard practice 4) Required for literature reviews\",\n\"CALL - Small-group fictional statistics could single out an individual: 1) Report them anyway 2) Combine categories to protect confidentiality 3) Add identifying details 4) Publish raw records\",\n\"CALL - Ethics attestation is requested: 1) Sign without reading 2) Claim board approval 3) Attest fictional data, consent principles, and privacy safeguards accurately 4) Omit the limits\",\n\"CALL - Honest computation error is discovered in a draft: 1) Hide it 2) Alter data to match 3) Blame the dataset silently 4) Correct it openly and document the correction\",\n\"CALL - Fictional pilot uses invented records to test analysis code: 1) Unethical 2) Appropriate capstone piloting 3) Real research requiring participants 4) Fabrication\",\n",
    "rows": [
      {
        "label": "CALL - Capstone student wants to interview real officers for data: 1) Proceed quietly 2) Refuse; use fictional data only 3) Promise secrecy without approval 4) Record without telling them",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ethics-scenario-lab_0",
            "expected": 2,
            "hint": "Capstone scope allows fictional or public data only."
          }
        ]
      },
      {
        "label": "CALL - Simulated consent form is drafted for a fictional proposal: 1) Administer to friends 2) Collect signatures 3) Keep as an educational appendix artifact only 4) Post it for real responses",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ethics-scenario-lab_1",
            "expected": 3,
            "hint": "Simulated forms are never administered."
          }
        ]
      },
      {
        "label": "CALL - Fictional dataset contains invented records resembling real names: 1) Publish the names 2) Replace with clearly fictional identifiers and protect files 3) Share widely 4) Ignore privacy",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ethics-scenario-lab_2",
            "expected": 2,
            "hint": "Clearly fictional identifiers protect privacy by design."
          }
        ]
      },
      {
        "label": "CALL - Proposal involves deceiving real people: 1) Approved for capstone 2) Hide it from reviewers 3) Debrief later without approval 4) Out of scope; redesign without deception or real people",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ethics-scenario-lab_3",
            "expected": 4,
            "hint": "Deception requires review this capstone does not provide."
          }
        ]
      },
      {
        "label": "CALL - Student fabricates a citation to fill a literature gap: 1) Acceptable padding 2) Integrity violation; cite only read sources 3) Required 4) Harmless if plausible",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ethics-scenario-lab_4",
            "expected": 2,
            "hint": "Fabricated citations violate research integrity."
          }
        ]
      },
      {
        "label": "CALL - Future real research is contemplated after the capstone: 1) Start immediately 2) Rely on the capstone attestation 3) Seek institutional approval before recruitment 4) Skip consent",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ethics-scenario-lab_5",
            "expected": 3,
            "hint": "Real studies need prior institutional approval."
          }
        ]
      },
      {
        "label": "CALL - Ethics plan omits storage, access, and disposal rules: 1) Complete as written 2) Add storage, access, and destruction details 3) Remove the ethics section 4) Invent an approval number",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ethics-scenario-lab_6",
            "expected": 2,
            "hint": "Complete ethics plans cover data handling."
          }
        ]
      },
      {
        "label": "CALL - Student copies proposal text from a source without attribution: 1) Plagiarism requiring correction and attribution 2) Acceptable paraphrase 3) Standard practice 4) Required for literature reviews",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ethics-scenario-lab_7",
            "expected": 1,
            "hint": "Unattributed copying is plagiarism."
          }
        ]
      },
      {
        "label": "CALL - Small-group fictional statistics could single out an individual: 1) Report them anyway 2) Combine categories to protect confidentiality 3) Add identifying details 4) Publish raw records",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ethics-scenario-lab_8",
            "expected": 2,
            "hint": "Small cells can threaten confidentiality."
          }
        ]
      },
      {
        "label": "CALL - Ethics attestation is requested: 1) Sign without reading 2) Claim board approval 3) Attest fictional data, consent principles, and privacy safeguards accurately 4) Omit the limits",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ethics-scenario-lab_9",
            "expected": 3,
            "hint": "Attestations must be accurate and complete."
          }
        ]
      },
      {
        "label": "CALL - Honest computation error is discovered in a draft: 1) Hide it 2) Alter data to match 3) Blame the dataset silently 4) Correct it openly and document the correction",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ethics-scenario-lab_10",
            "expected": 4,
            "hint": "Honest errors are corrected transparently."
          }
        ]
      },
      {
        "label": "CALL - Fictional pilot uses invented records to test analysis code: 1) Unethical 2) Appropriate capstone piloting 3) Real research requiring participants 4) Fabrication",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ethics-scenario-lab_11",
            "expected": 2,
            "hint": "Fictional pilots test plans safely."
          }
        ]
      }
    ]
  },
  {
    "id": "case-flow-policy-lab",
    "title": "Case Flow & Policy Lab",
    "introHtml": "<p>Fictional case-flow stages and policy proposals require correct matching and computed funnel values.</p>",
    "taskHtml": "<p>For CALL rows, enter the best option number. For COMPUTED rows, enter the numeric value.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "case-flow-policy-lab.csv",
    "csv": "Decision point,Your answer\n\"CALL - Fictional stage where a prosecutor decides whether to file charges: 1) Sentencing 2) Charging 3) Appeal 4) Parole\",\n\"CALL - Fictional stage where charges are read and release conditions set: 1) Initial appearance 2) Trial 3) Sentencing 4) Revocation hearing\",\n\"COMPUTED - Fictional funnel: 800 reports, 200 arrests. Percent arrested? Enter the value.\",\n\"CALL - Fictional convictions mostly result from negotiated guilty pleas: 1) Jury trials 2) Bench trials 3) Plea bargaining 4) Grand jury verdicts\",\n\"CALL - Fictional policy funds early-childhood programs for a whole community: 1) Tertiary prevention 2) Primary prevention 3) Incapacitation 4) Retribution\",\n\"COMPUTED - Fictional group: 45 of 60 supervised people completed conditions. Percent completed? Enter the value.\",\n\"CALL - Fictional place-based intervention shifts incidents to a neighboring block: 1) Diffusion of benefits 2) Displacement 3) Deterrence proven 4) Restitution\",\n\"CALL - Fictional supervision matches service intensity to assessed risk: 1) Retribution 2) Risk principle 3) Strict liability 4) Exclusionary rule\",\n\"COMPUTED - Fictional means: program group 12, comparison group 9. Mean difference? Enter the value.\",\n\"CALL - Fictional evaluation credits a program using before-and-after counts only: 1) Strong causal evidence 2) Weak; trends may explain the change 3) Proof of deterrence 4) Cost-benefit analysis\",\n\"CALL - Fictional person is released from prison early under supervision: 1) Probation 2) Diversion 3) Parole 4) Bail\",\n\"COMPUTED - Fictional scores: 4, 6, 9, 11, 15. Median? Enter the value.\",\n",
    "rows": [
      {
        "label": "CALL - Fictional stage where a prosecutor decides whether to file charges: 1) Sentencing 2) Charging 3) Appeal 4) Parole",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "case-flow-policy-lab_0",
            "expected": 2,
            "hint": "Charging decisions follow arrest and case presentation."
          }
        ]
      },
      {
        "label": "CALL - Fictional stage where charges are read and release conditions set: 1) Initial appearance 2) Trial 3) Sentencing 4) Revocation hearing",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "case-flow-policy-lab_1",
            "expected": 1,
            "hint": "Initial appearances cover charges and release."
          }
        ]
      },
      {
        "label": "COMPUTED - Fictional funnel: 800 reports, 200 arrests. Percent arrested? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "case-flow-policy-lab_2",
            "expected": 25,
            "hint": "Two hundred eight-hundredths equals one quarter."
          }
        ]
      },
      {
        "label": "CALL - Fictional convictions mostly result from negotiated guilty pleas: 1) Jury trials 2) Bench trials 3) Plea bargaining 4) Grand jury verdicts",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "case-flow-policy-lab_3",
            "expected": 3,
            "hint": "Plea bargaining resolves most convictions."
          }
        ]
      },
      {
        "label": "CALL - Fictional policy funds early-childhood programs for a whole community: 1) Tertiary prevention 2) Primary prevention 3) Incapacitation 4) Retribution",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "case-flow-policy-lab_4",
            "expected": 2,
            "hint": "Primary prevention acts before offenses in general populations."
          }
        ]
      },
      {
        "label": "COMPUTED - Fictional group: 45 of 60 supervised people completed conditions. Percent completed? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "case-flow-policy-lab_5",
            "expected": 75,
            "hint": "Forty-five sixtieths equals three quarters."
          }
        ]
      },
      {
        "label": "CALL - Fictional place-based intervention shifts incidents to a neighboring block: 1) Diffusion of benefits 2) Displacement 3) Deterrence proven 4) Restitution",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "case-flow-policy-lab_6",
            "expected": 2,
            "hint": "Movement of offenses is displacement."
          }
        ]
      },
      {
        "label": "CALL - Fictional supervision matches service intensity to assessed risk: 1) Retribution 2) Risk principle 3) Strict liability 4) Exclusionary rule",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "case-flow-policy-lab_7",
            "expected": 2,
            "hint": "The risk principle matches intensity to assessed risk."
          }
        ]
      },
      {
        "label": "COMPUTED - Fictional means: program group 12, comparison group 9. Mean difference? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "case-flow-policy-lab_8",
            "expected": 3,
            "hint": "Subtract the comparison mean from the program mean."
          }
        ]
      },
      {
        "label": "CALL - Fictional evaluation credits a program using before-and-after counts only: 1) Strong causal evidence 2) Weak; trends may explain the change 3) Proof of deterrence 4) Cost-benefit analysis",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "case-flow-policy-lab_9",
            "expected": 2,
            "hint": "Credible comparisons are needed for causal claims."
          }
        ]
      },
      {
        "label": "CALL - Fictional person is released from prison early under supervision: 1) Probation 2) Diversion 3) Parole 4) Bail",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "case-flow-policy-lab_10",
            "expected": 3,
            "hint": "Parole is supervised early release from prison."
          }
        ]
      },
      {
        "label": "COMPUTED - Fictional scores: 4, 6, 9, 11, 15. Median? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "case-flow-policy-lab_11",
            "expected": 9,
            "hint": "The middle value in ordered data is the median."
          }
        ]
      }
    ]
  }
];
