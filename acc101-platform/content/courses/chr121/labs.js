// chr121 — Church History: original study labs
module.exports = [
  {
    "id": "timeline-lab",
    "title": "Timeline Lab",
    "introHtml": "<p><strong>Case — a timeline with missing years.</strong> A student must rebuild the course timeline from Pentecost to 1517. Order the turning points and compute the gaps between them — the intervals are where causal claims get tested.</p>",
    "taskHtml": "<p><strong>Step 0 — Sequence first.</strong> Before computing any gap, fix the order of events. A correct subtraction on a wrong sequence proves nothing. This lab teaches knowledge only; it grants no credit or credential.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each subtraction on paper before entering it.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "SEQUENCE CALL — Which event came first? 1) Council of Nicaea 2) Edict of Milan 3) Chalcedon 4) Charlemagne crowned",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tl_first",
            "expected": 2,
            "hint": "Milan (313) precedes Nicaea (325), Chalcedon (451), and 800."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the year of the Council of Nicaea.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tl_nicaea",
            "expected": 325,
            "hint": "Nicaea met in 325 under Constantine."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the gap in years from the Edict of Milan (313) to Nicaea (325).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tl_gap1",
            "expected": 12,
            "hint": "325 - 313 = 12 years."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the gap in years from Nicaea (325) to Chalcedon (451).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tl_gap2",
            "expected": 126,
            "hint": "451 - 325 = 126 years."
          }
        ]
      },
      {
        "label": "Which event belongs between Chalcedon (451) and Charlemagne's crowning (800)? 1) Hus burned 2) Fall of the Western Empire 3) Erasmus's Greek text 4) Western Schism begins",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tl_between",
            "expected": 2,
            "hint": "The Western Empire fell in 476."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the year Charlemagne was crowned emperor.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tl_charlemagne",
            "expected": 800,
            "hint": "Charlemagne was crowned in 800."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the gap in years from 800 to the 1054 excommunications.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tl_gap3",
            "expected": 254,
            "hint": "1054 - 800 = 254 years."
          }
        ]
      },
      {
        "label": "Which event came after 1054 but before 1378? 1) Sack of Constantinople 2) Pentecost 3) Decius's edict 4) Gutenberg Bible",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tl_after1054",
            "expected": 1,
            "hint": "Constantinople was sacked in 1204."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the gap in years from 1054 to 1204.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tl_gap4",
            "expected": 150,
            "hint": "1204 - 1054 = 150 years."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the year Hus was burned at Constance.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tl_hus",
            "expected": 1415,
            "hint": "Hus was executed on July 6, 1415."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the gap in years from Hus (1415) to the 95 Theses (1517).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tl_gap5",
            "expected": 102,
            "hint": "1517 - 1415 = 102 years."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the full span in years from Nicaea (325) to 1517.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tl_span",
            "expected": 1192,
            "hint": "1517 - 325 = 1,192 years."
          }
        ]
      }
    ]
  },
  {
    "id": "council-lab",
    "title": "Council & Creed Lab",
    "introHtml": "<p><strong>Case — a creed chart with blank rows.</strong> Each council must be matched to its year and decision. Match from the councils' own acts, not from slogans about them.</p>",
    "taskHtml": "<p><strong>Step 0 — Decision first.</strong> Before matching any year, state what the council decided. Years attach to decisions; matching years without decisions is guessing. This lab teaches knowledge only.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "DECISION CALL — The council that confessed the Son homoousios was: 1) Chalcedon 2) Nicaea 3) Ephesus 4) Nicaea II",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cc_homoousios",
            "expected": 2,
            "hint": "Nicaea confessed homoousios in 325."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the year of Constantinople I, which expanded the creed.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cc_const381",
            "expected": 381,
            "hint": "Constantinople I met in 381."
          }
        ]
      },
      {
        "label": "The council that affirmed Mary as Theotokos was: 1) Ephesus 2) Nicaea 3) Constance 4) Pisa",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cc_ephesus",
            "expected": 1,
            "hint": "Ephesus affirmed Theotokos in 431."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the year of Chalcedon.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cc_chalcedon",
            "expected": 451,
            "hint": "Chalcedon met in 451."
          }
        ]
      },
      {
        "label": "Chalcedon's formula confesses Christ in two natures without: 1) Prayer or fasting 2) Confusion, change, division, or separation 3) Scripture or tradition 4) Bishops or councils",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cc_formula",
            "expected": 2,
            "hint": "The four adverbs fence blending and splitting."
          }
        ]
      },
      {
        "label": "The council that confessed two wills in Christ met in: 1) 325 2) 451 3) 680-681 4) 787",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cc_wills",
            "expected": 3,
            "hint": "Constantinople III confessed two wills."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the year of Nicaea II on icons.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cc_nicaea2",
            "expected": 787,
            "hint": "Nicaea II met in 787."
          }
        ]
      },
      {
        "label": "The creed recited today reached its form at: 1) Constantinople in 381 2) Ephesus in 431 3) Constance in 1415 4) Pisa in 1409",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cc_creedform",
            "expected": 1,
            "hint": "Constantinople I expanded the creed in 381."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the gap in years from Ephesus (431) to Chalcedon (451).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cc_gap1",
            "expected": 20,
            "hint": "451 - 431 = 20 years."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the gap in years from Nicaea (325) to Nicaea II (787).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cc_gap2",
            "expected": 462,
            "hint": "787 - 325 = 462 years."
          }
        ]
      },
      {
        "label": "Which teacher did Nicaea reject? 1) Arius 2) Nestorius 3) Eutyches 4) Hus",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cc_arius",
            "expected": 1,
            "hint": "Nicaea rejected Arius's teaching."
          }
        ]
      },
      {
        "label": "Which council ended the Western Schism? 1) Pisa 2) Constance 3) Chalcedon 4) Ephesus",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cc_constance",
            "expected": 2,
            "hint": "Constance elected Martin V in 1417."
          }
        ]
      }
    ]
  },
  {
    "id": "reform-lab",
    "title": "Reform & Print Lab",
    "introHtml": "<p><strong>Case — the road to 1517.</strong> Reform movements, printing, and humanism converged in the decades before Luther. Order the figures, compute the intervals, and separate what print changed from what it did not.</p>",
    "taskHtml": "<p><strong>Step 0 — Causes in order.</strong> Before crediting print with anything, fix the sequence: reform movements came first, print second, the 1517 controversy last. This lab teaches knowledge only.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "SEQUENCE CALL — Which figure came first? 1) Hus 2) Wycliffe 3) Waldo 4) Savonarola",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rf_first",
            "expected": 3,
            "hint": "Waldo's movement began in the 1170s."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the year Wycliffe died.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rf_wycliffe",
            "expected": 1384,
            "hint": "Wycliffe died in 1384."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the gap in years from Wycliffe's death (1384) to Hus's execution (1415).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rf_gap1",
            "expected": 31,
            "hint": "1415 - 1384 = 31 years."
          }
        ]
      },
      {
        "label": "Hus was condemned by which council? 1) Nicaea 2) Constance 3) Chalcedon 4) Pisa",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rf_constance",
            "expected": 2,
            "hint": "Constance condemned Hus in 1415."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the year Savonarola was executed.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rf_savonarola",
            "expected": 1498,
            "hint": "Savonarola died in 1498."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the gap in years from Savonarola (1498) to 1517.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rf_gap2",
            "expected": 19,
            "hint": "1517 - 1498 = 19 years."
          }
        ]
      },
      {
        "label": "The Gutenberg Bible was printed about: 1) 1384 2) 1415 3) 1455 4) 1516",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rf_gutenberg",
            "expected": 3,
            "hint": "The Gutenberg Bible appeared about 1455."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the year Erasmus published his Greek New Testament.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rf_erasmus",
            "expected": 1516,
            "hint": "Erasmus's edition appeared in 1516."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the gap in years from the Gutenberg Bible (1455) to Erasmus (1516).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rf_gap3",
            "expected": 61,
            "hint": "1516 - 1455 = 61 years."
          }
        ]
      },
      {
        "label": "Ad fontes directed scholars to: 1) Original sources 2) Papal decrees only 3) Vernacular pamphlets only 4) Monastic rules",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rf_adfontes",
            "expected": 1,
            "hint": "Ad fontes means to the sources."
          }
        ]
      },
      {
        "label": "Luther's theses of 1517 were provoked by: 1) Tetzel's indulgence preaching 2) The sack of Constantinople 3) Decius's edict 4) The Filioque alone",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rf_tetzel",
            "expected": 1,
            "hint": "Tetzel's campaign provoked the theses."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the span in years from Waldo's condemnation at Verona (1184) to 1517.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rf_span",
            "expected": 333,
            "hint": "1517 - 1184 = 333 years."
          }
        ]
      }
    ]
  }
];
