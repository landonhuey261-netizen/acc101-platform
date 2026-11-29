// chr141 — Christian Doctrine Compared: original study labs
module.exports = [
  {
    "id": "position-to-tradition-lab",
    "title": "Position-to-Tradition Matching Lab",
    "introHtml": "<p><strong>Case — a chart with the tradition names covered.</strong> Twelve doctrine statements are on the table, each taken from one tradition's own primary source. Match each position to the tradition that teaches it, using the sources from this course — not slogans about the traditions.</p>",
    "taskHtml": "<p><strong>Step 0 — Own words first.</strong> Before matching any row: ask how the tradition itself states the teaching in its primary source. Matching from another tradition's criticism is how charts go wrong. The first scored row tests exactly that discipline. This lab teaches knowledge only; it cannot grade faith or membership.</p><p>Enter the number of the correct option for each decision point.</p><p>Name the source in your head before answering. In comparison work, the source is the check.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "SOURCE CALL — \"Justification forgives sins and renews the person by sanctifying grace, ordinarily given in Baptism.\" This position is taught by: 1) Baptists 2) The Catholic Church 3) Reformed churches 4) Lutherans",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pos_just_renewal",
            "expected": 2,
            "hint": "The Catechism defines justification as forgiveness and interior renewal by grace."
          }
        ]
      },
      {
        "label": "\"Christ's true body and blood are truly present and distributed to those who eat and drink.\" This position is taught by: 1) Lutheran churches 2) Baptist churches 3) Reformed churches 4) The Catholic Church",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pos_real_presence",
            "expected": 1,
            "hint": "Augsburg X confesses the true body and blood truly present and distributed."
          }
        ]
      },
      {
        "label": "\"Believers truly feed on Christ by faith through the Spirit, while his body remains in heaven.\" This position is taught by: 1) The Catholic Church 2) Baptist churches 3) Reformed churches 4) Lutheran churches",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pos_spiritual_presence",
            "expected": 3,
            "hint": "Westminster 29 and Heidelberg Q75 confess spiritual feeding on Christ."
          }
        ]
      },
      {
        "label": "\"The Lord's Supper is a symbolic act of obedience memorializing Christ's death.\" This position is taught by: 1) Reformed churches 2) Baptist churches 3) The Catholic Church 4) Lutheran churches",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pos_memorial",
            "expected": 2,
            "hint": "Baptist Faith and Message VII calls the Supper a symbolic act of obedience."
          }
        ]
      },
      {
        "label": "\"Baptism seals the covenant promises, and its efficacy is not tied to the moment of administration.\" This position is taught by: 1) Baptist churches 2) The Catholic Church 3) Lutheran churches 4) Reformed churches",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pos_seal",
            "expected": 4,
            "hint": "Westminster 28.6 denies tying efficacy to the moment of administration."
          }
        ]
      },
      {
        "label": "\"Baptism works forgiveness of sins and rescue from death, giving salvation to those who believe God's promise.\" This position is taught by: 1) Lutheran churches 2) Reformed churches 3) Baptist churches 4) The Catholic Church",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pos_means_grace",
            "expected": 1,
            "hint": "The Small Catechism teaches baptism's gifts under God's promise."
          }
        ]
      },
      {
        "label": "\"Those who die in grace but imperfectly purified undergo final purification.\" This position is taught by: 1) Reformed churches 2) Baptist churches 3) The Catholic Church 4) Lutheran churches",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pos_purgatory",
            "expected": 3,
            "hint": "The Catechism teaches purgatory as purification of the saved."
          }
        ]
      },
      {
        "label": "\"The saints may be remembered as examples, but Scripture does not teach invoking them.\" This position is taught by: 1) The Catholic Church 2) Lutheran churches 3) Baptist churches only 4) No covered tradition",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pos_saints_example",
            "expected": 2,
            "hint": "Augsburg XXI commends the saints' memory and rejects invocation."
          }
        ]
      },
      {
        "label": "\"Each local church governs itself under Christ, with associations cooperating voluntarily.\" This position is taught by: 1) The Catholic Church 2) Presbyterian churches 3) Baptist churches 4) Lutheran churches",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pos_autonomy",
            "expected": 3,
            "hint": "Baptist Faith and Message VI confesses the autonomous local congregation."
          }
        ]
      },
      {
        "label": "\"Synods and councils decide controversies ministerially and declaratively, and they can err.\" This position is taught by: 1) Reformed churches 2) The Catholic Church 3) Baptist churches 4) Lutheran churches",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pos_synods",
            "expected": 1,
            "hint": "Westminster 31 limits assemblies to ministerial, declarative authority."
          }
        ]
      },
      {
        "label": "\"A valid sacramental marriage is indissoluble; remarriage requires a declaration of nullity.\" This position is taught by: 1) Baptist churches 2) Reformed churches 3) Lutheran churches 4) The Catholic Church",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pos_indissoluble",
            "expected": 4,
            "hint": "The Catechism holds sacramental marriage indissoluble, with nullity as the path."
          }
        ]
      },
      {
        "label": "\"Works done in grace merit growth in justification, as God crowns his own gifts.\" This position is taught by: 1) Lutheran churches 2) The Catholic Church 3) Reformed churches 4) Baptist churches",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "pos_merit",
            "expected": 2,
            "hint": "Catechism §§2008-2011 defines merit under grace."
          }
        ]
      }
    ]
  },
  {
    "id": "source-document-matching-lab",
    "title": "Source-Document Matching Lab",
    "introHtml": "<p><strong>Case — four documents on the desk.</strong> The Catechism, the Augsburg Confession with the Small Catechism, the Westminster Confession with the Heidelberg Catechism, and the Baptist Faith and Message. Match each teaching to the document that states it, and each document to the tradition it serves.</p>",
    "taskHtml": "<p><strong>Step 0 — Document first.</strong> Before matching any row: name the document and its tradition. A teaching matched to the wrong document produces a wrong chart even when the words sound familiar. The first scored row tests that discipline. This lab teaches knowledge only; it cannot grade faith or membership.</p><p>Enter the number of the correct option for each decision point.</p><p>Say the document's name before answering. In source work, the document is the address.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "DOCUMENT CALL — Article IV on justification by grace through faith for Christ's sake belongs to: 1) The Augsburg Confession 2) The Westminster Confession 3) The Baptist Faith and Message 4) The Catechism",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "src_augsburg_iv",
            "expected": 1,
            "hint": "Augsburg IV is the classic Lutheran statement of justification."
          }
        ]
      },
      {
        "label": "Chapter 11 on justification as pardon and imputed righteousness belongs to: 1) The Small Catechism 2) The Westminster Confession 3) The Catechism 4) The Baptist Faith and Message",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "src_westminster_11",
            "expected": 2,
            "hint": "Westminster 11 defines justification as pardon and imputed righteousness."
          }
        ]
      },
      {
        "label": "Paragraphs 1987-1995 on justification as forgiveness and renewal belong to: 1) The Heidelberg Catechism 2) The Augsburg Confession 3) The Catechism of the Catholic Church 4) The Baptist Faith and Message",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "src_catechism_just",
            "expected": 3,
            "hint": "Catechism §§1987-1995 defines Catholic justification."
          }
        ]
      },
      {
        "label": "Article VII on baptism and the Lord's Supper as ordinances belongs to: 1) The Westminster Confession 2) The Baptist Faith and Message 3) The Augsburg Confession 4) The Catechism",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "src_bfm_vii",
            "expected": 2,
            "hint": "Baptist Faith and Message VII treats the two ordinances."
          }
        ]
      },
      {
        "label": "Questions 75-82 on feeding on Christ spiritually belong to: 1) The Small Catechism 2) The Catechism 3) The Heidelberg Catechism 4) The Baptist Faith and Message",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "src_heidelberg_supper",
            "expected": 3,
            "hint": "Heidelberg Q75-82 expounds the Lord's Supper."
          }
        ]
      },
      {
        "label": "The exposition of the Lord's Prayer petition by petition for home teaching belongs to: 1) The Small Catechism 2) The Westminster Confession 3) The Baptist Faith and Message 4) The Catechism only",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "src_small_catechism",
            "expected": 1,
            "hint": "The Small Catechism teaches prayer through the Lord's Prayer."
          }
        ]
      },
      {
        "label": "Chapter 1 making Scripture the supreme judge of controversies belongs to: 1) The Augsburg Confession 2) The Catechism 3) The Baptist Faith and Message 4) The Westminster Confession",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "src_westminster_1",
            "expected": 4,
            "hint": "Westminster 1 confesses Scripture as supreme judge."
          }
        ]
      },
      {
        "label": "Paragraphs 74-100 on Scripture, Tradition, and the Magisterium belong to: 1) The Heidelberg Catechism 2) The Catechism of the Catholic Church 3) The Augsburg Confession 4) The Baptist Faith and Message",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "src_catechism_tradition",
            "expected": 2,
            "hint": "Catechism §§74-100 teaches Scripture, Tradition, and Magisterium together."
          }
        ]
      },
      {
        "label": "Article I calling the Bible the supreme standard belongs to: 1) The Baptist Faith and Message 2) The Westminster Confession 3) The Small Catechism 4) The Catechism",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "src_bfm_i",
            "expected": 1,
            "hint": "Baptist Faith and Message I confesses the Bible as supreme standard."
          }
        ]
      },
      {
        "label": "Article XXI on honoring saints without invoking them belongs to: 1) The Westminster Confession 2) The Catechism 3) The Augsburg Confession 4) The Baptist Faith and Message",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "src_augsburg_xxi",
            "expected": 3,
            "hint": "Augsburg XXI treats the worship of saints."
          }
        ]
      },
      {
        "label": "Question 1 on the believer's only comfort in belonging to Christ belongs to: 1) The Small Catechism 2) The Heidelberg Catechism 3) The Catechism 4) The Baptist Faith and Message",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "src_heidelberg_q1",
            "expected": 2,
            "hint": "Heidelberg Q1 confesses belonging to Christ as the only comfort."
          }
        ]
      },
      {
        "label": "Article XVII on Christ's return and judgment, rejecting millennial kingdoms, belongs to: 1) The Baptist Faith and Message 2) The Westminster Confession 3) The Catechism 4) The Augsburg Confession",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "src_augsburg_xvii",
            "expected": 4,
            "hint": "Augsburg XVII confesses the return and rejects millennial opinions."
          }
        ]
      }
    ]
  },
  {
    "id": "comparison-chart-lab",
    "title": "Comparison-Chart Lab",
    "introHtml": "<p><strong>Case — the finished chart under audit.</strong> Eleven rows, four columns, and a reader checking every cell against its source. Audit the chart: catch the cells that break the method, supply the missing flags, and confirm the rows that state each tradition fairly.</p>",
    "taskHtml": "<p><strong>Step 0 — Method first.</strong> Before auditing any cell: recall the six rules — source first, own terms, doctrine versus practice, agreement with difference, flag variation, no winner. The first scored row tests the rules themselves. This lab teaches knowledge only; it cannot grade faith or membership.</p><p>Enter the number of the correct option for each decision point.</p><p>Check the rule before the cell. In chart work, the method is the audit.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "METHOD CALL — A chart cell cites a sermon criticizing another tradition as its evidence. Which rule does it break first? 1) Flag variation 2) Primary source first 3) Agreement with difference 4) No winner",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "chart_source_first",
            "expected": 2,
            "hint": "Cells must trace to the tradition's own document, not opponents' sermons."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the number of doctrine rows in the finished chart (Modules 1-11).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "chart_rows",
            "expected": 11,
            "hint": "Modules 1-11 supply eleven doctrine rows; Module 12 builds the chart."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the number of tradition columns in the chart.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "chart_columns",
            "expected": 4,
            "hint": "Catholic, Lutheran, Reformed, and Baptist/non-denominational make four columns."
          }
        ]
      },
      {
        "label": "A cell reads \"Baptist sacraments: two.\" The correct repair is: 1) Change two to seven 2) Delete the cell 3) Rewrite it with the term ordinances 4) Move it to the Catholic column",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "chart_ordinances",
            "expected": 3,
            "hint": "Baptist sources say ordinances; own terms requires the repair."
          }
        ]
      },
      {
        "label": "A cell reads \"Lutheran communion: consubstantiation (their term).\" The audit finding is: 1) Correct as written 2) Wrong label — Lutherans confess a sacramental union 3) Wrong column entirely 4) Correct but misspelled",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "chart_consubstantiation",
            "expected": 2,
            "hint": "Lutherans resist consubstantiation as their own label."
          }
        ]
      },
      {
        "label": "The Baptist end-times cell states one rapture timetable for all Baptist churches. The missing element is: 1) A winner declaration 2) The variation flag 3) A Catholic source 4) A date for the return",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "chart_flag",
            "expected": 2,
            "hint": "Baptist timetables vary locally; the flag records the variation."
          }
        ]
      },
      {
        "label": "The Trinity row lists only agreements and no differences of style. The audit finding is: 1) Perfect — agreement rows need nothing else 2) Incomplete — record style differences beside the agreement 3) Wrong — the traditions disagree on the Trinity 4) Too long",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "chart_agreement_row",
            "expected": 2,
            "hint": "Agreement and difference belong in the same row, including differences of style."
          }
        ]
      },
      {
        "label": "A justification cell asks \"faith or works?\" with no definitions. The audit requires: 1) A winner 2) Definitions before answers 3) Removing the row 4) A fifth column",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "chart_definitions",
            "expected": 2,
            "hint": "Justification is defined differently across sources; definitions precede comparison."
          }
        ]
      },
      {
        "label": "Reading down the Catholic column, purgatory connects most directly to which earlier row? 1) Church government 2) Salvation and grace 3) Baptism's mode 4) Moral teaching on Sunday",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "chart_connection",
            "expected": 2,
            "hint": "Purgatory follows from justification including renewal and growth in grace."
          }
        ]
      },
      {
        "label": "A cell states Reformed communion as \"bare memorial.\" The audit finding is: 1) Correct 2) Wrong — Reformed teaching confesses real spiritual feeding 3) Correct for Baptists instead 4) A spelling issue",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "chart_bare_memorial",
            "expected": 2,
            "hint": "Westminster and Heidelberg confess spiritual presence, not a bare memorial."
          }
        ]
      },
      {
        "label": "The chart's face must state its limits. Which is NOT one of them? 1) Four traditions only 2) Official teaching stated 3) It grades the reader's faith 4) Practice develops beyond confessional statements",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "chart_limits",
            "expected": 3,
            "hint": "The course grades knowledge only, never faith."
          }
        ]
      },
      {
        "label": "A reader asks the finished chart which tradition is right. The chart's correct answer is: 1) The Catholic column 2) The Baptist column 3) It describes positions and declares no winner 4) Whichever column is longest",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "chart_no_winner",
            "expected": 3,
            "hint": "The chart's claim is accuracy to sources, not adjudication."
          }
        ]
      }
    ]
  }
];
