// cmp199 - Module 2: A+ Core 1 Review: Networking & Mobile Devices
module.exports = {
  "number": 2,
  "slug": "aplus-core1-networking-review",
  "title": "A+ Core 1 Review: Networking & Mobile Devices",
  "estTime": "3–4 hours",
  "objectives": [
    "Recall the key ports and protocols Core 1 tests.",
    "Explain DHCP, DNS, and APIPA addressing in troubleshooting terms.",
    "Compare Wi-Fi bands, channels, and security standards.",
    "Describe the SOHO network setup order.",
    "Recall mobile-device hardware and connectivity facts."
  ],
  "sections": [
    {
      "heading": "Ports and Protocols",
      "html": "<p>Memorise the working set: 21 FTP, 22 SSH, 23 Telnet (old and unencrypted — avoid), 25 SMTP, 53 DNS, 67/68 DHCP, 80 HTTP, 110 POP3, 143 IMAP, 443 HTTPS, 445 SMB, 3389 RDP. TCP resends lost data reliably; UDP is fast and unchecked. Port questions are pure recall wearing scenario clothes.</p>\n<p><strong>DNS.</strong> The service that turns names into IP addresses; port 53. </p>\n<p><strong>DHCP.</strong> The service that automatically hands out IP addresses to devices; ports 67/68. </p>\n<p><strong>APIPA.</strong> Automatic private addressing in the 169.254 range, used when no DHCP server answers. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> 53 DNS, 67/68 DHCP, 443 HTTPS, 3389 RDP. The port list is free marks if memorised.</div></p>\n"
    },
    {
      "heading": "Addressing: DHCP, DNS, APIPA",
      "html": "<p>DHCP hands out IP addresses; DNS turns names into addresses. An address beginning 169.254 means APIPA — no DHCP server answered, so the device addressed itself. The classic diagnostic: ping by IP works but ping by name fails means DNS is broken. IPv4 is four dotted numbers; IPv6 is long hexadecimal.</p>\n<p><strong>TCP.</strong> A reliable transport protocol that resends lost data. </p>\n<p><strong>UDP.</strong> A fast transport protocol that does not check delivery. </p>\n<p><strong>WPA3.</strong> The current Wi-Fi security standard; WEP is broken and must not be used. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> 169.254 means no DHCP answered. IP works, name fails: blame DNS.</div></p>\n"
    },
    {
      "heading": "Wi-Fi: Bands, Channels, Security",
      "html": "<p>802.11ax (Wi-Fi 6) is current. The 2.4 GHz band reaches further; 5 GHz is faster. On 2.4 GHz use channels 1, 6, or 11 to avoid overlap. WPA3 is the current security standard; WEP is broken and must never be chosen. Wireless questions test band trade-offs and security selection.</p>\n<p><strong>802.11ax.</strong> Wi-Fi 6, the current mainstream wireless standard. </p>\n<p><strong>SOHO.</strong> Small office / home office networking, with its standard modem-router setup order. </p>\n<p><strong>RDP.</strong> Remote Desktop Protocol, port 3389, for remote graphical access. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> 2.4 GHz for reach, 5 GHz for speed, channels 1/6/11, WPA3 always, WEP never.</div></p>\n"
    },
    {
      "heading": "SOHO Setup and Mobile Devices",
      "html": "<p>A small-office setup runs in order: modem, router, change the default admin password, set WPA3 Wi-Fi, then test wired before wireless. Mobile devices add their own facts: laptop displays and batteries, docking, mobile device management, and synchronisation. The exam loves the setup order and the default-password step.</p>\n<p><strong>HTTPS.</strong> Secure web traffic, port 443. </p>\n<p><strong>SSH.</strong> Secure shell for encrypted remote command-line access, port 22. </p>\n<p><strong>Gateway.</strong> The router address a device uses to reach other networks. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Modem, router, change the password, WPA3, test wired first. Order is the answer.</div></p>\n"
    },
    {
      "heading": "Module Recap and Exam Tactics",
      "html": "<p>Networking questions reward the diagnostic sequence: address, gateway, IP, name, path. Mobile questions reward component identification. When a stem mentions 169.254, answer DHCP failure without hesitation. When it mentions name resolution failing, answer DNS. Pattern recognition is speed, and speed is marks.</p>\n<p><strong>MDM.</strong> Mobile device management: centrally configuring and securing phones and tablets. </p>\n<p><strong>Docking station.</strong> A base that connects a laptop to power, displays, and peripherals at once. </p>\n<p><strong>Channel (Wi-Fi).</strong> A frequency slice within a band; on 2.4 GHz, channels 1, 6, and 11 avoid overlap. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Recognise the patterns: 169.254 is DHCP, name-failure is DNS, WEP is always wrong.</div></p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "DNS",
      "def": "The service that turns names into IP addresses; port 53."
    },
    {
      "term": "DHCP",
      "def": "The service that automatically hands out IP addresses to devices; ports 67/68."
    },
    {
      "term": "APIPA",
      "def": "Automatic private addressing in the 169.254 range, used when no DHCP server answers."
    },
    {
      "term": "TCP",
      "def": "A reliable transport protocol that resends lost data."
    },
    {
      "term": "UDP",
      "def": "A fast transport protocol that does not check delivery."
    },
    {
      "term": "WPA3",
      "def": "The current Wi-Fi security standard; WEP is broken and must not be used."
    },
    {
      "term": "802.11ax",
      "def": "Wi-Fi 6, the current mainstream wireless standard."
    },
    {
      "term": "SOHO",
      "def": "Small office / home office networking, with its standard modem-router setup order."
    },
    {
      "term": "RDP",
      "def": "Remote Desktop Protocol, port 3389, for remote graphical access."
    },
    {
      "term": "HTTPS",
      "def": "Secure web traffic, port 443."
    },
    {
      "term": "SSH",
      "def": "Secure shell for encrypted remote command-line access, port 22."
    },
    {
      "term": "Gateway",
      "def": "The router address a device uses to reach other networks."
    },
    {
      "term": "MDM",
      "def": "Mobile device management: centrally configuring and securing phones and tablets."
    },
    {
      "term": "Docking station",
      "def": "A base that connects a laptop to power, displays, and peripherals at once."
    },
    {
      "term": "Channel (Wi-Fi)",
      "def": "A frequency slice within a band; on 2.4 GHz, channels 1, 6, and 11 avoid overlap."
    }
  ],
  "video": {
    "title": "CompTIA A+ Core 1 Course | Networking (220-1201 Exam)",
    "embedUrl": "https://www.youtube.com/embed/ksQJo6cu28Y",
    "note": "Core 1 networking reviews. Drill the port list and the APIPA/DNS patterns until they are automatic.",
    "more": [
      {
        "title": "Introduction to IP - CompTIA A+ 220-1201 - 2.1",
        "url": "https://www.youtube.com/watch?v=RRFjKXxYJdM"
      },
      {
        "title": "Laptop Hardware - CompTIA A+ 220-1201 - 1.1",
        "url": "https://www.youtube.com/watch?v=zODZ0i-Iark"
      },
      {
        "title": "Networking Will Finally Make Sense After This",
        "url": "https://www.youtube.com/watch?v=cJp3jGulgiM"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In your own words, explain what “DNS” means and why it matters in this module. Use one example from the module.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: DNS — The service that turns names into IP addresses; port 53. Step 2: It matters because it supports this objective: Recall the key ports and protocols Core 1 tests. Step 3: A good answer names the term correctly, explains it in plain words, and gives one real example from the module sections.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Compare “DHCP” and “APIPA”. How are they different, and when would you use each one?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: DHCP — The service that automatically hands out IP addresses to devices; ports 67/68. Step 2: APIPA — Automatic private addressing in the 169.254 range, used when no DHCP server answers. Step 3: A good answer states both definitions accurately and gives one situation where each one is the right choice.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A user’s PC shows address 169.254.10.5. A colleague suggests replacing the network card. What does the address actually indicate, and what is the correct first check?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: 169.254.x.x is APIPA — the PC received no DHCP lease and addressed itself. Step 2: The first check is the DHCP path: cable or Wi-Fi association, then the router/DHCP service. Step 3: Replacing the network card is premature; the address already names the fault class.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A classmate says they do not understand this module's main idea: “Explain DHCP, DNS, and APIPA addressing in troubleshooting terms.” Explain it to them in three short sentences, in plain words.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Start with the plain idea — Explain DHCP, DNS, and APIPA addressing in troubleshooting terms. Step 2: Give one concrete example from the module sections. Step 3: End with what the classmate should be able to do or spot after learning it. A good answer uses no jargon without explaining it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Write a short scenario (3–4 sentences) in which someone gets “WPA3” wrong, and explain what the correct understanding or action would be.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: The scenario shows the mistake clearly. Step 2: The correct view is: WPA3 — The current Wi-Fi security standard; WEP is broken and must not be used. Step 3: The fix follows from that definition and from the module's accuracy and safety rules. A good answer names the mistake, the correct fact, and the correct action.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> What is the single most important accuracy or safety point in this module, and what could go wrong if someone ignores it?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Name the point — it comes from this module's objectives: Recall mobile-device hardware and connectivity facts. Step 2: Explain why it matters in plain words. Step 3: Describe one realistic consequence of ignoring it, and the correct habit instead. A good answer is specific to this module, not a general statement about being careful.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does the term “DNS” mean?",
      "choices": [
        "The service that turns names into IP addresses; port 53.",
        "The router address a device uses to reach other networks.",
        "A reliable transport protocol that resends lost data.",
        "A base that connects a laptop to power, displays, and peripherals at once."
      ],
      "answer": 0,
      "explanation": "Correct: (a). DNS means: The service that turns names into IP addresses; port 53. (b) is the definition of Gateway, not of DNS. (c) is the definition of TCP, not of DNS. (d) is the definition of Docking station, not of DNS."
    },
    {
      "q": "Which term means: A fast transport protocol that does not check delivery.",
      "choices": [
        "RDP",
        "Channel (Wi-Fi)",
        "UDP",
        "WPA3"
      ],
      "answer": 2,
      "explanation": "Correct: (c). UDP is the term for: A fast transport protocol that does not check delivery. (a) RDP means Remote Desktop Protocol, port 3389, for remote graphical access. (b) Channel (Wi-Fi) means A frequency slice within a band; on 2.4 GHz, channels 1, 6, and 11 avoid overlap. (d) WPA3 means The current Wi-Fi security standard; WEP is broken and must not be used."
    },
    {
      "q": "Which of the following is TRUE about RDP?",
      "choices": [
        "The router address a device uses to reach other networks.",
        "Remote Desktop Protocol, port 3389, for remote graphical access.",
        "A frequency slice within a band; on 2.4 GHz, channels 1, 6, and 11 avoid overlap.",
        "Secure web traffic, port 443."
      ],
      "answer": 1,
      "explanation": "Correct: (b). RDP: Remote Desktop Protocol, port 3389, for remote graphical access. (a) describes Gateway, not RDP. (c) describes Channel (Wi-Fi), not RDP. (d) describes HTTPS, not RDP."
    },
    {
      "q": "Which term means: Automatic private addressing in the 169.254 range, used when no DHCP server answers.",
      "choices": [
        "SSH",
        "DNS",
        "APIPA",
        "RDP"
      ],
      "answer": 2,
      "explanation": "Correct: (c). APIPA is the term for: Automatic private addressing in the 169.254 range, used when no DHCP server answers. (a) SSH means Secure shell for encrypted remote command-line access, port 22. (b) DNS means The service that turns names into IP addresses; port 53. (d) RDP means Remote Desktop Protocol, port 3389, for remote graphical access."
    },
    {
      "q": "What does the term “Gateway” mean?",
      "choices": [
        "The router address a device uses to reach other networks.",
        "Secure shell for encrypted remote command-line access, port 22.",
        "A frequency slice within a band; on 2.4 GHz, channels 1, 6, and 11 avoid overlap.",
        "Remote Desktop Protocol, port 3389, for remote graphical access."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Gateway means: The router address a device uses to reach other networks. (b) is the definition of SSH, not of Gateway. (c) is the definition of Channel (Wi-Fi), not of Gateway. (d) is the definition of RDP, not of Gateway."
    },
    {
      "q": "Which of the following is TRUE about 802.11ax?",
      "choices": [
        "The service that turns names into IP addresses; port 53.",
        "Secure shell for encrypted remote command-line access, port 22.",
        "Wi-Fi 6, the current mainstream wireless standard.",
        "The current Wi-Fi security standard; WEP is broken and must not be used."
      ],
      "answer": 2,
      "explanation": "Correct: (c). 802.11ax: Wi-Fi 6, the current mainstream wireless standard. (a) describes DNS, not 802.11ax. (b) describes SSH, not 802.11ax. (d) describes WPA3, not 802.11ax."
    },
    {
      "q": "A PC can ping a server by IP address but not by name. What is broken?",
      "choices": [
        "DHCP",
        "DNS",
        "The monitor",
        "The power supply"
      ],
      "answer": 1,
      "explanation": "Correct: (b). IP connectivity works; name resolution fails, which is DNS. (a) is wrong: the PC has a working address. (c) and (d) are wrong: display and power faults do not selectively break names."
    },
    {
      "q": "Setting up a home router, what comes immediately after connecting the modem and router?",
      "choices": [
        "Enable WEP for compatibility",
        "Change the default admin password and set WPA3 Wi-Fi",
        "Disable the firewall",
        "Open all ports"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Default credentials and weak Wi-Fi security are the first things to fix. (a) is wrong: WEP is broken. (c) and (d) remove protections the setup exists to provide."
    }
  ],
  "studyGuide": "\n<h3>Module 2 — A+ Core 1 Review: Networking & Mobile Devices: Quick Reference</h3>\n<p><strong>Core idea:</strong> Recall the key ports and protocols Core 1 tests.</p>\n<p><strong>Key terms:</strong> DNS · DHCP · APIPA · TCP · UDP · WPA3 · 802.11ax · SOHO.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Recall the key ports and protocols Core 1 tests.</li>\n<li>Explain DHCP, DNS, and APIPA addressing in troubleshooting terms.</li>\n<li>Compare Wi-Fi bands, channels, and security standards.</li>\n</ul>\n<p><strong>Watch out:</strong> 169.254 means DHCP failure; name-failure with working IP means DNS.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
