// ado113 — Scenario labs.
// Each lab pairs a hands-on project in the real Adobe app (exported file + self-check rubric) with auto-graded decision rows.
// Each row is checked on a single numeric input in column 1: an option number or a computed value.
module.exports = [
  {
    "id": "fresco-illustration-asset",
    "title": "Fresco Illustration Asset: Layers, Brushes & Export",
    "introHtml": "<p><strong>Scenario — the first piece of your design asset set.</strong> You will build a layered Fresco illustration that later feeds your Express post. Work in the real Adobe Fresco app, export the specified files, and use the decision rows to check your judgment. This app cannot see or grade your artwork, so judge the exported files against the rubric honestly.</p>",
    "taskHtml": "<p><strong>Step 0 — Rights first.</strong> Use only a reference photo you took or may use. If your reference is someone else's photo, keep the piece as private practice and redraw from your own reference before sharing.</p><p><strong>Hands-on task.</strong> Open Adobe Fresco. Create a 3000 × 3000 pixel document named Asset-Illustration. Build three layers: background, main shapes, details. Sketch with a pixel brush, ink one element with a vector brush, and paint one area with a live watercolor brush, then dry that layer. Export a PNG named asset-illustration.png and, for the vector element, an SVG named asset-badge.svg.</p><p><strong>Self-check rubric.</strong> Layers separate background, shapes, and details; vector edges are clean; watercolor edges look intentional; the PNG opens outside Fresco; the SVG scales without blurring.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "RIGHTS CALL — Your reference photo came from a stranger's social post. Before sharing the illustration, what do you do? 1) Share it because you painted over it 2) Keep it as private practice and redraw from your own or licensed reference before sharing 3) Share it after deleting the photo layer 4) Share it with a small credit line",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "fresco_illustration_asset_1",
            "expected": 2,
            "hint": "Painting over a photo does not transfer its rights. Private practice is fine; shared work needs your own or licensed reference."
          }
        ]
      },
      {
        "label": "COMPUTED — Your canvas is 3000 pixels wide and you print at 300 pixels per inch. How many inches wide is the print? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "fresco_illustration_asset_2",
            "expected": 10,
            "hint": "3000 ÷ 300 = 10 inches."
          }
        ]
      },
      {
        "label": "DECISION — The background needs to change color but the character must not. How is your file organized? 1) Everything on one layer 2) Background, shapes, and details on separate layers 3) Character merged into the background 4) Details locked inside the background layer",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "fresco_illustration_asset_3",
            "expected": 2,
            "hint": "Separate layers let the background change alone. One merged layer forces repainting everything."
          }
        ]
      },
      {
        "label": "DECISION — One element is a badge that must print large and stay sharp. Which brush type finishes it? 1) Pixel brush 2) Vector brush 3) Live watercolor brush 4) Eraser",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "fresco_illustration_asset_4",
            "expected": 2,
            "hint": "Vector art scales without blurring, which is what a badge needs. Pixel and live brushes are fixed-resolution."
          }
        ]
      },
      {
        "label": "DECISION — Your watercolor sky keeps bleeding into the mountains you just painted. What stops the blending? 1) More water flow 2) Dry Layer 3) A bigger brush 4) Higher opacity",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "fresco_illustration_asset_5",
            "expected": 2,
            "hint": "Dry Layer stops the wet reaction so new strokes sit on top instead of stirring the paint below."
          }
        ]
      },
      {
        "label": "DECISION — You must erase part of a textured stroke while keeping its rough edge. What do you use? 1) A soft round eraser 2) The Touch Shortcut to turn the current brush into an eraser 3) Undo until the stroke vanishes 4) A white brush over the mistake",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "fresco_illustration_asset_6",
            "expected": 2,
            "hint": "The Touch Shortcut eraser keeps the brush's edge and texture. A soft eraser or white paint changes the look."
          }
        ]
      },
      {
        "label": "DECISION — The badge element is finished. Which export keeps it scalable for print and web? 1) JPG 2) PNG at small size 3) SVG 4) A screenshot",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "fresco_illustration_asset_7",
            "expected": 3,
            "hint": "SVG stores vector math and scales cleanly. JPG and small PNGs are fixed-resolution."
          }
        ]
      },
      {
        "label": "COMPUTED — You add a loop of 12 frames playing at 12 frames per second. How many seconds long is the loop? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "fresco_illustration_asset_8",
            "expected": 1,
            "hint": "12 frames ÷ 12 frames per second = 1 second."
          }
        ]
      },
      {
        "label": "DECISION — You need to hide part of the photo layer but may want it back later. What do you use? 1) Eraser 2) Layer mask 3) Delete the layer 4) Paint over it with background color",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "fresco_illustration_asset_9",
            "expected": 2,
            "hint": "A mask hides without deleting, so the hidden part can return. Erasing and deleting destroy it."
          }
        ]
      },
      {
        "label": "DECISION — Painted areas look wrong beside the photo. What fixes the match fastest? 1) Sample colors from the photo with the eyedropper 2) Add more texture everywhere 3) Raise every layer's opacity 4) Change the canvas size",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "fresco_illustration_asset_10",
            "expected": 1,
            "hint": "Sampling the photo's own colors makes painted areas sit naturally beside photographed ones."
          }
        ]
      },
      {
        "label": "DECISION — You exported asset-illustration.png. What proves the export worked? 1) The Fresco thumbnail looks fine 2) The PNG opens outside Fresco and matches the canvas 3) The file name is long 4) The cloud document saved",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "fresco_illustration_asset_11",
            "expected": 2,
            "hint": "Exports are proven by opening the exported file itself, outside the app that made it."
          }
        ]
      },
      {
        "label": "DECISION — Final rubric check: the SVG blurs when enlarged. What does that tell you? 1) The badge was exported as pixels, not vectors; re-export the vector element as SVG 2) SVG files always blur 3) The screen is at fault 4) Nothing; ship it",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "fresco_illustration_asset_12",
            "expected": 1,
            "hint": "Blur on enlargement means fixed-resolution pixels. The vector element must be exported as SVG to scale cleanly."
          }
        ]
      }
    ]
  },
  {
    "id": "capture-to-express-post",
    "title": "Capture to Express: Pattern, Brand Kit & Captioned Video",
    "introHtml": "<p><strong>Scenario — turning captured assets into finished social content.</strong> You will capture a pattern and colors with Adobe Capture, build a branded post and a short captioned video in Adobe Express, and export both. This app cannot grade your designs; the rubric and decision rows are your quality control.</p>",
    "taskHtml": "<p><strong>Step 0 — Rights first.</strong> Photograph textures and scenes you own or may use. Do not capture another brand's logo as your asset, and use only music you have rights to in the video.</p><p><strong>Hands-on task.</strong> Open Adobe Capture and capture one pattern and one color theme from your photo; save both to a library named Asset-Set. Open Adobe Express, start a square post, apply your brand kit, use the captured pattern or colors, and download social-post.png. Then build a three-scene vertical video with captions you correct by hand and export social-video.mp4.</p><p><strong>Self-check rubric.</strong> Pattern repeat shows no obvious seams; every template placeholder is replaced; brand colors and fonts match; captions match the audio word for word; both exports open and play outside Express.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "RIGHTS CALL — The best texture photo includes a store's logo. What is the safe call? 1) Capture the logo as your pattern 2) Capture a different texture you have rights to use 3) Capture it and change the color 4) Capture it since you took the photo",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capture_to_express_post_1",
            "expected": 2,
            "hint": "Owning the photo does not grant rights to the logo in it. Capture original textures instead."
          }
        ]
      },
      {
        "label": "DECISION — Your pattern preview shows a visible seam where tiles meet. What do you adjust? 1) The crop and rotation until the tile hides its edges 2) The file name 3) The library name 4) Nothing; seams add character",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capture_to_express_post_2",
            "expected": 1,
            "hint": "Pattern tiling is fixed by adjusting crop and rotation until the repeat hides its edges."
          }
        ]
      },
      {
        "label": "DECISION — The captured pattern does not appear in Express. What did you skip? 1) Saving the capture to a named library and confirming it synced 2) Restarting the phone 3) Renaming the post 4) Adding more scenes",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capture_to_express_post_3",
            "expected": 1,
            "hint": "Assets reach other apps through saved, synced libraries. Confirm the asset appears before you need it."
          }
        ]
      },
      {
        "label": "COMPUTED — Your square post is 1080 × 1080. You resize it to a vertical story at 1080 wide with a 9:16 ratio. What is the story height in pixels? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capture_to_express_post_4",
            "expected": 1920,
            "hint": "1080 × 16 ÷ 9 = 1920 pixels."
          }
        ]
      },
      {
        "label": "DECISION — The resized story wraps your headline onto three lines and covers the product. What now? 1) Post it; resize is automatic 2) Fix the layout in the resized copy before posting 3) Delete the headline 4) Post the square version to stories instead",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capture_to_express_post_5",
            "expected": 2,
            "hint": "Resize creates a draft. Wrapped text and bad crops must be fixed in the resized copy."
          }
        ]
      },
      {
        "label": "DECISION — Your post still shows the template's stock headline. What is the correct call? 1) Post it; templates are finished designs 2) Replace every placeholder with your own words and images 3) Cover the headline with a sticker 4) Post it since the layout looks polished",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capture_to_express_post_6",
            "expected": 2,
            "hint": "A template is a starting point. Unreplaced placeholders mean the design is not yours or finished."
          }
        ]
      },
      {
        "label": "DECISION — The brand kit applies last month's logo. What do you fix first? 1) The brand kit itself, then reapply it 2) Each post by hand forever 3) The export format 4) The caption text",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capture_to_express_post_7",
            "expected": 1,
            "hint": "Fix the kit once and every design using it becomes consistent. Hand-fixing posts repeats the error."
          }
        ]
      },
      {
        "label": "COMPUTED — Your video has 3 scenes of 4 seconds each. How many seconds long is the video? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capture_to_express_post_8",
            "expected": 12,
            "hint": "3 × 4 = 12 seconds."
          }
        ]
      },
      {
        "label": "DECISION — Auto-captions wrote the wrong price. What is the safe call? 1) Post; most captions are right 2) Correct the caption text to match the audio before exporting 3) Remove captions entirely 4) Post since viewers can hear",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capture_to_express_post_9",
            "expected": 2,
            "hint": "Captions are part of the message. Wrong numbers mislead, and removing captions excludes viewers."
          }
        ]
      },
      {
        "label": "DECISION — You want a favorite song in the video. What must be true before export? 1) The clip is short 2) You credit the artist 3) You have rights to the music, such as a library track under its terms 4) The video is not monetized",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capture_to_express_post_10",
            "expected": 3,
            "hint": "Short clips and credits do not replace music rights. Use library or licensed tracks and note the source."
          }
        ]
      },
      {
        "label": "DECISION — Which export pair matches the deliverables? 1) PNG for the post and MP4 for the video 2) MP4 for the post and PNG for the video 3) Two screenshots 4) A PDF for both",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capture_to_express_post_11",
            "expected": 1,
            "hint": "Still posts export as PNG; videos export as MP4. Screenshots lose quality and motion."
          }
        ]
      },
      {
        "label": "DECISION — Final rubric check: the MP4 plays but captions lag one scene behind. What do you do? 1) Ship it; captions exist 2) Fix caption timing, re-export, and watch the new file 3) Ship it with a note 4) Remove the audio",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "capture_to_express_post_12",
            "expected": 2,
            "hint": "Lagging captions fail the rubric. Fix timing, re-export, and verify the exported file."
          }
        ]
      }
    ]
  },
  {
    "id": "firefly-poster-ethics",
    "title": "Firefly Poster: Prompts, Fill & Honest Disclosure",
    "introHtml": "<p><strong>Scenario — a generated poster for the asset set.</strong> You will generate a poster image in Adobe Firefly, edit it with Generative Fill and Expand, and finish it in Express with a clear AI disclosure. This app cannot grade your image; your rubric and these decisions carry the quality and the honesty.</p>",
    "taskHtml": "<p><strong>Step 0 — Disclosure first.</strong> Decide now how the finished poster will disclose AI use, in words a viewer will actually see. Never remove safety information or falsify what an image claims.</p><p><strong>Hands-on task.</strong> Open Adobe Firefly. Generate a poster background with a prompt naming subject, setting, style, and lighting; refine it by changing one element at a time. Use Generative Fill to remove one distraction and Generative Expand to widen the image. Finish the poster in Adobe Express, add your disclosure, and download firefly-poster.jpg.</p><p><strong>Self-check rubric.</strong> Prompt elements are deliberate; filled and expanded areas survive full-size inspection; headline text is readable; the disclosure is visible; the JPG opens outside Express.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "DISCLOSURE CALL — The generated poster looks like a real photo of a place that does not exist. Before posting, what do you do? 1) Post it as a photo 2) Add a clear disclosure that the image is AI-generated 3) Hide the disclosure in tiny text 4) Post it without a note since it is pretty",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "firefly_poster_ethics_1",
            "expected": 2,
            "hint": "Realistic AI images need clear, visible disclosure so viewers are not misled."
          }
        ]
      },
      {
        "label": "DECISION — The first generation is close but the lighting is wrong. How do you refine? 1) Rewrite the whole prompt randomly 2) Change the lighting element only and generate again 3) Generate twenty unrelated prompts 4) Accept it and fix lighting in the caption",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "firefly_poster_ethics_2",
            "expected": 2,
            "hint": "Changing one element at a time teaches which words did the work and converges fastest."
          }
        ]
      },
      {
        "label": "COMPUTED — Your poster image is 1920 pixels wide at a 16:9 ratio. What is its height in pixels? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "firefly_poster_ethics_3",
            "expected": 1080,
            "hint": "1920 × 9 ÷ 16 = 1080 pixels."
          }
        ]
      },
      {
        "label": "COMPUTED — In this scenario you have 25 generative credits and each test generation costs 1 credit. You run 6 test generations. How many credits remain? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "firefly_poster_ethics_4",
            "expected": 19,
            "hint": "25 − 6 = 19 credits remain."
          }
        ]
      },
      {
        "label": "DECISION — Generative Fill removed the trash can but also changed a nearby sign's words. What is the correct call? 1) Ship it; the trash can is gone 2) Regenerate or repair the sign area; compare before and after at full size 3) Crop the sign out without checking the layout 4) Ship it since nobody reads signs",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "firefly_poster_ethics_5",
            "expected": 2,
            "hint": "Fill can quietly alter nearby details. Before-and-after comparison at full size catches it."
          }
        ]
      },
      {
        "label": "DECISION — Expand invented a building edge with garbled lettering. What do you do? 1) Ship it; edges do not matter 2) Regenerate, choose a different crop, or cover the area with design elements after inspecting at full size 3) Shrink the image so nobody sees 4) Add more text over it",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "firefly_poster_ethics_6",
            "expected": 2,
            "hint": "Invented edges must survive full-size inspection, especially where lettering or accuracy matters."
          }
        ]
      },
      {
        "label": "DECISION — The image came from a partner model, not a Firefly model. Before selling work containing it, what do you check? 1) Nothing; all Firefly output shares terms 2) The partner model's own terms for commercial use 3) The image's file size 4) Whether it looks realistic",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "firefly_poster_ethics_7",
            "expected": 2,
            "hint": "Partner models carry their own terms. Commercial use depends on which model made the image."
          }
        ]
      },
      {
        "label": "DECISION — Your text effect makes the headline word unreadable. What is the fix? 1) A busier material 2) A shorter word, bolder letters, or simpler material so the word reads at a glance 3) Smaller text 4) More effects on other words",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "firefly_poster_ethics_8",
            "expected": 2,
            "hint": "Text effects succeed only when the word still reads. Simplify until it does."
          }
        ]
      },
      {
        "label": "RIGHTS CALL — A client asks you to remove a safety warning sign from a product photo. What is the safe call? 1) Remove it; the client asked 2) Refuse that edit and offer an honest alternative layout 3) Remove it and add the warning in tiny text 4) Remove it since Fill makes it easy",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "firefly_poster_ethics_9",
            "expected": 2,
            "hint": "AI cleanup must not hide safety information or falsify what a product photo claims."
          }
        ]
      },
      {
        "label": "DECISION — You used a reference image you have no rights to, and the result closely copies its style and composition. What is the correct call? 1) Ship it; generation changed it 2) Regenerate from your own prompt or licensed reference before sharing 3) Ship it with credit 4) Ship it since references are private",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "firefly_poster_ethics_10",
            "expected": 2,
            "hint": "A reference you cannot use can pull output toward someone else's work. Regenerate from material you may use."
          }
        ]
      },
      {
        "label": "DECISION — Which finished file and note complete the deliverable? 1) firefly-poster.jpg with a visible AI disclosure 2) A screenshot with no note 3) The raw generation with hidden disclosure 4) A JPG labeled as a photograph",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "firefly_poster_ethics_11",
            "expected": 1,
            "hint": "The deliverable is the exported poster plus a disclosure viewers can actually see."
          }
        ]
      },
      {
        "label": "DECISION — Final rubric check: the poster is beautiful but the disclosure is missing. What is the verdict? 1) Ship it; beauty passes 2) Not finished: add the disclosure, re-export, and verify 3) Ship it and disclose later 4) Ship it to small audiences only",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "firefly_poster_ethics_12",
            "expected": 2,
            "hint": "Disclosure is part of the rubric. Missing disclosure means the work is not finished."
          }
        ]
      }
    ]
  }
];
