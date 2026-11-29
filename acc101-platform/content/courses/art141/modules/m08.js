// art141 - Module 8: Firing Schedules
module.exports = {
  "number": 8,
  "slug": "firing-schedules",
  "title": "Firing Schedules",
  "estTime": "3–4 hours",
  "objectives": [
    "Break a firing schedule into ramps, holds, and cooling.",
    "Choose between cone-fire and ramp-hold programming.",
    "Explain what preheat, soak, and slow cooling each accomplish.",
    "Match schedule speed to ware thickness and load density.",
    "Read a controller's review display before pressing start."
  ],
  "sections": [
    {
      "heading": "Anatomy of a Schedule",
      "html": "<p>A firing schedule is a path through temperature over time. Its building blocks are <strong>ramps</strong> — climbs at a stated rate in degrees per hour toward a target temperature — and <strong>holds</strong>, also called soaks, where the kiln stays at a temperature for a stated time. A schedule strings ramps and holds into segments, then cooling brings the kiln back down, either naturally or at a controlled rate.</p>\n<p>Each segment has a job. Early segments climb gently while water leaves and gases escape. Middle segments climb faster once the ware is stable. The final approach slows so the target cone is reached with predictable heatwork. A hold at peak lets the whole load equalize and gives glaze time to smooth and heal. Reading a schedule means asking what each segment is for, not just where it ends.</p>\n<p>Controllers offer two ways to specify this path. Cone-fire mode asks for a cone and a speed and builds the path for you, adjusting the peak for heating rate. Ramp-hold mode asks you to enter every segment yourself. Cone-fire is the safer default for beginners; ramp-hold is the tool for deliberate adjustments once cones tell you what your kiln needs.</p>"
    },
    {
      "heading": "Preheat and the Gentle Start",
      "html": "<p>Preheat, or candling, holds the kiln at a low temperature — below the boiling point of water — for a set time at the start of a bisque firing. Its job is insurance: any moisture the shelf did not remove leaves gently as vapor instead of flashing to steam inside the clay. Studios add preheat for thick work, dense loads, or ware whose dryness is uncertain.</p>\n<p>The early climb after preheat stays slow through the ranges where bound water leaves and quartz changes form. Rushing those ranges cracks ware that survived drying perfectly. A schedule that looks slow on paper is often a schedule that respects what clay does between room temperature and 1300°F.</p>\n<p>Glaze firings start from bisque, which holds far less water, so their early segments can climb faster — but bisque that was washed or handled with wet hands still benefits from a modest start. The principle survives the change of firing: the weakest, wettest, thickest piece in the load sets the safe speed.</p>"
    },
    {
      "heading": "The Final Approach and the Soak",
      "html": "<p>How a kiln arrives at peak temperature decides how much heatwork it delivers. Cone charts assume a known final climb rate — the medium column, 108°F per hour, is the common reference. A kiln racing to peak delivers less heatwork at the same displayed temperature than one arriving slowly. Cone-fire programs compensate automatically; ramp-hold programs make the final segment's rate your responsibility.</p>\n<p>A soak at peak holds temperature so heat soaks through the whole load. Shelves, ware, and kiln furniture equalize, glaze finishes leveling, and small bubbles have time to heal. A soak also adds heatwork — a long soak can bend the next cone — so soak length is part of the firing target, not a free extra. Studios that fire to cone 5 with a hold to reach cone 5½ heatwork are using this deliberately.</p>\n<p>Soaks can also be placed below peak, in drop-and-hold schedules that heal glaze surfaces without adding as much run risk. Those refinements belong to experienced firing with cone records behind them. For now, know the lever exists: time at temperature is heatwork, wherever you spend it.</p>"
    },
    {
      "heading": "Cooling: The Second Half of the Firing",
      "html": "<p>Cooling is not dead time. Glaze surfaces finish forming as temperature falls: crystals grow in matte glazes, colors settle, and the clay and glaze contract together — or fail to, producing crazing or dunting cracks. Fast, uncontrolled cooling stresses ware, especially through the quartz inversion range near 1063°F, where silica changes form and the body jumps in size.</p>\n<p>Most electric kilns cool naturally at a rate set by their insulation and load, taking 12-24 hours to reach safe unloading temperatures. Controlled cooling segments can slow the descent through critical ranges to improve matte surfaces or reduce cracking. What cooling must never be is hurried by opening the kiln: cracking a hot kiln for a peek trades ware for curiosity.</p>\n<p>Schedule design therefore runs both directions. A firing that climbs beautifully and cools recklessly still fails. When results disappoint, the log should record cooling behavior alongside peak data, because half the evidence is on the way down.</p>"
    },
    {
      "heading": "Speed, Thickness, and the Review Habit",
      "html": "<p>Slow, medium, and fast speeds exist because ware differs. Thin tiles tolerate faster schedules; thick sculpture, large platters, and dense loads need slow ones. Fast settings suit low-temperature work like lusters and decals. Choosing speed by the thickest, most fragile piece in the load — the weakest link — is the studio rule that prevents most schedule-related losses.</p>\n<p>Before pressing start, review the program. Controllers display the entered cone or segments, hold times, and delays; reading them back catches the transposed digit and the cone 06 entered where cone 6 belonged. Thirty seconds of review is the cheapest quality control in ceramics. If the display does not match the plan, stop and re-enter — kilns obey programs, including wrong ones.</p>\n<p>After firing, compare cones to the schedule and write down what the kiln actually did: total time, cone results per shelf, and any controller messages. Schedules improve through records. A schedule copied from a video is a starting point; a schedule adjusted by your own cone packs is knowledge.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Ramp",
      "def": "A programmed climb at a stated rate toward a target temperature."
    },
    {
      "term": "Hold (soak)",
      "def": "A programmed stay at one temperature for a stated time; adds heatwork."
    },
    {
      "term": "Segment",
      "def": "One ramp-plus-hold step within a firing schedule."
    },
    {
      "term": "Cone-fire mode",
      "def": "Programming by target cone and speed; the controller builds the schedule."
    },
    {
      "term": "Ramp-hold mode",
      "def": "Programming by entering each segment's rate, target, and hold manually."
    },
    {
      "term": "Preheat",
      "def": "A low-temperature hold at the start that dries ware gently; also called candling."
    },
    {
      "term": "Final approach",
      "def": "The last climb to peak, whose rate determines delivered heatwork."
    },
    {
      "term": "Controlled cooling",
      "def": "Programmed slow descent through temperature ranges where ware is vulnerable."
    },
    {
      "term": "Natural cooling",
      "def": "Unprogrammed cooling at the kiln's own rate; typically 12-24 hours to unload."
    },
    {
      "term": "Review",
      "def": "Reading back the entered program on the controller before starting."
    },
    {
      "term": "Delay start",
      "def": "A programmed wait before firing begins, used to time the finish."
    },
    {
      "term": "Weakest link rule",
      "def": "Choosing schedule speed by the thickest or most fragile piece in the load."
    },
    {
      "term": "Drop-and-hold",
      "def": "Cooling slightly below peak then holding, to heal glaze with less run risk."
    },
    {
      "term": "Controller",
      "def": "The kiln's programmable control unit that runs the schedule."
    }
  ],
  "video": {
    "title": "Skutt Kilns Firing Modes - Programming Cone Fire Mode",
    "embedUrl": "https://www.youtube.com/embed/yWBfTCJ_jRY",
    "note": "Watch a program being entered and reviewed; the review step before start is where expensive typos die.",
    "more": [
      {
        "title": "Skutt Kilns Firing Modes - Programming RAMP HOLD Mode",
        "url": "https://www.youtube.com/watch?v=O0VcyTWjHVw"
      },
      {
        "title": "Skutt Kilns Firing Modes - Running a Stored Program",
        "url": "https://www.youtube.com/watch?v=8zXKrwFxSyg"
      },
      {
        "title": "Programming the DELAY Feature on Your Skutt Kiln",
        "url": "https://www.youtube.com/watch?v=-be8UYuxnTY"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> Segment reading: a schedule ramps at 200°F/hr to 1000°F, then 150°F/hr to 2100°F, then 108°F/hr to 2232°F with a 10-minute hold. Label each segment's job.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Early segment climbs gently, middle segment covers stable ground, final approach at 108°F/hr delivers predictable cone 6 heatwork, hold equalizes the load. Step 2: Check that the final rate matches the medium cone-chart column. Step 3: Self-check — if you named the final approach as the heatwork-critical segment, your reading is correct.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> Time estimate: a kiln must climb from 2100°F to 2232°F at 108°F/hr. Compute the time for that segment.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: The climb is 132°F; 132 / 108 is about 1.2 hours, roughly 73 minutes. Step 2: Check by multiplying 108 by 1.2 to get about 130. Step 3: Self-check — if your estimate is near 73 minutes, your ramp arithmetic works.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Speed choice: a bisque load mixes thin tiles with a thick sculpture. Choose a speed and defend it in one sentence.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Slow, because the thickest piece sets the safe pace for moisture and gas escape. Step 2: Check that your defense names the weakest link, not the average piece. Step 3: Self-check — if the sculpture decided your speed, the choice is right.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Review drill: write the program you intend to run, then read it back as a controller display would show it. Find one deliberate error you planted.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: A good drill catches the planted error — a wrong cone, rate, or hold — during read-back. Step 2: Check cone entries digit by digit; 06 and 6 are the classic swap. Step 3: Self-check — if review caught your error on paper, it will catch real ones at the kiln.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Soak reasoning: a glaze pinholes slightly but runs when held longer at peak. Propose one schedule change and its trade-off.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: A shorter peak hold with a slightly slower final approach, or a drop-and-hold below peak, heals pinholes with less run risk. Step 2: Check that your change spends heatwork differently rather than simply adding more. Step 3: Self-check — if your proposal balances healing against running, it shows schedule judgment.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Cooling plan: a firing peaks at 2232°F and the kiln cools naturally. Write when you would unload and what you would record.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Unload after 12-24 hours of cooling, recording cone results, total time, and any cracks or surface notes. Step 2: Check that your plan keeps the kiln closed through the quartz inversion range. Step 3: Self-check — if your record includes cooling behavior, your log can explain dunting when it appears.</p>"
    }
  ],
  "quiz": [
    {
      "q": "A firing schedule is built from:",
      "choices": [
        "Cones alone",
        "Ramps and holds arranged in segments",
        "Glaze colors",
        "Shelf positions"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Ramps climb to targets and holds stay there; segments string them into a path. (a) is wrong: cones verify schedules but do not compose them (c) is wrong: colors do not define temperature paths (d) is wrong: loading affects firing but is not the schedule"
    },
    {
      "q": "Cone-fire mode differs from ramp-hold mode because cone-fire:",
      "choices": [
        "Ignores temperature",
        "Requires manual switches",
        "Fires without electricity",
        "Builds the schedule from a target cone and speed, adjusting for heating rate"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Cone-fire automates the path to a cone; ramp-hold makes you enter every segment. (a) is wrong: cone-fire uses temperature with rate compensation (b) is wrong: both modes run on electronic controllers (c) is wrong: electric kilns need power in either mode"
    },
    {
      "q": "A preheat hold below boiling mainly:",
      "choices": [
        "Lets residual moisture leave gently before the main climb",
        "Melts glaze early",
        "Raises the peak cone",
        "Cools the kiln"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Candling dries ware safely so steam does not crack it during the climb. (b) is wrong: glaze is absent in a bisque preheat (c) is wrong: preheat does not change the target cone (d) is wrong: preheat is a heating stage, not cooling"
    },
    {
      "q": "A soak at peak temperature:",
      "choices": [
        "Removes heatwork",
        "Dries greenware",
        "Adds heatwork and lets the load equalize",
        "Replaces witness cones"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Time at peak accumulates heatwork and evens out shelf-to-shelf differences. (a) is wrong: soaks add rather than remove heatwork (b) is wrong: drying belongs to early bisque stages (d) is wrong: cones still verify what the soak delivered"
    },
    {
      "q": "The final approach rate matters because:",
      "choices": [
        "It changes glaze color directly",
        "Faster is always better",
        "Cone bending temperatures assume a known final climb rate",
        "Controllers ignore it"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Heatwork depends on the final climb rate, which is why charts list rate columns. (a) is wrong: color follows heatwork, not rate alone (b) is wrong: fast approaches underdeliver heatwork at the same peak (d) is wrong: controllers execute the rate you program"
    },
    {
      "q": "Opening a kiln early to peek risks:",
      "choices": [
        "Thermal shock cracking of ware",
        "Brighter glaze",
        "Faster cooling benefits",
        "Nothing at all"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Sudden cooling stresses ceramic; kilns cool 12-24 hours before unloading. (b) is wrong: early opening does not improve glaze (c) is wrong: rapid cooling is the hazard, not a benefit (d) is wrong: hot kilns also burn people, so the risk is real"
    },
    {
      "q": "Schedule speed should be chosen by:",
      "choices": [
        "The thinnest piece",
        "The prettiest piece",
        "The first piece loaded",
        "The thickest or most fragile piece in the load"
      ],
      "answer": 3,
      "explanation": "Correct: (d). The weakest link sets the safe pace for moisture escape and thermal stress. (a) is wrong: thin pieces tolerate speeds that break thick ones (b) is wrong: appearance does not govern thermal safety (c) is wrong: loading order does not set schedule needs"
    },
    {
      "q": "Reviewing the program before pressing start catches:",
      "choices": [
        "Glaze defects",
        "Entry errors such as cone 06 typed for cone 6",
        "Dust on bisque",
        "Uneven shelves"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Read-back exposes transposed digits and wrong cones before the kiln obeys them. (a) is wrong: defects appear after firing, not at entry (c) is wrong: dust is a glazing-stage check (d) is wrong: shelf evenness is a loading check"
    }
  ],
  "studyGuide": "\n<h3>Module 8 — Firing Schedules: Quick Reference</h3>\n<p><strong>Core idea:</strong> A schedule is ramps and holds in segments; each segment has a job, and cooling is half the firing.</p>\n<p><strong>Modes:</strong> Cone-fire builds the path from cone plus speed; ramp-hold makes you enter every segment. Beginners start with cone-fire.</p>\n<p><strong>Key levers:</strong> Preheat dries gently, final approach rate sets heatwork, soaks add heatwork and equalize, controlled cooling protects surfaces.</p>\n<p><strong>Speed:</strong> Chosen by the thickest, most fragile piece. Review the program before start, every time.</p>\n<p><strong>Verify:</strong> Compare witness cones to the schedule and log total time and results.</p>\n<p><strong>Self-check:</strong> Label the segments of a cone 6 schedule and compute a ramp time. If both are right, you have this module.</p>\n"
};
