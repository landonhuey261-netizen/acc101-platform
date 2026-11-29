// chr101 — Christianity: original study labs
module.exports = [
  {
    "id": "canon-lab",
    "title": "Canon Lab",
    "introHtml": "<p><strong>Case — two Bibles on the table.</strong> A Catholic Bible and a Protestant Bible sit side by side. They share the same New Testament, but the Old Testaments differ. Work the counts and the history in order: settle what each tradition recognizes, count the books, name the difference, and place the councils — and check every number before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Source first.</strong> Before you count anything: the canon question is settled inside each tradition by the authority that tradition recognizes — the Catholic Church's defined canon for Catholics, and the Hebrew-canon boundary received by Protestants. Counting first and asking later is how the difference gets misdescribed. The first scored row is that source decision — get it right before anything else moves. This lab teaches knowledge only; it cannot grade faith or church membership.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each count on paper before entering it. In canon questions, the numbers are the argument.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "SOURCE CALL — Before counting books, what settles the canon question inside each tradition? 1) Personal preference 2) The canon recognized by that tradition's own authority 3) Whichever Bible is longest 4) The newest translation",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "canon_source", "expected": 2, "hint": "Each tradition's canon is the list its own recognized authority receives — that is why the counts differ." }]
      },
      {
        "label": "COMPUTED — Enter the total number of books in the Catholic Bible.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "canon_catholic_total", "expected": 73, "hint": "46 Old Testament + 27 New Testament = 73." }]
      },
      {
        "label": "COMPUTED — Enter the total number of books in the Protestant Bible.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "canon_protestant_total", "expected": 66, "hint": "39 Old Testament + 27 New Testament = 66." }]
      },
      {
        "label": "COMPUTED — Enter the difference between the Catholic and Protestant totals.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "canon_difference", "expected": 7, "hint": "73 - 66 = 7 books." }]
      },
      {
        "label": "COMPUTED — Enter the number of Old Testament books in the Catholic Bible.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "canon_catholic_ot", "expected": 46, "hint": "The Catholic Old Testament has 46 books, including the 7 deuterocanonical books." }]
      },
      {
        "label": "COMPUTED — Enter the number of Old Testament books in the Protestant Bible.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "canon_protestant_ot", "expected": 39, "hint": "The Protestant Old Testament has 39 books, matching the Hebrew canon's contents." }]
      },
      {
        "label": "COMPUTED — Enter the number of New Testament books both traditions share.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "canon_shared_nt", "expected": 27, "hint": "Both traditions receive the same 27-book New Testament; the difference is only in the Old Testament." }]
      },
      {
        "label": "Which of these is one of the 7 deuterocanonical books? 1) Genesis 2) Tobit 3) Romans 4) Psalms",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "canon_deutero_pick", "expected": 2, "hint": "Tobit is deuterocanonical, along with Judith, Wisdom, Sirach, Baruch, and 1-2 Maccabees." }]
      },
      {
        "label": "Which of these is NOT one of the 7 deuterocanonical books? 1) Wisdom 2) Baruch 3) Isaiah 4) Sirach",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "canon_deutero_not", "expected": 3, "hint": "Isaiah is in both canons. Wisdom, Baruch, and Sirach are deuterocanonical." }]
      },
      {
        "label": "Which council affirmed the Catholic canon in 1546? 1) Council of Trent 2) Council of Nicaea 3) First Vatican Council 4) Council of Chalcedon",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "canon_trent", "expected": 1, "hint": "The Council of Trent affirmed the 73-book Catholic canon in 1546, during the Reformation era." }]
      },
      {
        "label": "The Septuagint is: 1) Jerome's Latin translation 2) The Greek translation of the Hebrew Scriptures 3) A Protestant confession 4) The Catholic catechism",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "canon_septuagint", "expected": 2, "hint": "The Septuagint is the ancient Greek translation of the Hebrew Scriptures, widely used by early Christians." }]
      },
      {
        "label": "The Catholic Bible also includes additions inside which two shared books? 1) Genesis and Exodus 2) Esther and Daniel 3) Matthew and John 4) Psalms and Proverbs",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "canon_additions", "expected": 2, "hint": "Besides the 7 deuterocanonical books, the Catholic Old Testament includes additions to Esther and Daniel." }]
      }
    ]
  },
  {
    "id": "bible-study-lab",
    "title": "Bible Study Lab",
    "introHtml": "<p><strong>Case — a new reader with a study notebook.</strong> A beginner wants to read the Bible well instead of grabbing verses at random. Work the study method in order: observe the text in context, identify genre and main point, reject common misreadings, and only then apply it — passage by passage.</p>",
    "taskHtml": "<p><strong>Step 0 — Context first.</strong> Before applying any passage: read it in context, note its genre, author, and audience. A verse lifted out of context can be made to say almost anything, which is exactly the mistake this lab trains you to avoid. The first scored row is that method decision — get it right before anything else moves. This lab teaches study knowledge only; it cannot grade personal faith or devotion.</p><p>Enter the number of the correct option for each decision point.</p><p>Read each passage reference before answering. In Bible study, context is the control.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "METHOD CALL — What is the first step in studying a passage well? 1) Apply it to your life immediately 2) Observe the text in its context 3) Find a verse that agrees with you 4) Skip the genre and guess",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "study_first_step", "expected": 2, "hint": "Observation in context comes first; interpretation and application follow from what the text actually says." }]
      },
      {
        "label": "Genesis 1 is best identified as: 1) An epistle 2) A creation narrative 3) An apocalyptic letter 4) A church manual",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "study_genesis1", "expected": 2, "hint": "Genesis 1 is the creation narrative that opens the Bible's story of God and the world." }]
      },
      {
        "label": "The main content of Exodus 20 is: 1) The Ten Commandments given to Israel 2) Paul's missionary journeys 3) Jesus' parables 4) The order of the early church",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "study_exodus20", "expected": 1, "hint": "Exodus 20 records the Ten Commandments given to Israel at Mount Sinai." }]
      },
      {
        "label": "Psalm 51 is best identified as: 1) A royal wedding song 2) A lament and confession psalm 3) A genealogy 4) A list of kings",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "study_psalm51", "expected": 2, "hint": "Psalm 51 is David's confession psalm, pleading for mercy and a clean heart." }]
      },
      {
        "label": "Isaiah 53 is known as: 1) The suffering servant passage 2) The Sermon on the Mount 3) The founding of the church 4) The seven churches of Revelation",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "study_isaiah53", "expected": 1, "hint": "Isaiah 53 describes the suffering servant, a passage Christians read in light of Jesus' death." }]
      },
      {
        "label": "Matthew 5-7 is: 1) The Sermon on the Mount 2) The Upper Room discourse 3) A pastoral epistle 4) The genealogy of Jesus",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "study_matthew57", "expected": 1, "hint": "Matthew 5-7 is Jesus' Sermon on the Mount, including the Beatitudes and the Lord's Prayer." }]
      },
      {
        "label": "Acts 2 records: 1) Pentecost and the giving of the Holy Spirit 2) The crucifixion 3) The Exodus from Egypt 4) The Council of Trent",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "study_acts2", "expected": 1, "hint": "Acts 2 records Pentecost, when the Holy Spirit came and the church's public witness began." }]
      },
      {
        "label": "The main theme of Romans 3-8 is: 1) Justification and new life in the Spirit 2) Building the temple 3) The kings of Israel 4) Wisdom sayings only",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "study_romans38", "expected": 1, "hint": "Romans 3-8 teaches justification by faith and the believer's new life in the Holy Spirit." }]
      },
      {
        "label": "1 Corinthians 11-13 covers: 1) The Lord's Supper, spiritual gifts, and love 2) The days of creation 3) The Ten Commandments 4) The genealogy of Jesus",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "study_corinthians", "expected": 1, "hint": "1 Corinthians 11-13 addresses the Lord's Supper, spiritual gifts, and the famous chapter on love." }]
      },
      {
        "label": "James 2 warns against: 1) Faith without works — a dead faith 2) Reading the Psalms 3) Baptism itself 4) Prayer itself",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "study_james2", "expected": 1, "hint": "James 2 teaches that faith without works is dead; living faith shows itself in action." }]
      },
      {
        "label": "The correct study sequence is: 1) Apply, observe, interpret 2) Observe, interpret, apply 3) Interpret, apply, observe 4) Guess, apply, observe",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "study_sequence", "expected": 2, "hint": "Observe the text first, then interpret its meaning, then apply it — in that order." }]
      },
      {
        "label": "Which of these is a misreading to avoid? 1) Checking the context 2) Comparing related passages 3) Treating a proverb as a guaranteed formula while ignoring its genre 4) Noting the author and audience",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "study_misreading", "expected": 3, "hint": "Proverbs state general wisdom, not unconditional formulas; ignoring genre is the misreading to avoid." }]
      }
    ]
  },
  {
    "id": "tradition-matching-lab",
    "title": "Tradition-Matching Lab",
    "introHtml": "<p><strong>Case — a comparison chart with blank rows.</strong> A student is building the course comparison chart: each belief or practice must be matched to the tradition that teaches it and the source document that states it. Match each row from the traditions' own sources, not from slogans about them.</p>",
    "taskHtml": "<p><strong>Step 0 — Own words first.</strong> Before matching any row: ask how the tradition itself states the teaching in its primary source. Matching from another tradition's criticism is how charts go wrong. The first scored row tests exactly that discipline. This lab teaches knowledge only; it cannot grade faith or membership.</p><p>Enter the number of the correct option for each decision point.</p><p>Name the source in your head before answering. In comparison work, the source is the check.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "SOURCE CALL — Transubstantiation, stated in the tradition's own teaching, is taught by: 1) Baptists 2) The Catholic Church 3) Reformed churches 4) Lutherans",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "match_transubstantiation", "expected": 2, "hint": "Transubstantiation is the Catholic teaching on the Eucharist, stated in the Catechism." }]
      },
      {
        "label": "The Augsburg Confession is the founding confession of: 1) Lutheran churches 2) The Catholic Church 3) Baptist churches 4) Reformed churches",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "match_augsburg", "expected": 1, "hint": "The Augsburg Confession (1530) is the foundational Lutheran confession." }]
      },
      {
        "label": "The Westminster Confession of Faith belongs to: 1) Baptist churches 2) Lutheran churches 3) Reformed/Presbyterian churches 4) The Catholic Church",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "match_westminster", "expected": 3, "hint": "The Westminster Confession (1646) is a Reformed/Presbyterian standard." }]
      },
      {
        "label": "Believer's baptism by immersion as the membership norm is taught by: 1) The Catholic Church 2) Lutheran churches 3) Baptist churches 4) Reformed churches",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "match_believers_baptism", "expected": 3, "hint": "Baptists baptize professing believers, ordinarily by immersion, as the Baptist Faith and Message states." }]
      },
      {
        "label": "Infant baptism is practiced by: 1) Catholic, Lutheran, and Reformed churches 2) Baptist churches only 3) No covered tradition 4) The Catholic Church only",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "match_infant_baptism", "expected": 1, "hint": "Catholic, Lutheran, and Reformed traditions baptize infants; Baptists baptize professing believers." }]
      },
      {
        "label": "The Reformation claim of sola fide (faith alone) is associated first with: 1) Martin Luther 2) Thomas Aquinas 3) John the Baptist 4) Athanasius",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "match_sola_fide", "expected": 1, "hint": "Justification by faith alone was Martin Luther's central Reformation claim." }]
      },
      {
        "label": "Government by elders and assemblies (sessions, presbyteries) defines: 1) Baptist congregationalism 2) Presbyterian churches 3) Catholic dioceses 4) No covered tradition",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "match_elders", "expected": 2, "hint": "Presbyterian government runs through elders and assemblies — the name itself means elder-rule." }]
      },
      {
        "label": "The Catechism of the Catholic Church is the teaching summary of: 1) Reformed churches 2) The Catholic Church 3) Baptist churches 4) Lutheran churches",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "match_catechism", "expected": 2, "hint": "The Catechism of the Catholic Church summarizes Catholic teaching in the Church's own words." }]
      },
      {
        "label": "Baptism and the Lord's Supper as ordinances (not sacraments that confer grace) is the language of: 1) The Catholic Church 2) Baptist churches 3) Lutheran churches 4) Reformed churches",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "match_ordinances", "expected": 2, "hint": "Baptists call baptism and the Lord's Supper ordinances — acts of obedience and remembrance." }]
      },
      {
        "label": "The Heidelberg Catechism belongs to: 1) Reformed churches 2) The Catholic Church 3) Baptist churches 4) Lutheran churches",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "match_heidelberg", "expected": 1, "hint": "The Heidelberg Catechism (1563) is a Reformed catechism, famous for its opening on comfort." }]
      },
      {
        "label": "Congregational autonomy — each local church governing itself — defines: 1) The Catholic Church 2) Presbyterian churches 3) Baptist churches 4) Lutheran churches",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "match_autonomy", "expected": 3, "hint": "Baptist churches are congregational: each local church governs itself under Christ." }]
      },
      {
        "label": "Christ's body and blood truly given in Communion, without the Catholic doctrine of transubstantiation, is taught by: 1) Lutheran churches 2) Baptist churches 3) The Catholic Church 4) No covered tradition",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "match_real_presence", "expected": 1, "hint": "Lutherans teach Christ's true body and blood are given in the Sacrament of the Altar, while rejecting transubstantiation as the explanation." }]
      }
    ]
  },
  {
    "id": "membership-lab",
    "title": "Membership Lab",
    "introHtml": "<p><strong>Case — three people, three starting points.</strong> One adult has never been baptized. One was baptized in a Baptist church. One was baptized Catholic, received first Communion, but was never confirmed. Work out the correct joining path for each person in the covered traditions — the real process, not the shortcut.</p>",
    "taskHtml": "<p><strong>Step 0 — Starting point first.</strong> Before choosing any path: establish where the person actually starts — baptized or not, and in which tradition. The right next step depends entirely on that starting point, and guessing it is how people get sent down the wrong path. The first scored row tests that discipline. This lab teaches knowledge only; it cannot make anyone a member of any church.</p><p>Enter the number of the correct option for each decision point.</p><p>State each person's starting point before answering. In membership questions, the starting point is the map.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "STARTING-POINT CALL — A never-baptized adult wants to become Catholic. The correct path is: 1) Receive Communion immediately 2) OCIA: catechumenate, then Baptism, Confirmation, and Eucharist at the Easter Vigil 3) Sign a membership card only 4) Believer's baptism at a Baptist church",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "member_unbaptized_catholic", "expected": 2, "hint": "An unbaptized adult enters through OCIA and receives Baptism, Confirmation, and Eucharist at the Easter Vigil." }]
      },
      {
        "label": "A baptized Baptist wants to enter full communion with the Catholic Church. The correct path is: 1) Always be baptized again 2) Profession of Catholic faith, confession, Confirmation, and Communion — valid baptism is recognized 3) No formation at all 4) Ordination",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "member_baptist_to_catholic", "expected": 2, "hint": "Already-baptized Christians are received into full communion; their valid baptism is not repeated." }]
      },
      {
        "label": "A baptized Catholic who received first Communion but was never confirmed wants to complete initiation. The correct path is: 1) Start over as unbaptized 2) Catechesis and Confirmation, with confession as needed 3) Be baptized again 4) Nothing — return is impossible",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "member_unconfirmed_catholic", "expected": 2, "hint": "A baptized Catholic completes the sacraments missed — catechesis and Confirmation — rather than starting over." }]
      },
      {
        "label": "In OCIA, the Rite of Election takes place: 1) On the first Sunday of Lent 2) At Christmas 3) On Easter Monday 4) At Pentecost",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "member_election", "expected": 1, "hint": "Catechumens are enrolled as the Elect on the first Sunday of Lent, beginning final preparation for the Easter Vigil." }]
      },
      {
        "label": "Mystagogy is: 1) The period before inquiry 2) Post-initiation formation after the Easter Vigil 3) A Protestant membership class 4) Confession only",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "member_mystagogy", "expected": 2, "hint": "Mystagogy is the formation period after initiation, reflecting on the sacraments received." }]
      },
      {
        "label": "Membership in a Lutheran church commonly comes by: 1) Baptism with catechesis and confirmation, or profession/transfer of membership 2) Believer's immersion only 3) OCIA 4) No baptism at all",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "member_lutheran", "expected": 1, "hint": "Lutheran membership ordinarily follows baptism and catechesis/confirmation, or transfer from another congregation." }]
      },
      {
        "label": "Membership in a Presbyterian church commonly comes by: 1) Profession of faith and baptism if not already baptized, received by the session of elders 2) Papal approval 3) Required immersion 4) No profession of faith",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "member_presbyterian", "expected": 1, "hint": "Presbyterian membership follows a profession of faith, with baptism if needed, and reception by the session." }]
      },
      {
        "label": "Membership in a Baptist church commonly comes by: 1) Infant baptism 2) Profession of faith and believer's baptism, received by the congregation 3) Confirmation by a bishop 4) OCIA",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "member_baptist", "expected": 2, "hint": "Baptist membership follows a personal profession of faith and believer's baptism, received by the local congregation." }]
      },
      {
        "label": "Membership in non-denominational churches: 1) Is identical everywhere 2) Varies — read the church's statement of faith and its local process 3) Always follows Westminster 4) Follows Catholic canon law",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "member_nondenom", "expected": 2, "hint": "Non-denominational churches have no single confession; membership follows each church's own statement and process." }]
      },
      {
        "label": "A person baptized as an infant in a Lutheran church seeks Baptist membership. Most Baptist churches will: 1) Require believer's baptism by immersion 2) Require Catholic Confirmation 3) Require no baptism ever 4) Refer them to a Presbyterian session",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "member_infant_to_baptist", "expected": 1, "hint": "Because Baptists baptize professing believers, most will ask for believer's baptism by immersion." }]
      },
      {
        "label": "The right first step for anyone exploring joining a church is: 1) Demand membership the same day 2) Talk with the priest or pastor and begin inquiry or formation 3) Skip learning the beliefs 4) Buy a certificate",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "member_first_step", "expected": 2, "hint": "Every covered tradition begins with conversation and formation — inquiry, catechesis, or a membership class." }]
      },
      {
        "label": "Completing this app course grants: 1) Church membership 2) Ordination 3) Knowledge only — no membership, credit, or credential 4) Baptism",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "member_course_grants", "expected": 3, "hint": "This course teaches knowledge only; membership and sacraments come through a real church's process." }]
      }
    ]
  }
];
