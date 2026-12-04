// cman106 - Module 7: Columns & Buckling
module.exports = {
  "number": 7,
  "slug": "columns-and-buckling",
  "title": "Columns & Buckling",
  "estTime": "3-4 hours",
  "objectives": [
    "Explain how columns carry axial load.",
    "Describe buckling and why slender columns fail by bending.",
    "Explain effective length and bracing in plain terms.",
    "Compute average compressive stress in a column.",
    "Describe field conditions that reduce column capacity."
  ],
  "sections": [
    {
      "heading": "Columns carry load axially",
      "html": "<p>Columns transfer vertical loads from beams and floors to foundations, working mainly in compression. Short, stocky columns fail by crushing when compressive stress reaches material strength. Average stress is load divided by cross-sectional area, the same stress formula as before.</p>\n<p>Real columns also face bending from eccentric loads and frame action. Pure axial load is the textbook case; connections and alignment decide how close reality comes. Managers protect column alignment and connections because eccentricity quietly adds bending.</p>"
    },
    {
      "heading": "Buckling: failure by bending",
      "html": "<p>Slender columns fail by buckling: under axial load they bow sideways suddenly, long before material crushing stress is reached. Buckling load drops rapidly as length increases and rises with stiffness and section shape. The failure is sudden, which is why bracing matters so much.</p>\n<p>A yardstick pressed end to end bows and snaps; the same material in a short block crushes slowly. Columns behave the same way at building scale. Managers recognize unbraced length as capacity: anything that lengthens it weakens the column.</p>"
    },
    {
      "heading": "Effective length and bracing",
      "html": "<p>Effective length adjusts actual length for end conditions and bracing. Bracing at mid-height can halve effective length and multiply buckling capacity roughly fourfold. Walls, floors, and cross-bracing all brace columns when connected as designed.</p>\n<p>Construction stages are vulnerable: columns erected before floors and bracing connect them have long unbraced lengths. Temporary bracing during erection is structural, not housekeeping. Managers sequence erection so columns are braced before they are loaded.</p>"
    },
    {
      "heading": "Slenderness in plain terms",
      "html": "<p>Slenderness compares effective length with section size. Higher slenderness means lower buckling capacity. Engineers compute capacity from slenderness curves for each material; managers need the direction of the relationship: longer and thinner is weaker, shorter and braced is stronger.</p>\n<p>Section shape matters: material placed away from the center resists buckling better, which is why tubes and wide-flange shapes serve as columns. Damage that dents or bends a column reduces capacity beyond the visible harm.</p>"
    },
    {
      "heading": "Field conditions that hurt columns",
      "html": "<p>Impact damage, corrosion, unauthorized holes, removed bracing, and loads applied eccentrically all reduce column capacity. Fire protection loss matters because heated steel loses strength and stiffness. Any of these conditions warrants engineering review before loading continues.</p>\n<p>Managers inspect columns after impacts and before enclosing them. Plumbness checks confirm alignment within tolerance. A column is a single point of failure for everything above it, so its protection deserves disproportionate attention.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "column",
      "def": "a vertical member carrying mainly axial compression"
    },
    {
      "term": "buckling",
      "def": "sudden sideways bowing of a slender member under compression"
    },
    {
      "term": "effective length",
      "def": "length adjusted for end conditions and bracing"
    },
    {
      "term": "slenderness",
      "def": "the ratio comparing effective length with section size"
    },
    {
      "term": "axial load",
      "def": "load applied along a member's length"
    },
    {
      "term": "eccentricity",
      "def": "offset of a load from a member's center, causing bending"
    }
  ],
  "video": {
    "title": "An Introduction to Stress and Strain",
    "embedUrl": "https://www.youtube.com/embed/aQf6Q8t1FQE",
    "note": "Watch compression behavior explained, then identify what braces each column in the examples.",
    "more": [
      {
        "title": "How to Read Structural Steel Drawings: A Practical 7-Step Workflow",
        "embedUrl": "https://www.youtube.com/embed/tFxZCUBqaMw",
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
      "prompt": "<p><strong>Problem 1.</strong> A column carries 120,000 lb on 10 sq in. Compute average compressive stress.</p>",
      "solution": "<p><strong>Answer:</strong> 120,000 ÷ 10 = <strong>12,000 psi</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Bracing at mid-height halves effective length. Buckling capacity varies with 1/L². By what factor does capacity increase?</p>",
      "solution": "<p><strong>Answer:</strong> (1 ÷ (0.5)²) = <strong>4 times</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A column 12 ft tall is braced at mid-height. What is its unbraced length between braces?</p>",
      "solution": "<p><strong>Answer:</strong> 12 ÷ 2 = <strong>6 ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Load 200 kips on 16 sq in. Compute stress in ksi.</p>",
      "solution": "<p><strong>Answer:</strong> 200 ÷ 16 = <strong>12.5 ksi</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Explain in three sentences why a slender column buckles before crushing.</p>",
      "solution": "<p><strong>Answer:</strong> Axial load on a slightly imperfect slender column creates bending as it bows. Bending grows deflection, which grows bending further. The column fails by instability at stress below material crushing strength.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Effective length doubles from 10 ft to 20 ft. Capacity varies with 1/L². What fraction of original capacity remains?</p>",
      "solution": "<p><strong>Answer:</strong> (10/20)² = <strong>1/4</strong> of original capacity.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Buckling is best described as what?",
      "choices": [
        "Sudden sideways bowing under compression",
        "Crushing of material",
        "Stretching",
        "Shear sliding"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Slender columns bow sideways suddenly under axial load."
    },
    {
      "q": "150,000 lb on 12.5 sq in. gives what stress?",
      "choices": [
        "10,000 psi",
        "12,000 psi",
        "15,000 psi",
        "18,750 psi"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 150,000 ÷ 12.5 = 12,000 psi."
    },
    {
      "q": "Halving effective length changes buckling capacity by what factor?",
      "choices": [
        "×2",
        "×½",
        "×4",
        "×¼"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Capacity follows 1/L², so halving length quadruples capacity."
    },
    {
      "q": "A 16 ft column braced at thirds has unbraced segments of about what?",
      "choices": [
        "4 ft",
        "8 ft",
        "16 ft",
        "5.33 ft"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 16 ÷ 3 ≈ 5.33 ft between braces."
    },
    {
      "q": "Higher slenderness means what for capacity?",
      "choices": [
        "Lower buckling capacity",
        "Higher capacity",
        "No change",
        "More ductility"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Slender columns buckle at lower loads."
    },
    {
      "q": "80 kips on 8 sq in. gives what stress?",
      "choices": [
        "8 ksi",
        "10 ksi",
        "16 ksi",
        "80 ksi"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 80 ÷ 8 = 10 ksi."
    },
    {
      "q": "Eccentric column loading adds what effect?",
      "choices": [
        "Tension only",
        "Buckling immunity",
        "Bending in addition to compression",
        "Higher capacity"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Off-center loads bend the column while compressing it."
    },
    {
      "q": "During erection, columns are most vulnerable because what holds?",
      "choices": [
        "Loads are absent",
        "Steel is stronger",
        "Wind stops",
        "Bracing and floors are not yet connected"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Unbraced lengths are longest before the frame is completed."
    }
  ],
  "studyGuide": "<h3>Columns & Buckling — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Columns carry axial compression, but slender ones fail by buckling — sudden sideways bowing below crushing stress. Capacity follows effective length squared, so mid-height bracing roughly quadruples buckling strength. Average stress is load over area, while eccentricity adds bending. Erection stages, impact damage, and removed bracing are the field conditions managers guard against.</p>\n<p><strong>Self-check:</strong> Explain each key term in plain words and work one assignment problem without looking. If you can do both, you have this module.</p>"
};
