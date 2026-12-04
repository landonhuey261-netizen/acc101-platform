// cmp114 - Exams
module.exports = {
  "midterm": {
    "title": "Midterm Exam",
    "minutes": 75,
    "coverage": "Modules 1–6",
    "questions": [
      {
        "module": 1,
        "q": "A student is asked to define “Cloud computing” on a test. Which answer is correct?",
        "choices": [
          "Using computing services — servers, storage, and software — provided over the internet by another company.",
          "A geographic area containing a provider’s data centres, chosen for speed and legal reasons.",
          "A computer that provides services or data to other computers over a network.",
          "A billing model where customers pay only for the resources they actually use."
        ],
        "answer": 0,
        "explanation": "Correct: (a). Cloud computing means: Using computing services — servers, storage, and software — provided over the internet by another company. (b) is the definition of Region, not of Cloud computing. (c) is the definition of Server, not of Cloud computing. (d) is the definition of Pay-as-you-go, not of Cloud computing."
      },
      {
        "module": 1,
        "q": "During a review, a classmate describes something as: “The ability of cloud capacity to grow or shrink quickly as demand changes.” Which term are they describing?",
        "choices": [
          "On-demand",
          "Provider",
          "Elasticity",
          "Provisioning"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Elasticity is the term for: The ability of cloud capacity to grow or shrink quickly as demand changes. (a) On-demand means Available immediately when requested, without waiting for manual setup by the provider. (b) Provider means The company that owns and operates cloud infrastructure and rents services to customers. (d) Provisioning means Setting up a cloud resource, such as a server or storage, ready for use."
      },
      {
        "module": 1,
        "q": "Which of the following is TRUE about Web app?",
        "choices": [
          "Available immediately when requested, without waiting for manual setup by the provider.",
          "Software used through a web browser, with the work done on the provider’s servers.",
          "The company that owns and operates cloud infrastructure and rents services to customers.",
          "One customer of a shared cloud service, whose data and resources are kept separate from others."
        ],
        "answer": 1,
        "explanation": "Correct: (b). Web app: Software used through a web browser, with the work done on the provider’s servers. (a) describes On-demand, not Web app. (c) describes Provider, not Web app. (d) describes Tenant, not Web app."
      },
      {
        "module": 1,
        "q": "Exam scenario: A student says their photos are “in the cloud, so they are not on any computer”. What is the correct understanding?",
        "choices": [
          "Correct — cloud data floats without hardware",
          "The photos exist only on the student’s phone",
          "Cloud data is stored in satellites",
          "The photos sit on the provider’s servers in a data centre; the cloud is rented computing, not magic"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Cloud services run on physical servers in data centres owned by the provider. (a) is wrong: data always lives on hardware somewhere. (b) is wrong: cloud copies exist on provider servers, which is why other devices can reach them. (c) is wrong: ordinary cloud storage does not use satellites."
      },
      {
        "module": 1,
        "q": "During a review, a classmate describes something as: “A geographic area containing a provider’s data centres, chosen for speed and legal reasons.” Which term are they describing?",
        "choices": [
          "Tenant",
          "Server",
          "Region",
          "Local software"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Region is the term for: A geographic area containing a provider’s data centres, chosen for speed and legal reasons. (a) Tenant means One customer of a shared cloud service, whose data and resources are kept separate from others. (b) Server means A computer that provides services or data to other computers over a network. (d) Local software means Programs installed on and run by your own computer, working without an internet connection."
      },
      {
        "module": 2,
        "q": "A student is asked to define “SaaS” on a test. Which answer is correct?",
        "choices": [
          "Software as a Service: finished software used over the internet, fully run by the provider.",
          "A software-defined computer rented from a provider, running its own operating system on shared hardware.",
          "How cloud infrastructure is owned and shared: public, private, or hybrid.",
          "A mix of private and public cloud used together, with data and work split between them."
        ],
        "answer": 0,
        "explanation": "Correct: (a). SaaS means: Software as a Service: finished software used over the internet, fully run by the provider. (b) is the definition of Virtual machine (IaaS), not of SaaS. (c) is the definition of Deployment model, not of SaaS. (d) is the definition of Hybrid cloud, not of SaaS."
      },
      {
        "module": 2,
        "q": "During a review, a classmate describes something as: “A service where the provider operates and maintains the underlying system for the customer.” Which term are they describing?",
        "choices": [
          "Subscription",
          "Deployment model",
          "Shared responsibility",
          "Managed service"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Managed service is the term for: A service where the provider operates and maintains the underlying system for the customer. (a) Subscription means A recurring payment for continued access to a service, the usual SaaS billing model. (b) Deployment model means How cloud infrastructure is owned and shared: public, private, or hybrid. (c) Shared responsibility means The division of duties where the provider secures the cloud platform and the customer secures their data, accounts, and configuration."
      },
      {
        "module": 2,
        "q": "Which of the following is TRUE about Vendor lock-in?",
        "choices": [
          "A service where the provider operates and maintains the underlying system for the customer.",
          "Dependence on one provider’s tools and formats that makes switching providers difficult.",
          "A recurring payment for continued access to a service, the usual SaaS billing model.",
          "Software as a Service: finished software used over the internet, fully run by the provider."
        ],
        "answer": 1,
        "explanation": "Correct: (b). Vendor lock-in: Dependence on one provider’s tools and formats that makes switching providers difficult. (a) describes Managed service, not Vendor lock-in. (c) describes Subscription, not Vendor lock-in. (d) describes SaaS, not Vendor lock-in."
      },
      {
        "module": 2,
        "q": "Exam scenario: A small business wants email and documents without running any servers. Which model fits best?",
        "choices": [
          "SaaS — finished software the provider runs",
          "IaaS, with self-managed mail servers",
          "Private cloud in the office",
          "PaaS, deploying custom code"
        ],
        "answer": 0,
        "explanation": "Correct: (a). SaaS provides finished email and document tools with no servers to run. (b) is wrong: IaaS means managing servers themselves. (c) is wrong: a private cloud adds hardware chores the business wants to avoid. (d) is wrong: PaaS is for building apps, not for ready-made email."
      },
      {
        "module": 3,
        "q": "A student is asked to define “Version history” on a test. Which answer is correct?",
        "choices": [
          "The ability to open synced files without a connection, using copies stored on the device.",
          "The rate at which data can move over a connection, limiting how fast sync completes.",
          "Stored earlier versions of a file that can be viewed or restored within a retention window.",
          "A duplicate created when the same file is edited in two places before syncing completes."
        ],
        "answer": 2,
        "explanation": "Correct: (c). Version history means: Stored earlier versions of a file that can be viewed or restored within a retention window. (a) is the definition of Offline access, not of Version history. (b) is the definition of Bandwidth, not of Version history. (d) is the definition of Conflict copy, not of Version history."
      },
      {
        "module": 3,
        "q": "During a review, a classmate describes something as: “Choosing which folders sync to a device, saving local space.” Which term are they describing?",
        "choices": [
          "Bandwidth",
          "Selective sync",
          "Ownership",
          "Trash / recycle period"
        ],
        "answer": 1,
        "explanation": "Correct: (b). Selective sync is the term for: Choosing which folders sync to a device, saving local space. (a) Bandwidth means The rate at which data can move over a connection, limiting how fast sync completes. (c) Ownership means Which account controls a file’s sharing settings and deletion, regardless of who can view it. (d) Trash / recycle period means The limited time deleted cloud files remain recoverable before permanent removal."
      },
      {
        "module": 3,
        "q": "Which of the following is TRUE about Sharing permission?",
        "choices": [
          "The rate at which data can move over a connection, limiting how fast sync completes.",
          "Keeping files on a provider’s servers, accessible from your devices over the internet.",
          "A duplicate created when the same file is edited in two places before syncing completes.",
          "A setting deciding who may view or edit a shared file or folder."
        ],
        "answer": 3,
        "explanation": "Correct: (d). Sharing permission: A setting deciding who may view or edit a shared file or folder. (a) describes Bandwidth, not Sharing permission. (b) describes Cloud storage, not Sharing permission. (c) describes Conflict copy, not Sharing permission."
      },
      {
        "module": 3,
        "q": "Exam scenario: Ransomware encrypts files on a laptop, and sync copies the encrypted versions to the cloud and a second computer. What would have protected the clean files?",
        "choices": [
          "A faster internet connection",
          "Sharing the folder more widely",
          "A real backup holding older clean versions, separate from sync",
          "Renaming the files"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Backup keeps earlier clean copies that sync cannot overwrite. (a) is wrong: speed does not preserve old versions. (b) is wrong: wider sharing spreads risk. (d) is wrong: names do not affect encryption."
      },
      {
        "module": 4,
        "q": "A student is asked to define “Off-site copy” on a test. Which answer is correct?",
        "choices": [
          "A backup stored away from the original’s location, protecting against fire, theft, and flood.",
          "Copying backed-up data back into place after loss, making it usable again.",
          "A backup copying only data changed since the last backup; restoring needs the full backup plus each incremental.",
          "Actually restoring files from backup to prove the backup works."
        ],
        "answer": 0,
        "explanation": "Correct: (a). Off-site copy means: A backup stored away from the original’s location, protecting against fire, theft, and flood. (b) is the definition of Restore, not of Off-site copy. (c) is the definition of Incremental backup, not of Off-site copy. (d) is the definition of Restore test, not of Off-site copy."
      },
      {
        "module": 4,
        "q": "During a review, a classmate describes something as: “Physical or logical separation between a backup and the main system, so one attack cannot reach both.” Which term are they describing?",
        "choices": [
          "Snapshot",
          "Backup schedule",
          "Restore test",
          "Air gap"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Air gap is the term for: Physical or logical separation between a backup and the main system, so one attack cannot reach both. (a) Snapshot means A point-in-time copy of a system or volume that can be restored to that moment. (b) Backup schedule means The planned times and frequency at which backups run automatically. (c) Restore test means Actually restoring files from backup to prove the backup works."
      },
      {
        "module": 4,
        "q": "Which statement about Off-site copy is correct?",
        "choices": [
          "A backup copying data changed since the last full backup; restoring needs the full plus the latest differential.",
          "A backup stored away from the original’s location, protecting against fire, theft, and flood.",
          "How long backup copies are kept before older ones are deleted.",
          "A backup copying only data changed since the last backup; restoring needs the full backup plus each incremental."
        ],
        "answer": 1,
        "explanation": "Correct: (b). Off-site copy: A backup stored away from the original’s location, protecting against fire, theft, and flood. (a) describes Differential backup, not Off-site copy. (c) describes Retention, not Off-site copy. (d) describes Incremental backup, not Off-site copy."
      },
      {
        "module": 4,
        "q": "Exam scenario: A photographer keeps backups on an external drive sitting beside the computer. Which part of the 3-2-1 rule is missing?",
        "choices": [
          "One copy off site — a fire or theft would take both",
          "Three copies",
          "Two media types",
          "Daily frequency"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Both copies share one location, so a single fire or theft destroys everything. (b) is wrong: the count of copies is not the stated problem. (c) is wrong: the media differ already. (d) is wrong: frequency is not part of the 3-2-1 rule."
      },
      {
        "module": 5,
        "q": "A student is asked to define “Isolation” on a test. Which answer is correct?",
        "choices": [
          "Dividing a host’s processor, memory, and storage among its virtual machines.",
          "The physical computer whose resources are shared among virtual machines.",
          "Keeping virtual machines or containers separated so one cannot affect another.",
          "A saved state of a virtual machine that it can be rolled back to; not a substitute for backup."
        ],
        "answer": 2,
        "explanation": "Correct: (c). Isolation means: Keeping virtual machines or containers separated so one cannot affect another. (a) is the definition of Resource allocation, not of Isolation. (b) is the definition of Host, not of Isolation. (d) is the definition of Snapshot (VM), not of Isolation."
      },
      {
        "module": 5,
        "q": "During a review, a classmate describes something as: “A hypervisor running directly on physical hardware, typical in data centres.” Which term are they describing?",
        "choices": [
          "Hypervisor",
          "Type 1 hypervisor",
          "Kernel",
          "Isolation"
        ],
        "answer": 1,
        "explanation": "Correct: (b). Type 1 hypervisor is the term for: A hypervisor running directly on physical hardware, typical in data centres. (a) Hypervisor means The software that creates, runs, and isolates virtual machines on a host. (c) Kernel means The core of an operating system that manages hardware and running programs; containers share the host’s kernel. (d) Isolation means Keeping virtual machines or containers separated so one cannot affect another."
      },
      {
        "module": 5,
        "q": "Which of the following is TRUE about Virtual hardware?",
        "choices": [
          "An isolated environment for running untrusted or experimental software safely.",
          "A virtual machine and the operating system running inside it.",
          "A saved state of a virtual machine that it can be rolled back to; not a substitute for backup.",
          "The pretend processor, memory, disk, and network devices a guest believes it owns."
        ],
        "answer": 3,
        "explanation": "Correct: (d). Virtual hardware: The pretend processor, memory, disk, and network devices a guest believes it owns. (a) describes Sandbox, not Virtual hardware. (b) describes Guest, not Virtual hardware. (c) describes Snapshot (VM), not Virtual hardware."
      },
      {
        "module": 5,
        "q": "Exam scenario: A student wants to try a new Linux distribution without risking their Windows laptop. What is the safest approach?",
        "choices": [
          "Replace Windows with Linux immediately",
          "Dual-boot by repartitioning the disk first",
          "Install a type 2 hypervisor and run Linux in a VM",
          "Run Linux from an email attachment"
        ],
        "answer": 2,
        "explanation": "Correct: (c). A VM on a type 2 hypervisor isolates the experiment from the real system. (a) is wrong: replacing the OS risks the working setup. (b) is wrong: repartitioning is riskier than a VM for a first try. (d) is wrong: email attachments are not a way to run operating systems."
      },
      {
        "module": 6,
        "q": "A student is asked to define “Session” on a test. Which answer is correct?",
        "choices": [
          "The period after signing in during which a service treats requests as authenticated.",
          "A named bundle of permissions assigned to people or programs with the same job needs.",
          "A record of who did what in a system, used to trace actions and investigate incidents.",
          "Software that stores unique passwords securely so users need remember only one master password."
        ],
        "answer": 0,
        "explanation": "Correct: (a). Session means: The period after signing in during which a service treats requests as authenticated. (b) is the definition of Role, not of Session. (c) is the definition of Audit log, not of Session. (d) is the definition of Password manager, not of Session."
      },
      {
        "module": 6,
        "q": "During a review, a classmate describes something as: “Using one set of credentials to access multiple services through a central identity provider.” Which term are they describing?",
        "choices": [
          "Credential",
          "Authorisation",
          "Phishing-resistant MFA",
          "Single sign-on (SSO)"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Single sign-on (SSO) is the term for: Using one set of credentials to access multiple services through a central identity provider. (a) Credential means Proof of identity presented to a system, such as a password, key, or token. (b) Authorisation means Deciding what an authenticated identity is allowed to do. (c) Phishing-resistant MFA means MFA methods, such as security keys, that cannot be tricked by fake sign-in pages."
      },
      {
        "module": 6,
        "q": "Which of the following is TRUE about Audit log?",
        "choices": [
          "Proof of identity presented to a system, such as a password, key, or token.",
          "A record of who did what in a system, used to trace actions and investigate incidents.",
          "Software that stores unique passwords securely so users need remember only one master password.",
          "Granting only the minimum access needed for a job, for only as long as it is needed."
        ],
        "answer": 1,
        "explanation": "Correct: (b). Audit log: A record of who did what in a system, used to trace actions and investigate incidents. (a) describes Credential, not Audit log. (c) describes Password manager, not Audit log. (d) describes Least privilege, not Audit log."
      },
      {
        "module": 6,
        "q": "Exam scenario: An attacker steals a user’s password from a breached website, but the cloud account also requires a phone approval to sign in. What happens?",
        "choices": [
          "The stolen password alone fails; MFA blocks the sign-in without the phone",
          "The attacker signs in freely",
          "The account is automatically deleted",
          "The password becomes stronger"
        ],
        "answer": 0,
        "explanation": "Correct: (a). MFA requires a second factor the attacker does not have. (b) is wrong: the password is only one of two required proofs. (c) is wrong: failed sign-ins do not delete accounts. (d) is wrong: MFA adds a factor; it does not change the password itself."
      }
    ]
  },
  "final": {
    "title": "Final Exam",
    "minutes": 120,
    "coverage": "Modules 1–12",
    "questions": [
      {
        "module": 1,
        "q": "During a review, a classmate describes something as: “The company that owns and operates cloud infrastructure and rents services to customers.” Which term are they describing?",
        "choices": [
          "Cloud computing",
          "Data centre",
          "Provider",
          "Provisioning"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Provider is the term for: The company that owns and operates cloud infrastructure and rents services to customers. (a) Cloud computing means Using computing services — servers, storage, and software — provided over the internet by another company. (b) Data centre means A large building full of servers, storage, and networking equipment that powers cloud services. (d) Provisioning means Setting up a cloud resource, such as a server or storage, ready for use."
      },
      {
        "module": 1,
        "q": "A student is asked to define “Latency” on a test. Which answer is correct?",
        "choices": [
          "Software used through a web browser, with the work done on the provider’s servers.",
          "The delay between sending a request and receiving a response over a network.",
          "Available immediately when requested, without waiting for manual setup by the provider.",
          "A geographic area containing a provider’s data centres, chosen for speed and legal reasons."
        ],
        "answer": 1,
        "explanation": "Correct: (b). Latency means: The delay between sending a request and receiving a response over a network. (a) is the definition of Web app, not of Latency. (c) is the definition of On-demand, not of Latency. (d) is the definition of Region, not of Latency."
      },
      {
        "module": 1,
        "q": "Which of the following is TRUE about Provisioning?",
        "choices": [
          "The ability of cloud capacity to grow or shrink quickly as demand changes.",
          "A computer that provides services or data to other computers over a network.",
          "The proportion of time a service is working, often stated as a percentage such as 99.9%.",
          "Setting up a cloud resource, such as a server or storage, ready for use."
        ],
        "answer": 3,
        "explanation": "Correct: (d). Provisioning: Setting up a cloud resource, such as a server or storage, ready for use. (a) describes Elasticity, not Provisioning. (b) describes Server, not Provisioning. (c) describes Uptime, not Provisioning."
      },
      {
        "module": 1,
        "q": "Final scenario: A shop’s website gets ten times its normal traffic during a sale, then returns to normal. Which cloud characteristic fits this pattern best?",
        "choices": [
          "Latency",
          "Local software",
          "Elasticity — capacity grows for the rush and shrinks afterwards",
          "Uptime"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Elasticity is exactly the grow-and-shrink behaviour the sale needs. (a) is wrong: latency is response delay. (b) is wrong: local software cannot scale beyond the one machine. (d) is wrong: uptime measures reliability, not capacity changes."
      },
      {
        "module": 2,
        "q": "In a study group, a classmate describes something as: “A service where the provider operates and maintains the underlying system for the customer.” Which term are they describing?",
        "choices": [
          "Managed service",
          "Subscription",
          "Public cloud",
          "Vendor lock-in"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Managed service is the term for: A service where the provider operates and maintains the underlying system for the customer. (b) Subscription means A recurring payment for continued access to a service, the usual SaaS billing model. (c) Public cloud means Cloud infrastructure owned by a provider and shared among many customers. (d) Vendor lock-in means Dependence on one provider’s tools and formats that makes switching providers difficult."
      },
      {
        "module": 2,
        "q": "A student is asked to define “Public cloud” on a test. Which answer is correct?",
        "choices": [
          "Platform as a Service: renting a managed platform for building and running applications without managing servers.",
          "Infrastructure as a Service: renting virtual servers, storage, and networking that you configure and manage.",
          "Cloud infrastructure dedicated to a single organisation, whether on its premises or hosted for it alone.",
          "Cloud infrastructure owned by a provider and shared among many customers."
        ],
        "answer": 3,
        "explanation": "Correct: (d). Public cloud means: Cloud infrastructure owned by a provider and shared among many customers. (a) is the definition of PaaS, not of Public cloud. (b) is the definition of IaaS, not of Public cloud. (c) is the definition of Private cloud, not of Public cloud."
      },
      {
        "module": 2,
        "q": "Which of the following is TRUE about Deployment model?",
        "choices": [
          "A mix of private and public cloud used together, with data and work split between them.",
          "How cloud infrastructure is owned and shared: public, private, or hybrid.",
          "How much of the stack the provider manages: IaaS, PaaS, or SaaS.",
          "The division of duties where the provider secures the cloud platform and the customer secures their data, accounts, and configuration."
        ],
        "answer": 1,
        "explanation": "Correct: (b). Deployment model: How cloud infrastructure is owned and shared: public, private, or hybrid. (a) describes Hybrid cloud, not Deployment model. (c) describes Service model, not Deployment model. (d) describes Shared responsibility, not Deployment model."
      },
      {
        "module": 3,
        "q": "During a review, a classmate describes something as: “A sharing option controlling whether viewers may save their own copy of a file.” Which term are they describing?",
        "choices": [
          "Download permission",
          "Sync",
          "Local copy",
          "Version history"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Download permission is the term for: A sharing option controlling whether viewers may save their own copy of a file. (b) Sync means Automatically copying changes between devices and cloud storage so all copies match. (c) Local copy means A file stored on your own device, which may sync with its cloud counterpart. (d) Version history means Stored earlier versions of a file that can be viewed or restored within a retention window."
      },
      {
        "module": 3,
        "q": "A student is asked to define “Bandwidth” on a test. Which answer is correct?",
        "choices": [
          "A sharing option controlling whether viewers may save their own copy of a file.",
          "Automatically copying changes between devices and cloud storage so all copies match.",
          "The rate at which data can move over a connection, limiting how fast sync completes.",
          "A setting that makes a sharing link stop working after a chosen time."
        ],
        "answer": 2,
        "explanation": "Correct: (c). Bandwidth means: The rate at which data can move over a connection, limiting how fast sync completes. (a) is the definition of Download permission, not of Bandwidth. (b) is the definition of Sync, not of Bandwidth. (d) is the definition of Link expiry, not of Bandwidth."
      },
      {
        "module": 3,
        "q": "Which of the following is TRUE about Selective sync?",
        "choices": [
          "The ability to open synced files without a connection, using copies stored on the device.",
          "Choosing which folders sync to a device, saving local space.",
          "A sharing setting where possession of the link alone grants access, with no sign-in required.",
          "A setting that makes a sharing link stop working after a chosen time."
        ],
        "answer": 1,
        "explanation": "Correct: (b). Selective sync: Choosing which folders sync to a device, saving local space. (a) describes Offline access, not Selective sync. (c) describes Anyone-with-the-link, not Selective sync. (d) describes Link expiry, not Selective sync."
      },
      {
        "module": 4,
        "q": "During a review, a classmate describes something as: “A backup copying all selected data; slow to create, fastest to restore.” Which term are they describing?",
        "choices": [
          "Recovery time",
          "Differential backup",
          "Off-site copy",
          "Full backup"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Full backup is the term for: A backup copying all selected data; slow to create, fastest to restore. (a) Recovery time means How long restoring takes before the data or system is usable again. (b) Differential backup means A backup copying data changed since the last full backup; restoring needs the full plus the latest differential. (c) Off-site copy means A backup stored away from the original’s location, protecting against fire, theft, and flood."
      },
      {
        "module": 4,
        "q": "A student is asked to define “3-2-1 rule” on a test. Which answer is correct?",
        "choices": [
          "A copy of data kept so the original can be restored after loss or damage.",
          "A backup copying data changed since the last full backup; restoring needs the full plus the latest differential.",
          "A backup guideline: three copies, on two different media, with one copy off site.",
          "Actually restoring files from backup to prove the backup works."
        ],
        "answer": 2,
        "explanation": "Correct: (c). 3-2-1 rule means: A backup guideline: three copies, on two different media, with one copy off site. (a) is the definition of Backup, not of 3-2-1 rule. (b) is the definition of Differential backup, not of 3-2-1 rule. (d) is the definition of Restore test, not of 3-2-1 rule."
      },
      {
        "module": 4,
        "q": "Which of the following is TRUE about Snapshot?",
        "choices": [
          "A point-in-time copy of a system or volume that can be restored to that moment.",
          "Actually restoring files from backup to prove the backup works.",
          "How long restoring takes before the data or system is usable again.",
          "A backup copying all selected data; slow to create, fastest to restore."
        ],
        "answer": 0,
        "explanation": "Correct: (a). Snapshot: A point-in-time copy of a system or volume that can be restored to that moment. (b) describes Restore test, not Snapshot. (c) describes Recovery time, not Snapshot. (d) describes Full backup, not Snapshot."
      },
      {
        "module": 4,
        "q": "Final scenario: A backup job has reported success for months, but a test restore finds the files unreadable. What lesson does this teach?",
        "choices": [
          "Backups are useless",
          "Cloud backup is always unreliable",
          "Restores should never be attempted",
          "Only a tested restore proves a backup works; success messages are not proof"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Silent corruption is exactly why restore testing exists. (a) is wrong: the failure was in verification, not in the idea of backups. (b) is wrong: one bad job does not condemn a medium. (c) is wrong: attempting restores in tests is the correct habit."
      },
      {
        "module": 5,
        "q": "During a review, a classmate describes something as: “Keeping virtual machines or containers separated so one cannot affect another.” Which term are they describing?",
        "choices": [
          "Hypervisor",
          "Isolation",
          "Consolidation",
          "Sandbox"
        ],
        "answer": 1,
        "explanation": "Correct: (b). Isolation is the term for: Keeping virtual machines or containers separated so one cannot affect another. (a) Hypervisor means The software that creates, runs, and isolates virtual machines on a host. (c) Consolidation means Running many virtual machines on fewer physical servers to save hardware and power. (d) Sandbox means An isolated environment for running untrusted or experimental software safely."
      },
      {
        "module": 5,
        "q": "A student is asked to define “Consolidation” on a test. Which answer is correct?",
        "choices": [
          "Running many virtual machines on fewer physical servers to save hardware and power.",
          "A packaged application with its dependencies, sharing the host operating system’s kernel.",
          "An isolated environment for running untrusted or experimental software safely.",
          "The pretend processor, memory, disk, and network devices a guest believes it owns."
        ],
        "answer": 0,
        "explanation": "Correct: (a). Consolidation means: Running many virtual machines on fewer physical servers to save hardware and power. (b) is the definition of Container, not of Consolidation. (c) is the definition of Sandbox, not of Consolidation. (d) is the definition of Virtual hardware, not of Consolidation."
      },
      {
        "module": 5,
        "q": "Which of the following is TRUE about Virtual machine (VM)?",
        "choices": [
          "The core of an operating system that manages hardware and running programs; containers share the host’s kernel.",
          "A virtual machine and the operating system running inside it.",
          "A software-defined computer with virtual hardware, running its own operating system on a physical host.",
          "Running many virtual machines on fewer physical servers to save hardware and power."
        ],
        "answer": 2,
        "explanation": "Correct: (c). Virtual machine (VM): A software-defined computer with virtual hardware, running its own operating system on a physical host. (a) describes Kernel, not Virtual machine (VM). (b) describes Guest, not Virtual machine (VM). (d) describes Consolidation, not Virtual machine (VM)."
      },
      {
        "module": 6,
        "q": "During a review, a classmate describes something as: “A named bundle of permissions assigned to people or programs with the same job needs.” Which term are they describing?",
        "choices": [
          "Session",
          "Role",
          "Least privilege",
          "Password manager"
        ],
        "answer": 1,
        "explanation": "Correct: (b). Role is the term for: A named bundle of permissions assigned to people or programs with the same job needs. (a) Session means The period after signing in during which a service treats requests as authenticated. (c) Least privilege means Granting only the minimum access needed for a job, for only as long as it is needed. (d) Password manager means Software that stores unique passwords securely so users need remember only one master password."
      },
      {
        "module": 6,
        "q": "A student is asked to define “Authorisation” on a test. Which answer is correct?",
        "choices": [
          "Proof of identity presented to a system, such as a password, key, or token.",
          "Software that stores unique passwords securely so users need remember only one master password.",
          "An account with broad permissions to change systems, settings, and other users’ access.",
          "Deciding what an authenticated identity is allowed to do."
        ],
        "answer": 3,
        "explanation": "Correct: (d). Authorisation means: Deciding what an authenticated identity is allowed to do. (a) is the definition of Credential, not of Authorisation. (b) is the definition of Password manager, not of Authorisation. (c) is the definition of Admin account, not of Authorisation."
      },
      {
        "module": 6,
        "q": "Which of the following is TRUE about Multi-factor authentication (MFA)?",
        "choices": [
          "Proof of identity presented to a system, such as a password, key, or token.",
          "Software that stores unique passwords securely so users need remember only one master password.",
          "Requiring two or more different kinds of proof of identity, such as a password plus a phone code.",
          "Removing a departing person’s accounts and access promptly and completely."
        ],
        "answer": 2,
        "explanation": "Correct: (c). Multi-factor authentication (MFA): Requiring two or more different kinds of proof of identity, such as a password plus a phone code. (a) describes Credential, not Multi-factor authentication (MFA). (b) describes Password manager, not Multi-factor authentication (MFA). (d) describes Offboarding, not Multi-factor authentication (MFA)."
      },
      {
        "module": 7,
        "q": "During a review, a classmate describes something as: “The material an AI model learned from, whose patterns and biases shape its outputs.” Which term are they describing?",
        "choices": [
          "Training data",
          "Verification",
          "Fine-tuning",
          "Draft"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Training data is the term for: The material an AI model learned from, whose patterns and biases shape its outputs. (b) Verification means Checking AI output against independent, trustworthy sources before relying on it. (c) Fine-tuning means Additional training that adapts a general model to a narrower task or style. (d) Draft means Preliminary output meant to be reviewed and revised before use."
      },
      {
        "module": 7,
        "q": "A student is asked to define “Fine-tuning” on a test. Which answer is correct?",
        "choices": [
          "Preliminary output meant to be reviewed and revised before use.",
          "Systematic slant in AI outputs inherited from training data or design choices.",
          "Checking AI output against independent, trustworthy sources before relying on it.",
          "Additional training that adapts a general model to a narrower task or style."
        ],
        "answer": 3,
        "explanation": "Correct: (d). Fine-tuning means: Additional training that adapts a general model to a narrower task or style. (a) is the definition of Draft, not of Fine-tuning. (b) is the definition of Bias (AI), not of Fine-tuning. (c) is the definition of Verification, not of Fine-tuning."
      },
      {
        "module": 7,
        "q": "Which of the following is TRUE about Hallucination?",
        "choices": [
          "AI that creates new content — text, images, or code — rather than only classifying existing content.",
          "AI output that is fluent and confident but factually false.",
          "Checking AI output against independent, trustworthy sources before relying on it.",
          "The material an AI model learned from, whose patterns and biases shape its outputs."
        ],
        "answer": 1,
        "explanation": "Correct: (b). Hallucination: AI output that is fluent and confident but factually false. (a) describes Generative AI, not Hallucination. (c) describes Verification, not Hallucination. (d) describes Training data, not Hallucination."
      },
      {
        "module": 7,
        "q": "Final scenario: Which task is the best fit for an AI tool used as a drafting assistant?",
        "choices": [
          "Producing a first draft of a meeting summary for a human to review and correct",
          "Certifying that a contract is legally safe",
          "Calculating payroll with no checking",
          "Deciding a medical diagnosis"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Drafting for human review plays to AI’s strengths with verification built in. (b) is wrong: legal safety needs qualified judgement. (c) is wrong: unchecked arithmetic on pay invites costly errors. (d) is wrong: diagnosis requires accountable professional judgement."
      },
      {
        "module": 8,
        "q": "During a review, a classmate describes something as: “Instructing the model to answer from a stated perspective, such as a tutor or editor.” Which term are they describing?",
        "choices": [
          "Iteration",
          "Grounding",
          "Role prompt",
          "Instruction"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Role prompt is the term for: Instructing the model to answer from a stated perspective, such as a tutor or editor. (a) Iteration means Refining a prompt through rounds of output, inspection, and correction. (b) Grounding means Supplying source material in the prompt so the model answers from it rather than from memory. (d) Instruction means The part of a prompt stating the task to perform."
      },
      {
        "module": 8,
        "q": "A student is asked to define “Prompt engineering” on a test. Which answer is correct?",
        "choices": [
          "A setting controlling output randomness: lower for consistency, higher for variety.",
          "The practice of crafting inputs to AI tools to get useful, reliable outputs.",
          "The requested shape of the answer, such as a list, table, or word limit.",
          "The part of a prompt stating the task to perform."
        ],
        "answer": 1,
        "explanation": "Correct: (b). Prompt engineering means: The practice of crafting inputs to AI tools to get useful, reliable outputs. (a) is the definition of Temperature, not of Prompt engineering. (c) is the definition of Output format, not of Prompt engineering. (d) is the definition of Instruction, not of Prompt engineering."
      },
      {
        "module": 8,
        "q": "Which statement about Iteration is correct?",
        "choices": [
          "Standing instructions set before a conversation that shape all of the model’s responses.",
          "The requested shape of the answer, such as a list, table, or word limit.",
          "Background information in a prompt that the model needs to answer appropriately.",
          "Refining a prompt through rounds of output, inspection, and correction."
        ],
        "answer": 3,
        "explanation": "Correct: (d). Iteration: Refining a prompt through rounds of output, inspection, and correction. (a) describes System prompt, not Iteration. (b) describes Output format, not Iteration. (c) describes Context, not Iteration."
      },
      {
        "module": 9,
        "q": "During a review, a classmate describes something as: “Deliberately probing a system for failures and biases before relying on it.” Which term are they describing?",
        "choices": [
          "Overreliance",
          "Human in the loop",
          "Red-teaming",
          "Provenance"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Red-teaming is the term for: Deliberately probing a system for failures and biases before relying on it. (a) Overreliance means Trusting AI output beyond what its verified accuracy justifies. (b) Human in the loop means A person reviewing and approving automated or AI output before it takes effect. (d) Provenance means The record of where content came from and how it was produced and checked."
      },
      {
        "module": 9,
        "q": "A student is asked to define “Recomputation” on a test. Which answer is correct?",
        "choices": [
          "Redoing a calculation from source data to confirm a stated figure.",
          "Deliberately probing a system for failures and biases before relying on it.",
          "The share of checked items found wrong, used to judge how much trust output deserves.",
          "Comparing two independent sources or methods for the same fact."
        ],
        "answer": 0,
        "explanation": "Correct: (a). Recomputation means: Redoing a calculation from source data to confirm a stated figure. (b) is the definition of Red-teaming, not of Recomputation. (c) is the definition of Error rate, not of Recomputation. (d) is the definition of Cross-check, not of Recomputation."
      },
      {
        "module": 9,
        "q": "Which statement about Citation check is correct?",
        "choices": [
          "Redoing a calculation from source data to confirm a stated figure.",
          "The strongest case against a position, requested to test one-sided output.",
          "The record of where content came from and how it was produced and checked.",
          "Confirming that a cited source exists and actually supports the claim attached to it."
        ],
        "answer": 3,
        "explanation": "Correct: (d). Citation check: Confirming that a cited source exists and actually supports the claim attached to it. (a) describes Recomputation, not Citation check. (b) describes Counterargument, not Citation check. (c) describes Provenance, not Citation check."
      },
      {
        "module": 10,
        "q": "During a review, a classmate describes something as: “A designed sequence of triggers, conditions, and actions that completes a task.” Which term are they describing?",
        "choices": [
          "Automation",
          "Workflow",
          "Action",
          "Duplicate handling"
        ],
        "answer": 1,
        "explanation": "Correct: (b). Workflow is the term for: A designed sequence of triggers, conditions, and actions that completes a task. (a) Automation means Using software to perform a sequence of steps automatically when a trigger event occurs. (c) Action means A step a workflow performs after triggering, such as sending an email or adding a row. (d) Duplicate handling means Designing a workflow to avoid repeating an action when the same event arrives twice."
      },
      {
        "module": 10,
        "q": "A student is asked to define “Schedule trigger” on a test. Which answer is correct?",
        "choices": [
          "A trigger that fires at set times, such as every morning at 8:00.",
          "Designing what a workflow does when a step fails, such as notifying a person instead of stopping silently.",
          "A designed sequence of triggers, conditions, and actions that completes a task.",
          "Software that lets users build automations or apps by assembling blocks instead of writing code."
        ],
        "answer": 0,
        "explanation": "Correct: (a). Schedule trigger means: A trigger that fires at set times, such as every morning at 8:00. (b) is the definition of Error handling, not of Schedule trigger. (c) is the definition of Workflow, not of Schedule trigger. (d) is the definition of No-code tool, not of Schedule trigger."
      },
      {
        "module": 10,
        "q": "Which of the following is TRUE about Webhook?",
        "choices": [
          "A step a workflow performs after triggering, such as sending an email or adding a row.",
          "Matching data from a trigger into the fields an action needs, such as name into a greeting.",
          "A message one system sends to another when an event occurs, often used as a trigger.",
          "The event that starts an automated workflow, such as a form submission or a new file."
        ],
        "answer": 2,
        "explanation": "Correct: (c). Webhook: A message one system sends to another when an event occurs, often used as a trigger. (a) describes Action, not Webhook. (b) describes Field mapping, not Webhook. (d) describes Trigger, not Webhook."
      },
      {
        "module": 10,
        "q": "Final scenario: Which task is the best candidate for automation?",
        "choices": [
          "A yearly judgement call about a key client",
          "Copying each new web order into a spreadsheet and sending a standard confirmation, 300 times a month",
          "Deciding whether a complaint deserves a refund",
          "Writing the company’s annual strategy"
        ],
        "answer": 1,
        "explanation": "Correct: (b). Frequent, rule-based, stable work is automation’s home ground. (a) is wrong: rare judgement calls do not repay setup. (c) is wrong: refund decisions need human judgement. (d) is wrong: strategy is creative, accountable work."
      },
      {
        "module": 11,
        "q": "During a review, a classmate describes something as: “The planned alternative behaviour when a step fails, such as routing to a person.” Which term are they describing?",
        "choices": [
          "Rate limit",
          "Loop (automation)",
          "Review gate",
          "Fallback"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Fallback is the term for: The planned alternative behaviour when a step fails, such as routing to a person. (a) Rate limit means A cap on how often a system may act, preventing runaway loops and cost spikes. (b) Loop (automation) means A workflow triggering itself repeatedly, which rate limits and duplicate checks prevent. (c) Review gate means A workflow point where a person must approve before the process continues."
      },
      {
        "module": 11,
        "q": "A student is asked to define “Scoped access” on a test. Which answer is correct?",
        "choices": [
          "An unusual input at the boundary of what a system expects, such as empty or oversized data.",
          "A workflow step where a model interprets input, producing variable output that needs checking.",
          "Permissions limited to only the resources a workflow needs.",
          "The planned alternative behaviour when a step fails, such as routing to a person."
        ],
        "answer": 2,
        "explanation": "Correct: (c). Scoped access means: Permissions limited to only the resources a workflow needs. (a) is the definition of Edge case, not of Scoped access. (b) is the definition of AI step, not of Scoped access. (d) is the definition of Fallback, not of Scoped access."
      },
      {
        "module": 11,
        "q": "Which of the following is TRUE about Confidence threshold?",
        "choices": [
          "A minimum certainty score below which an AI step routes work to a human instead of acting.",
          "A cap on how often a system may act, preventing runaway loops and cost spikes.",
          "The log of a workflow’s past executions, showing successes, failures, and data handled.",
          "A notification sent to a person when a workflow run errors or stops."
        ],
        "answer": 0,
        "explanation": "Correct: (a). Confidence threshold: A minimum certainty score below which an AI step routes work to a human instead of acting. (b) describes Rate limit, not Confidence threshold. (c) describes Run history, not Confidence threshold. (d) describes Failure alert, not Confidence threshold."
      },
      {
        "module": 12,
        "q": "During a review, a classmate describes something as: “Usage beyond an included allowance, billed at additional rates.” Which term are they describing?",
        "choices": [
          "Encryption at rest",
          "Budget alert",
          "Cost allocation",
          "Overage"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Overage is the term for: Usage beyond an included allowance, billed at additional rates. (a) Encryption at rest means Scrambling stored data so stolen disks or copies remain unreadable without the key. (b) Budget alert means A notification sent when cloud spending reaches a set fraction of a budget. (c) Cost allocation means Attributing cloud spending to projects or teams so waste has an owner."
      },
      {
        "module": 12,
        "q": "A student is asked to define “Overage” on a test. Which answer is correct?",
        "choices": [
          "Removing resources and access that are no longer needed, stopping their cost and risk.",
          "Usage beyond an included allowance, billed at additional rates.",
          "Information whose exposure would harm people or an organisation, requiring strict handling.",
          "A notification sent when cloud spending reaches a set fraction of a budget."
        ],
        "answer": 1,
        "explanation": "Correct: (b). Overage means: Usage beyond an included allowance, billed at additional rates. (a) is the definition of Deprovisioning, not of Overage. (c) is the definition of Confidential data, not of Overage. (d) is the definition of Budget alert, not of Overage."
      },
      {
        "module": 12,
        "q": "Which of the following is TRUE about Deprovisioning?",
        "choices": [
          "Removing resources and access that are no longer needed, stopping their cost and risk.",
          "An update that fixes flaws, including security holes, in software.",
          "Scrambling stored data so stolen disks or copies remain unreadable without the key.",
          "Attributing cloud spending to projects or teams so waste has an owner."
        ],
        "answer": 0,
        "explanation": "Correct: (a). Deprovisioning: Removing resources and access that are no longer needed, stopping their cost and risk. (b) describes Patch, not Deprovisioning. (c) describes Encryption at rest, not Deprovisioning. (d) describes Cost allocation, not Deprovisioning."
      }
    ]
  }
};
