// art112 — Watercolor Painting: original studio labs
module.exports = [
  {
    "id": "wash-lab",
    "title": "Wash Lab",
    "introHtml": "<p><strong>Case — a sky rectangle that must dry smooth.</strong> You have taped a rectangle, mixed your blue, and tilted the board. Work the decisions in order: mix enough paint, keep the bead alive, grade the fade, and diagnose faults before they happen — and check every call before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Mix first.</strong> Before the brush touches paper: mix more paint than the wash needs. A wash that stops for reloading dries with a hard line, and no later step removes it cleanly. The first scored row is that preparation decision. This lab teaches knowledge and decision-making only; the app cannot see or grade your painting.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each call on paper before entering it. In wash painting, the bead is the lifeline.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "PREP CALL — Before starting a flat wash, the most important preparation is: 1) Choosing the frame 2) Mixing more paint than the wash needs 3) Signing the corner 4) Wetting the tape",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "wash_prep",
            "expected": 2,
            "hint": "Running out mid-wash dries the bead into a hard line — mix plenty first."
          }
        ]
      },
      {
        "label": "COMPUTED — A wash is painted in bands. Each band overlaps the last by half the brush width. Enter how many bands it takes to cover a shape 6 brush-widths tall if the first band covers 1 full width and each later band adds half a width of new coverage. (First band 1, then add 0.5 each time until you reach 6.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "wash_bands",
            "expected": 11,
            "hint": "1 + 0.5 x 10 = 6, so 1 first band plus 10 more equals 11 bands."
          }
        ]
      },
      {
        "label": "The bead in a flat wash is: 1) A dried ridge to avoid 2) The wet ridge at each band's lower edge that merges the next band 3) A type of brush 4) The tape edge",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "wash_bead",
            "expected": 2,
            "hint": "The bead flows into the next stroke so bands merge without lines."
          }
        ]
      },
      {
        "label": "A graded wash fades smoothly when you: 1) Add white paint each band 2) Dilute the mix a little with each band 3) Use a drier brush each band 4) Paint stripes",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "wash_grade",
            "expected": 2,
            "hint": "Gradual dilution band by band makes the continuous fade."
          }
        ]
      },
      {
        "label": "COMPUTED — A graded wash starts at value step 8 (dark) and lightens by 1 step every 2 bands. After 6 bands, enter the value step.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "wash_grade_step",
            "expected": 5,
            "hint": "6 bands lighten by 3 steps: 8 - 3 = 5."
          }
        ]
      },
      {
        "label": "Streaks in a dried flat wash most likely mean: 1) The color was blue 2) The bead dried between bands 3) The board was tilted 4) Too much paint was mixed",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "wash_streaks",
            "expected": 2,
            "hint": "A dried bead or dry brush leaves stripes where bands failed to merge."
          }
        ]
      },
      {
        "label": "A bloom in a wash forms when: 1) Paper is fully dry 2) Wetter paint flows into a wash that has begun to dry 3) The brush is large 4) Tape is used",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "wash_bloom",
            "expected": 2,
            "hint": "Incoming water pushes pigment into the drying wash, leaving a cauliflower edge."
          }
        ]
      },
      {
        "label": "COMPUTED — Your wash rectangle is 10 cm tall. You paint bands 2 cm tall with 1 cm overlap between bands. The first band covers 2 cm and each later band adds 1 cm. Enter the number of bands needed to cover 10 cm.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "wash_bands_cm",
            "expected": 9,
            "hint": "2 + 1 x 8 = 10, so 1 first band plus 8 more equals 9 bands."
          }
        ]
      },
      {
        "label": "Board tilt helps a wash mainly by: 1) Brightening color 2) Letting gravity form the bead 3) Drying paper evenly 4) Holding tape down",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "wash_tilt",
            "expected": 2,
            "hint": "Tilt gathers paint at each band's lower edge for seamless merging."
          }
        ]
      },
      {
        "label": "The final bead at the bottom of a wash should be: 1) Left to dry into a line 2) Lifted with a blotted brush 3) Painted over dark 4) Blown dry",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "wash_final_bead",
            "expected": 2,
            "hint": "Lifting the last bead prevents a dark line at the wash's bottom edge."
          }
        ]
      },
      {
        "label": "A variegated wash stays bright when you: 1) Stir colors on paper 2) Lay each color once and let water blend them 3) Add black 4) Repaint while damp",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "wash_variegated",
            "expected": 2,
            "hint": "Single lays preserve clean color; stirring neutralizes it."
          }
        ]
      },
      {
        "label": "COMPUTED — A wash needs about 30 ml of mixed paint. You mix 45 ml to be safe. Enter how many extra milliliters you mixed.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "wash_extra_ml",
            "expected": 15,
            "hint": "45 - 30 = 15 ml extra."
          }
        ]
      }
    ]
  },
  {
    "id": "water-ratio-lab",
    "title": "Water Ratio Lab",
    "introHtml": "<p><strong>Case — one blue, four values.</strong> Your sky needs a pale horizon, a mid blue, and a deep top, all from the same color. Work the ratios in order: name the consistency, compute the parts, then judge the dried result — and check every number before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Ratio first.</strong> Before you paint anything: decide the water-to-paint ratio. Value, flow, and edges all follow from that one decision, and paint laid at the wrong ratio cannot be argued into the right value. The first scored row is that ratio decision. This lab teaches knowledge only; the app cannot see or grade your painting.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each ratio on paper before entering it. In watercolor, the parts are the recipe.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "RATIO CALL — A pale, flowing first wash needs which consistency? 1) Cream 2) Tea 3) Butter 4) Dry brush",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ratio_tea",
            "expected": 2,
            "hint": "Tea consistency — mostly water — gives pale flowing washes."
          }
        ]
      },
      {
        "label": "COMPUTED — A tea mix is 9 parts water to 1 part paint. Enter the total number of parts.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ratio_tea_total",
            "expected": 10,
            "hint": "9 + 1 = 10 parts in total."
          }
        ]
      },
      {
        "label": "COMPUTED — In that tea mix (9 parts water, 1 part paint), enter the percentage of the mix that is water.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ratio_tea_pct",
            "expected": 90,
            "hint": "9 of 10 parts is 90 percent water."
          }
        ]
      },
      {
        "label": "COMPUTED — A milk mix is 1 part water to 1 part paint. Enter the percentage of the mix that is paint.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ratio_milk_pct",
            "expected": 50,
            "hint": "1 of 2 parts is 50 percent paint."
          }
        ]
      },
      {
        "label": "COMPUTED — A cream mix is 3 parts paint to 7 parts water in a 10-part mix. Enter the percentage of the mix that is paint.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ratio_cream_pct",
            "expected": 30,
            "hint": "3 of 10 parts is 30 percent paint."
          }
        ]
      },
      {
        "label": "To make a mix darker without changing its hue family, you: 1) Add white paint 2) Increase the paint proportion 3) Add more water 4) Use a bigger brush",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ratio_darker",
            "expected": 2,
            "hint": "More paint relative to water deepens value."
          }
        ]
      },
      {
        "label": "COMPUTED — You need 20 parts of a mix that is 1 part paint to 3 parts water. Enter how many parts of paint you need.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ratio_paint_parts",
            "expected": 5,
            "hint": "Paint is 1 of 4 parts, so 20 / 4 = 5 parts paint."
          }
        ]
      },
      {
        "label": "COMPUTED — In that same 20-part mix (1 part paint to 3 parts water), enter how many parts of water you need.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ratio_water_parts",
            "expected": 15,
            "hint": "Water is 3 of 4 parts, so 20 x 3/4 = 15 parts water."
          }
        ]
      },
      {
        "label": "A brush that drips paint before touching paper has: 1) Too little water 2) Too much water for controlled work 3) The perfect load 4) No paint",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ratio_drip",
            "expected": 2,
            "hint": "A dripping brush floods strokes; blot it to a juicy, non-dripping load."
          }
        ]
      },
      {
        "label": "COMPUTED — A value strip has 5 steps. Step 1 is 90 percent water and each later step uses 15 percent less water. Enter the water percentage of step 3.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ratio_step3",
            "expected": 60,
            "hint": "Step 1: 90, step 2: 75, step 3: 60 percent water."
          }
        ]
      },
      {
        "label": "Wet paper dilutes a mix, so wet-on-wet mixes should be: 1) Weaker than the target 2) Stronger than the target 3) Mixed with white 4) Exactly the target strength",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ratio_wet_strength",
            "expected": 2,
            "hint": "Paper water thins the mix further, so start stronger to land on target."
          }
        ]
      },
      {
        "label": "COMPUTED — You mix 2 parts paint with 8 parts water, then add 2 more parts paint. Enter the total parts in the final mix.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "ratio_final_total",
            "expected": 12,
            "hint": "2 + 8 + 2 = 12 parts in total."
          }
        ]
      }
    ]
  },
  {
    "id": "watercolor-planning-lab",
    "title": "Watercolor Planning Lab",
    "introHtml": "<p><strong>Case — a small landscape, planned before paint.</strong> Sky, distant trees, a field, one near tree, and water in front. Work the plan in order: save the whites, order the layers, place the values, and only then paint — and check every call before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Whites first.</strong> Before any wash: decide which whites you will save and how. Paper white cannot be restored once covered, so the saving plan comes before the first stroke. The first scored row is that whites decision. This lab teaches knowledge and planning only; the app cannot see or grade your painting.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each call on paper before entering it. In watercolor, the plan is half the painting.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "WHITES CALL — Small sharp sparkles on the water should be saved by: 1) Painting around each one 2) Masking fluid applied before the wash 3) White paint at the end 4) Scrubbing after drying",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_whites",
            "expected": 2,
            "hint": "Masking protects tiny sharp whites through a one-pass wash."
          }
        ]
      },
      {
        "label": "COMPUTED — Your layer plan has 5 layers: sky, distant trees, field, near tree, shadows. Each layer needs 10 minutes of drying before the next. Enter the total drying minutes between the first layer's start and the last layer's start.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_drying",
            "expected": 40,
            "hint": "4 gaps between 5 layers x 10 minutes = 40 minutes."
          }
        ]
      },
      {
        "label": "The correct painting order for the landscape is: 1) Near tree, field, sky 2) Sky, distant trees, field, near tree, shadows 3) Shadows, sky, field 4) All layers at once",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_order",
            "expected": 2,
            "hint": "Back-to-front order lets each nearer layer be darker and sharper."
          }
        ]
      },
      {
        "label": "Distant trees in the plan should be: 1) Darkest and sharpest 2) Paler, cooler, and softer than the near tree 3) The same value as the near tree 4) Painted last",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_distance",
            "expected": 2,
            "hint": "Atmospheric perspective fades distance toward pale, cool softness."
          }
        ]
      },
      {
        "label": "COMPUTED — A value plan uses steps 1 (lightest) to 10 (darkest). The sky top is step 6 and the horizon is step 2. Enter how many steps lighter the horizon is.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_sky_steps",
            "expected": 4,
            "hint": "6 - 2 = 4 steps lighter."
          }
        ]
      },
      {
        "label": "The near tree's shadow should fall: 1) Toward the light 2) Away from the light, matching every other shadow 3) Straight up 4) In any direction",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_shadow_dir",
            "expected": 2,
            "hint": "All cast shadows agree on one light direction, falling away from it."
          }
        ]
      },
      {
        "label": "COMPUTED — The near tree is step 9, the field is step 5, and distant trees are step 3. Enter the darkest step of the three.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_darkest",
            "expected": 9,
            "hint": "Of steps 9, 5, and 3, the darkest is 9."
          }
        ]
      },
      {
        "label": "Water in the foreground should be painted with: 1) Vertical strokes 2) Horizontal strokes and horizontal reflection marks 3) Circular strokes 4) No marks at all",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_water",
            "expected": 2,
            "hint": "Horizontal marks make water lie flat and reflective."
          }
        ]
      },
      {
        "label": "COMPUTED — Your painting is 20 cm wide. The near tree should sit on a rule-of-thirds line. Enter how many centimeters from the left edge the first thirds line falls, rounded to the nearest whole centimeter.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_thirds",
            "expected": 7,
            "hint": "20 / 3 is about 6.7, which rounds to 7 cm."
          }
        ]
      },
      {
        "label": "If the dried field looks too pale, the planned fix is: 1) Scrub it 2) Glaze a transparent layer over it 3) Add white paint 4) Repaint while damp",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_glaze_fix",
            "expected": 2,
            "hint": "Glazing deepens dry color while preserving luminosity."
          }
        ]
      },
      {
        "label": "The final dark accents belong: 1) In the first wash 2) At the end, judged against the completed values 3) Before sketching 4) In the sky only",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_final_darks",
            "expected": 2,
            "hint": "Accents placed last complete the value range without overshooting."
          }
        ]
      },
      {
        "label": "COMPUTED — You plan 4 painting sessions of 45 minutes each. Enter the total planned minutes.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_sessions",
            "expected": 180,
            "hint": "4 x 45 = 180 minutes."
          }
        ]
      }
    ]
  }
];
