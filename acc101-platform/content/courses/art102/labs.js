// art102 — Figure & Portrait: original studio labs
module.exports = [
  {
    "id": "proportion-lab",
    "title": "Proportion Lab",
    "introHtml": "<p><strong>Case — a figure that will not stand up straight on the page.</strong> Your standing figure’s head looks too big and its legs too short. Work the measurements in order: set the head unit, place the landmarks, then check widths — and compute every number before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Unit first.</strong> Before you place any landmark: fix the head unit. Every level in this lab is counted in head units, and a wrong unit makes every later number wrong. The first scored row is that unit decision. This lab teaches knowledge and measurement only; the app cannot see or grade your drawing.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each count on paper before entering it. In proportion, the unit is the ruler.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "UNIT CALL — In the 8-head model, one head unit is measured from: 1) The eyes to the chin 2) The top of the head to the chin 3) The hairline to the nose 4) The chin to the shoulders",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "prop_unit",
            "expected": 2,
            "hint": "The unit is the full head height, crown to chin."
          }
        ]
      },
      {
        "label": "COMPUTED — A figure is drawn 64 cm tall using the 8-head model. Enter the height of one head unit in centimeters.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "prop_unit_cm",
            "expected": 8,
            "hint": "64 / 8 = 8 cm per head unit."
          }
        ]
      },
      {
        "label": "COMPUTED — Using the same 8-head figure, enter how many head units down from the top the halfway point falls.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "prop_halfway",
            "expected": 4,
            "hint": "Half of 8 units is 4 — the crotch level."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the head-unit level of the bottom of the kneecaps in the 8-head model.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "prop_knees",
            "expected": 6,
            "hint": "Knees sit six units down, leaving two units for calf and foot."
          }
        ]
      },
      {
        "label": "COMPUTED — One head unit measures 3 cm on your page. Enter the total height in centimeters of an 8-head figure.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "prop_total",
            "expected": 24,
            "hint": "8 x 3 = 24 cm."
          }
        ]
      },
      {
        "label": "The navel in the 8-head model sits at about: 1) Two heads down 2) Three heads down 3) Four heads down 4) Six heads down",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "prop_navel",
            "expected": 2,
            "hint": "Three units down is the navel and elbow level."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the head-unit level where the fingertips end when the arm hangs straight.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "prop_fingertips",
            "expected": 5,
            "hint": "Fingertips reach about five units down, mid-thigh."
          }
        ]
      },
      {
        "label": "COMPUTED — A figure’s head unit is 5 cm. Enter the shoulder width in centimeters using the standard two-head-width guide.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "prop_shoulders",
            "expected": 10,
            "hint": "2 x 5 = 10 cm."
          }
        ]
      },
      {
        "label": "A photo figure measures 7 heads tall, but your drawing of it measures 6 heads. Your drawing’s head is: 1) Too small 2) Too large relative to the body 3) Correct 4) Unmeasurable",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "prop_head_size",
            "expected": 2,
            "hint": "Fewer units for the same height means the head unit is oversized."
          }
        ]
      },
      {
        "label": "COMPUTED — A 56 cm figure is divided into 8 head units. Enter one unit in centimeters.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "prop_unit56",
            "expected": 7,
            "hint": "56 / 8 = 7 cm."
          }
        ]
      },
      {
        "label": "When sighting a reference with a pencil, measurements stay valid only if you: 1) Bend your arm 2) Keep your arm straight and head still 3) Touch the photo 4) Close both eyes",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "prop_sighting",
            "expected": 2,
            "hint": "A locked arm keeps the pencil span constant."
          }
        ]
      },
      {
        "label": "COMPUTED — In the 8-head model, enter how many head units make up the legs from crotch to soles.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "prop_leg_units",
            "expected": 4,
            "hint": "From unit 4 to unit 8 is four units — the bottom half."
          }
        ]
      }
    ]
  },
  {
    "id": "portrait-features-lab",
    "title": "Portrait Features Lab",
    "introHtml": "<p><strong>Case — a face that does not look like its photo.</strong> The eyes sit too high, the nose is two lines, and the mouth floats. Work the decisions in order: levels first, spacing second, feature forms last — and compute every measurement before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Levels first.</strong> Before you draw any feature: rule the feature levels across the head. Features placed before levels exist drift, and no detail fixes drift. The first scored row is that level decision. This lab teaches knowledge only; the app cannot see or grade your portrait.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each measurement on paper before entering it. In portraiture, placement is likeness.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "LEVEL CALL — The eye line on a front-facing head sits about: 1) One quarter down 2) Halfway down 3) At the hairline 4) Just above the chin",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "feat_eye_line",
            "expected": 2,
            "hint": "Eyes cross the middle of the head’s height."
          }
        ]
      },
      {
        "label": "COMPUTED — A face width of 15 cm is divided into five eye-widths. Enter one eye-width in centimeters.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "feat_eye_width",
            "expected": 3,
            "hint": "15 / 5 = 3 cm."
          }
        ]
      },
      {
        "label": "COMPUTED — A head 24 cm tall is divided into thirds. Enter the height of one third in centimeters.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "feat_third",
            "expected": 8,
            "hint": "24 / 3 = 8 cm."
          }
        ]
      },
      {
        "label": "The ear spans roughly from: 1) Hairline to eye line 2) Brow level to nose-base level 3) Nose base to chin 4) Chin to neck",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "feat_ear",
            "expected": 2,
            "hint": "Ear top and bottom align with brow and nose base."
          }
        ]
      },
      {
        "label": "COMPUTED — The lower third of a face (nose base to chin) measures 9 cm. The mouth sits one third down it. Enter the distance in centimeters from nose base to mouth line.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "feat_mouth",
            "expected": 3,
            "hint": "One third of 9 cm is 3 cm."
          }
        ]
      },
      {
        "label": "From the front, the nose bridge is shown best by: 1) Two hard lines 2) Soft shadows at the sides of the bridge 3) A dark outline 4) Leaving it blank",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "feat_nose",
            "expected": 2,
            "hint": "The bridge is a lit plane edged by soft shadow shapes."
          }
        ]
      },
      {
        "label": "In a relaxed gaze, the upper lid: 1) Shows the whole iris 2) Cuts across the top of the iris 3) Hides the iris 4) Sits below the pupil",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "feat_lid",
            "expected": 2,
            "hint": "The lid wraps the eyeball and clips the iris top."
          }
        ]
      },
      {
        "label": "COMPUTED — A face is five eye-widths wide. Enter how many eye-widths sit between the two eyes.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "feat_gap",
            "expected": 1,
            "hint": "One eye-width separates the eyes, with one more at each side."
          }
        ]
      },
      {
        "label": "The lower lip usually appears: 1) Darker than the upper lip 2) Lighter, catching light on its upward tilt 3) Outlined in black 4) The same value as the mouth line",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "feat_lip",
            "expected": 2,
            "hint": "The lower lip faces upward toward the light and shows a highlight."
          }
        ]
      },
      {
        "label": "COMPUTED — A head measures 21 cm from crown to chin. Enter the distance in centimeters from the crown to the eye line.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "feat_eye_dist",
            "expected": 10.5,
            "hint": "Half of 21 cm is 10.5 cm — the eye line is halfway down."
          }
        ]
      },
      {
        "label": "Brows change expression mainly through their: 1) Thickness alone 2) Angle and position on the brow ridge 3) Color 4) Distance from the ears",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "feat_brow",
            "expected": 2,
            "hint": "Raised, slanted, or relaxed brow angles carry the mood."
          }
        ]
      },
      {
        "label": "COMPUTED — A face’s thirds measure 7 cm each. Enter the full face height in centimeters from hairline to chin.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "feat_face_h",
            "expected": 21,
            "hint": "3 x 7 = 21 cm."
          }
        ]
      }
    ]
  },
  {
    "id": "gesture-pose-lab",
    "title": "Gesture & Pose Lab",
    "introHtml": "<p><strong>Case — ten poses, one minute each.</strong> Your gesture page must capture action, balance, and variety under time pressure. Work the decisions in order: action line first, masses second, balance check last — and compute every timing before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Action first.</strong> Before you draw any part: find the line of action. A gesture that starts with a head or a hand loses the pose. The first scored row is that action decision. This lab teaches knowledge only; the app cannot see or grade your sketches.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each call on paper before entering it. In gesture, the first line decides the pose.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "ACTION CALL — The first mark of a gesture drawing should be: 1) A detailed eye 2) One sweeping line of action 3) The shoes 4) A dark outline",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gest_action",
            "expected": 2,
            "hint": "The action line states the pose’s movement before any part is drawn."
          }
        ]
      },
      {
        "label": "COMPUTED — You draw 10 gestures at 1 minute each. Enter the total practice time in minutes.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gest_total",
            "expected": 10,
            "hint": "10 x 1 = 10 minutes."
          }
        ]
      },
      {
        "label": "COMPUTED — A warm-up uses 6 poses at 30 seconds each. Enter the total time in minutes.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gest_warmup",
            "expected": 3,
            "hint": "6 x 30 seconds = 180 seconds = 3 minutes."
          }
        ]
      },
      {
        "label": "In a relaxed standing pose, shoulders and hips: 1) Stay level and parallel 2) Counter-tilt in opposite directions 3) Cross at right angles 4) Vanish",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gest_tilt",
            "expected": 2,
            "hint": "Weight on one leg tilts hips one way and shoulders the other."
          }
        ]
      },
      {
        "label": "A figure looks like it is falling when: 1) Its outline is light 2) Its weight is not over its supporting foot 3) It has no background 4) The page is small",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gest_balance",
            "expected": 2,
            "hint": "Balance is gravity: weight must sit over the support."
          }
        ]
      },
      {
        "label": "COMPUTED — You practice gestures 15 minutes a day for 6 days. Enter the total minutes.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gest_week",
            "expected": 90,
            "hint": "15 x 6 = 90 minutes."
          }
        ]
      },
      {
        "label": "The two masses blocked in after the action line are: 1) Head and hands 2) Ribcage and pelvis 3) Shoulders and knees 4) Chest and feet",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gest_masses",
            "expected": 2,
            "hint": "Ribcage and pelvis are the torso’s two volumes."
          }
        ]
      },
      {
        "label": "The weight-bearing leg is usually: 1) Bent and relaxed 2) Straighter and more vertical 3) Hidden 4) Shorter",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gest_leg",
            "expected": 2,
            "hint": "The supporting leg carries the load and reads straighter."
          }
        ]
      },
      {
        "label": "COMPUTED — A session holds 4 rounds of 5 two-minute gestures. Enter the total number of gestures.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gest_rounds",
            "expected": 20,
            "hint": "4 x 5 = 20 gestures."
          }
        ]
      },
      {
        "label": "A seated gesture must show: 1) A floating pelvis 2) Clear contact between pelvis and seat 3) Straight legs 4) No chair",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gest_seat",
            "expected": 2,
            "hint": "Seat contact proves weight in a seated pose."
          }
        ]
      },
      {
        "label": "COMPUTED — Each gesture takes 2 minutes and you have 24 minutes. Enter how many gestures fit.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gest_fit",
            "expected": 12,
            "hint": "24 / 2 = 12 gestures."
          }
        ]
      },
      {
        "label": "When a slow redraw loses the movement of its gesture, the fix is to: 1) Add detail 2) Re-establish the action line and rebuild on it 3) Darken the outline 4) Erase the gesture",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "gest_fix",
            "expected": 2,
            "hint": "The action line carries the movement; rebuild the construction on it."
          }
        ]
      }
    ]
  }
];
