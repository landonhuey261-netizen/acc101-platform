// cmp114 - Module 2: Cloud Service Models: IaaS, PaaS, SaaS & Deployment Choices
module.exports = {
  "number": 2,
  "slug": "cloud-service-models",
  "title": "Cloud Service Models: IaaS, PaaS, SaaS & Deployment Choices",
  "estTime": "3–4 hours",
  "objectives": [
    "Explain IaaS, PaaS, and SaaS in plain words with an example of each.",
    "Describe who manages what in each service model.",
    "Compare public, private, and hybrid cloud deployments.",
    "Choose a service model for a given job and justify the choice.",
    "Explain the shared-responsibility idea: the provider secures the cloud, you secure your use of it."
  ],
  "sections": [
    {
      "heading": "Three Models, One Question: Who Manages What?",
      "html": "<p>Cloud services come in three main models, and they differ by how much the provider manages for you. IaaS rents raw infrastructure — virtual servers, storage, networking — and you manage everything above it. PaaS rents a platform for building apps, so you bring code and the provider runs the machinery. SaaS rents finished software you simply log into and use. More management by the provider means less control for you, and less work.</p>\n<p><strong>IaaS.</strong> Infrastructure as a Service: renting virtual servers, storage, and networking that you configure and manage. </p>\n<p><strong>PaaS.</strong> Platform as a Service: renting a managed platform for building and running applications without managing servers. </p>\n<p><strong>SaaS.</strong> Software as a Service: finished software used over the internet, fully run by the provider. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> IaaS rents the computer, PaaS rents the workshop, SaaS rents the finished product. Control trades against effort.</div></p>\n"
    },
    {
      "heading": "IaaS: Renting Infrastructure",
      "html": "<p>Infrastructure as a Service gives you virtual machines, storage, and networks on demand. You choose the operating system, install the software, patch it, and secure it. IaaS suits teams that need specific configurations or must run existing systems unchanged. The price of that control is responsibility: an unpatched IaaS server is your unpatched server, however good the provider’s data centre is.</p>\n<p><strong>Public cloud.</strong> Cloud infrastructure owned by a provider and shared among many customers. </p>\n<p><strong>Private cloud.</strong> Cloud infrastructure dedicated to a single organisation, whether on its premises or hosted for it alone. </p>\n<p><strong>Hybrid cloud.</strong> A mix of private and public cloud used together, with data and work split between them. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> With IaaS, the provider guards the building; everything inside your virtual machines is your job.</div></p>\n"
    },
    {
      "heading": "PaaS and SaaS: Less to Manage",
      "html": "<p>Platform as a Service lets developers deploy code without managing servers, operating systems, or scaling machinery. Software as a Service goes furthest: email, documents, and accounting tools that you open in a browser while the provider runs everything. SaaS is where most people meet the cloud daily. In every model, your data, your accounts, and your access settings remain your responsibility.</p>\n<p><strong>Shared responsibility.</strong> The division of duties where the provider secures the cloud platform and the customer secures their data, accounts, and configuration. </p>\n<p><strong>Virtual machine (IaaS).</strong> A software-defined computer rented from a provider, running its own operating system on shared hardware. </p>\n<p><strong>Managed service.</strong> A service where the provider operates and maintains the underlying system for the customer. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> PaaS: bring code. SaaS: bring only yourself. In both, your data and accounts stay your responsibility.</div></p>\n"
    },
    {
      "heading": "Public, Private, and Hybrid",
      "html": "<p>Deployment describes whose cloud it is. Public cloud is the provider’s shared infrastructure, open to any customer. Private cloud is infrastructure dedicated to one organisation, on its premises or hosted for it alone. Hybrid mixes the two — sensitive data stays private while public capacity absorbs peaks. The choice turns on regulation, cost, and how much control the organisation must keep.</p>\n<p><strong>Deployment model.</strong> How cloud infrastructure is owned and shared: public, private, or hybrid. </p>\n<p><strong>Service model.</strong> How much of the stack the provider manages: IaaS, PaaS, or SaaS. </p>\n<p><strong>Runtime.</strong> The software environment that executes application code, managed by the provider in PaaS. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Public for reach and price, private for control, hybrid for both. Regulation often decides.</div></p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p>You can now place any cloud service into IaaS, PaaS, or SaaS and say who manages what. The common mistake is assuming “cloud” means the provider secures everything: the shared-responsibility model always leaves your data, accounts, and configuration with you. When choosing a model, ask what you must control, what you would rather not maintain, and what the rules require — in that order.</p>\n<p><strong>Subscription.</strong> A recurring payment for continued access to a service, the usual SaaS billing model. </p>\n<p><strong>Vendor lock-in.</strong> Dependence on one provider’s tools and formats that makes switching providers difficult. </p>\n<p><strong>Scaling.</strong> Increasing or decreasing capacity to match demand, handled automatically in many PaaS and SaaS offerings. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> The provider secures the cloud; you secure your use of it. That line never changes, whatever the model.</div></p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "IaaS",
      "def": "Infrastructure as a Service: renting virtual servers, storage, and networking that you configure and manage."
    },
    {
      "term": "PaaS",
      "def": "Platform as a Service: renting a managed platform for building and running applications without managing servers."
    },
    {
      "term": "SaaS",
      "def": "Software as a Service: finished software used over the internet, fully run by the provider."
    },
    {
      "term": "Public cloud",
      "def": "Cloud infrastructure owned by a provider and shared among many customers."
    },
    {
      "term": "Private cloud",
      "def": "Cloud infrastructure dedicated to a single organisation, whether on its premises or hosted for it alone."
    },
    {
      "term": "Hybrid cloud",
      "def": "A mix of private and public cloud used together, with data and work split between them."
    },
    {
      "term": "Shared responsibility",
      "def": "The division of duties where the provider secures the cloud platform and the customer secures their data, accounts, and configuration."
    },
    {
      "term": "Virtual machine (IaaS)",
      "def": "A software-defined computer rented from a provider, running its own operating system on shared hardware."
    },
    {
      "term": "Managed service",
      "def": "A service where the provider operates and maintains the underlying system for the customer."
    },
    {
      "term": "Deployment model",
      "def": "How cloud infrastructure is owned and shared: public, private, or hybrid."
    },
    {
      "term": "Service model",
      "def": "How much of the stack the provider manages: IaaS, PaaS, or SaaS."
    },
    {
      "term": "Runtime",
      "def": "The software environment that executes application code, managed by the provider in PaaS."
    },
    {
      "term": "Subscription",
      "def": "A recurring payment for continued access to a service, the usual SaaS billing model."
    },
    {
      "term": "Vendor lock-in",
      "def": "Dependence on one provider’s tools and formats that makes switching providers difficult."
    },
    {
      "term": "Scaling",
      "def": "Increasing or decreasing capacity to match demand, handled automatically in many PaaS and SaaS offerings."
    }
  ],
  "video": {
    "title": "Cloud Computing Services Models - IaaS PaaS SaaS Explained",
    "embedUrl": "https://www.youtube.com/embed/36zducUX16w",
    "note": "IaaS, PaaS, and SaaS compared side by side. Pause at the who-manages-what table and test yourself on each row.",
    "more": [
      {
        "title": "IaaS vs PaaS vs SaaS: Who Controls What?",
        "url": "https://www.youtube.com/watch?v=IXG8cNr9AA8"
      },
      {
        "title": "Cloud Computing In 6 Minutes | What Is Cloud Computing? | Cloud Computing Explained | Simplilearn",
        "url": "https://www.youtube.com/watch?v=M988_fsOSWo"
      },
      {
        "title": "Cloud Computing For Beginners | What is Cloud Computing | Cloud Computing Explained | Simplilearn",
        "url": "https://www.youtube.com/watch?v=RWgW-CgdIk0"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In your own words, explain what “IaaS” means and why it matters in this module. Use one example from the module.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: IaaS — Infrastructure as a Service: renting virtual servers, storage, and networking that you configure and manage. Step 2: It matters because it supports this objective: Explain IaaS, PaaS, and SaaS in plain words with an example of each. Step 3: A good answer names the term correctly, explains it in plain words, and gives one real example from the module sections.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Compare “PaaS” and “SaaS”. How are they different, and when would you use each one?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: PaaS — Platform as a Service: renting a managed platform for building and running applications without managing servers. Step 2: SaaS — Software as a Service: finished software used over the internet, fully run by the provider. Step 3: A good answer states both definitions accurately and gives one situation where each one is the right choice.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A team can run its app on IaaS at 40 per month plus 3 hours of staff time monthly at 25 per hour, or on PaaS at 70 per month with half an hour of staff time. Which costs less per month in total?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: IaaS total = 40 + (3 × 25) = 40 + 75 = 115. Step 2: PaaS total = 70 + (0.5 × 25) = 70 + 12.50 = 82.50. Step 3: PaaS costs less overall once staff time is counted, even though its sticker price is higher.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A classmate says they do not understand this module's main idea: “Describe who manages what in each service model.” Explain it to them in three short sentences, in plain words.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Start with the plain idea — Describe who manages what in each service model. Step 2: Give one concrete example from the module sections. Step 3: End with what the classmate should be able to do or spot after learning it. A good answer uses no jargon without explaining it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Write a short scenario (3–4 sentences) in which someone gets “Hybrid cloud” wrong, and explain what the correct understanding or action would be.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: The scenario shows the mistake clearly. Step 2: The correct view is: Hybrid cloud — A mix of private and public cloud used together, with data and work split between them. Step 3: The fix follows from that definition and from the module's accuracy and safety rules. A good answer names the mistake, the correct fact, and the correct action.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> What is the single most important accuracy or safety point in this module, and what could go wrong if someone ignores it?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Name the point — it comes from this module's objectives: Explain the shared-responsibility idea: the provider secures the cloud, you secure your use of it. Step 2: Explain why it matters in plain words. Step 3: Describe one realistic consequence of ignoring it, and the correct habit instead. A good answer is specific to this module, not a general statement about being careful.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does the term “IaaS” mean?",
      "choices": [
        "Infrastructure as a Service: renting virtual servers, storage, and networking that you configure and manage.",
        "The software environment that executes application code, managed by the provider in PaaS.",
        "Cloud infrastructure owned by a provider and shared among many customers.",
        "Dependence on one provider’s tools and formats that makes switching providers difficult."
      ],
      "answer": 0,
      "explanation": "Correct: (a). IaaS means: Infrastructure as a Service: renting virtual servers, storage, and networking that you configure and manage. (b) is the definition of Runtime, not of IaaS. (c) is the definition of Public cloud, not of IaaS. (d) is the definition of Vendor lock-in, not of IaaS."
    },
    {
      "q": "Which term means: Cloud infrastructure dedicated to a single organisation, whether on its premises or hosted for it alone.",
      "choices": [
        "Managed service",
        "Scaling",
        "Private cloud",
        "Hybrid cloud"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Private cloud is the term for: Cloud infrastructure dedicated to a single organisation, whether on its premises or hosted for it alone. (a) Managed service means A service where the provider operates and maintains the underlying system for the customer. (b) Scaling means Increasing or decreasing capacity to match demand, handled automatically in many PaaS and SaaS offerings. (d) Hybrid cloud means A mix of private and public cloud used together, with data and work split between them."
    },
    {
      "q": "Which of the following is TRUE about Managed service?",
      "choices": [
        "The software environment that executes application code, managed by the provider in PaaS.",
        "A service where the provider operates and maintains the underlying system for the customer.",
        "Increasing or decreasing capacity to match demand, handled automatically in many PaaS and SaaS offerings.",
        "How cloud infrastructure is owned and shared: public, private, or hybrid."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Managed service: A service where the provider operates and maintains the underlying system for the customer. (a) describes Runtime, not Managed service. (c) describes Scaling, not Managed service. (d) describes Deployment model, not Managed service."
    },
    {
      "q": "Which term means: Software as a Service: finished software used over the internet, fully run by the provider.",
      "choices": [
        "Service model",
        "IaaS",
        "Managed service",
        "SaaS"
      ],
      "answer": 3,
      "explanation": "Correct: (d). SaaS is the term for: Software as a Service: finished software used over the internet, fully run by the provider. (a) Service model means How much of the stack the provider manages: IaaS, PaaS, or SaaS. (b) IaaS means Infrastructure as a Service: renting virtual servers, storage, and networking that you configure and manage. (c) Managed service means A service where the provider operates and maintains the underlying system for the customer."
    },
    {
      "q": "What does the term “Runtime” mean?",
      "choices": [
        "How much of the stack the provider manages: IaaS, PaaS, or SaaS.",
        "Increasing or decreasing capacity to match demand, handled automatically in many PaaS and SaaS offerings.",
        "The software environment that executes application code, managed by the provider in PaaS.",
        "A service where the provider operates and maintains the underlying system for the customer."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Runtime means: The software environment that executes application code, managed by the provider in PaaS. (a) is the definition of Service model, not of Runtime. (b) is the definition of Scaling, not of Runtime. (d) is the definition of Managed service, not of Runtime."
    },
    {
      "q": "Which of the following is TRUE about Shared responsibility?",
      "choices": [
        "The division of duties where the provider secures the cloud platform and the customer secures their data, accounts, and configuration.",
        "Infrastructure as a Service: renting virtual servers, storage, and networking that you configure and manage.",
        "How much of the stack the provider manages: IaaS, PaaS, or SaaS.",
        "A mix of private and public cloud used together, with data and work split between them."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Shared responsibility: The division of duties where the provider secures the cloud platform and the customer secures their data, accounts, and configuration. (b) describes IaaS, not Shared responsibility. (c) describes Service model, not Shared responsibility. (d) describes Hybrid cloud, not Shared responsibility."
    },
    {
      "q": "A small business wants email and documents without running any servers. Which model fits best?",
      "choices": [
        "IaaS, with self-managed mail servers",
        "Private cloud in the office",
        "PaaS, deploying custom code",
        "SaaS — finished software the provider runs"
      ],
      "answer": 3,
      "explanation": "Correct: (d). SaaS provides finished email and document tools with no servers to run. (a) is wrong: IaaS means managing servers themselves. (b) is wrong: a private cloud adds hardware chores the business wants to avoid. (c) is wrong: PaaS is for building apps, not for ready-made email."
    },
    {
      "q": "A company’s IaaS server is breached through an unpatched operating system. Under shared responsibility, whose failure is this?",
      "choices": [
        "The provider’s — they run the cloud",
        "The customer’s — in IaaS the operating system and its patching belong to the customer",
        "Nobody’s — breaches are unavoidable",
        "The internet provider’s"
      ],
      "answer": 1,
      "explanation": "Correct: (b). In IaaS the customer manages the operating system, including patches. (a) is wrong: the provider secures the infrastructure, not the customer’s OS. (c) is wrong: patching is a basic, expected defence. (d) is wrong: the connection provider does not patch customer systems."
    }
  ],
  "studyGuide": "\n<h3>Module 2 — Cloud Service Models: IaaS, PaaS, SaaS & Deployment Choices: Quick Reference</h3>\n<p><strong>Core idea:</strong> Explain IaaS, PaaS, and SaaS in plain words with an example of each.</p>\n<p><strong>Key terms:</strong> IaaS · PaaS · SaaS · Public cloud · Private cloud · Hybrid cloud · Shared responsibility · Virtual machine (IaaS).</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Explain IaaS, PaaS, and SaaS in plain words with an example of each.</li>\n<li>Describe who manages what in each service model.</li>\n<li>Compare public, private, and hybrid cloud deployments.</li>\n</ul>\n<p><strong>Watch out:</strong> “Cloud” never means the provider secures everything — your data and accounts are always yours to protect.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
