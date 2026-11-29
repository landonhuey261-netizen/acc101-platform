// chr112 — Catholic Life: original study labs
module.exports = [
  {
    "id": "ocia-sequence-lab",
    "title": "OCIA Sequence Lab",
    "introHtml": "<p><strong>Case — a parish calendar with the rites out of order.</strong> A parish office has printed the OCIA year as loose cards: inquiry nights, a Rite of Election, the Easter Vigil, months of catechesis, and the weeks after Easter. Your job is to put every card back in its true place in the sequence and to count what belongs at each stage.</p>",
    "taskHtml": "<p><strong>Step 0 — Baptismal status first.</strong> Before sequencing anything: the OCIA stages in this lab describe the path of the unbaptized. A person who is already baptized follows a related but different path, and mixing the two is how the sequence gets scrambled. The first scored row is that status decision — get it right before anything else moves. This lab teaches knowledge only; it cannot enroll anyone in OCIA or confer any sacrament.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Walk the whole year in order before answering. In OCIA questions, the order is the teaching.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "STATUS CALL — The five-stage sequence Inquiry, Catechumenate, Election, Easter Vigil initiation, Mystagogy describes the path of: 1) A baptized Catholic completing Confirmation 2) An unbaptized adult entering the Church 3) A priest preparing for ordination 4) A couple preparing for marriage",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "ocia_status", "expected": 2, "hint": "The full OCIA sequence is the unbaptized adult's path; the already-baptized are received by a different route." }]
      },
      {
        "label": "COMPUTED — Enter the number of stages in the course sequence from Inquiry through Mystagogy.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "ocia_stage_count", "expected": 5, "hint": "Inquiry, Catechumenate, Election, Easter Vigil initiation, Mystagogy: five stages." }]
      },
      {
        "label": "A woman walks into a parish office with questions and no commitment yet. She is in: 1) Mystagogy 2) Election 3) Inquiry 4) The Easter Vigil",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "ocia_inquiry", "expected": 3, "hint": "Inquiry is the opening period of questions and evangelization, before any formal commitment." }]
      },
      {
        "label": "After the Rite of Acceptance, an unbaptized person in formation is called a: 1) Neophyte 2) Catechumen 3) Sponsor 4) Elect",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "ocia_catechumen", "expected": 2, "hint": "During the Catechumenate the unbaptized person in formation is a catechumen." }]
      },
      {
        "label": "COMPUTED — Enter the stage number of the Catechumenate in the five-stage sequence.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "ocia_catechumenate_pos", "expected": 2, "hint": "Inquiry is stage 1; the Catechumenate is stage 2." }]
      },
      {
        "label": "At the Rite of Election, catechumens are enrolled and from then on are called: 1) Inquirers 2) The elect 3) Neophytes 4) Godparents",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "ocia_elect", "expected": 2, "hint": "After Election, catechumens preparing for the coming Vigil are called the elect." }]
      },
      {
        "label": "The Lenten period after Election, focused on purification and enlightenment, leads directly to: 1) Inquiry 2) Christmas 3) The Easter Vigil 4) Pentecost only",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "ocia_lent_leads", "expected": 3, "hint": "The final Lenten preparation ends at the Easter Vigil, where the elect receive the sacraments of initiation." }]
      },
      {
        "label": "COMPUTED — Enter the number of sacraments of initiation an unbaptized elect receives at the Easter Vigil.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "ocia_initiation_count", "expected": 3, "hint": "Baptism, Confirmation, and Eucharist: three sacraments of initiation." }]
      },
      {
        "label": "At the Vigil, the correct order of the initiation sacraments is: 1) Eucharist, Baptism, Confirmation 2) Confirmation, Eucharist, Baptism 3) Baptism, Confirmation, Eucharist 4) Eucharist only",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "ocia_initiation_order", "expected": 3, "hint": "The elect are baptized, then confirmed, then receive the Eucharist for the first time." }]
      },
      {
        "label": "A newly baptized adult in the weeks after the Vigil is called a: 1) Catechumen 2) Neophyte 3) Inquirer 4) Elect",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "ocia_neophyte", "expected": 2, "hint": "The newly initiated are neophytes during Mystagogy, the period of post-baptismal catechesis." }]
      },
      {
        "label": "COMPUTED — Enter the stage number of Mystagogy in the five-stage sequence.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "ocia_mystagogy_pos", "expected": 5, "hint": "Mystagogy is the fifth and final stage, after the Easter Vigil." }]
      },
      {
        "label": "Which sequence is correct from start to finish? 1) Election, Inquiry, Vigil, Catechumenate, Mystagogy 2) Inquiry, Catechumenate, Election, Easter Vigil, Mystagogy 3) Catechumenate, Mystagogy, Inquiry, Election, Vigil 4) Inquiry, Vigil, Election, Catechumenate, Mystagogy",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "ocia_full_sequence", "expected": 2, "hint": "Inquiry, Catechumenate, Election on the first Sunday of Lent, Easter Vigil initiation, then Mystagogy." }]
      }
    ]
  },
  {
    "id": "sacrament-path-lab",
    "title": "Sacrament-Path Lab",
    "introHtml": "<p><strong>Case — six people at the parish desk.</strong> Each person who walks in starts from a different place: never baptized, baptized in another church, baptized Catholic with sacraments missing, baptized Catholic and fully initiated but away for years. Work out the correct sacramental path for each starting point — the real path, not the shortcut.</p>",
    "taskHtml": "<p><strong>Step 0 — Baptism first.</strong> Before choosing any path: establish whether the person is baptized, and if so, where. Baptism can be received only once (CCC 1272), so a valid baptism is never repeated, and every later step depends on that fact. The first scored row tests that discipline. This lab teaches knowledge only; it cannot confer any sacrament or receive anyone into the Church.</p><p>Enter the number of the correct option for each decision point.</p><p>State each person's baptismal status before answering. In sacrament-path questions, baptism is the fork in the road.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "BAPTISM CALL — A man baptized with water in the name of the Father, Son, and Holy Spirit in a Lutheran church asks to become Catholic. His baptism is: 1) Repeated at the Vigil 2) Recognized as valid and never repeated 3) Treated as no baptism at all 4) Replaced by a blessing",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "path_valid_baptism", "expected": 2, "hint": "Baptism given with water and the Trinitarian formula is valid and unrepeatable (CCC 1272, 1284)." }]
      },
      {
        "label": "That same man, now prepared, enters full communion by: 1) Baptism, Confirmation, and Eucharist 2) Profession of faith, confession, Confirmation, and Communion 3) Marriage 4) Ordination",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "path_full_communion", "expected": 2, "hint": "Candidates for full communion profess the Catholic faith, confess, and receive Confirmation and Communion." }]
      },
      {
        "label": "A woman baptized Catholic as an infant, who made her First Communion at eight but was never confirmed, should: 1) Be baptized again 2) Enter the catechumenate as unbaptized 3) Receive catechesis and Confirmation, with confession as needed 4) Do nothing, because return is impossible",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "path_unconfirmed", "expected": 3, "hint": "A baptized Catholic completes the missing sacrament: catechesis and Confirmation, ordinarily with confession before Communion." }]
      },
      {
        "label": "A man baptized Catholic as an infant who never received First Communion or Confirmation returns at thirty. His path is: 1) Baptism at the Vigil 2) Catechesis, first confession, First Communion, and Confirmation 3) Communion with no preparation 4) A private promise only",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "path_no_communion", "expected": 2, "hint": "He completes initiation in order: catechesis, first confession, First Communion, and Confirmation." }]
      },
      {
        "label": "A fully initiated Catholic who has been away for fifteen years and is conscious of mortal sin should, before receiving Communion: 1) Be confirmed again 2) Be baptized again 3) Go to confession 4) Repeat OCIA as a catechumen",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "path_returning", "expected": 3, "hint": "A Catholic conscious of mortal sin goes to confession before Communion (CCC 1385); initiation is not repeated." }]
      },
      {
        "label": "COMPUTED — Enter the number of times Baptism may be received in a person's life.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "path_baptism_once", "expected": 1, "hint": "Baptism imprints an indelible character and can never be repeated (CCC 1272)." }]
      },
      {
        "label": "An unbaptized adult and a baptized Baptist candidate both prepare during the same Lent. At the Vigil: 1) Both are baptized 2) Only the unbaptized adult is baptized; the candidate professes the faith and is confirmed 3) Neither receives anything 4) Both are ordained",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "path_vigil_two", "expected": 2, "hint": "The elect receive Baptism, Confirmation, and Eucharist; candidates profess the faith and receive Confirmation and Communion." }]
      },
      {
        "label": "A Catholic child baptized as an infant ordinarily receives First Communion: 1) At birth 2) Around the age of reason, after preparation and first confession 3) Only after Confirmation at eighteen 4) Never",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "path_child_communion", "expected": 2, "hint": "Children ordinarily receive first confession then First Communion around the age of reason, about seven (CCC 1244, 1457)." }]
      },
      {
        "label": "In the Latin Church, Confirmation for a child baptized as an infant is ordinarily received: 1) At the same moment as Baptism 2) Around the age of discretion, with the exact age set by the bishops' conference 3) Only on the deathbed 4) Never, because Baptism replaces it",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "path_confirmation_age", "expected": 2, "hint": "Latin practice confirms around the age of discretion; conferences set the age within the range canon law allows (CCC 1307)." }]
      },
      {
        "label": "A person unsure whether they were ever baptized, where a serious investigation leaves real doubt, may receive: 1) No baptism ever 2) Conditional baptism 3) Confirmation instead of baptism 4) Communion first",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "path_conditional", "expected": 2, "hint": "Where baptism remains doubtful after investigation, it is conferred conditionally (CCC 1284; CIC 869)." }]
      },
      {
        "label": "The ordinary minister of Confirmation in the Latin Church is: 1) Any baptized person 2) The bishop, though a priest may confirm in defined cases such as the Easter Vigil 3) The godparent 4) The sponsor only",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "path_confirm_minister", "expected": 2, "hint": "The bishop is the ordinary minister of Confirmation; priests confirm by law or faculty in cases such as adult initiation (CCC 1312-1314)." }]
      },
      {
        "label": "Completing this app course, by itself, confers: 1) Baptism 2) Confirmation 3) Full communion 4) Knowledge only — no sacrament and no membership",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "path_course_grants", "expected": 4, "hint": "This course teaches knowledge only; sacraments and full communion come through a real parish's process." }]
      }
    ]
  },
  {
    "id": "prayer-devotion-lab",
    "title": "Prayer & Devotion Lab",
    "introHtml": "<p><strong>Case — a prayer shelf with unlabeled cards.</strong> A new Catholic is sorting the Church's ways of praying: set prayers said aloud, slow meditation on Scripture, silent resting in God, beads counted in decades, nine-day novenas, and the Church's daily prayer at set hours. Match each practice to its correct form and count what each one contains.</p>",
    "taskHtml": "<p><strong>Step 0 — Form first.</strong> Before matching any practice: name which of the Catechism's three expressions of prayer it belongs to — vocal, meditative, or contemplative (CCC 2699-2719). Practices blur together when the form is guessed from the mood instead of the method. The first scored row tests that discipline. This lab teaches knowledge only; it cannot grade anyone's prayer.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Name the form before answering. In prayer questions, the method is the match.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "FORM CALL — Praying the Our Father aloud with the congregation is which expression of prayer? 1) Contemplative 2) Vocal 3) Meditative only 4) None of the three",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "prayer_vocal", "expected": 2, "hint": "Vocal prayer uses spoken or silently formed words, aloud or in the heart (CCC 2700-2704)." }]
      },
      {
        "label": "Slowly pondering a Gospel scene, imagining oneself present and asking what it asks of one's life, is: 1) Vocal prayer 2) Contemplative prayer 3) Meditation 4) A sacrament",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "prayer_meditation", "expected": 3, "hint": "Meditation engages thought, imagination, and emotion to appropriate what is read or seen (CCC 2705-2708)." }]
      },
      {
        "label": "Resting silently in God's presence, beyond words and images, as a gift received rather than a technique performed, is: 1) Contemplative prayer 2) Vocal prayer 3) A novena 4) Liturgical fasting",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "prayer_contemplative", "expected": 1, "hint": "Contemplative prayer is a gaze of faith fixed on Jesus, a silent love beyond words (CCC 2709-2719)." }]
      },
      {
        "label": "COMPUTED — Enter the number of Hail Marys in one decade of the rosary.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "prayer_decade", "expected": 10, "hint": "A decade is one Our Father and ten Hail Marys while meditating on a mystery." }]
      },
      {
        "label": "COMPUTED — Enter the number of decades prayed in a standard rosary.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "prayer_decades", "expected": 5, "hint": "A standard rosary has five decades, one for each mystery in the set of the day." }]
      },
      {
        "label": "COMPUTED — Enter the number of sets of rosary mysteries.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "prayer_mystery_sets", "expected": 4, "hint": "Joyful, Luminous, Sorrowful, and Glorious: four sets of mysteries." }]
      },
      {
        "label": "The Sorrowful Mysteries are traditionally prayed on: 1) Mondays and Saturdays 2) Tuesdays and Fridays 3) Thursdays 4) Wednesdays and Sundays",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "prayer_sorrowful_days", "expected": 2, "hint": "Sorrowful on Tuesday and Friday; Joyful Monday and Saturday; Luminous Thursday; Glorious Wednesday and Sunday." }]
      },
      {
        "label": "Lectio divina moves through reading, meditation, prayer, and contemplation. COMPUTED — enter the number of those classic steps.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "prayer_lectio_steps", "expected": 4, "hint": "Lectio, meditatio, oratio, contemplatio: four classic steps." }]
      },
      {
        "label": "COMPUTED — Enter the number of days over which a novena is traditionally prayed.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "prayer_novena", "expected": 9, "hint": "A novena is nine days of prayer, echoing the apostles' nine days awaiting Pentecost." }]
      },
      {
        "label": "The Church's daily prayer at set hours — Morning Prayer, Evening Prayer, and the rest — is: 1) The Liturgy of the Hours 2) The rosary 3) A novena 4) Eucharistic adoration",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "prayer_hours", "expected": 1, "hint": "The Liturgy of the Hours sanctifies the day with psalms and readings at set times (CCC 1174-1178)." }]
      },
      {
        "label": "COMPUTED — Enter the number of Stations of the Cross in the traditional devotion.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "prayer_stations", "expected": 14, "hint": "The traditional Way of the Cross has fourteen stations." }]
      },
      {
        "label": "Praying before the Blessed Sacrament exposed in a monstrance is: 1) The Liturgy of the Hours 2) Eucharistic adoration 3) A novena 4) The Stations of the Cross",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "prayer_adoration", "expected": 2, "hint": "Eucharistic adoration is prayer before the Blessed Sacrament, exposed or reserved (CCC 1378-1381)." }]
      }
    ]
  }
];
