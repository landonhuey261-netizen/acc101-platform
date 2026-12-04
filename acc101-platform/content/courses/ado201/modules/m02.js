// ado201 - Module 2: Photoshop Review
module.exports = {
  "number": 2,
  "slug": "photoshop-review",
  "title": "Photoshop Review",
  "estTime": "3–4 hours",
  "objectives": [
    "Review non-destructive workflow: layers, masks, Smart Objects, and adjustment layers.",
    "Review selections and masking for clean composites and cut-outs.",
    "Review retouching and colour correction that stay natural and reversible.",
    "Review type, shapes, and effects for design work in Photoshop.",
    "Review export settings for print and web, and diagnose weak Photoshop pieces in your portfolio."
  ],
  "sections": [
    {
      "heading": "Non-Destructive Workflow Is the Whole Game",
      "html": "<p>Professional Photoshop work is built so that any decision can be revised. <strong>Layers</strong> stack like transparent sheets; the Background layer stays untouched while edits happen above it. <strong>Adjustment layers</strong> change brightness, contrast, or colour without altering pixels, and each carries a mask so the change can be limited to part of the image. <strong>Smart Objects</strong> wrap a layer so transforms and filters stay editable instead of baking in.</p>\n<p>Review your own files against this standard. A portfolio piece flattened into one layer with the eraser used for cut-outs cannot be revised, and a client revision request would mean starting over. The review question for every Photoshop piece is simple: could I change my mind about each major decision without rebuilding the file?</p>\n<p>Layer discipline matters at exam speed too. Named layers, groups, and a tidy stack are what let you work quickly inside a 50-minute live-task exam. Practise building files that a stranger could open and understand.</p>"
    },
    {
      "heading": "Selections and Masks",
      "html": "<p>Selections define where an edit applies. The Marquee tools make geometric selections, the Lasso family traces freehand, the Quick Selection and Object Selection tools find subjects automatically, the Magic Wand selects flat colour by tolerance, and the Pen tool draws the most precise paths. Shift adds to a selection, Alt/Option subtracts, and Ctrl/Cmd+D deselects. <strong>Feathering</strong> softens an edge; Select and Mask refines difficult edges such as hair.</p>\n<p>A <strong>layer mask</strong> turns a selection into a permanent, editable decision: black hides, white reveals, grey partly shows, and nothing is deleted. That is why masks beat the Eraser — an erased pixel is gone, a masked pixel is one brushstroke from returning. <strong>Clipping masks</strong> limit a layer to the shape of the layer below, which is how a photo fills text or a shape.</p>\n<p>Review drill: cut a subject out twice, once with the Eraser on a duplicate and once with a mask, then try to restore a wrongly removed edge in each. The mask wins in seconds. That difference is the skill the exam's live tasks measure.</p>"
    },
    {
      "heading": "Retouching and Colour Correction",
      "html": "<p>Retouching removes what is temporary and keeps what is permanent. The Spot Healing Brush handles small blemishes, the Healing Brush samples texture for larger marks, the Clone Stamp copies exact pixels, and Content-Aware Fill removes whole objects. Work on a duplicate layer, remove blemishes and distractions, but keep moles, freckles, and skin texture — plastic skin is the classic beginner tell.</p>\n<p>Colour correction starts with the histogram, which shows where the tones sit. <strong>Levels</strong> fixes exposure quickly by setting black and white points; <strong>Curves</strong> adjusts precisely, including per-channel colour casts. White balance removes casts from mixed lighting. Vibrance is safer than Saturation for portraits because it protects already-saturated colours and skin tones.</p>\n<p>Order matters: correct exposure and white balance first, then retouch, then sharpen last after resizing, checking at 100% zoom. Over-sharpening leaves halos that no later step can remove.</p>"
    },
    {
      "heading": "Type, Shapes, and Design Work",
      "html": "<p>Photoshop is also a design tool. Type layers stay editable until rasterized; character and paragraph settings control tracking, leading, and alignment. Shape layers are vector — they scale without losing quality — and layer styles add strokes, shadows, and glows that stay adjustable. Blend modes change how a layer mixes with those below: Multiply darkens, Screen lightens, Overlay does both by tone.</p>\n<p>For portfolio design pieces, review the basics: Is the type hierarchy clear at a glance? Does one element dominate, or does everything shout at once? Are alignment and spacing consistent, or eyeballed? Design judgement is part of what the ACP Photoshop exam's industry domain tests, and it is visible in every portfolio piece.</p>\n<p>Keep text as text and shapes as shapes in your masters. Flattened, rasterized type cannot be corrected when a client spots a typo — and clients always spot typos.</p>"
    },
    {
      "heading": "Output: Print, Web, and the Master File",
      "html": "<p>Every Photoshop job ends in output settings. For <strong>print</strong>: CMYK colour mode, 300 PPI at final size, TIFF or high-quality PDF, with bleed where the design runs to the edge. For the <strong>web</strong>: sRGB, JPEG at quality 70–80 for photographs, PNG where transparency is needed, sized to the display dimensions. The classic failure — a photo that looks right in Photoshop but dull in a browser — is usually an Adobe RGB file shown in an sRGB world; convert a copy to sRGB for web delivery.</p>\n<p>Always keep the layered PSD master. The master is the revisable source; exports are disposable copies. Name exports by destination so the print file and the web file can never be confused.</p>\n<p>Finish this module by auditing your Photoshop portfolio pieces: non-destructive structure, clean masks, natural retouching, correct exports. Write one fix per piece; the portfolio guide turns those fixes into the revision list.</p>"
    }
  ],
  "keyTerms": [
    {
      "term": "Layer mask",
      "def": "A grayscale control on a layer: black hides, white reveals, grey partly shows; nothing is deleted."
    },
    {
      "term": "Adjustment layer",
      "def": "A layer that changes tone or colour of layers below without altering their pixels."
    },
    {
      "term": "Smart Object",
      "def": "A wrapped layer whose transforms and filters remain editable."
    },
    {
      "term": "Clipping mask",
      "def": "A mask limiting a layer's visibility to the shape of the layer below it."
    },
    {
      "term": "Feather",
      "def": "Softening a selection or mask edge so it blends gradually."
    },
    {
      "term": "Blend mode",
      "def": "How a layer mixes with layers below, such as Multiply (darkens) or Screen (lightens)."
    },
    {
      "term": "Histogram",
      "def": "A graph of the tones in an image, used to judge exposure and clipping."
    },
    {
      "term": "Levels",
      "def": "An adjustment that sets black, white, and midtone points to fix exposure."
    },
    {
      "term": "Curves",
      "def": "A precise tonal adjustment, including per-channel colour correction."
    },
    {
      "term": "Content-Aware Fill",
      "def": "A fill that replaces a selected area with texture sampled from its surroundings."
    },
    {
      "term": "RGB / CMYK",
      "def": "RGB is the screen colour mode; CMYK is the print colour mode."
    },
    {
      "term": "PPI",
      "def": "Pixels per inch; print work is typically prepared at 300 PPI at final size."
    }
  ],
  "video": {
    "title": "Layer Masks Masterclass: Photoshop for Beginners | Lesson 6",
    "embedUrl": "https://www.youtube.com/embed/ht455xW1heQ",
    "note": "Watch the mask workflow closely — black hides, white reveals — and notice how every edit stays reversible.",
    "more": [
      {
        "title": "Photoshop Layers Explained - A Beginner's Guide",
        "url": "https://www.youtube.com/watch?v=iJ5_wwEgYVM"
      },
      {
        "title": "Photoshop for Beginners  - Lesson 4 - Selections",
        "url": "https://www.youtube.com/watch?v=dwCBNmfNVgU"
      },
      {
        "title": "Levels vs Curves in Photoshop - Day 7",
        "url": "https://www.youtube.com/watch?v=iS7ijvctMoA"
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1 — Edited-photo portfolio master.</strong> Open Adobe Photoshop. Open your selected portfolio photo. Duplicate the background layer, correct white balance and exposure with adjustment layers, refine local contrast with masks, and keep every change reversible. Check the histogram for clipped shadows or highlights before moving on. Save/export: save the layered PSD master and export an sRGB JPG proof. Self-check against this checklist before marking it done: the PSD keeps editable layers, skin/edge detail survives 100% zoom, and the JPG opens with the same colour intent. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Photoshop and save the editable source file before exporting. Step 2: Export exactly as specified (save the layered PSD master and export an sRGB JPG proof) and reopen the exported file to confirm it matches the brief. Step 3: Self-check — the PSD keeps editable layers, skin/edge detail survives 100% zoom, and the JPG opens with the same colour intent. If any item fails, fix the source file and export again.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2 — Masking and composite proof.</strong> Open Adobe Photoshop. Place the selected subject onto a new background using a layer mask, refine hair/edges, match light direction and colour temperature, and add a contact shadow so the subject sits in the scene. Save/export: save the layered PSD and export a flattened sRGB JPG proof. Self-check against this checklist before marking it done: the mask can be restored cleanly, edges show no halo at 200%, and shadows match the background light. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Photoshop and save the editable source file before exporting. Step 2: Export exactly as specified (save the layered PSD and export a flattened sRGB JPG proof) and reopen the exported file to confirm it matches the brief. Step 3: Self-check — the mask can be restored cleanly, edges show no halo at 200%, and shadows match the background light. If any item fails, fix the source file and export again.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3 — Retouching without texture loss.</strong> Open Adobe Photoshop. Retouch a portrait or product photo on a duplicate layer: remove distractions with healing/clone tools, even tone with dodge-and-burn on a separate layer, and compare before/after at 100%. Save/export: save the layered PSD and export an sRGB JPG proof. Self-check against this checklist before marking it done: texture remains visible, no repeated clone pattern is obvious, and the retouch still looks like the original subject. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Photoshop and save the editable source file before exporting. Step 2: Export exactly as specified (save the layered PSD and export an sRGB JPG proof) and reopen the exported file to confirm it matches the brief. Step 3: Self-check — texture remains visible, no repeated clone pattern is obvious, and the retouch still looks like the original subject. If any item fails, fix the source file and export again.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4 — Type-in-image treatment.</strong> Open Adobe Photoshop. Create a headline treatment for the portfolio: set live type, clip a photo into the type or use a mask-based reveal, add hierarchy with size/weight, and test legibility at phone size. Save/export: save the layered PSD and export an sRGB JPG proof. Self-check against this checklist before marking it done: type remains live in the PSD, hierarchy reads in two seconds, and the proof is legible at phone size. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Photoshop and save the editable source file before exporting. Step 2: Export exactly as specified (save the layered PSD and export an sRGB JPG proof) and reopen the exported file to confirm it matches the brief. Step 3: Self-check — type remains live in the PSD, hierarchy reads in two seconds, and the proof is legible at phone size. If any item fails, fix the source file and export again.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5 — Print and web export pair.</strong> Open Adobe Photoshop. Prepare two delivery versions from the same PSD: a print copy at final size/300 PPI in the briefed colour mode and a web copy converted to sRGB at portfolio display size. Name files clearly by destination. Save/export: save the PSD master, export print TIFF/PDF as briefed, and export sRGB JPG for web. Self-check against this checklist before marking it done: print dimensions equal inches × PPI, web copy is sRGB, and both exports reopen without colour surprises. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Photoshop and save the editable source file before exporting. Step 2: Export exactly as specified (save the PSD master, export print TIFF/PDF as briefed, and export sRGB JPG for web) and reopen the exported file to confirm it matches the brief. Step 3: Self-check — print dimensions equal inches × PPI, web copy is sRGB, and both exports reopen without colour surprises. If any item fails, fix the source file and export again.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6 — ACP Photoshop timed drill.</strong> Open Adobe Photoshop. Set a 25-minute timer. From a fresh photo, complete a mini brief: correct colour, mask one subject, add a headline, and export web + print proofs. Log every hesitation as a review topic. Save/export: save the drill PSD and export the two proof files. Self-check against this checklist before marking it done: the drill finishes inside time, layers stay organized, exports match the brief, and hesitation topics are written down. The app cannot grade your creative file, so your checklist evidence is the standard.</p>",
      "solution": "<p><strong>Answer:</strong> Step 1: Complete the work in Adobe Photoshop and save the editable source file before exporting. Step 2: Export exactly as specified (save the drill PSD and export the two proof files) and reopen the exported file to confirm it matches the brief. Step 3: Self-check — the drill finishes inside time, layers stay organized, exports match the brief, and hesitation topics are written down. If any item fails, fix the source file and export again.</p>"
    }
  ],
  "quiz": [
    {
      "module": 2,
      "q": "A cut-out edge was removed by mistake. Which method lets you restore it in seconds?",
      "choices": [
        "A layer mask painted back with white",
        "The Eraser used more carefully",
        "Flattening the image and starting over",
        "Increasing the layer opacity"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Masks hide without deleting: white paint reveals the pixels again. (b) is wrong: erased pixels are permanently gone. (c) is wrong: flattening destroys the layered structure the fix needs. (d) is wrong: opacity changes overall transparency, not a specific edge."
    },
    {
      "module": 2,
      "q": "An adjustment layer is preferred over Image > Adjustments because it:",
      "choices": [
        "Makes the file smaller",
        "Changes tone or colour without altering pixels and can be masked or removed",
        "Sharpens the image automatically",
        "Converts the image to CMYK"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Adjustment layers are non-destructive and carry their own masks. (a) is wrong: file size is not the reason; editability is. (c) is wrong: sharpening is a separate filter decision. (d) is wrong: colour mode conversion is a document setting, not an adjustment layer effect."
    },
    {
      "module": 2,
      "q": "To fill headline text with a photograph, you use:",
      "choices": [
        "The Magic Wand on the text",
        "A flattened JPEG of the text",
        "A clipping mask with the photo layer above the text layer",
        "The Crop tool"
      ],
      "answer": 2,
      "explanation": "Correct: (c). A clipping mask limits the photo to the shape of the text below it. (a) is wrong: the Magic Wand selects by colour; it does not clip a layer to text. (b) is wrong: flattened text cannot be edited or clipped cleanly. (d) is wrong: cropping changes canvas size, not layer visibility."
    },
    {
      "module": 2,
      "q": "A photo looks correct in Photoshop but dull in a web browser. The likely cause is:",
      "choices": [
        "The JPEG quality is too high",
        "The image has too many layers",
        "The monitor is too bright",
        "The file is Adobe RGB being displayed in an sRGB environment"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Wide-gamut files lose saturation when shown as sRGB; convert a copy to sRGB for the web. (a) is wrong: higher JPEG quality preserves colour better, not worse. (b) is wrong: exports are flattened; layer count does not affect browser colour. (c) is wrong: monitor brightness shifts everything equally, not saturation alone."
    },
    {
      "module": 2,
      "q": "Which retouching choice keeps a portrait professional?",
      "choices": [
        "Remove temporary blemishes on a duplicate layer and keep permanent features and texture",
        "Blur the skin until pores disappear",
        "Clone one cheek over the other for symmetry",
        "Raise Saturation until skin looks vivid"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Professional retouching is restrained and reversible: temporary flaws out, identity and texture kept. (b) is wrong: plastic skin is the classic over-retouching tell. (c) is wrong: cloned symmetry looks artificial and destroys identity. (d) is wrong: saturation overshoots skin tones; Vibrance is the safer control."
    },
    {
      "module": 2,
      "q": "Levels fixes a flat, washed-out photo mainly by:",
      "choices": [
        "Adding more pixels",
        "Setting black and white points so the tonal range stretches to full contrast",
        "Changing the colour mode",
        "Sharpening edges"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Moving the input sliders to the histogram's ends restores contrast. (a) is wrong: pixel count does not change tonal range. (c) is wrong: colour mode is unrelated to contrast correction. (d) is wrong: sharpening affects edges, not the tonal range."
    },
    {
      "module": 2,
      "q": "Sharpening is applied last in the workflow because:",
      "choices": [
        "It only works on flattened files",
        "It changes the colour mode",
        "It should be judged at final output size, after resizing",
        "It must precede colour correction"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Sharpening halos depend on final size, so it follows resizing and is checked at 100% zoom. (a) is wrong: sharpening works on layers and Smart Objects too. (b) is wrong: sharpening does not touch colour mode. (d) is wrong: colour correction comes first; sharpening finishes."
    },
    {
      "module": 2,
      "q": "A Smart Object is the right choice when you need to:",
      "choices": [
        "Delete the Background layer",
        "Print at 300 PPI",
        "Select flat colour by tolerance",
        "Scale and filter a layer repeatedly without losing quality or editability"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Smart Objects keep transforms and filters editable and non-destructive. (a) is wrong: deleting Background is unrelated to Smart Objects. (b) is wrong: print resolution is a document setting. (c) is wrong: tolerance selection is the Magic Wand's job."
    }
  ],
  "studyGuide": "\n<h3>Module 2 — Photoshop Review: Quick Reference</h3>\n<p><strong>Core idea:</strong> Every decision reversible — layers, masks, Smart Objects, adjustment layers.</p>\n<p><strong>Masks:</strong> Black hides, white reveals. Masks beat the Eraser because nothing is deleted.</p>\n<p><strong>Selections:</strong> Automatic tools for subjects, Pen for precision, Select and Mask for hair. Shift adds, Alt subtracts.</p>\n<p><strong>Colour:</strong> Histogram first; Levels for exposure, Curves for precision; Vibrance over Saturation for skin.</p>\n<p><strong>Retouching:</strong> Temporary flaws out, permanent features and texture kept, always on a duplicate layer.</p>\n<p><strong>Output:</strong> Print = CMYK, 300 PPI, TIFF/PDF. Web = sRGB, JPEG 70–80 or PNG. Keep the layered PSD master.</p>\n<p><strong>Exam link:</strong> The ACP Photoshop exam tests these skills live in the app — drill the clicks, not just the theory.</p>\n"
};
