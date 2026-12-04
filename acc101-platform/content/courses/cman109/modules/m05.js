// cman109 - Module 5: Float & the Critical Path
module.exports = {
  "number": 5,
  "slug": "float-and-the-critical-path",
  "title": "Float & the Critical Path",
  "estTime": "3-4 hours",
  "objectives": [
    "Compute total float from early and late dates.",
    "Compute free float.",
    "Identify critical and near-critical activities.",
    "Explain how float is consumed by delays.",
    "Distinguish total float from free float."
  ],
  "sections": [
    {
      "heading": "Float is scheduling flexibility",
      "html": "<p>Total float is the amount an activity can slip without delaying project completion: total float = LS − ES, which also equals LF − EF. Critical activities have zero total float. Float belongs to the path, not to any single activity or party by default.</p>\n<p>In Module 4’s example, C has ES 3 and LS 5, so total float = 2 days. C can start up to 2 days late without delaying D or the project. B has zero float and is critical.</p>"
    },
    {
      "heading": "Free float",
      "html": "<p>Free float is the amount an activity can slip without delaying any successor’s early start: free float = minimum successor ES − EF. For C: successor D ES 7 minus C EF 5 equals 2 days. Free float is always less than or equal to total float.</p>\n<p>Free float matters for coordination: using free float does not disturb successors’ planned starts. Using total float beyond free float pushes successors later even when the project finish holds.</p>"
    },
    {
      "heading": "Near-critical paths",
      "html": "<p>Paths with small float become critical with minor delays. A path with 2 days of float is near-critical and deserves monitoring nearly equal to the critical path. As updates consume float, near-critical paths turn critical and the project gains multiple controlling chains.</p>\n<p>Float erosion is an early-warning signal. A path losing float each update will drive the finish date soon. Managers watch float trends, not just current criticality.</p>"
    },
    {
      "heading": "How delays consume float",
      "html": "<p>A delay on a noncritical activity first consumes its float. Delay beyond float extends the project by the excess. If C (float 2) slips 3 days, the project extends by 1 day. Critical activity delays extend the project immediately, day for day.</p>\n<p>Float consumption also depends on where delay occurs: delaying an early activity on a path consumes float for the whole path. Later activities on that path inherit the reduced float.</p>"
    },
    {
      "heading": "Float and recovery decisions",
      "html": "<p>Float tells managers where recovery effort pays. Crashing a noncritical activity wastes money; crashing critical activities shortens the project. Recovery plans target critical and near-critical paths, then recheck float after each change.</p>\n<p>Multiple critical paths require recovering all of them. Shortening one critical path while another remains leaves the finish unchanged. CPM updates reveal the new controlling paths.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "total float",
      "def": "LS − ES; slip allowed without delaying completion"
    },
    {
      "term": "free float",
      "def": "slip allowed without delaying successors’ early starts"
    },
    {
      "term": "critical activity",
      "def": "activity with zero total float"
    },
    {
      "term": "near-critical",
      "def": "path with small float close to critical"
    },
    {
      "term": "float erosion",
      "def": "gradual loss of float over updates"
    },
    {
      "term": "path float",
      "def": "float shared by activities on one path"
    },
    {
      "term": "recovery",
      "def": "action to regain lost time"
    }
  ],
  "video": {
    "title": "How to Determine the Critical Path and Project Duration? Learn the Critical Path Method with Example",
    "embedUrl": "https://www.youtube.com/embed/aCoMEmJUSmU",
    "note": "Watch for the core ideas of this module in plain language, then connect each example back to the terms and worked problems in the reading.",
    "more": [
      {
        "title": "Sch18   Critical Path 6",
        "embedUrl": "https://www.youtube.com/embed/1pTb3_PN1P8",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "6.5 Develop Schedule | PMBOK Video Course",
        "embedUrl": "https://www.youtube.com/embed/ceDrty63cug",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      },
      {
        "title": "Resource Leveling in Project Management (With a Real Example)",
        "embedUrl": "https://www.youtube.com/embed/qybOkQu96to",
        "note": "Watch for another clear walkthrough of this module’s core skill; pause and note one example you can explain in your own words."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Activity ES 3, LS 5. Total float?</p>",
      "solution": "<p><strong>Answer:</strong> 5 − 3 = 2 days.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Activity EF 5, LF 5. Total float and criticality?</p>",
      "solution": "<p><strong>Answer:</strong> Float = 0; the activity is critical.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Successor ES 9, activity EF 6. Free float?</p>",
      "solution": "<p><strong>Answer:</strong> 9 − 6 = 3 days.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Activity float 2 days slips 3 days. Project extension?</p>",
      "solution": "<p><strong>Answer:</strong> 3 − 2 = 1 day extension.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> ES 10, EF 14, LS 12, LF 16. Total float two ways?</p>",
      "solution": "<p><strong>Answer:</strong> LS − ES = 2; LF − EF = 2 days.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Path A-C-D has float 2. C delays 2 days. New float and project effect?</p>",
      "solution": "<p><strong>Answer:</strong> Float becomes 0; project finish unchanged but path is now critical.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Total float equals:",
      "choices": [
        "ES − LS",
        "LS − ES",
        "EF + LF",
        "Duration × 2"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Total float = LS − ES = LF − EF."
    },
    {
      "q": "ES 4, LS 4. Total float?",
      "choices": [
        "4; noncritical",
        "8; critical",
        "0; critical",
        "Cannot tell"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Zero float means critical."
    },
    {
      "q": "Free float uses:",
      "choices": [
        "LS − ES",
        "Project duration",
        "Maximum successor EF",
        "Minimum successor ES − EF"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Free float protects successors’ early starts."
    },
    {
      "q": "Float 5 days, delay 7 days. Project extension?",
      "choices": [
        "2 days",
        "7 days",
        "0 days",
        "12 days"
      ],
      "answer": 0,
      "explanation": "Correct: (a). 7 − 5 = 2 days beyond float."
    },
    {
      "q": "EF 8, LF 11. Total float?",
      "choices": [
        "19 days",
        "3 days",
        "0 days",
        "8 days"
      ],
      "answer": 1,
      "explanation": "Correct: (b). 11 − 8 = 3 days."
    },
    {
      "q": "A near-critical path has:",
      "choices": [
        "Huge float",
        "Negative duration",
        "Small positive float",
        "No activities"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Small float paths soon become critical."
    },
    {
      "q": "Crashing a noncritical activity generally:",
      "choices": [
        "Shortens the project",
        "Creates float",
        "Ends delays",
        "Wastes money without shortening the project"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Only critical path shortening moves the finish."
    },
    {
      "q": "Successor ES values 10 and 12; activity EF 9. Free float?",
      "choices": [
        "1 day",
        "3 days",
        "21 days",
        "0 days"
      ],
      "answer": 0,
      "explanation": "Correct: (a). min(10,12) − 9 = 1 day."
    }
  ],
  "studyGuide": "<h3>Float & the Critical Path — Quick Reference</h3>\n<p><strong>Core ideas:</strong> total float: LS − ES; free float: min successor ES − EF; critical activity: zero total float; near-critical: small float path; float erosion: float loss over time; recovery: regaining lost time</p>\n<p><strong>Self-check:</strong> Compute total and free float and judge delay effects. If you can do that without looking, you have this module. Review the worked assignment solutions, then redo one computation from this module without looking at the answer. Recall each key term and formula in your own words before taking the quiz.</p>"
};
