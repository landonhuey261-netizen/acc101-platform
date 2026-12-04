// cman106 - Module 5: Bending & Shear in Beams
module.exports = {
  "number": 5,
  "slug": "bending-and-shear-in-beams",
  "title": "Bending & Shear in Beams",
  "estTime": "3-4 hours",
  "objectives": [
    "Explain how beams carry loads by bending.",
    "Compute maximum moment for a midspan point load.",
    "Compute maximum moment for a uniform load.",
    "Describe shear and where it is largest in simple beams.",
    "Read a shear and moment diagram at a manager level."
  ],
  "sections": [
    {
      "heading": "How beams work",
      "html": "<p>A beam carries transverse loads by bending: top fibers compress, bottom fibers stretch, and the middle neutral axis does neither. Bending moment measures the internal turning effect at a section; shear measures the internal sliding effect. Both vary along the beam and peak at predictable locations.</p>\n<p>Bending explains beam shapes. I-beams place material far from the neutral axis where bending stress is highest. Managers who picture compression on top and tension below understand why notches and holes in the wrong place weaken beams.</p>"
    },
    {
      "heading": "Moment from a point load",
      "html": "<p>For a simply supported beam with point load P at midspan, maximum moment is PL ÷ 4 at the load point. A 20 kip load on a 20 ft span gives M = 20 × 20 ÷ 4 = 100 kip-ft. Moment grows linearly from zero at supports to the peak under the load.</p>\n<p>Off-center loads peak under the load with moment equal to the nearer reaction times its distance. The habit — reactions first, then moment — solves every simple case. Managers use moment magnitude to sense which spans and loads dominate a design.</p>"
    },
    {
      "heading": "Moment from uniform load",
      "html": "<p>A uniform load w on span L produces maximum moment wL² ÷ 8 at midspan. Doubling the span quadruples the moment, which is why long spans demand disproportionately deeper beams. A 1 kip/ft load on 20 ft gives 1 × 400 ÷ 8 = 50 kip-ft.</p>\n<p>The span-squared effect is the single most useful bending intuition for managers. Small span increases are never small structurally. Column removals and longer joist spans change moments dramatically and always need engineering.</p>"
    },
    {
      "heading": "Shear in beams",
      "html": "<p>Shear is the vertical internal force at a section. For simple beams, shear is largest near supports and changes abruptly at point loads. Shear diagrams step down by the load magnitude at each point load and slope under uniform loads. Stirrups in concrete beams and webs in steel beams resist shear.</p>\n<p>Shear failures are sudden, so engineers detail shear capacity carefully near supports. Managers watch for field damage near beam ends — notches, holes, corrosion — because that is where shear demand peaks.</p>"
    },
    {
      "heading": "Reading diagrams like a manager",
      "html": "<p>Shear diagrams plot shear along the beam; moment diagrams plot moment. Moment peaks where shear crosses zero. Diagrams tell managers where a beam works hardest and where reinforcement concentrates. Even without computing values, the shapes reveal whether a diagram is plausible.</p>\n<p>A quick plausibility check: moment is zero at simple supports, peaks near midspan for symmetric loads, and shear sums back to reactions. Diagrams violating these rules contain errors. Managers ask for diagrams when reviewing shoring, staging, or temporary load proposals.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "bending moment",
      "def": "internal turning effect at a beam section"
    },
    {
      "term": "shear",
      "def": "internal vertical force at a beam section"
    },
    {
      "term": "neutral axis",
      "def": "the beam layer with zero bending stress"
    },
    {
      "term": "stirrup",
      "def": "vertical reinforcement resisting shear in concrete beams"
    },
    {
      "term": "moment diagram",
      "def": "a plot of bending moment along a beam"
    },
    {
      "term": "web",
      "def": "the vertical part of an I-beam connecting flanges"
    }
  ],
  "video": {
    "title": "Understanding Shear Force and Bending Moment Diagrams",
    "embedUrl": "https://www.youtube.com/embed/C-FEVzI8oe8",
    "note": "Watch shear and moment diagrams built step by step, then predict where each peaks.",
    "more": [
      {
        "title": "6.4 Shear and Moment Diagrams - Video Lecture - JPM",
        "embedUrl": "https://www.youtube.com/embed/ErqQjGC5rg0",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "SFD and BMD Explained: Simply Supported Beam with Point Load (Easy Step-by-Step for Beginners)",
        "embedUrl": "https://www.youtube.com/embed/WSn7Hn0bv1k",
        "note": "Watch for another clear walkthrough of this module's core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Point load 16 kips at midspan of a 20 ft beam. Compute maximum moment.</p>",
      "solution": "<p><strong>Answer:</strong> M = PL/4 = 16 × 20 ÷ 4 = <strong>80 kip-ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Uniform load 0.8 kips/ft on a 25 ft span. Compute maximum moment.</p>",
      "solution": "<p><strong>Answer:</strong> M = wL²/8 = 0.8 × 625 ÷ 8 = <strong>62.5 kip-ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Span 24 ft, point load 12 kips at 6 ft from left. Reactions were 9 and 3 kips. Compute moment under the load.</p>",
      "solution": "<p><strong>Answer:</strong> M = R_left × 6 = 9 × 6 = <strong>54 kip-ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> A beam span doubles from 15 ft to 30 ft under the same uniform load. By what factor does maximum moment increase?</p>",
      "solution": "<p><strong>Answer:</strong> Moment varies with L²: (30/15)² = <strong>4 times</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Uniform load 2 kips/ft, span 16 ft. Compute support shear (reaction).</p>",
      "solution": "<p><strong>Answer:</strong> R = wL/2 = 2 × 16 ÷ 2 = <strong>16 kips</strong>, which is the shear magnitude at the support.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Explain in three sentences why I-beams have flanges far from the neutral axis.</p>",
      "solution": "<p><strong>Answer:</strong> Bending stress grows with distance from the neutral axis. Flanges place material where stress is highest, gaining strength efficiently. The web mainly carries shear between flanges.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Maximum moment for midspan point load equals what?",
      "choices": [
        "PL/4",
        "PL/2",
        "PL/8",
        "PL²/8"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Midspan point load moment is PL/4."
    },
    {
      "q": "P = 10 kips, L = 12 ft at midspan. Maximum moment is what?",
      "choices": [
        "15 kip-ft",
        "30 kip-ft",
        "60 kip-ft",
        "120 kip-ft"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 10 × 12 ÷ 4 = 30 kip-ft."
    },
    {
      "q": "Uniform load moment formula is what?",
      "choices": [
        "wL/4",
        "wL²/4",
        "wL²/8",
        "wL/2"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Uniform load on a simple span peaks at wL²/8."
    },
    {
      "q": "w = 1 kip/ft, L = 20 ft. Maximum moment is what?",
      "choices": [
        "20 kip-ft",
        "40 kip-ft",
        "100 kip-ft",
        "50 kip-ft"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 1 × 400 ÷ 8 = 50 kip-ft."
    },
    {
      "q": "Shear in a simple beam is largest where?",
      "choices": [
        "Near supports",
        "Midspan",
        "At zero moment",
        "Everywhere equal"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Shear peaks at supports and decreases toward midspan under uniform load."
    },
    {
      "q": "Moment peaks where shear does what?",
      "choices": [
        "Peaks",
        "Crosses zero",
        "Is negative",
        "Equals load"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Maximum moment occurs where the shear diagram crosses zero."
    },
    {
      "q": "Doubling span under uniform load multiplies moment by what?",
      "choices": [
        "2",
        "3",
        "4",
        "8"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Moment follows L², so doubling span quadruples moment."
    },
    {
      "q": "Bending stress is zero at what location?",
      "choices": [
        "Top fiber",
        "Bottom fiber",
        "Supports only",
        "Neutral axis"
      ],
      "answer": 3,
      "explanation": "Correct: (d). The neutral axis carries no bending stress."
    }
  ],
  "studyGuide": "<h3>Bending & Shear in Beams — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Beams bend with compression on top, tension below, and zero stress at the neutral axis. Midspan point loads peak at PL/4; uniform loads peak at wL²/8, so span increases punish moments with the square. Shear peaks near supports and moment peaks where shear crosses zero. Managers read diagram shapes for plausibility and treat span changes as engineering decisions.</p>\n<p><strong>Self-check:</strong> Explain each key term in plain words and work one assignment problem without looking. If you can do both, you have this module.</p>"
};
