// cman109 - Module 2: Work Breakdown Structure
module.exports = {
  "number": 2,
  "slug": "work-breakdown-structure",
  "title": "Work Breakdown Structure",
  "estTime": "3-4 hours",
  "objectives": [
    "Define a work breakdown structure (WBS).",
    "Apply the 100% rule.",
    "Break a project into work packages.",
    "Distinguish WBS from activity list and schedule.",
    "Use WBS codes to organize cost and schedule."
  ],
  "sections": [
    {
      "heading": "The WBS divides the whole job",
      "html": "<p>A work breakdown structure divides total project scope into smaller, manageable pieces arranged in a hierarchy. The top level is the whole project; lower levels split it into phases, systems, or areas; the lowest level holds work packages that can be estimated, scheduled, and assigned.</p>\n<p>The WBS answers \"what work exists?\" before the schedule answers \"when?\" Building activities without a WBS risks forgetting scope, especially management, testing, and closeout work.</p>"
    },
    {
      "heading": "The 100% rule",
      "html": "<p>The 100% rule states that the pieces under any WBS box must add up to all of that box’s work: no gaps, no extras. If a foundation branch lists excavation and footings but omits backfill, the rule is violated. Checking each branch against the rule finds missing scope early.</p>\n<p>The rule also prevents double-counting: the same work cannot sit in two branches. Clean WBS structure lets cost and schedule roll up without duplication.</p>"
    },
    {
      "heading": "Work packages",
      "html": "<p>A work package is the lowest WBS element: small enough to estimate, assign to one responsible party, and track. \"Install level 2 ductwork\" can be a work package; \"build the hospital\" cannot. Size is judged by manageability, not a fixed dollar amount.</p>\n<p>Each work package gets a code, such as 3.2.1, reflecting its place in the hierarchy. Codes link estimate lines, schedule activities, and cost codes into one system.</p>"
    },
    {
      "heading": "WBS, activities, and schedule",
      "html": "<p>The WBS lists deliverables and work; activities are the steps that produce them; the schedule sequences activities in time. One work package may need several activities: form, place, and cure concrete. Confusing the WBS with the schedule produces either missing logic or unmanageable detail.</p>\n<p>A practical flow: WBS first, then activities from work packages, then logic and durations, then dates. Skipping the WBS makes activity lists depend on memory.</p>"
    },
    {
      "heading": "Organizing the WBS",
      "html": "<p>WBS branches can organize by phase (foundation, structure, finishes), by system, by area, or by trade. Construction schedules often organize by area and phase so field progress reads naturally. The organizing principle should match how the job will be managed and reported.</p>\n<p>Whatever principle is chosen, apply it consistently at each level. Mixing principles inside one level creates overlaps and gaps that break the 100% rule.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "work breakdown structure",
      "def": "hierarchical division of total project scope"
    },
    {
      "term": "100% rule",
      "def": "child elements must sum to all parent work"
    },
    {
      "term": "work package",
      "def": "lowest WBS element that can be estimated and assigned"
    },
    {
      "term": "WBS code",
      "def": "number identifying an element’s place in the hierarchy"
    },
    {
      "term": "deliverable",
      "def": "a tangible result the project must produce"
    },
    {
      "term": "scope",
      "def": "total work included in the project"
    },
    {
      "term": "roll-up",
      "def": "summing lower-level values into parent totals"
    }
  ],
  "video": {
    "title": "How to Create a Work Breakdown Structure: A WBS Masterclass",
    "embedUrl": "https://www.youtube.com/embed/PyR2VLP3xnA",
    "note": "Watch for the core ideas of this module in plain language, then connect each example back to the terms and worked problems in the reading.",
    "more": [
      {
        "title": "PM Basics: The WBS Chart Explained in 3 Minutes (Work Breakdown Structure)",
        "embedUrl": "https://www.youtube.com/embed/IZg9XeE2w1I",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "Create WBS Process | Full PMP Exam Prep Training Videos",
        "embedUrl": "https://www.youtube.com/embed/iUh-vXRYHwo",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "6.5 Develop Schedule | PMBOK Video Course",
        "embedUrl": "https://www.youtube.com/embed/ceDrty63cug",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> A WBS branch \"Foundation\" lists excavation and footings only. Name one likely missing element under the 100% rule.</p>",
      "solution": "<p><strong>Answer:</strong> Backfill (or formwork/reinforcing) is missing; children must cover all foundation work.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> WBS code 3.2.1: how many hierarchy levels does the code show?</p>",
      "solution": "<p><strong>Answer:</strong> Three levels: 3, then 3.2, then 3.2.1.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A project WBS has 4 top branches, each split into 3 work packages. Total work packages?</p>",
      "solution": "<p><strong>Answer:</strong> 4 × 3 = 12 work packages.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Convert work package \"pour slab\" into three activities.</p>",
      "solution": "<p><strong>Answer:</strong> Example: set forms, place concrete, cure concrete.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Branch budget $90,000 split into packages $30,000, $35,000, $25,000. Does it satisfy the 100% rule in dollars?</p>",
      "solution": "<p><strong>Answer:</strong> Yes: $30,000 + $35,000 + $25,000 = $90,000.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Packages under a $50,000 branch total $46,000. Missing amount?</p>",
      "solution": "<p><strong>Answer:</strong> $50,000 − $46,000 = $4,000 of scope or budget unassigned.</p>"
    }
  ],
  "quiz": [
    {
      "q": "The WBS primarily defines:",
      "choices": [
        "When work happens",
        "Crew wages",
        "What work exists",
        "Material prices"
      ],
      "answer": 2,
      "explanation": "Correct: (c). The WBS divides scope before scheduling begins."
    },
    {
      "q": "The 100% rule requires child elements to:",
      "choices": [
        "Exceed parent work",
        "Ignore parent work",
        "Equal each other",
        "Sum to all parent work"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Children must cover exactly the parent scope."
    },
    {
      "q": "A work package is:",
      "choices": [
        "The lowest manageable WBS element",
        "The whole project",
        "A calendar",
        "A payment"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Work packages can be estimated and assigned."
    },
    {
      "q": "Packages $20,000 + $30,000 under a $55,000 branch leave unassigned:",
      "choices": [
        "$50,000",
        "$5,000",
        "$0",
        "$55,000"
      ],
      "answer": 1,
      "explanation": "Correct: (b). $55,000 − $50,000 = $5,000."
    },
    {
      "q": "Activities differ from WBS elements because activities:",
      "choices": [
        "Cost nothing",
        "Have no durations",
        "Are steps sequenced in time",
        "Replace scope"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Activities produce work packages in sequence."
    },
    {
      "q": "WBS codes mainly help to:",
      "choices": [
        "Set wages",
        "Approve drawings",
        "Replace logic",
        "Link estimate, schedule, and cost tracking"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Codes tie management systems together."
    },
    {
      "q": "5 branches × 4 packages each equals:",
      "choices": [
        "20 work packages",
        "9 packages",
        "1 package",
        "25 packages"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 5 × 4 = 20."
    },
    {
      "q": "Mixing organizing principles at one WBS level risks:",
      "choices": [
        "Faster work",
        "Gaps and overlaps in scope",
        "Lower cost",
        "Better logic"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Inconsistent structure breaks the 100% rule."
    }
  ],
  "studyGuide": "<h3>Work Breakdown Structure — Quick Reference</h3>\n<p><strong>Core ideas:</strong> WBS: hierarchical scope division; 100% rule: children sum to parent; work package: lowest manageable element; WBS code: hierarchy identifier; deliverable: required result; roll-up: summing to parent totals</p>\n<p><strong>Self-check:</strong> Apply the 100% rule and break scope into work packages. If you can do that without looking, you have this module. Review the worked assignment solutions, then redo one computation from this module without looking at the answer. Recall each key term and formula in your own words before taking the quiz.</p>"
};
