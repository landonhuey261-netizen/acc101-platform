// chr103 - Study Labs: Gospel Comparison, Acts Timeline, Letters Matching
module.exports = [
  {
    "id": "gospel-comparison-lab",
    "title": "Gospel Comparison Lab",
    "introHtml": "<p>Compare the four Gospels side by side. For each decision point, enter the number that fits: how many Gospels record an event, or how many chapters a Gospel contains. Use the module study guides and your own reading of Matthew, Mark, Luke, and John.</p>",
    "taskHtml": "<p><strong>Step 0 — Work the lab honestly:</strong> Answer from the Gospels themselves, not from memory of summaries. Open each Gospel, check the passages, and only then enter your number. <strong>Honest limit:</strong> This lab tests knowledge of the Gospels' contents; it cannot grade personal faith.</p><p>Enter one whole number per row. Passing is 70%.</p>",
    "headers": ["Decision point", "Your call"],
    "passing": 70,
    "rows": [
      { "label": "How many Gospels record the feeding of the five thousand?", "cells": [""], "inputs": [{ "col": 1, "key": "feeding", "expected": 4, "hint": "Matthew 14, Mark 6, Luke 9, and John 6 all record it — the only miracle in all four." }] },
      { "label": "How many Gospels include a birth narrative for Jesus?", "cells": [""], "inputs": [{ "col": 1, "key": "birth", "expected": 2, "hint": "Matthew and Luke tell of Jesus' birth; Mark begins at the baptism and John with the prologue." }] },
      { "label": "How many Gospels include a genealogy of Jesus?", "cells": [""], "inputs": [{ "col": 1, "key": "genealogy", "expected": 2, "hint": "Matthew 1 traces from Abraham; Luke 3 traces back to Adam." }] },
      { "label": "How many major 'I am' sayings does Jesus speak in John (bread, light, door, shepherd, resurrection, way, vine)?", "cells": [""], "inputs": [{ "col": 1, "key": "iam", "expected": 7, "hint": "Count them: bread of life, light of the world, door, good shepherd, resurrection and life, way truth and life, true vine." }] },
      { "label": "How many great teaching discourses structure Matthew's Gospel?", "cells": [""], "inputs": [{ "col": 1, "key": "discourses", "expected": 5, "hint": "Chapters 5–7, 10, 13, 18, and 24–25 — echoing the five books of Moses." }] },
      { "label": "How many chapters does Mark's Gospel contain?", "cells": [""], "inputs": [{ "col": 1, "key": "markch", "expected": 16, "hint": "Mark is the shortest Gospel; check its final chapter number." }] },
      { "label": "How many chapters does Luke's Gospel contain?", "cells": [""], "inputs": [{ "col": 1, "key": "lukech", "expected": 24, "hint": "Luke is the longest Gospel; it ends with the ascension in chapter 24." }] },
      { "label": "How many chapters does John's Gospel contain?", "cells": [""], "inputs": [{ "col": 1, "key": "johnch", "expected": 21, "hint": "John 21 is the epilogue at the Sea of Galilee." }] },
      { "label": "How many chapters does Matthew's Gospel contain?", "cells": [""], "inputs": [{ "col": 1, "key": "mattch", "expected": 28, "hint": "Matthew ends with the Great Commission in chapter 28." }] },
      { "label": "How many Gospels record Peter's confession at Caesarea Philippi?", "cells": [""], "inputs": [{ "col": 1, "key": "confession", "expected": 3, "hint": "Matthew 16, Mark 8, and Luke 9 record it; John records a related confession in chapter 6." }] },
      { "label": "How many Gospels record the raising of Lazarus?", "cells": [""], "inputs": [{ "col": 1, "key": "lazarus", "expected": 1, "hint": "Only John 11 tells of Lazarus raised from the tomb." }] },
      { "label": "How many Gospels record the Lord's Prayer?", "cells": [""], "inputs": [{ "col": 1, "key": "prayer", "expected": 2, "hint": "Matthew 6 and Luke 11 record it; Mark and John do not." }] }
    ]
  },
  {
    "id": "acts-timeline-lab",
    "title": "Acts Timeline Lab",
    "introHtml": "<p>Place each event of Acts in its chapter. For each decision point, enter the chapter number of Acts where the event occurs. Follow the Acts 1:8 outline: Jerusalem, Judea and Samaria, and the ends of the earth.</p>",
    "taskHtml": "<p><strong>Step 0 — Work the lab honestly:</strong> Answer from the book of Acts itself. Skim the chapter headings or read the passages before entering your number. <strong>Honest limit:</strong> This lab tests knowledge of Acts' narrative; it cannot grade personal faith, prayer, or attendance.</p><p>Enter one whole number per row. Passing is 70%.</p>",
    "headers": ["Decision point", "Your call"],
    "passing": 70,
    "rows": [
      { "label": "In which chapter of Acts is Matthias chosen to replace Judas?", "cells": [""], "inputs": [{ "col": 1, "key": "matthias", "expected": 1, "hint": "Acts opens with the ascension and the choice of Matthias before Pentecost." }] },
      { "label": "In which chapter does the Holy Spirit come at Pentecost?", "cells": [""], "inputs": [{ "col": 1, "key": "pentecost", "expected": 2, "hint": "Acts 2: Peter's sermon and three thousand baptized." }] },
      { "label": "In which chapter is Stephen stoned?", "cells": [""], "inputs": [{ "col": 1, "key": "stephen", "expected": 7, "hint": "Stephen's speech and death close the Jerusalem section." }] },
      { "label": "In which chapter is Saul converted on the Damascus road?", "cells": [""], "inputs": [{ "col": 1, "key": "saul", "expected": 9, "hint": "Acts 9: Saul, Saul, why are you persecuting me?" }] },
      { "label": "In which chapter is Cornelius's household baptized?", "cells": [""], "inputs": [{ "col": 1, "key": "cornelius", "expected": 10, "hint": "Acts 10: Peter's vision and the Spirit falling on Gentiles." }] },
      { "label": "In which chapter are the disciples first called Christians?", "cells": [""], "inputs": [{ "col": 1, "key": "christians", "expected": 11, "hint": "Acts 11:26, at Antioch." }] },
      { "label": "In which chapter does the Jerusalem Council meet?", "cells": [""], "inputs": [{ "col": 1, "key": "council", "expected": 15, "hint": "Acts 15 settles the circumcision question." }] },
      { "label": "In which chapter does Paul speak at the Areopagus in Athens?", "cells": [""], "inputs": [{ "col": 1, "key": "athens", "expected": 17, "hint": "Acts 17: Paul addresses the Athenian philosophers." }] },
      { "label": "In which chapter is Paul arrested in Jerusalem?", "cells": [""], "inputs": [{ "col": 1, "key": "arrest", "expected": 21, "hint": "Acts 21: Paul is seized in the temple courts." }] },
      { "label": "In which chapter does Paul appeal to Caesar?", "cells": [""], "inputs": [{ "col": 1, "key": "caesar", "expected": 25, "hint": "Acts 25: Paul appeals before Festus." }] },
      { "label": "In which chapter is Paul shipwrecked on Malta?", "cells": [""], "inputs": [{ "col": 1, "key": "malta", "expected": 27, "hint": "Acts 27 narrates the storm and shipwreck; chapter 28 begins on Malta." }] },
      { "label": "In which chapter does Acts end with Paul preaching in Rome?", "cells": [""], "inputs": [{ "col": 1, "key": "rome", "expected": 28, "hint": "Acts 28:31: preaching with all boldness and without hindrance." }] }
    ]
  },
  {
    "id": "letters-matching-lab",
    "title": "Letters Matching Lab",
    "introHtml": "<p>Match each New Testament letter to its length. For each decision point, enter the number of chapters the letter contains. Use the letters themselves — every Bible's table of contents or chapter headings will confirm your answers.</p>",
    "taskHtml": "<p><strong>Step 0 — Work the lab honestly:</strong> Answer by checking each letter, not by guessing. Open the letter, find its final chapter, and enter that number. <strong>Honest limit:</strong> This lab tests knowledge of the letters' contents; it cannot grade personal faith.</p><p>Enter one whole number per row. Passing is 70%.</p>",
    "headers": ["Decision point", "Your call"],
    "passing": 70,
    "rows": [
      { "label": "How many chapters does Romans contain?", "cells": [""], "inputs": [{ "col": 1, "key": "romans", "expected": 16, "hint": "Romans ends with greetings and a doxology in chapter 16." }] },
      { "label": "How many chapters does 1 Corinthians contain?", "cells": [""], "inputs": [{ "col": 1, "key": "cor1", "expected": 16, "hint": "The resurrection chapter is 15; the collection and greetings close chapter 16." }] },
      { "label": "How many chapters does Galatians contain?", "cells": [""], "inputs": [{ "col": 1, "key": "galatians", "expected": 6, "hint": "Galatians 5 gives the fruit of the Spirit; chapter 6 closes the letter." }] },
      { "label": "How many chapters does Ephesians contain?", "cells": [""], "inputs": [{ "col": 1, "key": "ephesians", "expected": 6, "hint": "The armor of God stands in Ephesians 6, the final chapter." }] },
      { "label": "How many chapters does Philippians contain?", "cells": [""], "inputs": [{ "col": 1, "key": "philippians", "expected": 4, "hint": "Rejoice in the Lord always is Philippians 4:4." }] },
      { "label": "How many chapters does Colossians contain?", "cells": [""], "inputs": [{ "col": 1, "key": "colossians", "expected": 4, "hint": "Christ's supremacy fills chapter 1; greetings close chapter 4." }] },
      { "label": "How many chapters does Hebrews contain?", "cells": [""], "inputs": [{ "col": 1, "key": "hebrews", "expected": 13, "hint": "The faith chapter is 11; exhortations close chapter 13." }] },
      { "label": "How many chapters does James contain?", "cells": [""], "inputs": [{ "col": 1, "key": "james", "expected": 5, "hint": "James 5 closes with prayer for the sick." }] },
      { "label": "How many chapters does 1 Peter contain?", "cells": [""], "inputs": [{ "col": 1, "key": "peter1", "expected": 5, "hint": "Elders are charged in 1 Peter 5, the final chapter." }] },
      { "label": "How many chapters does 1 John contain?", "cells": [""], "inputs": [{ "col": 1, "key": "john1", "expected": 5, "hint": "Assurance of eternal life closes 1 John 5." }] },
      { "label": "How many chapters does Philemon contain?", "cells": [""], "inputs": [{ "col": 1, "key": "philemon", "expected": 1, "hint": "Philemon is a single-chapter personal letter." }] },
      { "label": "How many chapters does Jude contain?", "cells": [""], "inputs": [{ "col": 1, "key": "jude", "expected": 1, "hint": "Jude is one chapter, ending with its great doxology." }] }
    ]
  }
];
