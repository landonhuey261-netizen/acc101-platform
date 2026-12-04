// crj107 — Scenario labs.
module.exports = [
  {
    "id": "classification-decisions",
    "title": "Classification & Housing Decisions Lab",
    "introHtml": "<p>A fictional intake team is classifying new arrivals. Use risk, needs, legal status, and safety facts in each row.</p>",
    "taskHtml": "<p>Enter the number of the best decision from the options printed in each row.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "classification-decisions.csv",
    "csv": "Decision point,Your answer\n\"CALL - A fictional pretrial detainee has no convictions and a court date tomorrow. Best first step? 1) Assign long-term prison programming 2) Complete intake screening and verify court information 3) Skip health screening 4) Place in restrictive housing without review\",\n\"CALL - A fictional resident reports a specific threat from another housing unit. Best response? 1) Ignore it 2) Assess safety and consider protective housing with review 3) Remove all services 4) Announce the report publicly\",\n\"CALL - A fictional risk tool scores a person low risk, but staff observe recent serious threats. Best action? 1) Follow the score blindly 2) Document an override with facts and review 3) Discard all records 4) Raise custody permanently\",\n\"CALL - A fictional resident completes programs and has six months of steady compliance. Best next step? 1) Reclassification review for lower custody 2) Automatic release 3) Remove visitation 4) Restart classification from zero\",\n\"CALL - A fictional person needs literacy classes and substance-use treatment. This finding belongs in: 1) Custody score only 2) Needs assessment 3) Disciplinary record 4) Visitation log\",\n\"CALL - A fictional facility places a person in administrative segregation after a fight. Required practice? 1) No documentation 2) Document reasons and schedule review 3) End medical care 4) Cancel all communication permanently\",\n\"CALL - A fictional older resident cannot climb to an upper bunk safely. Best action? 1) Disability accommodation review 2) Discipline for refusing 3) Ignore the issue 4) Move to restrictive housing\",\n\"CALL - A fictional jail reports 4,000 admissions in a year with a daily count of 300. This pattern shows: 1) Low turnover 2) High turnover 3) No pretrial population 4) Prison-level stays\",\n\"CALL - A fictional new arrival's medication will run out tonight. Best action? 1) Wait a week 2) Verify prescription for medication continuity 3) Confiscate all records 4) Skip intake\",\n\"CALL - A fictional classification committee changes custody after new court information arrives. This is: 1) Reclassification 2) Revocation 3) Discharge 4) Restitution\",\n\"CALL - A fictional resident in protective housing asks about classes. Best practice? 1) Deny all programming 2) Provide access consistent with safety 3) End reviews 4) Remove exercise\",\n\"CALL - A fictional officer notices a housing unit growing tense at shift change. Best first step? 1) Direct supervision and calm communication 2) Cancel counts 3) Ignore tension 4) Lock down without documentation\",\n",
    "rows": [
      {
        "label": "CALL - A fictional pretrial detainee has no convictions and a court date tomorrow. Best first step? 1) Assign long-term prison programming 2) Complete intake screening and verify court information 3) Skip health screening 4) Place in restrictive housing without review",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "classification-decisions_0",
            "expected": 2,
            "hint": "Pretrial status requires intake, screening, and court coordination."
          }
        ]
      },
      {
        "label": "CALL - A fictional resident reports a specific threat from another housing unit. Best response? 1) Ignore it 2) Assess safety and consider protective housing with review 3) Remove all services 4) Announce the report publicly",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "classification-decisions_1",
            "expected": 2,
            "hint": "Specific threats require assessment and reviewed protective steps."
          }
        ]
      },
      {
        "label": "CALL - A fictional risk tool scores a person low risk, but staff observe recent serious threats. Best action? 1) Follow the score blindly 2) Document an override with facts and review 3) Discard all records 4) Raise custody permanently",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "classification-decisions_2",
            "expected": 2,
            "hint": "Tools support judgment; documented overrides handle differing facts."
          }
        ]
      },
      {
        "label": "CALL - A fictional resident completes programs and has six months of steady compliance. Best next step? 1) Reclassification review for lower custody 2) Automatic release 3) Remove visitation 4) Restart classification from zero",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "classification-decisions_3",
            "expected": 1,
            "hint": "Sustained progress supports a reclassification review."
          }
        ]
      },
      {
        "label": "CALL - A fictional person needs literacy classes and substance-use treatment. This finding belongs in: 1) Custody score only 2) Needs assessment 3) Disciplinary record 4) Visitation log",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "classification-decisions_4",
            "expected": 2,
            "hint": "Service needs are identified through needs assessment."
          }
        ]
      },
      {
        "label": "CALL - A fictional facility places a person in administrative segregation after a fight. Required practice? 1) No documentation 2) Document reasons and schedule review 3) End medical care 4) Cancel all communication permanently",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "classification-decisions_5",
            "expected": 2,
            "hint": "Restrictive housing requires documented reasons and review."
          }
        ]
      },
      {
        "label": "CALL - A fictional older resident cannot climb to an upper bunk safely. Best action? 1) Disability accommodation review 2) Discipline for refusing 3) Ignore the issue 4) Move to restrictive housing",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "classification-decisions_6",
            "expected": 1,
            "hint": "Health and disability needs require accommodation review."
          }
        ]
      },
      {
        "label": "CALL - A fictional jail reports 4,000 admissions in a year with a daily count of 300. This pattern shows: 1) Low turnover 2) High turnover 3) No pretrial population 4) Prison-level stays",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "classification-decisions_7",
            "expected": 2,
            "hint": "Many admissions with a smaller daily count indicate high turnover."
          }
        ]
      },
      {
        "label": "CALL - A fictional new arrival's medication will run out tonight. Best action? 1) Wait a week 2) Verify prescription for medication continuity 3) Confiscate all records 4) Skip intake",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "classification-decisions_8",
            "expected": 2,
            "hint": "Medication continuity begins with prompt verification."
          }
        ]
      },
      {
        "label": "CALL - A fictional classification committee changes custody after new court information arrives. This is: 1) Reclassification 2) Revocation 3) Discharge 4) Restitution",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "classification-decisions_9",
            "expected": 1,
            "hint": "Updated placement after new information is reclassification."
          }
        ]
      },
      {
        "label": "CALL - A fictional resident in protective housing asks about classes. Best practice? 1) Deny all programming 2) Provide access consistent with safety 3) End reviews 4) Remove exercise",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "classification-decisions_10",
            "expected": 2,
            "hint": "Protective housing should preserve service access where safe."
          }
        ]
      },
      {
        "label": "CALL - A fictional officer notices a housing unit growing tense at shift change. Best first step? 1) Direct supervision and calm communication 2) Cancel counts 3) Ignore tension 4) Lock down without documentation",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "classification-decisions_11",
            "expected": 1,
            "hint": "Presence and communication address tension early."
          }
        ]
      }
    ]
  },
  {
    "id": "supervision-decisions",
    "title": "Probation & Parole Decisions Lab",
    "introHtml": "<p>A fictional supervision team reviews cases. Match each response to risk, compliance, and support needs.</p>",
    "taskHtml": "<p>Enter the number of the best decision from the options printed in each row.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "supervision-decisions.csv",
    "csv": "Decision point,Your answer\n\"CALL - A fictional person on probation misses one appointment but calls ahead and reschedules. Best response? 1) Immediate revocation 2) Document, reschedule, and reinforce expectations 3) Ignore all conditions 4) End supervision\",\n\"CALL - A fictional person misses three appointments without contact. Best next step? 1) Graduated response with increased reporting 2) Discharge 3) Remove treatment 4) No documentation\",\n\"CALL - A fictional parolee loses a job but reports it the same day. Best response? 1) Revocation hearing immediately 2) Support job search and adjust plan 3) Ignore employment condition 4) Cancel housing\",\n\"CALL - A fictional person completes all conditions and shows a year of stability. Best action? 1) Consider discharge or reduced supervision 2) Add conditions without reason 3) Restart supervision 4) Remove earned progress\",\n\"CALL - A fictional release plan lacks housing two weeks before parole. Best action? 1) Release without a plan 2) Escalate housing referrals and residential options 3) Cancel parole permanently 4) Skip identification documents\",\n\"CALL - A fictional high-risk case needs frequent verification of curfew. Best tool? 1) Intensive supervision with monitoring as ordered 2) No contact 3) Annual reporting 4) Discharge\",\n\"CALL - A fictional person violates curfew once for a verified work shift. Best response? 1) Verify facts and adjust reporting if appropriate 2) Automatic prison return 3) Ignore verification 4) End employment\",\n\"CALL - A fictional board reviews program completion, behavior, and a release plan. This decision is: 1) Discretionary release review 2) Intake screening 3) Grievance review 4) Classification only\",\n\"CALL - A fictional person is released on the statutory date with conditions. This is: 1) Mandatory release 2) Diversion 3) Discharge 4) Probation intake\",\n\"CALL - A fictional officer connects a participant to treatment, housing, and a mentor. This reflects: 1) Reentry support 2) Revocation 3) Segregation 4) Incapacitation only\",\n\"CALL - A fictional person repeatedly refuses treatment and misses reporting despite warnings. Best action? 1) Report to the court or board for a hearing 2) Ignore violations 3) Discharge early 4) Remove all conditions\",\n\"CALL - A fictional supervision plan rewards six months of progress with fewer check-ins. This uses: 1) Incentives and step-down supervision 2) Revocation 3) Net-widening 4) Segregation\",\n",
    "rows": [
      {
        "label": "CALL - A fictional person on probation misses one appointment but calls ahead and reschedules. Best response? 1) Immediate revocation 2) Document, reschedule, and reinforce expectations 3) Ignore all conditions 4) End supervision",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "supervision-decisions_0",
            "expected": 2,
            "hint": "A minor, communicated miss fits a proportionate documented response."
          }
        ]
      },
      {
        "label": "CALL - A fictional person misses three appointments without contact. Best next step? 1) Graduated response with increased reporting 2) Discharge 3) Remove treatment 4) No documentation",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "supervision-decisions_1",
            "expected": 1,
            "hint": "Repeated misses support graduated sanctions."
          }
        ]
      },
      {
        "label": "CALL - A fictional parolee loses a job but reports it the same day. Best response? 1) Revocation hearing immediately 2) Support job search and adjust plan 3) Ignore employment condition 4) Cancel housing",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "supervision-decisions_2",
            "expected": 2,
            "hint": "Prompt reporting plus support addresses the barrier."
          }
        ]
      },
      {
        "label": "CALL - A fictional person completes all conditions and shows a year of stability. Best action? 1) Consider discharge or reduced supervision 2) Add conditions without reason 3) Restart supervision 4) Remove earned progress",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "supervision-decisions_3",
            "expected": 1,
            "hint": "Sustained compliance supports step-down or discharge."
          }
        ]
      },
      {
        "label": "CALL - A fictional release plan lacks housing two weeks before parole. Best action? 1) Release without a plan 2) Escalate housing referrals and residential options 3) Cancel parole permanently 4) Skip identification documents",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "supervision-decisions_4",
            "expected": 2,
            "hint": "Housing gaps require active reentry planning."
          }
        ]
      },
      {
        "label": "CALL - A fictional high-risk case needs frequent verification of curfew. Best tool? 1) Intensive supervision with monitoring as ordered 2) No contact 3) Annual reporting 4) Discharge",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "supervision-decisions_5",
            "expected": 1,
            "hint": "Higher risk supports intensive supervision."
          }
        ]
      },
      {
        "label": "CALL - A fictional person violates curfew once for a verified work shift. Best response? 1) Verify facts and adjust reporting if appropriate 2) Automatic prison return 3) Ignore verification 4) End employment",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "supervision-decisions_6",
            "expected": 1,
            "hint": "Verified facts guide a proportionate response."
          }
        ]
      },
      {
        "label": "CALL - A fictional board reviews program completion, behavior, and a release plan. This decision is: 1) Discretionary release review 2) Intake screening 3) Grievance review 4) Classification only",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "supervision-decisions_7",
            "expected": 1,
            "hint": "Boards review readiness for discretionary release."
          }
        ]
      },
      {
        "label": "CALL - A fictional person is released on the statutory date with conditions. This is: 1) Mandatory release 2) Diversion 3) Discharge 4) Probation intake",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "supervision-decisions_8",
            "expected": 1,
            "hint": "Release required by law is mandatory release."
          }
        ]
      },
      {
        "label": "CALL - A fictional officer connects a participant to treatment, housing, and a mentor. This reflects: 1) Reentry support 2) Revocation 3) Segregation 4) Incapacitation only",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "supervision-decisions_9",
            "expected": 1,
            "hint": "Coordinated services support reentry."
          }
        ]
      },
      {
        "label": "CALL - A fictional person repeatedly refuses treatment and misses reporting despite warnings. Best action? 1) Report to the court or board for a hearing 2) Ignore violations 3) Discharge early 4) Remove all conditions",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "supervision-decisions_10",
            "expected": 1,
            "hint": "Serious repeated violations require formal review."
          }
        ]
      },
      {
        "label": "CALL - A fictional supervision plan rewards six months of progress with fewer check-ins. This uses: 1) Incentives and step-down supervision 2) Revocation 3) Net-widening 4) Segregation",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "supervision-decisions_11",
            "expected": 1,
            "hint": "Incentives reinforce progress and focus resources."
          }
        ]
      }
    ]
  },
  {
    "id": "reentry-plan-builder",
    "title": "Reentry Plan Builder Lab",
    "introHtml": "<p>A fictional team is building release plans. Choose the step that best completes each plan.</p>",
    "taskHtml": "<p>Enter the number of the best decision from the options printed in each row.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "reentry-plan-builder.csv",
    "csv": "Decision point,Your answer\n\"CALL - A fictional person leaves custody without identification. First plan step? 1) Ignore documents 2) Arrange identification and records before release 3) Delay all services 4) Cancel housing\",\n\"CALL - A fictional person needs weekly clinic care after release. Best plan element? 1) Continuity of care with appointment and records 2) No referral 3) Stop medication 4) Wait for crisis\",\n\"CALL - A fictional employer requires a verified address. Best step? 1) Confirm housing and document it in the plan 2) Skip housing 3) Use a false address 4) Cancel employment\",\n\"CALL - A fictional family offers support but needs clear expectations. Best step? 1) Family meeting to set roles and boundaries 2) Exclude family entirely 3) Promise no rules 4) End supervision\",\n\"CALL - A fictional person owes restitution. Best plan element? 1) A realistic payment schedule 2) Ignore the obligation 3) Pay nothing until discharge 4) Hide income\",\n\"CALL - A fictional participant finishes a vocational course. Next step? 1) Connect credential to job search and employers 2) Discard the credential 3) Stop planning 4) Remove work goals\",\n\"CALL - A fictional person has no transportation to reporting. Best step? 1) Plan transit, passes, or schedule adjustments 2) Mark violations without inquiry 3) Cancel reporting 4) Revoke immediately\",\n\"CALL - A fictional team tracks employment, housing stability, and reconviction. These are: 1) Outcome measures 2) Grievances 3) Custody levels 4) Conditions only\",\n\"CALL - A fictional program has long waitlists for treatment. Best management step? 1) Track seats and prioritize by need and release date 2) Stop referrals 3) Admit randomly without records 4) Hide the waitlist\",\n\"CALL - A fictional person relapses once and self-reports. Best response? 1) Treatment review and support with proportionate response 2) Automatic discharge 3) Ignore safety 4) End all services\",\n\"CALL - A fictional plan names owners and dates for housing, clinic, and job steps. This is: 1) An implementation-ready case plan 2) A grievance 3) A custody score 4) A disciplinary hearing\",\n\"CALL - A fictional agency reviews outcomes and changes referral timing. This reflects: 1) Continuous improvement 2) Revocation 3) Net-widening 4) Segregation\",\n",
    "rows": [
      {
        "label": "CALL - A fictional person leaves custody without identification. First plan step? 1) Ignore documents 2) Arrange identification and records before release 3) Delay all services 4) Cancel housing",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "reentry-plan-builder_0",
            "expected": 2,
            "hint": "Identification unlocks housing, work, and benefits."
          }
        ]
      },
      {
        "label": "CALL - A fictional person needs weekly clinic care after release. Best plan element? 1) Continuity of care with appointment and records 2) No referral 3) Stop medication 4) Wait for crisis",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "reentry-plan-builder_1",
            "expected": 1,
            "hint": "Continuity of care prevents treatment gaps."
          }
        ]
      },
      {
        "label": "CALL - A fictional employer requires a verified address. Best step? 1) Confirm housing and document it in the plan 2) Skip housing 3) Use a false address 4) Cancel employment",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "reentry-plan-builder_2",
            "expected": 1,
            "hint": "Verified housing supports employment and supervision."
          }
        ]
      },
      {
        "label": "CALL - A fictional family offers support but needs clear expectations. Best step? 1) Family meeting to set roles and boundaries 2) Exclude family entirely 3) Promise no rules 4) End supervision",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "reentry-plan-builder_3",
            "expected": 1,
            "hint": "Clear family roles strengthen support."
          }
        ]
      },
      {
        "label": "CALL - A fictional person owes restitution. Best plan element? 1) A realistic payment schedule 2) Ignore the obligation 3) Pay nothing until discharge 4) Hide income",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "reentry-plan-builder_4",
            "expected": 1,
            "hint": "A realistic schedule supports repair and compliance."
          }
        ]
      },
      {
        "label": "CALL - A fictional participant finishes a vocational course. Next step? 1) Connect credential to job search and employers 2) Discard the credential 3) Stop planning 4) Remove work goals",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "reentry-plan-builder_5",
            "expected": 1,
            "hint": "Credentials should link to employment steps."
          }
        ]
      },
      {
        "label": "CALL - A fictional person has no transportation to reporting. Best step? 1) Plan transit, passes, or schedule adjustments 2) Mark violations without inquiry 3) Cancel reporting 4) Revoke immediately",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "reentry-plan-builder_6",
            "expected": 1,
            "hint": "Transportation planning removes a compliance barrier."
          }
        ]
      },
      {
        "label": "CALL - A fictional team tracks employment, housing stability, and reconviction. These are: 1) Outcome measures 2) Grievances 3) Custody levels 4) Conditions only",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "reentry-plan-builder_7",
            "expected": 1,
            "hint": "Tracked results are outcome measures."
          }
        ]
      },
      {
        "label": "CALL - A fictional program has long waitlists for treatment. Best management step? 1) Track seats and prioritize by need and release date 2) Stop referrals 3) Admit randomly without records 4) Hide the waitlist",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "reentry-plan-builder_8",
            "expected": 1,
            "hint": "Transparent prioritization manages scarce seats fairly."
          }
        ]
      },
      {
        "label": "CALL - A fictional person relapses once and self-reports. Best response? 1) Treatment review and support with proportionate response 2) Automatic discharge 3) Ignore safety 4) End all services",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "reentry-plan-builder_9",
            "expected": 1,
            "hint": "Self-reporting supports a treatment-focused response."
          }
        ]
      },
      {
        "label": "CALL - A fictional plan names owners and dates for housing, clinic, and job steps. This is: 1) An implementation-ready case plan 2) A grievance 3) A custody score 4) A disciplinary hearing",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "reentry-plan-builder_10",
            "expected": 1,
            "hint": "Owners and dates make a case plan actionable."
          }
        ]
      },
      {
        "label": "CALL - A fictional agency reviews outcomes and changes referral timing. This reflects: 1) Continuous improvement 2) Revocation 3) Net-widening 4) Segregation",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "reentry-plan-builder_11",
            "expected": 1,
            "hint": "Using results to adjust practice is continuous improvement."
          }
        ]
      }
    ]
  }
];
