// art141 - Studio Labs
module.exports = [
  {
    "id": "cone-temperature-lab",
    "title": "Cone & Temperature Lab",
    "introHtml": "<p>This lab trains the numbers behind every firing decision: bisque cones 06-04 at about 1830-1945°F, mid-fire glaze cones 5-6 at about 2167-2232°F, and high-fire cones 9-10 at about 2300°F and above. Cones measure heatwork — time plus temperature — and clay and glaze maker ranges always win over any general chart.</p>\n<p>Choose the best call at each decision point. Computed rows ask for exact numbers from the verified ranges above. There is no partial credit for almost: kiln decisions reward precision.</p>",
    "taskHtml": "<p><strong>Safety first.</strong> This lab is paper practice. Real firings need real studio access and supervision: kiln heat burns without warning color, and clay and glaze dust are hazards managed by wet methods, ventilation, and product labels. This app cannot see your pots, run your kiln, or grade real ware. Never open a hot kiln; cooling takes 12-24 hours.</p>\n<p>Work each row in order. For choice rows, enter the number of the best option. For computed rows, enter the exact number. Passing is 70.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "1) A clay's maker range is cone 5-6. Your glaze is labeled cone 6. The firing target is: 1) cone 04 2) cone 6 3) cone 10 4) whichever is fastest",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r1",
            "expected": 2,
            "hint": "Maker ranges always win; the glaze and clay agree at cone 6."
          }
        ]
      },
      {
        "label": "2) Bisque firing for that same clay should peak at: 1) cone 6 2) cone 06-04 3) cone 10 4) cone 5",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r2",
            "expected": 2,
            "hint": "Bisque peaks in the cone 06-04 range, about 1830-1945°F."
          }
        ]
      },
      {
        "label": "COMPUTED — 3) Cone 04 peaks near what temperature in °F? Enter the number.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r3",
            "expected": 1945,
            "hint": "Cone 04 is the top of the 1830-1945°F bisque range."
          }
        ]
      },
      {
        "label": "COMPUTED — 4) Cone 6 peaks near what temperature in °F? Enter the number.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r4",
            "expected": 2232,
            "hint": "Cone 6 is the top of the 2167-2232°F mid-fire range."
          }
        ]
      },
      {
        "label": "COMPUTED — 5) Cone 5 peaks near what temperature in °F? Enter the number.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r5",
            "expected": 2167,
            "hint": "Cone 5 is the bottom of the 2167-2232°F mid-fire range."
          }
        ]
      },
      {
        "label": "COMPUTED — 6) How many degrees separate cone 04 (1945°F) from cone 6 (2232°F)? Enter the difference.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r6",
            "expected": 287,
            "hint": "Subtract: 2232 - 1945."
          }
        ]
      },
      {
        "label": "COMPUTED — 7) How many degrees separate cone 5 (2167°F) from cone 6 (2232°F)? Enter the difference.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r7",
            "expected": 65,
            "hint": "Subtract: 2232 - 2167."
          }
        ]
      },
      {
        "label": "8) A kiln reaches 2232°F very quickly with no soak, and cone 6 barely tips. The firing delivered: 1) more heatwork than a slow cone 6 2) less heatwork, because cones measure time plus temperature 3) exactly cone 10 4) no heatwork",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r8",
            "expected": 2,
            "hint": "Cones measure heatwork: fast peaks deliver less than slow ones."
          }
        ]
      },
      {
        "label": "9) A cone 9-10 clay fired to cone 6 will be: 1) fully vitrified 2) underfired and porous 3) overfired 4) bisque",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r9",
            "expected": 2,
            "hint": "High-fire clay needs about 2300°F and above; cone 6 leaves it porous."
          }
        ]
      },
      {
        "label": "COMPUTED — 10) The bisque range runs 1830-1945°F. How many degrees wide is it? Enter the number.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r10",
            "expected": 115,
            "hint": "Subtract: 1945 - 1830."
          }
        ]
      },
      {
        "label": "COMPUTED — 11) A firing ends at 8 p.m. Cooling takes 12-24 hours. What is the earliest hour count after which unloading may begin? Enter the minimum hours.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r11",
            "expected": 12,
            "hint": "Cooling takes 12-24 hours; the minimum is 12."
          }
        ]
      },
      {
        "label": "COMPUTED — 12) A finished mug needs a bisque firing and a glaze firing. How many firings total? Enter the number.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r12",
            "expected": 2,
            "hint": "Bisque plus glaze equals two firings."
          }
        ]
      }
    ]
  },
  {
    "id": "glaze-application-lab",
    "title": "Glaze Application Lab",
    "introHtml": "<p>This lab rehearses application decisions: coat thickness, foot margins, layering order, wax resist, and test-tile discipline. Glaze never touches kiln shelves, and every technique here is confirmed on test tiles before finished work is risked.</p>\n<p>Choose the best call at each decision point. Computed rows ask for exact counts from the scenario. Passing is 70.</p>",
    "taskHtml": "<p><strong>Safety first.</strong> Glaze work happens in a real studio under supervision. Clay and glaze dust are hazards: use wet methods, keep lids on buckets, follow product labels, and wash hands before eating. This app cannot see or grade your pots; only fired test tiles confirm a technique.</p>\n<p>Work each row in order. For choice rows, enter the number of the best option. For computed rows, enter the exact number.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "1) Bisque feels dusty before dipping. First move: 1) dip anyway 2) wipe with a damp sponge and let it dry 3) blow the dust off 4) add extra glaze",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r1",
            "expected": 2,
            "hint": "Dust blocks adhesion; a damp sponge cleans without raising dust."
          }
        ]
      },
      {
        "label": "2) A dipped coat dries with visible cracks. Before firing you should: 1) fire it 2) rub the cracks smooth or recoat thinly 3) wax over cracks 4) add water to the kiln",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r2",
            "expected": 2,
            "hint": "Dry cracks become crawling gaps unless smoothed or recoated."
          }
        ]
      },
      {
        "label": "3) After dipping, the foot must be: 1) glazed for shine 2) wiped bare with a margin of clean clay 3) waxed thickly 4) left dripping",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r3",
            "expected": 2,
            "hint": "Glaze never touches kiln shelves; feet stay bare."
          }
        ]
      },
      {
        "label": "COMPUTED — 4) A brushed glaze needs 3 coats. You have applied 1 coat to 6 mugs. How many coats remain to apply in total? Enter the number.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r4",
            "expected": 12,
            "hint": "Each mug needs 2 more coats; 6 x 2 = 12."
          }
        ]
      },
      {
        "label": "5) Wax resist for a foot margin is applied: 1) after glazing 2) before glazing, and allowed to dry 3) during firing 4) over fired glaze",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r5",
            "expected": 2,
            "hint": "Dry wax repels glaze, keeping the foot clean."
          }
        ]
      },
      {
        "label": "6) Two glazes will be layered on a new clay. The responsible first step is: 1) glaze all ware 2) fire layered test tiles on that clay 3) skip cones 4) double-dip everything",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r6",
            "expected": 2,
            "hint": "Layered melts must be tested before finished work."
          }
        ]
      },
      {
        "label": "COMPUTED — 7) A test grid varies 3 coat thicknesses across 4 glazes. How many tiles does the grid need? Enter the number.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r7",
            "expected": 12,
            "hint": "Multiply: 3 x 4 = 12 tiles."
          }
        ]
      },
      {
        "label": "8) A runny glaze on a vertical vase calls for: 1) thicker coats low on the vase 2) thinner coats on the lower third, a wide foot margin, and a cookie 3) no foot wipe 4) firing hotter",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r8",
            "expected": 2,
            "hint": "Thin low coats, clean feet, and cookies defend against runs."
          }
        ]
      },
      {
        "label": "9) Underglaze painting is finished. The clear glaze coat should be: 1) as thick as possible 2) thin and even so decoration stays clear 3) skipped always 4) applied before painting",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r9",
            "expected": 2,
            "hint": "Thick clear coats cloud underglaze decoration."
          }
        ]
      },
      {
        "label": "COMPUTED — 10) A mug gets 2 dipped coats plus 1 brushed accent coat. How many coats total? Enter the number.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r10",
            "expected": 3,
            "hint": "Add: 2 + 1 = 3 coats."
          }
        ]
      },
      {
        "label": "11) Glaze crawled on the last firing. The first fix to test is: 1) hotter firing 2) cleaner bisque and a thinner coat 3) thicker coat 4) new kiln",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r11",
            "expected": 2,
            "hint": "Crawling is an adhesion problem: dust and thickness lead."
          }
        ]
      },
      {
        "label": "12) A food-surface interior glaze must be: 1) any glossy glaze 2) labeled food-safe by the maker and fired to its range 3) unlabeled but traditional 4) the brightest color",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r12",
            "expected": 2,
            "hint": "Food use follows maker labeling plus correct firing."
          }
        ]
      }
    ]
  },
  {
    "id": "kiln-loading-lab",
    "title": "Kiln Loading Lab",
    "introHtml": "<p>This lab rehearses load planning: post columns, shelf clearances, bisque versus glaze packing, witness cone placement, and the final check before closing the kiln. Loading decisions are firing decisions.</p>\n<p>Choose the best call at each decision point. Computed rows ask for exact counts from the scenario. Passing is 70.</p>",
    "taskHtml": "<p><strong>Safety first.</strong> Loading happens in a real studio under supervision. Shelves are heavy, kiln interiors stay hot long after firing, and dust is controlled with wet methods. This app cannot inspect your load; studio staff verify real loads. Glaze never touches kiln shelves.</p>\n<p>Work each row in order. For choice rows, enter the number of the best option. For computed rows, enter the exact number.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "1) The bottom shelf of the load should sit: 1) flat on the kiln floor 2) on short posts 3) on the ware 4) against the elements",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r1",
            "expected": 2,
            "hint": "Short posts let heat and air move beneath the bottom shelf."
          }
        ]
      },
      {
        "label": "COMPUTED — 2) A load uses 4 shelf levels, each on 3 posts. How many posts total? Enter the number.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r2",
            "expected": 12,
            "hint": "Multiply: 4 x 3 = 12 posts."
          }
        ]
      },
      {
        "label": "3) Upper-shelf posts must stand: 1) anywhere 2) directly above the posts below 3) at shelf centers only 4) on cookies",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r3",
            "expected": 2,
            "hint": "Aligned columns carry weight straight to the kiln floor."
          }
        ]
      },
      {
        "label": "4) In a glaze load, two glazed mugs may: 1) touch lightly 2) never touch; keep clear gaps 3) nest rim to rim 4) stack",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r4",
            "expected": 2,
            "hint": "Molten glaze fuses contacting surfaces."
          }
        ]
      },
      {
        "label": "5) In a bisque load, bowls may: 1) nest rim to rim 2) never touch 3) sit on elements 4) carry shelves",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r5",
            "expected": 1,
            "hint": "Nothing melts in bisque, so nesting is safe."
          }
        ]
      },
      {
        "label": "COMPUTED — 6) A shelf holds 8 glazed pieces, each needing a cookie. A second shelf holds 5. How many cookies total? Enter the number.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r6",
            "expected": 13,
            "hint": "Add: 8 + 5 = 13 cookies."
          }
        ]
      },
      {
        "label": "7) Kiln wash belongs on: 1) shelf undersides 2) shelf tops only 3) ware feet 4) cone packs",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r7",
            "expected": 2,
            "hint": "Underside wash flakes onto ware below."
          }
        ]
      },
      {
        "label": "8) A tall vase would touch the shelf above. The fix is: 1) load it anyway 2) regroup levels or use taller posts 3) lay it on its side glazed 4) remove the shelf above and stack ware",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r8",
            "expected": 2,
            "hint": "Ware must clear the shelf above; plan post heights to fit."
          }
        ]
      },
      {
        "label": "9) Witness cone packs go: 1) only on the bottom shelf 2) on multiple levels, clear of tall ware 3) outside the kiln 4) under cookies",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r9",
            "expected": 2,
            "hint": "Multiple levels reveal hot and cool zones."
          }
        ]
      },
      {
        "label": "COMPUTED — 10) A load has 3 shelves with 6, 8, and 7 pieces. How many pieces total? Enter the number.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r10",
            "expected": 21,
            "hint": "Add: 6 + 8 + 7 = 21 pieces."
          }
        ]
      },
      {
        "label": "11) Ware crowding the thermocouple will: 1) improve readings 2) distort readings and fire unevenly 3) cool faster 4) strengthen glaze",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r11",
            "expected": 2,
            "hint": "The sensor needs open air to report honestly."
          }
        ]
      },
      {
        "label": "12) The final check before closing the kiln confirms: 1) feet clean, gaps clear, posts aligned, lid closes free 2) glaze colors match 3) cones are decorative 4) shelves touch walls",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "r12",
            "expected": 1,
            "hint": "The final check catches fusion and clearance errors before firing."
          }
        ]
      }
    ]
  }
];
