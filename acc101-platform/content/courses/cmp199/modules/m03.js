// cmp199 - Module 3: A+ Core 1 Review: Hardware & Network Troubleshooting
module.exports = {
  "number": 3,
  "slug": "aplus-core1-troubleshooting-review",
  "title": "A+ Core 1 Review: Hardware & Network Troubleshooting",
  "estTime": "3–4 hours",
  "objectives": [
    "Recite the six-step troubleshooting methodology in order.",
    "Match symptoms to causes: no power, beep codes, clicking drives, overheating.",
    "Run the network command sequence in the right order.",
    "Choose the right tool: cable tester, loopback plug, toner probe, multimeter.",
    "Explain why verification and documentation close every job."
  ],
  "sections": [
    {
      "heading": "The Six-Step Method",
      "html": "<p>Identify the problem; establish a theory of probable cause; test the theory; establish a plan and implement the solution; verify full functionality and implement preventive measures; document findings, actions, and outcomes. The exam punishes skipping steps five and six. Method questions ask “what next?” — the answer is the next step, not the cleverest fix.</p>\n<p><strong>Troubleshooting methodology.</strong> The six-step process: identify, theorise, test, plan and implement, verify, document. </p>\n<p><strong>Theory of probable cause.</strong> The most likely explanation for a problem, formed before testing begins. </p>\n<p><strong>ipconfig.</strong> The command showing a device’s IP configuration, the first network check. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Identify, theorise, test, plan and fix, verify, document. “What next?” means the next step.</div></p>\n"
    },
    {
      "heading": "Hardware Symptoms",
      "html": "<p>No lights and no fans: check socket, cable, and PSU switch before anything else. Beep codes and wrong RAM amounts point at memory — reseat and test one stick at a time. A clicking hard drive means back up now; it is failing. Overheating means dust, fans, and thermal paste. Simplest causes first, every time.</p>\n<p><strong>ping.</strong> The command testing reachability of another address. </p>\n<p><strong>tracert.</strong> The command showing the path packets take and where it breaks. </p>\n<p><strong>nslookup.</strong> The command querying DNS to see what it returns for a name. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> No power: socket, cable, switch. Clicking drive: back up now. Beeps: think RAM.</div></p>\n"
    },
    {
      "heading": "Network Troubleshooting Commands",
      "html": "<p>Run them in order: ipconfig (do I have an address?), ping the gateway, ping by IP, ping by name (IP works, name fails: DNS), tracert (where does the path break?), nslookup (what does DNS say?), netstat (which ports are open?). Each command eliminates a layer. Jumping around wastes the information the sequence is designed to produce.</p>\n<p><strong>netstat.</strong> The command listing open ports and connections. </p>\n<p><strong>Cable tester.</strong> A tool checking network cable wiring for faults. </p>\n<p><strong>Loopback plug.</strong> A plug that loops a port’s output back to its input to test the port. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> ipconfig, ping gateway, ping IP, ping name, tracert, nslookup, netstat — in that order.</div></p>\n"
    },
    {
      "heading": "Tools of the Trade",
      "html": "<p>A cable tester checks wiring continuity; a loopback plug tests a port; a toner probe traces a cable through walls; a Wi-Fi analyzer reveals crowded channels; a multimeter checks voltage. Tool questions describe a job and ask for the instrument. Match by function, not by familiarity — the toner probe is the only answer that finds a cable.</p>\n<p><strong>Toner probe.</strong> A tool pair that traces a cable’s path through walls and bundles. </p>\n<p><strong>Wi-Fi analyzer.</strong> A tool showing wireless networks and channel crowding. </p>\n<p><strong>Multimeter.</strong> A tool measuring voltage, current, and resistance. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Cable tester for wiring, toner for tracing, loopback for ports, analyzer for channels.</div></p>\n"
    },
    {
      "heading": "Module Recap and Exam Tactics",
      "html": "<p>Troubleshooting is the largest Core 1 domain, and its questions are scenarios with a correct next action. Work the method: what step are we on, what does the symptom name, what is the simplest check? Two devices dropping alternately suggests an IP conflict. Verify and document at the end — the exam checks that you finish jobs properly.</p>\n<p><strong>Beep code.</strong> Audible signals at startup indicating hardware faults, often memory-related. </p>\n<p><strong>IP conflict.</strong> Two devices using the same IP address, causing intermittent connectivity. </p>\n<p><strong>Preventive measures.</strong> Steps taken after a fix to stop the problem recurring, part of verification. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Name the method step, then the simplest check. Verify and document to close.</div></p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Troubleshooting methodology",
      "def": "The six-step process: identify, theorise, test, plan and implement, verify, document."
    },
    {
      "term": "Theory of probable cause",
      "def": "The most likely explanation for a problem, formed before testing begins."
    },
    {
      "term": "ipconfig",
      "def": "The command showing a device’s IP configuration, the first network check."
    },
    {
      "term": "ping",
      "def": "The command testing reachability of another address."
    },
    {
      "term": "tracert",
      "def": "The command showing the path packets take and where it breaks."
    },
    {
      "term": "nslookup",
      "def": "The command querying DNS to see what it returns for a name."
    },
    {
      "term": "netstat",
      "def": "The command listing open ports and connections."
    },
    {
      "term": "Cable tester",
      "def": "A tool checking network cable wiring for faults."
    },
    {
      "term": "Loopback plug",
      "def": "A plug that loops a port’s output back to its input to test the port."
    },
    {
      "term": "Toner probe",
      "def": "A tool pair that traces a cable’s path through walls and bundles."
    },
    {
      "term": "Wi-Fi analyzer",
      "def": "A tool showing wireless networks and channel crowding."
    },
    {
      "term": "Multimeter",
      "def": "A tool measuring voltage, current, and resistance."
    },
    {
      "term": "Beep code",
      "def": "Audible signals at startup indicating hardware faults, often memory-related."
    },
    {
      "term": "IP conflict",
      "def": "Two devices using the same IP address, causing intermittent connectivity."
    },
    {
      "term": "Preventive measures",
      "def": "Steps taken after a fix to stop the problem recurring, part of verification."
    }
  ],
  "video": {
    "title": "Troubleshooting Hardware - CompTIA A+ 220-1201 - 5.1",
    "embedUrl": "https://www.youtube.com/embed/HgeURynWn_w",
    "note": "Hardware and network troubleshooting reviews. Practise saying the six steps and the command order aloud.",
    "more": [
      {
        "title": "Troubleshooting Networks - CompTIA A+ 220-1201 - 5.5",
        "url": "https://www.youtube.com/watch?v=VBDS_kOHhVk"
      },
      {
        "title": "Troubleshooting Storage Devices - CompTIA A+ 220-1201 - 5.2",
        "url": "https://www.youtube.com/watch?v=aVIuyHCNPCE"
      },
      {
        "title": "His PC Turns On But No Display 😬",
        "url": "https://www.youtube.com/watch?v=XhbLDEBPUwY"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In your own words, explain what “Troubleshooting methodology” means and why it matters in this module. Use one example from the module.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Troubleshooting methodology — The six-step process: identify, theorise, test, plan and implement, verify, document. Step 2: It matters because it supports this objective: Recite the six-step troubleshooting methodology in order. Step 3: A good answer names the term correctly, explains it in plain words, and gives one real example from the module sections.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Compare “Theory of probable cause” and “ipconfig”. How are they different, and when would you use each one?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Theory of probable cause — The most likely explanation for a problem, formed before testing begins. Step 2: ipconfig — The command showing a device’s IP configuration, the first network check. Step 3: A good answer states both definitions accurately and gives one situation where each one is the right choice.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A PC draws 300 W from a 500 W PSU and overheats under load. Two separate checks: what percentage load is the PSU at, and what does overheating most likely indicate?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Load = 300 ÷ 500 = 60%, within the 50–70% guideline — the PSU is not the problem. Step 2: Overheating points to cooling: dust, failed fans, or dried thermal paste. Step 3: Clean and check airflow before replacing parts.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A classmate says they do not understand this module's main idea: “Match symptoms to causes: no power, beep codes, clicking drives, overheating.” Explain it to them in three short sentences, in plain words.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Start with the plain idea — Match symptoms to causes: no power, beep codes, clicking drives, overheating. Step 2: Give one concrete example from the module sections. Step 3: End with what the classmate should be able to do or spot after learning it. A good answer uses no jargon without explaining it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Write a short scenario (3–4 sentences) in which someone gets “nslookup” wrong, and explain what the correct understanding or action would be.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: The scenario shows the mistake clearly. Step 2: The correct view is: nslookup — The command querying DNS to see what it returns for a name. Step 3: The fix follows from that definition and from the module's accuracy and safety rules. A good answer names the mistake, the correct fact, and the correct action.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> What is the single most important accuracy or safety point in this module, and what could go wrong if someone ignores it?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Name the point — it comes from this module's objectives: Explain why verification and documentation close every job. Step 2: Explain why it matters in plain words. Step 3: Describe one realistic consequence of ignoring it, and the correct habit instead. A good answer is specific to this module, not a general statement about being careful.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does the term “Troubleshooting methodology” mean?",
      "choices": [
        "Audible signals at startup indicating hardware faults, often memory-related.",
        "The six-step process: identify, theorise, test, plan and implement, verify, document.",
        "The most likely explanation for a problem, formed before testing begins.",
        "A tool measuring voltage, current, and resistance."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Troubleshooting methodology means: The six-step process: identify, theorise, test, plan and implement, verify, document. (a) is the definition of Beep code, not of Troubleshooting methodology. (c) is the definition of Theory of probable cause, not of Troubleshooting methodology. (d) is the definition of Multimeter, not of Troubleshooting methodology."
    },
    {
      "q": "Which term means: The command showing the path packets take and where it breaks.",
      "choices": [
        "Cable tester",
        "Multimeter",
        "tracert",
        "nslookup"
      ],
      "answer": 2,
      "explanation": "Correct: (c). tracert is the term for: The command showing the path packets take and where it breaks. (a) Cable tester means A tool checking network cable wiring for faults. (b) Multimeter means A tool measuring voltage, current, and resistance. (d) nslookup means The command querying DNS to see what it returns for a name."
    },
    {
      "q": "Which of the following is TRUE about Loopback plug?",
      "choices": [
        "A plug that loops a port’s output back to its input to test the port.",
        "The most likely explanation for a problem, formed before testing begins.",
        "The six-step process: identify, theorise, test, plan and implement, verify, document.",
        "Steps taken after a fix to stop the problem recurring, part of verification."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Loopback plug: A plug that loops a port’s output back to its input to test the port. (b) describes Theory of probable cause, not Loopback plug. (c) describes Troubleshooting methodology, not Loopback plug. (d) describes Preventive measures, not Loopback plug."
    },
    {
      "q": "Which term means: The command showing a device’s IP configuration, the first network check.",
      "choices": [
        "ipconfig",
        "Preventive measures",
        "nslookup",
        "Theory of probable cause"
      ],
      "answer": 0,
      "explanation": "Correct: (a). ipconfig is the term for: The command showing a device’s IP configuration, the first network check. (b) Preventive measures means Steps taken after a fix to stop the problem recurring, part of verification. (c) nslookup means The command querying DNS to see what it returns for a name. (d) Theory of probable cause means The most likely explanation for a problem, formed before testing begins."
    },
    {
      "q": "What does the term “Multimeter” mean?",
      "choices": [
        "A tool measuring voltage, current, and resistance.",
        "The command querying DNS to see what it returns for a name.",
        "The command testing reachability of another address.",
        "The command showing a device’s IP configuration, the first network check."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Multimeter means: A tool measuring voltage, current, and resistance. (b) is the definition of nslookup, not of Multimeter. (c) is the definition of ping, not of Multimeter. (d) is the definition of ipconfig, not of Multimeter."
    },
    {
      "q": "Which of the following is TRUE about netstat?",
      "choices": [
        "The command listing open ports and connections.",
        "The command testing reachability of another address.",
        "A tool measuring voltage, current, and resistance.",
        "The command querying DNS to see what it returns for a name."
      ],
      "answer": 0,
      "explanation": "Correct: (a). netstat: The command listing open ports and connections. (b) describes ping, not netstat. (c) describes Multimeter, not netstat. (d) describes nslookup, not netstat."
    },
    {
      "q": "A PC shows no lights and no fans. What is the first check?",
      "choices": [
        "Replace the motherboard",
        "The wall socket, power cable, and PSU switch",
        "Reinstall Windows",
        "Replace the monitor"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Simplest causes first: power delivery. (a) is wrong: board replacement is a last resort. (c) is wrong: software cannot fix absent power. (d) is wrong: the PC itself shows no life."
    },
    {
      "q": "Two computers on one network keep dropping off, one at a time. The likely cause is:",
      "choices": [
        "A failing monitor",
        "An IP address conflict between the two machines",
        "Too much RAM",
        "A broken printer"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Alternating drops are the classic IP-conflict pattern. (a), (c), and (d) do not produce network drops alternating between two machines."
    }
  ],
  "studyGuide": "\n<h3>Module 3 — A+ Core 1 Review: Hardware & Network Troubleshooting: Quick Reference</h3>\n<p><strong>Core idea:</strong> Recite the six-step troubleshooting methodology in order.</p>\n<p><strong>Key terms:</strong> Troubleshooting methodology · Theory of probable cause · ipconfig · ping · tracert · nslookup · netstat · Cable tester.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Recite the six-step troubleshooting methodology in order.</li>\n<li>Match symptoms to causes: no power, beep codes, clicking drives, overheating.</li>\n<li>Run the network command sequence in the right order.</li>\n</ul>\n<p><strong>Watch out:</strong> Verify full functionality and document — the exam punishes skipping the last two steps.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
