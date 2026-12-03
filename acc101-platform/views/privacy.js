'use strict';

const { layout } = require('./helpers');

/**
 * Public Privacy Policy page (GET /privacy) and the public account
 * deletion page (GET /delete-account). Both are required by the app
 * stores (a public privacy-policy URL, and a web page where people can
 * request account deletion), and the privacy policy is overdue for a
 * live site that takes signups and payments. The text matches what the
 * app actually does: accounts with username + email, course progress,
 * Stripe payments, an AI tutor powered by Anthropic's API, password-reset
 * email through Gmail, hosting on Railway, videos from YouTube. No ads
 * and no third-party analytics.
 */

const SUPPORT_EMAIL = 'collegewithoutcollege@gmail.com';

function privacyPage(user, enrolled) {
  const emailLink = '<a href="mailto:' + SUPPORT_EMAIL + '">' + SUPPORT_EMAIL + '</a>';
  return layout({
    title: 'Privacy Policy',
    user: user || null,
    enrolled: enrolled || [],
    body:
      '<section class="page-head">\n' +
      '  <h1>Privacy Policy</h1>\n' +
      '  <p class="section-sub">What College Without College collects, and why.</p>\n' +
      '</section>\n' +
      '<section class="card">\n' +
      '  <p>College Without College runs collegewithoutcollege.com, a self-paced ' +
      'course site. This policy explains what information we collect and why.</p>\n' +
      '  <h2>What we collect</h2>\n' +
      '  <ul>\n' +
      '    <li><strong>Account information:</strong> your username, email address, and a ' +
      'hashed (scrambled) version of your password. We never store your actual password.</li>\n' +
      '    <li><strong>Learning records:</strong> the classes you enroll in, your quiz, lab, ' +
      'and exam answers and scores, and your gradebook progress. This is what lets the site ' +
      'save your place.</li>\n' +
      '    <li><strong>Purchase records:</strong> which programs you bought and when. Card ' +
      'payments are processed by Stripe; we never see or store your card number.</li>\n' +
      '    <li><strong>AI tutor messages:</strong> questions you type to the built-in tutor are ' +
      'sent to Anthropic\u2019s API to generate answers, along with the lesson context needed ' +
      'to answer. Don\u2019t put personal information in tutor questions.</li>\n' +
      '    <li><strong>Technical basics:</strong> a session cookie that keeps you signed in. ' +
      'We do not use advertising cookies or third-party analytics.</li>\n' +
      '  </ul>\n' +
      '  <h2>How we use it</h2>\n' +
      '  <p>To run your account, save your progress, process purchases, send ' +
      'password-reset emails, and answer tutor questions. We do not sell your ' +
      'information, and we do not use it for advertising.</p>\n' +
      '  <h2>Who else touches it</h2>\n' +
      '  <ul>\n' +
      '    <li><strong>Stripe</strong> processes payments.</li>\n' +
      '    <li><strong>Anthropic</strong> processes AI tutor questions.</li>\n' +
      '    <li><strong>Gmail</strong> sends password-reset email.</li>\n' +
      '    <li><strong>Railway</strong> hosts the site and its database.</li>\n' +
      '    <li><strong>YouTube</strong> serves the lesson videos embedded in modules; ' +
      'YouTube\u2019s own policies apply when a video plays.</li>\n' +
      '  </ul>\n' +
      '  <h2>Your choices</h2>\n' +
      '  <ul>\n' +
      '    <li>You can delete your account from your <a href="/account">account page</a>. ' +
      'Deleting removes your account, learning records, and purchase history from our ' +
      'database. Records we must keep for tax or legal reasons may be retained as ' +
      'required by law.</li>\n' +
      '    <li>You can also request deletion on the <a href="/delete-account">delete ' +
      'account page</a>, or by emailing ' + emailLink + '.</li>\n' +
      '    <li>Questions about this policy: ' + emailLink + '.</li>\n' +
      '  </ul>\n' +
      '  <h2>Children</h2>\n' +
      '  <p>College Without College is intended for adults and older students preparing ' +
      'for careers and certifications. It is not directed at children under 13.</p>\n' +
      '  <h2>Changes</h2>\n' +
      '  <p>If this policy changes, the new version will be posted on this page with a ' +
      'new date.</p>\n' +
      '  <p class="muted">Last updated: December 1, 2026</p>\n' +
      '</section>',
  });
}

/**
 * Public account-deletion page (GET /delete-account). Works logged out:
 * explains the in-app path and the email path, and what deletion does.
 */
function deleteAccountPage(user, enrolled) {
  const emailLink = '<a href="mailto:' + SUPPORT_EMAIL + '">' + SUPPORT_EMAIL + '</a>';
  const inApp = user
    ? '  <p>You are signed in. Go to <a href="/account">My account</a> and use the ' +
      '\u201cDelete my account\u201d form at the bottom of the page.</p>\n'
    : '  <p><a href="/login">Log in</a>, open <a href="/account">My account</a>, and use ' +
      'the \u201cDelete my account\u201d form at the bottom of the page.</p>\n';
  return layout({
    title: 'Delete your account',
    user: user || null,
    enrolled: enrolled || [],
    body:
      '<section class="page-head">\n' +
      '  <h1>Delete your account</h1>\n' +
      '  <p class="section-sub">How to delete your College Without College account and its data.</p>\n' +
      '</section>\n' +
      '<section class="card">\n' +
      '  <h2>Delete it yourself</h2>\n' +
      inApp +
      '  <h2>Or ask us to delete it</h2>\n' +
      '  <p>Email ' + emailLink + ' from the email address on your account and tell us ' +
      'your username. We will delete the account and confirm by email.</p>\n' +
      '  <h2>What deletion does</h2>\n' +
      '  <ul>\n' +
      '    <li>Your account, enrollments, quiz/lab/exam scores, gradebook progress, and ' +
      'AI tutor history are removed from our database.</li>\n' +
      '    <li>Access to any programs you bought ends with the account. Deleting does not ' +
      'refund a purchase \u2014 for a refund, email ' + emailLink + ' first.</li>\n' +
      '    <li>Deletion is permanent. It cannot be undone, and your progress cannot be ' +
      'restored.</li>\n' +
      '    <li>Payment records held by Stripe, and any records we must keep for tax or ' +
      'legal reasons, may be retained as required by law.</li>\n' +
      '  </ul>\n' +
      '  <p>See the <a href="/privacy">Privacy Policy</a> for what we collect and why.</p>\n' +
      '</section>',
  });
}

module.exports = { privacyPage, deleteAccountPage };
