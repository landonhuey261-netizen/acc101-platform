// cman103 - Module 2: Orthographic Projection Basics
module.exports = {
  "number": 2,
  "slug": "orthographic-projection-basics",
  "title": "Orthographic Projection Basics",
  "estTime": "3-4 hours",
  "objectives": [
    "Define orthographic projection and parallel projectors.",
    "Identify front, top, and side views and their alignment rules.",
    "Explain third-angle projection as used in the United States.",
    "Interpret visible, hidden, and center lines in orthographic views.",
    "Reconstruct a simple object's dimensions from two views."
  ],
  "sections": [
    {
      "heading": "Projection in plain language",
      "html": "<p>Projection maps a three-dimensional object onto a flat plane. In orthographic projection, projectors — imaginary lines from object to plane — run parallel to each other and perpendicular to the plane. Parallel projectors preserve true size for faces parallel to the plane, which is why orthographic views can be dimensioned and built from.</p>\n<p>Imagine looking at a building through a glass box: each face of the box captures one view. Unfold the box flat and the views surround the front view in predictable positions. Plans, elevations, and sections are this glass-box logic applied to buildings.</p>"
    },
    {
      "heading": "Front, top, and side views",
      "html": "<p>The front view shows width and height. The top view shows width and depth. Side views show depth and height. Together, two views usually define a simple object; three views resolve ambiguity. Construction plans are top views, elevations are front or side views, and sections are cut views — all orthographic.</p>\n<p>Alignment rules connect views. Front and top views share width and align vertically. Front and side views share height and align horizontally. A feature's position in one view predicts its position in aligned views, letting readers trace holes, walls, and openings across sheets.</p>"
    },
    {
      "heading": "Third-angle projection",
      "html": "<p>The United States uses third-angle projection: the view placed on the right side of the front view shows the object's right side, and the view above shows the top. The projection symbol on drawings confirms the system. First-angle projection, used in many other countries, places views oppositely — misreading the system mirrors the object.</p>\n<p>Construction drawings rarely print projection symbols on every sheet, but their plan-elevation-section relationships follow third-angle logic. Managers confirm view orientation from markers and grids rather than assuming, especially on imported details.</p>"
    },
    {
      "heading": "Line types carry meaning",
      "html": "<p>Visible lines (solid, heavy) show edges seen in that view. Hidden lines (dashed) show edges behind surfaces. Centerlines (long-short dashes) mark axes of symmetry, holes, and grids. Cutting-plane lines show where sections slice. Line weight and type are vocabulary: misreading a hidden line as visible misplaces buried work.</p>\n<p>Construction plans add discipline lines: dimension lines, extension lines, leader lines, and break lines. Each type is defined in the set legend. Readers who master line vocabulary extract information beginners overlook.</p>"
    },
    {
      "heading": "Reading dimensions across views",
      "html": "<p>Each dimension appears in the view where it reads true. Width dimensions live in front or top views; heights live in front or side views; depths live in top or side views. Reconstructing an object means collecting width, height, and depth from their home views and checking consistency.</p>\n<p>Practice with simple blocks builds the skill for buildings. A footing's plan gives length and width; its section gives depth. Neither view alone suffices. Orthographic literacy is the habit of completing the object mentally from partial views.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "orthographic projection",
      "def": "projection using parallel projectors perpendicular to the viewing plane"
    },
    {
      "term": "front view",
      "def": "the view showing width and height"
    },
    {
      "term": "top view",
      "def": "the view showing width and depth from above"
    },
    {
      "term": "third-angle projection",
      "def": "the US system placing the right-side view on the right of the front view"
    },
    {
      "term": "hidden line",
      "def": "a dashed line showing an edge behind a surface"
    },
    {
      "term": "centerline",
      "def": "a long-short dashed line marking an axis of symmetry or grid"
    },
    {
      "term": "glass box",
      "def": "the mental model of views captured on box faces around an object"
    }
  ],
  "video": {
    "title": "Orthographic Projection_An Introduction_Engineering Drawing_Engineering Graphics_English",
    "embedUrl": "https://www.youtube.com/embed/WG6H2pISUzQ",
    "note": "Watch projectors form front, top, and side views, then unfold into aligned layouts.",
    "more": [
      {
        "title": "Third Angle Projection:Isometric to Orthographic Drawing Step by Step | Engineering Drawing Tutorial",
        "embedUrl": "https://www.youtube.com/embed/4f6Qm62t_a4",
        "note": "Follow third-angle layout and hidden-line decisions step by step."
      },
      {
        "title": "Orthographic and Isometric Projections 1",
        "embedUrl": "https://www.youtube.com/embed/3FSR2tE8lJA",
        "note": "Compare orthographic views with the isometric of the same object."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> A block's front view is 6 in. wide × 4 in. high; its top view is 6 in. × 3 in. State width, height, depth, and volume in cubic inches.</p>",
      "solution": "<p><strong>Step 1:</strong> Width 6, height 4 (front), depth 3 (top). <strong>Step 2:</strong> Volume = 6 × 4 × 3 = <strong>72 cubic inches</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Front view width 10, height 5; side view depth 4. Compute the object's front-face area and top-face area.</p>",
      "solution": "<p><strong>Step 1:</strong> Front area = 10 × 5 = <strong>50 sq units</strong>. <strong>Step 2:</strong> Top area = 10 × 4 = <strong>40 sq units</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Explain where the right-side view sits in third-angle projection and why it matters.</p>",
      "solution": "<p><strong>Answer:</strong> It sits to the right of the front view, showing the object's right side. Misreading the system mirrors features left-to-right, misplacing asymmetric details.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A hole appears as a circle in the top view and dashed lines in the front view. Interpret the feature.</p>",
      "solution": "<p><strong>Answer:</strong> A vertical hole through the object: circular from above, hidden edges dashed in front view because the hole is interior in that direction.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Views: front 8×6, top 8×5. A centered hole is 2 units wide in top view. Compute hole width as percent of object width.</p>",
      "solution": "<p><strong>Answer:</strong> 2 ÷ 8 = <strong>25%</strong> of width. Depth is 5, height 6, width 8 from the two views.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> State the alignment rules between front, top, and side views.</p>",
      "solution": "<p><strong>Answer:</strong> Front and top share width and align vertically; front and side share height and align horizontally. Features project straight across aligned views.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Orthographic projectors are:",
      "choices": [
        "Converging to a point",
        "At 45 degrees always",
        "Parallel and perpendicular to the plane",
        "Curved"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Parallel perpendicular projectors preserve true size on parallel faces."
    },
    {
      "q": "Front 7×3, top depth 2: volume is:",
      "choices": [
        "21 cubic units",
        "14 cubic units",
        "12 cubic units",
        "42 cubic units"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 7 × 3 × 2 = 42 cubic units."
    },
    {
      "q": "The top view shows:",
      "choices": [
        "Width and depth",
        "Width and height",
        "Depth and height",
        "Height only"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Top views pair width with depth."
    },
    {
      "q": "Front area for 9 wide × 4 high equals:",
      "choices": [
        "13",
        "36 sq units",
        "18",
        "81"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 9 × 4 = 36 square units."
    },
    {
      "q": "Hidden lines are drawn:",
      "choices": [
        "Solid heavy",
        "As centerlines",
        "Dashed",
        "As clouds"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Dashed lines show edges behind surfaces."
    },
    {
      "q": "Hole 3 wide in object 12 wide is what percent?",
      "choices": [
        "3%",
        "12%",
        "36%",
        "25%"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 3 ÷ 12 = 25%."
    },
    {
      "q": "In third-angle projection, the view above the front view shows:",
      "choices": [
        "The top",
        "The bottom",
        "The left side",
        "The back"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Third-angle places the top view above the front view."
    },
    {
      "q": "Front and side views share which dimension?",
      "choices": [
        "Depth",
        "Height",
        "Width",
        "Volume"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Height aligns horizontally between front and side views."
    }
  ],
  "studyGuide": "<h3>Orthographic Projection Basics — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Parallel projectors create true-size views: front (W×H), top (W×D), side (D×H). Third-angle places right view right, top view above. Solid = visible, dashed = hidden, centerline = axis.</p>\n<p><strong>Self-check:</strong> Reconstruct a block's volume from two views. If you can do it, you have this module.</p>\n<p><strong>Key-term check:</strong> Define each term without looking — orthographic projection, front view, top view, third-angle projection, hidden line, centerline, glass box — then connect one term to an assignment problem and explain the connection aloud in plain language. Redo one computation from the assignment from memory and verify each step before moving on.</p>"
};
