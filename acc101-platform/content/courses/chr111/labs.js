// chr111 — Catholic Church: Doctrine & Sacraments: original study labs
module.exports = [
  {
    "id": "sacrament-matching-lab",
    "title": "Sacrament Matching Lab",
    "introHtml": "<p><strong>Case — seven sacrament cards on the table.</strong> Each card gives a description, an effect, a minister, or a grouping clue. Match each card to the sacrament Catholic teaching names, using the Catechism's own grouping: initiation, healing, and service of communion.</p>",
    "taskHtml": "<p><strong>Step 0 — Source first.</strong> Before matching any card: Catholic teaching receives the seven sacraments as instituted by Christ and entrusted to the Church, not as customs the Church invented. The first scored row is that source decision — get it right before anything else moves. This lab teaches knowledge only; it cannot grade faith, sacramental participation, or church membership.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Name the Catechism grouping in your head before answering. In sacrament questions, the grouping is the check.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "SOURCE CALL — Before matching any sacrament, Catholic teaching identifies the sacraments as instituted by: 1) Christ 2) Medieval popes 3) Parish custom 4) Individual preference",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "sacrament_source", "expected": 1, "hint": "Catholic teaching receives the sacraments as instituted by Christ and entrusted to the Church (CCC 1114-1116)." }]
      },
      {
        "label": "The sacrament that gives new birth, forgives original sin, and incorporates a person into Christ is: 1) Confirmation 2) Baptism 3) Anointing of the Sick 4) Matrimony",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "sacrament_baptism", "expected": 2, "hint": "Baptism is the sacrament of regeneration and incorporation into Christ (CCC 1213, 1262-1274)." }]
      },
      {
        "label": "The sacrament that seals baptismal grace and strengthens the baptized for witness is: 1) Penance 2) Holy Orders 3) Confirmation 4) Eucharist",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "sacrament_confirmation", "expected": 3, "hint": "Confirmation seals and strengthens baptismal grace with the gift of the Holy Spirit (CCC 1302-1305)." }]
      },
      {
        "label": "The sacrament Catholic teaching calls the source and summit of the Christian life is: 1) Baptism 2) Eucharist 3) Penance 4) Holy Orders",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "sacrament_eucharist", "expected": 2, "hint": "The Eucharist is the source and summit of the Christian life (CCC 1324)." }]
      },
      {
        "label": "The sacrament in which sins committed after Baptism are forgiven through contrition, confession, and absolution is: 1) Anointing of the Sick 2) Confirmation 3) Penance 4) Matrimony",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "sacrament_penance", "expected": 3, "hint": "Penance reconciles the baptized sinner with God and the Church (CCC 1422-1424)." }]
      },
      {
        "label": "The sacrament that strengthens a baptized person in serious illness or old age is: 1) Anointing of the Sick 2) Baptism 3) Holy Orders 4) Confirmation",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "sacrament_anointing", "expected": 1, "hint": "Anointing of the Sick strengthens, heals, and forgives in serious illness (CCC 1499-1532)." }]
      },
      {
        "label": "The sacrament that configures a man to Christ the Head for ordained ministry is: 1) Matrimony 2) Eucharist 3) Baptism 4) Holy Orders",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "sacrament_orders", "expected": 4, "hint": "Holy Orders configures the ordained to Christ the Head (CCC 1545-1548)." }]
      },
      {
        "label": "The sacrament that establishes a covenant of lifelong, faithful, fruitful love between a man and a woman is: 1) Confirmation 2) Matrimony 3) Penance 4) Anointing of the Sick",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "sacrament_matrimony", "expected": 2, "hint": "Matrimony is the covenant by which a man and woman form a partnership of the whole of life (CCC 1601)." }]
      },
      {
        "label": "COMPUTED — Enter the number of sacraments in the initiation group.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "sacrament_initiation_count", "expected": 3, "hint": "Initiation has three sacraments: Baptism, Confirmation, and Eucharist (CCC 1210-1211)." }]
      },
      {
        "label": "COMPUTED — Enter the number of sacraments in the healing group.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "sacrament_healing_count", "expected": 2, "hint": "Healing has two sacraments: Penance and Anointing of the Sick (CCC 1210-1211)." }]
      },
      {
        "label": "COMPUTED — Enter the number of sacraments that imprint an indelible character and are unrepeatable.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "sacrament_character_count", "expected": 3, "hint": "Baptism, Confirmation, and Holy Orders imprint a character (CCC 1272, 1304, 1581)." }]
      },
      {
        "label": "The ordinary minister who consecrates the Eucharist is: 1) Any baptized person 2) A deacon acting alone 3) A priest or bishop 4) The congregation by vote",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "sacrament_eucharist_minister", "expected": 3, "hint": "Only a validly ordained priest or bishop consecrates the Eucharist (CCC 1411)." }]
      }
    ]
  },
  {
    "id": "mass-order-lab",
    "title": "Mass Order Lab",
    "introHtml": "<p><strong>Case — a worship aid with shuffled pages.</strong> The parts of the Mass have been printed out of order. Restore the sequence the Church celebrates: Introductory Rites, Liturgy of the Word, Liturgy of the Eucharist, and Concluding Rites, with the key moments inside each part.</p>",
    "taskHtml": "<p><strong>Step 0 — Structure first.</strong> Before placing any moment: the Mass has two great parts, the Liturgy of the Word and the Liturgy of the Eucharist, framed by introductory and concluding rites (CCC 1346). Placing moments before settling the structure is how the order gets scrambled. The first scored row is that structure decision — get it right before anything else moves. This lab teaches knowledge only; it cannot grade Mass attendance or devotion.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Walk the Mass from entrance to dismissal in your head before answering. In liturgy questions, the sequence is the check.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "STRUCTURE CALL — Before placing any moment, CCC 1346 names how many great parts of the Mass? 1) One 2) Two 3) Three 4) Seven",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "mass_great_parts", "expected": 2, "hint": "The Liturgy of the Word and the Liturgy of the Eucharist are the two great parts (CCC 1346)." }]
      },
      {
        "label": "The part of the Mass that gathers the assembly with entrance, greeting, penitential act, and collect is: 1) Introductory Rites 2) Liturgy of the Eucharist 3) Concluding Rites 4) Liturgy of the Word",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "mass_introductory", "expected": 1, "hint": "The Introductory Rites gather and prepare the assembly (CCC 1348)." }]
      },
      {
        "label": "Which comes first in the Liturgy of the Word? 1) Gospel 2) Homily 3) First Reading 4) Prayer of the Faithful",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "mass_word_first", "expected": 3, "hint": "The First Reading begins the proclamation, followed by psalm, second reading where appointed, Gospel, homily, Creed, and intercessions." }]
      },
      {
        "label": "The reading proclaimed from the four evangelists and honored with standing and acclamation is: 1) First Reading 2) Gospel 3) Collect 4) Prayer after Communion",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "mass_gospel", "expected": 2, "hint": "The Gospel is the high point of the Liturgy of the Word (CCC 1349)." }]
      },
      {
        "label": "Immediately after the Gospel in the normal Sunday order comes: 1) Homily 2) Consecration 3) Dismissal 4) Preparation of the Gifts",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "mass_after_gospel", "expected": 1, "hint": "The homily follows the Gospel and expounds the readings (CCC 1349-1350)." }]
      },
      {
        "label": "The Creed is professed in which part of the Mass? 1) Concluding Rites 2) Liturgy of the Word 3) Preparation of the Gifts 4) Introductory Rites only",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "mass_creed_part", "expected": 2, "hint": "The Creed follows the homily within the Liturgy of the Word on Sundays and solemnities." }]
      },
      {
        "label": "The gifts of bread and wine are brought forward and prepared in: 1) Liturgy of the Word 2) Concluding Rites 3) Preparation of the Gifts 4) Penitential Act",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "mass_preparation", "expected": 3, "hint": "The Preparation of the Gifts begins the Liturgy of the Eucharist (CCC 1350-1351)." }]
      },
      {
        "label": "The consecration occurs within: 1) The Eucharistic Prayer 2) The Responsorial Psalm 3) The Gloria 4) The Dismissal",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "mass_consecration", "expected": 1, "hint": "The consecration occurs in the Eucharistic Prayer through the institution words and epiclesis (CCC 1352-1353)." }]
      },
      {
        "label": "Which prayer is prayed after the Eucharistic Prayer and before Communion? 1) Collect 2) Lord's Prayer 3) Prayer over the Offerings 4) Creed",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "mass_lords_prayer", "expected": 2, "hint": "The Lord's Prayer prepares for Communion after the Eucharistic Prayer (CCC 1355)." }]
      },
      {
        "label": "The faithful receive the consecrated host in: 1) The Liturgy of the Word 2) The Introductory Rites 3) The Communion rite 4) The Concluding Rites",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "mass_communion", "expected": 3, "hint": "Communion follows the Lamb of God within the Liturgy of the Eucharist (CCC 1355)." }]
      },
      {
        "label": "The blessing and dismissal belong to: 1) Concluding Rites 2) Liturgy of the Word 3) Preparation of the Gifts 4) Eucharistic Prayer",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "mass_concluding", "expected": 1, "hint": "The Concluding Rites send the assembly forth with blessing and dismissal." }]
      },
      {
        "label": "COMPUTED — Enter the position of the Liturgy of the Eucharist in the four-part sequence: Introductory Rites, Liturgy of the Word, Liturgy of the Eucharist, Concluding Rites.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "mass_eucharist_position", "expected": 3, "hint": "Introductory Rites (1), Liturgy of the Word (2), Liturgy of the Eucharist (3), Concluding Rites (4)." }]
      }
    ]
  },
  {
    "id": "doctrine-source-matching-lab",
    "title": "Doctrine-Source Matching Lab",
    "introHtml": "<p><strong>Case — a source chart with blank rows.</strong> Each doctrine must be matched to the primary source this course used for it: a council, a Catechism paragraph range, or Dei Verbum. Match from the Church's own sources, not from summaries about them.</p>",
    "taskHtml": "<p><strong>Step 0 — Own words first.</strong> Before matching any row: ask where the Church herself states the teaching. Matching from another tradition's criticism is how source charts go wrong. The first scored row tests exactly that discipline. This lab teaches knowledge only; it cannot grade faith or church membership.</p><p>Enter the number of the correct option for each decision point.</p><p>Name the source in your head before answering. In doctrine questions, the source is the check.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "SOURCE CALL — Before matching any doctrine, this course states Catholic teaching first from: 1) The Church's own sources such as the Catechism and Dei Verbum 2) Critics of Catholic teaching 3) Social media summaries 4) Private opinion",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "source_discipline", "expected": 1, "hint": "Catholic doctrine is stated from the Church's own sources before disagreements are named." }]
      },
      {
        "label": "Revelation handed on in Scripture and Tradition under the Magisterium's guardianship is anchored in: 1) Dei Verbum 2) The Augsburg Confession 3) The Westminster Confession 4) The Baptist Faith and Message",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "source_dei_verbum", "expected": 1, "hint": "Dei Verbum is the Second Vatican Council's constitution on divine revelation." }]
      },
      {
        "label": "The Son as consubstantial with the Father was defined at: 1) Chalcedon 2) Nicaea 3) Trent 4) Vatican I",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "source_nicaea", "expected": 2, "hint": "Nicaea confessed the Son as consubstantial with the Father against Arianism." }]
      },
      {
        "label": "Christ as one person in two natures without confusion or separation was defined at: 1) Nicaea 2) Trent 3) Chalcedon 4) Vatican II",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "source_chalcedon", "expected": 3, "hint": "Chalcedon defined the hypostatic union: one person in two natures." }]
      },
      {
        "label": "The Eucharist as source and summit of the Christian life is stated at: 1) CCC 1030 2) CCC 1324 3) CCC 1750 4) CCC 891",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "source_eucharist_summit", "expected": 2, "hint": "CCC 1324 calls the Eucharist the source and summit of the Christian life." }]
      },
      {
        "label": "Purgatory as final purification for those assured of heaven is stated at: 1) CCC 1324 2) CCC 1601 3) CCC 1030-1032 4) CCC 1545",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "source_purgatory", "expected": 3, "hint": "CCC 1030-1032 teaches purgatory as final purification." }]
      },
      {
        "label": "Papal infallibility under defined conditions is stated at: 1) CCC 891 2) CCC 1028 3) CCC 1213 4) CCC 1750",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "source_infallibility", "expected": 1, "hint": "CCC 891 states the conditions for infallible definition." }]
      },
      {
        "label": "The moral act's object, intention, and circumstances are treated at: 1) CCC 1035 2) CCC 1750-1754 3) CCC 1302 4) CCC 988",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "source_moral_fonts", "expected": 2, "hint": "CCC 1750-1754 treats the sources of morality: object, intention, and circumstances." }]
      },
      {
        "label": "The beatific vision as seeing God face to face is stated at: 1) CCC 1028 2) CCC 1411 3) CCC 1601 4) CCC 892",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "source_beatific", "expected": 1, "hint": "CCC 1028 describes the beatific vision." }]
      },
      {
        "label": "The ordained priest acting in the person of Christ the Head is stated at: 1) CCC 1030 2) CCC 1324 3) CCC 1545-1548 4) CCC 1750",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "source_in_persona", "expected": 3, "hint": "CCC 1545-1548 treats acting in the person of Christ the Head." }]
      },
      {
        "label": "Marriage as a covenant of the whole of life is stated at: 1) CCC 1601 2) CCC 891 3) CCC 1213 4) CCC 1035",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "source_marriage", "expected": 1, "hint": "CCC 1601 defines marriage as a covenant partnership of the whole of life." }]
      },
      {
        "label": "Catholic teaching on justification against Reformation-era errors was defined at: 1) Nicaea 2) Chalcedon 3) Trent 4) Vatican I",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "source_trent_justification", "expected": 3, "hint": "The Council of Trent defined Catholic teaching on justification in its sixth session." }]
      }
    ]
  }
];
