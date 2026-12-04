// cman106 - Module 4: Stress, Strain & Material Strength
module.exports = {
  "number": 4,
  "slug": "stress-strain-and-material-strength",
  "title": "Stress, Strain & Material Strength",
  "estTime": "3-4 hours",
  "objectives": [
    "Define stress as force per unit area and compute it.",
    "Define strain as deformation per unit length.",
    "Describe the stress-strain curve: elastic, yield, ultimate, fracture.",
    "Compare strength and stiffness in plain terms.",
    "Explain safety factors and why design stresses stay below failure."
  ],
  "sections": [
    {
      "heading": "Stress: force spread over area",
      "html": "<p>Stress is force divided by the area carrying it: σ = P ÷ A, in pounds per square inch. The same force on a smaller area produces higher stress, which is why thin sections and small bearing areas demand attention. Tension pulls material apart; compression pushes it together; shear slides layers past each other.</p>\n<p>Managers meet stress as capacity language. A member 'overstressed' carries more force per area than allowed. Adding area — a bigger member, a bearing plate — reduces stress without changing the load.</p>"
    },
    {
      "heading": "Strain: deformation measured",
      "html": "<p>Strain is change in length divided by original length, a unitless ratio. A bar stretching 0.02 in. over 10 in. has strain 0.002. Strain is how deformation is measured precisely enough to compare materials and predict movement.</p>\n<p>Stress and strain link through stiffness. In the elastic range, stress equals modulus times strain: σ = Eε. Steel's modulus is high, so it strains little under load; wood and concrete strain more. Stiffness decides deflection; strength decides failure.</p>"
    },
    {
      "heading": "The stress-strain curve",
      "html": "<p>A tension test plots stress against strain. The curve rises straight (elastic behavior, recovery on unloading), reaches yield where permanent deformation begins, climbs to ultimate strength, then falls to fracture. Ductile materials like steel yield visibly before failing; brittle materials break with little warning.</p>\n<p>Yield strength is the practical design landmark for steel because permanent deformation is already failure for most purposes. Managers reading mill certificates now know what the yield number means: the stress where the steel stops springing back.</p>"
    },
    {
      "heading": "Strength versus stiffness",
      "html": "<p>Strength asks how much load a member can carry before failing. Stiffness asks how much it deforms under load. A member can be strong enough and still too flexible — floors that bounce, beams that sag visibly, doors that bind. Both checks belong in design, and both appear in field complaints.</p>\n<p>Material choice trades these properties. Steel is strong and stiff; wood is lighter and more flexible; concrete is strong in compression but cracks in tension. Managers who separate strength from stiffness ask better questions about substitutions.</p>"
    },
    {
      "heading": "Safety factors and allowable stress",
      "html": "<p>Design keeps working stresses below material strength by safety factors that cover load uncertainty, material variation, and consequence of failure. Older allowable-stress methods compare service stress with a fraction of yield; modern methods factor loads and resistances separately. Either way, capacity exceeds demand by a deliberate margin.</p>\n<p>Safety factors are not spare capacity for field improvisation. They cover unknowns already present, not new loads added without engineering. Managers protect margins by refusing unapproved substitutions and added loads, however small they seem.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "stress",
      "def": "force divided by the area carrying it"
    },
    {
      "term": "strain",
      "def": "change in length divided by original length"
    },
    {
      "term": "yield strength",
      "def": "stress where permanent deformation begins"
    },
    {
      "term": "modulus of elasticity",
      "def": "stiffness ratio of stress to strain in the elastic range"
    },
    {
      "term": "ultimate strength",
      "def": "maximum stress a material reaches before fracture"
    },
    {
      "term": "ductility",
      "def": "ability to deform significantly before fracturing"
    }
  ],
  "video": {
    "title": "An Introduction to Stress and Strain",
    "embedUrl": "https://www.youtube.com/embed/aQf6Q8t1FQE",
    "note": "Watch stress and strain measured on a test specimen, then locate yield on the curve.",
    "more": [
      {
        "title": "Understanding Shear Force and Bending Moment Diagrams",
        "embedUrl": "https://www.youtube.com/embed/C-FEVzI8oe8",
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
      "prompt": "<p><strong>Problem 1.</strong> A bar carries 40,000 lb on 2.0 sq in. Compute stress.</p>",
      "solution": "<p><strong>Answer:</strong> 40,000 ÷ 2.0 = <strong>20,000 psi</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> A 20 in. bar stretches 0.04 in. Compute strain.</p>",
      "solution": "<p><strong>Answer:</strong> 0.04 ÷ 20 = <strong>0.002</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Stress is 30,000 psi; modulus is 29,000,000 psi. Compute strain.</p>",
      "solution": "<p><strong>Answer:</strong> 30,000 ÷ 29,000,000 ≈ <strong>0.00103</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A member with yield strength 50,000 psi works at 20,000 psi. What is the simple safety factor against yield?</p>",
      "solution": "<p><strong>Answer:</strong> 50,000 ÷ 20,000 = <strong>2.5</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> A bearing plate spreads 60,000 lb over 30 sq in. Compute bearing stress.</p>",
      "solution": "<p><strong>Answer:</strong> 60,000 ÷ 30 = <strong>2,000 psi</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Explain in three sentences why a strong floor can still feel bouncy.</p>",
      "solution": "<p><strong>Answer:</strong> Strength governs failure; stiffness governs deformation. A floor may carry loads safely yet deflect enough to feel lively. Serviceability, not strength, controls that complaint.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Stress equals what?",
      "choices": [
        "Force ÷ area",
        "Force × area",
        "Area ÷ force",
        "Force ÷ length"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Stress is force divided by the area carrying it."
    },
    {
      "q": "50,000 lb on 2.5 sq in. gives what stress?",
      "choices": [
        "12,500 psi",
        "20,000 psi",
        "25,000 psi",
        "125,000 psi"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 50,000 ÷ 2.5 = 20,000 psi."
    },
    {
      "q": "Strain is defined as what?",
      "choices": [
        "Force ÷ area",
        "Length ÷ force",
        "Change in length ÷ original length",
        "Stress × modulus"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Strain is deformation per unit length."
    },
    {
      "q": "A 10 in. bar stretches 0.03 in. Strain is what?",
      "choices": [
        "0.03",
        "0.3",
        "3",
        "0.003"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 0.03 ÷ 10 = 0.003."
    },
    {
      "q": "Yield strength marks what point?",
      "choices": [
        "Start of permanent deformation",
        "Fracture",
        "Maximum load",
        "Zero strain"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Yield is where the material stops recovering fully on unloading."
    },
    {
      "q": "Bearing 90,000 lb over 45 sq in. gives what stress?",
      "choices": [
        "1,000 psi",
        "2,000 psi",
        "4,500 psi",
        "9,000 psi"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 90,000 ÷ 45 = 2,000 psi."
    },
    {
      "q": "Ductile materials are valued in structures because they do what?",
      "choices": [
        "Fail suddenly",
        "Never yield",
        "Deform visibly before fracture",
        "Ignore loads"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Ductility gives warning and redistributes load before failure."
    },
    {
      "q": "Safety factors exist mainly to cover what?",
      "choices": [
        "Extra profit",
        "Paint thickness",
        "Crew preference",
        "Uncertainty in loads and materials"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Margins cover variability and consequence, not field improvisation."
    }
  ],
  "studyGuide": "<h3>Stress, Strain & Material Strength — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Stress is force over area; strain is deformation over length. Their elastic ratio is stiffness, and the stress-strain curve marks yield, ultimate strength, and fracture. Strength prevents failure while stiffness controls deflection — a member needs both. Safety factors keep working stress below capacity to cover uncertainty, and managers protect those margins against unapproved changes.</p>\n<p><strong>Self-check:</strong> Explain each key term in plain words and work one assignment problem without looking. If you can do both, you have this module.</p>"
};
