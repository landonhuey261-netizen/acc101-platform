// ado114 - Module 8: Fill & Sign: Fill Forms, E-signatures & Digital IDs
module.exports = {
  "number": 8,
  "slug": "fill-and-sign",
  "title": "Fill & Sign: Fill Forms, E-signatures & Digital IDs",
  "estTime": "3–4 hours",
  "objectives": [
    "Fill a PDF form completely and check required fields.",
    "Sign with Fill & Sign using typed, drawn, or image signatures.",
    "Explain the difference between an e-signature image and a digital ID signature.",
    "Send a document for signature and track its status.",
    "Verify a signed document has not been changed after signing."
  ],
  "sections": [
    {
      "heading": "Filling Forms Like a User",
      "html": "<p>Fill & Sign lets anyone complete a PDF form in free Reader: click a field, type, and move on with Tab. Test your own form this way before sending it, because field order and missing required marks are invisible until someone fills it.</p>\n<p>Save a filled copy so the blank master stays blank.</p>\n"
    },
    {
      "heading": "E-signatures Are Agreements",
      "html": "<p>An e-signature is an electronic mark of agreement: a typed name, a drawn scrawl, or a signature image placed on the document. It shows intent, and services such as Adobe's signature tools add an audit trail of who signed and when.</p>\n<p>The image alone proves little; the record around it carries the weight.</p>\n<p><div class=\"callout\"><strong>Key idea:</strong> An e-signature shows intent; its audit record carries the weight.</div></p>\n"
    },
    {
      "heading": "Digital ID Signatures Prove More",
      "html": "<p>A digital ID signature uses a certificate tied to your identity, and Acrobat can verify that the document has not changed since signing. If someone edits the file afterward, the signature shows the document was modified.</p>\n<p>Use digital IDs where tamper evidence matters, such as contracts and official records.</p>\n"
    },
    {
      "heading": "Sending and Verifying",
      "html": "<p>Sending a document for signature tracks each signer and returns a completed copy with its audit record. When you receive a signed PDF, open the signature panel and check validity before acting on it.</p>\n<p>A signature that reports changes after signing is a stop sign, not a detail.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong><ul><li>Test forms by filling them in Reader before sending.</li><li>An e-signature shows intent; its audit record carries the weight.</li><li>Digital ID signatures reveal later changes to the document.</li><li>Check signature validity before acting on a signed PDF.</li></ul></p>\n<p><strong>Common mistake:</strong> Paste a signature image and call it tamper-proof.</p>\n<p><strong>Common mistake:</strong> Sign the blank master instead of a copy.</p>\n<p><strong>Common mistake:</strong> Ignore a signature panel warning about changes.</p>\n<p><strong>Ready check:</strong> Open Adobe Acrobat Reader and Adobe Acrobat Pro, finish the signed sample agreement, export agreement-signed.pdf, and judge it against this module's rubric. This app cannot grade your file, so your honest check is the grade that matters.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Fill & Sign",
      "def": "The Acrobat tool for filling forms and placing signatures in Reader and Pro."
    },
    {
      "term": "E-signature",
      "def": "An electronic mark of agreement such as a typed or drawn signature."
    },
    {
      "term": "Digital ID",
      "def": "A certificate tied to a person's identity for signing documents."
    },
    {
      "term": "Certificate",
      "def": "Digital credentials that bind an identity to a signing key."
    },
    {
      "term": "Audit trail",
      "def": "The record of who signed, when, and from where."
    },
    {
      "term": "Signature panel",
      "def": "The Acrobat panel that reports signature validity and changes."
    },
    {
      "term": "Tamper evidence",
      "def": "Proof that a document was or was not changed after signing."
    },
    {
      "term": "Send for signature",
      "def": "Sending a document through a service that tracks signing."
    },
    {
      "term": "Required field",
      "def": "A field that must be answered before submission."
    },
    {
      "term": "Master copy",
      "def": "The blank original kept unchanged while copies are filled."
    },
    {
      "term": "Validity",
      "def": "Whether a signature checks out as genuine and unchanged."
    },
    {
      "term": "Intent",
      "def": "The signer's demonstrated purpose to agree, shown by the signing act."
    }
  ],
  "video": {
    "title": "🔒How to Create a Digital Certificate Signature in Adobe Acrobat Pro📄",
    "embedUrl": "https://www.youtube.com/embed/NaSN5wMN7X4",
    "note": "Watch the digital certificate signature tutorial, then compare it with a simple Fill & Sign signature.",
    "more": [
      {
        "title": "How to create, edit, share and sign PDFs on mobile with Acrobat Reader",
        "url": "https://www.youtube.com/watch?v=ZMMXlroEluE"
      },
      {
        "title": "Acrobat Pro DC Tutorial",
        "url": "https://www.youtube.com/watch?v=77GKGa-I-FY"
      },
      {
        "title": "How to Use Adobe Acrobat in 2025 – Edit PDFs, Use AI Assistant, and More!",
        "url": "https://www.youtube.com/watch?v=sd7FIwMiP-4"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Acrobat Reader and Adobe Acrobat Pro. Open your fillable form in Acrobat Reader and fill it as a test user would. Save your work and note the file name you used. Self-check rubric: fill a pdf form completely and check required fields; sign with fill & sign using typed, drawn, or image signatures; explain the difference between an e-signature image and a digital id signature; send a document for signature and track its status; verify a signed document has not been changed after signing.</p>",
      "solution": "<p><strong>Expected result:</strong> The app is open with a correctly named starting file for the signed sample agreement. <strong>Self-check:</strong> Fill a PDF form completely and check required fields. This app cannot grade your file; judge it against the rubric honestly.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> In Adobe Acrobat Reader and Adobe Acrobat Pro, fill the form, add a signature with Fill & Sign, and save a signed copy. Keep the original recoverable (layers, a master copy, or unedited code) while you work. Self-check rubric: fill a pdf form completely and check required fields; sign with fill & sign using typed, drawn, or image signatures; explain the difference between an e-signature image and a digital id signature; send a document for signature and track its status; verify a signed document has not been changed after signing.</p>",
      "solution": "<p><strong>Expected result:</strong> Test forms by filling them in Reader before sending. <strong>Self-check:</strong> Sign with Fill & Sign using typed, drawn, or image signatures. Compare your file against this point before moving on.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> In Adobe Acrobat Reader and Adobe Acrobat Pro, create a digital ID signature field and compare the two signature types. Self-check rubric: fill a pdf form completely and check required fields; sign with fill & sign using typed, drawn, or image signatures; explain the difference between an e-signature image and a digital id signature; send a document for signature and track its status; verify a signed document has not been changed after signing.</p>",
      "solution": "<p><strong>Expected result:</strong> Digital ID signatures reveal later changes to the document. <strong>Self-check:</strong> Explain the difference between an e-signature image and a digital ID signature. Fix the weakest rubric point now, while the file is open.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> In Adobe Acrobat Reader and Adobe Acrobat Pro, run the safety, rights, or accessibility pass for this module: Stop and verify with the signer through a separate channel before relying on the document. Apply that call to your signed sample agreement and note what you changed. Self-check rubric: fill a pdf form completely and check required fields; sign with fill & sign using typed, drawn, or image signatures; explain the difference between an e-signature image and a digital id signature; send a document for signature and track its status; verify a signed document has not been changed after signing.</p>",
      "solution": "<p><strong>Expected result:</strong> A changed-after-signing warning means the file you hold is not the file that was signed. Verify before trusting it. <strong>Self-check:</strong> Send a document for signature and track its status. A file that fails this pass is not finished, however good it looks.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Export or save your finished work as agreement-signed.pdf from Adobe Acrobat Reader and Adobe Acrobat Pro. Open or preview the exported file outside the editing view (in a browser, viewer, or player as fits) and confirm it matches your work. Self-check rubric: fill a pdf form completely and check required fields; sign with fill & sign using typed, drawn, or image signatures; explain the difference between an e-signature image and a digital id signature; send a document for signature and track its status; verify a signed document has not been changed after signing.</p>",
      "solution": "<p><strong>Expected result:</strong> agreement-signed.pdf exists, opens correctly, and shows the finished signed sample agreement. <strong>Self-check:</strong> Verify a signed document has not been changed after signing. An export is proven by opening the exported file itself.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Grade your own agreement-signed.pdf against the rubric point by point. Fix the single weakest point in Adobe Acrobat Reader and Adobe Acrobat Pro, re-export, and write three sentences naming what you fixed and what you would improve next time. Self-check rubric: fill a pdf form completely and check required fields; sign with fill & sign using typed, drawn, or image signatures; explain the difference between an e-signature image and a digital id signature; send a document for signature and track its status; verify a signed document has not been changed after signing.</p>",
      "solution": "<p><strong>Expected result:</strong> A re-exported agreement-signed.pdf with the weakest rubric point fixed, plus an honest three-sentence reflection. <strong>Self-check:</strong> Check signature validity before acting on a signed PDF. This app cannot grade creative files; your rubric judgment is the real assessment.</p>"
    }
  ],
  "quiz": [
    {
      "q": "While building your signed sample agreement, you meet the term “Fill & Sign”. What does it mean?",
      "choices": [
        "The Acrobat tool for filling forms and placing signatures in Reader and Pro.",
        "An electronic mark of agreement such as a typed or drawn signature.",
        "A certificate tied to a person's identity for signing documents.",
        "Digital credentials that bind an identity to a signing key."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Fill & Sign means: The Acrobat tool for filling forms and placing signatures in Reader and Pro. The other choices are the definitions of E-signature, Digital ID, Certificate, not of Fill & Sign."
    },
    {
      "q": "Which term means: Digital credentials that bind an identity to a signing key.",
      "choices": [
        "Audit trail",
        "Certificate",
        "Signature panel",
        "Tamper evidence"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Certificate is the term for: Digital credentials that bind an identity to a signing key. The other choices name different ideas from this module."
    },
    {
      "q": "In Adobe Acrobat Reader and Adobe Acrobat Pro, what does “Signature panel” mean?",
      "choices": [
        "Proof that a document was or was not changed after signing.",
        "Sending a document through a service that tracks signing.",
        "The Acrobat panel that reports signature validity and changes.",
        "A field that must be answered before submission."
      ],
      "answer": 2,
      "explanation": "Correct: (c). Signature panel means: The Acrobat panel that reports signature validity and changes. The other choices are the definitions of Tamper evidence, Send for signature, Required field, not of Signature panel."
    },
    {
      "q": "Which of the following is TRUE about Required field in your signed sample agreement?",
      "choices": [
        "The blank original kept unchanged while copies are filled.",
        "Whether a signature checks out as genuine and unchanged.",
        "The signer's demonstrated purpose to agree, shown by the signing act.",
        "A field that must be answered before submission."
      ],
      "answer": 3,
      "explanation": "Correct: (d). Required field: A field that must be answered before submission. The other choices describe Master copy, Validity, Intent."
    },
    {
      "q": "During your signed sample agreement, you reach the step about e-signatures are agreements. Which action is correct?",
      "choices": [
        "Paste a signature image and call it tamper-proof.",
        "An e-signature shows intent; its audit record carries the weight.",
        "Sign the blank master instead of a copy.",
        "Ignore a signature panel warning about changes."
      ],
      "answer": 1,
      "explanation": "Correct: (b). An e-signature shows intent; its audit record carries the weight. Each other choice repeats a common mistake from this module's recap."
    },
    {
      "q": "A signed PDF reports that the document changed after signing. What is the safe call?",
      "choices": [
        "Act on it because the signature looks right.",
        "Re-sign it yourself to clear the warning.",
        "Stop and verify with the signer through a separate channel before relying on the document.",
        "Print it so the warning disappears."
      ],
      "answer": 2,
      "explanation": "Correct: (c). A changed-after-signing warning means the file you hold is not the file that was signed. Verify before trusting it. The other choices put convenience ahead of safety, rights, or accessibility."
    },
    {
      "q": "Which term means: Whether a signature checks out as genuine and unchanged.",
      "choices": [
        "Intent",
        "Fill & Sign",
        "E-signature",
        "Validity"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Validity is the term for: Whether a signature checks out as genuine and unchanged. The other choices name different ideas from this module."
    },
    {
      "q": "Before exporting your agreement-signed.pdf for the signed sample agreement, which final habit does this module require?",
      "choices": [
        "Check signature validity before acting on a signed PDF.",
        "Paste a signature image and call it tamper-proof.",
        "Sign the blank master instead of a copy.",
        "Ignore a signature panel warning about changes."
      ],
      "answer": 0,
      "explanation": "Correct: (a). Check signature validity before acting on a signed PDF. Each other choice repeats a common mistake from this module's recap."
    }
  ],
  "studyGuide": "\n<h3>Module 8 — Fill & Sign: Fill Forms, E-signatures & Digital IDs: Quick Reference</h3>\n<p><strong>Core idea:</strong> Fill a PDF form completely and check required fields.</p>\n<p><strong>Key terms:</strong> Fill & Sign · E-signature · Digital ID · Certificate · Audit trail · Signature panel · Tamper evidence · Send for signature.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Test forms by filling them in Reader before sending.</li>\n<li>An e-signature shows intent; its audit record carries the weight.</li>\n<li>Digital ID signatures reveal later changes to the document.</li>\n<li>Check signature validity before acting on a signed PDF.</li>\n</ul>\n<p><strong>Hands-on:</strong> Open Adobe Acrobat Reader and Adobe Acrobat Pro, finish the signed sample agreement, and export agreement-signed.pdf. This app cannot grade your file, so judge it against the assignment rubric.</p>\n<p><strong>Watch out:</strong> Paste a signature image and call it tamper-proof.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking. If you can, you have this module.</p>\n"
};
