// cmp114 - Module 6: Accounts, Identity & Access Control
module.exports = {
  "number": 6,
  "slug": "accounts-identity-access",
  "title": "Accounts, Identity & Access Control",
  "estTime": "3–4 hours",
  "objectives": [
    "Explain authentication and authorisation and how they differ.",
    "Describe multi-factor authentication and why it defeats stolen passwords.",
    "Apply least privilege when granting access to cloud resources.",
    "Recognise the danger of shared accounts and standing admin access.",
    "Explain single sign-on and its convenience-versus-risk trade-off."
  ],
  "sections": [
    {
      "heading": "Authentication: Proving Who You Are",
      "html": "<p>Authentication checks identity: something you know (a password), something you have (a phone or key), or something you are (a fingerprint). Passwords alone are weak because they are reused, guessed, and phished. Strong, unique passwords stored in a password manager remain the baseline; everything else in this module builds on that floor.</p>\n<p><strong>Authentication.</strong> Verifying that someone or something is who they claim to be. </p>\n<p><strong>Authorisation.</strong> Deciding what an authenticated identity is allowed to do. </p>\n<p><strong>Multi-factor authentication (MFA).</strong> Requiring two or more different kinds of proof of identity, such as a password plus a phone code. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Know, have, are — the three kinds of proof. A password alone is the weakest floor to stand on.</div></p>\n"
    },
    {
      "heading": "Multi-Factor Authentication",
      "html": "<p>Multi-factor authentication requires two different kinds of proof — typically a password plus a code or approval on your phone. A stolen password then fails on its own, which defeats the commonest account attacks. Turn MFA on for email first: email resets every other password, so whoever holds your email holds the keys to your digital life.</p>\n<p><strong>Least privilege.</strong> Granting only the minimum access needed for a job, for only as long as it is needed. </p>\n<p><strong>Password manager.</strong> Software that stores unique passwords securely so users need remember only one master password. </p>\n<p><strong>Single sign-on (SSO).</strong> Using one set of credentials to access multiple services through a central identity provider. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> MFA makes a stolen password useless by itself. Protect email first — it resets everything else.</div></p>\n"
    },
    {
      "heading": "Authorisation and Least Privilege",
      "html": "<p>Authorisation decides what an authenticated identity may do. Least privilege grants each person and program only the access their job needs, for only as long as they need it. Standing admin access — permanent, broad, unreviewed — turns one stolen account into a total breach. Permissions should be narrow, temporary where possible, and reviewed on a schedule.</p>\n<p><strong>Shared account.</strong> A login used by several people, which destroys accountability for actions taken with it. </p>\n<p><strong>Admin account.</strong> An account with broad permissions to change systems, settings, and other users’ access. </p>\n<p><strong>Access review.</strong> Periodically checking who holds which permissions and removing access no longer needed. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Least privilege: minimum access, minimum time. Broad permanent access is a breach waiting for a password.</div></p>\n"
    },
    {
      "heading": "Shared Accounts and Single Sign-On",
      "html": "<p>Shared accounts destroy accountability: when five people use one login, no log can say who did what, and offboarding means changing a password everyone knows. Single sign-on lets one strong login open many services, reducing password sprawl — but concentrates risk, so the single account needs MFA and a strong password above all. Convenience is fine; untraceable access is not.</p>\n<p><strong>Offboarding.</strong> Removing a departing person’s accounts and access promptly and completely. </p>\n<p><strong>Session.</strong> The period after signing in during which a service treats requests as authenticated. </p>\n<p><strong>Credential.</strong> Proof of identity presented to a system, such as a password, key, or token. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Shared accounts erase accountability. Single sign-on concentrates risk — guard that one account hardest.</div></p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p>You can now separate authentication from authorisation, deploy MFA, and grant least-privilege access. Common mistakes: reusing one password across cloud services, leaving former staff accounts active, and granting admin rights “to save time”. The habits that prevent account disasters are dull and total: unique passwords in a manager, MFA everywhere it is offered, narrow permissions, and prompt removal of access when roles change.</p>\n<p><strong>Phishing-resistant MFA.</strong> MFA methods, such as security keys, that cannot be tricked by fake sign-in pages. </p>\n<p><strong>Role.</strong> A named bundle of permissions assigned to people or programs with the same job needs. </p>\n<p><strong>Audit log.</strong> A record of who did what in a system, used to trace actions and investigate incidents. </p>\n<p><div class=\"callout\"><strong>Key idea:</strong> Unique passwords, MFA everywhere, narrow access, prompt removal. Account security is a routine, not an event.</div></p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Authentication",
      "def": "Verifying that someone or something is who they claim to be."
    },
    {
      "term": "Authorisation",
      "def": "Deciding what an authenticated identity is allowed to do."
    },
    {
      "term": "Multi-factor authentication (MFA)",
      "def": "Requiring two or more different kinds of proof of identity, such as a password plus a phone code."
    },
    {
      "term": "Least privilege",
      "def": "Granting only the minimum access needed for a job, for only as long as it is needed."
    },
    {
      "term": "Password manager",
      "def": "Software that stores unique passwords securely so users need remember only one master password."
    },
    {
      "term": "Single sign-on (SSO)",
      "def": "Using one set of credentials to access multiple services through a central identity provider."
    },
    {
      "term": "Shared account",
      "def": "A login used by several people, which destroys accountability for actions taken with it."
    },
    {
      "term": "Admin account",
      "def": "An account with broad permissions to change systems, settings, and other users’ access."
    },
    {
      "term": "Access review",
      "def": "Periodically checking who holds which permissions and removing access no longer needed."
    },
    {
      "term": "Offboarding",
      "def": "Removing a departing person’s accounts and access promptly and completely."
    },
    {
      "term": "Session",
      "def": "The period after signing in during which a service treats requests as authenticated."
    },
    {
      "term": "Credential",
      "def": "Proof of identity presented to a system, such as a password, key, or token."
    },
    {
      "term": "Phishing-resistant MFA",
      "def": "MFA methods, such as security keys, that cannot be tricked by fake sign-in pages."
    },
    {
      "term": "Role",
      "def": "A named bundle of permissions assigned to people or programs with the same job needs."
    },
    {
      "term": "Audit log",
      "def": "A record of who did what in a system, used to trace actions and investigate incidents."
    }
  ],
  "video": {
    "title": "What is Two-Factor Authentication? (2FA)",
    "embedUrl": "https://www.youtube.com/embed/0mvCeNsTa1g",
    "note": "Two-factor authentication and passkeys explained in plain English. Note why email deserves MFA first.",
    "more": [
      {
        "title": "Passwords, 2FA, and Passkeys Explained (In Plain English)",
        "url": "https://www.youtube.com/watch?v=xSGJQWxeflk"
      },
      {
        "title": "How to Create a Strong Password",
        "url": "https://www.youtube.com/watch?v=aEmF3Iylvr4"
      },
      {
        "title": "What Is Phishing | The 5 Types of Phishing Scams To Avoid",
        "url": "https://www.youtube.com/watch?v=XIe27xh_N0A"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In your own words, explain what “Authentication” means and why it matters in this module. Use one example from the module.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Authentication — Verifying that someone or something is who they claim to be. Step 2: It matters because it supports this objective: Explain authentication and authorisation and how they differ. Step 3: A good answer names the term correctly, explains it in plain words, and gives one real example from the module sections.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Compare “Authorisation” and “Multi-factor authentication (MFA)”. How are they different, and when would you use each one?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Authorisation — Deciding what an authenticated identity is allowed to do. Step 2: Multi-factor authentication (MFA) — Requiring two or more different kinds of proof of identity, such as a password plus a phone code. Step 3: A good answer states both definitions accurately and gives one situation where each one is the right choice.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A team of 6 shares one admin account. After an incident, logs show the admin account deleted data at 14:03. How many people could plausibly have done it, and what two changes fix the accountability problem?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Any of the 6 account holders could have acted — the log cannot distinguish them. Step 2: Fix one: individual accounts for each person, so logs name the actor. Step 3: Fix two: least-privilege roles instead of shared admin, so fewer accounts can delete data at all.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A classmate says they do not understand this module's main idea: “Describe multi-factor authentication and why it defeats stolen passwords.” Explain it to them in three short sentences, in plain words.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Start with the plain idea — Describe multi-factor authentication and why it defeats stolen passwords. Step 2: Give one concrete example from the module sections. Step 3: End with what the classmate should be able to do or spot after learning it. A good answer uses no jargon without explaining it.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Write a short scenario (3–4 sentences) in which someone gets “Single sign-on (SSO)” wrong, and explain what the correct understanding or action would be.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: The scenario shows the mistake clearly. Step 2: The correct view is: Single sign-on (SSO) — Using one set of credentials to access multiple services through a central identity provider. Step 3: The fix follows from that definition and from the module's accuracy and safety rules. A good answer names the mistake, the correct fact, and the correct action.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> What is the single most important accuracy or safety point in this module, and what could go wrong if someone ignores it?</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Name the point — it comes from this module's objectives: Explain single sign-on and its convenience-versus-risk trade-off. Step 2: Explain why it matters in plain words. Step 3: Describe one realistic consequence of ignoring it, and the correct habit instead. A good answer is specific to this module, not a general statement about being careful.</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does the term “Authentication” mean?",
      "choices": [
        "Verifying that someone or something is who they claim to be.",
        "Proof of identity presented to a system, such as a password, key, or token.",
        "An account with broad permissions to change systems, settings, and other users’ access.",
        "Software that stores unique passwords securely so users need remember only one master password."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Authentication means: Verifying that someone or something is who they claim to be. (b) is the definition of Credential, not of Authentication. (c) is the definition of Admin account, not of Authentication. (d) is the definition of Password manager, not of Authentication."
    },
    {
      "q": "Which term means: Software that stores unique passwords securely so users need remember only one master password.",
      "choices": [
        "Single sign-on (SSO)",
        "Offboarding",
        "Password manager",
        "Least privilege"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Password manager is the term for: Software that stores unique passwords securely so users need remember only one master password. (a) Single sign-on (SSO) means Using one set of credentials to access multiple services through a central identity provider. (b) Offboarding means Removing a departing person’s accounts and access promptly and completely. (d) Least privilege means Granting only the minimum access needed for a job, for only as long as it is needed."
    },
    {
      "q": "Which of the following is TRUE about Access review?",
      "choices": [
        "Using one set of credentials to access multiple services through a central identity provider.",
        "Periodically checking who holds which permissions and removing access no longer needed.",
        "A login used by several people, which destroys accountability for actions taken with it.",
        "An account with broad permissions to change systems, settings, and other users’ access."
      ],
      "answer": 1,
      "explanation": "Correct: (b). Access review: Periodically checking who holds which permissions and removing access no longer needed. (a) describes Single sign-on (SSO), not Access review. (c) describes Shared account, not Access review. (d) describes Admin account, not Access review."
    },
    {
      "q": "Which term means: Requiring two or more different kinds of proof of identity, such as a password plus a phone code.",
      "choices": [
        "Single sign-on (SSO)",
        "Authentication",
        "Audit log",
        "Multi-factor authentication (MFA)"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Multi-factor authentication (MFA) is the term for: Requiring two or more different kinds of proof of identity, such as a password plus a phone code. (a) Single sign-on (SSO) means Using one set of credentials to access multiple services through a central identity provider. (b) Authentication means Verifying that someone or something is who they claim to be. (c) Audit log means A record of who did what in a system, used to trace actions and investigate incidents."
    },
    {
      "q": "What does the term “Credential” mean?",
      "choices": [
        "Removing a departing person’s accounts and access promptly and completely.",
        "An account with broad permissions to change systems, settings, and other users’ access.",
        "Proof of identity presented to a system, such as a password, key, or token.",
        "A login used by several people, which destroys accountability for actions taken with it."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Credential means: Proof of identity presented to a system, such as a password, key, or token. (a) is the definition of Offboarding, not of Credential. (b) is the definition of Admin account, not of Credential. (d) is the definition of Shared account, not of Credential."
    },
    {
      "q": "Which of the following is TRUE about Shared account?",
      "choices": [
        "A login used by several people, which destroys accountability for actions taken with it.",
        "The period after signing in during which a service treats requests as authenticated.",
        "Software that stores unique passwords securely so users need remember only one master password.",
        "Deciding what an authenticated identity is allowed to do."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Shared account: A login used by several people, which destroys accountability for actions taken with it. (b) describes Session, not Shared account. (c) describes Password manager, not Shared account. (d) describes Authorisation, not Shared account."
    },
    {
      "q": "An attacker steals a user’s password from a breached website, but the cloud account also requires a phone approval to sign in. What happens?",
      "choices": [
        "The attacker signs in freely",
        "The account is automatically deleted",
        "The password becomes stronger",
        "The stolen password alone fails; MFA blocks the sign-in without the phone"
      ],
      "answer": 3,
      "explanation": "Correct: (d). MFA requires a second factor the attacker does not have. (a) is wrong: the password is only one of two required proofs. (b) is wrong: failed sign-ins do not delete accounts. (c) is wrong: MFA adds a factor; it does not change the password itself."
    },
    {
      "q": "A new hire is given full admin access “to save time setting things up”. Which principle does this violate?",
      "choices": [
        "Authentication",
        "Least privilege — access should be the minimum the job needs",
        "Single sign-on",
        "Uptime"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Broad admin access exceeds the job’s needs and magnifies any mistake or compromise. (a) is wrong: authentication concerns proving identity. (c) is wrong: SSO is about one login for many services. (d) is wrong: uptime measures service reliability."
    }
  ],
  "studyGuide": "\n<h3>Module 6 — Accounts, Identity & Access Control: Quick Reference</h3>\n<p><strong>Core idea:</strong> Explain authentication and authorisation and how they differ.</p>\n<p><strong>Key terms:</strong> Authentication · Authorisation · Multi-factor authentication (MFA) · Least privilege · Password manager · Single sign-on (SSO) · Shared account · Admin account.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Explain authentication and authorisation and how they differ.</li>\n<li>Describe multi-factor authentication and why it defeats stolen passwords.</li>\n<li>Apply least privilege when granting access to cloud resources.</li>\n</ul>\n<p><strong>Watch out:</strong> Protect email with MFA first — whoever holds email can reset every other password.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
