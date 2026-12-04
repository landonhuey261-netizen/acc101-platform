// ado103 - Module 6: Compositing: Light, Shadow & Perspective Match
module.exports = {
  "number": 6,
  "slug": "compositing-light-shadow",
  "title": "Compositing: Light, Shadow & Perspective Match",
  "estTime": "3–4 hours",
  "objectives": [
    "Match light direction and quality across composite elements.",
    "Build believable shadows: contact, cast, and ambient occlusion.",
    "Align perspective, scale, and eye level correctly.",
    "Harmonize color, grain, and sharpness across sources.",
    "Deliver seamless composite design pieces."
  ],
  "sections": [
    {
      "heading": "One Light Logic",
      "html": "<p>Every composite element must obey one light logic: direction, hardness, color temperature. Shadows fall consistently away from light sources. Highlights appear on light-facing planes. Elements lit from opposite sides cannot coexist believably without relighting work.</p>\n<p>Analyze source photos for light clues: shadow direction, highlight placement, catchlights. Choose backgrounds matching subject lighting whenever possible. Relighting through dodge/burn helps modest mismatches only.</p>"
    },
    {
      "heading": "Shadow Types",
      "html": "<p>Contact shadows darken where subjects meet surfaces, grounding them. Cast shadows stretch away from light with softness increasing by distance. Ambient occlusion darkens crevices and corners where light rarely reaches. Missing any type floats subjects or flattens scenes.</p>\n<p>Paint shadows on Multiply layers with masks shaped by scene geometry. Shadow color is rarely pure black; sample ambient scene color darkened. Softness must match light source size: hard sun, soft window.</p>"
    },
    {
      "heading": "Perspective Discipline",
      "html": "<p>Eye level (horizon) must align across elements. Subjects photographed looking down cannot stand in eye-level scenes without distortion. Scale by known references and vanishing geometry. Transform tools adjust modest errors; major mismatches need different sources.</p>\n<p>Check verticals, floor lines, and subject eye lines against scene horizon. Perspective errors survive perfect blending because geometry itself disagrees.</p>"
    },
    {
      "heading": "Harmonizing Sources",
      "html": "<p>Match black points, white points, saturation, grain, and sharpness across elements. Adjustment layers clipped per element harmonize values. Unified grain or slight blur over composites masks source differences. Color temperature must share scene logic.</p>\n<p>Judge harmonization in grayscale for values, then color for temperature. Fix values first. Believability emerges from shared photographic properties, not edge perfection alone.</p>"
    },
    {
      "heading": "Seamless Delivery",
      "html": "<p>Final composites need edge cleanup, shadow refinement, and output sharpening unified across elements. Keep layers separate for revisions.</p>\n<p>Your design piece integrates cutouts, grading, and retouching into one photographic illusion.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Light direction",
      "def": "Angle illumination travels in scene."
    },
    {
      "term": "Contact shadow",
      "def": "Dark grounding where subject meets surface."
    },
    {
      "term": "Cast shadow",
      "def": "Shadow projected away from light."
    },
    {
      "term": "Ambient occlusion",
      "def": "Darkening in crevices receiving little light."
    },
    {
      "term": "Eye level",
      "def": "Horizon height governing perspective."
    },
    {
      "term": "Horizon line",
      "def": "Eye-level line in scene geometry."
    },
    {
      "term": "Grain matching",
      "def": "Harmonizing texture across sources."
    },
    {
      "term": "Black point",
      "def": "Darkest value anchoring tonal range."
    },
    {
      "term": "Relighting",
      "def": "Adjusting element light to match scene."
    },
    {
      "term": "Vanishing point",
      "def": "Point where parallel lines converge."
    }
  ],
  "video": {
    "title": "Color Match in Photoshop - Day 25",
    "embedUrl": "https://www.youtube.com/embed/gmlizVPIr1Y",
    "note": "Watch color and light matching unify elements, then harmonize your composite.",
    "more": [
      {
        "title": "Create a Mockup in Photoshop - Day 26",
        "embedUrl": "https://www.youtube.com/embed/dnAK4VD6f1U",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      },
      {
        "title": "Long Exposure Effect - Adobe Photoshop",
        "embedUrl": "https://www.youtube.com/embed/BXYQf8kxJs8",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      },
      {
        "title": "Dodge & Burn in Photoshop - Day 19",
        "embedUrl": "https://www.youtube.com/embed/A8gwBWmvius",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and repeat each step in your own file."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Open Adobe Photoshop. Open composite master. Analyze light direction in subject and background; note arrows on Notes layer. Self-check: shadow directions agree or relight plan exists. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: light logic documented; mismatches addressed. Choose compatible sources if opposed.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Open Adobe Photoshop. Paint contact shadow on Multiply layer grounding subject. Self-check: subject weight feels planted. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: contact shadow present and softness matches light. Sample ambient color.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Open Adobe Photoshop. Add cast shadow stretching away from light with distance softening. Export composite-v03.jpg. Self-check: shadow direction matches scene shadows.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: cast logic consistent. The app cannot grade composites — shadow direction test judges.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Open Adobe Photoshop. Align subject scale/eye level to horizon references. Self-check: subject eyes sit plausibly versus scene horizon. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: perspective harmonized; transforms modest. Replace sources if geometry fights.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Open Adobe Photoshop. Clip Curves to subject matching black/white points and temperature. Self-check: grayscale values unify before color judgment. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: values matched first; color follows. Add unified grain if textures clash.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Open Adobe Photoshop. Back up layered composite. Self-check: shadows and adjustments separate in backup. Save the working file and export a copy before self-checking.</p>",
      "solution": "<p><strong>Answer:</strong> Rubric: backup verified; revisions possible.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Opposite light directions across elements cause:",
      "choices": [
        "Unbelievable composites despite clean edges",
        "Seamless blends",
        "Higher resolution",
        "Better shadows"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Logic mismatch betrays assembly. (b) is wrong: edges cannot fix light. (c) is wrong: pixels unchanged. (d) is wrong: shadows conflict."
    },
    {
      "q": "Contact shadows ground subjects by darkening:",
      "choices": [
        "Skies",
        "Text",
        "Where subjects meet surfaces",
        "Masks"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Contact implies weight. (a) is wrong: skies are backgrounds. (b) is wrong: type is separate. (d) is wrong: masks control visibility."
    },
    {
      "q": "Cast shadow softness increases with:",
      "choices": [
        "File size",
        "Distance from subject under soft light",
        "Saturation",
        "Layer count"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Diffusion spreads shadows. (a) is wrong: size is storage. (c) is wrong: saturation is color. (d) is wrong: layers organize."
    },
    {
      "q": "Eye-level mismatches survive blending because:",
      "choices": [
        "Edges hide geometry",
        "Grain matches",
        "Colors match",
        "Perspective geometry itself disagrees"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Camera angles must align. (a) is wrong: blending cannot fix angles. (b) is wrong: grain is texture. (c) is wrong: color is separate."
    },
    {
      "q": "Shadow color should generally be:",
      "choices": [
        "Pure black always",
        "Bright complement",
        "Darkened ambient scene color",
        "Transparent"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Ambient light tints shadows. (a) is wrong: pure black looks pasted. (b) is wrong: complements glow. (d) is wrong: shadows must darken."
    },
    {
      "q": "Grayscale checks in compositing reveal:",
      "choices": [
        "Value mismatches before color judgment",
        "Licenses",
        "Font errors",
        "Bleed"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Lightness logic clarifies. (b) is wrong: rights are legal. (c) is wrong: text needs proofing. (d) is wrong: bleed is print setup."
    },
    {
      "q": "Ambient occlusion darkens:",
      "choices": [
        "Highlights",
        "Skies",
        "Text",
        "Crevices and corners receiving little light"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Occluded areas lack illumination. (a) is wrong: highlights face light. (b) is wrong: skies emit light. (c) is wrong: type is separate."
    },
    {
      "q": "Unified grain helps composites by:",
      "choices": [
        "Increasing PPI",
        "Masking source texture differences",
        "Licensing photos",
        "Flattening layers"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Shared texture harmonizes. (a) is wrong: PPI is sizing. (c) is wrong: rights need permission. (d) is wrong: layers persist."
    }
  ],
  "studyGuide": "\n<h3>Module 6 — Compositing: Light, Shadow & Perspective Match: Quick Reference</h3>\n<p><strong>Core idea:</strong> One light logic, grounded shadows, and aligned perspective make composites photographic.</p>\n<p><strong>Key terms:</strong> Light direction · Contact shadow · Cast shadow · Ambient occlusion · Eye level · Horizon line · Grain matching · Black point.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Analyze light before blending.</li>\n<li>Contact plus cast shadows required.</li>\n<li>Values first, color second.</li>\n</ul>\n<p><strong>Watch out:</strong> Perfect edges cannot rescue wrong perspective or light direction.</p>\n<p><strong>Self-check:</strong> Explain the module's main idea out loud in plain words, without looking, then open the Adobe app and repeat the module's hands-on steps on a practice copy. The app cannot grade your creative file — use the assignment checklists to judge it yourself. If you can do both, you have this module.</p>\n"
};
