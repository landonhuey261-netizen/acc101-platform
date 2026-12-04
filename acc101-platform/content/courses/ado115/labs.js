// ado115 — Scenario labs.
// Each lab pairs a hands-on project in the real Adobe app (exported file + self-check rubric) with auto-graded decision rows.
// Each row is checked on a single numeric input in column 1: an option number or a computed value.
module.exports = [
  {
    "id": "build-semantic-page",
    "title": "Build a Semantic Page: Skeleton, Headings & Alt Text",
    "introHtml": "<p><strong>Scenario — your first real web page.</strong> You will build a semantic HTML page in Dreamweaver and judge it in a browser. This app cannot run or grade your code, so the browser and the rubric are your judges.</p>",
    "taskHtml": "<p><strong>Step 0 — Accessibility first.</strong> Plan landmarks, heading order, link text, and alt text before styling anything. Structure is accessibility, not decoration.</p><p><strong>Hands-on task.</strong> Open Adobe Dreamweaver in your defined site. Build index.html with doctype, lang, title, meta viewport, and header, nav, main, and footer landmarks. Write one h1, section headings, two lists, descriptive links, and one image with real alt text. Preview in a browser, validate the HTML, and fix every error.</p><p><strong>Self-check rubric.</strong> Skeleton validates; headings outline the page; links name their destinations; alt text conveys purpose; the page reads correctly with images off.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "ACCESSIBILITY CALL — You skipped landmarks to save time and the page looks fine. What is the safe call? 1) Ship it; looks are what matter 2) Add landmarks now; structure is how screen reader users navigate 3) Add landmarks if someone complains 4) Replace landmarks with bold text",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "build_semantic_page_1",
            "expected": 2,
            "hint": "Visual layout does not help screen reader navigation. Semantic structure is part of building correctly."
          }
        ]
      },
      {
        "label": "DECISION — Which order builds a valid page skeleton? 1) Body, head, doctype, html 2) Doctype, html, head, body 3) Head, body, html, doctype 4) Html, body, head, doctype",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "build_semantic_page_2",
            "expected": 2,
            "hint": "The skeleton order is doctype, html, head, then body. Browsers guess when it is wrong, and guesses differ."
          }
        ]
      },
      {
        "label": "DECISION — The browser tab shows “index” as the page name. What is missing? 1) A human-readable title element 2) A bigger heading 3) A favicon only 4) A background color",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "build_semantic_page_3",
            "expected": 1,
            "hint": "The title element names the page in tabs, bookmarks, and search results. Write it for humans."
          }
        ]
      },
      {
        "label": "DECISION — Your headings jump from h1 to h4 for size. What is the correct fix? 1) Keep it; size is the point 2) Use heading levels in order and style size with CSS 3) Make everything h1 4) Replace headings with bold paragraphs",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "build_semantic_page_4",
            "expected": 2,
            "hint": "Heading levels form the outline assistive technology navigates. Size belongs to CSS."
          }
        ]
      },
      {
        "label": "COMPUTED — Your page has 1 h1, 3 h2 elements, and 2 h3 elements. How many headings outline the page? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "build_semantic_page_5",
            "expected": 6,
            "hint": "1 + 3 + 2 = 6 headings."
          }
        ]
      },
      {
        "label": "DECISION — Five links say “click here.” What is the safe call? 1) Keep them; context is visible 2) Rewrite each to name its destination 3) Keep them and add title attributes 4) Keep them since links are underlined",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "build_semantic_page_6",
            "expected": 2,
            "hint": "Screen readers list links out of context. Descriptive link text is required, not polish."
          }
        ]
      },
      {
        "label": "DECISION — A decorative divider image gets announced as “divider-final.png.” What is the fix? 1) Better file name 2) Empty alt text so screen readers skip it 3) Larger alt text 4) Remove the image's width",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "build_semantic_page_7",
            "expected": 2,
            "hint": "Decorative images get empty alt text. File names are not descriptions."
          }
        ]
      },
      {
        "label": "DECISION — Your photo's alt text reads “IMG_2041.” What should it say? 1) The file name is fine 2) The image's purpose, such as “Students glazing pots in the studio” 3) “Photo” 4) Nothing; delete alt entirely",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "build_semantic_page_8",
            "expected": 2,
            "hint": "Alt text conveys purpose in words. File names and vague labels fail the reader."
          }
        ]
      },
      {
        "label": "DECISION — A file is named About Us.html. What problem awaits at publishing? 1) None 2) Spaces and capitals break or uglify links on many servers; rename to about-us.html 3) The page loads faster 4) Browsers require spaces",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "build_semantic_page_9",
            "expected": 2,
            "hint": "Lowercase hyphenated names survive servers. Rename inside Dreamweaver so links update."
          }
        ]
      },
      {
        "label": "COMPUTED — In this scenario your photo is 6 MB and you compress it to 600 KB. About how many times smaller is the compressed file? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "build_semantic_page_10",
            "expected": 10,
            "hint": "6 MB is about 6000 KB; 6000 ÷ 600 = 10 times smaller."
          }
        ]
      },
      {
        "label": "DECISION — The validator reports an unclosed tag. What is the correct call? 1) Ignore it; browsers cope 2) Fix it and revalidate until clean 3) Remove the element 4) Add more tags to balance",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "build_semantic_page_11",
            "expected": 2,
            "hint": "Browsers guess around errors differently. Fix and revalidate so rendering is predictable."
          }
        ]
      },
      {
        "label": "DECISION — Final rubric check: the page looks right but fails validation. Verdict? 1) Ship it; looks pass 2) Not finished: fix errors, revalidate, and preview again 3) Ship it to desktop users 4) Ship it since Dreamweaver previewed fine",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "build_semantic_page_12",
            "expected": 2,
            "hint": "Validation is part of the rubric. Preview alone never proves a page."
          }
        ]
      }
    ]
  },
  {
    "id": "responsive-layout-lab",
    "title": "Responsive Layout Lab: Box Model, Grid & Breakpoints",
    "introHtml": "<p><strong>Scenario — one page that survives every screen.</strong> You will style your page with the box model, flexbox, and grid, then make it responsive with mobile-first media queries. This app cannot run your code; browser resizing and the rubric decide.</p>",
    "taskHtml": "<p><strong>Step 0 — Accessibility first.</strong> Check color contrast and keep code order logical before polishing layout. Visual order must match reading and keyboard order.</p><p><strong>Hands-on task.</strong> Open style.css in Dreamweaver. Set box-sizing: border-box, center a content column, lay out the header with flexbox and cards with grid, then add two min-width media queries. Resize the browser from phone to desktop widths and fix the worst overflow. Save style.css and preview every page that uses it.</p><p><strong>Self-check rubric.</strong> No horizontal overflow at phone width; contrast passes; focus order matches visual order; cards reflow cleanly at each breakpoint.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "ACCESSIBILITY CALL — Brand-color text on white fails contrast checks. What is the safe call? 1) Ship it; the brand color is fixed 2) Darken the text or change the pairing until contrast passes 3) Ship it since most users can read it 4) Ship it with larger footer text",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "responsive_layout_lab_1",
            "expected": 2,
            "hint": "Low contrast excludes low-vision readers. Adjust the pairing and keep brand color for accents."
          }
        ]
      },
      {
        "label": "COMPUTED — A box has 600px content width, 20px padding on each side, and 2px borders on each side. What is its total width in pixels under the default box model? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "responsive_layout_lab_2",
            "expected": 644,
            "hint": "600 + 20 + 20 + 2 + 2 = 644 pixels."
          }
        ]
      },
      {
        "label": "DECISION — Widths keep surprising you when padding changes. What setting makes declared width include padding and borders? 1) box-sizing: border-box 2) display: inline 3) margin: auto 4) position: absolute",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "responsive_layout_lab_3",
            "expected": 1,
            "hint": "border-box makes the declared width the total width, ending the surprise."
          }
        ]
      },
      {
        "label": "DECISION — A navigation bar needs items in one row, evenly spaced. Which tool fits? 1) Grid 2) Flexbox 3) A table 4) Floats on every item",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "responsive_layout_lab_4",
            "expected": 2,
            "hint": "Flexbox arranges one direction and aligns along both axes, ideal for nav bars."
          }
        ]
      },
      {
        "label": "DECISION — A card gallery needs rows and columns controlled together. Which tool fits? 1) Flexbox with manual breaks 2) Grid 3) Inline elements 4) Line breaks",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "responsive_layout_lab_5",
            "expected": 2,
            "hint": "Grid controls rows and columns together, which is what a gallery needs."
          }
        ]
      },
      {
        "label": "DECISION — Items touch each other at the container edges. What spaces them cleanly? 1) Margins on every item 2) Gap on the container 3) Empty elements between items 4) Larger fonts",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "responsive_layout_lab_6",
            "expected": 2,
            "hint": "Gap spaces items from the container without edge collapse problems."
          }
        ]
      },
      {
        "label": "DECISION — Where does a breakpoint belong? 1) At a famous device's width 2) Where the layout actually breaks 3) Every 100 pixels 4) Only at desktop width",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "responsive_layout_lab_7",
            "expected": 2,
            "hint": "Breakpoints follow layout behavior, not device lists. Add one where the design breaks."
          }
        ]
      },
      {
        "label": "COMPUTED — A grid container is 1240px wide with three equal columns and two 20px gaps. How wide is each column in pixels? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "responsive_layout_lab_8",
            "expected": 400,
            "hint": "1240 − 40 = 1200; 1200 ÷ 3 = 400 pixels."
          }
        ]
      },
      {
        "label": "DECISION — Mobile-first CSS uses which media condition to add complexity as screens widen? 1) max-width 2) min-width 3) print only 4) No condition",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "responsive_layout_lab_9",
            "expected": 2,
            "hint": "Mobile-first styles small screens first, then min-width queries enhance wider layouts."
          }
        ]
      },
      {
        "label": "RIGHTS CALL — To save space you hid the phone number on mobile. What is the safe call? 1) Keep it hidden; the menu is crowded 2) Redesign so essential contact information stays reachable on mobile 3) Hide it since desktop shows it 4) Put it inside an image",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "responsive_layout_lab_10",
            "expected": 2,
            "hint": "Hiding essentials on the most-used devices fails the page's purpose. Redesign instead."
          }
        ]
      },
      {
        "label": "DECISION — Keyboard focus jumps illogically because visual order differs from code order. What is the fix? 1) Ship it; mouse users are fine 2) Keep code order logical and let layout follow it 3) Remove focus outlines 4) Reorder visually only",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "responsive_layout_lab_11",
            "expected": 2,
            "hint": "Reading and focus order come from code order. Structure first, layout second."
          }
        ]
      },
      {
        "label": "DECISION — Final rubric check: the page overflows sideways at phone width. Verdict? 1) Ship it; desktop is perfect 2) Not finished: fix fluid widths and retest at phone width 3) Ship it with a rotate-phone note 4) Ship it since overflow is minor",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "responsive_layout_lab_12",
            "expected": 2,
            "hint": "Phone overflow is a rubric failure. Fix and retest before publishing."
          }
        ]
      }
    ]
  },
  {
    "id": "forms-and-publishing",
    "title": "Forms & Publishing: Labels, Validation & Going Live",
    "introHtml": "<p><strong>Scenario — a signup form that respects its users, published safely.</strong> You will build an accessible form in Dreamweaver, test it by keyboard, and publish your site. This app cannot run your code or submit your form; your browser tests and rubric are the standard.</p>",
    "taskHtml": "<p><strong>Step 0 — Privacy first.</strong> Collect only data the task needs, and never collect personal data over an unencrypted connection.</p><p><strong>Hands-on task.</strong> Create signup.html in Dreamweaver with a schedule table using header cells and a form where every field has a linked label, related fields use fieldset and legend, and required fields are marked. Test the form by keyboard only. Then publish the site files, open the live page on phone and desktop, and confirm every link, image, and style loaded.</p><p><strong>Self-check rubric.</strong> Every field has a label; errors are text, not color alone; the form completes by keyboard; the live page matches the local page; a dated backup exists.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "rows": [
      {
        "label": "SAFETY CALL — Your live form sends personal data over an unencrypted connection. What is the safe call? 1) Keep it; the form works 2) Do not collect personal data until the form submits over HTTPS 3) Keep it since the site is small 4) Keep it with a fine-print warning",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "forms_and_publishing_1",
            "expected": 2,
            "hint": "Personal data needs encrypted transport. A working insecure form is a liability."
          }
        ]
      },
      {
        "label": "DECISION — A field's label text sits beside it but clicking the text does nothing. What is missing? 1) Matching for and id attributes linking label and field 2) A larger font 3) A placeholder 4) A border",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "forms_and_publishing_2",
            "expected": 1,
            "hint": "Linked labels focus their fields and name them for screen readers. Unlinked text does neither."
          }
        ]
      },
      {
        "label": "DECISION — The form uses placeholder text instead of labels. Why does that fail? 1) Placeholders are ugly 2) Placeholders vanish while typing and are not labels 3) Placeholders load slowly 4) It does not fail",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "forms_and_publishing_3",
            "expected": 2,
            "hint": "Placeholder hints disappear and never name the field for assistive technology."
          }
        ]
      },
      {
        "label": "DECISION — The email field is a plain text input. What improves it? 1) type=email for keyboards and basic validation 2) A password type 3) A checkbox 4) Removing the label",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "forms_and_publishing_4",
            "expected": 1,
            "hint": "The right input type reduces errors before validation runs."
          }
        ]
      },
      {
        "label": "DECISION — Radio options announce without their question. What structure is missing? 1) Fieldset with a legend naming the group 2) More radio buttons 3) A table 4) Bold text",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "forms_and_publishing_5",
            "expected": 1,
            "hint": "Fieldset and legend announce the group question with its options."
          }
        ]
      },
      {
        "label": "COMPUTED — Your form has 8 fields and 3 are marked required. How many fields are optional? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "forms_and_publishing_6",
            "expected": 5,
            "hint": "8 − 3 = 5 optional fields."
          }
        ]
      },
      {
        "label": "DECISION — Errors are shown only by turning fields red. What must change? 1) Nothing; red is universal 2) Add text error messages tied to the fields 3) Use a brighter red 4) Remove validation",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "forms_and_publishing_7",
            "expected": 2,
            "hint": "Color alone excludes color-blind users and screen readers. Errors need words."
          }
        ]
      },
      {
        "label": "DECISION — Keyboard focus is invisible on your buttons. What is the fix? 1) Remove outlines for cleanliness 2) Restore a clear visible focus style 3) Add more buttons 4) Rely on hover styles",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "forms_and_publishing_8",
            "expected": 2,
            "hint": "Visible focus is how keyboard users know where they are. Never remove it without a replacement."
          }
        ]
      },
      {
        "label": "DECISION — You uploaded index.html but the live page has no styles or images. What went wrong? 1) The server is broken 2) Only the HTML was uploaded; CSS and images must publish with the same folder structure 3) Browsers block CSS 4) The page needs more headings",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "forms_and_publishing_9",
            "expected": 2,
            "hint": "Publishing moves the whole structure. Missing CSS and image files leave a bare page."
          }
        ]
      },
      {
        "label": "COMPUTED — Your site has index.html, about.html, signup.html, style.css, and 3 images. How many files must publish for the site to work? (Enter the number.)",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "forms_and_publishing_10",
            "expected": 7,
            "hint": "3 pages + 1 stylesheet + 3 images = 7 files."
          }
        ]
      },
      {
        "label": "DECISION — Before a big update to the live site, what protects you? 1) Confidence 2) A dated backup tested locally before publishing 3) Updating at midnight 4) Deleting old files first",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "forms_and_publishing_11",
            "expected": 2,
            "hint": "Backups and local testing make updates reversible. Confidence does not."
          }
        ]
      },
      {
        "label": "DECISION — Final rubric check: the live page differs from your local page. Verdict? 1) Ship it; local was right 2) Not finished: find the missing or stale file, republish, and verify live 3) Ship it since visitors will not compare 4) Ship it after clearing your cache only",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "forms_and_publishing_12",
            "expected": 2,
            "hint": "The live page is the product. Verify it on real devices before calling the work done."
          }
        ]
      }
    ]
  }
];
