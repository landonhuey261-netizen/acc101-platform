// chr104 — How to Study the Bible: original study labs
module.exports = [
  {
    "id": "canon-counts-lab",
    "title": "Canon Counts Lab",
    "introHtml": "<p><strong>Case — two Bibles, one table.</strong> A Catholic Bible and a Protestant Bible sit side by side for a study group. Work the counts and the history in order: settle the boundary question, count both canons, name the difference, and place the council — checking every number before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Boundary first.</strong> Before counting: each tradition's canon is the list its recognized boundary receives — the Septuagint tradition affirmed at Trent for Catholics, the Hebrew canon for Protestants. Counting without the boundary is how the difference gets misdescribed. The first scored row is that decision. This lab teaches knowledge only; it grants no credit and cannot grade faith.</p><p>Enter the number of the correct option (or the computed value where the row asks for one).</p><p>Work each count on paper first. In canon questions, the numbers are the argument.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "BOUNDARY CALL — The Catholic canon's Old Testament boundary comes from: 1) The Hebrew canon alone 2) The Septuagint tradition affirmed at Trent 3) Luther's appendix 4) Modern publishers",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cc_boundary",
            "expected": 2,
            "hint": "Catholics receive the Septuagint tradition's books, affirmed at Trent in 1546."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the Catholic Old Testament book count.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cc_cath_ot",
            "expected": 46,
            "hint": "46 Old Testament books, including the 7 deuterocanonical books."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the Protestant Old Testament book count.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cc_prot_ot",
            "expected": 39,
            "hint": "39 Old Testament books, matching the Hebrew canon's contents."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the shared New Testament book count.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cc_nt",
            "expected": 27,
            "hint": "Both traditions receive the same 27-book New Testament."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the Catholic total (Old + New).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cc_cath_total",
            "expected": 73,
            "hint": "46 + 27 = 73."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the Protestant total (Old + New).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cc_prot_total",
            "expected": 66,
            "hint": "39 + 27 = 66."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the difference between the totals.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cc_diff",
            "expected": 7,
            "hint": "73 - 66 = 7 books."
          }
        ]
      },
      {
        "label": "Which is deuterocanonical? 1) Sirach 2) Isaiah 3) Genesis 4) Psalms",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cc_pick",
            "expected": 1,
            "hint": "Sirach is deuterocanonical, with Tobit, Judith, Wisdom, Baruch, and 1-2 Maccabees."
          }
        ]
      },
      {
        "label": "Which is NOT deuterocanonical? 1) Judith 2) Baruch 3) Exodus 4) Wisdom",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cc_not",
            "expected": 3,
            "hint": "Exodus is in both canons."
          }
        ]
      },
      {
        "label": "The council affirming the Catholic canon in 1546 was: 1) Nicaea 2) Trent 3) Chalcedon 4) Vatican I",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cc_trent",
            "expected": 2,
            "hint": "Trent affirmed the 73-book canon in 1546."
          }
        ]
      },
      {
        "label": "Additions appear inside which two shared books? 1) Esther and Daniel 2) Ruth and Jonah 3) Mark and Luke 4) Job and Ecclesiastes",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cc_add",
            "expected": 1,
            "hint": "Longer Greek forms of Esther and Daniel are included in the Catholic Old Testament."
          }
        ]
      },
      {
        "label": "The Septuagint is: 1) A Latin translation 2) A Greek translation of the Hebrew Scriptures 3) A church council 4) A commentary",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cc_lxx",
            "expected": 2,
            "hint": "The Septuagint is the ancient Greek translation widely used by the early church."
          }
        ]
      }
    ]
  },
  {
    "id": "genre-identification-lab",
    "title": "Genre Identification Lab",
    "introHtml": "<p><strong>Case — a notebook of unlabeled passages.</strong> A study group has copied twelve passage references without genre labels. Identify each passage's kind of writing from its features before anyone interprets it — genre first, meaning second.</p>",
    "taskHtml": "<p><strong>Step 0 — Genre first.</strong> Before interpreting any passage: name its kind of writing and its reading rules. Interpreting before identifying genre is how proverbs become formulas and symbols become timetables. The first scored row tests that discipline. This lab teaches knowledge only; it cannot grade devotion.</p><p>Enter the number of the correct option for each decision point.</p><p>State the genre's reading rule in your head before answering.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "METHOD CALL — The first question to ask of any passage is: 1) What does it mean to me? 2) What kind of writing is this? 3) Which verse is quotable? 4) How fast can I apply it?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gi_first",
            "expected": 2,
            "hint": "Genre sets the reading rules before interpretation begins."
          }
        ]
      },
      {
        "label": "Genesis 37 (Joseph sold by his brothers) is: 1) Narrative 2) A psalm 3) An epistle 4) A law code",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gi_gen37",
            "expected": 1,
            "hint": "Genesis 37 tells a story through plot and character."
          }
        ]
      },
      {
        "label": "Psalm 23 is: 1) An epistle 2) Poetry of trust 3) A genealogy 4) Apocalyptic vision",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gi_ps23",
            "expected": 2,
            "hint": "Psalm 23 is poetry built on shepherd and host imagery."
          }
        ]
      },
      {
        "label": "Proverbs 15:1 ('a soft answer turns away wrath') is: 1) A wisdom saying 2) A command of Moses 3) A prophecy of Babylon 4) A Gospel",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gi_prov",
            "expected": 1,
            "hint": "Proverbs state general wisdom patterns."
          }
        ]
      },
      {
        "label": "Romans 8 is: 1) A psalm 2) A parable 3) Epistle argument 4) A law list",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gi_rom8",
            "expected": 3,
            "hint": "Romans is Paul's letter arguing to the Roman church."
          }
        ]
      },
      {
        "label": "Revelation 1 is: 1) Apocalyptic writing 2) A genealogy 3) A wisdom saying 4) A travel diary",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gi_rev",
            "expected": 1,
            "hint": "Revelation unveils through Old Testament-rooted symbols."
          }
        ]
      },
      {
        "label": "Exodus 20 is: 1) A parable 2) Covenant law 3) A psalm 4) An epistle",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gi_ex20",
            "expected": 2,
            "hint": "Exodus 20 gives the Ten Commandments to Israel."
          }
        ]
      },
      {
        "label": "Luke 15 (prodigal son) is: 1) A parable 2) A law code 3) A letter 4) A psalm",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gi_luke15",
            "expected": 1,
            "hint": "The prodigal son is a parable with one main thrust."
          }
        ]
      },
      {
        "label": "Isaiah 40 ('Comfort, comfort my people') is: 1) Prophecy 2) A genealogy 3) A Gospel 4) A concordance",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gi_isa40",
            "expected": 1,
            "hint": "Isaiah 40 speaks God's word to exiles facing return."
          }
        ]
      },
      {
        "label": "Matthew 5-7 is: 1) An epistle 2) Jesus' teaching discourse within a Gospel 3) A psalm 4) Apocalyptic vision",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gi_matt",
            "expected": 2,
            "hint": "The Sermon on the Mount is teaching discourse inside Matthew's narrative."
          }
        ]
      },
      {
        "label": "Reading Daniel's beasts as literal animals would be: 1) Sound genre work 2) A genre error 3) A word study 4) A cross-reference",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gi_daniel",
            "expected": 2,
            "hint": "Apocalyptic symbols are not literal photographs."
          }
        ]
      },
      {
        "label": "Treating a proverb as an unconditional guarantee is: 1) Wisdom judgment 2) A genre error 3) Observation 4) Application done well",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gi_formula",
            "expected": 2,
            "hint": "Proverbs state patterns; formulas misread the genre."
          }
        ]
      }
    ]
  },
  {
    "id": "interpretation-decisions-lab",
    "title": "Interpretation Decisions Lab",
    "introHtml": "<p><strong>Case — a study group with four disputed readings.</strong> Each reading sounds plausible until the paragraph is opened. Work the decisions in order: restore context, test against genre, separate meaning from significance, and only then approve an application.</p>",
    "taskHtml": "<p><strong>Step 0 — Context first.</strong> Before approving any reading: read the paragraph, name the genre, identify author and audience. Approving first and checking later is how misreadings spread. The first scored row tests that discipline. This lab teaches knowledge only; it grants no credential and cannot grade faith.</p><p>Enter the number of the correct option for each decision point.</p><p>Open the paragraph in your head before answering. Context is the control.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "METHOD CALL — A disputed reading should first be tested against: 1) Its popularity 2) Its paragraph, genre, and audience 3) Its quotability 4) Its age",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "id_first",
            "expected": 2,
            "hint": "Paragraph, genre, and audience test every reading."
          }
        ]
      },
      {
        "label": "Philippians 4:13 in context promises: 1) Success in any ambition 2) Contentment in plenty and need through Christ 3) Freedom from hardship 4) Victory in competition",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "id_phil",
            "expected": 2,
            "hint": "The paragraph concerns contentment in every circumstance."
          }
        ]
      },
      {
        "label": "Jeremiah 29:11 was addressed to: 1) Babylonian exiles 2) A Roman church 3) A king at his coronation 4) Travelers",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "id_jer",
            "expected": 1,
            "hint": "The letter speaks to exiles facing seventy years."
          }
        ]
      },
      {
        "label": "Psalm 14:1, read fully, says: 1) God does not exist 2) The fool says there is no God 3) David doubts God 4) Fools write psalms",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "id_ps14",
            "expected": 2,
            "hint": "The verse quotes the fool to condemn the claim."
          }
        ]
      },
      {
        "label": "Romans 8:28 means: 1) Every event is good 2) God works within all things for his people's good amid suffering 3) Believers avoid persecution 4) Plans always succeed",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "id_rom28",
            "expected": 2,
            "hint": "The groaning chapter frames the promise."
          }
        ]
      },
      {
        "label": "A narrative describing a wicked act: 1) Endorses it 2) Commands it 3) Reports it without necessarily approving 4) Makes it a promise",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "id_narr",
            "expected": 3,
            "hint": "Description is not endorsement; story signals judge."
          }
        ]
      },
      {
        "label": "Meaning differs from significance in that meaning is: 1) What the author communicated to first readers 2) Whatever a reader feels 3) A later sermon 4) An application",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "id_meaning",
            "expected": 1,
            "hint": "Meaning is anchored in the text's own world."
          }
        ]
      },
      {
        "label": "A word's meaning in a passage is settled chiefly by: 1) Its root 2) Its context and author usage 3) Its English history 4) Its longest lexicon entry",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "id_word",
            "expected": 2,
            "hint": "Usage in context controls meaning."
          }
        ]
      },
      {
        "label": "An application contradicting the passage's interpretation: 1) Is acceptable if sincere 2) Fails the text test 3) Proves the interpretation wrong 4) Needs no testing",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "id_app",
            "expected": 2,
            "hint": "Application may not contradict interpretation."
          }
        ]
      },
      {
        "label": "Clear passages govern obscure ones because: 1) Plain teaching anchors harder texts 2) Obscure texts are unimportant 3) Clear texts are shorter 4) Obscure texts are later additions",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "id_clear",
            "expected": 1,
            "hint": "The author's clear teaching frames difficult passages."
          }
        ]
      },
      {
        "label": "Completing this lab grants: 1) Ordination 2) College credit 3) Knowledge only 4) Church membership",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "id_grants",
            "expected": 3,
            "hint": "This course teaches knowledge only; no credit, degree, ordination, or membership."
          }
        ]
      }
    ]
  }
];
