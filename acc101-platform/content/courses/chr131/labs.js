// chr131 — Lutheran & Reformed Theology: original study labs
module.exports = [
  {
    "id": "doctrine-source-matching-lab",
    "title": "Doctrine-Source Matching Lab",
    "introHtml": "<p><strong>Case — a comparison chart with blank source rows.</strong> A student is matching doctrines to the documents that state them: Augsburg articles, catechism questions, Westminster chapters, and the Canons of Dort. Match each row from the traditions' own confessions, not from slogans about them.</p>",
    "taskHtml": "<p><strong>Step 0 — Own words first.</strong> Before matching any row: ask how the tradition itself states the teaching in its primary source. Matching from another tradition's criticism is how charts go wrong. The first scored row tests exactly that discipline. This lab teaches knowledge only; it cannot grade faith or membership.</p><p>Enter the number of the correct option for each decision point.</p><p>Name the source in your head before answering. In comparison work, the source is the check.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "SOURCE CALL — Justification by grace, for Christ's sake, through faith is stated as a chief article in: 1) Augsburg Confession Article IV 2) Westminster chapter 21 3) Heidelberg Question 74 4) Augsburg Article XV",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "src_justification",
            "expected": 1,
            "hint": "Augsburg IV is the Lutheran article on justification."
          }
        ]
      },
      {
        "label": "The church as the assembly where the Gospel is taught purely and sacraments administered rightly is: 1) Westminster chapter 3 2) Heidelberg Question 1 3) Canons of Dort, first head 4) Augsburg Article VII",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "src_church_marks",
            "expected": 4,
            "hint": "Augsburg VII defines the church by Gospel and sacraments."
          }
        ]
      },
      {
        "label": "Scripture as the supreme judge in all controversies is confessed in: 1) Small Catechism, Creed 2) Augsburg Article IX 3) Westminster Confession chapter 1 4) Heidelberg Question 85",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "src_supreme_judge",
            "expected": 3,
            "hint": "Westminster chapter 1 settles Scripture's authority first."
          }
        ]
      },
      {
        "label": "The only comfort in life and death — belonging body and soul to Christ — opens: 1) The Augsburg Confession 2) The Heidelberg Catechism 3) The Westminster Shorter Catechism 4) The Formula of Concord",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "src_comfort",
            "expected": 2,
            "hint": "Heidelberg Question 1 opens with the only comfort."
          }
        ]
      },
      {
        "label": "Man's chief end — to glorify God and enjoy him forever — is: 1) Heidelberg Question 2 2) Augsburg Article XX 3) Westminster Shorter Catechism Question 1 4) Small Catechism, Prayer",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "src_chief_end",
            "expected": 3,
            "hint": "The Shorter Catechism opens with the chief end."
          }
        ]
      },
      {
        "label": "Repentance as contrition and faith, with works following, is defined in: 1) Augsburg Article XII 2) Westminster chapter 29 3) Heidelberg Question 21 4) Canons of Dort, fifth head",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "src_repentance",
            "expected": 1,
            "hint": "Augsburg XII defines repentance's two parts."
          }
        ]
      },
      {
        "label": "God ordaining whatsoever comes to pass, without being sin's author, is confessed in: 1) Augsburg Article XVIII 2) Small Catechism, Baptism 3) Heidelberg Question 26 4) Westminster Confession chapter 3",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "src_decree",
            "expected": 4,
            "hint": "Westminster chapter 3 treats God's eternal decree with its guards."
          }
        ]
      },
      {
        "label": "Children are to be baptized because they belong to God's covenant and church, according to: 1) Augsburg Article X 2) Heidelberg Question 74 3) Westminster chapter 31 4) Small Catechism, Altar",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "src_infant_baptism",
            "expected": 2,
            "hint": "Heidelberg 74 grounds infant baptism in covenant belonging."
          }
        ]
      },
      {
        "label": "Human traditions serving peace and order may be kept, according to: 1) Westminster chapter 21 2) Heidelberg Question 80 3) Canons of Dort, third head 4) Augsburg Article XV",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "src_traditions",
            "expected": 4,
            "hint": "Augsburg XV judges traditions by service to peace and order."
          }
        ]
      },
      {
        "label": "The doctrines of grace answered against the Remonstrants are confessed in: 1) The Apology 2) The Large Catechism 3) The Canons of Dort 4) The Smalcald Articles",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "src_dort",
            "expected": 3,
            "hint": "Dort (1618-19) answered the Remonstrant articles."
          }
        ]
      },
      {
        "label": "The keys of the kingdom exercised in preaching and discipline are treated in: 1) Heidelberg Question 85 2) Augsburg Article V 3) Westminster chapter 7 4) Small Catechism, Commandments",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "src_keys",
            "expected": 1,
            "hint": "Heidelberg 85 treats preaching and discipline as the keys."
          }
        ]
      }
    ]
  },
  {
    "id": "sacrament-views-lab",
    "title": "Sacrament Views Lab",
    "introHtml": "<p><strong>Case — two baptismal fonts and two tables.</strong> A student must state each tradition's sacramental teaching accurately: what Baptism gives, who receives it, what communicants receive, and what each confession rejects. Work from Augsburg IX-X, the Small Catechism, Westminster 27-29, and Heidelberg 65-82.</p>",
    "taskHtml": "<p><strong>Step 0 — Grammar first.</strong> Before answering any row: name which tradition's grammar the row uses — saving act or covenant seal, sacramental union or spiritual presence. Mixing grammars is how sacramental teaching gets caricatured. The first scored row tests that discipline. This lab teaches knowledge only; it cannot administer any sacrament.</p><p>Enter the number of the correct option for each decision point.</p><p>State the tradition in your head before answering. In sacramental questions, the grammar is the check.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "GRAMMAR CALL — 'Christ's body and blood are present and distributed with bread and wine to all who eat and drink' is the grammar of: 1) Reformed spiritual presence 2) Lutheran sacramental union 3) Transubstantiation 4) Memorialism",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sac_union",
            "expected": 2,
            "hint": "Distribution to all communicants is Augsburg X's sacramental union."
          }
        ]
      },
      {
        "label": "In Lutheran teaching, Baptism works forgiveness because: 1) The Word of God in and with the water is trusted by faith 2) Water is naturally holy 3) The pastor is sinless 4) The ceremony is ancient",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sac_water_word",
            "expected": 1,
            "hint": "The Small Catechism joins Word, water, and faith."
          }
        ]
      },
      {
        "label": "Reformed teaching calls Baptism a sign and seal meaning it: 1) Saves automatically 2) Is only a dedication 3) Signifies and seals God's covenant promise, effective by the Spirit in his time 4) Must be repeated at profession",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sac_seal",
            "expected": 3,
            "hint": "Westminster 28 ties efficacy to the Spirit, not the moment."
          }
        ]
      },
      {
        "label": "Infant baptism is practiced by: 1) Neither tradition 2) Lutherans only 3) Reformed only 4) Both Lutheran and Reformed churches",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sac_both_infants",
            "expected": 4,
            "hint": "Both baptize infants, on distinguishable theological grounds."
          }
        ]
      },
      {
        "label": "An unbelieving communicant, in Lutheran teaching, receives: 1) Nothing 2) Automatic salvation 3) Christ's body and blood to judgment 4) Only a blessing",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sac_unbeliever_lutheran",
            "expected": 3,
            "hint": "The Formula confesses oral reception even by unbelievers, to judgment."
          }
        ]
      },
      {
        "label": "An unbelieving communicant, in Reformed teaching, receives: 1) The elements without communion in Christ 2) Christ's body locally 3) Automatic regeneration 4) A repeated sacrifice",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sac_unbeliever_reformed",
            "expected": 1,
            "hint": "Westminster 29 denies the ungodly enjoy communion with Christ in the Supper."
          }
        ]
      },
      {
        "label": "Both traditions reject which account of the Supper? 1) Real communion in Christ 2) Self-examination 3) The words 'for you' 4) A repeated sacrifice of Christ",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sac_reject_sacrifice",
            "expected": 4,
            "hint": "Both confess Christ's sacrifice as once for all."
          }
        ]
      },
      {
        "label": "Lutherans reject transubstantiation because they: 1) Deny Christ's presence 2) Refuse its substance-conversion explanation while confessing the gift 3) Call the Supper a bare symbol 4) Reject Christ's words",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sac_reject_transub",
            "expected": 2,
            "hint": "Lutherans keep the gift and refuse the philosophical mechanics."
          }
        ]
      },
      {
        "label": "Reformed spiritual presence teaches Christ's body is: 1) Locally in the bread 2) Absent in every sense 3) In heaven, while believers feed on Christ by faith through the Spirit 4) Converted into bread",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sac_spiritual",
            "expected": 3,
            "hint": "Heidelberg 75-82 confesses feeding by faith while Christ's body is in heaven."
          }
        ]
      },
      {
        "label": "A prior triune Baptism is treated by both traditions as: 1) Once-for-all and not repeated 2) To be repeated at transfer 3) Valid only if by immersion 4) Expiring at adulthood",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sac_once",
            "expected": 1,
            "hint": "Both refuse rebaptism; mode does not determine validity."
          }
        ]
      },
      {
        "label": "Worthy reception in both traditions requires: 1) Sinlessness 2) Emotional intensity 3) Clerical status 4) Faith in Christ's promise with self-examination",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sac_worthy",
            "expected": 4,
            "hint": "Both direct communicants to faith and examination, not perfection."
          }
        ]
      }
    ]
  },
  {
    "id": "membership-paths-lab",
    "title": "Membership Paths Lab",
    "introHtml": "<p><strong>Case — four people, four starting points.</strong> An unbaptized adult, a baptized Baptist adult, a baptized Lutheran infant now grown, and a baptized Reformed teenager who has not professed faith. Work out the correct joining path for each in Lutheran and Reformed churches — the real process, not the shortcut.</p>",
    "taskHtml": "<p><strong>Step 0 — Starting point first.</strong> Before choosing any path: establish where the person actually starts — baptized or not, and in which tradition. The right next step depends entirely on that starting point. The first scored row tests that discipline. This lab teaches knowledge only; it cannot make anyone a member of any church.</p><p>Enter the number of the correct option for each decision point.</p><p>State each person's starting point before answering. In membership questions, the starting point is the map.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "STARTING-POINT CALL — A never-baptized adult wants to join a Lutheran church. The correct path is: 1) Immediate communion 2) Instruction, then Baptism with profession of faith 3) Transfer letter 4) Confirmation with no Baptism",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mem_unbaptized_lutheran",
            "expected": 2,
            "hint": "Instruction precedes Baptism and profession for unbaptized adults."
          }
        ]
      },
      {
        "label": "A never-baptized adult wants to join a Presbyterian church. The correct path is: 1) Instruction, Baptism, and profession examined by the session 2) Rebaptism by immersion only 3) No examination ever 4) Episcopal confirmation",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mem_unbaptized_reformed",
            "expected": 1,
            "hint": "The session examines profession; Baptism precedes communicant membership."
          }
        ]
      },
      {
        "label": "A baptized Baptist adult joins a Lutheran congregation. Ordinarily she is: 1) Baptized again 2) Treated as unbaptized 3) Required to complete OCIA 4) Instructed and received by profession or transfer without rebaptism",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mem_baptist_to_lutheran",
            "expected": 4,
            "hint": "Triune Baptism is recognized and not repeated."
          }
        ]
      },
      {
        "label": "A baptized Lutheran infant, now fourteen, is ready for communion in her congregation. The ordinary path is: 1) Rebaptism 2) Ordination 3) Catechesis and confirmation as affirmation of Baptism 4) No instruction needed",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mem_lutheran_youth",
            "expected": 3,
            "hint": "Confirmation follows catechesis and affirms Baptism."
          }
        ]
      },
      {
        "label": "A baptized Reformed teenager has not professed faith. Her status is: 1) Not a member at all 2) Communicant member 3) Non-communicant covenant member under nurture 4) Excommunicated",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mem_reformed_youth",
            "expected": 3,
            "hint": "Baptized children are members not yet admitted to the table."
          }
        ]
      },
      {
        "label": "That teenager is admitted to the Lord's Supper after: 1) A credible profession examined by the elders 2) A second Baptism 3) Reaching eighteen automatically 4) Parental demand alone",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mem_profession",
            "expected": 1,
            "hint": "Elders examine profession before admitting to the table."
          }
        ]
      },
      {
        "label": "Lutheran confirmation is: 1) A sacrament instituted by Christ 2) A second Baptism 3) Episcopal ordination 4) A rite of public confession after catechesis",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mem_confirmation",
            "expected": 4,
            "hint": "Confirmation affirms Baptism; Baptism and the Supper are the sacraments."
          }
        ]
      },
      {
        "label": "A member disciplined by a Presbyterian session who believes the decision unjust may: 1) Demand a civil court doctrinal ruling 2) Appeal to wider assemblies of elders 3) Override the session alone 4) Commune elsewhere without process",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mem_appeal",
            "expected": 2,
            "hint": "Graded assemblies hear appeals with accountability."
          }
        ]
      },
      {
        "label": "Communion for visitors at a close-communion Lutheran congregation ordinarily requires: 1) Nothing at all 2) A course certificate 3) Speaking with the pastor about instruction and fellowship 4) Rebaptism",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mem_close_communion",
            "expected": 3,
            "hint": "Close communion rests on shared confession after instruction."
          }
        ]
      },
      {
        "label": "The right first step for anyone exploring joining either tradition is: 1) Talking with the pastor or elders and beginning instruction 2) Demanding membership the same day 3) Skipping the church's teaching 4) Presenting a quiz score",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mem_first_step",
            "expected": 1,
            "hint": "Both traditions begin with conversation and catechesis."
          }
        ]
      },
      {
        "label": "Completing this app course grants: 1) Church membership 2) Ordination 3) Baptism 4) Knowledge only — no membership, credit, or credential",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mem_course_grants",
            "expected": 4,
            "hint": "Membership and sacraments come through a real church's process."
          }
        ]
      }
    ]
  }
];
