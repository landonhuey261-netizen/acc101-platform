// cman103 - Module 9: Quantities & Data from Models
module.exports = {
  "number": 9,
  "slug": "quantities-and-data-from-models",
  "title": "Quantities & Data from Models",
  "estTime": "3-4 hours",
  "objectives": [
    "Extract quantities from BIM schedules and verify them against drawings.",
    "Explain how model quality controls quantity reliability.",
    "Link quantities to cost and schedule at a conceptual level (5D and 4D).",
    "Audit model quantities with ratio checks and sample recounts.",
    "Describe data handover for operations and maintenance."
  ],
  "sections": [
    {
      "heading": "Schedules as quantity engines",
      "html": "<p>BIM schedules count and measure modeled elements automatically: door counts, wall areas, concrete volumes, equipment lists. Because schedules derive from the same objects as drawings, they update when the model changes. Estimators map schedule fields to cost items, turning model data into priced quantities.</p>\n<p>Automation does not guarantee accuracy. Unmodeled items — fasteners, sealants, temporary work — never appear in schedules. Managers supplement model quantities with takeoff allowances for unmodeled scope and state exclusions explicitly.</p>"
    },
    {
      "heading": "Model quality controls numbers",
      "html": "<p>Quantity reliability follows modeling standards: correct types, levels, phases, and parameters. Walls modeled as generic masses yield areas without assemblies; doors without hardware parameters yield counts without costs. BIM execution plans define parameters estimators need before modeling begins.</p>\n<p>Phase and workset errors corrupt quantities silently: existing walls counted as new, demolished elements priced as installed. Managers audit by phase filters and sample recounts against plans before trusting model totals.</p>"
    },
    {
      "heading": "4D schedule and 5D cost links",
      "html": "<p>Linking model elements to schedule activities creates 4D simulations showing construction sequence over time. Linking quantities to cost databases creates 5D estimates updating with design changes. Both links expose logic errors: elements scheduled before their supports, costs missing unmodeled scope.</p>\n<p>Managers use 4D reviews to test access, crane reach, and phasing with the whole team watching the same sequence. The simulation is a communication tool whose value depends on schedule and model accuracy alike.</p>"
    },
    {
      "heading": "Auditing model quantities",
      "html": "<p>Audits compare model quantities with independent checks: plan counts, ratio benchmarks, prior-project rates. Sample recounts verify schedule logic on a few rooms or bays before scaling trust. Discrepancies trace to modeling errors, filter errors, or genuine design changes — each with a different fix.</p>\n<p>Quantity reports state model version, date, filters, and exclusions. A number without provenance cannot be repriced after revision. Traceability discipline from paper takeoff applies unchanged to models.</p>"
    },
    {
      "heading": "Data for operations",
      "html": "<p>At handover, owners need asset data: equipment tags, capacities, warranties, manuals, and locations. Models enriched with operations parameters become maintenance databases. Requirements are defined early, because retrofitting data at closeout costs far more than capturing it during submittals.</p>\n<p>Managers link submittal approvals to model parameters so installed products match modeled assets. The digital handover mirrors the physical one: verified, complete, and usable by the owner's staff.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "model schedule",
      "def": "an automatic table counting and measuring modeled elements"
    },
    {
      "term": "4D BIM",
      "def": "model elements linked to schedule activities for sequence simulation"
    },
    {
      "term": "5D BIM",
      "def": "model quantities linked to cost data for estimating"
    },
    {
      "term": "parameter",
      "def": "a data field on a model element, such as rating or manufacturer"
    },
    {
      "term": "phase filter",
      "def": "a view or schedule setting separating existing, demolished, and new work"
    },
    {
      "term": "asset data",
      "def": "operations information such as tags, warranties, and manuals"
    },
    {
      "term": "sample recount",
      "def": "manually verifying a subset of model quantities against drawings"
    }
  ],
  "video": {
    "title": "Structural Steel Takeoff: From Drawings to a Defensible Material List",
    "embedUrl": "https://www.youtube.com/embed/Dv-RwOBNf-Y",
    "note": "Compare drawing-based takeoff traceability with the model-schedule audits in this module.",
    "more": [
      {
        "title": "Why Every Building Is Built Twice (BIM Explained)",
        "embedUrl": "https://www.youtube.com/embed/WMt5egh2Tt0",
        "note": "Watch 4D and 5D uses connect models to time and cost."
      },
      {
        "title": "How to update your take-off when drawings are revised | QSKing 2D Tutorial 4",
        "embedUrl": "https://www.youtube.com/embed/VfewiuQhOIw",
        "note": "Notice revision deltas — the same discipline model quantity reports need."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Model schedule: walls total 4,800 sq ft. Sample recount of 3 rooms: model 600, manual 570. Compute sample error percent (manual as truth).</p>",
      "solution": "<p><strong>Step 1:</strong> Error = 600 − 570 = 30. <strong>Step 2:</strong> Percent = 30 ÷ 570 ≈ <strong>5.3% over</strong>. Investigate modeling or filter causes before pricing totals.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Concrete model volume 220 CY; unmodeled waste allowance 5%. Compute order quantity.</p>",
      "solution": "<p><strong>Answer:</strong> 220 × 1.05 = <strong>231 CY</strong>. State the allowance separately from modeled net quantity.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Doors modeled 86; hardware sets priced 80. Compute missing sets and percent missing.</p>",
      "solution": "<p><strong>Step 1:</strong> Missing = 86 − 80 = <strong>6 sets</strong>. <strong>Step 2:</strong> Percent = 6 ÷ 86 ≈ <strong>7.0%</strong>.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Explain two ways phase-filter errors corrupt quantities.</p>",
      "solution": "<p><strong>Answer:</strong> Existing elements counted as new inflate procurement; demolished elements left in new-work schedules price work that will not be built. Filters must match the estimate's phase scope.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> 5D estimate: steel 12,000 lb at $2.50/lb installed. Compute line cost.</p>",
      "solution": "<p><strong>Answer:</strong> 12,000 × $2.50 = <strong>$30,000</strong>. Model quantity times unit price gives the 5D line.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Ratio check: model concrete 180 CY for 9,000 sq ft floor. Compute CY per 100 sq ft.</p>",
      "solution": "<p><strong>Answer:</strong> 180 ÷ 90 = <strong>2.0 CY per 100 sq ft</strong>. Compare with thickness expectations to flag outliers.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Model schedules derive quantities from:",
      "choices": [
        "Bid forms",
        "Permits",
        "Modeled elements and their parameters",
        "Meeting minutes"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Schedules count modeled objects automatically."
    },
    {
      "q": "Net 200 CY plus 5% allowance equals:",
      "choices": [
        "205 CY",
        "200 CY",
        "250 CY",
        "210 CY"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 200 × 1.05 = 210 CY."
    },
    {
      "q": "4D BIM links models to:",
      "choices": [
        "Schedule activities",
        "Cost only",
        "Permits",
        "Warranties only"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 4D adds time; 5D adds cost."
    },
    {
      "q": "Sample: model 520, manual 500. Error percent (manual truth):",
      "choices": [
        "20%",
        "4%",
        "5.2%",
        "2%"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 20 ÷ 500 = 4% over."
    },
    {
      "q": "Unmodeled items in model quantities must be:",
      "choices": [
        "Ignored",
        "Priced at zero",
        "Added by stated allowances",
        "Hidden"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Fasteners and temporary work need explicit allowances."
    },
    {
      "q": "Steel 8,000 lb at $3/lb costs:",
      "choices": [
        "$8,000",
        "$3,000",
        "$11,000",
        "$24,000"
      ],
      "answer": 3,
      "explanation": "Correct: (d). 8,000 × 3 = $24,000."
    },
    {
      "q": "Quantity reports must state:",
      "choices": [
        "Model version, filters, and exclusions",
        "Only totals",
        "Crew names",
        "Weather"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Provenance makes numbers auditable after revisions."
    },
    {
      "q": "Concrete 90 CY over 4,500 sq ft per 100 sq ft is:",
      "choices": [
        "90 CY",
        "2 CY",
        "0.5 CY",
        "20 CY"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 90 ÷ 45 = 2 CY per 100 sq ft."
    }
  ],
  "studyGuide": "<h3>Quantities & Data from Models — Quick Reference</h3>\n<p><strong>Core ideas:</strong> Schedules automate counts; standards control reliability. Add allowances for unmodeled scope, audit by samples and ratios, and report version and filters with every number.</p>\n<p><strong>Self-check:</strong> Compute a sample-recount error percent. If you can do it, you have this module.</p>\n<p><strong>Key-term check:</strong> Define each term without looking — model schedule, 4D BIM, 5D BIM, parameter, phase filter, asset data, sample recount — then connect one term to an assignment problem and explain the connection aloud in plain language. Redo one computation from the assignment from memory and verify each step before moving on.</p>"
};
