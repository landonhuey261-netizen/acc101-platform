// cmp114 - Module 5: Virtualization Basics: VMs, Hypervisors & Containers
module.exports = {
  "number": 5,
  "slug": "virtualization-basics",
  "title": "Virtualization Basics: VMs, Hypervisors & Containers",
  "estTime": "3–4 hours",
  "objectives": [
    "Explain what a virtual machine is and how it differs from a physical computer.",
    "Describe the hypervisor’s job and the difference between type 1 and type 2.",
    "Name practical uses of VMs: testing, isolation, and consolidation.",
    "Explain containers in plain words and how they differ from VMs.",
    "Describe snapshots and why they matter for safe experimentation."
  ],
  "sections": [
    {
      "heading": "A Computer Inside a Computer",
      "html": "<p>A virtual machine is a software-defined computer: it has virtual processors, memory, disks, and network cards, and runs its own operating system on top of a physical host. To the software inside, the VM looks like real hardware. One physical server can host many VMs, each isolated from the others, which is how cloud providers rent slices of big machines to many customers.</p>\n<p><strong>Virtual machine (VM).</strong> A software-defined computer with virtual hardware, running its own operating system on a physical host. </p>\n<p><strong>Hypervisor.</strong> The software that creates, runs, and isolates virtual machines on a host. </p>\n<p><strong>Type 1 hypervisor.</strong> A hypervisor running directly on physical hardware, typical in data centres. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> A VM is a computer made of software, running its own operating system on shared physical hardware.</div></p>\n"
    },
    {
      "heading": "The Hypervisor: Landlord of the VMs",
      "html": "<p>The hypervisor creates VMs, divides the host’s resources among them, and keeps them isolated. Type 1 hypervisors run directly on the hardware and power data centres. Type 2 hypervisors run as an app on your desktop operating system — the kind you would install to try Linux safely on a Windows laptop. Same idea, different floor of the building.</p>\n<p><strong>Type 2 hypervisor.</strong> A hypervisor running as an application on a desktop operating system. </p>\n<p><strong>Host.</strong> The physical computer whose resources are shared among virtual machines. </p>\n<p><strong>Guest.</strong> A virtual machine and the operating system running inside it. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Type 1 sits on the hardware; type 2 sits on your desktop OS. Both create and isolate VMs.</div></p>\n"
    },
    {
      "heading": "Why Virtualize?",
      "html": "<p>VMs earn their keep three ways. Testing: try a new operating system or risky software without endangering your real machine. Isolation: a compromised VM can be deleted without touching the host. Consolidation: many lightly used servers become VMs on one physical machine, saving hardware, power, and space. The cloud’s IaaS model is consolidation rented by the hour.</p>\n<p><strong>Container.</strong> A packaged application with its dependencies, sharing the host operating system’s kernel. </p>\n<p><strong>Snapshot (VM).</strong> A saved state of a virtual machine that it can be rolled back to; not a substitute for backup. </p>\n<p><strong>Isolation.</strong> Keeping virtual machines or containers separated so one cannot affect another. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Test safely, isolate damage, consolidate hardware. Those three uses explain most virtualization.</div></p>\n"
    },
    {
      "heading": "Containers: Lighter Than VMs",
      "html": "<p>A container packages an application with its libraries and settings, sharing the host’s operating-system kernel instead of carrying a whole OS. Containers start in seconds and pack densely, which suits modern app deployment. The trade: containers isolate less completely than VMs, since they share the kernel. VMs virtualise hardware; containers virtualise the operating system.</p>\n<p><strong>Consolidation.</strong> Running many virtual machines on fewer physical servers to save hardware and power. </p>\n<p><strong>Virtual hardware.</strong> The pretend processor, memory, disk, and network devices a guest believes it owns. </p>\n<p><strong>Image.</strong> A saved template of a machine or container used to create new instances quickly. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> VMs carry a whole operating system; containers share one. Lighter and faster, isolated less deeply.</div></p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p>You can now explain VMs, hypervisors, and containers, and say when each fits. Common mistakes: allocating a VM more memory than the host can spare, treating a snapshot as a backup (snapshots live with the VM and share its fate), and assuming a VM is automatically safe — it still needs patching and backups like any computer. Virtual hardware, real responsibilities.</p>\n<p><strong>Kernel.</strong> The core of an operating system that manages hardware and running programs; containers share the host’s kernel. </p>\n<p><strong>Resource allocation.</strong> Dividing a host’s processor, memory, and storage among its virtual machines. </p>\n<p><strong>Sandbox.</strong> An isolated environment for running untrusted or experimental software safely. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> A snapshot is not a backup, and a VM is not automatically safe. Virtual machines need real care.</div></p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Virtual machine (VM)",
      "def": "A software-defined computer with virtual hardware, running its own operating system on a physical host."
    },
    {
      "term": "Hypervisor",
      "def": "The software that creates, runs, and isolates virtual machines on a host."
    },
    {
      "term": "Type 1 hypervisor",
      "def": "A hypervisor running directly on physical hardware, typical in data centres."
    },
    {
      "term": "Type 2 hypervisor",
      "def": "A hypervisor running as an application on a desktop operating system."
    },
    {
      "term": "Host",
      "def": "The physical computer whose resources are shared among virtual machines."
    },
    {
      "term": "Guest",
      "def": "A virtual machine and the operating system running inside it."
    },
    {
      "term": "Container",
      "def": "A packaged application with its dependencies, sharing the host operating system’s kernel."
    },
    {
      "term": "Snapshot (VM)",
      "def": "A saved state of a virtual machine that it can be rolled back to; not a substitute for backup."
    },
    {
      "term": "Isolation",
      "def": "Keeping virtual machines or containers separated so one cannot affect another."
    },
    {
      "term": "Consolidation",
      "def": "Running many virtual machines on fewer physical servers to save hardware and power."
    },
    {
      "term": "Virtual hardware",
      "def": "The pretend processor, memory, disk, and network devices a guest believes it owns."
    },
    {
      "term": "Image",
      "def": "A saved template of a machine or container used to create new instances quickly."
    },
    {
      "term": "Kernel",
      "def": "The core of an operating system that manages hardware and running programs; containers share the host’s kernel."
    },
    {
      "term": "Resource allocation",
      "def": "Dividing a host’s processor, memory, and storage among its virtual machines."
    },
    {
      "term": "Sandbox",
      "def": "An isolated environment for running untrusted or experimental software safely."
    }
  ],
  "video": {
    "title": "Virtualization Services - CompTIA A+ 220-1201 - 4.1",
    "embedUrl": "https://www.youtube.com/embed/wPB_C7hOY-8",
    "note": "Virtualization services from the A+ course: hypervisors, type 1 and type 2, and containers. Connect each idea to the cloud models from Module 2.",
    "more": [
      {
        "title": "you need to learn Virtual Machines RIGHT NOW!! (Kali Linux VM, Ubuntu, Windows)",
        "url": "https://www.youtube.com/watch?v=wX75Z-4MEoM"
      },
      {
        "title": "How to install Linux and Windows on a VirtualBox machine",
        "url": "https://www.youtube.com/watch?v=fvW6sJ1PFGc"
      },
      {
        "title": "Cloud Computing In 6 Minutes | What Is Cloud Computing? | Cloud Computing Explained | Simplilearn",
        "url": "https://www.youtube.com/watch?v=M988_fsOSWo"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In your own words, explain what “Virtual machine (VM)” means and why it matters in this module. Use one example from the module.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Virtual machine (VM) — A software-defined computer with virtual hardware, running its own operating system on a physical host. Step 2: It matters because it supports this objective: Explain what a virtual machine is and how it differs from a physical computer. Step 3: A good answer names the term correctly, explains it in plain words, and gives one real example from the module sections.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Compare “Hypervisor” and “Type 1 hypervisor”. How are they different, and when would you use each one?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Hypervisor — The software that creates, runs, and isolates virtual machines on a host. Step 2: Type 1 hypervisor — A hypervisor running directly on physical hardware, typical in data centres. Step 3: A good answer states both definitions accurately and gives one situation where each one is the right choice.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A host has 64 GB of RAM. The host system needs 8 GB. Each VM is allocated 8 GB. How many VMs can run at once without overcommitting memory? What happens if a ninth is started?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Memory available for VMs = 64 − 8 = 56 GB. Step 2: 56 ÷ 8 = 7 VMs fit without overcommitting. Step 3: A ninth VM overcommits memory — the host must swap or slow down, and every VM suffers.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A classmate says they do not understand this module's main idea: “Describe the hypervisor’s job and the difference between type 1 and type 2.” Explain it to them in three short sentences, in plain words.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Start with the plain idea — Describe the hypervisor’s job and the difference between type 1 and type 2. Step 2: Give one concrete example from the module sections. Step 3: End with what the classmate should be able to do or spot after learning it. A good answer uses no jargon without explaining it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Write a short scenario (3–4 sentences) in which someone gets “Guest” wrong, and explain what the correct understanding or action would be.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: The scenario shows the mistake clearly. Step 2: The correct view is: Guest — A virtual machine and the operating system running inside it. Step 3: The fix follows from that definition and from the module's accuracy and safety rules. A good answer names the mistake, the correct fact, and the correct action.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> What is the single most important accuracy or safety point in this module, and what could go wrong if someone ignores it?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Name the point — it comes from this module's objectives: Describe snapshots and why they matter for safe experimentation. Step 2: Explain why it matters in plain words. Step 3: Describe one realistic consequence of ignoring it, and the correct habit instead. A good answer is specific to this module, not a general statement about being careful.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does the term “Virtual machine (VM)” mean?",
      "choices": [
        "A software-defined computer with virtual hardware, running its own operating system on a physical host.",
        "A packaged application with its dependencies, sharing the host operating system’s kernel.",
        "Keeping virtual machines or containers separated so one cannot affect another.",
        "The pretend processor, memory, disk, and network devices a guest believes it owns."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Virtual machine (VM) means: A software-defined computer with virtual hardware, running its own operating system on a physical host. (b) is the definition of Container, not of Virtual machine (VM). (c) is the definition of Isolation, not of Virtual machine (VM). (d) is the definition of Virtual hardware, not of Virtual machine (VM)."
    },
    {
      "q": "Which term means: The physical computer whose resources are shared among virtual machines.",
      "choices": [
        "Hypervisor",
        "Type 1 hypervisor",
        "Host",
        "Isolation"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Host is the term for: The physical computer whose resources are shared among virtual machines. (a) Hypervisor means The software that creates, runs, and isolates virtual machines on a host. (b) Type 1 hypervisor means A hypervisor running directly on physical hardware, typical in data centres. (d) Isolation means Keeping virtual machines or containers separated so one cannot affect another."
    },
    {
      "q": "Which of the following is TRUE about Isolation?",
      "choices": [
        "A saved state of a virtual machine that it can be rolled back to; not a substitute for backup.",
        "Keeping virtual machines or containers separated so one cannot affect another.",
        "A virtual machine and the operating system running inside it.",
        "Dividing a host’s processor, memory, and storage among its virtual machines."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Isolation: Keeping virtual machines or containers separated so one cannot affect another. (a) describes Snapshot (VM), not Isolation. (c) describes Guest, not Isolation. (d) describes Resource allocation, not Isolation."
    },
    {
      "q": "Which term means: A hypervisor running directly on physical hardware, typical in data centres.",
      "choices": [
        "Snapshot (VM)",
        "Sandbox",
        "Isolation",
        "Type 1 hypervisor"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Type 1 hypervisor is the term for: A hypervisor running directly on physical hardware, typical in data centres. (a) Snapshot (VM) means A saved state of a virtual machine that it can be rolled back to; not a substitute for backup. (b) Sandbox means An isolated environment for running untrusted or experimental software safely. (c) Isolation means Keeping virtual machines or containers separated so one cannot affect another."
    },
    {
      "q": "What does the term “Image” mean?",
      "choices": [
        "A saved state of a virtual machine that it can be rolled back to; not a substitute for backup.",
        "A hypervisor running directly on physical hardware, typical in data centres.",
        "A saved template of a machine or container used to create new instances quickly.",
        "The software that creates, runs, and isolates virtual machines on a host."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Image means: A saved template of a machine or container used to create new instances quickly. (a) is the definition of Snapshot (VM), not of Image. (b) is the definition of Type 1 hypervisor, not of Image. (d) is the definition of Hypervisor, not of Image."
    },
    {
      "q": "Which of the following is TRUE about Container?",
      "choices": [
        "A packaged application with its dependencies, sharing the host operating system’s kernel.",
        "The pretend processor, memory, disk, and network devices a guest believes it owns.",
        "Dividing a host’s processor, memory, and storage among its virtual machines.",
        "A saved state of a virtual machine that it can be rolled back to; not a substitute for backup."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Container: A packaged application with its dependencies, sharing the host operating system’s kernel. (b) describes Virtual hardware, not Container. (c) describes Resource allocation, not Container. (d) describes Snapshot (VM), not Container."
    },
    {
      "q": "A student wants to try a new Linux distribution without risking their Windows laptop. What is the safest approach?",
      "choices": [
        "Replace Windows with Linux immediately",
        "Dual-boot by repartitioning the disk first",
        "Run Linux from an email attachment",
        "Install a type 2 hypervisor and run Linux in a VM"
      ],
      "answer": 3,
      "explanation": "Correct: (d). A VM on a type 2 hypervisor isolates the experiment from the real system. (a) is wrong: replacing the OS risks the working setup. (b) is wrong: repartitioning is riskier than a VM for a first try. (c) is wrong: email attachments are not a way to run operating systems."
    },
    {
      "q": "An admin treats VM snapshots as the only backup for a server. Why is this unsafe?",
      "choices": [
        "Snapshots are too fast to trust",
        "Snapshots live with the VM’s storage and share its fate; losing the storage loses both",
        "Snapshots cannot be restored",
        "Snapshots delete the original VM"
      ],
      "answer": 1,
      "explanation": "Correct: (b). A snapshot depends on the VM’s own storage, so one storage failure takes the server and its “backup” together. (a) is wrong: speed is not the issue. (c) is wrong: snapshots restore fine — that is their purpose. (d) is wrong: snapshots preserve states; they do not delete the VM."
    }
  ],
  "studyGuide": "\n<h3>Module 5 — Virtualization Basics: VMs, Hypervisors & Containers: Quick Reference</h3>\n<p><strong>Core idea:</strong> Explain what a virtual machine is and how it differs from a physical computer.</p>\n<p><strong>Key terms:</strong> Virtual machine (VM) · Hypervisor · Type 1 hypervisor · Type 2 hypervisor · Host · Guest · Container · Snapshot (VM).</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Explain what a virtual machine is and how it differs from a physical computer.</li>\n<li>Describe the hypervisor’s job and the difference between type 1 and type 2.</li>\n<li>Name practical uses of VMs: testing, isolation, and consolidation.</li>\n</ul>\n<p><strong>Watch out:</strong> A snapshot is not a backup — it shares the VM’s fate if storage fails.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
