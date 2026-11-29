// chr132 — Baptist & Non-Denominational: original study labs
module.exports = [
  {
    "id": "membership-path-lab",
    "title": "Membership Path Lab",
    "introHtml": "<p><strong>Case — three people, three starting points.</strong> A new convert has never been baptized. A believer was baptized as an infant in a Lutheran church. A believer was immersed in a Baptist church and has moved. Work out the correct membership path for each person in Baptist and non-denominational churches — from each church's own teaching, not from its label.</p>",
    "taskHtml": "<p><strong>Step 0 — Baptism history first.</strong> Before choosing any path: establish where the person starts and what the receiving church teaches about baptism. Those two facts decide every case in this lab, and guessing either one sends the person down the wrong path. The first scored row tests that discipline. This lab teaches knowledge only; it cannot make anyone a member of any church.</p><p>Enter the number of the correct option for each decision point.</p><p>State the person's starting point and the church's baptism teaching before answering. In membership questions, those two facts are the map.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "STARTING-POINT CALL — A never-baptized adult professes faith and seeks membership in a church following the Baptist Faith and Message. The correct path is: 1) Membership first, baptism optional 2) Infant baptism records required 3) Profession, baptism by immersion, then reception by the congregation 4) A bishop's approval",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "path_unbaptized_baptist",
            "expected": 3,
            "hint": "Article VII makes baptism a prerequisite: profession, immersion, then reception."
          }
        ]
      },
      {
        "label": "An infant-baptized believer seeks membership in that same Baptist church. The church will ordinarily: 1) Ask for profession and baptism by immersion 2) Receive her by letter 3) Ask for Catholic confirmation 4) Refuse her permanently",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "path_infant_baptist",
            "expected": 1,
            "hint": "Baptists do not count infant baptism as baptism in their understanding, so they baptize the professing believer."
          }
        ]
      },
      {
        "label": "An immersed Baptist in good standing moves and joins another Baptist church. The smoothest path is: 1) Rebaptism 2) Watch-care forever 3) A new profession with no baptism question asked 4) A letter of transfer confirming baptism and standing",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "path_transfer_letter",
            "expected": 4,
            "hint": "Letters confirm immersion and standing so rebaptism is unnecessary."
          }
        ]
      },
      {
        "label": "The same infant-baptized believer seeks membership in a Reformed-leaning non-denominational church that baptizes infants. The likely path is: 1) Required immersion 2) Reception on profession without rebaptism 3) Refusal 4) A ten-year wait",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "path_infant_reformed",
            "expected": 2,
            "hint": "A church baptizing infants recognizes infant baptism and receives on profession."
          }
        ]
      },
      {
        "label": "A new convert joins a non-denominational church whose statement requires believer's immersion, a class, and a covenant. Her path is: 1) Sign a card only 2) No baptism ever 3) A denominational vote 4) Profession, immersion, class, and covenant affirmation",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "path_nondenom_baptistlike",
            "expected": 4,
            "hint": "Baptist-like independents follow the same skeleton: profession, immersion, informed reception."
          }
        ]
      },
      {
        "label": "COMPUTED — A Baptist church receives members in this order: profession (step 1), baptism (step 2), reception (step 3). Enter the step number at which baptism occurs.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "path_baptism_step",
            "expected": 2,
            "hint": "Profession first, baptism second, reception third — baptism is step 2."
          }
        ]
      },
      {
        "label": "A college student will live near a Baptist church for nine months. The fitting membership option is: 1) Watch-care, temporary non-voting fellowship 2) Full transfer immediately 3) Discipline 4) Ordination",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "path_watchcare",
            "expected": 1,
            "hint": "Watch-care gives temporary belonging without full membership transfer."
          }
        ]
      },
      {
        "label": "A person immersed in a Baptist church joins a restorationist independent church, which asks detailed questions about her baptism. The church is most likely: 1) Doubting that baptism uses water 2) Requiring a bishop 3) Testing whether her baptism embodied conversion faith, by its own teaching 4) Forbidding immersion",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "path_restorationist",
            "expected": 3,
            "hint": "Restorationist churches tie baptism closely to conversion and examine its understanding."
          }
        ]
      },
      {
        "label": "A non-denominational church has no formal membership. A regular attender asks how to 'join.' The accurate answer is: 1) A vote is required 2) The church treats regular attenders as its church, with no membership process 3) A letter is required 4) Baptism by a bishop",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "path_no_membership",
            "expected": 2,
            "hint": "Some independents dispense with formal membership — a practice others criticize for weakening accountability."
          }
        ]
      },
      {
        "label": "Before reception, a Baptist church's membership class exists to: 1) Teach the gospel, baptism, beliefs, and covenant so joining is informed 2) Delay joining 3) Replace baptism 4) Collect dues",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "path_class_purpose",
            "expected": 1,
            "hint": "Classes make joining an informed commitment."
          }
        ]
      },
      {
        "label": "A member moves away in good standing. Her Baptist church should: 1) Discipline her 2) Erase her baptism 3) Refuse all contact 4) Dismiss her by letter to her new church",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "path_dismissal",
            "expected": 4,
            "hint": "Dismissal by letter moves membership in good standing."
          }
        ]
      },
      {
        "label": "Completing this course grants a student: 1) Membership in a Baptist church 2) Knowledge only — membership still takes a church's real process 3) Baptism 4) Ordination",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "path_course_grants",
            "expected": 2,
            "hint": "The course teaches knowledge; churches receive members by their own processes."
          }
        ]
      }
    ]
  },
  {
    "id": "statement-of-faith-lab",
    "title": "Statement of Faith Lab",
    "introHtml": "<p><strong>Case — two statements on the table.</strong> Church A confesses Scripture as supreme standard, salvation by grace through faith, believer's immersion, elder government with congregational votes, and leaves end-times sequence open. Church B confesses the same Scripture and salvation, baptizes infants, is led by a founding pastor with an advisory board, and requires its end-times chart for teachers. Both call themselves non-denominational. Read both statements with the seven questions and decide what each church will require and teach.</p>",
    "taskHtml": "<p><strong>Step 0 — Authority first.</strong> Before comparing any doctrine: ask what each church treats as its final standard and whether its statement subordinates itself to Scripture. Authority governs every other answer, and skipping it is how readers misjudge both churches. The first scored row tests that discipline. This lab teaches reading skill only; it cannot grade faith or membership.</p><p>Enter the number of the correct option for each decision point.</p><p>Name the grid row before answering. In statement reading, the question order is the control.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "AUTHORITY CALL — Both statements call Scripture the supreme standard and subordinate themselves to it. That means: 1) The statements can never be revised 2) The pastor outranks Scripture 3) Scripture judges the statements, which remain revisable summaries 4) Tradition outranks Scripture",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stmt_authority",
            "expected": 3,
            "hint": "A subordinate standard is tested by Scripture and may be revised under it."
          }
        ]
      },
      {
        "label": "Church A baptizes believers by immersion. An infant-baptized visitor seeking membership will be asked to: 1) Join by letter 2) Be confirmed 3) Profess faith and be immersed 4) Wait a year",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stmt_church_a_baptism",
            "expected": 3,
            "hint": "Church A's baptism teaching predicts its membership requirement."
          }
        ]
      },
      {
        "label": "Church B baptizes infants. The same visitor will most likely be: 1) Received on profession without rebaptism 2) Required to be immersed 3) Refused 4) Referred to a bishop",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stmt_church_b_baptism",
            "expected": 1,
            "hint": "A church baptizing infants recognizes infant baptism."
          }
        ]
      },
      {
        "label": "Church B requires its end-times chart for teachers. That requirement shows: 1) Openness on secondary matters 2) No end-times teaching 3) Baptist identity 4) Firmness: a secondary teaching bound on teaching office",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stmt_firmness",
            "expected": 4,
            "hint": "Firmness measures how strictly secondary matters are required."
          }
        ]
      },
      {
        "label": "Church A's government — elders with congregational votes — will be found in detail in: 1) Its music list 2) Its bylaws 3) Its building 4) Its network's logo",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stmt_bylaws",
            "expected": 2,
            "hint": "Government and removal processes live in the bylaws."
          }
        ]
      },
      {
        "label": "Church B is led by a founding pastor with an advisory board. The accountability question to ask is: 1) How large is the building? 2) What music is used? 3) How old is the church? 4) Who can correct or remove the pastor, and by what process?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stmt_accountability",
            "expected": 4,
            "hint": "Accountability structures decide whether leadership can be checked."
          }
        ]
      },
      {
        "label": "A third church's statement is silent on baptism and government. The reader should: 1) Read the bylaws, observe practice, and ask the pastor 2) Assume Baptist practice 3) Ignore both topics 4) Assume a bishop rules",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stmt_silence",
            "expected": 1,
            "hint": "Silence directs the reader to bylaws, practice, and direct questions."
          }
        ]
      },
      {
        "label": "A statement confesses the Trinity and resurrection nowhere. That omission is: 1) Minor 2) Proof of humility 3) Serious for a church claiming the Christian faith 4) A Baptist marker",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stmt_core_omission",
            "expected": 3,
            "hint": "The Trinity and resurrection belong to the historic core every covered tradition confesses."
          }
        ]
      },
      {
        "label": "Church A teaches what it publishes; Church B's pastor contradicts its statement weekly. The reader should: 1) Believe both statements equally 2) Believe practice where it contradicts paper, and ask why 3) Ignore preaching 4) Join Church B for its statement",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stmt_practice",
            "expected": 2,
            "hint": "Practice shows what the church is; the gap must be investigated."
          }
        ]
      },
      {
        "label": "COMPUTED — The seven questions are authority, God and Jesus, salvation, ordinances, government, end times, and membership. Enter the number of questions.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stmt_seven",
            "expected": 7,
            "hint": "Count them: authority (1), God and Jesus (2), salvation (3), ordinances (4), government (5), end times (6), membership (7)."
          }
        ]
      },
      {
        "label": "Two churches share contemporary music but differ on every grid row. The music tells the reader: 1) Almost nothing reliable about their theology 2) Their theology is identical 3) Both are Baptist 4) Both are charismatic",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stmt_style",
            "expected": 1,
            "hint": "Style follows culture, not doctrine; documents are the evidence."
          }
        ]
      },
      {
        "label": "A statement says 'salvation by grace through faith' and calls baptism 'the first act of obedience.' Its baptism order is: 1) Baptism produces salvation 2) No baptism 3) Baptism before faith 4) Salvation first, baptism as testimony — the Baptist pattern",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stmt_order",
            "expected": 4,
            "hint": "The verbs place salvation first and baptism as obedient testimony."
          }
        ]
      }
    ]
  },
  {
    "id": "ordinance-matching-lab",
    "title": "Ordinance Matching Lab",
    "introHtml": "<p><strong>Case — an ordinances chart with blank rows.</strong> A student is matching teachings about baptism and the Lord's Supper to the traditions that hold them, from each tradition's own sources. Match each row by the source that states it — the Baptist Faith and Message, the Catechism, the Lutheran confessions, or the Reformed confessions — not by slogans about them.</p>",
    "taskHtml": "<p><strong>Step 0 — Own words first.</strong> Before matching any row: ask how the tradition itself states the teaching in its primary source. Matching from another tradition's criticism is how charts go wrong. The first scored row tests that discipline. This lab teaches knowledge only; it cannot grade faith or membership.</p><p>Enter the number of the correct option for each decision point.</p><p>Name the source in your head before answering. In matching work, the source is the check.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "SOURCE CALL — 'The immersion of a believer in water,' as a definition of baptism, comes from: 1) The Catholic Catechism 2) The Baptist Faith and Message, Article VII 3) The Augsburg Confession 4) The Westminster Confession",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ord_bfm_baptism",
            "expected": 2,
            "hint": "Article VII defines baptism as the immersion of a believer."
          }
        ]
      },
      {
        "label": "Transubstantiation, stated in its own teaching, belongs to: 1) Baptists 2) Reformed churches 3) The Catholic Church 4) Lutherans",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ord_transubstantiation",
            "expected": 3,
            "hint": "Transubstantiation is the Catholic teaching on the Eucharist."
          }
        ]
      },
      {
        "label": "Christ's true body and blood given in the Sacrament, without transubstantiation as the explanation, is taught by: 1) Baptists 2) Catholics 3) Lutherans 4) No tradition",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ord_lutheran_presence",
            "expected": 3,
            "hint": "Lutherans confess the true presence while rejecting transubstantiation's explanation."
          }
        ]
      },
      {
        "label": "Believers feeding on Christ spiritually by faith through the Spirit in the Supper is the teaching of: 1) Reformed churches 2) Baptists 3) Catholics 4) Lutherans",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ord_spiritual_presence",
            "expected": 1,
            "hint": "Spiritual presence is the Reformed formulation."
          }
        ]
      },
      {
        "label": "A symbolic act of obedience memorializing Christ's death describes the Supper in: 1) The Catholic Catechism 2) The Augsburg Confession 3) The Heidelberg Catechism 4) The Baptist Faith and Message",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ord_memorial",
            "expected": 4,
            "hint": "Article VII calls the Supper a symbolic act of obedience memorializing the Redeemer's death."
          }
        ]
      },
      {
        "label": "Infant baptism is practiced by: 1) Baptists only 2) Catholic, Lutheran, and Reformed churches 3) No covered tradition 4) Baptists and Catholics only",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ord_infant",
            "expected": 2,
            "hint": "Catholic, Lutheran, and Reformed traditions baptize infants; Baptists baptize believers."
          }
        ]
      },
      {
        "label": "Baptism as a prerequisite to membership and the Supper is stated in: 1) The Catholic Catechism 2) The Westminster Confession 3) No source 4) The Baptist Faith and Message, Article VII",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ord_prerequisite",
            "expected": 4,
            "hint": "Article VII calls baptism a prerequisite to membership privileges and the Lord's Supper."
          }
        ]
      },
      {
        "label": "Closed communion — the table restricted to local members — is a practice found among: 1) Some Baptist churches 2) All churches everywhere 3) Catholic parishes as a Baptist term 4) No churches",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ord_closed",
            "expected": 1,
            "hint": "Closed communion is one of the Baptist variations on the table invitation."
          }
        ]
      },
      {
        "label": "COMPUTED — Baptist teaching counts how many ordinances? Enter the number.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ord_count",
            "expected": 2,
            "hint": "Baptists observe two ordinances: baptism and the Lord's Supper."
          }
        ]
      },
      {
        "label": "The memorial view argues from Jesus' words: 1) 'I am the door' as a command 2) 'It is finished' as a liturgy 3) 'Do this in remembrance of me' 4) 'Follow me' as a recipe",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ord_remembrance",
            "expected": 3,
            "hint": "Luke 22:19's remembrance words ground the memorial reading."
          }
        ]
      },
      {
        "label": "A church invites all professing believers present to the table. Its practice is: 1) Closed communion 2) Open communion 3) Close communion 4) No communion",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ord_open",
            "expected": 2,
            "hint": "Open communion invites all professing believers present."
          }
        ]
      }
    ]
  }
];
