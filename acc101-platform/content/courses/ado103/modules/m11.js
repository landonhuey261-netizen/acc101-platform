// ado103 - Module 11: Print Prep & Color Management
module.exports = {
  "number": 11,
  "slug": "print-color-management",
  "title": "Print Prep & Color Management",
  "estTime": "3–4 hours",
  "objectives": [
    "Soft-proof and correct out-of-gamut colors.",
    "Prepare CMYK-aware print files correctly.",
    "Embed profiles and manage conversions deliberately.",
    "Proof prints and adjust for paper stock.",
    "Deliver print packages printers accept."
  ],
  "sections": [
    {
      "heading": "Color Management Basics",
      "html": "<p>Color management keeps colors predictable across cameras, monitors, and printers through profiles. Working spaces define editing gamuts; output profiles describe devices. Conversions translate colors between spaces with rendering intents governing out-of-gamut handling. Unmanaged color drifts unpredictably.</p>\n<p>Calibrated monitors improve soft-proof reliability. Without calibration, screen judgments mislead. Professional print work invests in calibration and controlled viewing light.</p>"
    },
    {
      "heading": "Soft-Proofing",
      "html": "<p>Soft-proofing simulates printer/paper appearance on screen using output profiles. Gamut warnings flag colors ink cannot reproduce. Adjust flagged colors toward printable alternatives preserving intent. Proof before converting masters; keep RGB masters for future outputs.</p>\n<p>Rendering intents: perceptual preserves relationships for photos, relative colorimetric preserves in-gamut accuracy. Choose per image and printer guidance. Document choices.</p>"
    },
    {
      "heading": "CMYK Conversion",
      "html": "<p>Convert copies for CMYK delivery when printers require it; masters stay RGB layered. Conversion shifts vivid colors; proof converted files, not RGB previews. Rich black and total ink limits follow printer specifications for large solids and shadows.</p>\n<p>Embed output profiles in print PDFs. Missing profiles force printers to guess. Communicate profiles, sizes, bleed, and stock in delivery notes.</p>"
    },
    {
      "heading": "Paper and Proof Prints",
      "html": "<p>Paper stock alters color, contrast, and sharpness. Gloss intensifies, matte softens and lifts blacks. Proof on production stock for critical color. Adjust curves per stock when reprinting across papers.</p>\n<p>Test prints reveal banding, sharpening halos, and shadow blocking screens hide. Approve physical proofs for campaigns. Keep approved proofs as color targets.</p>"
    },
    {
      "heading": "Print Packages",
      "html": "<p>Print packages include production PDFs, fonts embedded or outlined per printer needs, images at resolution, and delivery notes. Preflight every file.</p>\n<p>Printers accept packages that answer questions before they arise.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Color management",
      "def": "Profile-based predictable color across devices."
    },
    {
      "term": "Profile",
      "def": "Data describing device color behavior."
    },
    {
      "term": "Gamut",
      "def": "Reproducible color range."
    },
    {
      "term": "Soft-proof",
      "def": "Screen simulation of print output."
    },
    {
      "term": "Rendering intent",
      "def": "Rule handling out-of-gamut colors."
    },
    {
      "term": "Perceptual",
      "def": "Intent preserving color relationships."
    },
    {
      "term": "Relative colorimetric",
      "def": "Intent preserving in-gamut accuracy."
    },
    {
      "term": "Calibration",
      "def": "Adjusting monitors to known standards."
    },
    {
      "term": "Total ink limit",
      "def": "Maximum ink coverage printer allows."
    },
    {
      "term": "Preflight",
      "def": "Print readiness checks before production."
    }
  ],
  "video": {
    "title": "DPI vs. PPI Explained: Beginner's Guide to Image Resolution in Photoshop",
    "embedUrl": "https://www.youtube.com/embed/Fg1ArP3H6jI",
    "note": "Watch resolution logic, then soft-proof your print file for gamut shifts.",
    "more": [
      {
        "title": "Exporting Images in Photoshop - Day 28",
        "embedUrl": "https://www.youtube.com/embed/8HwUwsHb9Pc",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      },
      {
        "title": "Color Correction in Photoshop - Day 20",
        "embedUrl": "https://www.youtube.com/embed/QE0vOrgDSHY",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      },
      {
        "title": "Levels vs Curves in Photoshop - Day 7",
        "embedUrl": "https://www.youtube.com/embed/iS7ijvctMoA",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Photoshop. Open design master. Soft-proof with printer profile and note gamut warnings. Save proof notes. Self-check: flagged colors identified.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: proofing honest; master remains RGB. Adjust flagged hues toward printable alternatives.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe Photoshop. Convert copy to CMYK per printer spec. Compare proof versus RGB. Self-check: shifts understood and compensated. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: copy converted; master preserved. Never convert sole master destructively.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe Photoshop. Export print PDF with embedded profile and bleed. Preflight fonts/images. Self-check: PDF opens, text sharp, bleed present.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: print-ready package; profiles embedded. Fix preflight failures.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe Photoshop. Print test proof on target stock if available, else export proof PNG. Mark corrections. Self-check: shadow detail and skin judged on proof.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: physical judgment recorded. The app cannot grade print color — proof is evidence.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe Photoshop. Apply corrections, export print-v02.pdf, back up. Self-check: v02 improves proof without harming screen master.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: versions tracked; RGB master intact.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe Photoshop. Write delivery notes: size, bleed, profile, stock. Self-check: printer questions answered. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: notes complete; package professional.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Soft-proofing simulates:",
      "choices": [
        "Printer/paper appearance on screen",
        "File names",
        "Backup status",
        "Font licenses"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Output preview guides corrections. (b) is wrong: names organize. (c) is wrong: backups need file checks. (d) is wrong: rights are legal."
    },
    {
      "q": "Converting sole RGB masters to CMYK destructively harms:",
      "choices": [
        "Print readiness",
        "Bleed",
        "Future screen outputs needing RGB data",
        "Layers"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Copies preserve options. (a) is wrong: copies serve print. (b) is wrong: bleed is setup. (d) is wrong: conversion copies retain layers if saved so."
    },
    {
      "q": "Gamut warnings flag colors that:",
      "choices": [
        "Print perfectly",
        "Ink cannot reproduce requiring adjustment",
        "Are licensed",
        "Need sharpening"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Out-of-gamut hues shift. (a) is wrong: warnings signal problems. (c) is wrong: rights are legal. (d) is wrong: sharpening is detail."
    },
    {
      "q": "Perceptual rendering intent preserves:",
      "choices": [
        "Exact in-gamut values only",
        "File names",
        "Layer order",
        "Overall color relationships for photos"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Relationships survive compression. (a) is wrong: relative colorimetric preserves accuracy. (b) is wrong: names organize. (c) is wrong: layers persist."
    },
    {
      "q": "Uncalibrated monitors mislead print work by:",
      "choices": [
        "Increasing resolution",
        "Licensing profiles",
        "Showing colors inaccurately for proof judgments",
        "Flattening files"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Display error corrupts decisions. (a) is wrong: pixels unchanged. (b) is wrong: rights are legal. (d) is wrong: layers persist."
    },
    {
      "q": "Matte paper versus gloss generally:",
      "choices": [
        "Softens contrast and lifts blacks",
        "Intensifies blacks",
        "Adds bleed",
        "Removes profiles"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Stock alters appearance. (b) is wrong: gloss deepens. (c) is wrong: bleed is setup. (d) is wrong: profiles remain embedded."
    },
    {
      "q": "Embedding output profiles helps printers by:",
      "choices": [
        "Shrinking files",
        "Licensing images",
        "Sharpening text",
        "Defining color interpretation without guessing"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Predictability prevents shifts. (a) is wrong: size is secondary. (b) is wrong: rights are legal. (c) is wrong: sharpening is detail."
    },
    {
      "q": "Test prints reveal:",
      "choices": [
        "Alt text",
        "Banding, halos, shadow blocking screens hide",
        "Layer names",
        "Sync status"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Physical output exposes flaws. (a) is wrong: alt text is digital. (c) is wrong: names organize. (d) is wrong: sync is cloud copying."
    }
  ],
  "studyGuide": "\n<h3>Module 11 — Print Prep & Color Management: Quick Reference</h3>\n<p><strong>Core idea:</strong> Proof with profiles, convert copies, and approve physical prints for critical color.</p>\n<p><strong>Key terms:</strong> Color management · Profile · Gamut · Soft-proof · Rendering intent · Perceptual · Relative colorimetric · Calibration.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>RGB masters, CMYK copies.</li>\n<li>Gamut warnings demand adjustments.</li>\n<li>Proof on production stock.</li>\n</ul>\n<p><strong>Watch out:</strong> Screen approval alone cannot predict ink; proof important work.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking, then open the Adobe app and repeat the module's hands-on steps on a practice copy. The app cannot grade your creative file — use the assignment checklists to judge it yourself. If you can do both, you have this module.</p>\n"
};
