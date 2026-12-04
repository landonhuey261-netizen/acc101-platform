// cmp114 — Scenario labs.
// Each row is checked on a single numeric input in column 1: an option number or a computed value.
module.exports = [
  {
    "id": "cloud-setup-decisions",
    "title": "Cloud Setup Decisions",
    "introHtml": "<p><strong>Scenario — a small studio moves to the cloud.</strong> A five-person studio needs email, documents, file sharing, and one small server for a client project. You will choose services, secure accounts, and control costs. This app cannot create real accounts; work each decision and number on paper first.</p>",
    "taskHtml": "<p><strong>Step 0 — Security first.</strong> Before any data moves: turn on multi-factor authentication for every account, use unique passwords in a password manager, and confirm a backup exists. Enter the option number or computed value for each row.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "SECURITY CALL — The studio is about to move client files to cloud storage. First action: 1) Share the folder with an anyone-with-the-link setting 2) Enable MFA on all accounts and confirm backups before moving files 3) Use one shared password for the team 4) Skip backups because the cloud never fails",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cloud-setup-decisions_1",
            "expected": 2,
            "hint": "MFA and backups come before data moves. Shared passwords and open links are breaches waiting to happen."
          }
        ]
      },
      {
        "label": "DECISION — Email and documents with no servers to run: the fitting model is: 1) IaaS 2) SaaS 3) Private cloud 4) A server under a desk",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cloud-setup-decisions_2",
            "expected": 2,
            "hint": "SaaS provides finished tools the provider runs."
          }
        ]
      },
      {
        "label": "DECISION — The client project needs a specific server configuration the team controls fully. The fitting model is: 1) SaaS 2) IaaS 3) A shared spreadsheet 4) Email attachments",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cloud-setup-decisions_3",
            "expected": 2,
            "hint": "IaaS rents infrastructure the team configures and manages."
          }
        ]
      },
      {
        "label": "COMPUTED — The project server costs 0.05 per hour. It runs 8 hours a day, 22 days a month. What is the monthly compute cost? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cloud-setup-decisions_4",
            "expected": 8.8,
            "hint": "8 × 22 = 176 hours; 176 × 0.05 = 8.80."
          }
        ]
      },
      {
        "label": "COMPUTED — The same server is accidentally left running 24 hours a day for 30 days. What does that month cost? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cloud-setup-decisions_5",
            "expected": 36,
            "hint": "24 × 30 = 720 hours; 720 × 0.05 = 36.00. Pay-as-you-go punishes forgotten resources."
          }
        ]
      },
      {
        "label": "DECISION — A contract file must go to one named client. Sharing setting: 1) Anyone with the link, edit 2) Named client only, view access 3) Whole organisation, edit 4) Public link",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cloud-setup-decisions_6",
            "expected": 2,
            "hint": "Named-person view access matches one intended reader of sensitive material."
          }
        ]
      },
      {
        "label": "DECISION — A team member leaves the studio. Your call: 1) Leave their account; they might return 2) Remove their access promptly and review what they could reach 3) Change the shared password next month 4) Ask them to delete files themselves",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cloud-setup-decisions_7",
            "expected": 2,
            "hint": "Offboarding removes access promptly; shared passwords make this impossible to do cleanly."
          }
        ]
      },
      {
        "label": "COMPUTED — Storage: 400 GB of project files. The plan includes 200 GB; extra storage costs 0.02 per GB per month. What is the monthly extra-storage cost? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cloud-setup-decisions_8",
            "expected": 4,
            "hint": "Extra = 400 − 200 = 200 GB; 200 × 0.02 = 4.00."
          }
        ]
      },
      {
        "label": "DECISION — Sync is running on all devices. A file is accidentally deleted and the deletion syncs everywhere. What saves the file? 1) Faster sync 2) Version history or trash within its window, backed by a real backup 3) Renaming the folder 4) A second sync account",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cloud-setup-decisions_9",
            "expected": 2,
            "hint": "Sync mirrors deletions; version history and backups provide the way back."
          }
        ]
      },
      {
        "label": "DECISION — The studio wants one login to open email, documents, and storage. The safe way: 1) One shared team password 2) Single sign-on per person, each account protected by MFA 3) No passwords at all 4) Passwords on sticky notes",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cloud-setup-decisions_10",
            "expected": 2,
            "hint": "SSO per person with MFA gives convenience without shared-account chaos."
          }
        ]
      },
      {
        "label": "COMPUTED — Monthly costs: SaaS seats 5 × 12 = 60, server 8.80, extra storage 4. What is the total monthly cloud cost? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cloud-setup-decisions_11",
            "expected": 72.8,
            "hint": "60 + 8.80 + 4 = 72.80."
          }
        ]
      },
      {
        "label": "DECISION — A budget of 80 is set with alerts at 50% and 90%. The 90% alert fires mid-month. Your call: 1) Ignore it 2) Review the itemised bill for idle resources before month-end 3) Delete all backups 4) Turn off MFA",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cloud-setup-decisions_12",
            "expected": 2,
            "hint": "Budget alerts exist to trigger review while waste is still small."
          }
        ]
      }
    ]
  },
  {
    "id": "backup-and-recovery-lab",
    "title": "Backup and Recovery Decisions",
    "introHtml": "<p><strong>Scenario — the laptop that died.</strong> A freelancer’s laptop drive has failed. Whether the work survives depends on backup decisions made months earlier. You will design the backup plan that should have existed, and compute its costs. This app cannot run backups; work each number on paper first.</p>",
    "taskHtml": "<p><strong>Step 0 — Safety first.</strong> Before trusting any backup: test a restore and confirm one copy lives off site, separate from the machine it protects. Enter the option number or computed value for each row.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "SAFETY CALL — Which backup plan protects against the laptop being stolen from the same desk as its backup drive? 1) One backup drive beside the laptop 2) 3-2-1: three copies, two media, one off site in the cloud 3) Sync only 4) Emailing files to yourself occasionally",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "backup-and-recovery-lab_1",
            "expected": 2,
            "hint": "Copies sharing a location share a fate. The off-site copy survives theft and fire."
          }
        ]
      },
      {
        "label": "DECISION — Sync alone failed the freelancer because: 1) Sync is slow 2) Sync mirrors deletions and corruption; it is not a backup with older versions 3) Sync needs a password 4) Sync only works on phones",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "backup-and-recovery-lab_2",
            "expected": 2,
            "hint": "Sync keeps devices consistent now; backup keeps recoverable history."
          }
        ]
      },
      {
        "label": "COMPUTED — A full backup is 80 GB. Weekday changes total 4 GB per day. Six daily incrementals store how much in total? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "backup-and-recovery-lab_3",
            "expected": 24,
            "hint": "6 × 4 = 24 GB of incremental data."
          }
        ]
      },
      {
        "label": "COMPUTED — Six daily differentials (changes since Sunday’s full) store 4+8+12+16+20+24 GB. What is that total? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "backup-and-recovery-lab_4",
            "expected": 84,
            "hint": "4+8+12+16+20+24 = 84 GB. Differentials use more storage but restore from fewer pieces."
          }
        ]
      },
      {
        "label": "DECISION — Restoring Wednesday’s incremental backup requires: 1) Only Wednesday’s backup 2) Sunday’s full backup plus Monday, Tuesday, and Wednesday incrementals 3) A new computer 4) The sync folder",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "backup-and-recovery-lab_5",
            "expected": 2,
            "hint": "Incremental restore chains the full backup with every incremental since."
          }
        ]
      },
      {
        "label": "DECISION — The backup job reports “success” nightly. What proves it works? 1) The success message 2) A scheduled test restore that opens real files 3) A larger backup drive 4) More frequent backups",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "backup-and-recovery-lab_6",
            "expected": 2,
            "hint": "Only a tested restore proves a backup; success messages can hide silent corruption."
          }
        ]
      },
      {
        "label": "COMPUTED — Backups run nightly. A failure at 15:00 on Tuesday loses work since Monday night’s backup. Roughly how many hours of work are at risk if the workday is 8 hours and half of Tuesday was done? (Enter the number of hours.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "backup-and-recovery-lab_7",
            "expected": 4,
            "hint": "Half of Tuesday’s 8-hour day = 4 hours of work since the last backup. Backup frequency sets the maximum loss."
          }
        ]
      },
      {
        "label": "DECISION — To lose at most one hour of work, backups must run: 1) Weekly 2) At least hourly 3) Monthly 4) Only when remembered",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "backup-and-recovery-lab_8",
            "expected": 2,
            "hint": "Recovery point is set by backup frequency: hourly backups cap loss at about an hour."
          }
        ]
      },
      {
        "label": "DECISION — Backup encryption keys are stored only on the laptop being backed up. The flaw: 1) Encryption is too slow 2) Losing the laptop loses the key, making the backup unreadable 3) Keys expire monthly 4) Cloud backups cannot be encrypted",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "backup-and-recovery-lab_9",
            "expected": 2,
            "hint": "Keys must survive the disaster they protect against; store them separately."
          }
        ]
      },
      {
        "label": "COMPUTED — Cloud backup storage costs 0.02 per GB per month. Keeping 300 GB of backups costs how much monthly? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "backup-and-recovery-lab_10",
            "expected": 6,
            "hint": "300 × 0.02 = 6.00 per month."
          }
        ]
      },
      {
        "label": "DECISION — Retention keeps 30 daily backups. A file deleted 45 days ago is needed. Your call: 1) It is in the backup 2) It is beyond retention and gone — retention must match how far back recovery may be needed 3) Sync will restore it 4) The trash always keeps it",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "backup-and-recovery-lab_11",
            "expected": 2,
            "hint": "Retention windows are hard limits; set them from real recovery needs."
          }
        ]
      },
      {
        "label": "DECISION — The final backup plan is documented. It must state: 1) Only the tool name 2) Copies and locations, schedule, retention, key storage, and restore-test dates 3) The laptop model 4) Nothing; backups run themselves",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "backup-and-recovery-lab_12",
            "expected": 2,
            "hint": "A plan that names copies, schedule, retention, keys, and tests is a plan that survives staff changes."
          }
        ]
      }
    ]
  },
  {
    "id": "ai-automation-lab",
    "title": "AI and Automation Workflow Decisions",
    "introHtml": "<p><strong>Scenario — automating customer replies.</strong> A shop wants AI to draft replies to customer messages, with automation filing orders and notifying the team. You will design the workflow safely and compute its costs and error exposure. This app cannot run automations or AI; work each decision on paper first.</p>",
    "taskHtml": "<p><strong>Step 0 — Safety first.</strong> Before any customer data touches a workflow: keep personal data out of AI prompts unless the tool’s data terms and your policy clearly protect it, and place a human review gate before anything reaches a customer. Enter the option number or computed value for each row.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "SAFETY CALL — The workflow will summarise customer messages with an AI tool. First design decision: 1) Send full message histories with names and addresses 2) Send only the text needed, with identifiers removed, under data terms that protect it 3) Post messages publicly for faster answers 4) Skip review because AI is accurate",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ai-automation-lab_1",
            "expected": 2,
            "hint": "Data minimisation and protected data terms come before any AI step touches customer data."
          }
        ]
      },
      {
        "label": "DECISION — AI drafts replies; errors would reach customers directly. The design needs: 1) Faster sending 2) A human review gate approving drafts before sending 3) Broader account access 4) Fewer spot-checks",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ai-automation-lab_2",
            "expected": 2,
            "hint": "Review gates sit between AI output and consequences."
          }
        ]
      },
      {
        "label": "COMPUTED — 500 messages a month; spot-checks show 8% of AI drafts contain an error. How many faulty drafts is that monthly? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ai-automation-lab_3",
            "expected": 40,
            "hint": "500 × 0.08 = 40 faulty drafts — caught by the review gate instead of reaching customers."
          }
        ]
      },
      {
        "label": "DECISION — The trigger is “new order received”. The workflow adds a row, sends a confirmation, and notifies chat. A customer’s double submission creates two confirmations. Missing element: 1) Duplicate handling 2) A bigger task plan 3) More actions 4) A schedule trigger",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ai-automation-lab_4",
            "expected": 1,
            "hint": "Duplicate handling checks whether the event was already processed."
          }
        ]
      },
      {
        "label": "COMPUTED — Each order run uses 3 tasks. At 400 orders a month, how many tasks are used? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ai-automation-lab_5",
            "expected": 1200,
            "hint": "400 × 3 = 1,200 tasks."
          }
        ]
      },
      {
        "label": "DECISION — The plan includes 1,000 tasks. At 1,200 tasks the shop should: 1) Ignore the overage 2) Upgrade the plan, trim actions, or budget the overage — automation cost scales with volume 3) Delete the workflow 4) Turn off notifications",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ai-automation-lab_6",
            "expected": 2,
            "hint": "Cost scales with runs; plan capacity must match volume."
          }
        ]
      },
      {
        "label": "DECISION — The workflow is connected using the owner’s full admin account. The violation: 1) Elasticity 2) Least privilege — scope the workflow to only the resources it needs 3) Iteration 4) Determinism",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ai-automation-lab_7",
            "expected": 2,
            "hint": "Scoped access confines the damage a buggy or hijacked workflow can do."
          }
        ]
      },
      {
        "label": "DECISION — Before launch, the workflow is tested with: 1) Only perfect sample orders 2) Edge cases: empty fields, duplicates, very long messages 3) Real customer data immediately 4) No tests; launch and watch",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ai-automation-lab_8",
            "expected": 2,
            "hint": "Edge-case testing on sample data finds failures before customers do."
          }
        ]
      },
      {
        "label": "COMPUTED — An AI step classifies tickets. Below 80% confidence, tickets route to a human. Of 250 tickets, 30 fall below 80%. What percentage routes to humans? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ai-automation-lab_9",
            "expected": 12,
            "hint": "30 ÷ 250 = 0.12 = 12%. Confidence thresholds keep uncertain cases with people."
          }
        ]
      },
      {
        "label": "DECISION — The workflow breaks silently when an app changes its interface. The safeguard: 1) Hope customers report it 2) Failure alerts to a human plus weekly run-history review 3) More AI steps 4) Removing the review gate",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ai-automation-lab_10",
            "expected": 2,
            "hint": "Alerts and run-history reviews surface silent breakage early."
          }
        ]
      },
      {
        "label": "DECISION — Which task should stay human rather than automated? 1) Copying orders into a spreadsheet 2) Deciding whether an angry customer receives a refund 3) Sending a standard order confirmation 4) Filing invoices by date",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ai-automation-lab_11",
            "expected": 2,
            "hint": "Judgement-heavy, trust-sensitive decisions belong to people; rule-based repetition belongs to automation."
          }
        ]
      },
      {
        "label": "DECISION — The workflow is live. The monthly review checks: 1) Nothing; automation runs itself 2) Run history, error rates, task costs, access scope, and whether the review gate still catches errors 3) Only the bill total 4) Only the AI model name",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ai-automation-lab_12",
            "expected": 2,
            "hint": "Ongoing review covers reliability, cost, access, and the human gate — drift is where failures grow."
          }
        ]
      }
    ]
  }
];
