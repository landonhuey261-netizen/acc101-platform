// art101 — Drawing, Painting & Pottery: original studio labs
module.exports = [
  {
    "id": "value-shading-lab",
    "title": "Value & Shading Lab",
    "introHtml": "<p><strong>Case — a flat circle that must become a ball.</strong> You have a pencil, a sheet of paper, and a circle that looks like a coin instead of a sphere. Work the decisions in order: place the light, build the value scale, separate light from shadow, and only then refine — and check every call before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Light first.</strong> Before you shade anything: decide where the light comes from. Every value you place — highlight, midtone, core shadow, cast shadow — follows from that one decision, and shading placed before the light is decided almost always has to be erased. The first scored row is that light decision. This lab teaches knowledge and decision-making only; the app cannot see or grade your drawing.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each call on paper before entering it. In shading, the values are the drawing.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "LIGHT CALL — Your light source sits at the upper left. On a sphere, where does the core shadow (the darkest band on the form itself) belong? 1) Upper left, nearest the light 2) Lower right, where the surface turns away from the light 3) Dead center 4) Along the top edge",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "value_light_call", "expected": 2, "hint": "The core shadow sits where the form turns away from the light — opposite the light source." }]
      },
      {
        "label": "COMPUTED — You draw a five-step value scale numbered 1 (lightest) to 5 (darkest). Enter the number of the middle step.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "value_mid_step", "expected": 3, "hint": "On a 1-to-5 scale the middle step is 3." }]
      },
      {
        "label": "Which shading technique uses sets of parallel lines, with a second set crossing the first at an angle to darken the tone? 1) Stippling 2) Cross-hatching 3) Blending 4) Contour line",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "value_crosshatch", "expected": 2, "hint": "Cross-hatching layers angled sets of parallel lines to build darker values." }]
      },
      {
        "label": "A sphere lit from the upper left casts its shadow on the table. The cast shadow stretches toward: 1) The upper left 2) The lower right, away from the light 3) Straight up 4) It has no direction",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "value_cast_dir", "expected": 2, "hint": "A cast shadow falls on the opposite side of the object from the light source." }]
      },
      {
        "label": "The highlight on a glossy sphere is: 1) The darkest spot on the form 2) The brightest spot, where light reflects most directly to your eye 3) The shadow on the table 4) The outline of the sphere",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "value_highlight", "expected": 2, "hint": "The highlight is the brightest area, where the light reflects most directly toward the viewer." }]
      },
      {
        "label": "Reflected light bouncing into the shadow side of a sphere should stay: 1) Brighter than the light side 2) Darker than the midtones on the light side 3) Pure white 4) The same value as the highlight",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "value_reflected", "expected": 2, "hint": "Reflected light lives inside the shadow family — keep it darker than the light-side midtones or the form breaks." }]
      },
      {
        "label": "COMPUTED — On a ten-step value scale numbered 1 (lightest) to 10 (darkest), how many steps are darker than step 4?",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "value_darker_count", "expected": 6, "hint": "Steps 5, 6, 7, 8, 9, and 10 are darker than step 4 — six steps." }]
      },
      {
        "label": "The terminator on a shaded form is: 1) The cast shadow's edge 2) The boundary where the light side turns into the shadow side 3) The highlight 4) The darkest line of the outline",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "value_terminator", "expected": 2, "hint": "The terminator is the light/shadow boundary on the form itself." }]
      },
      {
        "label": "Squinting at your subject while drawing helps because it: 1) Adds detail 2) Simplifies the scene into big light and dark value shapes 3) Changes the colors 4) Sharpens every edge",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "value_squint", "expected": 2, "hint": "Squinting strips detail and reveals the big value families." }]
      },
      {
        "label": "To turn a flat circle into a sphere, the correct first shading move is: 1) Darken the whole circle evenly 2) Separate the light family from the shadow family with one clear boundary 3) Add texture dots everywhere 4) Outline it darker",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "value_first_move", "expected": 2, "hint": "Form starts with the big light/shadow separation; details come after." }]
      },
      {
        "label": "Which technique builds tone from many small dots, denser where the tone is darker? 1) Hatching 2) Stippling 3) Scumbling 4) Wash",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "value_stipple", "expected": 2, "hint": "Stippling builds value from dot density." }]
      },
      {
        "label": "COMPUTED — Your value scale has steps 1 to 10. You shade a cube's three visible faces with steps 2, 5, and 8. Enter the darkest of the three steps.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "value_cube_dark", "expected": 8, "hint": "Of steps 2, 5, and 8, the darkest is 8." }]
      }
    ]
  },
  {
    "id": "color-mixing-lab",
    "title": "Color Mixing Lab",
    "introHtml": "<p><strong>Case — three tubes and a target color.</strong> You have red, yellow, and blue paint plus white, and a picture in mind that needs a believable green, a soft pink, and a quiet gray. Work the mixes in order: name the families, compute the ratios, then judge the result — and check every number before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Families first.</strong> Before you mix anything: name what kind of color you are making. A secondary color, a tint, and a neutral are built three different ways, and mixing before you know which one you need is how paint turns to mud. The first scored row is that family decision. This lab teaches knowledge only; the app cannot see or grade your paint.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each ratio on paper before entering it. In color mixing, the parts are the recipe.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "FAMILY CALL — Green mixed from blue and yellow is which kind of color? 1) Primary 2) Secondary 3) Tint 4) Neutral",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "color_family", "expected": 2, "hint": "Blue + yellow = green, a secondary color made from two primaries." }]
      },
      {
        "label": "COMPUTED — You mix a green from 3 parts blue and 1 part yellow. Enter the total number of parts.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "color_total_parts", "expected": 4, "hint": "3 + 1 = 4 parts in total." }]
      },
      {
        "label": "COMPUTED — In that same mix (3 parts blue, 1 part yellow), enter the percentage of the mix that is blue.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "color_blue_pct", "expected": 75, "hint": "3 of 4 parts is 75 percent." }]
      },
      {
        "label": "The complementary color of blue on the traditional color wheel is: 1) Green 2) Orange 3) Violet 4) Yellow",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "color_comp_blue", "expected": 2, "hint": "Blue and orange sit opposite each other on the color wheel." }]
      },
      {
        "label": "COMPUTED — You mix a pink from 2 parts red and 6 parts white. Enter the percentage of the mix that is red.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "color_pink_pct", "expected": 25, "hint": "2 of 8 parts is 25 percent." }]
      },
      {
        "label": "Adding white to a color makes a: 1) Shade 2) Tint 3) Secondary 4) Complement",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "color_tint", "expected": 2, "hint": "Color + white = tint; color + black = shade." }]
      },
      {
        "label": "COMPUTED — You mix an orange from 2 parts red and 2 parts yellow, then stir in 4 parts white. Enter the total number of parts.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "color_orange_total", "expected": 8, "hint": "2 + 2 + 4 = 8 parts in total." }]
      },
      {
        "label": "A mix turns muddy and dull most often because you: 1) Used too much white 2) Mixed complementary colors together 3) Used a clean brush 4) Mixed on a palette",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "color_muddy", "expected": 2, "hint": "Complements neutralize each other — useful for grays, muddy when unintended." }]
      },
      {
        "label": "Which pair is a warm color and a cool color, in that order? 1) Blue, red 2) Orange, blue 3) Green, violet 4) Violet, yellow",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "color_warm_cool", "expected": 2, "hint": "Orange is warm; blue is cool." }]
      },
      {
        "label": "COMPUTED — A gray is mixed from 1 part blue and 3 parts orange. Enter the percentage of the mix that is orange.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "color_gray_pct", "expected": 75, "hint": "3 of 4 parts is 75 percent." }]
      },
      {
        "label": "An analogous color harmony uses colors that are: 1) Opposite on the wheel 2) Neighbors on the wheel 3) Only black and white 4) All three primaries",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "color_analogous", "expected": 2, "hint": "Analogous colors sit next to each other on the color wheel." }]
      },
      {
        "label": "COMPUTED — You need 12 parts of a violet mixed 1 part red to 1 part blue. Enter how many parts of red you need.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "color_violet_red", "expected": 6, "hint": "Half of 12 parts is 6 parts red (and 6 parts blue)." }]
      }
    ]
  },
  {
    "id": "perspective-lab",
    "title": "Perspective Lab",
    "introHtml": "<p><strong>Case — a road, a row of fence posts, and a standing figure.</strong> Your drawing must put a road into the distance, space the fence posts evenly as they recede, and keep the figure's proportions believable. Work the decisions in order: set the horizon, place the vanishing points, then measure — and check every number before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Horizon first.</strong> Before you draw any object: draw the horizon line at eye level. Every vanishing point sits on it, and objects placed before the horizon exists drift into impossible space. The first scored row is that horizon decision. This lab teaches knowledge only; the app cannot see or grade your drawing.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each measurement on paper before entering it. In perspective, the horizon is the anchor.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "HORIZON CALL — In a perspective drawing, the horizon line represents: 1) The top of the page 2) The viewer's eye level 3) The bottom of the scene 4) The tallest object's height",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "persp_horizon", "expected": 2, "hint": "The horizon line sits at the viewer's eye level, and vanishing points lie on it." }]
      },
      {
        "label": "COMPUTED — Enter the number of vanishing points in one-point perspective.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "persp_one_vp", "expected": 1, "hint": "One-point perspective uses a single vanishing point." }]
      },
      {
        "label": "COMPUTED — Enter the number of vanishing points in two-point perspective.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "persp_two_vp", "expected": 2, "hint": "Two-point perspective uses two vanishing points on the horizon." }]
      },
      {
        "label": "In two-point perspective, the vertical edges of a building: 1) Lean toward the left vanishing point 2) Stay vertical on the page 3) Lean toward the right vanishing point 4) Curve",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "persp_verticals", "expected": 2, "hint": "In one- and two-point perspective, verticals stay vertical; only receding edges aim at vanishing points." }]
      },
      {
        "label": "A box drawn below the horizon line lets the viewer see: 1) Its underside 2) Its top 3) Neither top nor underside 4) Its inside",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "persp_below_horizon", "expected": 2, "hint": "Objects below eye level show their tops; objects above it show their undersides." }]
      },
      {
        "label": "COMPUTED — A figure is drawn 8 heads tall. One head measures 2 cm on the page. Enter the figure's total height in centimeters.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "persp_figure_total", "expected": 16, "hint": "8 heads x 2 cm = 16 cm." }]
      },
      {
        "label": "COMPUTED — A figure 56 cm tall on the page is divided into 8 head-units. Enter the height of one head-unit in centimeters.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "persp_head_unit", "expected": 7, "hint": "56 / 8 = 7 cm per head-unit." }]
      },
      {
        "label": "COMPUTED — Using the same 8-head figure, enter how many head-units down from the top the halfway point of the figure falls.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "persp_halfway", "expected": 4, "hint": "Half of 8 head-units is 4 — about the hips on a standing figure." }]
      },
      {
        "label": "Fence posts spaced evenly along a receding road appear: 1) The same size and spacing all the way back 2) Smaller and closer together as they recede 3) Larger as they recede 4) Randomly sized",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "persp_fence", "expected": 2, "hint": "Equal real-world spacing compresses with distance in perspective." }]
      },
      {
        "label": "A two-point perspective drawing looks stretched and warped. The most likely cause is: 1) The horizon is too light 2) The vanishing points are too close together 3) The pencil is too soft 4) The paper is too large",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "persp_warped", "expected": 2, "hint": "Vanishing points placed too close together distort the drawing; move them farther apart." }]
      },
      {
        "label": "COMPUTED — A rule-of-thirds grid divides the page with 2 vertical and 2 horizontal lines. Enter the number of intersection points where the lines cross.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "persp_thirds", "expected": 4, "hint": "2 vertical x 2 horizontal lines cross at 4 intersection points." }]
      },
      {
        "label": "Receding parallel edges in a perspective drawing appear to: 1) Stay parallel forever 2) Converge toward a vanishing point 3) Spread apart 4) Turn vertical",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "persp_converge", "expected": 2, "hint": "Receding parallels converge toward their vanishing point on the horizon." }]
      }
    ]
  },
  {
    "id": "kiln-glaze-lab",
    "title": "Kiln & Glaze Lab",
    "introHtml": "<p><strong>Case — a shelf of bone-dry pots and one kiln.</strong> Your pinch pots and bowls are dry and fragile, and the studio kiln is free this weekend. Work the decisions in order: handle the dust safely, bisque first, glaze second, and match every cone to the clay — and check every number before you enter it.</p>",
    "taskHtml": "<p><strong>Step 0 — Safety first.</strong> Before any firing decision: dry clay and glaze dust is a silica hazard. Wet-clean surfaces, wear a proper respirator or mask for dusty work, and follow your studio's rules and product labels. The first scored row is that safety decision — get it right before anything else moves. This lab teaches knowledge only; kilns are operated under your studio's supervision and rules.</p><p>Enter the number of the correct option (or the computed value where the row asks for one) for each decision point.</p><p>Work each number on paper before entering it. In firing, the cone is the recipe.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "SAFETY CALL — Dry clay dust covers your work table after trimming. Your call: 1) Sweep it dry into the air 2) Wet-clean it and use a respirator or mask for dusty work 3) Blow it off with a fan 4) Ignore it — clay dust is harmless",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "kiln_safety", "expected": 2, "hint": "Clay and glaze dust is a silica risk — wet-clean and protect your lungs." }]
      },
      {
        "label": "The first firing, which hardens fragile greenware into porous ceramic, is called the: 1) Glaze firing 2) Bisque firing 3) Luster firing 4) Raku firing",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "kiln_bisque_name", "expected": 2, "hint": "The bisque firing comes first and turns greenware into handleable, porous bisqueware." }]
      },
      {
        "label": "A standard bisque firing is usually taken to about: 1) Cone 022 2) Cone 06 to 04 3) Cone 10 4) Cone 12",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "kiln_bisque_cone", "expected": 2, "hint": "Bisque firings typically run cone 06-04, roughly 1830-1945°F." }]
      },
      {
        "label": "COMPUTED — Enter the approximate temperature in degrees Fahrenheit of cone 04, the top of the usual bisque range.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "kiln_cone04_temp", "expected": 1945, "hint": "Cone 04 is about 1945°F (1060°C)." }]
      },
      {
        "label": "Pyrometric cones measure: 1) Temperature alone 2) Heatwork — temperature and time together 3) Kiln size 4) Glaze thickness",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "kiln_heatwork", "expected": 2, "hint": "Cones bend from heatwork, the combined effect of temperature over time." }]
      },
      {
        "label": "COMPUTED — Enter the approximate temperature in degrees Fahrenheit of cone 6, the common mid-fire stoneware glaze target.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "kiln_cone6_temp", "expected": 2232, "hint": "Cone 6 is about 2232°F (1222°C)." }]
      },
      {
        "label": "Glaze left on the foot of a pot during a glaze firing will: 1) Burn away cleanly 2) Melt and fuse the pot to the kiln shelf 3) Make the pot stronger 4) Change color only",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "kiln_glaze_shelf", "expected": 2, "hint": "Molten glaze is glass — a glazed foot fuses to the shelf. Wipe feet clean." }]
      },
      {
        "label": "COMPUTED — After a firing, a kiln typically cools 12 to 24 hours before unloading. Enter the minimum number of cooling hours.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "kiln_cooling_min", "expected": 12, "hint": "The stated cooling range starts at 12 hours." }]
      },
      {
        "label": "When a generic cone chart and your clay maker's printed firing range disagree, you should follow: 1) The generic chart 2) The clay and glaze maker's range 3) Whichever is hotter 4) Whichever is faster",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "kiln_maker_range", "expected": 2, "hint": "The maker's recommended range for your clay and glaze always wins over generic charts." }]
      },
      {
        "label": "Before a bisque firing, pots should be: 1) Still wet and soft 2) Bone-dry 3) Freshly glazed 4) Soaked in water",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "kiln_bone_dry", "expected": 2, "hint": "Bone-dry work avoids steam damage; wet work can crack or explode in the kiln." }]
      },
      {
        "label": "The correct order of the two standard firings is: 1) Glaze firing, then bisque firing 2) Bisque firing, then glaze firing 3) Two glaze firings 4) Two bisque firings",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "kiln_order", "expected": 2, "hint": "Bisque first to harden the clay, then glaze, then the glaze firing." }]
      },
      {
        "label": "COMPUTED — Enter how many firings a typical glazed pot goes through in the standard two-firing cycle.",
        "cells": [""],
        "inputs": [{ "col": 1, "key": "kiln_firing_count", "expected": 2, "hint": "One bisque firing plus one glaze firing equals two." }]
      }
    ]
  }
];
