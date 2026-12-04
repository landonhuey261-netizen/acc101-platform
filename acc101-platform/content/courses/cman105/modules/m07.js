// cman105 - Module 7: Building Layout
module.exports = {
  "number": 7,
  "slug": "building-layout",
  "title": "Building Layout",
  "estTime": "3-4 hours",
  "objectives": [
    "Explain how building corners and gridlines are staked from control.",
    "Describe batter boards, string lines, and offset stakes.",
    "Use the 3-4-5 method to check right angles.",
    "Compute diagonal checks for rectangular foundations.",
    "Describe layout checks before excavation and before concrete."
  ],
  "sections": [
    {
      "heading": "From drawings to ground",
      "html": "<p>Building layout transfers drawing dimensions to the site. Surveyors stake gridlines and corners from control points, using coordinates computed from the drawings. Dimensions are checked against the drawings before staking, because layout faithfully reproduces drawing errors as well as drawing intent.</p>\n<p>Managers confirm the current drawing revision, grid dimensions, and any field changes before layout. A building staked from a superseded plan is precisely wrong. The layout plan and control list are reviewed together at mobilization.</p>"
    },
    {
      "heading": "Batter boards and offsets",
      "html": "<p>Batter boards are horizontal boards on posts set outside the excavation, carrying string lines that mark wall and grid lines. Because they sit outside the digging, lines can be removed for excavation and replaced exactly. Offset stakes similarly preserve points that construction would destroy.</p>\n<p>Strings let crews check forms and walls continuously, not just at staking. Managers verify batter board stability and string tension, and re-check lines after equipment passes. A bumped batter board silently moves every wall that trusts it.</p>"
    },
    {
      "heading": "Squaring with 3-4-5",
      "html": "<p>The 3-4-5 triangle checks right angles: mark 3 units along one line and 4 along the other; the diagonal between marks must be 5 units for a square corner. Multiples such as 6-8-10 or 9-12-15 scale the check to larger foundations with better accuracy.</p>\n<p>The method works because 3² + 4² = 5². Managers use it as an independent check on instrument layout, not a replacement for it. A corner that passes both coordinate layout and a 3-4-5 check is trustworthy.</p>"
    },
    {
      "heading": "Diagonal checks",
      "html": "<p>Rectangles have equal diagonals, so measuring both diagonals of a staked foundation checks squareness across the whole shape. For a 30 ft × 40 ft rectangle, each diagonal should be 50 ft. Unequal diagonals mean the shape is a parallelogram, not a rectangle.</p>\n<p>Diagonal checks catch errors that side measurements miss. Managers require diagonal measurements recorded before excavation and again on forms before concrete. The check costs minutes and prevents walls that meet at wrong angles for the life of the building.</p>"
    },
    {
      "heading": "Layout sequence and checks",
      "html": "<p>Typical sequence: stake corners, set batter boards, excavate, re-establish lines, set forms, check forms against lines and diagonals, then pour. Each step checks the previous one. Anchor bolts and embeds get their own verification against templates and drawings.</p>\n<p>Managers hold pours until layout checks pass. Concrete freezes layout errors permanently, while stakes and forms can still move. Documented checks — who measured, what values, what tolerance — turn layout from memory into evidence.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "gridline",
      "def": "a reference line organizing building dimensions and structure"
    },
    {
      "term": "batter board",
      "def": "a board outside excavation carrying layout string lines"
    },
    {
      "term": "offset stake",
      "def": "a stake preserving a point's position from a safe distance"
    },
    {
      "term": "3-4-5 method",
      "def": "a right-angle check using a 3-4-5 triangle"
    },
    {
      "term": "diagonal check",
      "def": "comparing rectangle diagonals to verify squareness"
    },
    {
      "term": "anchor bolt",
      "def": "a bolt cast in concrete to connect structure above"
    }
  ],
  "video": {
    "title": "How to Build a Pole Barn Shop — Building Layout with Batter Boards and String",
    "embedUrl": "https://www.youtube.com/embed/sXNf8dbR8R8",
    "note": "Watch batter boards and strings preserve layout through excavation, then run the diagonal check yourself.",
    "more": [
      {
        "title": "The 3-4-5 Method",
        "embedUrl": "https://www.youtube.com/embed/NgVb-As5JHk",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "How to Use a Laser Level for Beginners",
        "embedUrl": "https://www.youtube.com/embed/qsmbw_9wiDQ",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> A foundation is 24 ft × 32 ft. Compute the diagonal.</p>",
      "solution": "<p><strong>Answer:</strong> √(24² + 32²) = √(576 + 1,024) = √1,600 = <strong>40 ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Using 3-4-5 scaled by 4, state the three measurements.</p>",
      "solution": "<p><strong>Answer:</strong> 3×4 = <strong>12 ft</strong>, 4×4 = <strong>16 ft</strong>, 5×4 = <strong>20 ft</strong> diagonal.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A rectangle measures 30 ft × 40 ft. Diagonals read 50.0 ft and 50.6 ft. What does the manager conclude?</p>",
      "solution": "<p><strong>Answer:</strong> Diagonals should both be √(30²+40²) = 50 ft. The 0.6 ft difference means the layout is <strong>out of square</strong> and must be corrected before work proceeds.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A wall line runs 60 ft; gridlines are spaced 20 ft. How many interior gridlines fall between the ends?</p>",
      "solution": "<p><strong>Answer:</strong> Intervals: 60 ÷ 20 = 3. Interior lines: 3 − 1 = <strong>2</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Explain in three sentences why batter boards sit outside the excavation.</p>",
      "solution": "<p><strong>Answer:</strong> Excavation would destroy stakes placed on the building lines. Batter boards preserve the lines from safe ground. Strings can be restrung after digging to recover exact positions.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> A 9-12-15 check measures the diagonal at 15.2 ft. Is the corner square? Explain.</p>",
      "solution": "<p><strong>Answer:</strong> A square corner requires exactly 15 ft. At 15.2 ft the corner is <strong>not square</strong> and must be adjusted.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Equal diagonals in a four-sided layout indicate what?",
      "choices": [
        "A rectangle (square corners)",
        "A circle",
        "A triangle",
        "Nothing"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Rectangles have equal diagonals; unequal diagonals reveal out-of-square layout."
    },
    {
      "q": "A 6 ft × 8 ft rectangle has what diagonal?",
      "choices": [
        "12 ft",
        "10 ft",
        "14 ft",
        "48 ft"
      ],
      "answer": 1,
      "explanation": "Correct: (b). √(36 + 64) = √100 = 10 ft."
    },
    {
      "q": "The 3-4-5 method checks what?",
      "choices": [
        "Elevation",
        "Distance only",
        "Right angles",
        "Soil density"
      ],
      "answer": 2,
      "explanation": "Correct: (c). A 3-4-5 triangle confirms a 90-degree corner."
    },
    {
      "q": "Batter boards are placed outside excavation so that what holds?",
      "choices": [
        "They stay dry",
        "They cost less",
        "Strings stay short",
        "Layout lines survive digging and can be restrung"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Offset boards preserve lines while excavation destroys the original stakes."
    },
    {
      "q": "A 15 ft × 20 ft foundation diagonal should be what?",
      "choices": [
        "25 ft",
        "30 ft",
        "35 ft",
        "300 ft"
      ],
      "answer": 0,
      "explanation": "Correct: (a). √(225 + 400) = √625 = 25 ft."
    },
    {
      "q": "Layout should be checked against which drawing revision?",
      "choices": [
        "Any revision",
        "The current issued revision",
        "The first revision",
        "The bid set only"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Staking from superseded drawings builds the wrong building precisely."
    },
    {
      "q": "Diagonals read 41.0 ft and 41.0 ft on a rectangle. The layout is what?",
      "choices": [
        "Out of square",
        "A parallelogram",
        "Square within measurement",
        "Unmeasurable"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Equal diagonals indicate square corners."
    },
    {
      "q": "Anchor bolts are verified before concrete because what?",
      "choices": [
        "They are heavy",
        "They rust",
        "Forms hide drawings",
        "Concrete fixes their position permanently"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Once concrete sets, misplaced bolts require costly correction."
    }
  ],
  "studyGuide": "<h3>Building Layout — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Building layout stakes gridlines and corners from control using current drawings. Batter boards and offset stakes preserve lines through excavation. The 3-4-5 triangle checks corners and equal diagonals check whole rectangles — a 30 × 40 ft foundation must show 50 ft diagonals. Layout is verified at staking, on forms, and before concrete, because concrete makes errors permanent.</p>\n<p><strong>Self-check:</strong> Explain each key term in plain words and work one assignment problem without looking. If you can do both, you have this module.</p>"
};
