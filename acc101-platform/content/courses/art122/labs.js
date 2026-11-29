// art122 — Painting Portraits & Still Life: original studio labs
module.exports = [
  {
    "id": "skin-tone-mixing-lab",
    "title": "Skin Tone Mixing Lab",
    "introHtml": "<p><strong>Case — five tubes and four complexions.</strong> You have a warm red, yellow ochre, ultramarine blue, white, and burnt sienna, and a portrait to paint whose skin must not look flat. Work the mixes in order: name the foundation, compute the ratios, then judge the result — and check every number before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Foundation first.</strong> Before you mix anything: name the warm foundation every skin tone shares. Pale, tan, olive, and deep all start from red and yellow adjusted three ways, and mixing before you know which dial you are turning is how skin turns to mud. The first scored row is that foundation decision. This lab teaches knowledge only; the app cannot see or grade your paint.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each ratio on paper before entering it. In skin mixing, the parts are the recipe.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "FOUNDATION CALL — Every skin tone in this course starts from which pair of colors? 1) Blue and green 2) Red and yellow 3) Black and white 4) Violet and orange",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "skin_foundation",
            "expected": 2,
            "hint": "Red and yellow make the warm foundation under all skin; blue, white, and earth tones adjust it."
          }
        ]
      },
      {
        "label": "COMPUTED — A base skin mix uses 6 parts white, 2 parts yellow ochre, and 1 part red. Enter the total number of parts.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "skin_base_total",
            "expected": 9,
            "hint": "6 + 2 + 1 = 9 parts in total."
          }
        ]
      },
      {
        "label": "COMPUTED — In that same mix (6 white, 2 ochre, 1 red), enter the percentage of the mix that is white, rounded to the nearest whole percent.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "skin_white_pct",
            "expected": 67,
            "hint": "6 of 9 parts is 66.7 percent, which rounds to 67."
          }
        ]
      },
      {
        "label": "Your skin mix looks too bright orange. Your first move: 1) Add lots of white 2) Add a touch of blue 3) Add more red 4) Add black",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "skin_too_orange",
            "expected": 2,
            "hint": "A touch of blue, orange's opposite, dulls the mix toward believable skin."
          }
        ]
      },
      {
        "label": "COMPUTED — A shadow version is mixed from 4 parts base skin, 2 parts burnt sienna, and 2 parts ultramarine. Enter the percentage of the mix that is base skin.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "skin_shadow_pct",
            "expected": 50,
            "hint": "4 of 8 parts is 50 percent."
          }
        ]
      },
      {
        "label": "COMPUTED — You need 12 parts of a tan mix made 1 part red to 2 parts ochre to 3 parts white. Enter how many parts of white you need.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "skin_tan_white",
            "expected": 6,
            "hint": "The ratio totals 6 parts, so 12 parts doubles it: 6 parts white."
          }
        ]
      },
      {
        "label": "Olive skin is mixed differently because it starts with: 1) White and red 2) Ochre and blue, then red 3) Black and yellow 4) Violet and white",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "skin_olive_start",
            "expected": 2,
            "hint": "Ochre plus blue makes the greenish base; red then pulls it toward skin."
          }
        ]
      },
      {
        "label": "COMPUTED — A deep skin mix uses 3 parts burnt sienna, 2 parts red, and 1 part blue, with no white. Enter the percentage of the mix that is burnt sienna.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "skin_deep_pct",
            "expected": 50,
            "hint": "3 of 6 parts is 50 percent."
          }
        ]
      },
      {
        "label": "To darken a skin mix while keeping it alive, you reach for: 1) Black 2) Burnt sienna, red, or a touch of blue 3) More white 4) Green alone",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "skin_darken",
            "expected": 2,
            "hint": "Earth tones and blue deepen skin without killing its warm undertone."
          }
        ]
      },
      {
        "label": "COMPUTED — A highlight mix is 8 parts white, 1 part ochre, and 1 part red. Enter the total number of parts.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "skin_highlight_total",
            "expected": 10,
            "hint": "8 + 1 + 1 = 10 parts in total."
          }
        ]
      },
      {
        "label": "When matching a mix to a reference, you judge first: 1) The exact hue 2) The value — lighter or darker 3) The brushstroke texture 4) The paint brand",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "skin_judge_first",
            "expected": 2,
            "hint": "Value carries the form; judge lighter-or-darker before hue."
          }
        ]
      },
      {
        "label": "COMPUTED — Your chart needs base, light, and shadow swatches for 4 complexions. Enter the total number of swatches.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "skin_chart_count",
            "expected": 12,
            "hint": "4 complexions x 3 swatches = 12 swatches."
          }
        ]
      }
    ]
  },
  {
    "id": "portrait-light-lab",
    "title": "Portrait Light Lab",
    "introHtml": "<p><strong>Case — one lamp, one face, and a flat-looking study.</strong> Your portrait study looks like a mask because the light was never decided. Work the decisions in order: place the light, separate the families, then refine the edges — and check every call before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Light first.</strong> Before you shade anything: decide where the light comes from. Every value on the face — highlight, halftone, core shadow, cast shadow — follows from that one decision, and shading placed before the light is decided almost always has to be repainted. The first scored row is that light decision. This lab teaches knowledge only; the app cannot see or grade your painting.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each call on paper before entering it. In portrait light, the shadow shape is the drawing.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "LIGHT CALL — Your lamp sits upper-left of the sitter. The nose's cast shadow on the cheek falls toward: 1) The upper left 2) The lower right, away from the light 3) Straight up 4) It has no direction",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plight_cast_dir",
            "expected": 2,
            "hint": "Cast shadows point away from the light source."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the number of values used in a two-value portrait study.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plight_two_value",
            "expected": 2,
            "hint": "A two-value study uses one light value and one shadow value."
          }
        ]
      },
      {
        "label": "The terminator on the face is: 1) The outline of the head 2) The boundary where light turns into shadow 3) The highlight 4) The cast shadow on the neck",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plight_terminator",
            "expected": 2,
            "hint": "The terminator is the light/shadow boundary on the form itself."
          }
        ]
      },
      {
        "label": "Reflected light in the shadow side must stay: 1) Brighter than the light side 2) Darker than the darkest light-side tone 3) Pure white 4) Equal to the highlight",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plight_reflected",
            "expected": 2,
            "hint": "Reflected light lives inside the shadow family or the form breaks."
          }
        ]
      },
      {
        "label": "COMPUTED — On a ten-step value scale (1 lightest, 10 darkest), your light family uses steps 1–4 and your shadow family steps 6–10. Enter the number of steps in the shadow family.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plight_shadow_steps",
            "expected": 5,
            "hint": "Steps 6, 7, 8, 9, and 10 make five shadow steps."
          }
        ]
      },
      {
        "label": "A soft edge on the cheek usually means: 1) An overlap 2) A slow, rounded turn of form 3) Wet paint 4) A second light",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plight_soft_edge",
            "expected": 2,
            "hint": "Soft edges describe gradual turns; overlaps make hard edges."
          }
        ]
      },
      {
        "label": "Front lighting on a face tends to: 1) Carve deep shadows 2) Flatten the form 3) Create a Rembrandt triangle 4) Hide the nose",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plight_front_light",
            "expected": 2,
            "hint": "Front light reaches most planes at once, leaving little shadow to model with."
          }
        ]
      },
      {
        "label": "COMPUTED — Your study uses steps 2, 5, and 8 on a ten-step scale for light, halftone, and shadow. Enter the darkest step used.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plight_darkest_step",
            "expected": 8,
            "hint": "Of steps 2, 5, and 8, the darkest is 8."
          }
        ]
      },
      {
        "label": "The cast shadow under the chin is darkest: 1) At its outer edge 2) Where the chin touches the neck's shadow zone 3) In the highlight 4) It is even everywhere",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plight_contact_shadow",
            "expected": 2,
            "hint": "Cast shadows deepen and sharpen at contact."
          }
        ]
      },
      {
        "label": "Rembrandt light is recognized by: 1) A fully lit face 2) A small triangle of light on the shadow cheek 3) Light from below 4) No shadows",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plight_rembrandt",
            "expected": 2,
            "hint": "The shadow cheek keeps one small lit triangle."
          }
        ]
      },
      {
        "label": "Edges should be hardest: 1) In the hair 2) Near the eyes, the focal point 3) At the canvas corners 4) Everywhere equally",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plight_hard_edges",
            "expected": 2,
            "hint": "Sharpest edges near the focal point guide the viewer's attention."
          }
        ]
      },
      {
        "label": "COMPUTED — A face's shadow shape covers 3 of 8 equal vertical bands of the head's width in your study. Enter how many bands the light side covers.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "plight_light_bands",
            "expected": 5,
            "hint": "8 total bands minus 3 shadow bands leaves 5 light bands."
          }
        ]
      }
    ]
  },
  {
    "id": "still-life-setup-lab",
    "title": "Still-Life Setup Lab",
    "introHtml": "<p><strong>Case — a table of objects and one lamp.</strong> Your still life looks like items on a shelf because the setup was never arranged. Work the decisions in order: choose the objects, arrange the group, place the light — and check every number before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Arrangement first.</strong> Before you paint anything: arrange and light the setup. Overlap, heights, and one light direction decide the painting before paint is mixed, and a setup fixed after painting starts cannot be painted. The first scored row is that arrangement decision. This lab teaches knowledge only; the app cannot see or grade your painting.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each measurement on paper before entering it. In still life, the setup is the composition.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "ARRANGEMENT CALL — Your objects stand in a separated row with no overlap. Your first move: 1) Start painting 2) Overlap them and vary their heights 3) Add more objects 4) Move the lamp behind them",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "setup_arrange_call",
            "expected": 2,
            "hint": "Overlap and varied heights turn a row into a group in one space."
          }
        ]
      },
      {
        "label": "COMPUTED — Enter the recommended maximum number of objects in a first still-life group (the course suggests three to five).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "setup_object_max",
            "expected": 5,
            "hint": "Three to five objects give enough relationships without clutter."
          }
        ]
      },
      {
        "label": "The main subject of a still life should receive: 1) The least light 2) The clearest light and first attention 3) No cast shadow 4) The edge of the table",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "setup_main_subject",
            "expected": 2,
            "hint": "The main subject anchors the group through placement and light."
          }
        ]
      },
      {
        "label": "Side light is preferred for learning because it: 1) Flattens forms 2) Shows light side, shadow side, and cast shadow on each form 3) Removes backgrounds 4) Brightens colors",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "setup_side_light",
            "expected": 2,
            "hint": "Side light models form most clearly for study."
          }
        ]
      },
      {
        "label": "COMPUTED — Your setup has 4 objects. You raise 1 on a book and overlap 2 pairs. Enter the number of objects not raised.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "setup_not_raised",
            "expected": 3,
            "hint": "4 objects minus 1 raised leaves 3 not raised."
          }
        ]
      },
      {
        "label": "An object merges with the background when you squint. You should: 1) Add detail to the object 2) Change the background's value 3) Remove cast shadows 4) Add a frame",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "setup_merge_fix",
            "expected": 2,
            "hint": "Silhouettes separate by value; change the background side of the relationship."
          }
        ]
      },
      {
        "label": "Tape marks on the table are used to: 1) Decorate the setup 2) Record positions so the setup can be restored 3) Hold objects permanently 4) Mark canvas size",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "setup_tape_marks",
            "expected": 2,
            "hint": "Tape marks let a disturbed setup return to the exact arrangement."
          }
        ]
      },
      {
        "label": "COMPUTED — A viewfinder test gives crops with headroom of 1, 2, and 4 object-heights above the tallest object. Enter the middle headroom value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "setup_headroom_mid",
            "expected": 2,
            "hint": "Of 1, 2, and 4, the middle value is 2."
          }
        ]
      },
      {
        "label": "A tangent in a still life is: 1) A strong diagonal 2) An awkward near-touching of edges 3) A cast shadow 4) A highlight",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "setup_tangent",
            "expected": 2,
            "hint": "Tangents read as mistakes; overlap or separate clearly."
          }
        ]
      },
      {
        "label": "Painting from real objects beats a photo mainly because: 1) Photos are always wrong 2) Your eyes see more value and color variation 3) Photos cannot be enlarged 4) Objects never move",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "setup_real_objects",
            "expected": 2,
            "hint": "Direct observation gives richer information than a phone photo."
          }
        ]
      },
      {
        "label": "COMPUTED — Your group uses 3 objects, then you add a cloth and a spoon. Enter the total number of objects in the group.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "setup_total_objects",
            "expected": 5,
            "hint": "3 + 2 = 5 objects in total."
          }
        ]
      },
      {
        "label": "The tabletop edge in your picture mainly controls: 1) The objects' colors 2) How much table space the objects sit in 3) The lamp's position 4) The canvas size",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "setup_tabletop_edge",
            "expected": 2,
            "hint": "The horizon of the table sets the depth of the space objects occupy."
          }
        ]
      }
    ]
  }
];
