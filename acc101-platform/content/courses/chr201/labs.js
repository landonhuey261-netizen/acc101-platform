// chr201 — Christianity capstone: original study labs
module.exports = [
  {
    "id": "doctrine-comparison-lab",
    "title": "Doctrine Comparison Lab",
    "introHtml": "<p><strong>Case — a comparison chart under review.</strong> A student has drafted the capstone comparison chart, but several rows were filled from memory and one from a critique of another tradition. Audit the chart row by row: check each statement against the tradition's own primary source, repair the caricatures, and verify the counts.</p>",
    "taskHtml": "<p><strong>Step 0 — Own source first.</strong> Before judging any row: ask how the tradition itself states the teaching in its primary source — the Catechism, the Augsburg Confession, Westminster or Heidelberg, the Baptist Faith and Message. A row filled from another tradition's criticism is a caricature waiting to happen. The first scored row tests that discipline. This lab teaches knowledge only; it cannot grade faith or membership.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Name the primary source behind each row before answering. In comparison work, the source is the check.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "SOURCE CALL — Before filling any comparison row, what do you check first? 1) Another tradition's criticism 2) The tradition's own primary source 3) A social media summary 4) The longest available book",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "dcmp_source_first",
            "expected": 2,
            "hint": "Every row traces to that tradition's own document. Criticisms and summaries are secondary and bend the row."
          }
        ]
      },
      {
        "label": "Chart row: \"Catholics teach salvation by works without grace.\" Verdict: 1) Fair statement 2) Caricature — Catholic teaching begins justification with grace 3) Fair for Lutherans instead 4) Impossible to judge",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "dcmp_works_caricature",
            "expected": 2,
            "hint": "Catholic teaching begins with grace and receives it in faith. Works-without-grace is the caricature the Catechism corrects."
          }
        ]
      },
      {
        "label": "Which document pairing is correct? 1) Augsburg — Baptist 2) Westminster — Catholic 3) Heidelberg — Reformed 4) Catechism — Lutheran",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "dcmp_pairing",
            "expected": 3,
            "hint": "Heidelberg is a Reformed catechism. Augsburg is Lutheran, Westminster Reformed, and the Catechism Catholic."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the number of sacraments in Catholic teaching.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "dcmp_sacraments",
            "expected": 7,
            "hint": "Baptism, Confirmation, Eucharist, Penance, Anointing of the Sick, Holy Orders, Matrimony: seven."
          }
        ]
      },
      {
        "label": "Which statement states the Lutheran Supper teaching fairly? 1) The gifts become Christ's Body and Blood by transubstantiation 2) Christ's true body and blood are given, without the transubstantiation explanation 3) The Supper is an ordinance of remembrance only 4) Believers feed on Christ spiritually by faith",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "dcmp_lutheran_supper",
            "expected": 2,
            "hint": "Lutheran teaching confesses the true gift and rejects transubstantiation as the explanation. The other statements are Catholic, Baptist, and Reformed."
          }
        ]
      },
      {
        "label": "Which statement states Baptist baptism fairly? 1) Infants are baptized as the covenant's seal 2) Baptism washes away original sin 3) Professing believers are baptized, ordinarily by immersion, as an ordinance 4) Baptism is a means of grace for infants",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "dcmp_baptist_baptism",
            "expected": 3,
            "hint": "Baptist teaching baptizes professing believers by immersion as an ordinance. The other statements are Reformed, Catholic, and Lutheran."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the number of ordinances in Baptist teaching.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "dcmp_ordinances",
            "expected": 2,
            "hint": "Baptism and the Lord's Supper: two ordinances."
          }
        ]
      },
      {
        "label": "Chart row: \"Reformed churches baptize infants as the sign and seal of the covenant.\" Verdict: 1) Fair statement 2) Caricature 3) True only of Baptists 4) True only of Catholics",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "dcmp_reformed_fair",
            "expected": 1,
            "hint": "Sign and seal of the covenant is Westminster's own language for baptism, given to believers and their children."
          }
        ]
      },
      {
        "label": "Which authority row is correct? 1) Catholic: Scripture alone, each reader final 2) Catholic: Scripture and Tradition interpreted by the Magisterium 3) Baptist: Scripture interpreted by the Magisterium 4) Reformed: confessions outrank Scripture",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "dcmp_authority",
            "expected": 2,
            "hint": "The Catholic structure joins Scripture, Tradition, and teaching office. Protestant rows confess Scripture final with confessions subordinate."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the number of traditions this program compares.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "dcmp_traditions",
            "expected": 4,
            "hint": "Catholic, Lutheran, Reformed/Presbyterian, and Baptist: four traditions."
          }
        ]
      },
      {
        "label": "Which justification row pair is fair to both sides? 1) Catholic: works without grace / Protestant: grace without faith 2) Catholic: grace initiates, faith receives, works cooperate / Protestant: faith alone justifies, works follow as fruit 3) Catholic: faith alone in the Protestant sense / Protestant: works earn justification 4) Both: membership alone justifies",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "dcmp_justification_pair",
            "expected": 2,
            "hint": "Grace first in both; the difference is how faith and works relate to justification. Each half states its tradition in its own terms."
          }
        ]
      },
      {
        "label": "The chart is finished when: 1) Every row agrees with the chart-maker's tradition 2) Every row can be traced to that tradition's own primary source 3) The differences have been removed 4) The rows are as short as possible",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "dcmp_finished",
            "expected": 2,
            "hint": "Traceability to primary sources is the finished chart's standard. Agreement, erased differences, and brevity are not."
          }
        ]
      }
    ]
  },
  {
    "id": "research-source-lab",
    "title": "Research Source Lab",
    "introHtml": "<p><strong>Case — a source list with a hole in it.</strong> A student's project compares Catholic and Lutheran teaching on the Lord's Supper, but the source list holds two textbooks, a blog post, and only one primary source. Work the decisions in order: choose the primary source for each side, demote the summaries to background, and make every quotation traceable.</p>",
    "taskHtml": "<p><strong>Step 0 — Primary first.</strong> Before outlining anything: each tradition must be represented by its own primary source, addressing the doctrine directly. A comparison built on summaries compares summaries. The first scored row is that source decision. This lab teaches research knowledge only; it cannot verify any student's project.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>For each row, name the document that should carry the claim. In source work, the document is the decision.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "SOURCE CALL — For \"How do Catholic and Lutheran sources state the Lord's Supper?\", the best primary pair is: 1) Two textbooks 2) The Catechism and the Augsburg Confession with the Small Catechism 3) A blog and a textbook 4) Two critiques of each other",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rsrc_pair",
            "expected": 2,
            "hint": "Each tradition speaks from its own document: the Catechism for Catholic teaching, Augsburg and the Small Catechism for Lutheran teaching."
          }
        ]
      },
      {
        "label": "A blog post attacking another tradition's Supper teaching is classified as: 1) Primary source 2) Secondary and polemical — background at most 3) A confession 4) A catechism",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rsrc_blog",
            "expected": 2,
            "hint": "Writing about a tradition, especially against it, is secondary. It cannot state that tradition's teaching."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the minimum number of primary sources for a two-tradition comparison project.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rsrc_min_primary",
            "expected": 2,
            "hint": "At least one primary source per tradition: two minimum."
          }
        ]
      },
      {
        "label": "Westminster Confession chapter 28, on baptism, is for a Reformed baptism claim: 1) A secondary summary 2) A primary source 3) A critique 4) A translation",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rsrc_westminster",
            "expected": 2,
            "hint": "Westminster states Reformed teaching in the tradition's own confessional words — primary evidence."
          }
        ]
      },
      {
        "label": "A modern textbook summarizing the Council of Trent is, for \"What does Catholic teaching say?\": 1) Primary 2) Secondary background 3) A decree 4) A catechism",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rsrc_textbook",
            "expected": 2,
            "hint": "The textbook writes about the council; Trent's decrees and the Catechism state the teaching. Background explains, primary proves."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the number of traditions compared in the capstone project.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rsrc_traditions",
            "expected": 2,
            "hint": "The project compares two traditions on one doctrine."
          }
        ]
      },
      {
        "label": "The claim \"The Baptist Faith and Message calls baptism an ordinance\" is proved by: 1) A Lutheran textbook 2) The Baptist Faith and Message article itself 3) A Catholic critique 4) A sermon summary",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rsrc_bfm",
            "expected": 2,
            "hint": "Claims about a document's teaching land on the document. Its own article is the evidence."
          }
        ]
      },
      {
        "label": "A quotation copied from a quote website, with no article or paragraph given, should be: 1) Used as-is 2) Verified in the original document and given its locator 3) Paraphrased to hide the gap 4) Credited to the website as primary",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rsrc_quote_site",
            "expected": 2,
            "hint": "Traceable quotations carry document and locator. Verification in the original is what makes a quotation usable."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the number of stages in the capstone research project (question, sources, outline, draft, final).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rsrc_stages",
            "expected": 5,
            "hint": "Question, sources, outline, draft, final: five stages."
          }
        ]
      },
      {
        "label": "A secondary source is used correctly when it: 1) Replaces a primary quotation 2) Provides background that helps the primary source be understood 3) States what the tradition teaches 4) Outranks the confession",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rsrc_secondary_use",
            "expected": 2,
            "hint": "Background is the secondary source's job. The moment a claim states a teaching, primary evidence carries it."
          }
        ]
      },
      {
        "label": "A source with no author, date, or publisher is: 1) Ideal primary evidence 2) A credibility flag — verify or replace it 3) Automatically a confession 4) Better than a dated source",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rsrc_credibility",
            "expected": 2,
            "hint": "Provenance matters: author, date, and publisher let a reader judge a source. Anonymous material must be verified or set aside."
          }
        ]
      },
      {
        "label": "The source list is ready for outlining when: 1) It holds more secondary than primary sources 2) Each tradition is represented by its own primary source and every quotation is traceable 3) The blog posts agree with each other 4) The list is long",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "rsrc_ready",
            "expected": 2,
            "hint": "Primary representation plus traceable quotations is the readiness standard. Length and agreement among summaries are not."
          }
        ]
      }
    ]
  }
];
