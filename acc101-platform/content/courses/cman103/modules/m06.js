// cman103 - Module 6: CAD Fundamentals
module.exports = {
  "number": 6,
  "slug": "cad-fundamentals",
  "title": "CAD Fundamentals",
  "estTime": "3-4 hours",
  "objectives": [
    "Define CAD and distinguish model space from paper space.",
    "Explain layers, blocks, and external references as organization tools.",
    "Describe coordinates, snaps, and precision input in drafting.",
    "Compute scale factors between model units and plotted sheets.",
    "Explain CAD file discipline: naming, versions, and plotting checks."
  ],
  "sections": [
    {
      "heading": "What CAD is",
      "html": "<p>Computer-aided design (CAD) drafts with digital geometry: lines, arcs, and text placed by coordinates at true size. Unlike paper drafting, CAD geometry is measurable, editable, and reusable. A wall drawn once copies, arrays, and revises without redrawing. Managers read CAD output as drawings, but understand the file logic behind them.</p>\n<p>CAD models at full scale in model space — a 20-foot wall is 20 units long. Paper space (layouts) arranges scaled views, title blocks, and notes for plotting. Confusing the two spaces causes scale errors managers must catch on issued sheets.</p>"
    },
    {
      "heading": "Layers, blocks, and references",
      "html": "<p>Layers organize geometry by system: walls, doors, dimensions, grids, MEP. Layer visibility and plotting control let one file produce many sheet types. Blocks are reusable objects — door symbols, fixtures, title blocks — inserted repeatedly and updated centrally. External references (xrefs) link other files, such as structural grids under architectural plans, keeping disciplines aligned.</p>\n<p>Layer discipline is coordination discipline. Geometry on wrong layers plots wrong, hides wrong, or clashes invisibly. Managers reviewing CAD-derived drawings check layer-driven outputs: dimensions on dimension layers, grids consistent across xrefs.</p>"
    },
    {
      "heading": "Coordinates and precision",
      "html": "<p>CAD places points by coordinates: absolute (from origin), relative (from last point), and polar (distance and angle). Object snaps lock to endpoints, centers, intersections, and midpoints with mathematical precision. Typed distances override mouse approximation. Precision tools explain why CAD dimensions close exactly — and why input errors replicate exactly too.</p>\n<p>Managers need not draft, but must understand that CAD accuracy equals input accuracy. A wall placed 1 inch off by typed error plots beautifully and builds wrong. Verification against written dimensions remains the reader's duty.</p>"
    },
    {
      "heading": "Scale factors and plotting",
      "html": "<p>Plotting scales model geometry to paper. At 1/4 inch per foot, the scale factor is 48 (12 inches per foot ÷ 0.25). Text and dimension sizes multiply by the factor so plotted notes read correctly. Half-size plots halve effective scale, which is why written dimensions govern over scaled checks.</p>\n<p>Plot checks verify title blocks, scales, line weights, and xref currency before issuance. A perfect model plotted with a stale xref issues wrong coordination. File discipline — naming, versioning, archiving superseded files — mirrors paper document control.</p>"
    },
    {
      "heading": "CAD's limits",
      "html": "<p>Two-dimensional CAD draws lines without building intelligence: a CAD wall is four lines, not a wall with materials, ratings, and quantities. Changes must be edited view by view, inviting inconsistency. BIM, covered next, attaches data and parametric behavior to geometry.</p>\n<p>Managers still encounter CAD everywhere: details, shop drawings, surveys, and legacy sets. CAD literacy — layers, blocks, xrefs, scales — supports reading and coordinating those documents confidently.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "model space",
      "def": "the full-scale drawing environment where geometry is created"
    },
    {
      "term": "paper space",
      "def": "the layout environment arranging scaled views for plotting"
    },
    {
      "term": "layer",
      "def": "an organizational grouping controlling visibility and plotting of geometry"
    },
    {
      "term": "block",
      "def": "a reusable grouped object inserted repeatedly in drawings"
    },
    {
      "term": "external reference",
      "def": "a linked file, such as grids, displayed within another drawing"
    },
    {
      "term": "object snap",
      "def": "a precision lock to endpoints, centers, or intersections"
    },
    {
      "term": "scale factor",
      "def": "the multiplier converting model units to plotted size"
    }
  ],
  "video": {
    "title": "Autocad - Complete course for beginners",
    "embedUrl": "https://www.youtube.com/embed/2LumoE9KjoY",
    "note": "Watch interface, commands, layers, and dimensioning basics that underlie every CAD sheet you read.",
    "more": [
      {
        "title": "Orthographic and Isometric Projections 1",
        "embedUrl": "https://www.youtube.com/embed/3FSR2tE8lJA",
        "note": "Connect CAD views to the orthographic principles they automate."
      },
      {
        "title": "Why Every Building Is Built Twice (BIM Explained)",
        "embedUrl": "https://www.youtube.com/embed/WMt5egh2Tt0",
        "note": "Preview how BIM extends CAD geometry with data and behavior."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Compute the scale factor for 1/4 in. = 1 ft plotting (inches per foot divided by scale inches).</p>",
      "solution": "<p><strong>Answer:</strong> Factor = 12 ÷ 0.25 = <strong>48</strong>. Model text heights multiply by 48 to plot at readable size.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> A model wall is 240 inches long. At 1/4 in./ft, compute plotted length in inches.</p>",
      "solution": "<p><strong>Step 1:</strong> Feet = 240 ÷ 12 = 20 ft. <strong>Step 2:</strong> Plotted = 20 × 0.25 = <strong>5 inches</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Plotted text must read 1/8 in. high at scale factor 48. Compute required model text height in inches.</p>",
      "solution": "<p><strong>Answer:</strong> Model height = 0.125 × 48 = <strong>6 inches</strong> in model space to plot at 1/8 inch.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Distinguish model space and paper space in two sentences.</p>",
      "solution": "<p><strong>Answer:</strong> Model space holds full-scale geometry. Paper space arranges scaled viewports, title blocks, and notes for plotting sheets.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Scale factor for 1/8 in. = 1 ft; then plotted length of a 32-ft wall.</p>",
      "solution": "<p><strong>Step 1:</strong> Factor = 12 ÷ 0.125 = <strong>96</strong>. <strong>Step 2:</strong> Plotted = 32 × 0.125 = <strong>4 inches</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Explain one coordination risk of external references and its control.</p>",
      "solution": "<p><strong>Answer:</strong> Stale xrefs plot outdated grids or backgrounds. Control: version-checked xref paths, reload verification at plot time, and transmittal-listed reference revisions.</p>"
    }
  ],
  "quiz": [
    {
      "q": "CAD model space geometry is drawn at:",
      "choices": [
        "Paper scale",
        "Half scale",
        "Full true scale",
        "Random scale"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Models use real units; layouts scale them for plotting."
    },
    {
      "q": "Scale factor for 1/4 in./ft is:",
      "choices": [
        "24",
        "12",
        "96",
        "48"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 12 ÷ 0.25 = 48."
    },
    {
      "q": "Layers primarily control:",
      "choices": [
        "Visibility and plotting organization",
        "Bid prices",
        "Soil bearing",
        "Crew assignments"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Layers group geometry for display and sheet production."
    },
    {
      "q": "20-ft wall at 1/8 in./ft plots at:",
      "choices": [
        "5 inches",
        "2.5 inches",
        "20 inches",
        "1.25 inches"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 20 × 0.125 = 2.5 inches."
    },
    {
      "q": "Blocks are best described as:",
      "choices": [
        "Concrete units",
        "Grid lines",
        "Reusable grouped objects",
        "Revision clouds"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Blocks insert repeated symbols and update centrally."
    },
    {
      "q": "Model text 6 in. at factor 48 plots at:",
      "choices": [
        "6 inches",
        "48 inches",
        "0.5 inches",
        "0.125 inches"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 6 ÷ 48 = 0.125 inches plotted height."
    },
    {
      "q": "Object snaps provide:",
      "choices": [
        "Precision locks to geometric points",
        "Approximate placement",
        "Color control",
        "File naming"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Snaps lock endpoints, centers, and intersections exactly."
    },
    {
      "q": "Scale factor for 1/2 in./ft is:",
      "choices": [
        "48",
        "24",
        "96",
        "12"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 12 ÷ 0.5 = 24."
    }
  ],
  "studyGuide": "<h3>CAD Fundamentals — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Model at full scale, plot through layouts. Layers organize, blocks repeat, xrefs coordinate. Scale factor = 12 ÷ scale inches per foot. CAD accuracy equals input accuracy.</p>\n<p><strong>Self-check:</strong> Compute two scale factors and a plotted length. If both are right, you have this module.</p>\n<p><strong>Key-term check:</strong> Define each term without looking — model space, paper space, layer, block, external reference, object snap, scale factor — then connect one term to an assignment problem and explain the connection aloud in plain language. Redo one computation from the assignment from memory and verify each step before moving on.</p>"
};
