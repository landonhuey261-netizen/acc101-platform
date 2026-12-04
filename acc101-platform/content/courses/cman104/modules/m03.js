// cman104 - Module 3: Concrete Testing & Quality
module.exports = {
  "number": 3,
  "slug": "concrete-testing-and-quality",
  "title": "Concrete Testing & Quality",
  "estTime": "3-4 hours",
  "objectives": [
    "Describe slump, air content, and cylinder tests and what each one proves.",
    "Explain how cylinders are made, cured, and broken.",
    "Judge test results against a specification without overreacting to one number.",
    "Compute cylinder strength from failure load and area.",
    "Describe common causes of low strength and surface defects."
  ],
  "sections": [
    {
      "heading": "Fresh concrete tests",
      "html": "<p>Fresh concrete is tested while it can still be changed. The slump test measures consistency: a cone of concrete is lifted and the drop is measured in inches. Air content testing checks the volume of tiny air bubbles, which matters where freezing occurs. Temperature and unit weight checks complete the usual fresh-concrete picture.</p>\n<p>These tests are fast and cheap, which is their value. A slump outside the specified range warns the crew before the concrete is in the forms. Managers insist tests happen at the point of placement, on a regular schedule, and whenever the mix looks different.</p>"
    },
    {
      "heading": "Cylinders and compressive strength",
      "html": "<p>For strength testing, fresh concrete is cast into cylinders, cured under controlled conditions, and crushed in a lab press. Strength is the failure load divided by the cylinder's cross-sectional area, reported in pounds per square inch. Most specifications judge strength at 28 days, with earlier breaks used as progress checks.</p>\n<p>Cylinder care matters as much as the press. Cylinders left in the sun, dropped, or cured dry can break low even when the structure is fine. Good managers track cylinder IDs to truckloads and placements so a low result can be traced to a specific part of the work.</p>"
    },
    {
      "heading": "Reading results like a manager",
      "html": "<p>One low cylinder is a signal to investigate, not automatic proof the structure must come out. Specifications usually judge strength by averages of tests and set a floor no single test may fall below. Patterns matter: several results trending down point to a mix or curing problem, while one odd result may point to a damaged cylinder.</p>\n<p>When results fall short, engineers may order cores drilled from the structure or load tests before deciding on repair or removal. The manager's job is to preserve records, keep the affected area identified, and avoid covering questionable work with finishes until the decision is made.</p>"
    },
    {
      "heading": "Why concrete fails tests",
      "html": "<p>Low strength usually traces to a short list of causes: too much water, poor curing, cold or hot weather effects, contaminated aggregates, or testing errors. Surface defects have their own causes — plastic shrinkage cracks from rapid drying, honeycombing from poor consolidation, and scaling from weak surfaces or deicing exposure.</p>\n<p>Most causes are visible during placement to someone watching. Vibration that never reaches a corner, water added without record, and curing that starts a day late all leave fingerprints. Managers prevent defects by staffing placement properly and enforcing the boring steps: test, consolidate, cure, protect.</p>"
    },
    {
      "heading": "Records that protect everyone",
      "html": "<p>Concrete quality is proved by records: batch tickets, test reports, cylinder logs, weather notes, and placement maps showing which truck went where. Months later, these records answer questions no memory can. Complete records also make fair decisions possible when a result is disputed.</p>\n<p>A practical system is simple: one log per pour, filled in the same day, with tickets and test results attached. Managers review the log before the next pour, not at the end of the job. Small habits like this separate controlled work from hopeful work.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "slump",
      "def": "a measure of fresh concrete consistency, in inches of drop"
    },
    {
      "term": "compressive strength",
      "def": "failure load divided by loaded area, usually in psi"
    },
    {
      "term": "cylinder",
      "def": "a cast concrete sample cured and crushed to measure strength"
    },
    {
      "term": "honeycombing",
      "def": "voids in hardened concrete from poor consolidation"
    },
    {
      "term": "core",
      "def": "a drilled sample taken from hardened concrete for testing"
    },
    {
      "term": "consolidation",
      "def": "vibrating or rodding fresh concrete to remove trapped air voids"
    }
  ],
  "video": {
    "title": "Cast-in-Place Concrete: From Spans to Slump Tests",
    "embedUrl": "https://www.youtube.com/embed/NvuP0add1fg",
    "note": "Watch for how fresh-concrete checks are actually performed, then match each check to what it can and cannot prove.",
    "more": [
      {
        "title": "Curing Concrete",
        "embedUrl": "https://www.youtube.com/embed/SSSHSZfRh3s",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "Introduction to Concrete Mix Design",
        "embedUrl": "https://www.youtube.com/embed/rv-JwoRfV0E",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> A 6-inch-diameter cylinder (area 28.27 sq in.) fails at 127,200 lb. Compute its strength.</p>",
      "solution": "<p><strong>Answer:</strong> Strength = 127,200 ÷ 28.27 = <strong>4,500 psi</strong> (approximately).</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Two cylinders break at 3,900 psi and 4,100 psi. What is their average, and does it meet a 4,000 psi specification on average?</p>",
      "solution": "<p><strong>Answer:</strong> Average: (3,900 + 4,100) ÷ 2 = <strong>4,000 psi</strong>. Yes, the average exactly meets 4,000 psi, though any single-test floor in the specification must also be checked.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A slump test shows 2 inches where the specification allows 3 to 5 inches. State two likely causes and the manager's next step.</p>",
      "solution": "<p><strong>Answer:</strong> Likely causes: a stiff load from low water content or long haul time. Next step: <strong>hold placement decisions to the specification</strong> — check the batch ticket and mix design, and add water only within the approved design limits with the amount recorded.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A 4-inch-diameter cylinder has an area of 12.57 sq in. and fails at 56,550 lb. Compute strength.</p>",
      "solution": "<p><strong>Answer:</strong> 56,550 ÷ 12.57 = <strong>4,500 psi</strong> (approximately).</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Cylinders from a pour were left uncured in hot sun for two days and broke low. Explain why the structure might still be acceptable and what evidence would help.</p>",
      "solution": "<p><strong>Answer:</strong> The cylinders were not cured like the structure, so they may understate in-place strength. Cores drilled from the structure, plus batch and curing records, give better evidence for the engineer's decision.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> A pour uses 9 trucks. Testing is required on the first truck and every third truck after. How many trucks get tested?</p>",
      "solution": "<p><strong>Answer:</strong> Trucks 1, 4, and 7 are tested: <strong>3 trucks</strong>. (Counting: 1st, then 1+3=4th, then 4+3=7th; the next would be the 10th, beyond this pour.)</p>"
    }
  ],
  "quiz": [
    {
      "q": "What does the slump test measure?",
      "choices": [
        "Fresh concrete consistency",
        "Hardened strength",
        "Air bubble size",
        "Cement content"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Slump measures how much a cone of fresh concrete drops, indicating consistency."
    },
    {
      "q": "A cylinder fails at 113,100 lb with an area of 28.27 sq in. Its strength is about what?",
      "choices": [
        "3,000 psi",
        "4,000 psi",
        "5,000 psi",
        "6,000 psi"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 113,100 ÷ 28.27 = 4,000 psi (approximately)."
    },
    {
      "q": "Why are cylinders cured under controlled conditions?",
      "choices": [
        "To make them stronger than the structure",
        "To save time",
        "So results reflect the mix, not field mishandling",
        "To change their color"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Standard curing isolates mix quality; mishandled cylinders can break low even when the structure is sound."
    },
    {
      "q": "Honeycombing in a wall most often points to what?",
      "choices": [
        "Too much curing",
        "Excess cement",
        "Cold weather only",
        "Poor consolidation during placement"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Honeycombing is voids left when fresh concrete is not vibrated or rodded into place properly."
    },
    {
      "q": "Two breaks read 3,800 and 4,200 psi. Their average is what?",
      "choices": [
        "4,000 psi",
        "3,900 psi",
        "4,100 psi",
        "4,200 psi"
      ],
      "answer": 0,
      "explanation": "Correct: (a). (3,800 + 4,200) ÷ 2 = 4,000 psi."
    },
    {
      "q": "What is a concrete core?",
      "choices": [
        "A steel bar",
        "A drilled sample from hardened concrete",
        "A type of admixture",
        "A form tie"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Cores are drilled from the structure itself when in-place strength must be checked."
    },
    {
      "q": "Air content testing matters most where concrete faces what?",
      "choices": [
        "High wind",
        "Heavy traffic only",
        "Freeze-thaw cycles",
        "Salt water only"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Entrained air protects concrete where water in pores freezes and thaws repeatedly."
    },
    {
      "q": "A single low cylinder result should first trigger what?",
      "choices": [
        "Immediate demolition",
        "Ignoring the report",
        "Adding water to the next load",
        "Investigation and review of records and patterns"
      ],
      "answer": 3,
      "explanation": "Correct: (d). One result is a signal to investigate cylinder care, records, and the pattern of other tests before deciding."
    }
  ],
  "studyGuide": "<h3>Concrete Testing & Quality — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Fresh tests — slump, air, temperature — warn crews while concrete can still be corrected. Cylinders measure compressive strength as failure load divided by area, judged mainly at 28 days by averages and floors in the specification. Low results usually trace to excess water, poor curing, weather, contamination, or testing errors, and honeycombing points to poor consolidation. Complete pour records — tickets, tests, placement maps — make fair decisions possible when results are questioned.</p>\n<p><strong>Self-check:</strong> Explain each key term in plain words and work one assignment problem without looking. If you can do both, you have this module.</p>"
};
