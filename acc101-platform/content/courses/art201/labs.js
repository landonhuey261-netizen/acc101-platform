// art201 - Studio Labs
module.exports = [
  {
    "id": "portfolio-planning-lab",
    "title": "Portfolio Planning Lab",
    "introHtml": "<p><strong>Case — a portfolio plan under review.</strong> A student has drafted a capstone portfolio plan, but several lines were written from hope instead of facts: firing dates guessed, a weak favorite protected, captions skipped. Audit the plan decision by decision: purpose first, inventory second, schedule backward — and check every call before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Purpose first.</strong> Before judging any line: read the purpose sentence. Every selection, sequence, and schedule decision traces back to it. A plan without a purpose is a storage box with a cover. The first scored row tests that discipline. This lab teaches knowledge and decision-making only; the app cannot see or verify any portfolio.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each call on paper before entering it. In portfolio planning, the written reason is the check.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "PURPOSE CALL — Before selecting any piece, what must be written first? 1) The artist statement 2) The purpose sentence naming work, skills, and audience 3) The caption list 4) The contents page",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pf_purpose_first",
            "expected": 2,
            "hint": "The purpose sentence governs selection, sequence, and count. Statements and captions follow it."
          }
        ]
      },
      {
        "label": "A portfolio is judged largely by: 1) Its largest piece 2) Its oldest piece 3) Its weakest included piece 4) Its total piece count",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pf_weakest",
            "expected": 3,
            "hint": "Quality over quantity: one weak piece lowers opinion of the whole set."
          }
        ]
      },
      {
        "label": "COMPUTED — The plan promises drawings, paintings, and pottery with at least two finished pieces per medium. Enter the minimum total piece count.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pf_min_pieces",
            "expected": 6,
            "hint": "Three media times two pieces each equals six finished pieces minimum."
          }
        ]
      },
      {
        "label": "Inventory line: a greenware bowl with unknown clay. Correct handling: 1) Schedule it as finished pottery 2) Set it aside until the clay is identified 3) Glaze it immediately 4) Photograph it as the pottery closer",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pf_unknown_clay",
            "expected": 2,
            "hint": "Unknown clay cannot be glaze-planned safely; identification comes first."
          }
        ]
      },
      {
        "label": "Two drawings prove the same skill at the same level. Selection: 1) Keep both 2) Keep the older 3) Keep the stronger, cut the duplicate 4) Keep the longer-made",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pf_duplicate",
            "expected": 3,
            "hint": "Duplicates add length without argument; the stronger piece carries the skill."
          }
        ]
      },
      {
        "label": "Sequence: the opening piece should be: 1) The earliest work 2) A quiet warm-up 3) Among the strongest and most representative 4) The piece with the longest caption",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pf_opener",
            "expected": 3,
            "hint": "The first piece creates the first impression and carries the most weight."
          }
        ]
      },
      {
        "label": "A beloved early sketch weakens the set. Correct disposition: 1) Include it for effort 2) Hide it mid-sequence 3) Cut it to the cut pile as a study 4) Present it as finished",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pf_beloved_weak",
            "expected": 3,
            "hint": "Selection criteria govern inclusion; cut pieces remain valued studies."
          }
        ]
      },
      {
        "label": "COMPUTED — Exam I has 60 questions and passes at 70%. Enter the number of correct answers needed.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pf_exam1_pass",
            "expected": 42,
            "hint": "70% of 60 is 42 correct answers."
          }
        ]
      },
      {
        "label": "Backward scheduling places first: 1) Photography day 2) Caption writing 3) Studio firing dates with drying and cooling 4) The artist statement",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pf_backward",
            "expected": 3,
            "hint": "Firings carry the longest lead times, so the calendar is built around them."
          }
        ]
      },
      {
        "label": "A caption block must include: 1) Price 2) Title, medium, size, and date 3) A friend's review 4) Kiln brand",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pf_caption",
            "expected": 2,
            "hint": "Title, medium, size, and date identify every piece for any viewer."
          }
        ]
      },
      {
        "label": "A selected painting fails its revision. The plan's next move: 1) Abandon the portfolio 2) Substitute from the written reserve order 3) Present it unfinished 4) Add duplicates",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pf_reserve",
            "expected": 2,
            "hint": "Reserve order turns failures into planned substitutions."
          }
        ]
      },
      {
        "label": "The plan's honest-limit line states: 1) The app will grade the portfolio 2) A certificate follows 3) The portfolio is self-checked; the app cannot verify it 4) Credit is granted",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pf_honest_limit",
            "expected": 3,
            "hint": "No certification or credit exists, and the app cannot see artwork."
          }
        ]
      }
    ]
  },
  {
    "id": "studio-kiln-readiness-lab",
    "title": "Studio & Kiln Readiness Lab",
    "introHtml": "<p><strong>Case — a kiln load under review.</strong> A studio shelf is loaded for a glaze firing, but the firing card shows gaps: a glazed foot, a guessed cone, a plan to open the kiln early. Audit the load decision by decision: cones, heatwork, clean feet, full cooling — and check every call before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Maker's range first.</strong> Before judging any row: check the clay and glaze makers' stated cone ranges. General charts give typical ranges; the maker's range wins, every time. The first scored row tests that discipline. This lab teaches knowledge only; pottery needs real studio and kiln access, which the app does not provide.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Name the cone and range behind each row before answering. In kiln work, the card is the check.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "RANGE CALL — A glaze label states cone 5–6 but a general chart suggests cone 6 only. Which governs? 1) The chart 2) The maker's stated range 3) The kiln display 4) Habit",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "kiln_maker_wins",
            "expected": 2,
            "hint": "The clay and glaze maker's stated range wins over general charts."
          }
        ]
      },
      {
        "label": "The typical bisque range is: 1) Cone 5–6, ~2167–2232°F 2) Cone 06–04, ~1830–1945°F 3) Cone 9–10, ~2300°F+ 4) Cone 022–010",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "kiln_bisque_range",
            "expected": 2,
            "hint": "Bisque commonly runs cone 06–04, roughly 1830–1945°F."
          }
        ]
      },
      {
        "label": "The mid-fire glaze range is: 1) Cone 06–04 2) Cone 9–10 3) Cone 5–6, ~2167–2232°F 4) Cone 022–010",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "kiln_midfire_range",
            "expected": 3,
            "hint": "Mid-fire stoneware commonly fires cone 5–6, roughly 2167–2232°F."
          }
        ]
      },
      {
        "label": "COMPUTED — A firing ends at 8:00 p.m. Cooling needs 12–24 hours. Enter the earliest safe opening hour count: enter the minimum cooling hours.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "kiln_cooling_min",
            "expected": 12,
            "hint": "Most kilns need 12–24 hours of cooling; the minimum is 12."
          }
        ]
      },
      {
        "label": "Pyrometric cones measure: 1) Temperature instantly 2) Heatwork — temperature over time 3) Voltage 4) Glaze color",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "kiln_heatwork",
            "expected": 2,
            "hint": "Cones bend from absorbed heatwork, matching what ware experiences."
          }
        ]
      },
      {
        "label": "A glazed foot found during loading: 1) Load it anyway 2) Trust kiln wash 3) Remove the piece and wipe the foot clean 4) Add more glaze",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "kiln_glazed_foot",
            "expected": 3,
            "hint": "Glaze never touches shelves; molten glaze fuses ware to the shelf."
          }
        ]
      },
      {
        "label": "Cone 06 compared with cone 6 is: 1) The same cone 2) Hotter 3) Far cooler — the leading zero matters 4) High-fire",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "kiln_cone_zero",
            "expected": 3,
            "hint": "Cone 06 is bisque-range; cone 6 is mid-fire. The zero matters."
          }
        ]
      },
      {
        "label": "COMPUTED — Exam II has 40 questions and passes at 70%. Enter the number of correct answers needed.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "kiln_exam2_pass",
            "expected": 28,
            "hint": "70% of 40 is 28 correct answers."
          }
        ]
      },
      {
        "label": "A crackle network across cooled glaze is: 1) Pinholing 2) Crawling 3) Crazing 4) Bloating",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "kiln_crazing",
            "expected": 3,
            "hint": "Crazing means the glaze shrank more than the clay on cooling."
          }
        ]
      },
      {
        "label": "Bare patches where glaze pulled away indicate: 1) Crawling from dust or over-thick glaze 2) Crazing 3) Perfect maturity 4) Underfiring only",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "kiln_crawling",
            "expected": 1,
            "hint": "Crawling follows dusty bisque, grease, or excessive thickness."
          }
        ]
      },
      {
        "label": "Opening the kiln after 4 hours to save time risks: 1) Nothing 2) Thermal shock — crazing or cracks 3) Better color 4) Faster cooling later",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "kiln_early_open",
            "expected": 2,
            "hint": "Cooling takes 12–24 hours; early opening shocks ware."
          }
        ]
      },
      {
        "label": "A crazed mug planned for food use: 1) Present as food-safe 2) Seal with polish 3) Label decorative or retire it 4) Hide the crackle",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "kiln_food_safe",
            "expected": 3,
            "hint": "Crazed ware is not presented as food-safe; label or retire it."
          }
        ]
      }
    ]
  }
];
