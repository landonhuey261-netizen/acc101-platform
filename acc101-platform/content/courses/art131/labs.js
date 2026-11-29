// art131 — Pottery Hand-Building Studio: original studio labs
module.exports = [
  {
    "id": "clay-stage-lab",
    "title": "Clay Stage Lab",
    "introHtml": "<p><strong>Case — three pieces, three stages, one shelf.</strong> A pinch bowl still takes fingerprints, a coil pot stands firm and cool, and a slab box looks pale and feels room-temperature. Work the decisions in order: name each stage, match it to the job it allows, and check every call before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Stage first.</strong> Before you trim, join, carve, or fire anything: name the clay stage in front of you. Every job in hand-building belongs to a stage, and work done at the wrong stage fails in predictable ways. The first scored row is that stage decision. This lab teaches knowledge and decision-making only; the app cannot see or grade your pots.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each call on paper before entering it. In clay work, the stage is the schedule.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "STAGE CALL — Clay bends without cracking, takes a fingerprint, and feels soft. Its stage is: 1) Bone-dry 2) Wet/plastic 3) Bisque 4) Glazed",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stage_wet",
            "expected": 2,
            "hint": "Soft, bendable, fingerprint-taking clay is wet/plastic, the forming stage."
          }
        ]
      },
      {
        "label": "COMPUTED — A mug measures 20 cm tall wet and 18 cm fired. Enter its shrinkage in percent.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stage_shrink_pct",
            "expected": 10,
            "hint": "(20-18)/20 = 10 percent shrinkage."
          }
        ]
      },
      {
        "label": "Clay holds its shape, feels cool and firm, and carves in clean shavings. Its stage is: 1) Wet 2) Leather-hard 3) Bone-dry 4) Molten",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stage_leather",
            "expected": 2,
            "hint": "Firm, cool, clean-carving clay is leather-hard."
          }
        ]
      },
      {
        "label": "COMPUTED — A slab is rolled to 8 mm. You need walls of 8 mm on a box with 4 walls and a base. Enter how many slab parts the box needs before its top.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stage_box_parts",
            "expected": 5,
            "hint": "Four walls plus one base equals five parts."
          }
        ]
      },
      {
        "label": "A piece feels room-temperature, looks evenly pale, and sounds dry when tapped. It is ready for: 1) Joining handles 2) Bisque firing 3) Pinching thinner 4) Wedging",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stage_bone_dry",
            "expected": 2,
            "hint": "Pale, room-temperature, dry-sounding clay is bone-dry and bisque-ready."
          }
        ]
      },
      {
        "label": "COMPUTED — A coil wall uses 9 coils. Each coil adds about 1 cm of height after blending. Enter the wall height in centimeters.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stage_coil_height",
            "expected": 9,
            "hint": "9 coils x 1 cm = 9 cm."
          }
        ]
      },
      {
        "label": "Attaching a handle works best when mug and handle are: 1) One wet, one dry 2) At the same leather-hard firmness 3) Bone-dry 4) Already bisque-fired",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stage_handle_firm",
            "expected": 2,
            "hint": "Matched firmness means matched shrinkage at the join."
          }
        ]
      },
      {
        "label": "COMPUTED — A mug floor is 8 cm across. Using 3.14 for pi, enter its circumference in centimeters, rounded to the nearest whole number.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stage_circumference",
            "expected": 25,
            "hint": "3.14 x 8 = 25.12, about 25 cm."
          }
        ]
      },
      {
        "label": "Sgraffito lines smear as you scratch. The coating was: 1) Too dry 2) Still wet and shiny 3) Too contrasting 4) On bisque",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stage_sgraffito",
            "expected": 2,
            "hint": "Wet coatings smear; scratch after the shine leaves."
          }
        ]
      },
      {
        "label": "COMPUTED — You wedge 4 lumps of 500 grams each for a set of mugs. Enter the total clay in grams.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stage_clay_total",
            "expected": 2000,
            "hint": "4 x 500 = 2000 grams."
          }
        ]
      },
      {
        "label": "A wire cut through wedged clay shows holes. Your call: 1) Build anyway 2) Wedge again until the cut face is smooth 3) Glaze the holes 4) Fire it to close them",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stage_wire_cut",
            "expected": 2,
            "hint": "Holes mean trapped air remains; keep wedging."
          }
        ]
      },
      {
        "label": "COMPUTED — A pinch bowl wall should be about 6 mm. Your wall measures 12 mm at the base. Enter how many times thicker the base is than the target wall.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "stage_thickness_ratio",
            "expected": 2,
            "hint": "12 / 6 = 2 times thicker."
          }
        ]
      }
    ]
  },
  {
    "id": "joining-drying-lab",
    "title": "Joining & Drying Lab",
    "introHtml": "<p><strong>Case — a slab mug, a fresh handle, and a drying shelf.</strong> Your mug body stands firm, the handle waits beside it, and the shelf by the door dries everything fast. Work the decisions in order: join soundly, cover the fast parts, compute the drying plan, and check every number before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Join first, dry second.</strong> Before any drying decision: make the join sound. Score both faces, slip both faces, match firmness, press to squeeze-out, and blend. A weak join cannot be rescued by careful drying. The first scored row is that joining decision. This lab teaches knowledge only; the app cannot see or grade your mug.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each number on paper before entering it. In joining and drying, even beats fast.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "JOIN CALL — A handle must join a leather-hard mug. Your call: 1) Press smooth faces together 2) Score both faces, slip both faces, press, and blend 3) Use plain water only 4) Join after bisque",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "join_routine",
            "expected": 2,
            "hint": "Score both faces, slip both faces, press to squeeze-out, then blend."
          }
        ]
      },
      {
        "label": "COMPUTED — A mug dries covered for 3 days, then uncovered for 7 days. Enter the total drying days before bisque.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "join_drying_total",
            "expected": 10,
            "hint": "3 + 7 = 10 days."
          }
        ]
      },
      {
        "label": "COMPUTED — A slab wall is 6 mm thick. The floor measures 12 mm. Enter the difference in millimeters.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "join_thickness_diff",
            "expected": 6,
            "hint": "12 - 6 = 6 mm difference."
          }
        ]
      },
      {
        "label": "Slip squeezes out around a handle join. That tells you: 1) Too much water was used 2) The surfaces seated with full contact 3) The join failed 4) The clay is bone-dry",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "join_squeeze",
            "expected": 2,
            "hint": "Squeeze-out confirms full contact between slipped faces."
          }
        ]
      },
      {
        "label": "COMPUTED — A coil pot needs 12 coils. Each coil takes 2 minutes to roll and join. Enter the total minutes.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "join_coil_minutes",
            "expected": 24,
            "hint": "12 x 2 = 24 minutes."
          }
        ]
      },
      {
        "label": "A handle crack traces the attachment outline. The likely cause is: 1) Rim compression 2) Firmness mismatch or the handle drying faster than the body 3) A blended floor coil 4) A level rim",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "join_handle_crack",
            "expected": 2,
            "hint": "Outline cracks indict moisture mismatch at the join."
          }
        ]
      },
      {
        "label": "COMPUTED — A box dries 4 days under plastic, then 6 days uncovered, then waits 2 more days for the kiln. Enter the total days.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "join_box_days",
            "expected": 12,
            "hint": "4 + 6 + 2 = 12 days."
          }
        ]
      },
      {
        "label": "The fastest-drying part of a fresh mug is usually: 1) The thick base 2) The thin rim and handle 3) The inside floor 4) The foot ring",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "join_fast_part",
            "expected": 2,
            "hint": "Thin, exposed parts — rims and handles — dry first."
          }
        ]
      },
      {
        "label": "COMPUTED — A wall target is 6 mm. A slab rolled to 9 mm must lose how many millimeters to match?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "join_slab_trim",
            "expected": 3,
            "hint": "9 - 6 = 3 mm."
          }
        ]
      },
      {
        "label": "Turning a firm pot upside down during drying helps because: 1) It dries faster overall 2) The base gets air while the rim slows 3) It stops shrinkage 4) It strengthens joins",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "join_flip",
            "expected": 2,
            "hint": "Flipping evens exposure between base and rim."
          }
        ]
      },
      {
        "label": "COMPUTED — A kiln cools 12 to 24 hours before unloading. Enter the maximum cooling hours in that range.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "join_cooling_max",
            "expected": 24,
            "hint": "The stated range tops out at 24 hours."
          }
        ]
      },
      {
        "label": "A thick piece looks pale but feels cool against your wrist. Your call: 1) Fire it now 2) Wait — coolness means moisture remains 3) Glaze it 4) Wedge it",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "join_cool_patch",
            "expected": 2,
            "hint": "Cool patches signal hidden moisture; bone-dry clay feels room-temperature."
          }
        ]
      }
    ]
  },
  {
    "id": "hand-building-plan-lab",
    "title": "Hand-Building Plan Lab",
    "introHtml": "<p><strong>Case — one portfolio piece, planned on paper.</strong> You will build a lidded slab box with a carved lid, and every decision — template, joins, decoration, drying, firing — must be made before clay is cut. Work the decisions in order and check every number before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Plan first.</strong> Before you roll a slab: draw the parts, compute the sizes, and name the firing range. Planning on paper is where mistakes are cheap. The first scored row is that planning decision. This lab teaches knowledge only; the app cannot see or grade your box.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each number on paper before entering it. In planning, the drawing is the first build.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "PLAN CALL — Before cutting clay for a slab box, your first move is: 1) Roll the thickest slab possible 2) Draw templates for base, walls, and top with dimensions 3) Mix glaze 4) Book the kiln for tomorrow",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_templates",
            "expected": 2,
            "hint": "Templates move arithmetic to paper where errors are cheap."
          }
        ]
      },
      {
        "label": "COMPUTED — A box needs a base, 4 walls, and a top. Enter the total number of slab parts.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_box_parts",
            "expected": 6,
            "hint": "1 base + 4 walls + 1 top = 6 parts."
          }
        ]
      },
      {
        "label": "COMPUTED — The box will measure 20 cm long wet. With 10 percent shrinkage, enter its fired length in centimeters.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_fired_length",
            "expected": 18,
            "hint": "20 x 0.90 = 18 cm after 10 percent shrinkage."
          }
        ]
      },
      {
        "label": "The surest lid fit comes from: 1) Building the lid separately to exact size 2) Building the box closed and cutting the lid free 3) Using a different clay for the lid 4) Firing the lid first",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_lid_fit",
            "expected": 2,
            "hint": "A cut-free lid shares the body's shrinkage history."
          }
        ]
      },
      {
        "label": "COMPUTED — Walls are 8 mm slabs. Four walls stand on a base. Enter the total wall thickness added across two opposite walls, in millimeters.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_wall_pair",
            "expected": 16,
            "hint": "8 + 8 = 16 mm across two walls."
          }
        ]
      },
      {
        "label": "Carving the lid design should happen when the clay is: 1) Freshly rolled and floppy 2) Leather-hard 3) Bone-dry 4) Bisque-fired",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_carve_stage",
            "expected": 2,
            "hint": "Leather-hard clay carves in clean shavings."
          }
        ]
      },
      {
        "label": "COMPUTED — The box dries covered 5 days and uncovered 9 days. Enter the total drying days.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_drying_days",
            "expected": 14,
            "hint": "5 + 9 = 14 days."
          }
        ]
      },
      {
        "label": "A standard bisque firing for this box runs about: 1) Cone 5-6 2) Cone 06-04 3) Cone 9-10 4) Cone 022",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_bisque_cone",
            "expected": 2,
            "hint": "Bisque runs about cone 06-04, roughly 1830-1945°F."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the approximate temperature in degrees Fahrenheit of cone 6, the top of the mid-fire range.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_cone6_temp",
            "expected": 2232,
            "hint": "Cone 6 is about 2232°F."
          }
        ]
      },
      {
        "label": "Lid and body should dry: 1) In different rooms 2) Together, lid seated on the body 3) Lid first, body later 4) Under a fan",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_dry_together",
            "expected": 2,
            "hint": "Drying together keeps lid and body shrinking in step."
          }
        ]
      },
      {
        "label": "COMPUTED — Your portfolio needs 6 pieces. Each needs 2 firings. Enter the total firings across the portfolio.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_firing_total",
            "expected": 12,
            "hint": "6 pieces x 2 firings = 12 firings."
          }
        ]
      },
      {
        "label": "Before the glaze firing, the box's foot must be: 1) Glazed thickly 2) Wiped glaze-free so it cannot fuse to the shelf 3) Scored deeply 4) Left dusty",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_foot_clean",
            "expected": 2,
            "hint": "Molten glaze fuses glazed feet to kiln shelves."
          }
        ]
      }
    ]
  }
];
