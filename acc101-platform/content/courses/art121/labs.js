// art121 — Painting Landscapes: original studio labs
module.exports = [
  {
    "id": "landscape-value-lab",
    "title": "Landscape Value Lab",
    "introHtml": "<p><strong>Case — a bright field, a dark tree, and a pale ridge.</strong> Your landscape study keeps flattening because every shape sits at the same lightness. Work the value decisions in order: name the light, assign the families, step the planes, and check every number before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Light first.</strong> Before you assign any value: decide where the sun sits. Every light family and shadow family in the scene follows from that one decision, and values assigned before the light is fixed almost always have to be repainted. The first scored row is that light decision. This lab teaches knowledge and decision-making only; the app cannot see or grade your painting.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each call on paper before entering it. In landscape painting, the values are the depth.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "LIGHT CALL — The sun sits at the upper left. A tree's cast shadow on the field stretches toward: 1) The upper left 2) The lower right, away from the light 3) Straight up 4) It has no direction",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lv_light_call",
            "expected": 2,
            "hint": "Cast shadows fall opposite the light source."
          }
        ]
      },
      {
        "label": "COMPUTED — On a value scale numbered 1 (lightest) to 10 (darkest), a sunlit field is value 4 and a tree shadow is value 8. Enter how many steps darker the shadow is.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lv_step_gap",
            "expected": 4,
            "hint": "8 minus 4 equals 4 steps."
          }
        ]
      },
      {
        "label": "Which group belongs to the shadow family in a sunlit landscape? 1) Sky highlights and sunlit grass 2) Tree undersides and cast shadows 3) Cloud tops 4) Sunlit roof planes",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lv_shadow_family",
            "expected": 2,
            "hint": "Undersides and cast shadows sit in the shadow family."
          }
        ]
      },
      {
        "label": "COMPUTED — A five-step value plan uses steps 1 to 5. Enter the middle step.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lv_mid_step",
            "expected": 3,
            "hint": "The middle of steps 1 to 5 is step 3."
          }
        ]
      },
      {
        "label": "Squinting at a landscape helps because it: 1) Adds detail 2) Reveals big light and dark value families 3) Changes the sun 4) Sharpens edges",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lv_squint",
            "expected": 2,
            "hint": "Squinting blurs detail and shows value families."
          }
        ]
      },
      {
        "label": "COMPUTED — Plane darks step from foreground 8 to middle ground 6 to background 4. Enter the background plane's darkest value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lv_bg_dark",
            "expected": 4,
            "hint": "The stated staircase gives the background a darkest value of 4."
          }
        ]
      },
      {
        "label": "A shadow shape painted as light as the sunlit shapes will: 1) Deepen the scene 2) Merge the value families and flatten forms 3) Add color 4) Sharpen edges",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lv_merge",
            "expected": 2,
            "hint": "Merged families destroy form and depth."
          }
        ]
      },
      {
        "label": "COMPUTED — On a 1-to-10 scale, how many steps are darker than step 6?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lv_darker_count",
            "expected": 4,
            "hint": "Steps 7, 8, 9, and 10 are darker — four steps."
          }
        ]
      },
      {
        "label": "The painting's darkest dark should normally sit in the: 1) Far ridge 2) Foreground 3) Sky 4) Horizon band",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lv_darkest_place",
            "expected": 2,
            "hint": "Near forms show full contrast; distance compresses values."
          }
        ]
      },
      {
        "label": "COMPUTED — A thumbnail uses light, mid, and dark tones. Enter how many tones it uses.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lv_tone_count",
            "expected": 3,
            "hint": "Light, mid, and dark make three tones."
          }
        ]
      },
      {
        "label": "A value-first landscape study should be painted: 1) Details first 2) Big value shapes first, details last 3) Foreground tree first 4) Sky last",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lv_order",
            "expected": 2,
            "hint": "Big shapes and values precede detail in every landscape."
          }
        ]
      },
      {
        "label": "COMPUTED — Foreground shadows reach value 9 and background shadows reach value 5. Enter the difference between them.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lv_plane_gap",
            "expected": 4,
            "hint": "9 minus 5 equals 4 steps of separation."
          }
        ]
      }
    ]
  },
  {
    "id": "atmospheric-perspective-lab",
    "title": "Atmospheric Perspective Lab",
    "introHtml": "<p><strong>Case — three ridges that refuse to recede.</strong> Your hills sit on top of each other like stacked cards. Work the distance decisions in order: step the values, cool the temperatures, soften the edges, and compute every step before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Planes first.</strong> Before you mix any color: divide the scene into foreground, middle ground, and background planes. Atmospheric perspective is applied plane by plane, and color mixed before the planes exist has nowhere to step. The first scored row is that plane decision. This lab teaches knowledge and decision-making only; the app cannot see or grade your painting.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each number on paper before entering it. In atmospheric perspective, the steps are the miles.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "PLANE CALL — A scene holds a near field, a main hill, and a far ridge. Enter how many land planes the scene has.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ap_plane_count",
            "expected": 3,
            "hint": "Foreground, middle ground, and background make three planes."
          }
        ]
      },
      {
        "label": "COMPUTED — Each farther plane lightens by 2 value steps. The foreground's darkest value is 8. Enter the middle ground's darkest value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ap_mid_value",
            "expected": 6,
            "hint": "8 minus 2 equals 6."
          }
        ]
      },
      {
        "label": "COMPUTED — Continuing the same 2-step lightening, enter the background plane's darkest value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ap_bg_value",
            "expected": 4,
            "hint": "6 minus 2 equals 4."
          }
        ]
      },
      {
        "label": "Distant hills look paler and bluer mainly because: 1) Hills change color 2) Air scatters light between viewer and hill 3) Blue paint is cheaper 4) The sun stops shining there",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ap_air_cause",
            "expected": 2,
            "hint": "Air veils distant forms in pale blue light."
          }
        ]
      },
      {
        "label": "COMPUTED — A far ridge sits at value 4 against a horizon sky at value 3. Enter how many steps darker the ridge is than the sky.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ap_ridge_sky_gap",
            "expected": 1,
            "hint": "4 minus 3 equals 1 step — close in value, as distant ridges should be."
          }
        ]
      },
      {
        "label": "To push a hill farther back, make it: 1) Darker and warmer 2) Paler, cooler, softer, and simpler 3) Larger 4) Black-outlined",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ap_push_back",
            "expected": 2,
            "hint": "Pale, cool, soft, simple shapes recede."
          }
        ]
      },
      {
        "label": "COMPUTED — Contrast compresses with distance: foreground spans values 2 to 9, background spans 3 to 5. Enter the background's contrast span (darkest minus lightest).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ap_bg_contrast",
            "expected": 2,
            "hint": "5 minus 3 equals a span of 2 steps."
          }
        ]
      },
      {
        "label": "COMPUTED — Using the same spans, enter the foreground's contrast span.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ap_fg_contrast",
            "expected": 7,
            "hint": "9 minus 2 equals a span of 7 steps."
          }
        ]
      },
      {
        "label": "Detail belongs mostly in the: 1) Background 2) Foreground 3) Sky 4) Every plane equally",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ap_detail_place",
            "expected": 2,
            "hint": "Detail signals closeness, so it belongs near the viewer."
          }
        ]
      },
      {
        "label": "COMPUTED — Four ridges step lighter by 1 value each from the nearest at value 7. Enter the farthest ridge's value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ap_ridge_fourth",
            "expected": 4,
            "hint": "7, 6, 5, 4 — the fourth ridge sits at value 4."
          }
        ]
      },
      {
        "label": "A pale blue glaze over a dry background will: 1) Bring it forward 2) Push it farther back 3) Make it opaque 4) Erase its shapes",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ap_glaze",
            "expected": 2,
            "hint": "Transparent pale blue mimics air and adds distance."
          }
        ]
      },
      {
        "label": "COMPUTED — A mist study uses 5 ridges stepping from value 8 at the front by 1 step each. Enter the middle (third) ridge's value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ap_mist_mid",
            "expected": 6,
            "hint": "8, 7, 6 — the third ridge sits at value 6."
          }
        ]
      }
    ]
  },
  {
    "id": "landscape-plan-lab",
    "title": "Landscape Plan Lab",
    "introHtml": "<p><strong>Case — a barn, a path, and a blank page.</strong> You must plan a landscape that leads the eye from a foreground path to a focal barn under a wide sky. Work the composition decisions in order: horizon, focal point, eye path, then the painting order — and check every number before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Thumbnail first.</strong> Before you paint anything: make a three-tone thumbnail. Horizon, focal point, and eye path are decided in the thumbnail, and composition errors painted at full size cost hours to repair. The first scored row is that planning decision. This lab teaches knowledge and decision-making only; the app cannot see or grade your painting.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each call on paper before entering it. In composition, the plan is the painting's spine.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "PLAN CALL — Before painting a landscape, the sound first step is: 1) Paint foreground details 2) Make a three-tone thumbnail deciding horizon, focal point, and eye path 3) Choose a frame 4) Sign the corner",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lp_plan_first",
            "expected": 2,
            "hint": "Thumbnails test arrangement cheaply before paint is committed."
          }
        ]
      },
      {
        "label": "COMPUTED — A rule-of-thirds grid uses 2 vertical and 2 horizontal lines. Enter the number of intersection points.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lp_thirds_points",
            "expected": 4,
            "hint": "2 vertical times 2 horizontal lines cross at 4 points."
          }
        ]
      },
      {
        "label": "A low horizon in a landscape emphasizes: 1) The land 2) The sky 3) Neither 4) The frame",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lp_low_horizon",
            "expected": 2,
            "hint": "A low horizon gives the sky about two-thirds of the picture."
          }
        ]
      },
      {
        "label": "COMPUTED — A picture is divided into thirds. The sky takes 2 of the 3 parts. Enter how many parts the land takes.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lp_land_parts",
            "expected": 1,
            "hint": "3 minus 2 leaves 1 part for the land."
          }
        ]
      },
      {
        "label": "The focal point should hold: 1) The least contrast 2) The strongest contrast and sharpest edges 3) The palest colors 4) No detail",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lp_focal_contrast",
            "expected": 2,
            "hint": "Contrast draws and holds the eye at the focus."
          }
        ]
      },
      {
        "label": "COMPUTED — A plan uses 3 thumbnails and tests 2 horizon positions in each. Enter the total horizon tests.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lp_horizon_tests",
            "expected": 6,
            "hint": "3 thumbnails times 2 positions equals 6 tests."
          }
        ]
      },
      {
        "label": "An eye path should: 1) Exit the frame 2) Enter, travel, and arrive at the focal point 3) Avoid the subject 4) Stay invisible",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lp_eye_path",
            "expected": 2,
            "hint": "Eye paths deliver the viewer to the focus."
          }
        ]
      },
      {
        "label": "COMPUTED — A painting order lists sky, far ridge, middle hill, foreground field, and final details. Enter how many stages the order has.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lp_stage_count",
            "expected": 5,
            "hint": "The listed order contains five stages."
          }
        ]
      },
      {
        "label": "A foreground frame fails when it: 1) Sits at an edge 2) Blocks or competes with the focal point 3) Is dark 4) Overlaps the middle ground",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lp_frame_fail",
            "expected": 2,
            "hint": "Frames must serve the subject, not rival it."
          }
        ]
      },
      {
        "label": "COMPUTED — Composition critique checks light, values, and composition before details. Enter how many checks come before details.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lp_check_count",
            "expected": 3,
            "hint": "Light, values, and composition make three checks."
          }
        ]
      },
      {
        "label": "Rest areas in a landscape composition: 1) Waste space 2) Strengthen focal contrast with quiet simplicity 3) Need detail 4) Belong only in skies",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lp_rest_area",
            "expected": 2,
            "hint": "Quiet areas make focal contrast stronger by comparison."
          }
        ]
      },
      {
        "label": "COMPUTED — A portfolio holds 8 pieces: 3 landscapes with water, 3 with buildings, and the rest with mountains only. Enter how many mountain-only pieces there are.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "lp_portfolio_count",
            "expected": 2,
            "hint": "8 minus 3 minus 3 leaves 2 pieces."
          }
        ]
      }
    ]
  }
];
