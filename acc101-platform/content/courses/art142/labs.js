// art142 — Mixed Media & Finishing: original studio labs
module.exports = [
  {
    "id": "mixed-media-compatibility-lab",
    "title": "Mixed Media Compatibility Lab",
    "introHtml": "<p><strong>Case — one sheet, five materials, and a piece you do not want to ruin.</strong> You have pencil, permanent pen, water-soluble pen, acrylic paint, charcoal, pastel, glue, and collage paper. Work the decisions in order: test first, layer in a safe order, and protect fragile marks last — and check every call before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Test first.</strong> Before any layer touches real work: try the combination on a scrap of the same surface. Bleeding, beading, and smearing are cheap lessons on scrap and expensive ones on a finished piece. The first scored row is that testing decision. This lab teaches knowledge and decision-making only; the app cannot see or grade your artwork. Follow product labels for drying, ventilation, and cleanup.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each call on paper before entering it. In mixed media, the test scrap is the cheapest teacher.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "TEST CALL — You plan to paint a wash over a new pen. Your first move: 1) Paint the real piece and hope 2) Test the pen under a wash on scrap paper 3) Add glue over the pen 4) Skip the wash entirely",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "compat_test_call",
            "expected": 2,
            "hint": "A scrap test shows whether the ink feathers before real work is at risk."
          }
        ]
      },
      {
        "label": "COMPUTED — Your test grid has 2 rows of 3 squares. Enter the total number of test squares.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "compat_grid_total",
            "expected": 6,
            "hint": "2 x 3 = 6 test squares."
          }
        ]
      },
      {
        "label": "Water-based paint beads up over a waxy crayon area. The cause is: 1) The paper is too thick 2) Paint cannot grip the waxy surface 3) The paint is too fresh 4) The light is too dim",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "compat_beading",
            "expected": 2,
            "hint": "Paint needs a surface it can grip; wax resists water-based paint."
          }
        ]
      },
      {
        "label": "The safest order for a piece using paint, collage, and pen detail is: 1) Pen detail, then paint, then collage 2) Paint and collage first, pen detail last on the dry surface 3) Charcoal first, then wet paint 4) Everything wet at once",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "compat_layer_order",
            "expected": 2,
            "hint": "Sturdy wet layers first; fragile detailed marks last."
          }
        ]
      },
      {
        "label": "COMPUTED — A piece uses 4 material layers. Enter how many layers come after the first layer.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "compat_layers_after",
            "expected": 3,
            "hint": "4 total layers minus the first leaves 3."
          }
        ]
      },
      {
        "label": "Charcoal dragged through wet paint produces: 1) Crisp dark lines 2) Muddy streaks 3) Waterproof shadow 4) Bright highlights",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "compat_charcoal_wet",
            "expected": 2,
            "hint": "Wet paint drags loose charcoal into mud; charcoal needs a dry surface."
          }
        ]
      },
      {
        "label": "Pastel slides off a glossy painted area because: 1) The surface is too smooth to grip pigment 2) The pastel is too dark 3) The piece is too large 4) Pastel requires canvas",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "compat_pastel_grip",
            "expected": 1,
            "hint": "Pastel needs tooth; slick surfaces reject loose pigment."
          }
        ]
      },
      {
        "label": "COMPUTED — You test 3 pens under washes and 1 feathers. Enter how many pens stayed crisp.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "compat_crisp_pens",
            "expected": 2,
            "hint": "3 tested minus 1 feathered leaves 2 crisp pens."
          }
        ]
      },
      {
        "label": "Before spraying fixative on charcoal work, you should: 1) Spray heavily indoors 2) Test on scrap and follow label ventilation guidance 3) Wet the piece first 4) Skip reading the label",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "compat_fixative",
            "expected": 2,
            "hint": "Fixative can darken dry media and needs ventilation; test first."
          }
        ]
      },
      {
        "label": "Thin paper buckles under a wet collage layer. The best prevention next time is: 1) Thinner paper 2) Heavier paper, thin adhesive, taped edges 3) More glue puddles 4) Faster work while wet",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "compat_buckling",
            "expected": 2,
            "hint": "Sturdy surfaces and thin layers prevent buckling."
          }
        ]
      },
      {
        "label": "A water-soluble ink line under a wash feathers softly. Used deliberately, this is: 1) Always a failure 2) A soft effect you can plan around 3) A glue substitute 4) A waterproofing method",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "compat_soluble_use",
            "expected": 2,
            "hint": "Soluble ink blooms on purpose when the effect is wanted and tested."
          }
        ]
      },
      {
        "label": "COMPUTED — A stage plan has sketch, paint, dry, redraw, and finish stages. Enter the total number of stages.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "compat_stage_count",
            "expected": 5,
            "hint": "Sketch, paint, dry, redraw, finish: five stages."
          }
        ]
      }
    ]
  },
  {
    "id": "framing-measurement-lab",
    "title": "Framing Measurement Lab",
    "introHtml": "<p><strong>Case — one finished collage, one frame, and measurements that must balance.</strong> Your artwork is ready to mat and frame, and every cut depends on arithmetic done before blades or money are involved. Work the decisions in order: measure the art, compute the window and borders, mount reversibly, and assemble cleanly — and check every number before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Measure first.</strong> Before cutting or buying anything: measure the artwork and write the numbers down. Window plus two borders must equal the outer size in both directions, or the mat will not fit the frame. The first scored row is that measurement decision. This lab teaches knowledge only; the app cannot see or grade your framing. Cut away from your body with a sharp blade and metal ruler, or use pre-cut mats.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each number on paper before entering it. In framing, the arithmetic is the frame.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "MEASURE CALL — Before buying a mat or frame, your first move: 1) Cut the mat board 2) Measure the artwork and write down width and height 3) Glue the artwork to a board 4) Close the frame package",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "frame_measure_call",
            "expected": 2,
            "hint": "Every later number depends on the artwork's measured size."
          }
        ]
      },
      {
        "label": "COMPUTED — A frame opening is 11 inches wide and the mat window is 7 inches wide. Enter the border width on each side, in inches.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "frame_border_width",
            "expected": 2,
            "hint": "(11 - 7) / 2 = 2 inches per side."
          }
        ]
      },
      {
        "label": "COMPUTED — A frame opening is 14 inches tall and the mat window is 9 inches tall. Enter the total leftover height in inches before splitting it between top and bottom.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "frame_leftover_height",
            "expected": 5,
            "hint": "14 - 9 = 5 inches total leftover."
          }
        ]
      },
      {
        "label": "The mat window is cut slightly smaller than the image so that: 1) Less image shows on purpose 2) The mat overlaps the paper edge and helps hold it 3) The frame fits loosely 4) Glue can reach the front",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "frame_window_overlap",
            "expected": 2,
            "hint": "A small overlap secures the sheet and hides its raw edge."
          }
        ]
      },
      {
        "label": "COMPUTED — An artwork image is 8 inches wide. The window overlaps it by 0.25 inches on each side. Enter the window width in inches.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "frame_window_width",
            "expected": 7.5,
            "hint": "8 - 0.25 - 0.25 = 7.5 inches."
          }
        ]
      },
      {
        "label": "COMPUTED — A mat's outer width is 11 inches and its window is 7.5 inches wide. Enter the combined width of both side borders in inches.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "frame_both_borders",
            "expected": 3.5,
            "hint": "11 - 7.5 = 3.5 inches combined."
          }
        ]
      },
      {
        "label": "A hinge mount holds paper artwork by: 1) Gluing it flat forever 2) Small tape tabs at the top back edge, allowing safe removal 3) Tape across the image front 4) The glazing pressing it flat",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "frame_hinge",
            "expected": 2,
            "hint": "Hinge mounting is secure and reversible."
          }
        ]
      },
      {
        "label": "COMPUTED — A frame package has glazing, mat with artwork, and backing board. Enter the number of layers in the package.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "frame_layer_count",
            "expected": 3,
            "hint": "Glazing, mat with artwork, and backing: three layers."
          }
        ]
      },
      {
        "label": "Dust sealed inside a finished frame most likely means: 1) The mat generated dust 2) Glazing was not cleaned and inspected before closing 3) Frames always contain dust 4) The artwork is deteriorating",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "frame_dust",
            "expected": 2,
            "hint": "Cleaning and front inspection before closing prevent trapped debris."
          }
        ]
      },
      {
        "label": "COMPUTED — A frame opening is 16 inches wide and the window is 10 inches wide. Enter the border width on each side, in inches.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "frame_border_16",
            "expected": 3,
            "hint": "(16 - 10) / 2 = 3 inches per side."
          }
        ]
      },
      {
        "label": "The safest mat-cutting practice is: 1) Cut toward your hand 2) Use a dull blade 3) Cut away from your body with fingers behind a metal ruler and a sharp blade 4) Hold the board in the air",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "frame_cutting_safety",
            "expected": 3,
            "hint": "Sharp blades with ruler guides cut predictably; dull blades slip."
          }
        ]
      },
      {
        "label": "COMPUTED — An artwork is 10 inches tall. With a window overlapping 0.5 inches total in height, enter the window height in inches.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "frame_window_height",
            "expected": 9.5,
            "hint": "10 - 0.5 = 9.5 inches."
          }
        ]
      }
    ]
  },
  {
    "id": "portfolio-lab",
    "title": "Portfolio Lab",
    "introHtml": "<p><strong>Case — twenty finished pieces and room for ten.</strong> Your records, photos, and critique notes are spread on the table, and a portfolio must show your current best work in a few minutes of viewing. Work the decisions in order: judge pieces by checks, select for strength and coherence, order for attention, and present consistently — and check every call before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Judge before choosing.</strong> Before selecting anything: run each candidate through the critique checks — focus, values, edges, unity — at a distance or by photo. Attachment to a favorite piece is not evidence of strength. The first scored row is that judging decision. This lab teaches knowledge and decision-making only; the app cannot see or grade your artwork or your portfolio.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each call on paper before entering it. In portfolio work, selection is the skill.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "JUDGE CALL — A favorite piece fails the value check while a struggled-with piece passes every check. Your call: 1) Include the favorite anyway 2) Trust the checks and favor the passing piece 3) Include both to avoid choosing 4) Drop the checks",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "portfolio_judge_call",
            "expected": 2,
            "hint": "Critique checks are more reliable selectors than attachment."
          }
        ]
      },
      {
        "label": "COMPUTED — Your candidate pool has 20 pieces and the portfolio holds 10. Enter how many pieces will be left out.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "portfolio_left_out",
            "expected": 10,
            "hint": "20 candidates minus 10 selected leaves 10 out."
          }
        ]
      },
      {
        "label": "A portfolio differs from an archive because it: 1) Contains everything ever made 2) Selects strongest work for presentation 3) Excludes recent work 4) Requires professional printing",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "portfolio_definition",
            "expected": 2,
            "hint": "Selection distinguishes a portfolio from a complete archive."
          }
        ]
      },
      {
        "label": "COMPUTED — A portfolio has 12 pieces. Enter how many pieces sit between the first and last pieces.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "portfolio_middle_count",
            "expected": 10,
            "hint": "12 total minus the first and last leaves 10 between."
          }
        ]
      },
      {
        "label": "Strong portfolio ordering places: 1) Weakest pieces first 2) Strong pieces first and last with varied pacing between 3) Pieces in creation order 4) All similar pieces together",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "portfolio_ordering",
            "expected": 2,
            "hint": "Beginnings and endings anchor viewer memory."
          }
        ]
      },
      {
        "label": "COMPUTED — A selection has 8 pieces and you replace 2 weaker ones with new work. Enter how many original pieces remain.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "portfolio_replaced",
            "expected": 6,
            "hint": "8 minus 2 replaced leaves 6 original pieces."
          }
        ]
      },
      {
        "label": "Range in a portfolio must be balanced by: 1) Randomness 2) Coherence, so variety reads as one artist's work 3) Identical subjects only 4) Excluding the main direction",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "portfolio_range",
            "expected": 2,
            "hint": "Variety proves versatility; coherence proves identity."
          }
        ]
      },
      {
        "label": "COMPUTED — Each of 10 portfolio pieces needs a full-view photo and a caption. Enter the total number of presentation items needed.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "portfolio_items",
            "expected": 20,
            "hint": "10 photos plus 10 captions equals 20 items."
          }
        ]
      },
      {
        "label": "Inconsistent photo quality across a portfolio makes strong work look: 1) More valuable 2) Careless, because presentation undermines the pieces 3) Larger 4) Older",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "portfolio_consistency",
            "expected": 2,
            "hint": "Uniform presentation lets the work carry the impression."
          }
        ]
      },
      {
        "label": "COMPUTED — A portfolio review replaces 1 piece per month for 3 months. Enter the total number of replacements.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "portfolio_replacement_total",
            "expected": 3,
            "hint": "1 replacement x 3 months = 3 replacements."
          }
        ]
      },
      {
        "label": "Dating portfolio versions in your records helps by: 1) Increasing piece value 2) Preventing outdated selections from representing current work 3) Replacing captions 4) Ending future reviews",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "portfolio_versions",
            "expected": 2,
            "hint": "Version dates keep presentation aligned with growth."
          }
        ]
      },
      {
        "label": "COMPUTED — A portfolio opens with its strongest piece and closes with its second strongest. Enter how many of the top two pieces sit at the ends of the set.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "portfolio_ends",
            "expected": 2,
            "hint": "Both top pieces sit at the ends: first and last."
          }
        ]
      }
    ]
  }
];
