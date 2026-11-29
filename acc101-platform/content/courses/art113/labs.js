// art113 — Acrylic Painting: original studio labs
module.exports = [
  {
    "id": "acrylic-mixing-lab",
    "title": "Acrylic Mixing Lab",
    "introHtml": "<p><strong>Case — five tubes and three target colors.</strong> You have red, yellow, blue, black, and white, and a painting that needs a believable green, a soft sky blue, and a quiet shadow gray. Work the mixes in order: name the family, compute the ratios, then judge the dried result — and check every number before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Families first.</strong> Before you mix anything: name what kind of color you are making. A secondary, a tint, and a muted neutral are built three different ways, and mixing before you know which one you need is how paint turns to mud. The first scored row is that family decision. This lab teaches knowledge and decision-making only; the app cannot see or grade your paint.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each ratio on paper before entering it. In mixing, the parts are the recipe.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "FAMILY CALL — A sky blue made by adding white to blue is which kind of color? 1) Secondary 2) Tint 3) Shade 4) Complement",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mix_family",
            "expected": 2,
            "hint": "Color + white = tint."
          }
        ]
      },
      {
        "label": "COMPUTED — You mix a green from 1 part blue and 3 parts yellow. Enter the total number of parts.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mix_green_total",
            "expected": 4,
            "hint": "1 + 3 = 4 parts."
          }
        ]
      },
      {
        "label": "COMPUTED — In that green (1 part blue, 3 parts yellow), enter the percentage of the mix that is yellow.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mix_green_yellow_pct",
            "expected": 75,
            "hint": "3 of 4 parts is 75 percent."
          }
        ]
      },
      {
        "label": "Your bright green must become a quiet, natural green without changing its lightness much. Your call: 1) Add white 2) Add a speck of red, its complement 3) Add black 4) Add water",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mix_mute_green",
            "expected": 2,
            "hint": "A touch of complement dulls brightness while roughly holding value."
          }
        ]
      },
      {
        "label": "COMPUTED — A sky blue is mixed 4 parts white to 1 part blue. Enter the percentage of the mix that is white.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mix_sky_white_pct",
            "expected": 80,
            "hint": "4 of 5 parts is 80 percent."
          }
        ]
      },
      {
        "label": "Your wet sky mix matches the reference exactly. Because acrylic dries darker, your call is to: 1) Use it as-is 2) Remix it a touch lighter and check a dried swatch 3) Add black 4) Thin it with water",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mix_drying_shift",
            "expected": 2,
            "hint": "Acrylic dries darker — mix light and judge dry."
          }
        ]
      },
      {
        "label": "COMPUTED — You need 10 parts of a violet mixed 1 part red to 1 part blue. Enter how many parts of blue you need.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mix_violet_blue",
            "expected": 5,
            "hint": "Half of 10 parts is 5."
          }
        ]
      },
      {
        "label": "COMPUTED — A shadow gray is mixed from 2 parts blue and 2 parts orange, then 4 parts white are stirred in. Enter the total number of parts.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mix_gray_total",
            "expected": 8,
            "hint": "2 + 2 + 4 = 8 parts."
          }
        ]
      },
      {
        "label": "Your wash dried chalky and powdery. The most likely cause: 1) Too much gel medium 2) Too much water spread the binder too thin 3) Too much pigment 4) The canvas was primed",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mix_chalky",
            "expected": 2,
            "hint": "Past roughly half water, the binder cannot hold pigment."
          }
        ]
      },
      {
        "label": "COMPUTED — A value string has 5 steps. You mix step 1 (lightest) with 4 parts white and 1 part color. Enter the percentage of step 1 that is white.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mix_step1_white",
            "expected": 80,
            "hint": "4 of 5 parts is 80 percent."
          }
        ]
      },
      {
        "label": "To keep a mixed color usable for the whole session, the best low-cost call is: 1) Squeeze out a huge puddle 2) Use a stay-wet palette and small amounts 3) Add oil to the paint 4) Leave the palette uncovered near a fan",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mix_stay_wet",
            "expected": 2,
            "hint": "A stay-wet palette keeps paint workable for hours."
          }
        ]
      },
      {
        "label": "COMPUTED — You mix an orange from 3 parts red and 1 part yellow, then add 4 parts white for a tint. Enter the percentage of the final mix that is red.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "mix_orange_red_pct",
            "expected": 38,
            "hint": "3 of 8 parts is 37.5 percent, entered as 38."
          }
        ]
      }
    ]
  },
  {
    "id": "layer-order-lab",
    "title": "Layer Order Lab",
    "introHtml": "<p><strong>Case — a landscape that must be built in the right order.</strong> Sky, distant hills, a lake, foreground rocks, and one sunlit tree: every layer depends on the ones beneath it. Work the decisions in order: ground, drawing, block-in, glazes, texture, accents — and check every call before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Structure first.</strong> Before any detail: the ground, drawing, and block-in must exist and pass their checks. Detail painted on an unchecked structure has to be redone. The first scored row is that order decision. This lab teaches knowledge and decision-making only; the app cannot see or grade your painting.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each call on paper before entering it. In layering, order is everything.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "ORDER CALL — Which step comes first on a fresh canvas? 1) Final highlights 2) Toned ground and light drawing 3) Varnish 4) Sgraffito details",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "layer_first",
            "expected": 2,
            "hint": "Ground and drawing set up everything that follows."
          }
        ]
      },
      {
        "label": "COMPUTED — Your plan lists these stages: ground, drawing, block-in, refinement, accents. Enter the stage number (1-5) at which final highlights belong.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "layer_highlight_stage",
            "expected": 5,
            "hint": "Highlights are accents — the final stage."
          }
        ]
      },
      {
        "label": "The sky must blend smoothly. Your call: 1) Blend it after it dries 2) Blend band by band while wet, top to bottom 3) Paint it last over the hills 4) Use impasto for the gradient",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "layer_sky_blend",
            "expected": 2,
            "hint": "Wet-into-wet blending happens in small wet sections."
          }
        ]
      },
      {
        "label": "Distant hills must sit behind the lake and foreground. They are painted: 1) After the foreground 2) Before nearer shapes, pale and soft 3) With the thickest impasto 4) In pure black",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "layer_hills_order",
            "expected": 2,
            "hint": "Back-to-front: distant shapes first, pale and soft."
          }
        ]
      },
      {
        "label": "COMPUTED — A painting plan has 4 land layers: far hills, middle ground, near shore, foreground rocks. Enter how many layers are painted before the foreground rocks.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "layer_before_rocks",
            "expected": 3,
            "hint": "Far hills, middle ground, and near shore come first — 3 layers."
          }
        ]
      },
      {
        "label": "A shadow on the tree looks flat after the block-in dries. Your call: 1) Scrub it with water 2) Glaze a transparent dark over it 3) Paint it pure white 4) Sand it off",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "layer_glaze_shadow",
            "expected": 2,
            "hint": "Glazes deepen dry passages while preserving detail."
          }
        ]
      },
      {
        "label": "You want to glaze, but the layer beneath is still tacky. Your call: 1) Glaze anyway, quickly 2) Wait until it is fully dry 3) Add more water to the glaze 4) Use a stiffer brush",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "layer_wait_dry",
            "expected": 2,
            "hint": "Glazing over tacky paint causes lifting and mud."
          }
        ]
      },
      {
        "label": "COMPUTED — Your glaze test strip has 3 undercolors (yellow, red, white) and you glaze blue over half of each. Enter how many glazed test patches you can compare.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "layer_glaze_patches",
            "expected": 3,
            "hint": "One glazed patch per undercolor — 3 patches."
          }
        ]
      },
      {
        "label": "Foreground rocks need to catch real light. Your call: 1) Thin wash 2) Impasto with gel medium 3) Pale glaze 4) Smooth scumble only",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "layer_rocks_impasto",
            "expected": 2,
            "hint": "Raised paint catches real light and shadow."
          }
        ]
      },
      {
        "label": "Grass lines must show light against dark earth. Your call: 1) Paint light lines over dry dark with a liner 2) Scratch sgraffito lines into wet dark over a light underlayer 3) Glaze the whole area blue 4) Spatter black",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "layer_sgraffito",
            "expected": 2,
            "hint": "Sgraffito reveals the light undercolor as lines."
          }
        ]
      },
      {
        "label": "COMPUTED — A ridge of impasto needs 2 days to cure enough for the next stage, and your plan allows 1 day per stage. Enter how many extra days the impasto stage needs beyond the plan.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "layer_impasto_days",
            "expected": 1,
            "hint": "2 days needed minus 1 planned day equals 1 extra day."
          }
        ]
      },
      {
        "label": "The painting is complete and cured. The final protective step is: 1) Another block-in 2) Thin varnish coats per the label 3) A wet wash 4) Sgraffito over the whole surface",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "layer_varnish_last",
            "expected": 2,
            "hint": "Varnish goes over cured work as the final step."
          }
        ]
      }
    ]
  },
  {
    "id": "painting-plan-lab",
    "title": "Painting Plan Lab",
    "introHtml": "<p><strong>Case — one finished painting, planned end to end.</strong> You have a reference photo of a harbor at sunset: sky, water, boats, and a lighthouse. Work the plan in order: thumbnail, focal point, values, mixes, stages, critique — and check every number before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Intention first.</strong> Before paint touches the surface: decide the focal point and the value pattern. Every later decision — mixes, edges, texture, accents — serves that intention. The first scored row is that focal decision. This lab teaches knowledge and decision-making only; the app cannot see or grade your painting.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each number on paper before entering it. In planning, the thumbnail is the contract.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "FOCAL CALL — In your harbor thumbnail, the lighthouse sits dead center and the scene feels static. Your call: 1) Paint it anyway 2) Re-thumbnail with the lighthouse off-center on a thirds intersection 3) Add more boats 4) Make the canvas bigger",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_focal",
            "expected": 2,
            "hint": "Off-center focal placement creates movement and balance."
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
            "key": "plan_thirds",
            "expected": 4,
            "hint": "2 x 2 lines cross at 4 points."
          }
        ]
      },
      {
        "label": "COMPUTED — Your canvas is 12 inches tall and the horizon sits one-third down from the top. Enter the horizon's distance from the top in inches.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_horizon_in",
            "expected": 4,
            "hint": "One-third of 12 inches is 4 inches."
          }
        ]
      },
      {
        "label": "The sunset sky must glow. Your mix plan: 1) Judge the sky mix wet only 2) Mix a touch light, swatch, and judge dry 3) Add black to deepen it wet 4) Skip the sky until last",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_sky_mix",
            "expected": 2,
            "hint": "Acrylic dries darker — mix light and judge dry."
          }
        ]
      },
      {
        "label": "COMPUTED — Your sunset orange is mixed 2 parts red to 1 part yellow. You need 9 parts total. Enter how many parts of red you need.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_orange_red",
            "expected": 6,
            "hint": "Red is 2 of 3 parts; 2/3 of 9 is 6."
          }
        ]
      },
      {
        "label": "The block-in is done. Before refining, your call: 1) Add boat details immediately 2) Squint and mirror-check shapes and values 3) Varnish to unify 4) Sign the corner",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_blockin_check",
            "expected": 2,
            "hint": "Block-ins must pass their checks before detail."
          }
        ]
      },
      {
        "label": "COMPUTED — Your session plan has 3 stages (block-in, refinement, finishing) at 1 session each, plus 1 fresh-eye review session. Enter the total number of sessions.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_sessions",
            "expected": 4,
            "hint": "3 stages + 1 review = 4 sessions."
          }
        ]
      },
      {
        "label": "The water's light path must sparkle under the sun. Your call: 1) One solid white stripe 2) Broken horizontal dashes widening toward the viewer 3) Vertical white lines 4) A dark glaze over the whole lake",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_light_path",
            "expected": 2,
            "hint": "Light paths are broken horizontal dashes, widest near the viewer."
          }
        ]
      },
      {
        "label": "COMPUTED — A boat's mast is 6 cm tall on your canvas. The boat hull is one-third the mast's height. Enter the hull height in centimeters.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_hull_cm",
            "expected": 2,
            "hint": "One-third of 6 cm is 2 cm."
          }
        ]
      },
      {
        "label": "Refinement is done and strokes have stopped improving the painting. Your call: 1) Keep adding detail 2) Stop, run the fresh-eye test, fix only the biggest problems 3) Repaint the sky 4) Add texture everywhere",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_stop",
            "expected": 2,
            "hint": "When strokes stop improving, stop and review fresh."
          }
        ]
      },
      {
        "label": "COMPUTED — Your critique lists 2 strengths and 2 fixes. Enter the total number of critique notes.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_critique_notes",
            "expected": 4,
            "hint": "2 + 2 = 4 notes."
          }
        ]
      },
      {
        "label": "The painting is finished and cured. Your final presentation call: 1) Store it face-to-face with another painting 2) Sign discreetly, finish edges, photograph, and store separated 3) Leave it in direct sun 4) Wash it with household cleaner",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plan_present",
            "expected": 2,
            "hint": "Sign, finish, photograph, and store protected."
          }
        ]
      }
    ]
  }
];
