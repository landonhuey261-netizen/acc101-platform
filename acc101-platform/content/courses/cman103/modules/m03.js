// cman103 - Module 3: Isometric & Pictorial Drawing
module.exports = {
  "number": 3,
  "slug": "isometric-and-pictorial-drawing",
  "title": "Isometric & Pictorial Drawing",
  "estTime": "3-4 hours",
  "objectives": [
    "Define isometric drawing and its 30-degree axes.",
    "Construct simple isometric blocks from orthographic dimensions.",
    "Distinguish isometric, oblique, and perspective pictorials by use.",
    "Explain why pictorials orient but orthographics govern dimensions.",
    "Read isometric piping and assembly sketches at a manager's level."
  ],
  "sections": [
    {
      "heading": "Isometric axes",
      "html": "<p>Isometric drawing shows three faces of an object at once using axes 120 degrees apart: vertical for height, and two axes at 30 degrees to horizontal for width and depth. Lines parallel to the axes keep true length along those directions, so isometric sketches can be measured along axes. Circles become ellipses; angles distort except along axes.</p>\n<p>Construction uses isometric views for piping spools, equipment arrangements, and assembly explanations where seeing connections matters more than exact faces. Managers read isometrics to understand routing and sequence before orthographic details govern fabrication.</p>"
    },
    {
      "heading": "Building an isometric from views",
      "html": "<p>Construction starts with a crate: draw the bounding box at overall width, depth, and height along the three axes, then cut away steps, notches, and holes. Transfer dimensions from orthographic views along axes only. The crate method turns complex shapes into box arithmetic.</p>\n<p>Choosing the viewpoint matters. Isometric views show three faces; pick the corner revealing the most features. Hidden lines are usually omitted in pictorials for clarity, which is why pictorials orient while orthographics govern.</p>"
    },
    {
      "heading": "Oblique and perspective pictorials",
      "html": "<p>Oblique drawings keep one face true shape and project depth at an angle, useful when a front face carries circles or complex outlines. Perspective drawings converge lines toward vanishing points, mimicking human vision for presentations and client approvals. Perspectives persuade; they do not dimension.</p>\n<p>Renderings and model views are modern perspectives. Managers use them to align owners and crews on appearance and sequence, then return to orthographics for every measurable decision. Confusing presentation realism with dimensional authority causes field errors.</p>"
    },
    {
      "heading": "Isometric piping and assemblies",
      "html": "<p>Piping isometrics trace runs in three dimensions with dimensions, elevations, welds, and fittings — fabrication-ready pictorials. Spool drawings break systems into shippable pieces. Managers verify spool breaks, field welds, and support locations against plans and sections.</p>\n<p>Assembly isometrics explode parts along axes to show order of installation. Equipment skids, casework, and prefabricated assemblies use them. Reading direction, part numbers, and fastener callouts correctly prevents reversed installations.</p>"
    },
    {
      "heading": "Limits of pictorials",
      "html": "<p>Pictorials distort angles, hide rear features, and foreshorten non-axial lengths. Dimensions belong on orthographics except along isometric axes in fabrication isometrics. When pictorial and orthographic disagree, orthographics and written dimensions govern unless the contract states otherwise.</p>\n<p>Managers treat pictorials as maps, not measurements: excellent for orientation, sequence, and communication; insufficient for layout. Pair every pictorial decision with its governing orthographic source.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "isometric drawing",
      "def": "a pictorial using 30-degree axes showing three faces with true axial lengths"
    },
    {
      "term": "crate method",
      "def": "building a pictorial by cutting features from a bounding box"
    },
    {
      "term": "oblique drawing",
      "def": "a pictorial keeping one face true shape with angled depth"
    },
    {
      "term": "perspective",
      "def": "a pictorial converging lines to vanishing points like human vision"
    },
    {
      "term": "spool drawing",
      "def": "a piping isometric defining a fabricated section with welds and dimensions"
    },
    {
      "term": "foreshortening",
      "def": "apparent shortening of lines not parallel to the viewing plane"
    },
    {
      "term": "exploded view",
      "def": "a pictorial separating parts along axes to show assembly order"
    }
  ],
  "video": {
    "title": "Third Angle Projection:Isometric to Orthographic Drawing Step by Step | Engineering Drawing Tutorial",
    "embedUrl": "https://www.youtube.com/embed/4f6Qm62t_a4",
    "note": "Watch dimensions transfer between isometric and orthographic views in both directions.",
    "more": [
      {
        "title": "Orthographic and Isometric Projections 1",
        "embedUrl": "https://www.youtube.com/embed/3FSR2tE8lJA",
        "note": "Compare crate construction with orthographic reconstruction."
      },
      {
        "title": "Orthographic Projection_An Introduction_Engineering Drawing_Engineering Graphics_English",
        "embedUrl": "https://www.youtube.com/embed/WG6H2pISUzQ",
        "note": "Review why pictorials distort what orthographics preserve."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> An isometric crate is 8 wide × 5 deep × 3 high. Compute crate volume and top-face area.</p>",
      "solution": "<p><strong>Step 1:</strong> Volume = 8 × 5 × 3 = <strong>120 cubic units</strong>. <strong>Step 2:</strong> Top area = 8 × 5 = <strong>40 sq units</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> A step cuts 2×5×1 from the crate above. Compute remaining volume.</p>",
      "solution": "<p><strong>Answer:</strong> Cut = 2 × 5 × 1 = 10. Remaining = 120 − 10 = <strong>110 cubic units</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Choose pictorial types: (a) client approval of appearance, (b) piping fabrication, (c) front face with many circles plus depth.</p>",
      "solution": "<p><strong>Answer:</strong> (a) Perspective/rendering. (b) Piping isometric/spool. (c) Oblique, keeping the circular face true.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Isometric axes are separated by what angle, and at what angle to horizontal do width/depth axes run?</p>",
      "solution": "<p><strong>Answer:</strong> Axes are <strong>120 degrees</strong> apart; width and depth axes run <strong>30 degrees</strong> to horizontal, height vertical.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> A spool totals runs of 12 ft, 8 ft, and 6 ft. Compute total pipe length before fitting allowances.</p>",
      "solution": "<p><strong>Answer:</strong> 12 + 8 + 6 = <strong>26 ft</strong> of pipe along isometric axes.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Explain why a perspective rendering must not be scaled for dimensions.</p>",
      "solution": "<p><strong>Answer:</strong> Perspective converges lines and foreshortens lengths by depth, so measured proportions vary across the image. Dimensions come from orthographics and written numbers.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Isometric width/depth axes run at what angle to horizontal?",
      "choices": [
        "45 degrees",
        "60 degrees",
        "30 degrees",
        "90 degrees"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Isometric axes sit 30 degrees to horizontal, 120 degrees apart."
    },
    {
      "q": "Crate 6×4×2 volume is:",
      "choices": [
        "24",
        "12",
        "36",
        "48 cubic units"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 6 × 4 × 2 = 48 cubic units."
    },
    {
      "q": "Piping fabrication pictorials are called:",
      "choices": [
        "Spool drawings",
        "Perspectives",
        "Elevations",
        "Legends"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Spools define fabricated piping sections with welds and dimensions."
    },
    {
      "q": "Crate 100 minus cut 15 leaves:",
      "choices": [
        "115",
        "85 cubic units",
        "100",
        "15"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 100 − 15 = 85 cubic units remain."
    },
    {
      "q": "Oblique drawing keeps true shape on:",
      "choices": [
        "All faces",
        "No faces",
        "One front face",
        "Only the top"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Oblique projection preserves one face and angles the depth."
    },
    {
      "q": "Pipe runs 10+7+5 ft total:",
      "choices": [
        "17 ft",
        "12 ft",
        "35 ft",
        "22 ft"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Axial lengths add to 22 ft."
    },
    {
      "q": "When pictorial and orthographic disagree, governing source is:",
      "choices": [
        "Orthographic with written dimensions",
        "Pictorial",
        "Rendering",
        "Sketch"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Orthographics preserve measurable truth; pictorials orient."
    },
    {
      "q": "Circles in isometric view appear as:",
      "choices": [
        "Circles",
        "Ellipses",
        "Squares",
        "Triangles"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Axial distortion turns circles into ellipses in isometric."
    }
  ],
  "studyGuide": "<h3>Isometric & Pictorial Drawing — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Isometric axes at 30 degrees show three faces; build by crating and cutting. Oblique preserves one face; perspective persuades. Pictorials orient and sequence; orthographics govern dimensions.</p>\n<p><strong>Self-check:</strong> Compute a crate volume after a cut. If you can do it, you have this module.</p>\n<p><strong>Key-term check:</strong> Define each term without looking — isometric drawing, crate method, oblique drawing, perspective, spool drawing, foreshortening, exploded view — then connect one term to an assignment problem and explain the connection aloud in plain language. Redo one computation from the assignment from memory and verify each step before moving on.</p>"
};
