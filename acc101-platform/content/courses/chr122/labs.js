// chr122 — Reformation: original study labs
module.exports = [
  {
    "id": "timeline-lab",
    "title": "Timeline Lab",
    "introHtml": "<p><strong>Case — a century on one wall.</strong> A student is building the course timeline from 1517 to 1648: theses, diets, confessions, councils, and treaties must each land in the right year, in the right order. Work the dates in sequence — in Reformation history, a misplaced decade scrambles every cause and effect.</p>",
    "taskHtml": "<p><strong>Step 0 — Anchor first.</strong> Before placing any event: fix the anchors — 1517 (Theses), 1530 (Augsburg Confession), 1545–1563 (Trent), 1555 (Augsburg Peace), 1648 (Westphalia). Every other date hangs on these. The first scored row tests that discipline. This lab teaches knowledge only; it cannot grade faith or church membership.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Check each date against its anchor before entering it. In timeline work, sequence is the argument.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "ANCHOR CALL — Which event anchors the course's opening year, 1517? 1) The Council of Trent opens 2) Luther's 95 Theses 3) The Peace of Augsburg 4) The Westminster Confession",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "time_anchor", "expected": 2, "hint": "October 31, 1517: Luther's letter with the 95 Theses to Archbishop Albert." }]
      },
      {
        "label": "COMPUTED — Enter the year Luther refused to recant at Worms.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "time_worms", "expected": 1521, "hint": "The Diet of Worms met in April 1521." }]
      },
      {
        "label": "COMPUTED — Enter the number of years between the 95 Theses (1517) and the Augsburg Confession (1530).",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "time_theses_augsburg", "expected": 13, "hint": "1530 - 1517 = 13 years." }]
      },
      {
        "label": "Which came first? 1) Marburg Colloquy 2) Affair of the Sausages 3) Institutes first edition 4) Council of Trent opens",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "time_first", "expected": 2, "hint": "The Sausages affair was Lent 1522; Marburg 1529, Institutes 1536, Trent 1545." }]
      },
      {
        "label": "COMPUTED — Enter the year Zwingli died at Kappel.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "time_kappel", "expected": 1531, "hint": "Zwingli was killed on October 11, 1531." }]
      },
      {
        "label": "The Jesuits were approved in: 1) 1530 2) 1540 3) 1545 4) 1555",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "time_jesuits", "expected": 2, "hint": "Paul III approved the Society of Jesus on September 27, 1540." }]
      },
      {
        "label": "COMPUTED — Enter the year Trent affirmed the 73-book canon.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "time_canon", "expected": 1546, "hint": "Session IV decreed the canon on April 8, 1546." }]
      },
      {
        "label": "Which sequence is correct? 1) Trent opens, Augsburg Confession, Theses 2) Theses, Augsburg Confession, Trent opens 3) Augsburg Confession, Theses, Trent opens 4) Theses, Trent opens, Augsburg Confession",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "time_sequence", "expected": 2, "hint": "1517 Theses, 1530 Augsburg Confession, 1545 Trent opens." }]
      },
      {
        "label": "COMPUTED — Enter the number of years between the Peace of Augsburg (1555) and the Peace of Westphalia (1648).",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "time_peaces", "expected": 93, "hint": "1648 - 1555 = 93 years." }]
      },
      {
        "label": "The Scots Confession was adopted in: 1) 1546 2) 1560 3) 1563 4) 1646",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "time_scots", "expected": 2, "hint": "Scotland's Parliament adopted the Scots Confession in August 1560." }]
      },
      {
        "label": "COMPUTED — Enter the year of Westphalia's normal year for church property.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "time_normal", "expected": 1624, "hint": "Rights were fixed by possession on January 1, 1624." }]
      },
      {
        "label": "Which event closes the course timeline? 1) Trent closes 2) Book of Concord 3) Westminster Confession 4) Peace of Westphalia",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "time_close", "expected": 4, "hint": "Westphalia (1648) follows Trent's close (1563), the Book of Concord (1580), and Westminster (1646)." }]
      }
    ]
  },
  {
    "id": "sola-matching-lab",
    "title": "Sola-Matching Lab",
    "introHtml": "<p><strong>Case — five slogans, five exclusions.</strong> A student is matching each sola to its precise claim, its exclusion, and Trent's answer. Match from the documents — Augsburg, Westminster, and Trent's sessions — not from bumper-sticker versions of any side.</p>",
    "taskHtml": "<p><strong>Step 0 — Exclusion first.</strong> Before matching any sola: ask what its \"alone\" excludes. Both sides affirm Scripture, grace, faith, and Christ; the argument lives in the qualifier. The first scored row tests exactly that discipline. This lab teaches knowledge only; it cannot grade faith or membership.</p><p>Enter the number of the correct option for each decision point.</p><p>Name the document in your head before answering. In sola work, the exclusion is the check.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "EXCLUSION CALL — Sola scriptura excludes: 1) Creeds and teachers entirely 2) Any other infallible rule alongside Scripture 3) Reading the Bible in translation 4) Churches and pastors",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "sola_scriptura_excl", "expected": 2, "hint": "Scripture alone is infallible; creeds and teachers remain subordinate authorities." }]
      },
      {
        "label": "Sola fide names faith as justification's: 1) Price 2) Instrument 3) Reward 4) Replacement",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "sola_fide_instrument", "expected": 2, "hint": "Faith receives justification; works follow as fruit." }]
      },
      {
        "label": "Trent answered sola scriptura in: 1) Session IV (1546) 2) Session VI (1547) 3) Session XXIII (1563) 4) The Roman Catechism only",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "sola_trent_scriptura", "expected": 1, "hint": "Session IV received Scripture and tradition with equal reverence and listed the canon." }]
      },
      {
        "label": "Sola gratia excludes: 1) God's gift of faith 2) Preaching 3) Human merit as salvation's cause 4) The sacraments",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "sola_gratia_excl", "expected": 3, "hint": "Grace alone is the source; Trent affirms grace's priority with real cooperation." }]
      },
      {
        "label": "Solus Christus disputes whether saints' intercession: 1) Exists 2) Participates in Christ's mediation or competes with it 3) Uses Latin 4) Began in 1517",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "sola_christus_dispute", "expected": 2, "hint": "Both sides confess one mediator; they differ on participation versus competition." }]
      },
      {
        "label": "Soli Deo gloria names God's glory as salvation's: 1) Instrument 2) Rule 3) Source 4) Goal",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "sola_gloria_goal", "expected": 4, "hint": "God's glory is the end; faith is the instrument, Scripture the rule, grace the source." }]
      },
      {
        "label": "Trent's showcase text on justification was: 1) James 2:24 2) Genesis 1:1 3) Psalm 23:1 4) John 1:1",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "sola_james", "expected": 1, "hint": "James 2:24 — justified by works and not by faith alone — anchored Trent's Session VI answer." }]
      },
      {
        "label": "Augsburg article 4 confesses justification: 1) By works of law 2) Freely, for Christ's sake, through faith 3) By indulgences 4) By national membership",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "sola_augsburg4", "expected": 2, "hint": "Article 4 states sola fide confessionally in 1530." }]
      },
      {
        "label": "The fivefold list of solas is: 1) Luther's 1517 manifesto 2) A decree of Trent 3) A later summary of sixteenth-century claims 4) A medieval formula",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "sola_list_later", "expected": 3, "hint": "Individual phrases are early; the tidy fivefold set was assembled later." }]
      },
      {
        "label": "Westminster calls Scripture: 1) A subordinate standard 2) The supreme judge in controversies 3) One equal authority among many 4) A private aid only",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "sola_westminster", "expected": 2, "hint": "Westminster Confession chapter 1 states sola scriptura as supreme judgment." }]
      },
      {
        "label": "On sola gratia, Trent and the reformers agreed that: 1) Unaided works earn salvation 2) Grace is unnecessary 3) Salvation is by God's grace, not unaided works 4) Cooperation belongs within justification",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "sola_gratia_agree", "expected": 3, "hint": "Trent anathematized unaided works; cooperation within justification was the disputed point." }]
      },
      {
        "label": "The mediator text both sides cite is: 1) James 2:24 2) Romans 1:17 3) 1 Timothy 2:5 4) Genesis 1:27",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "sola_mediator", "expected": 3, "hint": "1 Timothy 2:5 — one mediator, Christ Jesus — anchors solus Christus." }]
      }
    ]
  },
  {
    "id": "claim-source-lab",
    "title": "Claim-Source Lab",
    "introHtml": "<p><strong>Case — whose words are these?</strong> A student is matching claims to their source documents: Luther's Theses, Augsburg, Trent's sessions, Calvin's Institutes, the settlements. Match each claim to the document that actually states it — in Reformation study, attribution is accuracy.</p>",
    "taskHtml": "<p><strong>Step 0 — Own words first.</strong> Before matching any claim: ask which document states it in its own terms. Matching from an opponent's summary is how attributions go wrong. The first scored row tests that discipline. This lab teaches knowledge only; it cannot grade faith or membership.</p><p>Enter the number of the correct option for each decision point.</p><p>Name the document and date in your head before answering. In attribution work, the source is the check.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "SOURCE CALL — \"The entire life of believers to be one of repentance\" is: 1) Thesis 1 of the 95 Theses 2) Trent Session VI 3) Westminster chapter 1 4) The Peace of Augsburg",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "claim_thesis1", "expected": 1, "hint": "Thesis 1 frames Luther's 1517 document on repentance." }]
      },
      {
        "label": "Justification as remission plus renewal, faith as root, is defined by: 1) Augsburg article 4 2) Trent Session VI (1547) 3) The 95 Theses 4) The Scots Confession",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "claim_trent_just", "expected": 2, "hint": "Trent's 1547 decree joins remission with sanctification and renewal." }]
      },
      {
        "label": "The church as the assembly where the Gospel is purely preached is: 1) Augsburg article 7 2) Trent Session IV 3) The Institutes Book IV only 4) The Peace of Westphalia",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "claim_augsburg7", "expected": 1, "hint": "Augsburg article 7 defines the church by Word and sacrament." }]
      },
      {
        "label": "Scripture and tradition received with equal reverence is decreed by: 1) Westminster chapter 1 2) Trent Session IV (1546) 3) Luther's Small Catechism 4) The Formula of Concord",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "claim_trent_tradition", "expected": 2, "hint": "Session IV placed Scripture and unwritten traditions together and listed the canon." }]
      },
      {
        "label": "The believer's only comfort — belonging to Christ — opens: 1) The Heidelberg Catechism 2) The Roman Catechism 3) The Smalcald Articles 4) Exsurge Domine",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "claim_heidelberg", "expected": 1, "hint": "Heidelberg Q1 confesses belonging, body and soul, to Jesus Christ." }]
      },
      {
        "label": "Cuius regio, eius religio is the principle of: 1) The Marburg Colloquy 2) The Peace of Augsburg (1555) 3) The Council of Trent 4) The Geneva Ordinances",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "claim_cuius", "expected": 2, "hint": "Augsburg let each estate choose between the two recognized confessions." }]
      },
      {
        "label": "Election contemplated in Christ for assurance is taught in: 1) Calvin's Institutes, Book III 2) Trent Session VI 3) The 95 Theses 4) The Book of Concord's creeds",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "claim_calvin_election", "expected": 1, "hint": "Calvin places predestination in Book III, within union with Christ." }]
      },
      {
        "label": "A seminary in every diocese was ordered by: 1) Augsburg article 7 2) Trent Session XXIII (1563) 3) The First Book of Discipline 4) The Consensus Tigurinus",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "claim_seminary", "expected": 2, "hint": "Trent's Session XXIII mandated diocesan seminaries." }]
      },
      {
        "label": "The normal year 1624 for church property comes from: 1) The Peace of Augsburg 2) The Peace of Westphalia 3) The Diet of Worms 4) The Scots Confession",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "claim_normal", "expected": 2, "hint": "Westphalia fixed rights by possession on January 1, 1624." }]
      },
      {
        "label": "Justification by grace through faith confessed together in 1999 is: 1) The Joint Declaration 2) The Formula of Concord 3) Exsurge Domine 4) The Marburg Articles",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "claim_joint", "expected": 1, "hint": "The Joint Declaration was signed at Augsburg on October 31, 1999." }]
      },
      {
        "label": "The Supper as spiritual feeding uniting Zurich and Geneva is: 1) The Consensus Tigurinus (1549) 2) Augsburg article 10 3) Trent Session XIII 4) The Edict of Worms",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "claim_consensus", "expected": 1, "hint": "Bullinger and Calvin agreed on spiritual feeding in 1549." }]
      },
      {
        "label": "Indulgence evil gain abolished, collectors suppressed: 1) Leo X, 1515 2) Trent Session XXV (1563) 3) Luther, Thesis 50 4) Charles V, 1548",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "claim_indulgence_reform", "expected": 2, "hint": "Trent's final session reformed indulgences; Pius V cancelled payment-linked grants in 1567." }]
      }
    ]
  }
];
