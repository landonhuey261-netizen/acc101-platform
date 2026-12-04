// cman106 - Module 1: Forces & Equilibrium
module.exports = {
  "number": 1,
  "slug": "forces-and-equilibrium",
  "title": "Forces & Equilibrium",
  "estTime": "3-4 hours",
  "objectives": [
    "Define force, resultant, and equilibrium in plain terms.",
    "Resolve a force into horizontal and vertical components.",
    "Apply sum of forces equals zero to simple cases.",
    "Compute moments from force and perpendicular distance.",
    "Explain why managers need equilibrium concepts without designing structures."
  ],
  "sections": [
    {
      "heading": "What a force is",
      "html": "<p>A force is a push or pull with magnitude and direction. Weight is the force of gravity on mass, acting downward. Forces are measured in pounds or kips, where one kip equals 1,000 pounds. Direction matters as much as size: the same force applied differently produces different effects.</p>\n<p>Structures are conversations among forces. Loads push, members resist, supports react. A manager who can sketch where forces act can follow an engineer's reasoning and spot when field conditions — a stacked load, a removed brace — change the conversation.</p>"
    },
    {
      "heading": "Components: splitting forces",
      "html": "<p>Any force can be split into horizontal and vertical components using right-triangle ratios. For a force F at angle θ from horizontal, the horizontal component is F cos θ and the vertical component is F sin θ. Components let angled forces be added and balanced direction by direction.</p>\n<p>Splitting forces is the first move in almost every statics problem. A crane cable at an angle, a sloped strut, a wind gust on a roof — each becomes two simpler forces. Managers use components to understand why bracing angles and cable slopes matter.</p>"
    },
    {
      "heading": "Equilibrium: the balance condition",
      "html": "<p>A structure at rest is in equilibrium: the sum of horizontal forces is zero, the sum of vertical forces is zero, and the sum of moments is zero. If any sum is not zero, the body accelerates — it slides, lifts, or rotates. Buildings stand because equilibrium holds at every joint and member.</p>\n<p>Equilibrium gives managers a checking tool. If downward loads total 10 kips, upward reactions must total 10 kips. A support reaction that violates the balance is wrong no matter how neat the calculation looks.</p>"
    },
    {
      "heading": "Moments: forces that turn",
      "html": "<p>A moment is a force times its perpendicular distance from a point: M = F × d. Moments tend to rotate bodies. A wrench works by moment; so does a cantilevered sign bracket. Units are pound-feet or kip-feet.</p>\n<p>Moments explain why load position matters. The same weight at the end of a longer arm creates a larger moment. Managers see moments in formwork pressures, crane loads, and temporary bracing, even when they never compute a design value.</p>"
    },
    {
      "heading": "The manager's boundary",
      "html": "<p>This course teaches statics literacy: reading loads, reactions, and diagrams well enough to manage work and converse with engineers. It does not qualify anyone to design structures. Structural design is licensed engineering work, and field changes to structural elements require the engineer's approval.</p>\n<p>Knowing the boundary is itself a management skill. Recognizing when a question is a design question — and routing it to the engineer — protects the project and the public. Managers add value by supplying accurate field information and enforcing approved details.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "force",
      "def": "a push or pull with magnitude and direction"
    },
    {
      "term": "kip",
      "def": "a unit of force equal to 1,000 pounds"
    },
    {
      "term": "component",
      "def": "the part of a force acting in one chosen direction"
    },
    {
      "term": "equilibrium",
      "def": "the state where force and moment sums equal zero"
    },
    {
      "term": "moment",
      "def": "force times perpendicular distance, causing rotation"
    },
    {
      "term": "resultant",
      "def": "a single force equivalent to a combination of forces"
    }
  ],
  "video": {
    "title": "Adding and Resolving Force Vectors",
    "embedUrl": "https://www.youtube.com/embed/GDcGBFrJCcU",
    "note": "Watch forces being split into components, then recompute one example by hand.",
    "more": [
      {
        "title": "Resolution of Forces | Engineering Mechanics | Fx, Fy Components Explained",
        "embedUrl": "https://www.youtube.com/embed/08fMbh0jRUs",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "Example 1 - Statics (Ansys FBD & Equilibrium lesson)",
        "embedUrl": "https://www.youtube.com/embed/aaYO8HXUhTc",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> A 100 lb force acts at 60° from horizontal. Compute horizontal and vertical components. Use cos 60° = 0.5, sin 60° ≈ 0.866.</p>",
      "solution": "<p><strong>Answer:</strong> Horizontal: 100 × 0.5 = <strong>50 lb</strong>. Vertical: 100 × 0.866 = <strong>86.6 lb</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Downward loads total 12 kips. For vertical equilibrium, what must upward reactions total?</p>",
      "solution": "<p><strong>Answer:</strong> Sum of vertical forces = 0, so upward reactions must total <strong>12 kips</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A 200 lb force acts 3 ft from a pivot. Compute the moment.</p>",
      "solution": "<p><strong>Answer:</strong> M = 200 × 3 = <strong>600 lb-ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Horizontal forces: +50 lb, −20 lb, and an unknown force balance the body. Find the unknown.</p>",
      "solution": "<p><strong>Answer:</strong> Sum must be zero: 50 − 20 + F = 0, so F = <strong>−30 lb</strong> (30 lb in the negative direction).</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> A 50 lb force acts at 0° (horizontal). State its components.</p>",
      "solution": "<p><strong>Answer:</strong> Horizontal: 50 × cos 0° = <strong>50 lb</strong>. Vertical: 50 × sin 0° = <strong>0 lb</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Explain in three sentences why a manager studies equilibrium without designing structures.</p>",
      "solution": "<p><strong>Answer:</strong> Equilibrium lets managers check reactions and recognize unsafe field changes. It supports informed conversations with engineers. Design itself remains licensed engineering work requiring approval.</p>"
    }
  ],
  "quiz": [
    {
      "q": "One kip equals how many pounds?",
      "choices": [
        "1,000 lb",
        "100 lb",
        "500 lb",
        "10,000 lb"
      ],
      "answer": 0,
      "explanation": "Correct: (a). A kip is 1,000 pounds of force."
    },
    {
      "q": "A 200 lb force at 60° has vertical component about what? (sin 60° ≈ 0.866)",
      "choices": [
        "100 lb",
        "173 lb",
        "200 lb",
        "346 lb"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 200 × 0.866 = 173 lb."
    },
    {
      "q": "Equilibrium requires the sum of moments to equal what?",
      "choices": [
        "The largest force",
        "One kip",
        "Zero",
        "The weight"
      ],
      "answer": 2,
      "explanation": "Correct: (c). At rest, force sums and moment sums all equal zero."
    },
    {
      "q": "Moment from 150 lb at 4 ft is what?",
      "choices": [
        "37.5 lb-ft",
        "150 lb-ft",
        "1,500 lb-ft",
        "600 lb-ft"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 150 × 4 = 600 lb-ft."
    },
    {
      "q": "Downward loads total 8 kips. Upward reactions must total what?",
      "choices": [
        "8 kips",
        "0 kips",
        "4 kips",
        "16 kips"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Vertical equilibrium requires reactions to balance the loads: 8 kips."
    },
    {
      "q": "A force at 90° from horizontal has horizontal component of what?",
      "choices": [
        "Full force",
        "Zero",
        "Half force",
        "Double force"
      ],
      "answer": 1,
      "explanation": "Correct: (b). cos 90° = 0, so the horizontal component is zero."
    },
    {
      "q": "Forces +80, −30, +10 balance with what fourth force?",
      "choices": [
        "−40",
        "+60",
        "−60",
        "+120"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 80 − 30 + 10 = 60, so the fourth force is −60."
    },
    {
      "q": "Moment units are properly stated as what?",
      "choices": [
        "Pounds",
        "Feet",
        "Pounds per foot",
        "Pound-feet"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Moment is force times distance: pound-feet or kip-feet."
    }
  ],
  "studyGuide": "<h3>Forces & Equilibrium — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Forces have magnitude and direction, measured in pounds or kips. Components split angled forces with F cos θ horizontally and F sin θ vertically. Equilibrium — force sums and moment sums equal to zero — is the balance every standing structure satisfies and the manager's first check on any reaction. Moments equal force times perpendicular distance. Statics literacy supports management; structural design remains licensed engineering.</p>\n<p><strong>Self-check:</strong> Explain each key term in plain words and work one assignment problem without looking. If you can do both, you have this module.</p>"
};
