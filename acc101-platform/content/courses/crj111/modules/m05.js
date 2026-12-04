// crj111 - Module 5: Digital Evidence Concepts
module.exports = {
  "number": 5,
  "slug": "digital-evidence-concepts",
  "title": "Digital Evidence Concepts",
  "estTime": "3-4 hours",
  "objectives": [
    "Define and use these key terms accurately: digital evidence, metadata, and forensic image.",
    "Explain the main ideas in what counts as digital evidence and integrity: imaging and hashing in plain language.",
    "Compare hash value with volatile data and give a fictional example of each.",
    "Apply cloud data and preservation request to a short fictional case without labeling any real person.",
    "Evaluate one limit or common misunderstanding connected with digital evidence concepts."
  ],
  "sections": [
    {
      "heading": "What counts as digital evidence",
      "html": "<p>Digital evidence includes messages, photographs, location records, documents, and system logs. It exists on phones, computers, vehicles, cameras, and cloud services. Because devices generate records automatically, digital evidence often supplies timelines that human memory cannot.</p>\n<p>This module teaches concepts for awareness. It does not teach how to access devices, bypass protections, or extract data. Real digital forensics requires legal authority, validated tools, and trained examiners.</p>"
    },
    {
      "heading": "Integrity: imaging and hashing",
      "html": "<p>Examiners typically analyze a forensic image, a verified copy, rather than the original device. Hash values computed before and after copying demonstrate that the copy matches the original. Any later change to the image alters its hash, revealing tampering or error.</p>\n<p>Chain of custody applies to digital evidence exactly as to physical items. Every transfer and examination is logged. Courts ask the same question: can you prove this data is what you claim it is?</p>"
    },
    {
      "heading": "Metadata and timelines",
      "html": "<p>Metadata, such as creation times, edit histories, and device identifiers, can corroborate or contradict accounts. Metadata also misleads when clocks are wrong, time zones differ, or files are copied. Analysts validate timestamps against independent sources before building timelines.</p>\n<p>Location data from phones and applications can place a device in an area, with precision that varies by technology. Presence of a device is not automatically presence of its owner. Careful analysts state what the data actually show.</p>"
    },
    {
      "heading": "Legal process for digital data",
      "html": "<p>Access to digital evidence is governed by warrants, subpoenas, consent, and provider policies, with constitutional limits on government searches. Cloud data may be held by companies in other jurisdictions, adding legal steps. Preservation requests prevent routine deletion while process is pending.</p>\n<p>Citizens protect themselves by understanding these rules from the other side: strong passwords, encryption, and backups are lawful and prudent. Knowing that providers respond to legal process helps people make informed privacy choices.</p>"
    },
    {
      "heading": "Volatility and priorities",
      "html": "<p>Some data, such as active memory and network connections, vanish when power is lost. Examiners prioritize volatile data when legally authorized and technically feasible. For citizens, the practical lesson is simpler: preserve devices and records when a crime is reported, and let professionals handle them.</p>\n<p>Deleting or altering data after a crime can constitute separate offenses such as obstruction. Preservation protects victims and accused persons alike, because the data may support either side.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "digital evidence",
      "def": "information stored or transmitted in digital form that is relevant to a case"
    },
    {
      "term": "metadata",
      "def": "data describing other data, such as timestamps or device information"
    },
    {
      "term": "forensic image",
      "def": "a verified copy of digital storage made for analysis"
    },
    {
      "term": "hash value",
      "def": "a computed fingerprint of data used to verify it has not changed"
    },
    {
      "term": "volatile data",
      "def": "data lost when a device loses power, such as active memory contents"
    },
    {
      "term": "cloud data",
      "def": "information stored on remote servers accessed through networks"
    },
    {
      "term": "preservation request",
      "def": "a request asking a provider to retain data pending legal process"
    }
  ],
  "video": {
    "title": "NIST Cybersecurity Framework Explained",
    "embedUrl": "https://www.youtube.com/embed/q0tBR0Iv-kE",
    "note": "Watch for the core ideas of this module in plain language, then connect each example back to the terms and cases in the reading.",
    "more": [
      {
        "title": "Cybersecurity for Beginners: How to Get Started",
        "embedUrl": "https://www.youtube.com/embed/7jSYXvOOD_M",
        "note": "Watch for another clear walkthrough of this module's core ideas; pause and note one example you can explain in your own words."
      },
      {
        "title": "What Is Phishing | The 5 Types of Phishing Scams To Avoid",
        "embedUrl": "https://www.youtube.com/embed/XIe27xh_N0A",
        "note": "Watch for another clear walkthrough of this module's core ideas; pause and note one example you can explain in your own words."
      },
      {
        "title": "Cyber Security: The Essentials Email Safety",
        "embedUrl": "https://www.youtube.com/embed/_F4eeL5tock",
        "note": "Watch for another clear walkthrough of this module's core ideas; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Write a one-page summary of digital evidence concepts in your own words, defining digital evidence, metadata, and forensic image as you use them.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: digital evidence; metadata; forensic image. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Create a table comparing hash value and volatile data: definition, a fictional example, and one way the two can be confused.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: digital evidence; metadata; forensic image. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Invent a brief fictional case and explain how cloud data and preservation request appear in it; do not describe or label any real person.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: digital evidence; metadata; forensic image. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Find a headline, advertisement, or social media claim related to digital evidence concepts and write five sentences on what evidence would be needed to trust it.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: digital evidence; metadata; forensic image. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Make seven flashcards for digital evidence, metadata, forensic image, hash value, volatile data, cloud data, preservation request, each with a definition on one side and a new fictional example on the other.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: digital evidence; metadata; forensic image. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Write a short fictional dialogue in which two professionals discuss digital evidence concepts and correctly use digital evidence and hash value.</p>",
      "solution": "<p><strong>Answer:</strong> A complete response applies this module's ideas accurately: digital evidence; metadata; forensic image. Check your work against the module sections and key terms; the app cannot grade written work, so judge it honestly against those definitions.</p>"
    }
  ],
  "quiz": [
    {
      "q": "In Digital Evidence Concepts, what does “digital evidence” mean?",
      "choices": [
        "data describing other data, such as timestamps or device information",
        "information stored or transmitted in digital form that is relevant to a case",
        "a computed fingerprint of data used to verify it has not changed",
        "information stored on remote servers accessed through networks"
      ],
      "answer": 1,
      "explanation": "Correct: (b). digital evidence means: information stored or transmitted in digital form that is relevant to a case"
    },
    {
      "q": "In Digital Evidence Concepts, what does “metadata” mean?",
      "choices": [
        "a verified copy of digital storage made for analysis",
        "data lost when a device loses power, such as active memory contents",
        "data describing other data, such as timestamps or device information",
        "a request asking a provider to retain data pending legal process"
      ],
      "answer": 2,
      "explanation": "Correct: (c). metadata means: data describing other data, such as timestamps or device information"
    },
    {
      "q": "In Digital Evidence Concepts, what does “forensic image” mean?",
      "choices": [
        "a computed fingerprint of data used to verify it has not changed",
        "information stored on remote servers accessed through networks",
        "information stored or transmitted in digital form that is relevant to a case",
        "a verified copy of digital storage made for analysis"
      ],
      "answer": 3,
      "explanation": "Correct: (d). forensic image means: a verified copy of digital storage made for analysis"
    },
    {
      "q": "In Digital Evidence Concepts, what does “hash value” mean?",
      "choices": [
        "a computed fingerprint of data used to verify it has not changed",
        "data lost when a device loses power, such as active memory contents",
        "a request asking a provider to retain data pending legal process",
        "data describing other data, such as timestamps or device information"
      ],
      "answer": 0,
      "explanation": "Correct: (a). hash value means: a computed fingerprint of data used to verify it has not changed"
    },
    {
      "q": "A fictional professional pauses to apply this idea carefully before acting, then documents the reasoning for later review. Which concept from Digital Evidence Concepts does this best illustrate? (Focus: data lost when a device loses power, such as active memory contents)",
      "choices": [
        "cloud data",
        "preservation request",
        "volatile data",
        "metadata"
      ],
      "answer": 2,
      "explanation": "Correct: (c). This illustrates volatile data: data lost when a device loses power, such as active memory contents"
    },
    {
      "q": "In a fictional case discussion, the instructor points to this idea as the one that best explains the decision described. Which concept from Digital Evidence Concepts does this best illustrate? (Focus: information stored on remote servers accessed through networks)",
      "choices": [
        "preservation request",
        "digital evidence",
        "forensic image",
        "cloud data"
      ],
      "answer": 3,
      "explanation": "Correct: (d). This illustrates cloud data: information stored on remote servers accessed through networks"
    },
    {
      "q": "A fictional supervisor reviews a file and identifies this idea as the key principle the employee used well. Which concept from Digital Evidence Concepts does this best illustrate? (Focus: a request asking a provider to retain data pending legal process)",
      "choices": [
        "preservation request",
        "digital evidence",
        "metadata",
        "hash value"
      ],
      "answer": 0,
      "explanation": "Correct: (a). This illustrates preservation request: a request asking a provider to retain data pending legal process"
    },
    {
      "q": "In a fictional training exercise, students are asked to spot this idea in a short scenario and explain its role. Which concept from Digital Evidence Concepts does this best illustrate? (Focus: information stored or transmitted in digital form that is relevant to a case)",
      "choices": [
        "metadata",
        "digital evidence",
        "forensic image",
        "volatile data"
      ],
      "answer": 1,
      "explanation": "Correct: (b). This illustrates digital evidence: information stored or transmitted in digital form that is relevant to a case"
    }
  ],
  "studyGuide": "<h3>Digital Evidence Concepts — Quick Reference</h3>\n<p><strong>Core ideas:</strong> digital evidence: information stored or transmitted in digital form that is relevant to a case; metadata: data describing other data, such as timestamps or device information; forensic image: a verified copy of digital storage made for analysis; hash value: a computed fingerprint of data used to verify it has not changed; volatile data: data lost when a device loses power, such as active memory contents; cloud data: information stored on remote servers accessed through networks; preservation request: a request asking a provider to retain data pending legal process</p>\n<p><strong>Self-check:</strong> Define and use these key terms accurately: digital evidence, metadata, and forensic image. If you can do that without looking, you have this module.</p>"
};
