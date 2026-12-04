// psy110 — Scenario labs.
module.exports = [
  {
    "id": "therapy-matching-lab",
    "title": "Therapy Matching Lab",
    "introHtml": "<p>Fictional clients need format and approach matches based on goals, structure, and safety. Choose the best-supported option for each case.</p>",
    "taskHtml": "<p>For each CALL row, enter the number of the best match. Base choices on course concepts, fictional facts, and safety-first referral when needed.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "therapy-matching-lab.csv",
    "csv": "Decision point,Your answer\n\"CALL - Fictional adult wants structured skills, homework, and thought records for worry patterns: 1) Person-centered only 2) CBT 3) Unstructured dream analysis 4) No referral needed ever\",\n\"CALL - Fictional client wants gradual, planned steps to face a feared elevator with professional guidance: 1) Exposure-based behavior therapy 2) Free association only 3) Couples therapy 4) Medication advice from a student\",\n\"CALL - Fictional partners show a pursue-withdraw cycle with no safety concerns after screening: 1) Individual only forever 2) Group screening only 3) Couples therapy 4) Emergency services\",\n\"CALL - Fictional client wants to explore repeating relationship patterns and insight over time: 1) Psychodynamic approach 2) Shaping only 3) Test scoring only 4) Career testing only\",\n\"CALL - Fictional client wants empathic, nonjudgmental exploration focused on growth and values: 1) Behavior contract only 2) Humanistic person-centered approach 3) Exposure hierarchy 4) Medication overview\",\n\"CALL - Six fictional members share social anxiety concerns and want peer feedback and skills practice: 1) Family mapping only 2) Individual testing 3) Group therapy 4) No services\",\n\"CALL - Fictional family shows conflict cycles involving parents and teen routines together: 1) Couples only 2) Family therapy 3) Career counseling 4) Sleep study\",\n\"CALL - Fictional case includes coercion and fear between partners: 1) Joint couples sessions immediately 2) Student mediation 3) Separate professional safety assessment and referral 4) Ignore safety\",\n\"CALL - Fictional client asks a student to provide therapy techniques for a real problem: 1) Comply quietly 2) Refuse and refer to qualified professionals 3) Offer medication advice 4) Promise secrecy\",\n\"CALL - Fictional client shows psychosis and rapid worsening: 1) Routine scheduling next month 2) Prompt professional and medical evaluation 3) Homework only 4) Group placement without screening\",\n",
    "rows": [
      {
        "label": "CALL - Fictional adult wants structured skills, homework, and thought records for worry patterns: 1) Person-centered only 2) CBT 3) Unstructured dream analysis 4) No referral needed ever",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "therapy-matching-lab_0",
            "expected": 2,
            "hint": "Structured skills plus thought records point to one approach."
          }
        ]
      },
      {
        "label": "CALL - Fictional client wants gradual, planned steps to face a feared elevator with professional guidance: 1) Exposure-based behavior therapy 2) Free association only 3) Couples therapy 4) Medication advice from a student",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "therapy-matching-lab_1",
            "expected": 1,
            "hint": "Planned gradual facing is the key phrase."
          }
        ]
      },
      {
        "label": "CALL - Fictional partners show a pursue-withdraw cycle with no safety concerns after screening: 1) Individual only forever 2) Group screening only 3) Couples therapy 4) Emergency services",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "therapy-matching-lab_2",
            "expected": 3,
            "hint": "A relationship cycle between partners fits joint work after screening."
          }
        ]
      },
      {
        "label": "CALL - Fictional client wants to explore repeating relationship patterns and insight over time: 1) Psychodynamic approach 2) Shaping only 3) Test scoring only 4) Career testing only",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "therapy-matching-lab_3",
            "expected": 1,
            "hint": "Patterns and insight signal the tradition."
          }
        ]
      },
      {
        "label": "CALL - Fictional client wants empathic, nonjudgmental exploration focused on growth and values: 1) Behavior contract only 2) Humanistic person-centered approach 3) Exposure hierarchy 4) Medication overview",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "therapy-matching-lab_4",
            "expected": 2,
            "hint": "Empathy and growth language identify the approach."
          }
        ]
      },
      {
        "label": "CALL - Six fictional members share social anxiety concerns and want peer feedback and skills practice: 1) Family mapping only 2) Individual testing 3) Group therapy 4) No services",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "therapy-matching-lab_5",
            "expected": 3,
            "hint": "Shared concerns plus peer practice fit a group format."
          }
        ]
      },
      {
        "label": "CALL - Fictional family shows conflict cycles involving parents and teen routines together: 1) Couples only 2) Family therapy 3) Career counseling 4) Sleep study",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "therapy-matching-lab_6",
            "expected": 2,
            "hint": "Multiple members in one pattern suggest family work."
          }
        ]
      },
      {
        "label": "CALL - Fictional case includes coercion and fear between partners: 1) Joint couples sessions immediately 2) Student mediation 3) Separate professional safety assessment and referral 4) Ignore safety",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "therapy-matching-lab_7",
            "expected": 3,
            "hint": "Safety screening changes the format decision."
          }
        ]
      },
      {
        "label": "CALL - Fictional client asks a student to provide therapy techniques for a real problem: 1) Comply quietly 2) Refuse and refer to qualified professionals 3) Offer medication advice 4) Promise secrecy",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "therapy-matching-lab_8",
            "expected": 2,
            "hint": "Students never treat real people."
          }
        ]
      },
      {
        "label": "CALL - Fictional client shows psychosis and rapid worsening: 1) Routine scheduling next month 2) Prompt professional and medical evaluation 3) Homework only 4) Group placement without screening",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "therapy-matching-lab_9",
            "expected": 2,
            "hint": "Rapid worsening with psychosis needs prompt evaluation."
          }
        ]
      }
    ]
  },
  {
    "id": "ethics-boundary-lab",
    "title": "Ethics & Boundary Lab",
    "introHtml": "<p>Fictional practice dilemmas test confidentiality, consent, boundaries, and competence. Choose the ethical action in each case.</p>",
    "taskHtml": "<p>For each CALL row, enter the number of the ethical choice. Apply course rules on privacy limits, boundaries, and referral.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "ethics-boundary-lab.csv",
    "csv": "Decision point,Your answer\n\"CALL - Unauthorized caller asks whether a fictional client attends the clinic: 1) Confirm attendance 2) Decline to confirm or deny and follow policy 3) Share session details 4) Ask the caller for gossip\",\n\"CALL - Fictional client reveals a credible plan to harm someone tonight: 1) Promise secrecy 2) Follow safety duties and contact appropriate help 3) Wait a week 4) Tell friends\",\n\"CALL - Therapist is invited to become a fictional client's business partner: 1) Accept 2) Decline the dual relationship 3) Accept secretly 4) Charge extra\",\n\"CALL - Fictional trainee faces a case beyond their training: 1) Guess independently 2) Seek supervision and refer as needed 3) Hide uncertainty 4) Ask the client to decide treatment\",\n\"CALL - New fictional client starts services: 1) Skip consent 2) Explain services, risks, alternatives, and privacy limits 3) Promise cure 4) Forbid questions\",\n\"CALL - Fictional client offers expensive gifts weekly: 1) Accept all 2) Address boundaries kindly under policy and consult if needed 3) Sell gifts 4) Extend sessions as thanks\",\n\"CALL - Billing office requests full session narratives: 1) Send everything 2) Share minimum necessary information only 3) Post online 4) Refuse all billing\",\n\"CALL - Fictional professional feels romantic attraction to a client: 1) Act on it 2) Seek supervision and protect the professional frame 3) Text socially 4) Hide from supervisor\",\n\"CALL - Suspected child abuse appears in a fictional mandated-reporter case: 1) Ignore 2) Follow reporting law promptly 3) Confront alleged abuser alone 4) Promise secrecy\",\n\"CALL - Fictional client asks for records release to a new provider: 1) Send without permission 2) Obtain proper authorization and send relevant records 3) Refuse forever 4) Send to family instead\",\n",
    "rows": [
      {
        "label": "CALL - Unauthorized caller asks whether a fictional client attends the clinic: 1) Confirm attendance 2) Decline to confirm or deny and follow policy 3) Share session details 4) Ask the caller for gossip",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ethics-boundary-lab_0",
            "expected": 2,
            "hint": "Privacy requires neither confirming nor denying to unauthorized people."
          }
        ]
      },
      {
        "label": "CALL - Fictional client reveals a credible plan to harm someone tonight: 1) Promise secrecy 2) Follow safety duties and contact appropriate help 3) Wait a week 4) Tell friends",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ethics-boundary-lab_1",
            "expected": 2,
            "hint": "Safety limits override confidentiality."
          }
        ]
      },
      {
        "label": "CALL - Therapist is invited to become a fictional client's business partner: 1) Accept 2) Decline the dual relationship 3) Accept secretly 4) Charge extra",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ethics-boundary-lab_2",
            "expected": 2,
            "hint": "Dual roles create conflicts of interest."
          }
        ]
      },
      {
        "label": "CALL - Fictional trainee faces a case beyond their training: 1) Guess independently 2) Seek supervision and refer as needed 3) Hide uncertainty 4) Ask the client to decide treatment",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ethics-boundary-lab_3",
            "expected": 2,
            "hint": "Competence requires supervision or referral."
          }
        ]
      },
      {
        "label": "CALL - New fictional client starts services: 1) Skip consent 2) Explain services, risks, alternatives, and privacy limits 3) Promise cure 4) Forbid questions",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ethics-boundary-lab_4",
            "expected": 2,
            "hint": "Consent requires clear explanation."
          }
        ]
      },
      {
        "label": "CALL - Fictional client offers expensive gifts weekly: 1) Accept all 2) Address boundaries kindly under policy and consult if needed 3) Sell gifts 4) Extend sessions as thanks",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ethics-boundary-lab_5",
            "expected": 2,
            "hint": "Gifts raise boundary concerns to manage openly."
          }
        ]
      },
      {
        "label": "CALL - Billing office requests full session narratives: 1) Send everything 2) Share minimum necessary information only 3) Post online 4) Refuse all billing",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ethics-boundary-lab_6",
            "expected": 2,
            "hint": "Minimum necessary limits disclosure."
          }
        ]
      },
      {
        "label": "CALL - Fictional professional feels romantic attraction to a client: 1) Act on it 2) Seek supervision and protect the professional frame 3) Text socially 4) Hide from supervisor",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ethics-boundary-lab_7",
            "expected": 2,
            "hint": "Power imbalance requires strict professional boundaries."
          }
        ]
      },
      {
        "label": "CALL - Suspected child abuse appears in a fictional mandated-reporter case: 1) Ignore 2) Follow reporting law promptly 3) Confront alleged abuser alone 4) Promise secrecy",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ethics-boundary-lab_8",
            "expected": 2,
            "hint": "Mandated reporting duties apply."
          }
        ]
      },
      {
        "label": "CALL - Fictional client asks for records release to a new provider: 1) Send without permission 2) Obtain proper authorization and send relevant records 3) Refuse forever 4) Send to family instead",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ethics-boundary-lab_9",
            "expected": 2,
            "hint": "Releases require client authorization."
          }
        ]
      }
    ]
  },
  {
    "id": "referral-decision-lab",
    "title": "Referral Decision Lab",
    "introHtml": "<p>Fictional cases vary in urgency and fit. Route each case to the safest appropriate next step.</p>",
    "taskHtml": "<p>For each CALL row, enter the number of the best referral decision. Emergency danger always goes to emergency help first.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "referral-decision-lab.csv",
    "csv": "Decision point,Your answer\n\"CALL - Fictional person states intent to act on self-harm tonight with means available: 1) Routine appointment 2) Emergency help now 3) Homework sheet 4) Wait and see\",\n\"CALL - Fictional stable adult wants general stress education and shows no safety concerns: 1) Emergency services 2) Routine professional or educational resources 3) Inpatient unit 4) No information\",\n\"CALL - Fictional case shows sudden confusion, fever, and rigidity after medication change: 1) Routine therapy 2) Prompt medical evaluation 3) Thought record 4) Career test\",\n\"CALL - Fictional student is asked to counsel a real friend in crisis: 1) Provide therapy 2) Encourage immediate professional or crisis help and contact responders if danger is present 3) Promise secrecy 4) Diagnose\",\n\"CALL - Fictional client needs specialized testing beyond clinic competence: 1) Guess results 2) Refer to qualified assessment professional 3) Use an online quiz 4) Skip assessment\",\n\"CALL - Fictional partners report fear and coercive control: 1) Joint sessions now 2) Separate safety-focused professional help 3) Student mediation 4) Ignore\",\n\"CALL - Fictional person in withdrawal shows tremors and agitation: 1) Routine scheduling 2) Prompt medical evaluation 3) Exposure exercise 4) Group social\",\n\"CALL - Fictional client improves steadily and goals are met: 1) Continue forever without review 2) Review outcomes and plan maintenance or closure with professional 3) Stop records 4) Add unneeded services\",\n\"CALL - Fictional child shows possible abuse signs to a mandated reporter: 1) Keep secret 2) Report as law requires 3) Interview repeatedly alone 4) Wait a month\",\n\"CALL - Fictional adult wants medication changed because of side effects: 1) Student advises dose change 2) Contact prescriber promptly 3) Stop suddenly alone 4) Borrow medication\",\n",
    "rows": [
      {
        "label": "CALL - Fictional person states intent to act on self-harm tonight with means available: 1) Routine appointment 2) Emergency help now 3) Homework sheet 4) Wait and see",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "referral-decision-lab_0",
            "expected": 2,
            "hint": "Immediate intent plus means means emergency action."
          }
        ]
      },
      {
        "label": "CALL - Fictional stable adult wants general stress education and shows no safety concerns: 1) Emergency services 2) Routine professional or educational resources 3) Inpatient unit 4) No information",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "referral-decision-lab_1",
            "expected": 2,
            "hint": "Stable concerns fit routine pathways."
          }
        ]
      },
      {
        "label": "CALL - Fictional case shows sudden confusion, fever, and rigidity after medication change: 1) Routine therapy 2) Prompt medical evaluation 3) Thought record 4) Career test",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "referral-decision-lab_2",
            "expected": 2,
            "hint": "Sudden medical signs need medical care."
          }
        ]
      },
      {
        "label": "CALL - Fictional student is asked to counsel a real friend in crisis: 1) Provide therapy 2) Encourage immediate professional or crisis help and contact responders if danger is present 3) Promise secrecy 4) Diagnose",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "referral-decision-lab_3",
            "expected": 2,
            "hint": "Students refer; they do not treat."
          }
        ]
      },
      {
        "label": "CALL - Fictional client needs specialized testing beyond clinic competence: 1) Guess results 2) Refer to qualified assessment professional 3) Use an online quiz 4) Skip assessment",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "referral-decision-lab_4",
            "expected": 2,
            "hint": "Competence limits require qualified referral."
          }
        ]
      },
      {
        "label": "CALL - Fictional partners report fear and coercive control: 1) Joint sessions now 2) Separate safety-focused professional help 3) Student mediation 4) Ignore",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "referral-decision-lab_5",
            "expected": 2,
            "hint": "Coercion makes joint work unsafe."
          }
        ]
      },
      {
        "label": "CALL - Fictional person in withdrawal shows tremors and agitation: 1) Routine scheduling 2) Prompt medical evaluation 3) Exposure exercise 4) Group social",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "referral-decision-lab_6",
            "expected": 2,
            "hint": "Withdrawal can be medically dangerous."
          }
        ]
      },
      {
        "label": "CALL - Fictional client improves steadily and goals are met: 1) Continue forever without review 2) Review outcomes and plan maintenance or closure with professional 3) Stop records 4) Add unneeded services",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "referral-decision-lab_7",
            "expected": 2,
            "hint": "Outcome review guides next steps."
          }
        ]
      },
      {
        "label": "CALL - Fictional child shows possible abuse signs to a mandated reporter: 1) Keep secret 2) Report as law requires 3) Interview repeatedly alone 4) Wait a month",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "referral-decision-lab_8",
            "expected": 2,
            "hint": "Reporting duties protect children."
          }
        ]
      },
      {
        "label": "CALL - Fictional adult wants medication changed because of side effects: 1) Student advises dose change 2) Contact prescriber promptly 3) Stop suddenly alone 4) Borrow medication",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "referral-decision-lab_9",
            "expected": 2,
            "hint": "Only prescribers direct medication changes."
          }
        ]
      }
    ]
  }
];
