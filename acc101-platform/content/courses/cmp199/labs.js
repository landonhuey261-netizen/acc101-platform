// cmp199 — Scenario labs.
// Each row is checked on a single numeric input in column 1: an option number or a computed value.
module.exports = [
  {
    "id": "aplus-troubleshooting-lab",
    "title": "A+ Troubleshooting Scenario Lab",
    "introHtml": "<p><strong>Case — a dead office PC and a network that will not behave.</strong> It is Monday morning. A user's desktop PC will not turn on, the office printer is printing faded pages, and two computers on the same network keep dropping off, one at a time. You are the technician. Work each fault step by step, using the six-step troubleshooting method — and check every number before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Safety first.</strong> Before you touch any hardware: back up the user's data if the machine can be reached, power the machine off and unplug it before opening the case, and ground yourself with an anti-static wrist strap before handling parts. A technician who wipes a user's only copy of their files, or kills a part with static, has made the problem worse. The first scored row is a safety decision — get it right before anything else moves. This lab teaches knowledge and decision-making only; real hardware work is done with the machine powered off and unplugged, and you never open a PSU.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each number on paper before entering it. In real troubleshooting, the numbers are the diagnosis.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "SAFETY CALL — The user's PC will not turn on and you need to open the case to check the RAM. Your call: 1) Open the case while it is still plugged in and running 2) Back up the data if reachable, power off, unplug, ground yourself with an anti-static strap, then open the case 3) Open the PSU first to check inside it 4) Pull the RAM out with the power on to save time",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "safety_hw",
            "expected": 2,
            "hint": "Back up first, power off, unplug, ground yourself — and never open a PSU."
          }
        ]
      },
      {
        "label": "The PC shows no lights and no fans at all. Your first check is: 1) Replace the motherboard 2) The wall socket, the power cable, and the PSU switch 3) Reinstall Windows 4) Replace the monitor",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "nopower_first",
            "expected": 2,
            "hint": "Check the simplest causes first: socket, cable, switch."
          }
        ]
      },
      {
        "label": "The PC now powers on but beeps three times and shows the wrong amount of RAM. Your call: 1) Replace the CPU 2) Reseat the RAM and test one stick at a time 3) Buy a new monitor 4) Reinstall the printer driver",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "beep_ram",
            "expected": 2,
            "hint": "Beep codes and wrong RAM amounts point at loose or faulty RAM."
          }
        ]
      },
      {
        "label": "COMPUTED — A PC has a 500 W PSU. The parts draw 300 W under load. What percentage of the PSU rating is the load? Enter the number only.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "psu_pct",
            "expected": 60,
            "hint": "300 / 500 = 0.6, which is 60% — inside the 50–70% efficient range."
          }
        ]
      },
      {
        "label": "The office printer prints faded pages with vertical white lines and the toner is new. Your call: 1) Replace the USB cable 2) Run the cleaning cycle and inspect the drum for damage 3) Reinstall Windows 4) Add more paper",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "printer_drum",
            "expected": 2,
            "hint": "Faded pages with white lines and new toner point at a dirty or damaged drum."
          }
        ]
      },
      {
        "label": "Two computers keep dropping off the network, one at a time, while the rest work fine. Your call: 1) Replace the router 2) Check both devices' addresses for an IP conflict 3) Replace both monitors 4) Turn off the Wi-Fi",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ip_conflict",
            "expected": 2,
            "hint": "Devices dropping one at a time is the classic sign of an IP conflict."
          }
        ]
      },
      {
        "label": "A laptop shows the address 169.254.14.8 and cannot reach the internet. Your call: 1) The DNS server is down 2) No DHCP server answered — check the connection, then release and renew the address 3) The laptop needs a new battery 4) The monitor cable is loose",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "apipa_fix",
            "expected": 2,
            "hint": "169.254.x.x is APIPA: no DHCP answer. Check the connection, then renew."
          }
        ]
      },
      {
        "label": "COMPUTED — A user can ping a website by IP address but not by name. You check the DNS server and find it is down. The office has 8 computers affected. How many computers need their DNS setting fixed at the server (not per PC)? Enter the number of places to fix it (the server counts as 1).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "dns_fix_count",
            "expected": 1,
            "hint": "Fix DNS once, at the server — not once per computer."
          }
        ]
      },
      {
        "label": "You fixed all three faults. Which methodology steps are still missing before the job is done? 1) None — the fixes are enough 2) Steps 5 and 6: verify full system functionality and document findings, actions, and outcomes 3) Steps 1 and 2 4) Steps 3 and 4",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "method_steps",
            "expected": 2,
            "hint": "Verify the whole system works and document what you did — steps 5 and 6."
          }
        ]
      },
      {
        "label": "COMPUTED — A 4 TB drive must be initialised for a UEFI system. MBR supports disks up to 2 TB. How many terabytes OVER the MBR limit is this drive? Enter the number only.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gpt_over",
            "expected": 2,
            "hint": "4 TB minus the 2 TB MBR limit is 2 TB — so the drive needs GPT."
          }
        ]
      },
      {
        "label": "COMPUTED — A restore needs Sunday’s full backup plus Monday and Tuesday incrementals. How many backup pieces are restored in total? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "restore_pieces",
            "expected": 3,
            "hint": "Full plus two incrementals = 3 pieces, restored in date order."
          }
        ]
      },
      {
        "label": "DECISION — The fix works. To close the job professionally you: 1) Leave immediately 2) Verify full functionality, implement preventive measures, and document findings and actions 3) Delete the ticket 4) Blame the user in the notes",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "close_job",
            "expected": 2,
            "hint": "Steps 5 and 6 of the methodology: verify and document. The exam punishes skipping them."
          }
        ]
      }
    ]
  },
  {
    "id": "data-report-lab",
    "title": "Data Report Lab: From Messy File to Honest Report",
    "introHtml": "<p><strong>Case — the quarterly sales report.</strong> A manager needs a one-page report from a messy sales file: duplicates, mixed spellings, a suspicious spike, and a chart that flatters the numbers. You will clean, summarise, and report honestly. This app cannot run your spreadsheet; work each number on paper first.</p>",
    "taskHtml": "<p><strong>Step 0 — Privacy first.</strong> Before analysis: save an untouched raw copy, remove customer identifiers from the working copy, and merge any group too small to protect individuals. Enter the option number or computed value for each row.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "PRIVACY CALL — First action with the sales file: 1) Email it to the manager raw 2) Save a raw copy and strip customer names and emails from the working copy 3) Delete rows with blanks 4) Build the chart immediately",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "data-report-lab_1",
            "expected": 2,
            "hint": "Raw copy plus identifier removal precedes all analysis and sharing."
          }
        ]
      },
      {
        "label": "COMPUTED — The file has 900 rows; deduplication by order number removes 60. How many unique orders remain? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "data-report-lab_2",
            "expected": 840,
            "hint": "900 − 60 = 840."
          }
        ]
      },
      {
        "label": "DECISION — Region spellings include “North”, “north”, and “North ”. Your call: 1) Report three regions 2) Standardise and trim so they form one value 3) Delete two spellings’ rows 4) Rename the column",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "data-report-lab_3",
            "expected": 2,
            "hint": "Standardise text so categories match before counting."
          }
        ]
      },
      {
        "label": "COMPUTED — North sales after cleaning: 300, 200, 400, 100. What is the North total? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "data-report-lab_4",
            "expected": 1000,
            "hint": "300 + 200 + 400 + 100 = 1,000."
          }
        ]
      },
      {
        "label": "COMPUTED — North has 40 orders totalling 12,000 in the pivot; South has 20 orders totalling 9,000. Which region has the higher average order value? 1) North 2) South (Enter 1 or 2.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "data-report-lab_5",
            "expected": 2,
            "hint": "North average = 300; South average = 450. South leads on average."
          }
        ]
      },
      {
        "label": "DECISION — The pivot grand total disagrees with SUM of the source column. First check: 1) Chart colours 2) Source range coverage and refresh 3) Font sizes 4) File name",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "data-report-lab_6",
            "expected": 2,
            "hint": "Range and refresh are the usual culprits."
          }
        ]
      },
      {
        "label": "COMPUTED — Daily sales: 50, 52, 48, 51, 49, 50, 300. What is the median? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "data-report-lab_7",
            "expected": 50,
            "hint": "Sorted: 48, 49, 50, 50, 51, 52, 300. Median = 50."
          }
        ]
      },
      {
        "label": "DECISION — The 300 day: your call? 1) Delete it 2) Investigate against the source before deciding 3) Replace it with 50 4) Report the mean only",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "data-report-lab_8",
            "expected": 2,
            "hint": "Outliers are investigated, never silently removed."
          }
        ]
      },
      {
        "label": "COMPUTED — A draft chart compares 96 and 100 with the axis starting at 90 (visible lengths 6 and 10). The second bar looks how many times taller? (Enter a number like 1.67.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "data-report-lab_9",
            "expected": 1.67,
            "hint": "10 ÷ 6 ≈ 1.67, while the true ratio is about 1.04. Fix the axis to zero."
          }
        ]
      },
      {
        "label": "DECISION — The report’s takeaway claims “sales doubled” but data shows 100 to 150. Your call: 1) Keep the claim 2) Correct it to a 50% rise, matching the data 3) Remove the chart 4) Add a second axis",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "data-report-lab_10",
            "expected": 2,
            "hint": "Takeaways claim no more than the numbers support: 100 to 150 is +50%."
          }
        ]
      },
      {
        "label": "COMPUTED — Satisfaction: Group A 5 dissatisfied of 20; Group B 1 of 10. Correct combined dissatisfaction rate? (Enter the percentage number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "data-report-lab_11",
            "expected": 20,
            "hint": "(5+1) ÷ (20+10) = 6 ÷ 30 = 20%. Never average percentages."
          }
        ]
      },
      {
        "label": "DECISION — The finished report includes: 1) Headline only 2) Takeaway, charts from zero, sources, methods, limits, and data date 3) Raw customer appendix 4) No dates",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "data-report-lab_12",
            "expected": 2,
            "hint": "Honest reports state sources, methods, limits, and dates."
          }
        ]
      }
    ]
  },
  {
    "id": "cloud-ai-automation-lab",
    "title": "Cloud/AI Automation Lab: Design a Safe Workflow",
    "introHtml": "<p><strong>Case — automating order handling.</strong> A shop wants cloud storage for orders, AI-drafted customer replies, and automatic notifications — without privacy leaks, runaway costs, or errors reaching customers. You will design the workflow and compute its costs. This app cannot run automations; work each decision on paper first.</p>",
    "taskHtml": "<p><strong>Step 0 — Safety first.</strong> Before connecting anything: MFA on every account, least-privilege access for the workflow, personal data kept out of AI prompts unless protected terms and policy allow it, and a human review gate before customer-facing output. Enter the option number or computed value for each row.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "SAFETY CALL — First design decision for the AI reply step: 1) Send full customer histories to the AI 2) Send only needed text with identifiers removed, under protective data terms, with human review before sending 3) Let AI send replies directly 4) Share the mailbox password with the workflow",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cloud-ai-automation-lab_1",
            "expected": 2,
            "hint": "Minimise data, protect terms, and gate output with human review."
          }
        ]
      },
      {
        "label": "DECISION — Orders need a server the team fully controls. Model: 1) SaaS 2) IaaS 3) A shared document 4) Email",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cloud-ai-automation-lab_2",
            "expected": 2,
            "hint": "IaaS gives infrastructure control; SaaS is finished software."
          }
        ]
      },
      {
        "label": "COMPUTED — The server costs 0.05/hour and should run 8 hours/day × 22 days. Monthly cost? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cloud-ai-automation-lab_3",
            "expected": 8.8,
            "hint": "8 × 22 = 176 hours × 0.05 = 8.80."
          }
        ]
      },
      {
        "label": "COMPUTED — Left running 24/7 for 30 days instead: monthly cost? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cloud-ai-automation-lab_4",
            "expected": 36,
            "hint": "720 hours × 0.05 = 36.00. Forgotten resources bill silently."
          }
        ]
      },
      {
        "label": "DECISION — Backups for order data follow: 1) Sync only 2) 3-2-1 with tested restores and an off-site copy 3) A drive beside the server 4) Monthly screenshots",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cloud-ai-automation-lab_5",
            "expected": 2,
            "hint": "Three copies, two media, one off site, restores tested."
          }
        ]
      },
      {
        "label": "COMPUTED — Each order run uses 3 automation tasks. At 350 orders/month, tasks used? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cloud-ai-automation-lab_6",
            "expected": 1050,
            "hint": "350 × 3 = 1,050 tasks."
          }
        ]
      },
      {
        "label": "DECISION — The plan includes 1,000 tasks. At 1,050 the shop should: 1) Ignore it 2) Budget the overage or upgrade — cost scales with volume 3) Delete the workflow 4) Disable backups",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cloud-ai-automation-lab_7",
            "expected": 2,
            "hint": "Plan capacity must match volume; overages are a budgeting decision."
          }
        ]
      },
      {
        "label": "DECISION — Double submissions send two confirmations. Missing element: 1) Duplicate handling 2) More actions 3) Faster triggers 4) Bigger storage",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cloud-ai-automation-lab_8",
            "expected": 1,
            "hint": "Check whether the event was already processed."
          }
        ]
      },
      {
        "label": "COMPUTED — AI drafts: 600/month, 5% contain errors. Faulty drafts monthly? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cloud-ai-automation-lab_9",
            "expected": 30,
            "hint": "600 × 0.05 = 30 — caught by the review gate, not sent."
          }
        ]
      },
      {
        "label": "DECISION — The workflow holds the owner’s admin credentials. The violation: 1) Elasticity 2) Least privilege — scope access to only what the workflow needs 3) Iteration 4) Determinism",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cloud-ai-automation-lab_10",
            "expected": 2,
            "hint": "Scoped access confines damage from bugs or compromise."
          }
        ]
      },
      {
        "label": "DECISION — Before launch, test with: 1) Real orders only 2) Edge cases: empty fields, duplicates, long messages 3) No tests 4) Customer data in prompts",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cloud-ai-automation-lab_11",
            "expected": 2,
            "hint": "Edge-case testing on sample data finds failures safely."
          }
        ]
      },
      {
        "label": "DECISION — Monthly review covers: 1) Nothing 2) Run history, error rates, task costs, access scope, backup tests 3) Only the invoice total 4) Only AI output style",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cloud-ai-automation-lab_12",
            "expected": 2,
            "hint": "Review reliability, cost, access, and backups — drift grows failures and bills."
          }
        ]
      }
    ]
  }
];
