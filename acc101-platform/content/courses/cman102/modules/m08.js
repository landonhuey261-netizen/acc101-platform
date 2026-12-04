// cman102 - Module 8: Schedules, Details & Sections
module.exports = {
  "number": 8,
  "slug": "schedules-details-and-sections",
  "title": "Schedules, Details & Sections",
  "estTime": "3-4 hours",
  "objectives": [
    "Read door, window, finish, and equipment schedules completely.",
    "Follow detail callouts and interpret enlarged detail drawings.",
    "Read wall sections and building sections for assembly layers and heights.",
    "Reconcile schedule counts against plan counts.",
    "Explain typical details and when a condition is not typical."
  ],
  "sections": [
    {
      "heading": "Schedules: tables that carry the project",
      "html": "<p>Schedules collect repeated items into tables so each item is defined once. Door schedules list mark, size, type, rating, frame, and hardware set. Window schedules list operation, glazing, and sizes. Finish schedules assign floor, base, wall, and ceiling materials room by room. Equipment schedules state capacities and connections. Plans locate items; schedules define them.</p>\n<p>Reading a schedule means reading every column. A door correct in size but wrong in rating or hardware fails inspection or function. Managers order from schedules, count from plans, and reconcile the two until every scheduled item appears exactly where the plan puts it.</p>"
    },
    {
      "heading": "Details: enlarged truth",
      "html": "<p>Details enlarge small conditions — flashing at a window head, base of a wall, roof edge — at scales large enough to show every layer and fastener. Callouts on plans and sections point to details by number and sheet. A detail governs its condition wherever the callout appears; typical details govern repeating conditions unless noted otherwise.</p>\n<p>Details are where buildings succeed or leak. Waterproofing laps, sealant joints, insulation continuity, and structural connections live in details, not in plans. Managers review details for buildability and sequence: what installs first, what laps over what, and what must be inspected before covering.</p>"
    },
    {
      "heading": "Wall and building sections",
      "html": "<p>Wall sections cut vertically through a wall from footing to roof, showing assembly layers, heights, and connections at each floor. Building sections cut through the whole building, showing floor-to-floor dimensions, stairs, shafts, and roof structure. Sections prove that plans stack correctly in three dimensions.</p>\n<p>Section reading follows the cut marker: find where the plan slices, face the arrow direction, then read layers bottom to top. Heights in section must match elevations and structural framing. Disagreements among the three are RFI material before framing begins.</p>"
    },
    {
      "heading": "Typical versus specific",
      "html": "<p>'Typical' details and notes apply wherever the condition occurs, saving repetition across the set. The trap is assuming typicality where conditions differ: a typical flashing detail at a straight wall may not fit a corner, a parapet, or a material change. Managers verify that each occurrence truly matches the typical condition and flag exceptions for specific details.</p>\n<p>SIM (similar) callouts work the same way: build like the referenced detail with stated differences. Careful readers list the differences explicitly instead of treating similar as identical. Small distinctions — a reversed lap, a deeper sill — decide whether assemblies perform.</p>"
    },
    {
      "heading": "Reconciling counts",
      "html": "<p>Schedule-plan reconciliation is a formal habit. Count door tags on plans by mark; compare with schedule quantities. Count windows by type; compare with elevations. Tally finish areas by room against the finish schedule. Every mismatch is either a drawing error to RFI or a counting error to fix — both cheaper on paper.</p>\n<p>Reconciliation also protects procurement. Hardware sets, glazing types, and equipment tags ordered from reconciled counts arrive complete. Managers keep reconciliation notes with the takeoff so revisions update counts instead of silently breaking them.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "door schedule",
      "def": "a table defining each door mark's size, type, rating, frame, and hardware"
    },
    {
      "term": "detail callout",
      "def": "a marker giving detail number and sheet for an enlarged drawing"
    },
    {
      "term": "wall section",
      "def": "a vertical cut through a wall showing layers and connections from footing to roof"
    },
    {
      "term": "typical detail",
      "def": "a detail governing a repeating condition wherever it occurs"
    },
    {
      "term": "finish schedule",
      "def": "a table assigning floor, wall, base, and ceiling materials by room"
    },
    {
      "term": "hardware set",
      "def": "the group of hinges, locks, closers, and accessories specified for a door"
    },
    {
      "term": "reconciliation",
      "def": "comparing schedule counts with plan counts until they agree"
    }
  ],
  "video": {
    "title": "Sectional Orthographic Projection Problem No.10 - Engineering Drawing",
    "embedUrl": "https://www.youtube.com/embed/OjHuFHNyqvw",
    "note": "Watch how a sectional view is constructed from the cutting plane — the same logic wall sections use.",
    "more": [
      {
        "title": "How To: Reading Construction Blueprints & Plans | #1",
        "embedUrl": "https://www.youtube.com/embed/DSuP4YkaJ40",
        "note": "Follow callouts from plans to details as the presenter navigates the set."
      },
      {
        "title": "How to Read Construction Plans?",
        "embedUrl": "https://www.youtube.com/embed/NJCCPQ9H8c0",
        "note": "Notice schedules and details checks in the step-by-step reading method."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Plans show door marks: A×6, B×4, C×2. The schedule lists A: 6, B: 5, C: 2. Reconcile and state the action.</p>",
      "solution": "<p><strong>Answer:</strong> Mark B mismatches by <strong>1 door</strong> (schedule 5, plans 4). Issue an RFI before ordering hardware; do not assume either source governs silently.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> A finish schedule assigns tile to 3 rooms of 120, 90, and 150 sq ft. Compute total tile area, then add 10% waste.</p>",
      "solution": "<p><strong>Step 1:</strong> Total = 120 + 90 + 150 = <strong>360 sq ft</strong>. <strong>Step 2:</strong> With waste: 360 × 1.10 = <strong>396 sq ft</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> A wall section shows floor-to-floor heights of 12 ft and 11 ft above a 1-ft floor structure zone already included. Compute total height from first floor to second ceiling.</p>",
      "solution": "<p><strong>Answer:</strong> 12 + 11 = <strong>23 ft</strong>. Section heights must reconcile with elevations and structural framing before construction.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Explain the risk of applying a typical flashing detail at a parapet corner without checking.</p>",
      "solution": "<p><strong>Answer:</strong> Corners change lap direction, membrane continuity, and metal jointing; a straight-wall typical detail may not fit. Verify each occurrence matches the typical condition or request a specific detail.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Windows: schedule lists W1×8, W2×6, W3×4. Plans and elevations show W1×8, W2×6, W3×3. Compute scheduled total, shown total, and mismatch.</p>",
      "solution": "<p><strong>Step 1:</strong> Scheduled = 8 + 6 + 4 = <strong>18</strong>. <strong>Step 2:</strong> Shown = 8 + 6 + 3 = <strong>17</strong>. Mismatch = <strong>1 W3 window</strong> to resolve by RFI.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> A detail callout reads 5/A-501. Explain what to open and what to verify there.</p>",
      "solution": "<p><strong>Answer:</strong> Open detail 5 on sheet A-501. Verify assembly layers, dimensions, materials, and sequence against the plan condition that called it out, including whether typical or similar conditions truly match.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Door sizes, ratings, and hardware are defined in:",
      "choices": [
        "The roof plan",
        "The door schedule",
        "The grading plan",
        "The legend only"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Plans locate doors; the schedule defines each mark completely."
    },
    {
      "q": "Tile rooms total 200 sq ft; with 10% waste order area is:",
      "choices": [
        "210 sq ft",
        "200 sq ft",
        "220 sq ft",
        "240 sq ft"
      ],
      "answer": 2,
      "explanation": "Correct: (c). 200 × 1.10 = 220 sq ft."
    },
    {
      "q": "A wall section primarily reveals:",
      "choices": [
        "Room names",
        "Parking layout",
        "Bid prices",
        "Assembly layers and heights from footing to roof"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Wall sections prove vertical stacking and connections."
    },
    {
      "q": "Schedule lists 10 doors; plans show 9 tags. The correct action is:",
      "choices": [
        "RFI the one-door mismatch",
        "Order 10 silently",
        "Order 9 silently",
        "Ignore schedules"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Reconciliation mismatches are resolved in writing before procurement."
    },
    {
      "q": "Floor heights 10 ft and 10 ft stack to:",
      "choices": [
        "10 ft",
        "20 ft",
        "100 ft",
        "15 ft"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Stacked floor-to-floor heights add directly in section."
    },
    {
      "q": "Callout 3/A-501 directs the reader to:",
      "choices": [
        "Sheet A-3, detail 501",
        "Room 501",
        "Detail 3 on sheet A-501",
        "Grid 3"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Callouts give detail number over sheet number."
    },
    {
      "q": "Windows scheduled 14, shown 14, mismatch equals:",
      "choices": [
        "14",
        "28",
        "7",
        "0"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Equal counts reconcile; procurement may proceed."
    },
    {
      "q": "A typical detail governs:",
      "choices": [
        "Every occurrence of that condition unless noted otherwise",
        "Only one location",
        "No locations",
        "Only corners"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Typical details repeat wherever the condition matches; exceptions need specific details."
    }
  ],
  "studyGuide": "<h3>Schedules, Details & Sections — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Plans locate, schedules define, details enlarge, sections stack. Follow every callout, verify typical conditions truly repeat, and reconcile counts until plans and schedules agree.</p>\n<p><strong>Self-check:</strong> Reconcile a door count and decode a detail callout. If you can do both, you have this module.</p>\n<p><strong>Key-term check:</strong> Define each term without looking — door schedule, detail callout, wall section, typical detail, finish schedule, hardware set, reconciliation — then connect one term to an assignment problem and explain the connection aloud in plain language. Redo one computation from the assignment from memory and verify each step before moving on.</p>"
};
