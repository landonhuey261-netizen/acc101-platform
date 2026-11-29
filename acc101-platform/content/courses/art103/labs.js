// art103 — Animals, Nature & Still Life: original studio labs
module.exports = [
  {
    "id": "observation-lab",
    "title": "Observation Lab",
    "introHtml": "<p><strong>Case — a plant, a pinecone, and a pencil.</strong> You must turn looking into accurate drawing: measure ratios, check gaps, and catch errors before dark lines lock them in. Work each decision in order and check every number before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Measure first.</strong> Before any detail: sight the subject's ratios and angles. Detail placed on wrong proportions cannot be saved by shading. The first scored row is that measurement decision. This lab teaches knowledge and decision-making only; the app cannot see or grade your drawing.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each ratio on paper before entering it. In observation, the measurement is the drawing's skeleton.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "MEASURE CALL — A leaf is sighted with a pencil: its length equals 3 thumb-widths and its width equals 1 thumb-width. Your drawing should preserve: 1) The leaf's exact inches 2) The 3-to-1 length-to-width ratio 3) Only the leaf's color 4) A perfect circle shape",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "obs_ratio_call",
            "expected": 2,
            "hint": "Ratios transfer to any drawing size; preserve the 3-to-1 relationship."
          }
        ]
      },
      {
        "label": "COMPUTED — A stem measures 12 pencil-units tall and a leaf on it measures 3 units. Enter how many leaf-lengths fit into the stem height.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "obs_stem_leaf",
            "expected": 4,
            "hint": "12 divided by 3 equals 4."
          }
        ]
      },
      {
        "label": "Negative space in an observation drawing is: 1) The darkest shadow 2) The shape of gaps around and between objects 3) A mistake to erase 4) The paper's back",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "obs_neg_space",
            "expected": 2,
            "hint": "Gap shapes check object placement because they carry no memory symbol."
          }
        ]
      },
      {
        "label": "COMPUTED — A fruit's envelope is 8 units wide and 6 units tall. Enter the width minus the height, in units.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "obs_envelope_diff",
            "expected": 2,
            "hint": "8 minus 6 equals 2."
          }
        ]
      },
      {
        "label": "The envelope of a subject should be drawn: 1) After all details 2) First, with light marks for top, bottom, left, and right limits 3) In dark ink 4) Only for round objects",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "obs_envelope_first",
            "expected": 2,
            "hint": "Envelope marks set proportion before shapes are refined."
          }
        ]
      },
      {
        "label": "COMPUTED — A bird's body is 10 units long; its tail adds 5 units. Enter the total length in units.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "obs_bird_total",
            "expected": 15,
            "hint": "10 plus 5 equals 15."
          }
        ]
      },
      {
        "label": "Slow contour drawing helps most by: 1) Speeding up the drawing 2) Forcing the eye to notice edge changes 3) Removing the need to measure 4) Darkening outlines",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "obs_contour",
            "expected": 2,
            "hint": "Slow edge-following reveals bumps and turns a glance skips."
          }
        ]
      },
      {
        "label": "COMPUTED — A drawing uses a 3-to-1 leaf ratio. The drawn leaf is 9 cm long. Enter its correct width in centimeters.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "obs_leaf_width",
            "expected": 3,
            "hint": "9 divided by 3 equals 3."
          }
        ]
      },
      {
        "label": "A subject's shadow side keeps changing because clouds move. The best practice is to: 1) Redraw shadows each minute 2) Keep the value pattern you established first 3) Stop shading 4) Move the subject indoors mid-drawing",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "obs_light_plan",
            "expected": 2,
            "hint": "One consistent light plan keeps the drawing believable."
          }
        ]
      },
      {
        "label": "COMPUTED — On a page, a plant drawing is checked at 4 ratio points and 2 angle points. Enter the total number of checks.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "obs_checks",
            "expected": 6,
            "hint": "4 plus 2 equals 6."
          }
        ]
      },
      {
        "label": "A drawing's big shapes are correct but details look wrong. The next step is to: 1) Restart the drawing 2) Refine medium shapes, then details, keeping proportions 3) Darken everything 4) Add background first",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "obs_order",
            "expected": 2,
            "hint": "Correct structure supports detail refinement in order."
          }
        ]
      },
      {
        "label": "COMPUTED — A pinecone drawing is 14 units tall and its widest part is 7 units. Enter the height-to-width ratio as a single number (height divided by width).",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "obs_pine_ratio",
            "expected": 2,
            "hint": "14 divided by 7 equals 2."
          }
        ]
      }
    ]
  },
  {
    "id": "texture-lab",
    "title": "Texture Lab",
    "introHtml": "<p><strong>Case — four materials on one table.</strong> A wooden board, a glass, a metal spoon, and a folded cloth sit under one lamp. Each material handles light differently, and your marks must prove it. Work the decisions in order and check every call before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Form before texture.</strong> Before any grain, highlight, or fold: establish each object's form and big values. Texture over wrong form looks like wallpaper. The first scored row is that order decision. This lab teaches knowledge only; the app cannot see or grade your drawing.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each call on paper before entering it. In texture, the marks must obey the form.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "ORDER CALL — Before drawing wood grain on a log, you should first: 1) Draw every grain line 2) Establish the cylinder form and its light and shadow 3) Add the background 4) Outline the log in ink",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tex_order",
            "expected": 2,
            "hint": "Form and values come first; texture lives inside them."
          }
        ]
      },
      {
        "label": "COMPUTED — A value scale runs 1 (lightest) to 10 (darkest). Glass is drawn mostly at step 2 with accents at step 9. Enter the difference between the accent step and the main step.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tex_glass_diff",
            "expected": 7,
            "hint": "9 minus 2 equals 7."
          }
        ]
      },
      {
        "label": "Wood grain on a cylindrical log should: 1) Run straight across the log 2) Curve around the cylinder following its form 3) Form perfect circles 4) Ignore the log's shape",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tex_grain_curve",
            "expected": 2,
            "hint": "Grain bends with the form it covers."
          }
        ]
      },
      {
        "label": "COMPUTED — A metal spoon uses value steps 1, 5, and 10. Enter the darkest step used.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tex_metal_dark",
            "expected": 10,
            "hint": "Of steps 1, 5, and 10, the darkest is 10."
          }
        ]
      },
      {
        "label": "Glass looks transparent mainly when the drawing shows: 1) Uniform gray shading 2) Bright highlights, dark accents, and distorted shapes seen through it 3) Thick outlines 4) Dense hatching",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tex_glass_look",
            "expected": 2,
            "hint": "Highlights, accents, and distortion sell transparency."
          }
        ]
      },
      {
        "label": "COMPUTED — A cloth study has 5 folds. Each fold needs a light side and a shadow side. Enter the total number of fold sides to shade.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tex_fold_sides",
            "expected": 10,
            "hint": "5 folds times 2 sides equals 10."
          }
        ]
      },
      {
        "label": "Polished metal differs from matte cloth because metal shows: 1) Softer values 2) Sharp near-black and near-white reflection bands 3) No highlights 4) Woven pattern",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tex_metal_contrast",
            "expected": 2,
            "hint": "Mirror surfaces produce hard-edged high contrast."
          }
        ]
      },
      {
        "label": "COMPUTED — A wood swatch is divided into 4 grain bands across a 12-unit width, evenly spaced. Enter the width of one band in units.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tex_band_width",
            "expected": 3,
            "hint": "12 divided by 4 equals 3."
          }
        ]
      },
      {
        "label": "Cloth folds radiate from: 1) Random points 2) Support points where cloth is held 3) The darkest shadow 4) The cloth's center always",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tex_fold_support",
            "expected": 2,
            "hint": "Gravity hangs folds from support points."
          }
        ]
      },
      {
        "label": "COMPUTED — A still life contains 1 wood object, 1 glass, 1 metal object, and 1 cloth. Enter the total number of texture types.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tex_type_count",
            "expected": 4,
            "hint": "Four materials make four texture types."
          }
        ]
      },
      {
        "label": "A pattern on folded cloth must: 1) Stay flat and regular 2) Bend and break with the folds 3) Be drawn before shading 4) Ignore fold edges",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tex_pattern",
            "expected": 2,
            "hint": "Pattern follows form or it looks printed on the drawing."
          }
        ]
      },
      {
        "label": "COMPUTED — A glass drawing leaves 70 percent of the glass near paper white. Enter the percentage that is not near white.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "tex_glass_pct",
            "expected": 30,
            "hint": "100 minus 70 equals 30."
          }
        ]
      }
    ]
  },
  {
    "id": "still-life-composition-lab",
    "title": "Still-Life Composition Lab",
    "introHtml": "<p><strong>Case — three objects and one lamp.</strong> A bottle, an apple, and a bowl must become one believable arrangement: balanced heights, correct overlaps, unified light, and proportions that agree object to object. Work the decisions in order and check every number before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Arrange before you draw.</strong> Before any line: place the objects, choose the focal point, and set one light source. Composition decided on the table is free; composition fixed on paper is not. The first scored row is that arrangement decision. This lab teaches knowledge only; the app cannot see or grade your drawing.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each ratio on paper before entering it. In still life, relationships are the drawing.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "ARRANGE CALL — Three objects of equal height stand in a row. The best first change is to: 1) Add a fourth equal object 2) Vary heights, overlap objects, and choose one dominant focal object 3) Move the lamp behind them 4) Draw them larger",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sl_arrange",
            "expected": 2,
            "hint": "Varied heights, overlap, and dominance create composition."
          }
        ]
      },
      {
        "label": "COMPUTED — A bottle is 18 units tall and an apple is 6 units tall. Enter how many apple-heights equal the bottle height.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sl_bottle_apple",
            "expected": 3,
            "hint": "18 divided by 6 equals 3."
          }
        ]
      },
      {
        "label": "Overlap in a still life tells the viewer: 1) Which object is in front 2) The objects' colors 3) The paper size 4) Nothing about depth",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sl_overlap",
            "expected": 1,
            "hint": "Overlapping contours establish front-to-back order."
          }
        ]
      },
      {
        "label": "COMPUTED — A group envelope is 20 units wide. The bottle occupies 5 units of width. Enter the percentage of the envelope width the bottle occupies.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sl_bottle_pct",
            "expected": 25,
            "hint": "5 of 20 is 25 percent."
          }
        ]
      },
      {
        "label": "One main light source matters because: 1) It removes shadows 2) It gives consistent shadow direction across all objects 3) It flattens forms 4) It changes object shapes",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sl_one_light",
            "expected": 2,
            "hint": "Consistent shadows seat objects in one space."
          }
        ]
      },
      {
        "label": "COMPUTED — A bowl rim sits at the same height as a cup rim. The cup rim ellipse is 2 units tall. Enter the bowl rim ellipse height in units.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sl_rim_match",
            "expected": 2,
            "hint": "Rims at equal heights share equal ellipse openness."
          }
        ]
      },
      {
        "label": "COMPUTED — A still life uses 3 objects. Each object casts 1 shadow. Enter the total number of cast shadows.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sl_shadow_count",
            "expected": 3,
            "hint": "3 objects times 1 shadow each equals 3."
          }
        ]
      },
      {
        "label": "The focal point of a still life is strengthened by: 1) Equal detail everywhere 2) Strongest contrast and sharpest edges on the dominant object 3) Removing shadows 4) Centering every object",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sl_focal",
            "expected": 2,
            "hint": "Contrast and edge sharpness direct the eye."
          }
        ]
      },
      {
        "label": "COMPUTED — An arrangement has 4 objects. You remove 1 object to simplify. Enter how many objects remain.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sl_remove",
            "expected": 3,
            "hint": "4 minus 1 equals 3."
          }
        ]
      },
      {
        "label": "COMPUTED — A thumbnail value plan uses 3 values. The dark value covers 25 percent of the thumbnail and the light value covers 50 percent. Enter the percentage covered by the mid value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sl_mid_pct",
            "expected": 25,
            "hint": "100 minus 25 minus 50 equals 25."
          }
        ]
      },
      {
        "label": "An object looks pasted into the group. The first thing to check is: 1) Its shadow direction and value family against neighbors 2) Its outline darkness 3) The paper brand 4) The drawing's size",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sl_pasted",
            "expected": 1,
            "hint": "Unified light seats objects; inconsistent shadows paste them in."
          }
        ]
      },
      {
        "label": "COMPUTED — A group envelope is 24 units tall. The tallest object reaches 18 units. Enter the empty units above it inside the envelope.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sl_empty_top",
            "expected": 6,
            "hint": "24 minus 18 equals 6."
          }
        ]
      }
    ]
  }
];
