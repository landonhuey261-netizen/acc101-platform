// ado103 - Module 1: Advanced Selections: Hair, Edges & Channels
module.exports = {
  "number": 1,
  "slug": "advanced-selections",
  "title": "Advanced Selections: Hair, Edges & Channels",
  "estTime": "3–4 hours",
  "objectives": [
    "Refine hair and fur selections with Select and Mask.",
    "Use channels to build high-contrast selections.",
    "Decontaminate color fringes on cutouts.",
    "Judge edges against new backgrounds.",
    "Preserve fine detail without halos."
  ],
  "sections": [
    {
      "heading": "Why Hair Is Hard",
      "html": "<p>Hair strands are semi-transparent, fine, and color-mixed with backgrounds. Hard selections chop strands or include background halos. Advanced refinement estimates transparency per pixel so strands blend naturally. Success depends on contrast between subject and original background; busy backgrounds limit recovery.</p>\n<p>Work at high resolution from best originals. Upscaled or compressed sources lack strand detail refinement needs. Keep refinement non-destructive through masks so settings remain revisable.</p>"
    },
    {
      "heading": "Select and Mask Workflow",
      "html": "<p>Select Subject gives starting selections; Select and Mask refines them. Refine Edge Brush paints transition areas where hair meets background. Radius controls refinement width; edge detection finds contrast boundaries. Shift Edge contracts or expands to remove fringes.</p>\n<p>View selections on contrasting backgrounds during refinement. Output to layer masks, not destructive cutouts. Decontaminate Colors removes background tint from edge pixels but alters layer data; use on copies when needed.</p>"
    },
    {
      "heading": "Channel Selections",
      "html": "<p>Channels store color information as grayscale. High-contrast channels separate subjects from backgrounds when color selection fails. Duplicate channels, increase contrast with Levels, paint corrections, then load as selections. Channels excel for trees, smoke, and complex edges.</p>\n<p>Channel selections preserve luminance detail selections tools miss. Combine channels with Select and Mask refinement for strongest results. Save channels in masters for revision.</p>"
    },
    {
      "heading": "Edge Judgment",
      "html": "<p>Judge edges against intended new backgrounds, not originals. Dark fringes hide on dark backgrounds but scream on light ones. Toggle backgrounds during refinement. Slight feather matching background sharpness integrates strands.</p>\n<p>Avoid over-refinement smoothing hair into helmets. Preserve strand variation and flyaways selectively. Perfect edges look fake; believable edges retain photographic irregularity.</p>"
    },
    {
      "heading": "Advanced Cutout Practice",
      "html": "<p>Your ADO103 output is a composited, retouched design piece. Advanced cutouts anchor that work.</p>\n<p>Practice on hair subjects against plain backgrounds first, progressing to complex scenes. Layered masks keep every refinement reversible.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Select and Mask",
      "def": "Workspace refining selection edges."
    },
    {
      "term": "Refine Edge Brush",
      "def": "Tool painting transition areas for refinement."
    },
    {
      "term": "Channel",
      "def": "Grayscale color information storage."
    },
    {
      "term": "Decontaminate Colors",
      "def": "Removing background tint from edge pixels."
    },
    {
      "term": "Fringe",
      "def": "Background-colored halo on cutout edges."
    },
    {
      "term": "Radius",
      "def": "Width of edge refinement zone."
    },
    {
      "term": "Shift Edge",
      "def": "Contracting or expanding selection boundary."
    },
    {
      "term": "Alpha",
      "def": "Transparency information in selections."
    },
    {
      "term": "Flyaway",
      "def": "Fine stray hair strand."
    },
    {
      "term": "Edge detection",
      "def": "Automatic contrast boundary finding."
    }
  ],
  "video": {
    "title": "Select Subject in Photoshop - Day 9",
    "embedUrl": "https://www.youtube.com/embed/MplF8QAoMiI",
    "note": "Watch subject selection refined for hair, then repeat on your practice portrait.",
    "more": [
      {
        "title": "How to Create Selections in Photoshop | Day 5",
        "embedUrl": "https://www.youtube.com/embed/Erfx1cqM1Hs",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      },
      {
        "title": "Using Layer Masks in Photoshop - Day 6",
        "embedUrl": "https://www.youtube.com/embed/UUAAj9-Lu0A",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      },
      {
        "title": "How to Use Layers & Masks in Photoshop | Day 3",
        "embedUrl": "https://www.youtube.com/embed/yQsYziKvx9c",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Photoshop with a hair portrait copy. Select Subject, open Select and Mask, refine with Refine Edge Brush. Output to layer mask. Save as composite-advanced.psd. Self-check: strands survive against contrasting background layer.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: mask output; strands preserved; original intact. Toggle backgrounds to judge fringes.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe Photoshop. Adjust Radius and Shift Edge to remove fringe. Self-check: edge tint matches subject, not old background. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: fringe minimized without helmet hair. Record settings on Notes layer.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe Photoshop. Build a channel selection from highest-contrast channel. Load as selection and compare with Select Subject mask. Self-check: channel version preserves finer detail where contrast is strong. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: channel method demonstrated; best mask kept. Save channel in master.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe Photoshop. Place cutout over light and dark backgrounds alternately. Refine until both pass. Export composite-v01.jpg. Self-check: no halo on either background.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: dual-background test passes. The app cannot grade cutouts — background toggles judge.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe Photoshop. Feather mask edge slightly to match background sharpness. Save. Self-check: edge integration believable at fit view.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: sharpness harmonized; flyaways selective. Avoid over-smoothing.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe Photoshop. Back up master with channels and masks. Self-check: backup masks editable. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: backup verified; refinement reversible.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Hair selections fail with hard tools because strands are:",
      "choices": [
        "Fine and semi-transparent, mixing with background",
        "Opaque blocks",
        "Vector paths",
        "Always dark"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Transparency defeats hard edges. (b) is wrong: strands vary. (c) is wrong: photos are raster. (d) is wrong: hair colors vary."
    },
    {
      "q": "Select and Mask output to layer masks preserves:",
      "choices": [
        "Flattening",
        "Print bleed",
        "Revisable refinement without deleting pixels",
        "Licenses"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Masks keep options open. (a) is wrong: layers persist. (b) is wrong: bleed is print setup. (d) is wrong: rights are legal."
    },
    {
      "q": "Channel selections help when:",
      "choices": [
        "Colors match perfectly",
        "A channel offers strong subject-background contrast",
        "Text needs editing",
        "Exports need sizing"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Contrast drives channel masks. (a) is wrong: matching colors hinder separation. (c) is wrong: type is separate. (d) is wrong: sizing is setup."
    },
    {
      "q": "Fringes appear as:",
      "choices": [
        "Sharp text",
        "Layer groups",
        "Histograms",
        "Background-colored halos on edges"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Contaminated edge pixels glow. (a) is wrong: text is separate. (b) is wrong: groups organize. (c) is wrong: histograms graph tones."
    },
    {
      "q": "Judging edges only on original backgrounds misleads because:",
      "choices": [
        "New backgrounds sharpen hair",
        "Masks expire",
        "Originals hide fringes that new backgrounds reveal",
        "Channels vanish"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Contrast reveals contamination. (a) is wrong: backgrounds do not sharpen. (b) is wrong: masks persist. (d) is wrong: channels save."
    },
    {
      "q": "Shift Edge contracting helps by:",
      "choices": [
        "Removing fringe pixels at boundary",
        "Adding background pixels",
        "Increasing resolution",
        "Flattening masks"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Inward shift cuts contamination. (b) is wrong: expansion adds. (c) is wrong: pixels unchanged in count. (d) is wrong: masks persist."
    },
    {
      "q": "Over-refined hair looks fake when it becomes:",
      "choices": [
        "Detailed",
        "Colorful",
        "Layered",
        "Smooth helmet without strand variation"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Irregularity signals photography. (a) is wrong: detail is desired. (b) is wrong: color is separate. (c) is wrong: layers preserve options."
    },
    {
      "q": "Decontaminate Colors should be used carefully because it:",
      "choices": [
        "Deletes masks",
        "Alters edge pixel colors, best on copies",
        "Sets PPI",
        "Licenses images"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Color changes need reversibility. (a) is wrong: masks remain. (c) is wrong: PPI is sizing. (d) is wrong: rights are legal."
    }
  ],
  "studyGuide": "\n<h3>Module 1 — Advanced Selections: Hair, Edges & Channels: Quick Reference</h3>\n<p><strong>Core idea:</strong> Refine transparency-aware edges through masks and channels, judged on new backgrounds.</p>\n<p><strong>Key terms:</strong> Select and Mask · Refine Edge Brush · Channel · Decontaminate Colors · Fringe · Radius · Shift Edge · Alpha.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Output selections to masks.</li>\n<li>Test edges on light and dark grounds.</li>\n<li>Preserve strand irregularity.</li>\n</ul>\n<p><strong>Watch out:</strong> Busy original backgrounds limit hair recovery; start from best sources.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking, then open the Adobe app and repeat the module's hands-on steps on a practice copy. The app cannot grade your creative file — use the assignment checklists to judge it yourself. If you can do both, you have this module.</p>\n"
};
