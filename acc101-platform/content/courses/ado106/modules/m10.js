// ado106 - Module 10: Mobile & Cloud Sync
module.exports = {
  "number": 10,
  "slug": "mobile-and-cloud",
  "title": "Mobile & Cloud Sync",
  "estTime": "2–3 hours",
  "objectives": [
    "Sync selected collections between Classic and cloud Lightroom deliberately.",
    "Edit on mobile and confirm edits return to the desktop catalog.",
    "Manage cloud storage: originals vs Smart Previews and plan limits.",
    "Work offline with downloaded albums and Smart Previews.",
    "Complete a phone-to-desktop round trip and verify the catalog."
  ],
  "sections": [
    {
      "heading": "How Sync Works",
      "html": "<p>Lightroom Classic syncs collections you mark for sync: Classic uploads Smart Previews (not full originals) to the cloud, where cloud Lightroom and mobile apps edit them. Edits sync back to Classic. Photos imported directly into cloud Lightroom upload as originals and download into Classic if sync is enabled.</p>\n<p>Sync is selective by design. Marking every collection for sync floods cloud storage and bandwidth. Sync working sets — current shoots, portfolios — and keep archives local-only.</p>\n"
    },
    {
      "heading": "Editing on Mobile",
      "html": "<p>Cloud Lightroom mobile offers the same core edits (Basic, color, masks on capable devices) with touch controls. Edits made on the road appear in Classic when sync completes. Ratings and flags sync too, so culling on a train is real work, not a draft.</p>\n<p>Mobile screens mislead color and brightness; finalize critical color on a calibrated desktop. Use mobile for culling, rough edits, and sharing; reserve print decisions for the desk.</p>\n"
    },
    {
      "heading": "Storage Realities",
      "html": "<p>Photography plans include limited cloud storage (commonly 20 GB or 1 TB tiers). Cloud originals consume it; Classic-synced Smart Previews historically did not count the same way, but plan terms change — check your plan's current rules. Full storage pauses sync until space frees.</p>\n<p>Manage storage deliberately: delete cloud originals you do not need synced, keep originals on local drives with backups, and treat cloud as a working and sharing space, not your only archive. Cloud sync is not backup: deletions sync too.</p>\n"
    },
    {
      "heading": "Offline Work",
      "html": "<p>Download albums for offline use before travel; Smart Previews let Classic edit with drives disconnected. Edits queue and sync when connectivity returns. Test offline behavior before a trip, not during it.</p>\n<p>Airplane-mode culling is productive if previews exist. Build Smart Previews for travel sets in Classic (Library, then Previews, then Build Smart Previews) so the laptop works without the photo drive.</p>\n"
    },
    {
      "heading": "Module Recap and Common Mistakes",
      "html": "<p><strong>Takeaways:</strong></p>\n<ul>\n<li>Sync selected collections between Classic and cloud Lightroom deliberately.</li>\n<li>Edit on mobile and confirm edits return to the desktop catalog.</li>\n<li>Manage cloud storage: originals vs Smart Previews and plan limits.</li>\n<li>Work offline with downloaded albums and Smart Previews.</li>\n<li>Complete a phone-to-desktop round trip and verify the catalog.</li>\n</ul>\n<div class=\"callout\"><strong>Common mistake:</strong> Treating cloud sync as backup. Deletions and corruption sync too — keep real backups.</div>\n<div class=\"callout\"><strong>Common mistake:</strong> Syncing the entire archive and exhausting storage and bandwidth.</div>\n<p><strong>Ready-to-Work link:</strong> If a phone edit appears in your desktop catalog after sync, you have this module.</p>\n"
    }
  ],
  "keyTerms": [
    {
      "term": "Sync",
      "def": "Keeping photos and edits consistent between Classic, cloud, and mobile."
    },
    {
      "term": "Smart Preview (sync)",
      "def": "The stand-in Classic uploads for synced collections."
    },
    {
      "term": "Cloud original",
      "def": "A full photo file stored in Adobe's cloud from cloud imports."
    },
    {
      "term": "Synced collection",
      "def": "A Classic collection marked to sync to the cloud."
    },
    {
      "term": "Offline album",
      "def": "Cloud photos downloaded to a device for no-connection work."
    },
    {
      "term": "Storage quota",
      "def": "The cloud space limit of your Adobe plan."
    },
    {
      "term": "Sync is not backup",
      "def": "Sync mirrors changes including deletions; backups preserve history."
    },
    {
      "term": "Mobile culling",
      "def": "Flagging and rating on phone/tablet, synced to desktop."
    },
    {
      "term": "Bandwidth",
      "def": "Network capacity consumed by uploads and downloads."
    },
    {
      "term": "Working set",
      "def": "Current photos synced for active work, vs local-only archives."
    },
    {
      "term": "Download originals",
      "def": "Classic option pulling cloud originals to local drives."
    },
    {
      "term": "Plan tiers",
      "def": "Photography plan storage levels such as 20 GB or 1 TB."
    }
  ],
  "video": {
    "title": "Professional Photographers Lightroom Workflow for importing, organizing and backing up",
    "embedUrl": "https://www.youtube.com/embed/Oc4OrF438n8",
    "note": "A professional import-organize-backup workflow across devices. Map your own sync working set while you watch.",
    "more": [
      {
        "title": "Photoshop Express Tutorial - Free Photo Editing App for Android and iPhone",
        "embedUrl": "https://www.youtube.com/embed/aHl02F_w_bk",
        "url": "https://www.youtube.com/watch?v=aHl02F_w_bk",
        "note": "Mobile editing in Express — the phone end of the workflow."
      },
      {
        "title": "Lightroom Classic Tutorial For Beginners - Part 1",
        "embedUrl": "https://www.youtube.com/embed/UGxc4EvVZac",
        "url": "https://www.youtube.com/watch?v=UGxc4EvVZac",
        "note": "Library organization that sync builds on."
      },
      {
        "title": "LIGHTROOM TIPS FOR BEGINNERS - Get started with Adobe Lightroom for photographers.",
        "embedUrl": "https://www.youtube.com/embed/0S_4btxc65Q",
        "url": "https://www.youtube.com/watch?v=0S_4btxc65Q",
        "note": "Beginner tips for keeping libraries manageable."
      }
    ]
  },
  "assignment": [
    {
      "prompt": "<p><strong>Problem 1.</strong> In Lightroom Classic, create a collection named Sync Test with five photos and mark it to sync. Confirm the photos appear in cloud Lightroom (web or mobile).</p>",
      "solution": "<p><strong>Rubric:</strong> All five photos appear in the cloud app; Classic shows the collection as synced.</p>"
    },
    {
      "prompt": "<p><strong>Problem 2.</strong> On mobile or web, rate one photo 5 stars and make an exposure edit on another. Return to Classic and confirm both changes arrived.</p>",
      "solution": "<p><strong>Rubric:</strong> Classic shows the new rating and edit without manual transfer.</p>"
    },
    {
      "prompt": "<p><strong>Problem 3.</strong> Check your Adobe cloud storage usage and plan limit. Write down current usage and what consumes it (cloud originals vs synced previews).</p>",
      "solution": "<p><strong>Rubric:</strong> Your note states usage, limit, and one action to stay within quota.</p>"
    },
    {
      "prompt": "<p><strong>Problem 4.</strong> Build Smart Previews for the Sync Test photos. Disconnect the photo drive (or rename its folder temporarily in a safe test) and edit one photo via Smart Preview. Reconnect and relink if needed.</p>",
      "solution": "<p><strong>Rubric:</strong> Editing worked offline from Smart Previews; after reconnecting, the catalog is healthy with no missing photos.</p>"
    },
    {
      "prompt": "<p><strong>Problem 5.</strong> Delete one photo from the cloud app only if your plan treats it as synced (observe the warning), or instead unsync the collection and confirm cloud copies are removed while local files remain. Choose the safe unsync path.</p>",
      "solution": "<p><strong>Rubric:</strong> After unsyncing, local photos and edits remain intact in Classic — proving sync control without data loss.</p>"
    },
    {
      "prompt": "<p><strong>Problem 6.</strong> Export one round-tripped photo from Classic as roundtrip.jpg and verify the mobile edit is present in the export.</p>",
      "solution": "<p><strong>Rubric:</strong> The export shows the mobile-made edit, completing the phone-to-desktop round trip. Self-check; the app cannot grade photos.</p>"
    }
  ],
  "quiz": [
    {
      "q": "Classic syncs marked collections by uploading:",
      "choices": [
        "Smart Previews for editing in cloud/mobile",
        "Full originals always",
        "Only keywords",
        "Nothing"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Classic syncs Smart Previews; cloud imports upload originals. (b), (c), and (d) misstate sync."
    },
    {
      "q": "Cloud sync is not backup because:",
      "choices": [
        "It is slow",
        "It costs money",
        "Deletions and corruption mirror to all devices; backups preserve history",
        "It needs Wi-Fi"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Mirroring propagates damage. (a), (b), and (d) are not the core reason."
    },
    {
      "q": "Mobile culling ratings:",
      "choices": [
        "Stay on the phone",
        "Sync back to the Classic catalog",
        "Require export",
        "Delete originals"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Ratings and flags sync. (a), (c), and (d) are false."
    },
    {
      "q": "Full cloud storage causes:",
      "choices": [
        "Faster sync",
        "Better color",
        "Automatic backups",
        "Sync pauses until space frees"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Quota exhaustion halts uploads. (a), (b), and (c) are false."
    },
    {
      "q": "Smart Previews enable:",
      "choices": [
        "Printing larger",
        "Skipping import",
        "Editing with original drives disconnected",
        "Deleting originals"
      ],
      "answer": 2,
      "explanation": "Correct: (c). Stand-ins support offline editing. (a), (b), and (d) are false."
    },
    {
      "q": "Final color decisions belong on desktop because:",
      "choices": [
        "Mobile screens mislead brightness and color vs calibrated monitors",
        "Phones lack sliders",
        "Sync forbids it",
        "Exports need desktop"
      ],
      "answer": 0,
      "explanation": "Correct: (a). Display accuracy governs color judgment. (b), (c), and (d) are false."
    },
    {
      "q": "Syncing the entire archive is unwise because it:",
      "choices": [
        "Improves backup",
        "Deletes local files",
        "Speeds culling",
        "Exhausts storage and bandwidth for no working benefit"
      ],
      "answer": 3,
      "explanation": "Correct: (d). Sync working sets, not archives. (a), (b), and (c) are false."
    },
    {
      "q": "Unsyncing a collection:",
      "choices": [
        "Deletes local photos",
        "Removes cloud copies while local files and edits remain",
        "Erases the catalog",
        "Formats drives"
      ],
      "answer": 1,
      "explanation": "Correct: (b). Unsync is safe and reversible. (a), (c), and (d) are false."
    }
  ],
  "studyGuide": "\n<h3>Module 10 — Mobile and Cloud: Quick Reference</h3>\n<p><strong>Core idea:</strong> Sync working sets, cull anywhere, finalize color at the desk, never confuse sync with backup.</p>\n<p><strong>Remember:</strong></p>\n<ul>\n<li>Classic syncs Smart Previews; cloud imports upload originals.</li>\n<li>Ratings and edits round-trip between mobile and desktop.</li>\n<li>Watch storage quota; sync pauses when full.</li>\n<li>Smart Previews and offline albums enable travel work.</li>\n<li>Sync mirrors deletions — backups are separate.</li>\n</ul>\n<p><strong>Watch out:</strong> Treating sync as backup or syncing the whole archive.</p>\n<p><strong>Self-check:</strong> Round-trip one edit phone-to-desktop and export roundtrip.jpg.</p>\n"
};
