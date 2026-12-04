module.exports = [
  {
    "id": "aplus-core-1",
    "title": "A+ Core 1 Study Guide",
    "blurb": "The complete A+ Core 1 (220-1201) review: hardware, networking, mobile devices, virtualization and cloud, and troubleshooting — 90 questions in 90 minutes, passing at 675 on a 100–900 scaled scale, not a percentage.",
    "introHtml": "<p>The complete A+ Core 1 (220-1201) review: hardware, networking, mobile devices, virtualization and cloud computing, and hardware and network troubleshooting — the current V15 exam. All content in this guide is original review material for exam preparation. It is educational content only and does not certify anyone.</p><p><strong>Read this first:</strong> the 220-1101/1102 exams retired September 25, 2025. Do not study or book those — this course is built to the current 220-1201/220-1202 series. Core 1 passes at <strong>675 on a 100–900 scaled scale</strong>, NOT a percentage. The 70% used on this course's practice exams is a <strong>practice benchmark only</strong>.</p>",
    "sections": [
      {
        "heading": "The exam, stated plainly: 90 questions, 90 minutes, scaled score",
        "html": "<p>The real CompTIA A+ Core 1 exam (220-1201) is <strong>up to 90 questions in 90 minutes</strong>, including <strong>performance-based questions (PBQs)</strong> — tasks to do, such as dragging the right cable to the right port or configuring a setting in a simulated screen — alongside multiple choice. It passes at <strong>675 on a 100–900 scaled scale</strong>. That is <strong>not a percentage</strong>: there is no percentage pass mark, and the scaled score is not a percentage. The 70% used on this course's practice exams is a <strong>practice benchmark only</strong>, chosen so you can measure your revision; it is never the CompTIA pass mark. The exam is taken at a <strong>Pearson VUE</strong> test centre or by online proctoring where offered. This guide states no exam fee, because fees are set by CompTIA and change.</p>"
      },
      {
        "heading": "The five domains — and their weights",
        "html": "<p>The V15 (220-1201) objectives organise Core 1 into five domains. <strong>Mobile Devices (13%)</strong>: laptop hardware, displays, accessories, connectivity, and mobile device management. <strong>Networking (20%)</strong>: ports and protocols, network hardware, wireless, services, SOHO setup, and network tools. <strong>Hardware (25%)</strong>: displays, cables and connectors, memory, storage, motherboards, power, and printers. <strong>Virtualization and Cloud Computing (11%)</strong>: virtual machines, hypervisors, cloud models (IaaS, PaaS, SaaS), and cloud characteristics. <strong>Hardware and Network Troubleshooting (29%)</strong>: the biggest domain — the six-step methodology applied to hardware, storage, displays, mobile devices, networks, and printers.</p><p>Two study implications follow. First, troubleshooting is worth nearly a third of the exam, so the six-step method, the commands (ipconfig, ping, tracert, nslookup, netstat), and the tools (cable tester, loopback plug, toner probe, Wi-Fi analyzer) are the highest-yield facts in this course. Second, the exam tests decisions, not recall: the questions describe a scenario and ask what you do next, so practise with scenarios, not flashcards alone.</p>"
      },
      {
        "heading": "Hardware: the numbers and pairs to memorise",
        "html": "<p><strong>Memory:</strong> DDR4 and DDR5 do not mix; SO-DIMM is the laptop form factor; dual channel pairs beat single sticks; ECC is for servers. <strong>Storage:</strong> HDD is cheap bulk, SATA SSD is fast, NVMe over PCIe is fastest; RAID 0 is speed only, RAID 1 mirrors, RAID 5 survives one disk failure (at least three disks), RAID 6 survives two, RAID 1+0 needs at least four. <strong>Power:</strong> size the PSU with headroom (50–70% load); the 24-pin powers the board, the 4/8-pin EPS powers the CPU. <strong>Displays:</strong> IPS for colour, OLED for true blacks; HDMI is the all-rounder, DisplayPort is the PC standard for high refresh rates, USB-C carries video, data, and power. <strong>Printers:</strong> laser uses toner and a fuser; inkjet sprays liquid ink and clogs when unused; thermal uses heat on special paper; impact strikes a ribbon.</p>"
      },
      {
        "heading": "Networking: ports, Wi-Fi, and the SOHO setup",
        "html": "<p><strong>Ports to know:</strong> 21 FTP, 22 SSH, 23 Telnet (old, unencrypted — avoid), 25 SMTP, 53 DNS, 67/68 DHCP, 80 HTTP, 110 POP3, 143 IMAP, 443 HTTPS, 445 SMB, 3389 RDP. <strong>TCP</strong> is reliable and resends lost data; <strong>UDP</strong> is fast and does not check. <strong>IP:</strong> IPv4 is four dotted numbers, IPv6 is long hex; DHCP hands out addresses, DNS turns names into addresses, and 169.254.x.x (APIPA) means no DHCP server answered. <strong>Wi-Fi:</strong> 802.11ax (Wi-Fi 6) is current; 2.4 GHz reaches further, 5 GHz is faster; use channels 1, 6, or 11 on 2.4 GHz; WPA3 is the current security and WEP is broken. <strong>SOHO setup order:</strong> modem, router, change the default admin password, WPA3 Wi-Fi, then test wired first and wireless second.</p>"
      },
      {
        "heading": "Troubleshooting: the method and the commands",
        "html": "<p>The six steps, in order: <strong>1.</strong> identify the problem, <strong>2.</strong> establish a theory of probable cause, <strong>3.</strong> test the theory, <strong>4.</strong> establish a plan of action and implement the solution, <strong>5.</strong> verify full system functionality and implement preventive measures, <strong>6.</strong> document findings, actions, and outcomes. The exam punishes skipping steps 5 and 6. <strong>Commands in order:</strong> ipconfig (do I have an address?), ping the gateway, ping by IP, ping by name (IP works but name fails means DNS), tracert (where does the path break?), nslookup (what does DNS say?), netstat (which ports are open?). <strong>Tools:</strong> cable tester checks wiring, loopback plug tests a port, toner probe traces a cable, Wi-Fi analyzer shows crowded channels, multimeter checks voltage. <strong>Symptoms:</strong> clicking HDD means back up now; beep codes point at RAM; overheating means dust, fans, and thermal paste; two devices dropping means an IP conflict.</p>"
      },
      {
        "heading": "How to use the practice exam and where to take the real one",
        "html": "<p>Take the Core 1 practice exam in this course when you have finished Modules 1–3. It is 90 questions in 90 minutes at the 70% practice benchmark, matching the real exam's length. Read every explanation, including the ones for questions you got right — the explanations say why each wrong choice is wrong, and that is where the learning is. Then restudy your weakest domain and retake it. A pass at the 70% practice benchmark with no domain left weak is a reasonable sign of readiness — but it is a practice benchmark, not a prediction. The real exam is scaled, and no practice score can guarantee a pass. On exam day, read each stem twice, answer the question that is actually asked, flag the hard ones and come back, and never leave a question blank.</p><p>The real Core 1 exam (220-1201) is taken at a <strong>Pearson VUE</strong> test centre or by online proctoring where offered, after you book through CompTIA. Start at CompTIA's official site and read the current exam objectives there before you book, because the objectives are the authority on what is tested. This guide states no fees, because fees are set by CompTIA and change. No textbook is named in this course — use the official CompTIA objectives and the review modules here.</p>"
      }
    ]
  },
  {
    "id": "aplus-core-2",
    "title": "A+ Core 2 Study Guide",
    "blurb": "The complete A+ Core 2 (220-1202) review: operating systems, security, software troubleshooting, and operational procedures — 90 questions in 90 minutes, passing at 700 on a 100–900 scaled scale, not a percentage.",
    "introHtml": "<p>The complete A+ Core 2 (220-1202) review: operating systems, security, software troubleshooting, and operational procedures — the current V15 exam. All content in this guide is original review material for exam preparation. It is educational content only and does not certify anyone.</p><p><strong>Read this first:</strong> the 220-1101/1102 exams retired September 25, 2025. Do not study or book those — this course is built to the current 220-1201/220-1202 series. Core 2 passes at <strong>700 on a 100–900 scaled scale</strong>, NOT a percentage. The 70% used on this course's practice exams is a <strong>practice benchmark only</strong>.</p>",
    "sections": [
      {
        "heading": "The exam, stated plainly: 90 questions, 90 minutes, scaled score",
        "html": "<p>The real CompTIA A+ Core 2 exam (220-1202) is <strong>up to 90 questions in 90 minutes</strong>, including <strong>performance-based questions (PBQs)</strong> — tasks to do in a simulated screen — alongside multiple choice. It passes at <strong>700 on a 100–900 scaled scale</strong>. That is <strong>not a percentage</strong>: there is no percentage pass mark, and the scaled score is not a percentage. The 70% used on this course's practice exams is a <strong>practice benchmark only</strong>, chosen so you can measure your revision; it is never the CompTIA pass mark. The exam is taken at a <strong>Pearson VUE</strong> test centre or by online proctoring where offered. This guide states no exam fee, because fees are set by CompTIA and change. Candidates commonly find Core 2 conceptually deeper than Core 1 — Windows account types, malware remediation steps, and the social-engineering taxonomy need more than one read.</p>"
      },
      {
        "heading": "The four domains — and their weights",
        "html": "<p>The V15 (220-1202) objectives organise Core 2 into four domains. <strong>Operating Systems (31%)</strong>: Windows editions and features, file systems, macOS, Linux, and the command line. <strong>Security (25%)</strong>: malware, social engineering, authentication, access control, and securing SOHO networks. <strong>Software Troubleshooting (22%)</strong>: Windows problems, malware removal, and mobile-device security issues. <strong>Operational Procedures (22%)</strong>: change management, ticketing, documentation, incident response, safety, and professionalism.</p><p>Two study implications follow. First, operating systems is the biggest domain, so the Windows tools (Task Manager, Event Viewer, Disk Management, Device Manager), the file systems, and the Linux commands are the highest-yield facts. Second, the exam tests judgement as much as knowledge: which step comes next, which tool fits the symptom, and what a professional technician does in a real situation.</p>"
      },
      {
        "heading": "Operating systems: the facts to memorise",
        "html": "<p><strong>Windows editions:</strong> Home is personal; Pro adds BitLocker, Remote Desktop hosting, and domain join; Enterprise adds large-organisation management. <strong>Installs:</strong> clean install wipes the drive, in-place upgrade keeps files and apps; back up first, always. <strong>File systems:</strong> NTFS is the Windows standard; FAT32 cannot hold a file over 4 GB; exFAT handles large files on flash drives and works on Windows and macOS; GPT is the modern partition style (UEFI boot, disks over 2 TB), MBR is limited to 2 TB. <strong>Tools:</strong> Task Manager for runaway processes, Event Viewer for logs, Device Manager for drivers, Disk Management for partitions. <strong>Commands:</strong> sfc /scannow repairs Windows system files, chkdsk checks the disk — do not mix them up. <strong>macOS:</strong> System Settings, Finder, Time Machine, Disk Utility, APFS. <strong>Linux:</strong> ls, pwd, cd, cp, mv, rm, chmod, grep, sudo, apt; root has full control.</p>"
      },
      {
        "heading": "Security: malware, social engineering, and locking down",
        "html": "<p><strong>Malware:</strong> virus attaches to a file, worm spreads by itself, Trojan pretends to be useful, ransomware encrypts files (restore from backup — do not pay), spyware watches, keylogger records keystrokes, rootkit hides deep. <strong>Removal order:</strong> identify, quarantine, disable System Restore, remediate in Safe Mode, schedule scans and updates, re-enable System Restore with a new restore point, educate the user. If removal fails, a clean install from known-good media is the safe answer. <strong>Social engineering:</strong> phishing (email/message), vishing (voice call), smishing (text), whaling (executive), pretexting (false story), tailgating (following through a door), shoulder surfing (watching typing), dumpster diving (searching rubbish), baiting (infected USB stick). <strong>Authentication:</strong> know + have + are; MFA is the strongest defence against stolen passwords; least privilege; BitLocker encrypts the whole drive. <strong>SOHO security:</strong> change the admin password, WPA3, guest network, firmware updates, WPS off, firewall on.</p>"
      },
      {
        "heading": "Software troubleshooting and operational procedures",
        "html": "<p><strong>Windows troubleshooting:</strong> slow — Task Manager, disk space, startup programs, malware scan; app crashes — restart, update, reinstall, Event Viewer; will not boot — Safe Mode, roll back the driver, Startup Repair, System Restore; blue screen — note the stop code and think about what changed. <strong>Backups:</strong> full (slow to run, fast to restore), incremental (fast to run, slow to restore — needs the full plus every incremental), differential (middle — full plus the latest differential); test the restore, and keep a copy off site. <strong>Change management:</strong> request, approve, plan, test, schedule outside business hours, implement, document. <strong>Incident response:</strong> identify, contain, eradicate, recover, learn. <strong>Safety:</strong> ESD wrist strap and mat, unplug before opening a case, never open a PSU (capacitors hold a charge), MSDS for chemicals, recycle e-waste. <strong>Professionalism:</strong> plain language, respect privacy, never look through a user's files, follow up after the fix.</p>"
      },
      {
        "heading": "How to use the practice exam and where to take the real one",
        "html": "<p>Take the Core 2 practice exam in this course when you have finished Modules 4–6. It is 90 questions in 90 minutes at the 70% practice benchmark, matching the real exam's length. Read every explanation, including the ones for questions you got right — the explanations say why each wrong choice is wrong, and that is where the learning is. Then restudy your weakest domain and retake it. A pass at the 70% practice benchmark with no domain left weak is a reasonable sign of readiness — but it is a practice benchmark, not a prediction. The real exam is scaled, and no practice score can guarantee a pass. On exam day, read each stem twice, flag the hard ones and come back, and never leave a question blank.</p><p>The real Core 2 exam (220-1202) is taken at a <strong>Pearson VUE</strong> test centre or by online proctoring where offered, after you book through CompTIA. You need both Core 1 and Core 2 to earn A+. Start at CompTIA's official site and read the current exam objectives there before you book. This guide states no fees, because fees are set by CompTIA and change. No textbook is named in this course — use the official CompTIA objectives and the review modules here.</p>"
      }
    ]
  },
  {
    "id": "data-analysis",
    "title": "Data Analysis Study Guide",
    "blurb": "The complete data-analysis review: tidy data, formulas and functions, cleaning, pivots, honest charts, statistics basics, pandas, and data ethics — 40 questions in 50 minutes at the 70% practice benchmark.",
    "introHtml": "<p>The complete data-analysis review for the capstone practice exam: everything from cmp113, compressed into exam-ready form. All content is original review material. It is educational content only and does not certify anyone.</p><p><strong>Read this first:</strong> the Data Analysis practice exam is <strong>40 questions in 50 minutes</strong> at a <strong>70% practice benchmark</strong> set by this course to measure readiness. There is no external certifying body behind this practice exam, and passing it certifies no one.</p>",
    "sections": [
      {
        "heading": "The exam, stated plainly",
        "html": "<p>The practice exam spans the whole of cmp113: tidy data and questions, formulas and references, everyday functions, cleaning, sorting and filtering, pivot tables, charts and dashboards, statistics basics, pandas, and ethics and privacy. Expect three question kinds: definitions in scenario dress, function-and-method choices (“which formula fits?”), and computed questions (totals, medians, percentages, axis ratios). The computed questions reward written steps and magnitude checks.</p>"
      },
      {
        "heading": "Spreadsheets: the reflexes to drill",
        "html": "<p><strong>References:</strong> relative travels, absolute ($B$1) stays. <strong>Functions:</strong> SUM and AVERAGE summarise; IF decides; COUNTIF counts matches; SUMIF totals matches; XLOOKUP fetches by key. <strong>Errors:</strong> #DIV/0! means division by zero; #VALUE! means maths on text; #N/A means a lookup key did not match — check spelling and spaces. <strong>Cleaning:</strong> raw copy first, deduplicate by key, count and document blanks, standardise text, convert text numbers. <strong>Pivots:</strong> refresh after edits, verify the source range, check the grand total against SUM, and name the measure — sum, count, or average.</p>"
      },
      {
        "heading": "Charts and statistics: the honesty checks",
        "html": "<p><strong>Charts:</strong> bars compare, lines trend, scatter relates; bar axes start at zero; titles state messages; units and sources are named. <strong>Averages:</strong> mean uses everything, median resists extremes, mode counts categories; skewed data needs the median. <strong>Spread:</strong> range and standard deviation describe scatter; report a typical value with a spread. <strong>Outliers:</strong> investigate, never silently delete. <strong>Samples:</strong> ask who is missing. <strong>Correlation:</strong> hunt the third factor; causation needs more than co-movement. <strong>Percentages:</strong> demand the base, and never average percentages — recompute from counts.</p>"
      },
      {
        "heading": "pandas and ethics",
        "html": "<p><strong>pandas:</strong> read_csv loads a DataFrame; boolean filters return matching rows; groupby summarises per category like a pivot; clean before grouping or spelling variants split totals. This app cannot run code — practise in free Python and VS Code. <strong>Ethics:</strong> privacy protects personal information, ethics governs fair use; minimise collection, anonymise before sharing, merge groups too small to protect individuals, share summaries with sources and limits stated. Ethics scenarios reward the answer that protects people.</p>"
      },
      {
        "heading": "How to use the practice exam",
        "html": "<p>Take the Data Analysis practice exam after Modules 7–9. Read every explanation, including for questions you answered correctly — the wrong-choice explanations carry the teaching. Restudy your weakest area and retake. A pass at the 70% practice benchmark with computed questions answered by method, not luck, is the readiness signal this course intends. This guide states no fees and names no external certification, because this practice exam belongs to this course alone.</p>"
      }
    ]
  },
  {
    "id": "cloud-ai-automation",
    "title": "Cloud, AI & Automation Study Guide",
    "blurb": "The complete cloud, AI, and automation review: service models, storage and backup, virtualization, identity, prompting and verification, workflow design, and cost control — 40 questions in 50 minutes at the 70% practice benchmark.",
    "introHtml": "<p>The complete cloud, AI, and automation review for the capstone practice exam: everything from cmp114, compressed into exam-ready form. All content is original review material. It is educational content only and does not certify anyone.</p><p><strong>Read this first:</strong> the Cloud, AI &amp; Automation practice exam is <strong>40 questions in 50 minutes</strong> at a <strong>70% practice benchmark</strong> set by this course to measure readiness. There is no external certifying body behind this practice exam, and passing it certifies no one.</p>",
    "sections": [
      {
        "heading": "The exam, stated plainly",
        "html": "<p>The practice exam spans cmp114: cloud characteristics and models, storage, sync and sharing, backups, virtualization, accounts and access, AI behaviour, prompting, verification, automation design, safe AI workflows, and security, privacy, and cost control. Expect scenario choices (“which model fits?”, “what is the safe design?”) and computed questions (hourly costs, task volumes, error counts). The safe-design answers share a pattern: narrower access, human review, tested backups.</p>"
      },
      {
        "heading": "Cloud: models, storage, backup, virtualization",
        "html": "<p><strong>Models:</strong> IaaS rents infrastructure you manage; PaaS rents a platform for code; SaaS rents finished software. Shared responsibility: the provider secures the cloud; you secure data, accounts, and configuration. <strong>Storage:</strong> sync mirrors changes including deletions; sharing links are keys; version history is a window, not a backup. <strong>Backup:</strong> 3-2-1 with tested restores; full, incremental, and differential trade run speed against restore effort. <strong>Virtualization:</strong> hypervisors isolate VMs (type 1 on hardware, type 2 on a desktop OS); containers share a kernel; snapshots are not backups.</p>"
      },
      {
        "heading": "Identity, AI, and verification",
        "html": "<p><strong>Identity:</strong> authentication proves who; authorisation decides what; MFA defeats stolen passwords; least privilege limits every account and workflow; shared accounts destroy accountability. <strong>AI:</strong> language models predict plausible text; hallucination is fluent falsehood; prompts need task, context, audience, format, and examples; big tasks decompose into checked steps. <strong>Verification:</strong> independent sources and recomputation only — the model cannot verify itself; spot-check error rates set the trust level.</p>"
      },
      {
        "heading": "Automation and cost control",
        "html": "<p><strong>Automation:</strong> trigger plus actions, designed on paper, with filters, duplicate handling, edge-case tests, failure alerts, and run-history reviews. AI steps interpret, so they need review gates where errors matter and scoped access everywhere. <strong>Costs:</strong> compute hours, storage, transfer, and task volumes scale bills; budgets with alerts and itemised reviews find idle resources; quarterly reviews remove access and resources no longer needed. Computed questions: convert units first, subtract allowances, then multiply.</p>"
      },
      {
        "heading": "How to use the practice exam",
        "html": "<p>Take the Cloud, AI &amp; Automation practice exam after Modules 10–11. Read every explanation, restudy weak areas, and retake. A pass at the 70% practice benchmark, with cost computations done by method, is the readiness signal this course intends. This guide states no fees and names no external certification, because this practice exam belongs to this course alone. Real cloud and AI accounts remain yours to create and control; this app creates none.</p>"
      }
    ]
  },
  {
    "id": "portfolio-project",
    "title": "Portfolio Project Study Guide",
    "blurb": "The complete portfolio guide: a working app, a data report or dashboard, and a cloud/AI automation project, each to a short brief and self-checked against the rubric — the app cannot grade the work.",
    "introHtml": "<p>The complete portfolio guide: a working app, a data report or dashboard, and a cloud/AI automation project, each built to a short brief and self-checked against the rubric in this guide. All content is original material for the portfolio project.</p><p><strong>Read this first:</strong> the app cannot run or grade code, spreadsheets, or automation designs. The portfolio project is <strong>self-shipped and completion-tracked</strong>: you build the three pieces with real tools you control, check them honestly against the rubric below, and tick the project off when all three pass. Passing practice exams here does not certify anyone, and the portfolio does not certify anyone either — it is proof of work for a client or an employer.</p>",
    "sections": [
      {
        "heading": "The three pieces and their briefs",
        "html": "<p>Piece one is a <strong>working app</strong>: a small tool that actually works in a browser — a to-do list that saves tasks, a tip calculator, a quiz, or a booking form that validates its inputs. One clear job, usable on a phone, no broken buttons, code you can explain. Piece two is a <strong>data report or dashboard</strong>: a real dataset cleaned and analysed, presented with honest charts, a one-sentence takeaway, and sources, methods, and limits stated. Piece three is a <strong>cloud/AI automation project</strong>: a designed workflow using cloud storage or a cloud service plus an AI or automation step, with a human review gate, scoped access, privacy decisions, and a computed monthly cost. Before building, write each brief in one paragraph: who it serves, what it must do, what “done” looks like.</p>"
      },
      {
        "heading": "The rubric — check yourself honestly",
        "html": "<p>Use this rubric for each piece, and be honest: a “no” means fix the piece, not the rubric.</p><p><strong>The app:</strong> it does the one job in its brief; it works on a phone as well as a desktop; every button works; invalid input shows a clear message instead of crashing; the code is short enough to explain; a README says what it is and how to run it. <strong>The data report:</strong> every number recomputes from the data shown; charts match their question type and bar axes start at zero; the takeaway claims no more than the data supports; sources, cleaning decisions, coverage, and data date are stated; no personal data is exposed and small groups are merged. <strong>The automation project:</strong> trigger and actions are named; filters and duplicate handling are designed; AI output passes a human review gate before reaching anyone; access is scoped to only what the workflow needs; personal data handling follows protective terms; monthly cost is computed from volumes and rates; failure alerts and a kill switch are planned. <strong>The portfolio page:</strong> all three pieces are reachable from one page with a short write-up each (problem, approach, result); links work on a phone and on someone else’s computer; nothing is broken.</p>"
      },
      {
        "heading": "Building the app and the data report",
        "html": "<p>Build the app with plain HTML, CSS, and JavaScript in a free editor such as VS Code. Structure first, style second, behaviour third; test like a user — click everything, type the wrong thing on purpose, open it on your phone. A 50-line app that works beats a 500-line app that does not. For the data report, start from the question, keep a raw copy of the data, clean by rule with a cleaning log, summarise with formulas or pivots, and chart honestly. Recompute every figure in the final draft from the data; the report is finished when its takeaway sentence is exactly as strong as its numbers — no stronger.</p>"
      },
      {
        "heading": "Designing the automation project",
        "html": "<p>Design on paper first: when the trigger fires, which actions run, which filters apply, where a human reviews, what access each connection holds, and what happens when a step fails. Compute the monthly cost from expected volumes — tasks, compute hours, storage — before building anything. Build it in accounts you control, test with sample data and edge cases, and keep personal data out of AI prompts unless the tool’s data terms and your judgement clearly protect it. The deliverable is the working workflow plus a one-page design note recording these decisions; the note is what an employer reads.</p>"
      },
      {
        "heading": "Shipping it and what comes next",
        "html": "<p>A portfolio that only exists on your computer is not a portfolio. Publish the app and report on a free static host such as GitHub Pages, and document the automation project with its design note and screenshots of test runs using sample data. Check every link on your phone and on someone else’s computer. Then self-check against the rubric above; when all three pieces pass and the page is live, the portfolio project is complete. Afterward, keep it alive — add a piece every few months. A growing portfolio tells an employer you kept building; a frozen one says you stopped.</p>"
      }
    ]
  }
];
