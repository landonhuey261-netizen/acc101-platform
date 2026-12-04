// ado105 - Exams
module.exports = {
  "midterm": {
    "title": "Midterm Exam",
    "minutes": 75,
    "coverage": "Modules 1–6",
    "questions": [
      {
        "module": 1,
        "q": "A poster prints with a white sliver on the left edge. The document was set up with correct trim size but artwork stopped at the trim line. The fix is:",
        "choices": [
          "Extend artwork to the 0.125 in bleed guide and export with document bleed",
          "Enlarge the page size",
          "Print on smaller paper",
          "Add a white border"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Bleed artwork past trim prevents white slivers. (b) breaks trim. (c) and (d) do not fix edge color."
      },
      {
        "module": 1,
        "q": "Which tool crops a photo inside its frame without moving the frame?",
        "choices": [
          "Selection tool",
          "Type tool",
          "Direct Selection tool",
          "Hand tool"
        ],
        "answer": 2,
        "explanation": "Correct: (c). The white arrow adjusts content inside frames. (a) moves whole frames. (b) edits text. (d) pans the view."
      },
      {
        "module": 1,
        "q": "A red plus on a text frame during proofing means the PDF will:",
        "choices": [
          "Print extra pages",
          "Omit the overset text that does not fit",
          "Embed fonts twice",
          "Add bleed"
        ],
        "answer": 1,
        "explanation": "Correct: (b). Overset text does not render. (a), (c), and (d) are unrelated."
      },
      {
        "module": 1,
        "q": "Placed images show as previews but the Links panel warns missing. Output will:",
        "choices": [
          "Print perfectly",
          "Convert to CMYK",
          "Add crop marks",
          "Fail or print low-quality previews until relinked"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Missing links must be relinked before output. (a) is false. (b) and (c) are export settings."
      },
      {
        "module": 2,
        "q": "Every subheading must change color across 30 pages. The efficient method is:",
        "choices": [
          "Select each subheading",
          "Find/Change the words",
          "Edit the Subheading paragraph style once",
          "Rebuild the document"
        ],
        "answer": 2,
        "explanation": "Correct: (c). One style edit updates all uses. (a) is manual. (b) changes text, not formatting centrally. (d) is wasteful."
      },
      {
        "module": 2,
        "q": "A paragraph shows Body+ in the styles panel. The plus means:",
        "choices": [
          "Manual overrides sit on top of the Body style",
          "The style is updated",
          "Text is overset",
          "The paragraph is a heading"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Plus marks overrides. (b), (c), and (d) misread the indicator."
      },
      {
        "module": 2,
        "q": "Body text 10 pt with 10 pt leading looks cramped because:",
        "choices": [
          "Fonts are missing",
          "Columns are too wide",
          "Hyphenation is on",
          "Leading should be about 120–145% of font size"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Equal leading crowds lines. (a), (b), and (c) do not set line spacing."
      },
      {
        "module": 2,
        "q": "Double spaces throughout a placed manuscript are cleaned fastest by:",
        "choices": [
          "Retyping",
          "Find/Change replacing two spaces with one",
          "Increasing leading",
          "Adding columns"
        ],
        "answer": 1,
        "explanation": "Correct: (b). Find/Change works document-wide. (a) is slow. (c) and (d) do not fix spacing characters."
      },
      {
        "module": 3,
        "q": "Inserting a page breaks all hand-typed page numbers. The system fix is:",
        "choices": [
          "Page-number markers on parent pages",
          "Retype numbers",
          "Lock the pages",
          "Export spreads"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Markers renumber automatically. (b) repeats the fragile method. (c) and (d) do not number pages."
      },
      {
        "module": 3,
        "q": "Column text lines do not align across a spread. Align body text to:",
        "choices": [
          "The margin",
          "The bleed",
          "The baseline grid set to body leading",
          "The slug"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Baseline alignment evens lines. (a), (b), and (d) are not line guides."
      },
      {
        "module": 3,
        "q": "One page needs a different header. You should:",
        "choices": [
          "Edit the parent",
          "Override that page's header item",
          "Delete all headers",
          "Add a text frame over it"
        ],
        "answer": 1,
        "explanation": "Correct: (b). Overrides handle single-page exceptions. (a) changes every page. (c) removes furniture. (d) duplicates content."
      },
      {
        "module": 4,
        "q": "A 2400-pixel image placed 12 inches wide has effective PPI of:",
        "choices": [
          "300",
          "100",
          "240",
          "200"
        ],
        "answer": 3,
        "explanation": "Correct: (d). 2400 / 12 = 200 PPI. (a) needs 3600 pixels. (b) needs 1200. (c) miscomputes."
      },
      {
        "module": 4,
        "q": "A brand color must match exactly in print and the printer offers a premixed ink. Use:",
        "choices": [
          "RGB swatch",
          "Tint",
          "Spot color swatch",
          "Gradient"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Spots print exact premixed inks. (a) is screen color. (b) lightens a color. (d) blends colors."
      },
      {
        "module": 4,
        "q": "Separations show an unexpected fifth plate. Before export you must:",
        "choices": [
          "Convert the stray spot to process or confirm the extra plate with the printer",
          "Ignore it",
          "Add bleed",
          "Outline text"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Extra plates cost money and may be errors. (b) risks surprise charges. (c) and (d) do not address plates."
      },
      {
        "module": 4,
        "q": "Screen-bright green dulls in CMYK proofing because:",
        "choices": [
          "The monitor is wrong",
          "PPI is low",
          "Fonts are missing",
          "The color sits outside the CMYK gamut"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Gamut limits conversion. (a), (b), and (c) do not dull hue."
      },
      {
        "module": 5,
        "q": "A heading styled by hand is missing from the TOC. Fix by:",
        "choices": [
          "Typing it into the TOC",
          "Applying the heading paragraph style and updating the TOC",
          "Adding a bookmark only",
          "Increasing its size"
        ],
        "answer": 1,
        "explanation": "Correct: (b). TOCs collect styled headings. (a) breaks on next update. (c) aids navigation but not the TOC. (d) does not register it."
      },
      {
        "module": 5,
        "q": "Preface pages i–iv and body from 1 require:",
        "choices": [
          "Sections with separate numbering",
          "Two PDFs",
          "Facing pages off",
          "Spot colors"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Sections define numbering ranges. (b), (c), and (d) do not control numbering."
      },
      {
        "module": 5,
        "q": "Chapter files drift into different body styles. The book-file fix is:",
        "choices": [
          "Email chapters around",
          "Retype chapters",
          "Synchronize styles from one style source",
          "Export each chapter separately forever"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Synchronization enforces shared styles. (a), (b), and (d) preserve drift."
      },
      {
        "module": 6,
        "q": "A table's header row must repeat because:",
        "choices": [
          "It looks formal",
          "Long tables break across pages and readers need column labels",
          "It adds bleed",
          "It embeds fonts"
        ],
        "answer": 1,
        "explanation": "Correct: (b). Repeating headers keep broken tables readable. (a), (c), and (d) miss the function."
      },
      {
        "module": 6,
        "q": "200 badges merged 10 per page produce:",
        "choices": [
          "10 pages",
          "200 pages",
          "2 pages",
          "20 pages"
        ],
        "answer": 3,
        "explanation": "Correct: (d). 200 / 10 = 20 pages. (a), (b), and (c) miscompute."
      },
      {
        "module": 6,
        "q": "The longest merged name overflows its frame. Correct action:",
        "choices": [
          "Ship it",
          "Delete that badge",
          "Enlarge the template frame or shorten data, then re-merge",
          "Shrink the PDF"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Fix template or data and regenerate. (a), (b), and (d) ship or hide the error."
      },
      {
        "module": 1,
        "q": "Facing pages are correct for:",
        "choices": [
          "A magazine with spreads",
          "A single poster",
          "A business card",
          "A web banner"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Spreads suit bound publications. (b), (c), and (d) are single-page pieces."
      },
      {
        "module": 3,
        "q": "The gutter separates:",
        "choices": [
          "Pages",
          "Fonts",
          "Plates",
          "Columns"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Gutters are inter-column spaces. (a), (b), and (c) are other structures."
      },
      {
        "module": 5,
        "q": "Cross-references beat typed page numbers because they:",
        "choices": [
          "Look bolder",
          "Update when content moves",
          "Embed fonts",
          "Add pages"
        ],
        "answer": 1,
        "explanation": "Correct: (b). Live references track targets. (a), (c), and (d) are unrelated."
      },
      {
        "module": 6,
        "q": "Data Merge image fields require:",
        "choices": [
          "@ prefix before the field name",
          "# prefix",
          "% prefix",
          "No marker"
        ],
        "answer": 0,
        "explanation": "Correct: (a). @ marks image fields. (b), (c), and (d) will not place images."
      }
    ]
  },
  "final": {
    "title": "Final Exam",
    "minutes": 120,
    "coverage": "Modules 1–12",
    "questions": [
      {
        "module": 1,
        "q": "Trim size 8.5×11 in with 0.125 in bleed means artwork extends to:",
        "choices": [
          "8.5×11 in exactly",
          "9×12 in",
          "8.75×11.25 in including bleed on all sides",
          "8×10.5 in"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Bleed adds 0.25 in to each dimension total. (a) ignores bleed. (b) overstates. (d) shrinks."
      },
      {
        "module": 2,
        "q": "A style edit fails to change one paragraph. That paragraph likely has:",
        "choices": [
          "Overset text",
          "Manual overrides overriding the style",
          "A missing link",
          "Bleed"
        ],
        "answer": 1,
        "explanation": "Correct: (b). Overrides win over style definitions. (a), (c), and (d) do not block style edits."
      },
      {
        "module": 3,
        "q": "Baseline grid increment should equal:",
        "choices": [
          "Margin size",
          "Headline size",
          "Gutter width",
          "Body leading"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Matching leading aligns lines. (a), (b), and (c) do not govern lines."
      },
      {
        "module": 4,
        "q": "900-pixel image at 6 inches wide gives effective PPI:",
        "choices": [
          "300",
          "90",
          "150",
          "600"
        ],
        "answer": 2,
        "explanation": "Correct: (c). 900 / 6 = 150 PPI. (a) needs 1800 pixels. (b) and (d) miscompute."
      },
      {
        "module": 5,
        "q": "Updating a TOC after edits is done with:",
        "choices": [
          "Layout > Update Table of Contents",
          "File > Package",
          "Type > Find Font",
          "Window > Links"
        ],
        "answer": 0,
        "explanation": "Correct: (a). The Update command regenerates entries. (b), (c), and (d) are other tools."
      },
      {
        "module": 6,
        "q": "Table cell text touches borders. Increase:",
        "choices": [
          "Bleed",
          "Leading only",
          "Page count",
          "Cell insets"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Insets pad cell content. (a), (b), and (c) do not pad cells."
      },
      {
        "module": 7,
        "q": "Text 0.05 in inside trim violates:",
        "choices": [
          "Bleed",
          "The safe area",
          "Slug rules",
          "Imposition"
        ],
        "answer": 1,
        "explanation": "Correct: (b). Safe area keeps content about 0.125–0.25 in inside trim. (a) is outside trim. (c) and (d) are other concepts."
      },
      {
        "module": 7,
        "q": "A 22-page saddle-stitched booklet must become:",
        "choices": [
          "20 or 24 pages",
          "21 or 23 pages",
          "22 is fine",
          "11 pages"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Counts divide by 4. (b) is odd. (c) is false. (d) halves content."
      },
      {
        "module": 7,
        "q": "Preflight flags RGB images in a CMYK job. You should:",
        "choices": [
          "Ignore; printers fix everything",
          "Delete images",
          "Convert or accept conversion knowingly and proof the result",
          "Add spot colors"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Deliberate conversion with proofing is professional. (a) abdicates checking. (b) and (d) harm the job."
      },
      {
        "module": 8,
        "q": "PDF/X-1a differs from PDF/X-4 mainly by:",
        "choices": [
          "Page size",
          "Flattening transparency and converting to CMYK",
          "Removing fonts",
          "Adding links"
        ],
        "answer": 1,
        "explanation": "Correct: (b). X-1a flattens and converts; X-4 keeps live transparency. (a), (c), and (d) are false."
      },
      {
        "module": 8,
        "q": "Total ink 340% where the limit is 300% requires:",
        "choices": [
          "More ink",
          "Larger pages",
          "Spot colors",
          "Reducing rich black/photo ink to meet the limit"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Meet the printer's limit. (a) worsens it. (b) and (c) do not reduce coverage."
      },
      {
        "module": 8,
        "q": "White gaps around black letters after printing suggest:",
        "choices": [
          "Overprint worked",
          "Bleed missing",
          "Knockout with misregistration; black text should overprint",
          "Fonts unembedded"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Overprinting black prevents registration gaps. (a) reverses cause. (b) and (d) show different symptoms."
      },
      {
        "module": 9,
        "q": "Dead links in an exported PDF most likely mean:",
        "choices": [
          "Wrong PDF preset: Print instead of Interactive",
          "Missing bleed",
          "Low PPI",
          "Spot colors"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Print export discards interactivity. (b), (c), and (d) do not kill links."
      },
      {
        "module": 9,
        "q": "A picture book preserving exact design on tablets suits:",
        "choices": [
          "Reflowable EPUB",
          "Print PDF only",
          "Plain text",
          "Fixed-layout EPUB"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Fixed layout preserves designed pages. (a) reflows design away. (b) and (c) are wrong formats."
      },
      {
        "module": 9,
        "q": "Screen-reader navigation depends on:",
        "choices": [
          "Crop marks",
          "Heading order, alt text, and descriptive links",
          "Bleed",
          "Ink limits"
        ],
        "answer": 1,
        "explanation": "Correct: (b). Structure drives accessibility. (a), (c), and (d) are print features."
      },
      {
        "module": 10,
        "q": "Body lines of 30 characters feel choppy because:",
        "choices": [
          "They are below the readable 45–75 character range",
          "Leading is high",
          "Contrast is strong",
          "Fonts embed"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Short lines chop reading rhythm. (b), (c), and (d) do not explain choppiness."
      },
      {
        "module": 10,
        "q": "Labels far from their images violate:",
        "choices": [
          "Repetition",
          "Contrast",
          "Proximity",
          "Imposition"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Related items must group. (a) and (b) are other principles. (d) is print ordering."
      },
      {
        "module": 11,
        "q": "Sending licensed font files to a printer without checking the license risks:",
        "choices": [
          "Better printing",
          "License violation; embed fonts in PDFs instead unless sharing is permitted",
          "Larger bleed",
          "Faster output"
        ],
        "answer": 1,
        "explanation": "Correct: (b). Font licenses restrict file redistribution. (a), (c), and (d) are false benefits."
      },
      {
        "module": 11,
        "q": "A backup proves itself when:",
        "choices": [
          "It exists",
          "It is large",
          "It is old",
          "A test restore opens the project cleanly"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Restorability is the test. (a), (b), and (c) do not prove it."
      },
      {
        "module": 12,
        "q": "Capstone QC finds TOC numbers wrong. The professional response is:",
        "choices": [
          "Ship anyway",
          "Delete the TOC",
          "Update the TOC, re-export, re-verify, and record the fix in the QC report",
          "Blame the printer"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Fix, regenerate, verify, document. (a), (b), and (d) evade responsibility."
      },
      {
        "module": 12,
        "q": "The capstone print PDF must be:",
        "choices": [
          "Single pages in reading order with marks and bleed",
          "Spreads imposed by the student",
          "JPEGs",
          "The .indd file"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Printers impose from reading-order pages. (b), (c), and (d) are wrong deliverables."
      },
      {
        "module": 2,
        "q": "Justified narrow columns show rivers. Remedies include:",
        "choices": [
          "Removing styles",
          "Bigger bleed",
          "Spot colors",
          "Hyphenation and slight column or spacing adjustments"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Hyphenation evens word spacing. (a), (b), and (c) do not fix rivers."
      },
      {
        "module": 4,
        "q": "Converting a spot color to process may:",
        "choices": [
          "Always improve color",
          "Reduce cost but shift brand accuracy; confirm with the printer",
          "Add plates",
          "Embed fonts"
        ],
        "answer": 1,
        "explanation": "Correct: (b). Conversion trades exactness for cost. (a) overpromises. (c) and (d) are false."
      },
      {
        "module": 7,
        "q": "Packaging is required when:",
        "choices": [
          "Handing source files to a printer or collaborator without missing-file surprises",
          "Exporting any PDF",
          "Printing at home",
          "Adding pages"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Packages collect dependencies for transfer. (b), (c), and (d) do not require it."
      },
      {
        "module": 8,
        "q": "Fonts in a print PDF must be:",
        "choices": [
          "Outlined",
          "RGB",
          "Embedded (or subset) so text renders correctly",
          "Spot"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Embedding carries font data. (a) harms text. (b) and (d) are color types."
      },
      {
        "module": 9,
        "q": "Publish Online documents live:",
        "choices": [
          "On your hard drive only",
          "On Adobe hosting under your account, shared by link",
          "In bookstores",
          "On press sheets"
        ],
        "answer": 1,
        "explanation": "Correct: (b). It is hosted sharing, not a file deliverable. (a), (c), and (d) misplace it."
      },
      {
        "module": 10,
        "q": "WCAG AA normal-text contrast is:",
        "choices": [
          "3:1",
          "7:1 for all text",
          "No standard",
          "4.5:1"
        ],
        "answer": 3,
        "explanation": "Correct: (d). AA asks 4.5:1 for normal text. (a) is large-text level. (b) is AAA. (c) is false."
      },
      {
        "module": 11,
        "q": "IDML round-trips can:",
        "choices": [
          "Improve layouts",
          "Embed links",
          "Subtly alter layouts, so the native file stays master",
          "Add bleed"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Interchange can shift details. (a), (b), and (d) are false."
      },
      {
        "module": 12,
        "q": "An honest QC weakness entry names:",
        "choices": [
          "A specific flaw, its evidence, and the fix applied or planned",
          "Perfection",
          "The printer's faults",
          "Nothing"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Specific evidence shows judgment. (b), (c), and (d) evade it."
      },
      {
        "module": 1,
        "q": "Fill Frame Proportionally:",
        "choices": [
          "Stretches images",
          "Embeds fonts",
          "Adds pages",
          "Crops the image to cover the frame without distortion"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Proportional fill covers without stretching. (a) is the error it prevents. (b) and (c) are unrelated."
      },
      {
        "module": 3,
        "q": "Overriding a parent item uses:",
        "choices": [
          "Double-click",
          "Cmd/Ctrl+Shift+click",
          "Delete key",
          "Export"
        ],
        "answer": 1,
        "explanation": "Correct: (b). The modifier-click releases the instance. (a), (c), and (d) do other things."
      },
      {
        "module": 5,
        "q": "Footnotes renumber:",
        "choices": [
          "Automatically as text moves",
          "By hand",
          "Only in PDF",
          "Never"
        ],
        "answer": 0,
        "explanation": "Correct: (a). InDesign manages footnote numbering. (b) is the manual method. (c) and (d) are false."
      },
      {
        "module": 6,
        "q": "Merged output page count mismatches records. This signals:",
        "choices": [
          "Success",
          "Better quality",
          "Skipped or duplicated records needing investigation",
          "Correct bleed"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Count mismatches reveal merge errors. (a), (b), and (d) misread the signal."
      },
      {
        "module": 7,
        "q": "Slug area content:",
        "choices": [
          "Prints on finished pieces",
          "Holds job notes outside bleed that never appear on finished pieces",
          "Is the safe area",
          "Replaces crop marks"
        ],
        "answer": 1,
        "explanation": "Correct: (b). Slug notes stay off the product. (a), (c), and (d) misdefine it."
      },
      {
        "module": 8,
        "q": "Separations Preview Ink Limit view flags:",
        "choices": [
          "Missing fonts",
          "Dead links",
          "Overset text",
          "Areas exceeding total ink coverage"
        ],
        "answer": 3,
        "explanation": "Correct: (d). It highlights over-limit ink. (a), (b), and (c) are other checks."
      },
      {
        "module": 9,
        "q": "Descriptive link text replaces click here because:",
        "choices": [
          "It is shorter",
          "It embeds fonts",
          "Screen-reader users navigate by link text out of context",
          "It prints better"
        ],
        "answer": 2,
        "explanation": "Correct: (c). Link lists must make sense alone. (a), (b), and (d) miss the purpose."
      },
      {
        "module": 10,
        "q": "Two font families maximum mainly protects:",
        "choices": [
          "Clear hierarchy roles",
          "Bleed",
          "Imposition",
          "Ink limits"
        ],
        "answer": 0,
        "explanation": "Correct: (a). Few families keep roles distinct. (b), (c), and (d) are unrelated."
      },
      {
        "module": 11,
        "q": "A delivery note omitting PDF standard causes:",
        "choices": [
          "Faster printing",
          "Better color",
          "Automatic PDF/X",
          "Printer questions, delays, or wrong output"
        ],
        "answer": 3,
        "explanation": "Correct: (d). Missing specs stall production. (a), (b), and (c) are false."
      },
      {
        "module": 12,
        "q": "Capstone images at 300 effective PPI satisfy:",
        "choices": [
          "Screen viewing",
          "Print sharpness at placed size",
          "Link function",
          "TOC accuracy"
        ],
        "answer": 1,
        "explanation": "Correct: (b). PPI governs print sharpness. (a) needs less. (c) and (d) are separate checks."
      },
      {
        "module": 4,
        "q": "Overprint Preview reveals:",
        "choices": [
          "How inks interact when printed, including overprints",
          "File size",
          "Link status",
          "Page count"
        ],
        "answer": 0,
        "explanation": "Correct: (a). It simulates print ink behavior. (b), (c), and (d) are other panels' data."
      }
    ]
  }
};
