// ado102 - Module 11: Compositing Basics: Combining Photos
module.exports = {
  "number": 11,
  "slug": "compositing-basics",
  "title": "Compositing Basics: Combining Photos",
  "estTime": "3–4 hours",
  "objectives": [
    "Combine photos with matched scale and perspective.",
    "Match light direction, color, and sharpness across elements.",
    "Blend edges with masks for seamless composites.",
    "Add shadows grounding subjects in scenes.",
    "Judge composites for believability."
  ],
  "sections": [
    {
      "heading": "Planning Composites",
      "html": "<p>Compositing combines elements from multiple photos into one scene. Plan light direction, camera angle, and scale before cutting subjects. Mismatched perspectives cannot be fixed by blending alone. Choose source photos shot compatibly whenever possible.</p>\n<p>Place subjects as Smart Objects so scaling stays reversible. Position and size first, blend second, color-match last. Order prevents polishing elements that later move.</p>"
    },
    {
      "heading": "Cutting and Masking",
      "html": "<p>Select subjects, convert selections to masks, refine edges by painting. Hair needs advanced refinement later; smooth subjects suit basic masks. Keep original layers intact beneath masked copies for revision.</p>\n<p>Feather edges slightly to match photo sharpness. Razor edges on soft photos look pasted. Edge quality must match background focus and resolution.</p>"
    },
    {
      "heading": "Matching Light and Color",
      "html": "<p>Match brightness, contrast, and color temperature across elements. Adjustment layers clipped to subjects correct mismatches locally. Compare black and white points: subjects brighter than scene whites look pasted. Harmonize until elements share one lighting logic.</p>\n<p>Add contact shadows where subjects meet surfaces. Shadows ground objects; floating subjects betray composites instantly. Paint shadows on separate Multiply layers with soft masks.</p>"
    },
    {
      "heading": "Perspective and Scale",
      "html": "<p>Scale subjects by scene references: doors, furniture, horizon lines. Eye-level consistency matters: subjects photographed from above clash with eye-level backgrounds. Transform modestly; extreme stretching distorts anatomy.</p>\n<p>Check reflections and shadows direction against scene light. Inconsistent shadows reveal compositing faster than edge flaws. One light logic must govern all elements.</p>"
    },
    {
      "heading": "Believability Checks",
      "html": "<p>View composites at fit size, flipped horizontally, and in grayscale. Flipping exposes composition and lighting errors fresh eyes miss. Grayscale reveals value mismatches color hides. Fix values before hues.</p>\n<p>End with subtle grain or sharpening unification when elements differ in texture. Keep layers separate for client revisions. Believable composites feel photographed, not assembled.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Composite",
      "def": "Image combining elements from multiple photos."
    },
    {
      "term": "Cutout",
      "def": "Subject separated from background."
    },
    {
      "term": "Contact shadow",
      "def": "Dark area where subject meets surface."
    },
    {
      "term": "Perspective match",
      "def": "Aligning camera angles across elements."
    },
    {
      "term": "Color match",
      "def": "Harmonizing hue and temperature across elements."
    },
    {
      "term": "Clipping mask",
      "def": "Layer limiting adjustment to layer below."
    },
    {
      "term": "Edge fringe",
      "def": "Halo from imperfect cutout edges."
    },
    {
      "term": "Scale reference",
      "def": "Known object sizing subjects correctly."
    },
    {
      "term": "Light direction",
      "def": "Consistent illumination angle across scene."
    },
    {
      "term": "Smart Object",
      "def": "Reversible placed element preserving data."
    }
  ],
  "video": {
    "title": "Create a Mockup in Photoshop - Day 26",
    "embedUrl": "https://www.youtube.com/embed/dnAK4VD6f1U",
    "note": "Watch scale and shadow grounding, then composite your subject the same way.",
    "more": [
      {
        "title": "Color Match in Photoshop - Day 25",
        "embedUrl": "https://www.youtube.com/embed/gmlizVPIr1Y",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      },
      {
        "title": "Long Exposure Effect - Adobe Photoshop",
        "embedUrl": "https://www.youtube.com/embed/BXYQf8kxJs8",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      },
      {
        "title": "Cover Art Design - Adobe Photoshop",
        "embedUrl": "https://www.youtube.com/embed/eq1c-m1g9MM",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Photoshop. Place a subject photo as Smart Object over a background photo. Save as composite-working.psd. Self-check: subject scales reversibly.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: Smart Object placed; layers separate. Position before blending.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe Photoshop. Mask the subject from its background. Refine edges by painting mask. Self-check: no obvious fringe at fit view. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: cutout clean; original preserved. Feather to match sharpness.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe Photoshop. Clip Levels adjustment to subject and match scene brightness. Export composite-v01.jpg. Self-check: subject whites align with scene whites.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: values harmonized; export opens. Correct color temperature next.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe Photoshop. Paint contact shadow on Multiply layer beneath subject. Self-check: subject appears grounded, not floating. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: shadow direction matches scene light; softness believable. Adjust opacity.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe Photoshop. Flip canvas horizontally to check errors, then flip back. Note one fix and apply. Self-check: fix improves believability in grayscale too. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: fresh-eye check completed. The app cannot grade composites — flip/grayscale tests judge.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe Photoshop. Back up layered composite. Self-check: elements remain separate in backup. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: backup verified; revisions possible.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Floating subjects betray composites mainly through missing:",
      "choices": [
        "Contact shadows grounding them",
        "Text",
        "Layers",
        "Exports"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Shadows anchor objects. (b) is wrong: text is separate. (c) is wrong: layers exist. (d) is wrong: exports follow approval."
    },
    {
      "q": "Subjects brighter than scene whites look pasted because:",
      "choices": [
        "Resolution differs",
        "Masks fail",
        "Value logic mismatches scene lighting",
        "Fonts differ"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Shared lighting governs believability. (a) is wrong: resolution is secondary. (b) is wrong: masks can be perfect. (d) is wrong: type is separate."
    },
    {
      "q": "Flipping composites horizontally helps by:",
      "choices": [
        "Increasing resolution",
        "Exposing errors fresh eyes miss",
        "Licensing elements",
        "Flattening layers"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Novel view reveals flaws. (a) is wrong: pixels unchanged. (c) is wrong: rights need permission. (d) is wrong: layers persist."
    },
    {
      "q": "Razor cutout edges on soft photos look wrong because edge sharpness:",
      "choices": [
        "Matches background",
        "Increases PPI",
        "Sets profiles",
        "Mismatches background focus"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Sharpness must harmonize. (a) is wrong: mismatch is the problem. (b) is wrong: PPI is sizing. (c) is wrong: profiles are color."
    },
    {
      "q": "Perspective mismatches cannot be fixed by:",
      "choices": [
        "Choosing compatible sources",
        "Scaling modestly",
        "Blending alone without reshooting or transforming",
        "Matching shadows"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Camera angles must agree. (a) is wrong: compatible sources prevent mismatch. (b) is wrong: scaling helps size. (d) is wrong: shadows support believability."
    },
    {
      "q": "Clipped adjustments help composites by:",
      "choices": [
        "Correcting subjects without affecting backgrounds",
        "Flattening elements",
        "Adding text",
        "Setting bleed"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Local correction harmonizes. (b) is wrong: layers persist. (c) is wrong: type is separate. (d) is wrong: bleed is print setup."
    },
    {
      "q": "Grayscale checks reveal:",
      "choices": [
        "Color licenses",
        "Font errors",
        "Backup status",
        "Value mismatches color hides"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Lightness logic becomes visible. (a) is wrong: rights are legal. (b) is wrong: text needs proofing. (c) is wrong: backups need file checks."
    },
    {
      "q": "Smart Object subjects preserve:",
      "choices": [
        "JPEG artifacts",
        "Reversible scaling for repositioning",
        "Print margins",
        "Alt text"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Source data survives transforms. (a) is wrong: artifacts are flaws. (c) is wrong: margins are layout. (d) is wrong: alt text is publishing."
    }
  ],
  "studyGuide": "\n<h3>Module 11 — Compositing Basics: Combining Photos: Quick Reference</h3>\n<p><strong>Core idea:</strong> Match perspective, light, values, and shadows so combined photos share one scene logic.</p>\n<p><strong>Key terms:</strong> Composite · Cutout · Contact shadow · Perspective match · Color match · Clipping mask · Edge fringe · Scale reference.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Position, blend, then color-match.</li>\n<li>Ground subjects with contact shadows.</li>\n<li>Flip and grayscale-check composites.</li>\n</ul>\n<p><strong>Watch out:</strong> Edge blending cannot fix mismatched camera angles; choose compatible sources.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking, then open the Adobe app and repeat the module's hands-on steps on a practice copy. The app cannot grade your creative file — use the assignment checklists to judge it yourself. If you can do both, you have this module.</p>\n"
};
