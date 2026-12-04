// cmp199 - Module 1: A+ Core 1 Review: Hardware
module.exports = {
  "number": 1,
  "slug": "aplus-core1-hardware-review",
  "title": "A+ Core 1 Review: Hardware",
  "estTime": "3–4 hours",
  "objectives": [
    "Recall the Core 1 hardware facts: memory, storage, power, displays, and printers.",
    "Match components to jobs: which part does what, and what fails how.",
    "Apply RAID levels and PSU sizing to short scenarios.",
    "Distinguish connector and cable standards by use.",
    "Answer hardware questions in the exam’s scenario style."
  ],
  "sections": [
    {
      "heading": "Memory and Storage, Reviewed",
      "html": "<p>Core 1 hardware begins with the parts that hold data. DDR4 and DDR5 memory do not mix; SO-DIMM is the laptop form factor; dual-channel pairs beat single sticks. Storage runs HDD for cheap bulk, SATA SSD for speed, NVMe over PCIe for the fastest. The exam tests selection: given a need, pick the part.</p>\n<p><strong>DDR4 / DDR5.</strong> Two generations of system memory that are not interchangeable; a board takes only its own generation. </p>\n<p><strong>SO-DIMM.</strong> The smaller memory form factor used in laptops. </p>\n<p><strong>Dual channel.</strong> Pairing memory sticks so the processor can use both at once for more bandwidth. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> DDR generations do not mix; NVMe beats SATA SSD beats HDD. Selection questions reward these pairings.</div></p>\n"
    },
    {
      "heading": "RAID and Power",
      "html": "<p>RAID 0 is speed only, RAID 1 mirrors, RAID 5 survives one disk failure with at least three disks, RAID 6 survives two, RAID 1+0 needs at least four. Power supplies are sized with headroom — aim for 50–70% load — with the 24-pin feeding the board and the 4/8-pin EPS feeding the CPU. Never open a PSU; its capacitors hold a charge.</p>\n<p><strong>NVMe.</strong> A fast storage interface running over PCIe, quicker than SATA SSDs. </p>\n<p><strong>RAID 0.</strong> Striping across disks for speed with no redundancy; one failure loses the array. </p>\n<p><strong>RAID 1.</strong> Mirroring data across two disks so one failure loses nothing. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> RAID 5 needs three disks and survives one failure. Size PSUs with headroom; never open one.</div></p>\n"
    },
    {
      "heading": "Displays, Cables, and Connectors",
      "html": "<p>IPS panels serve colour work, OLED gives true blacks, and refresh rate matters for gaming. HDMI is the all-rounder, DisplayPort the PC standard for high refresh rates, and USB-C carries video, data, and power in one cable. Cable questions test distance and purpose: the right cable for the job, not the fanciest one.</p>\n<p><strong>RAID 5.</strong> Striping with parity across at least three disks, surviving one disk failure. </p>\n<p><strong>PSU.</strong> The power supply unit, converting wall power to the voltages computer parts need; never opened for service. </p>\n<p><strong>EPS connector.</strong> The 4/8-pin power connector feeding the CPU. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> HDMI everywhere, DisplayPort for high refresh, USB-C for video plus data plus power.</div></p>\n"
    },
    {
      "heading": "Printers and Motherboards",
      "html": "<p>Laser printers use toner and a fuser; inkjets spray liquid ink and clog when idle; thermal printers use heat on special paper; impact printers strike a ribbon. Motherboards differ by form factor and socket: the CPU socket must match exactly, and LGA 1700 takes only LGA 1700 processors. Form factor decides case and expansion fit.</p>\n<p><strong>IPS panel.</strong> A display technology known for accurate colour and wide viewing angles. </p>\n<p><strong>OLED.</strong> A display technology where each pixel makes its own light, giving true blacks. </p>\n<p><strong>DisplayPort.</strong> A display connector standard on PCs, supporting high resolutions and refresh rates. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Laser equals toner and fuser; sockets must match exactly. These pairings are exam staples.</div></p>\n"
    },
    {
      "heading": "Module Recap and Exam Tactics",
      "html": "<p>Hardware questions describe a symptom or a need and ask for the part or the fix. Read the stem twice, eliminate choices that name the wrong subsystem, and prefer the simplest cause first. The practice exam in this course mirrors this style across 90 questions; use its explanations to find your weak domains.</p>\n<p><strong>Laser printer.</strong> A printer using toner powder fused onto paper by heat. </p>\n<p><strong>Form factor.</strong> The size and layout standard of a motherboard, deciding case and expansion fit. </p>\n<p><strong>Socket.</strong> The motherboard mount a CPU fits into; the CPU must match it exactly. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Scenario first, part second: name the subsystem before choosing the answer.</div></p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "DDR4 / DDR5",
      "def": "Two generations of system memory that are not interchangeable; a board takes only its own generation."
    },
    {
      "term": "SO-DIMM",
      "def": "The smaller memory form factor used in laptops."
    },
    {
      "term": "Dual channel",
      "def": "Pairing memory sticks so the processor can use both at once for more bandwidth."
    },
    {
      "term": "NVMe",
      "def": "A fast storage interface running over PCIe, quicker than SATA SSDs."
    },
    {
      "term": "RAID 0",
      "def": "Striping across disks for speed with no redundancy; one failure loses the array."
    },
    {
      "term": "RAID 1",
      "def": "Mirroring data across two disks so one failure loses nothing."
    },
    {
      "term": "RAID 5",
      "def": "Striping with parity across at least three disks, surviving one disk failure."
    },
    {
      "term": "PSU",
      "def": "The power supply unit, converting wall power to the voltages computer parts need; never opened for service."
    },
    {
      "term": "EPS connector",
      "def": "The 4/8-pin power connector feeding the CPU."
    },
    {
      "term": "IPS panel",
      "def": "A display technology known for accurate colour and wide viewing angles."
    },
    {
      "term": "OLED",
      "def": "A display technology where each pixel makes its own light, giving true blacks."
    },
    {
      "term": "DisplayPort",
      "def": "A display connector standard on PCs, supporting high resolutions and refresh rates."
    },
    {
      "term": "Laser printer",
      "def": "A printer using toner powder fused onto paper by heat."
    },
    {
      "term": "Form factor",
      "def": "The size and layout standard of a motherboard, deciding case and expansion fit."
    },
    {
      "term": "Socket",
      "def": "The motherboard mount a CPU fits into; the CPU must match it exactly."
    }
  ],
  "video": {
    "title": "Motherboards - CompTIA A+ 220-1201 - 3.5",
    "embedUrl": "https://www.youtube.com/embed/dbxM_LFMXpw",
    "note": "Professor Messer Core 1 hardware reviews. Watch with the exam domains in mind and note every number.",
    "more": [
      {
        "title": "CPU Features - CompTIA A+ 220-1201 - 3.5",
        "url": "https://www.youtube.com/watch?v=4RPVQQd2sOM"
      },
      {
        "title": "Storage Devices - CompTIA A+ 220-1201 - 3.4",
        "url": "https://www.youtube.com/watch?v=UfLNl8-c9VM"
      },
      {
        "title": "Every Motherboard component Explained",
        "url": "https://www.youtube.com/watch?v=jfKOl1W8Ml4"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In your own words, explain what “DDR4 / DDR5” means and why it matters in this module. Use one example from the module.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: DDR4 / DDR5 — Two generations of system memory that are not interchangeable; a board takes only its own generation. Step 2: It matters because it supports this objective: Recall the Core 1 hardware facts: memory, storage, power, displays, and printers. Step 3: A good answer names the term correctly, explains it in plain words, and gives one real example from the module sections.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Compare “SO-DIMM” and “Dual channel”. How are they different, and when would you use each one?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: SO-DIMM — The smaller memory form factor used in laptops. Step 2: Dual channel — Pairing memory sticks so the processor can use both at once for more bandwidth. Step 3: A good answer states both definitions accurately and gives one situation where each one is the right choice.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A PC’s parts draw 300 W under load. Using the 50–70% load guideline, what PSU wattage range fits? A 500 W PSU is fitted — what percentage load is 300 W?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: For 300 W at 70% load, PSU ≈ 300 ÷ 0.7 ≈ 429 W; at 50%, 600 W. Step 2: A PSU in the ~430–600 W range fits. Step 3: On a 500 W PSU, load = 300 ÷ 500 = 60%, inside the guideline.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A classmate says they do not understand this module's main idea: “Match components to jobs: which part does what, and what fails how.” Explain it to them in three short sentences, in plain words.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Start with the plain idea — Match components to jobs: which part does what, and what fails how. Step 2: Give one concrete example from the module sections. Step 3: End with what the classmate should be able to do or spot after learning it. A good answer uses no jargon without explaining it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Write a short scenario (3–4 sentences) in which someone gets “RAID 1” wrong, and explain what the correct understanding or action would be.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: The scenario shows the mistake clearly. Step 2: The correct view is: RAID 1 — Mirroring data across two disks so one failure loses nothing. Step 3: The fix follows from that definition and from the module's accuracy and safety rules. A good answer names the mistake, the correct fact, and the correct action.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> What is the single most important accuracy or safety point in this module, and what could go wrong if someone ignores it?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Name the point — it comes from this module's objectives: Answer hardware questions in the exam’s scenario style. Step 2: Explain why it matters in plain words. Step 3: Describe one realistic consequence of ignoring it, and the correct habit instead. A good answer is specific to this module, not a general statement about being careful.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does the term “DDR4 / DDR5” mean?",
      "choices": [
        "Two generations of system memory that are not interchangeable; a board takes only its own generation.",
        "Striping with parity across at least three disks, surviving one disk failure.",
        "The power supply unit, converting wall power to the voltages computer parts need; never opened for service.",
        "The motherboard mount a CPU fits into; the CPU must match it exactly."
      ],
      "answer": 0,
      "explanation": "Correct: (a). DDR4 / DDR5 means: Two generations of system memory that are not interchangeable; a board takes only its own generation. (b) is the definition of RAID 5, not of DDR4 / DDR5. (c) is the definition of PSU, not of DDR4 / DDR5. (d) is the definition of Socket, not of DDR4 / DDR5."
    },
    {
      "q": "Which term means: Striping across disks for speed with no redundancy; one failure loses the array.",
      "choices": [
        "OLED",
        "RAID 1",
        "NVMe",
        "RAID 0"
      ],
      "answer": 3,
      "explanation": "Correct: (d). RAID 0 is the term for: Striping across disks for speed with no redundancy; one failure loses the array. (a) OLED means A display technology where each pixel makes its own light, giving true blacks. (b) RAID 1 means Mirroring data across two disks so one failure loses nothing. (c) NVMe means A fast storage interface running over PCIe, quicker than SATA SSDs."
    },
    {
      "q": "Which of the following is TRUE about EPS connector?",
      "choices": [
        "A printer using toner powder fused onto paper by heat.",
        "The 4/8-pin power connector feeding the CPU.",
        "A display connector standard on PCs, supporting high resolutions and refresh rates.",
        "The power supply unit, converting wall power to the voltages computer parts need; never opened for service."
      ],
      "answer": 1,
      "explanation": "Correct: (b). EPS connector: The 4/8-pin power connector feeding the CPU. (a) describes Laser printer, not EPS connector. (c) describes DisplayPort, not EPS connector. (d) describes PSU, not EPS connector."
    },
    {
      "q": "Which term means: Pairing memory sticks so the processor can use both at once for more bandwidth.",
      "choices": [
        "SO-DIMM",
        "RAID 0",
        "IPS panel",
        "Dual channel"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Dual channel is the term for: Pairing memory sticks so the processor can use both at once for more bandwidth. (a) SO-DIMM means The smaller memory form factor used in laptops. (b) RAID 0 means Striping across disks for speed with no redundancy; one failure loses the array. (c) IPS panel means A display technology known for accurate colour and wide viewing angles."
    },
    {
      "q": "What does the term “DisplayPort” mean?",
      "choices": [
        "A display connector standard on PCs, supporting high resolutions and refresh rates.",
        "A printer using toner powder fused onto paper by heat.",
        "A display technology known for accurate colour and wide viewing angles.",
        "Mirroring data across two disks so one failure loses nothing."
      ],
      "answer": 0,
      "explanation": "Correct: (a). DisplayPort means: A display connector standard on PCs, supporting high resolutions and refresh rates. (b) is the definition of Laser printer, not of DisplayPort. (c) is the definition of IPS panel, not of DisplayPort. (d) is the definition of RAID 1, not of DisplayPort."
    },
    {
      "q": "Which of the following is TRUE about RAID 5?",
      "choices": [
        "A display technology where each pixel makes its own light, giving true blacks.",
        "A display connector standard on PCs, supporting high resolutions and refresh rates.",
        "The power supply unit, converting wall power to the voltages computer parts need; never opened for service.",
        "Striping with parity across at least three disks, surviving one disk failure."
      ],
      "answer": 3,
      "explanation": "Correct: (d). RAID 5: Striping with parity across at least three disks, surviving one disk failure. (a) describes OLED, not RAID 5. (b) describes DisplayPort, not RAID 5. (c) describes PSU, not RAID 5."
    },
    {
      "q": "A server must keep running if any single disk fails, using three disks. Which RAID level fits?",
      "choices": [
        "RAID 0",
        "RAID 5",
        "RAID 1 with two disks only",
        "No RAID; use one large disk"
      ],
      "answer": 1,
      "explanation": "Correct: (b). RAID 5 uses at least three disks and survives one failure. (a) is wrong: RAID 0 has no redundancy. (c) is wrong: RAID 1 mirrors pairs; the three-disk single-failure requirement points to RAID 5. (d) is wrong: a single disk failure would stop the server."
    },
    {
      "q": "A technician is handed a motherboard with an LGA 1700 socket. Which CPU fits it?",
      "choices": [
        "An AMD AM5 CPU",
        "An Intel LGA 1700 CPU",
        "Any CPU with matching wattage",
        "An AMD AM4 CPU"
      ],
      "answer": 1,
      "explanation": "Correct: (b). The socket must match exactly. (a) and (d) are AMD sockets with different layouts. (c) is wrong: wattage does not make a CPU fit a socket."
    }
  ],
  "studyGuide": "\n<h3>Module 1 — A+ Core 1 Review: Hardware: Quick Reference</h3>\n<p><strong>Core idea:</strong> Recall the Core 1 hardware facts: memory, storage, power, displays, and printers.</p>\n<p><strong>Key terms:</strong> DDR4 / DDR5 · SO-DIMM · Dual channel · NVMe · RAID 0 · RAID 1 · RAID 5 · PSU.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Recall the Core 1 hardware facts: memory, storage, power, displays, and printers.</li>\n<li>Match components to jobs: which part does what, and what fails how.</li>\n<li>Apply RAID levels and PSU sizing to short scenarios.</li>\n</ul>\n<p><strong>Watch out:</strong> Sockets and memory generations must match exactly — close enough does not fit.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
