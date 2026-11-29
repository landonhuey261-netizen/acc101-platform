// art111 — Color & Composition Studio: original studio labs
module.exports = [
  {
    "id": "color-mixing-lab-ii",
    "title": "Color Mixing Lab II",
    "introHtml": "<p><strong>Case — a target color and a limited set of paints.</strong> You must mix a believable muted green, a soft peach, and a cool gray from a small set of tubes. Work the decisions in order: choose the leans, compute the parts, then judge the result — and check every number before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Leans first.</strong> Before you mix anything: decide which warm or cool version of each primary the target needs. Mixing with the wrong leans is how clean colors turn to mud. The first scored row is that lean decision. This lab teaches knowledge only; the app cannot see or grade your paint.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each ratio on paper before entering it. In color mixing, the parts are the recipe.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "LEAN CALL — For the cleanest green, which pair do you choose? 1) Violet-leaning blue + orange-leaning yellow 2) Green-leaning blue + green-leaning yellow 3) Any blue + black 4) Tube green + red",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mix2_lean_call",
            "expected": 2,
            "hint": "Agreeing leans keep red, green's complement, out of the mix."
          }
        ]
      },
      {
        "label": "COMPUTED — You mix a muted green from 5 parts blue, 3 parts yellow, and 2 parts white. Enter the total number of parts.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mix2_total_parts",
            "expected": 10,
            "hint": "5 + 3 + 2 = 10 parts in total."
          }
        ]
      },
      {
        "label": "COMPUTED — In that same mix (5 blue, 3 yellow, 2 white), enter the percentage of the mix that is blue.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mix2_blue_pct",
            "expected": 50,
            "hint": "5 of 10 parts is 50 percent."
          }
        ]
      },
      {
        "label": "COMPUTED — A peach is mixed from 1 part red, 1 part yellow, and 6 parts white. Enter the percentage of the mix that is white.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mix2_peach_white_pct",
            "expected": 75,
            "hint": "6 of 8 parts is 75 percent."
          }
        ]
      },
      {
        "label": "Your bright red needs muting without getting lighter. Your call: 1) Add white 2) Add a speck of green 3) Add more red 4) Add water only",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mix2_mute_red",
            "expected": 2,
            "hint": "A speck of the complement mutes while roughly holding value."
          }
        ]
      },
      {
        "label": "COMPUTED — You need 20 parts of a violet mixed 2 parts red to 3 parts blue. Enter how many parts of blue you need.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mix2_violet_blue",
            "expected": 12,
            "hint": "The ratio has 5 parts total; 20 / 5 = 4 batches; 3 x 4 = 12 parts blue."
          }
        ]
      },
      {
        "label": "A mixture of four tube colors keeps turning dull. The most likely cause is: 1) Too many pigments absorbing light 2) The palette is too clean 3) The paper is white 4) The brush is flat",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mix2_dull_cause",
            "expected": 1,
            "hint": "Each added pigment subtracts more light; many pigments leave a dull remainder."
          }
        ]
      },
      {
        "label": "COMPUTED — A cool gray is mixed from 3 parts blue and 1 part orange. Enter the percentage of the mix that is orange.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mix2_gray_orange_pct",
            "expected": 25,
            "hint": "1 of 4 parts is 25 percent."
          }
        ]
      },
      {
        "label": "To darken a green while keeping it rich, your first move is: 1) Add black 2) Add white 3) Add blue 4) Add red",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mix2_darken_green",
            "expected": 3,
            "hint": "A darker neighbor darkens without deadening the hue."
          }
        ]
      },
      {
        "label": "COMPUTED — You mix 4 parts yellow with 4 parts blue, then stir in 2 parts white. Enter the total number of parts.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mix2_green_total",
            "expected": 10,
            "hint": "4 + 4 + 2 = 10 parts in total."
          }
        ]
      },
      {
        "label": "Which mixing order reaches a target color most reliably? 1) Saturation, value, hue 2) Hue, value, saturation 3) Value only 4) All at once",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mix2_order",
            "expected": 2,
            "hint": "Fix the family first, then lightness, then purity."
          }
        ]
      },
      {
        "label": "COMPUTED — A tint is mixed 1 part blue to 4 parts white. You need 25 parts total. Enter how many parts of blue you need.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mix2_tint_blue",
            "expected": 5,
            "hint": "The ratio has 5 parts; 25 / 5 = 5 batches; 1 x 5 = 5 parts blue."
          }
        ]
      }
    ]
  },
  {
    "id": "value-structure-lab",
    "title": "Value Structure Lab",
    "introHtml": "<p><strong>Case — a scene that must read in light and dark.</strong> You have a gray scale, a scene with a sunlit wall and a shadowed doorway, and a picture that keeps going flat. Work the decisions in order: group the values, separate the families, and check every step number before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Families first.</strong> Before you paint anything: decide which shapes belong to the light family and which to the shadow family. Values placed before families are decided almost always have to be repainted. The first scored row is that family decision. This lab teaches knowledge only; the app cannot see or grade your painting.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each step count on paper before entering it. In value structure, the families are the drawing.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "FAMILY CALL — A white wall in shadow and a gray stone in sun show the same lightness. They belong to: 1) Different families, because their objects differ 2) The same value family, because grouping follows observed lightness 3) No family 4) The highlight family",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "val2_family_call",
            "expected": 2,
            "hint": "Value grouping follows the light, not the object's name."
          }
        ]
      },
      {
        "label": "COMPUTED — Your gray scale has 9 steps numbered 1 (lightest) to 9 (darkest). Enter the number of the middle step.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "val2_mid_step",
            "expected": 5,
            "hint": "On a 1-to-9 scale the middle step is 5."
          }
        ]
      },
      {
        "label": "COMPUTED — On that 9-step scale, how many steps are darker than step 3?",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "val2_darker_count",
            "expected": 6,
            "hint": "Steps 4, 5, 6, 7, 8, and 9 are darker than step 3 — six steps."
          }
        ]
      },
      {
        "label": "COMPUTED — A scene is grouped 60 percent light, 30 percent middle, 10 percent dark. Enter the percentage in the dark family.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "val2_dark_pct",
            "expected": 10,
            "hint": "The stated dark share is 10 percent."
          }
        ]
      },
      {
        "label": "The darkest light-family color must stay: 1) Darker than every shadow 2) Lighter than the lightest shadow-family color 3) Pure white 4) Equal to the core shadow",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "val2_family_rule",
            "expected": 2,
            "hint": "Family separation keeps forms solid."
          }
        ]
      },
      {
        "label": "COMPUTED — On a 9-step scale, a form's lit side is step 3 and its core shadow is step 8. Enter how many steps separate them.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "val2_step_gap",
            "expected": 5,
            "hint": "8 - 3 = 5 steps apart."
          }
        ]
      },
      {
        "label": "A distant ridge painted as dark as foreground trees makes space feel flat. Your call: 1) Add detail to the ridge 2) Lighten the ridge and lower its contrast 3) Saturate the ridge 4) Darken the sky",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "val2_ridge_fix",
            "expected": 2,
            "hint": "Aerial perspective reserves darks and contrast for near shapes."
          }
        ]
      },
      {
        "label": "COMPUTED — You reduce a scene to 3 value families, then expand to 5. Enter how many families you added.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "val2_families_added",
            "expected": 2,
            "hint": "5 - 3 = 2 families added."
          }
        ]
      },
      {
        "label": "Squinting at a scene helps value judgment because it: 1) Adds hue detail 2) Suppresses hue and reveals light-dark families 3) Darkens everything 4) Sharpens edges",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "val2_squint",
            "expected": 2,
            "hint": "Squinting strips hue distraction and shows the value pattern."
          }
        ]
      },
      {
        "label": "COMPUTED — On a 9-step scale, reflected light in a shadow sits at step 7 and the lit midtone at step 4. Enter the step number of the reflected light.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "val2_reflected_step",
            "expected": 7,
            "hint": "The reflected light is given as step 7, safely inside the shadow family."
          }
        ]
      },
      {
        "label": "A gray patch looks lighter on black than on white. This effect is: 1) Aerial perspective 2) Simultaneous contrast 3) Complement dulling 4) A mixing error",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "val2_simultaneous",
            "expected": 2,
            "hint": "Values are judged relative to their surroundings."
          }
        ]
      },
      {
        "label": "COMPUTED — A picture uses value proportions 55 percent light, 35 percent middle, and the rest dark. Enter the dark percentage.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "val2_rest_pct",
            "expected": 10,
            "hint": "100 - 55 - 35 = 10 percent."
          }
        ]
      }
    ]
  },
  {
    "id": "composition-lab",
    "title": "Composition Lab",
    "introHtml": "<p><strong>Case — a harbor scene that must hold the eye.</strong> You have a lighthouse, a curving shoreline, boats, and a wide sky. Work the decisions in order: place the focus, balance the weights, check the edges — and verify every number before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Focus first.</strong> Before you place anything else: decide where the eye should land first. Every later choice — balance, rhythm, crop — serves that landing. The first scored row is that focus decision. This lab teaches knowledge only; the app cannot see or grade your picture.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each placement on paper before entering it. In composition, the eye's tour is the design.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "FOCUS CALL — To make the lighthouse the focal point, you stack at its position: 1) The softest edges and weakest contrast 2) The strongest value contrast, sharpest edge, and warmest accent 3) The largest empty area 4) The most repeated pattern",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "comp_focus_call",
            "expected": 2,
            "hint": "Stacked contrasts draw and hold the eye."
          }
        ]
      },
      {
        "label": "COMPUTED — A rule-of-thirds grid has 2 vertical and 2 horizontal lines. Enter the number of intersection points.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "comp_thirds_points",
            "expected": 4,
            "hint": "2 x 2 lines cross at 4 intersections."
          }
        ]
      },
      {
        "label": "The curving shoreline leading to the lighthouse functions as: 1) A tangency 2) A leading line 3) A value family 4) A harmony",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "comp_shore_line",
            "expected": 2,
            "hint": "Curved lines guide the eye gracefully to the focus."
          }
        ]
      },
      {
        "label": "COMPUTED — A picture is 12 inches wide. The focal lighthouse sits on the right thirds line. Enter its distance in inches from the left edge.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "comp_thirds_inches",
            "expected": 8,
            "hint": "The right thirds line sits at two-thirds of 12 inches: 8 inches."
          }
        ]
      },
      {
        "label": "A bright red boat in the far corner keeps stealing attention. Your call: 1) Brighten it more 2) Mute it and merge its values into its surroundings 3) Move the lighthouse to the corner 4) Add detail to it",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "comp_corner_fix",
            "expected": 2,
            "hint": "Subordinating competitors restores the focal hierarchy."
          }
        ]
      },
      {
        "label": "COMPUTED — Three boats repeat across the harbor with spacing that shrinks toward the horizon. Enter the number of boats in this rhythm.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "comp_boat_count",
            "expected": 3,
            "hint": "The rhythm is built from three boats."
          }
        ]
      },
      {
        "label": "A large pale sky balances the small dark lighthouse because: 1) Skies always balance lighthouses 2) Area and intensity trade as different kinds of weight 3) Pale colors weigh nothing 4) Dark shapes always win",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "comp_balance",
            "expected": 2,
            "hint": "Balance compares unlike weights: area against intensity."
          }
        ]
      },
      {
        "label": "COMPUTED — The horizon sits on the upper thirds line of a picture 9 inches tall. Enter the height in inches of the land-and-water area below it.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "comp_horizon_inches",
            "expected": 6,
            "hint": "The upper thirds line is 3 inches from the top; 9 - 3 = 6 inches below it."
          }
        ]
      },
      {
        "label": "A mast nearly touches the top edge, creating an awkward snag for the eye. This problem is: 1) A leading line 2) A tangency 3) A color echo 4) Radial balance",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "comp_tangency",
            "expected": 2,
            "hint": "Near-touches between shapes and edges are tangencies."
          }
        ]
      },
      {
        "label": "Cutting the nearest boat with the frame's edge creates: 1) A closed composition 2) An open composition implying closeness 3) A value family 4) A harmony",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "comp_open",
            "expected": 2,
            "hint": "Cropped shapes imply a world continuing beyond the frame."
          }
        ]
      },
      {
        "label": "COMPUTED — Your design uses temperature proportions of 70 percent cool and 30 percent warm. Enter the warm percentage.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "comp_warm_pct",
            "expected": 30,
            "hint": "The stated warm share is 30 percent."
          }
        ]
      },
      {
        "label": "To check whether the eye stays inside the picture, the most useful test is: 1) Adding detail 2) Mirror-flipping the picture and tracing the eye's tour 3) Buying a frame 4) Darkening the sky",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "comp_eye_test",
            "expected": 2,
            "hint": "Fresh orientation reveals leaks and accidental pointers."
          }
        ]
      }
    ]
  }
];
