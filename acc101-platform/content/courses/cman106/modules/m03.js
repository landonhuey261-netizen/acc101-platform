// cman106 - Module 3: Reactions & Free-Body Diagrams
module.exports = {
  "number": 3,
  "slug": "reactions-and-free-body-diagrams",
  "title": "Reactions & Free-Body Diagrams",
  "estTime": "3-4 hours",
  "objectives": [
    "Draw a free-body diagram for a simple beam in words and sketch.",
    "Compute reactions for a simply supported beam with a point load.",
    "Compute reactions for a simply supported beam with uniform load.",
    "Use moment equilibrium about a support to solve reactions.",
    "Check reactions with vertical force balance."
  ],
  "sections": [
    {
      "heading": "The free-body diagram habit",
      "html": "<p>A free-body diagram isolates one body and shows every force acting on it: loads, reactions, and weights, with distances. It converts a confusing structure into a solvable picture. Every reaction calculation in this course starts with the diagram, drawn before any arithmetic.</p>\n<p>Managers use the habit even without solving: sketch the member, mark supports, place loads, and ask what balances what. Missing forces — a brace removed, a load added — show up on the diagram before they show up as damage.</p>"
    },
    {
      "heading": "Supports and their reactions",
      "html": "<p>A pin support resists horizontal and vertical force but allows rotation: two reactions. A roller resists only vertical force (perpendicular to its surface): one reaction. A fixed support resists force and moment: three reactions. Reaction counts decide whether equilibrium alone can solve the structure.</p>\n<p>Simply supported beams — pin at one end, roller at the other — are the workhorse case. With only vertical loads, three equilibrium equations solve the vertical reactions and confirm horizontal balance is zero.</p>"
    },
    {
      "heading": "Point load reactions",
      "html": "<p>For a simply supported beam of span L with point load P at distance a from the left support, moment equilibrium about the left support gives the right reaction: R_right = P × a ÷ L. The left reaction takes the remainder: R_left = P − R_right. The nearer support carries more load, as intuition expects.</p>\n<p>Worked check: P = 10 kips at midspan of a 20 ft beam. R_right = 10 × 10 ÷ 20 = 5 kips; R_left = 5 kips. Symmetry confirms the arithmetic. Moving the load toward a support shifts reaction toward that support in exact proportion.</p>"
    },
    {
      "heading": "Uniform load reactions",
      "html": "<p>A uniform load w over span L totals wL, acting at midspan for reaction purposes. Each support carries half: R = wL ÷ 2. A 0.5 kip/ft load on a 24 ft beam totals 12 kips, so each reaction is 6 kips. The symmetry check is built in.</p>\n<p>Partial uniform loads act at the midpoint of the loaded length. Managers compute total load and its location, then apply the point-load method. The two-step habit — total, then location — handles most field reaction checks.</p>"
    },
    {
      "heading": "Checking with equilibrium",
      "html": "<p>Every reaction answer gets two checks: vertical forces balance (reactions sum to loads), and moments about any point balance. If either fails, the arithmetic is wrong regardless of confidence. Checks take seconds and catch transposed distances, the most common reaction error.</p>\n<p>Managers also sanity-check direction: reactions should be upward for downward loads on simple supports, and larger near larger loads. A negative or lopsided result without reason means the diagram or arithmetic needs review before anyone builds on it.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "free-body diagram",
      "def": "a sketch isolating one body with all forces acting on it"
    },
    {
      "term": "reaction",
      "def": "a support force balancing applied loads"
    },
    {
      "term": "pin support",
      "def": "a support resisting horizontal and vertical force, allowing rotation"
    },
    {
      "term": "roller support",
      "def": "a support resisting force perpendicular to its surface only"
    },
    {
      "term": "span",
      "def": "the distance between supports of a beam"
    },
    {
      "term": "simply supported beam",
      "def": "a beam on a pin and a roller support"
    }
  ],
  "video": {
    "title": "Example 1 - Statics (Ansys FBD & Equilibrium lesson)",
    "embedUrl": "https://www.youtube.com/embed/aaYO8HXUhTc",
    "note": "Watch a free-body diagram become reaction equations, then solve the next beam before the video does.",
    "more": [
      {
        "title": "SFD and BMD Explained: Simply Supported Beam with Point Load (Easy Step-by-Step for Beginners)",
        "embedUrl": "https://www.youtube.com/embed/WSn7Hn0bv1k",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "Adding and Resolving Force Vectors",
        "embedUrl": "https://www.youtube.com/embed/GDcGBFrJCcU",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Beam span 20 ft, point load 10 kips at midspan. Compute both reactions.</p>",
      "solution": "<p><strong>Answer:</strong> R_right = 10 × 10 ÷ 20 = <strong>5 kips</strong>. R_left = 10 − 5 = <strong>5 kips</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Span 24 ft, point load 12 kips located 6 ft from the left support. Compute reactions.</p>",
      "solution": "<p><strong>Answer:</strong> R_right = 12 × 6 ÷ 24 = <strong>3 kips</strong>. R_left = 12 − 3 = <strong>9 kips</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Uniform load 0.4 kips/ft on an 30 ft span. Compute each reaction.</p>",
      "solution": "<p><strong>Answer:</strong> Total: 0.4 × 30 = 12 kips. Each reaction: 12 ÷ 2 = <strong>6 kips</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Span 16 ft with point loads 4 kips at 4 ft and 4 kips at 12 ft from the left. Compute reactions.</p>",
      "solution": "<p><strong>Answer:</strong> Moments about left: R_right × 16 = 4×4 + 4×12 = 64, so R_right = <strong>4 kips</strong>. R_left = 8 − 4 = <strong>4 kips</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Span 20 ft, point load 20 kips at 5 ft from the left. Compute reactions and check vertical balance.</p>",
      "solution": "<p><strong>Answer:</strong> R_right = 20 × 5 ÷ 20 = <strong>5 kips</strong>. R_left = 20 − 5 = <strong>15 kips</strong>. Check: 15 + 5 = 20 kips, balancing the load.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Explain in three sentences why the nearer support carries more of a point load.</p>",
      "solution": "<p><strong>Answer:</strong> Moment equilibrium distributes load by distance. The reaction at a support grows as the load moves toward it. At the support itself, that support would carry the entire load.</p>"
    }
  ],
  "quiz": [
    {
      "q": "A roller support provides how many reactions?",
      "choices": [
        "One",
        "Two",
        "Three",
        "None"
      ],
      "answer": 0,
      "explanation": "Correct: (a). A roller resists only force perpendicular to its surface: one reaction."
    },
    {
      "q": "Span 10 ft, 8 kip load at midspan. Each reaction is what?",
      "choices": [
        "2 kips",
        "4 kips",
        "8 kips",
        "16 kips"
      ],
      "answer": 1,
      "explanation": "Correct: (b). R = 8 × 5 ÷ 10 = 4 kips each by symmetry."
    },
    {
      "q": "Span 20 ft, 10 kip load 15 ft from left. Right reaction is what?",
      "choices": [
        "2.5 kips",
        "5 kips",
        "7.5 kips",
        "10 kips"
      ],
      "answer": 2,
      "explanation": "Correct: (c). R_right = 10 × 15 ÷ 20 = 7.5 kips."
    },
    {
      "q": "Uniform 1 kip/ft on 18 ft span: each reaction is what?",
      "choices": [
        "18 kips",
        "4.5 kips",
        "36 kips",
        "9 kips"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Total 18 kips; half is 9 kips per support."
    },
    {
      "q": "Span 12 ft, 6 kip load 3 ft from left. Left reaction is what?",
      "choices": [
        "4.5 kips",
        "1.5 kips",
        "3 kips",
        "6 kips"
      ],
      "answer": 0,
      "explanation": "Correct: (a). R_right = 6 × 3 ÷ 12 = 1.5; R_left = 6 − 1.5 = 4.5 kips."
    },
    {
      "q": "The first step in solving reactions is what?",
      "choices": [
        "Guess reactions",
        "Draw the free-body diagram",
        "Compute stress",
        "Check deflection"
      ],
      "answer": 1,
      "explanation": "Correct: (b). The diagram defines loads, supports, and distances before arithmetic."
    },
    {
      "q": "Reactions 7 and 5 kips with a 12 kip load: vertical balance is what?",
      "choices": [
        "Fails by 2",
        "Fails by 12",
        "Balances exactly",
        "Cannot tell"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 7 + 5 = 12 kips, balancing the applied load."
    },
    {
      "q": "A pin support resists which forces?",
      "choices": [
        "Vertical only",
        "Moment only",
        "None",
        "Horizontal and vertical"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Pins resist horizontal and vertical force while allowing rotation."
    }
  ],
  "studyGuide": "<h3>Reactions & Free-Body Diagrams — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Free-body diagrams isolate a body and show every force before arithmetic begins. Pins give two reactions, rollers one. For point loads, the far reaction equals load times its distance from the near support divided by span; uniform loads split evenly between supports. Vertical balance and moment checks verify every answer, and nearer supports always carry more.</p>\n<p><strong>Self-check:</strong> Explain each key term in plain words and work one assignment problem without looking. If you can do both, you have this module.</p>"
};
