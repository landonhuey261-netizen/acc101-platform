// chr142 — Christian Life, Ethics & Worship: original study labs
module.exports = [
  {
    "id": "calendar-sequencing-lab",
    "title": "Calendar Sequencing Lab",
    "introHtml": "<p><strong>Case — a year planner with blank seasons.</strong> A student is building a church-year planner: each season must be placed in order, its length counted, and its anchor feasts named. Sequence the year from Advent to Christ the King — and check every count before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Sequence first.</strong> Before counting days: fix the order of the seasons. Counts attached to the wrong season are how calendar errors happen. The first scored row is that sequence decision — get it right before anything else moves. This lab teaches knowledge only; it cannot grade worship attendance.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each count on paper before entering it. In calendar questions, the numbers are the argument.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "SEQUENCE CALL — Which season opens the church year? 1) Lent 2) Advent 3) Ordinary Time 4) Easter",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cal_open",
            "expected": 2,
            "hint": "The church year begins with Advent, the season of waiting before Christmas."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the number of Sundays in Advent.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cal_advent_sundays",
            "expected": 4,
            "hint": "Advent is the four weeks before Christmas."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the number of days in the Christmas season, from December 25 to Epiphany.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cal_christmas_days",
            "expected": 12,
            "hint": "The twelve days of Christmas run to January 6."
          }
        ]
      },
      {
        "label": "Epiphany falls on: 1) January 6 2) December 25 3) February 2 4) March 25",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cal_epiphany",
            "expected": 1,
            "hint": "Epiphany, January 6, celebrates Christ shown to the nations."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the number of fasting days in Lent.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cal_lent_fast",
            "expected": 40,
            "hint": "Lent's forty days echo Jesus' wilderness fast."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the number of calendar days from Ash Wednesday to Easter Sunday.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cal_ash_days",
            "expected": 46,
            "hint": "Forty fasting days plus six Sundays gives 46 calendar days."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the number of Sundays within Lent that explain the 40/46 difference.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cal_lent_sundays",
            "expected": 6,
            "hint": "Six Sundays are not counted as fasting days: 40 + 6 = 46."
          }
        ]
      },
      {
        "label": "Holy Week begins with: 1) Maundy Thursday 2) Palm Sunday 3) Good Friday 4) Ash Wednesday",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cal_holyweek",
            "expected": 2,
            "hint": "Palm Sunday, recalling the entry into Jerusalem, opens Holy Week."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the number of days in the Easter season, from Easter Sunday to Pentecost.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cal_easter_days",
            "expected": 50,
            "hint": "Eastertide is fifty days, ending at Pentecost."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the number of days in the Catholic Easter Triduum.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cal_triduum",
            "expected": 3,
            "hint": "The Triduum joins Holy Thursday evening, Good Friday, and the Easter Vigil."
          }
        ]
      },
      {
        "label": "The last Sunday of the church year, before Advent begins again, is: 1) Pentecost 2) Epiphany 3) Christ the King 4) Palm Sunday",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cal_last",
            "expected": 3,
            "hint": "Christ the King closes the year before Advent opens the next."
          }
        ]
      },
      {
        "label": "Which sequence is correct? 1) Lent, Advent, Easter, Christmas 2) Advent, Christmas, Lent, Easter 3) Easter, Advent, Christmas, Lent 4) Christmas, Easter, Advent, Lent",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "cal_sequence",
            "expected": 2,
            "hint": "Advent, Christmas, Epiphany, Lent, Holy Week, Easter, Pentecost, Ordinary Time."
          }
        ]
      }
    ]
  },
  {
    "id": "ethics-case-lab",
    "title": "Ethics Case Lab",
    "introHtml": "<p><strong>Case — four workplaces, four decisions.</strong> An employee can pad an expense report. A manager can withhold wages. A witness can shade testimony. A spouse faces a marriage in crisis. Work each case in order: name the commandment, name the tradition's own teaching, then decide — the case is decided by the teaching, not by convenience.</p>",
    "taskHtml": "<p><strong>Step 0 — Commandment first.</strong> Before deciding any case: name the commandment that governs it and the tradition whose teaching you are applying. Deciding first and citing later is how ethics cases go wrong. The first scored row tests that discipline. This lab teaches knowledge only; it cannot grade anyone's moral life.</p><p>Enter the number of the correct option for each decision point.</p><p>Name the commandment in your head before answering. In ethics cases, the commandment is the map.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "COMMANDMENT CALL — Padding an expense report is governed chiefly by the command against: 1) Murder 2) Stealing 3) Idolatry 4) Coveting only",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "eth_expense_cmd",
            "expected": 2,
            "hint": "Taking money not owed is stealing; restitution is its classic remedy."
          }
        ]
      },
      {
        "label": "The remedy the traditions teach for theft, beyond stopping, is: 1) Secrecy 2) Restitution — making good the loss 3) Promotion 4) Silence",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "eth_restitution",
            "expected": 2,
            "hint": "Repentance repairs: Zacchaeus restores fourfold in Luke 19."
          }
        ]
      },
      {
        "label": "Withholding workers' wages to raise profits is condemned by: 1) James 5:4 2) Psalm 23 3) Genesis 1 4) John 1",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "eth_wages",
            "expected": 1,
            "hint": "James 5:4: the wages kept back by fraud cry out."
          }
        ]
      },
      {
        "label": "Shading testimony in court violates the command against: 1) False witness 2) Sabbath-breaking 3) Dishonoring parents 4) Adultery",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "eth_witness",
            "expected": 1,
            "hint": "False witness is lying testimony; its duty is truth-telling."
          }
        ]
      },
      {
        "label": "A Catholic in a valid sacramental marriage seeks remarriage after civil divorce. Catholic teaching holds: 1) Remarriage is free 2) The bond remains; remarriage requires a declaration of nullity 3) Civil divorce ends the bond 4) The church has no teaching",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "eth_catholic_remarry",
            "expected": 2,
            "hint": "Indissolubility: civil divorce does not end a valid marriage."
          }
        ]
      },
      {
        "label": "A declaration of nullity declares that: 1) A valid marriage is dissolved 2) No valid marriage ever existed 3) A civil divorce is granted 4) Remarriage is required",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "eth_nullity",
            "expected": 2,
            "hint": "Nullity examines consent and impediments; it does not dissolve a valid marriage."
          }
        ]
      },
      {
        "label": "Westminster Confession chapter 24 permits divorce on grounds of: 1) Incompatibility 2) Adultery and willful desertion 3) Financial hardship 4) Boredom",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "eth_westminster",
            "expected": 2,
            "hint": "The confession names adultery and desertion, with remarriage after lawful divorce."
          }
        ]
      },
      {
        "label": "A manager must choose between honest books and a bonus. The commandments' summary (Matthew 22) judges the choice by: 1) Profit 2) Love of God and neighbor 3) Prestige 4) Convenience",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "eth_summary",
            "expected": 2,
            "hint": "The summary gives every case its two directions: God and neighbor."
          }
        ]
      },
      {
        "label": "Desiring a coworker's promotion with resentment, before any act, is addressed by the command against: 1) Stealing 2) Coveting 3) Murder 4) False witness",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "eth_covet",
            "expected": 2,
            "hint": "Coveting addresses desire itself, before acts follow."
          }
        ]
      },
      {
        "label": "An employer pays fair wages but schedules workers to prevent Sunday worship entirely. Catholic teaching judges this by: 1) The Sabbath command's transfer to Sunday worship and rest 2) No teaching applies 3) The tithe 4) The seal of confession",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "eth_sunday_work",
            "expected": 1,
            "hint": "Catholic teaching binds Sunday worship and rest, permitting necessity and charity."
          }
        ]
      },
      {
        "label": "A borrower takes on heavy debt for luxuries while giving nothing to the poor. The governing texts are: 1) Proverbs 22:7 and Deuteronomy 15:11 2) Genesis 1 and Psalm 23 3) John 1 and Acts 2 only 4) No texts apply",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "eth_debt",
            "expected": 1,
            "hint": "Debt caution and the open hand govern the case together."
          }
        ]
      },
      {
        "label": "Completing this lab grants: 1) A clean conscience certified by the app 2) Knowledge only — the app cannot grade moral life 3) Church membership 4) Absolution",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "eth_grants",
            "expected": 2,
            "hint": "The course teaches what the traditions teach; it grades knowledge only."
          }
        ]
      }
    ]
  },
  {
    "id": "worship-element-lab",
    "title": "Worship Element Lab",
    "introHtml": "<p><strong>Case — four Sunday services, one visitor.</strong> A visitor attends a Catholic Mass, a Lutheran Divine Service, a Reformed service, and a Baptist service in successive weeks. Match each element she sees to the tradition and part of the service where it belongs — from each tradition's own order, not from first impressions.</p>",
    "taskHtml": "<p><strong>Step 0 — Order first.</strong> Before matching any element: recall each tradition's order of worship. Elements matched without their order are how services get confused. The first scored row tests that discipline. This lab teaches knowledge only; it cannot grade attendance or devotion.</p><p>Enter the number of the correct option for each decision point.</p><p>Name the service's order in your head before answering. In worship questions, the order is the check.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "ORDER CALL — Readings, homily, Creed, and prayers of the faithful belong to which part of the Mass? 1) Liturgy of the Eucharist 2) Liturgy of the Word 3) Dismissal 4) Liturgy of the Hours",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "wor_word",
            "expected": 2,
            "hint": "The Liturgy of the Word proclaims and preaches Scripture before the Eucharist."
          }
        ]
      },
      {
        "label": "The Eucharistic Prayer and Communion belong to: 1) The Liturgy of the Word 2) The Liturgy of the Eucharist 3) The introductory rites 4) Mystagogy",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "wor_eucharist",
            "expected": 2,
            "hint": "The second great part of the Mass centers on the Eucharistic Prayer and Communion."
          }
        ]
      },
      {
        "label": "Invocation, confession and absolution, readings, sermon, Creed, and the Sacrament of the Altar describe: 1) A Baptist service 2) The Lutheran Divine Service 3) A Reformed service only 4) The Liturgy of the Hours",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "wor_lutheran",
            "expected": 2,
            "hint": "The Divine Service follows the historic Word-and-sacrament liturgy."
          }
        ]
      },
      {
        "label": "A service ordered by the regulative principle, centered on the sermon, is characteristic of: 1) Catholic Mass 2) Reformed worship 3) Lutheran Divine Service 4) No covered tradition",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "wor_reformed",
            "expected": 2,
            "hint": "Reformed worship includes what Scripture commands and centers the sermon."
          }
        ]
      },
      {
        "label": "Baptism by immersion of a professing believer during Sunday worship is characteristic of: 1) Catholic practice 2) Baptist practice 3) Reformed practice 4) Lutheran practice",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "wor_baptist_baptism",
            "expected": 2,
            "hint": "Baptists baptize professing believers by immersion as part of gathered worship."
          }
        ]
      },
      {
        "label": "The Lord's Supper as a memorial ordinance, observed monthly, describes: 1) Catholic teaching 2) Baptist teaching 3) Lutheran teaching 4) Reformed teaching",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "wor_memorial",
            "expected": 2,
            "hint": "Baptists observe the Supper as an ordinance of obedience and remembrance."
          }
        ]
      },
      {
        "label": "Christ's true body and blood given with bread and wine, without transubstantiation as the explanation, is: 1) Baptist teaching 2) Lutheran teaching 3) Catholic teaching 4) Reformed teaching",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "wor_lutheran_supper",
            "expected": 2,
            "hint": "Lutherans confess the true body and blood given in the Sacrament of the Altar."
          }
        ]
      },
      {
        "label": "Feeding on Christ spiritually by faith in the Supper is: 1) Reformed teaching 2) Catholic teaching 3) Baptist teaching 4) Lutheran teaching",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "wor_reformed_supper",
            "expected": 1,
            "hint": "Reformed confessions teach a real spiritual feeding by faith."
          }
        ]
      },
      {
        "label": "Transubstantiation is taught by: 1) Baptists 2) The Catholic Church 3) Lutherans 4) Reformed churches",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "wor_transub",
            "expected": 2,
            "hint": "Transubstantiation is the Catholic teaching on the Eucharist."
          }
        ]
      },
      {
        "label": "A three-year cycle of Sunday readings is called a: 1) Lectionary 2) Catechism 3) Confession 4) Psalter",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "wor_lectionary",
            "expected": 1,
            "hint": "Lectionaries assign readings across the church year."
          }
        ]
      },
      {
        "label": "Confession and absolution near the service's opening is most characteristic of: 1) Baptist worship 2) Lutheran Divine Service 3) Non-denominational worship only 4) No covered tradition",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "wor_absolution",
            "expected": 2,
            "hint": "The Lutheran liturgy opens with invocation, confession, and absolution."
          }
        ]
      },
      {
        "label": "A non-denominational church's communion practice is best learned from: 1) The Westminster Confession 2) Its own statement of faith 3) The Catholic Catechism 4) The Augsburg Confession",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "wor_nondenom",
            "expected": 2,
            "hint": "Independence means practice is read in the church's own statement."
          }
        ]
      }
    ]
  }
];
