/**
 * ─────────────────────────────────────────────────────────────────────────
 *  LEAD FORM HANDLER — Google Apps Script
 *
 *  Receives a submission from the portfolio contact form, appends it as a row
 *  to your Google Sheet, and emails you the details as a table.
 *
 *  SETUP (see README.md → "Contact form" for the full walkthrough):
 *    1. Open your Sheet → Extensions → Apps Script
 *    2. Delete the sample code, paste this whole file, and Save
 *    3. Edit SHARED_TOKEN below to any random string you like
 *    4. Deploy → New deployment → type "Web app"
 *         Execute as:      Me
 *         Who has access:  Anyone
 *    5. Authorise when prompted, then copy the /exec URL it gives you
 *    6. Put that URL in VITE_LEAD_ENDPOINT and the token in VITE_LEAD_TOKEN
 * ─────────────────────────────────────────────────────────────────────────
 */

/** Your sheet, from the URL you gave me. */
var SHEET_ID = '16An2Zujvh8JHWJ7cb2iizMA7jGc0NZQ4ypGnk8MRVYM';

/** Where the notification email goes. */
var NOTIFY_EMAIL = 'deepaktechsol@gmail.com';

/**
 * Must match VITE_LEAD_TOKEN in the site's environment variables.
 * NOTE: this is a spam speed bump, not a secret — the site is public, so the
 * token ships inside the JavaScript bundle and a determined person can read
 * it. It only stops drive-by bots that POST to random endpoints.
 */
var SHARED_TOKEN = 'CHANGE-ME-to-any-random-string';

/** Column order. Change it here and the header row follows automatically. */
var COLUMNS = [
  'Timestamp', 'Name', 'Email', 'Phone', 'Company',
  'Service', 'Budget', 'Message', 'Source',
];

/* ── Entry points ──────────────────────────────────────────────────────── */

/** Lets you confirm the deployment works by opening the /exec URL in a browser. */
function doGet() {
  return jsonResponse({ ok: true, message: 'Lead endpoint is live.' });
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: 'Empty request body.' });
    }

    var data = JSON.parse(e.postData.contents);

    if (SHARED_TOKEN && data.token !== SHARED_TOKEN) {
      return jsonResponse({ ok: false, error: 'Unauthorised.' });
    }

    // Honeypot: real people never see or fill this field. Bots do.
    // Reply with success so the bot does not retry with a different payload.
    if (data.website) {
      return jsonResponse({ ok: true });
    }

    if (!data.name || !data.email || !data.message) {
      return jsonResponse({ ok: false, error: 'Missing required fields.' });
    }

    var lead = {
      timestamp: new Date(),
      name:    String(data.name    || '').slice(0, 200),
      email:   String(data.email   || '').slice(0, 200),
      phone:   String(data.phone   || '').slice(0, 60),
      company: String(data.company || '').slice(0, 200),
      service: String(data.service || '').slice(0, 120),
      budget:  String(data.budget  || '').slice(0, 120),
      message: String(data.message || '').slice(0, 5000),
      source:  String(data.source  || '').slice(0, 300),
    };

    appendRow_(lead);
    sendNotification_(lead);

    return jsonResponse({ ok: true });
  } catch (err) {
    // Surface the failure in Apps Script → Executions, but never leak details
    // of the internals back to the browser.
    console.error(err);
    return jsonResponse({ ok: false, error: 'Server error.' });
  }
}

/* ── Sheet ─────────────────────────────────────────────────────────────── */

function appendRow_(lead) {
  var sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];

  // Write the header row once, on the first submission into an empty sheet.
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(COLUMNS);
    sheet.getRange(1, 1, 1, COLUMNS.length)
      .setFontWeight('bold')
      .setBackground('#f1f5f9');
    sheet.setFrozenRows(1);
  }

  sheet.appendRow([
    lead.timestamp, lead.name, lead.email, lead.phone, lead.company,
    lead.service, lead.budget, lead.message, lead.source,
  ]);
}

/* ── Email ─────────────────────────────────────────────────────────────── */

function sendNotification_(lead) {
  var rows = [
    ['Name', lead.name],
    ['Email', lead.email],
    ['Phone', lead.phone || '—'],
    ['Company', lead.company || '—'],
    ['Service', lead.service],
    ['Budget', lead.budget],
    ['Received', Utilities.formatDate(lead.timestamp, Session.getScriptTimeZone(), 'dd MMM yyyy, HH:mm')],
  ];

  var tableRows = rows.map(function (r) {
    return '<tr>' +
      '<td style="padding:10px 14px;border:1px solid #e2e8f0;background:#f8fafc;' +
      'font-weight:600;color:#0f172a;width:140px;">' + escapeHtml_(r[0]) + '</td>' +
      '<td style="padding:10px 14px;border:1px solid #e2e8f0;color:#334155;">' +
      escapeHtml_(r[1]) + '</td></tr>';
  }).join('');

  var html =
    '<div style="font-family:-apple-system,Segoe UI,Roboto,sans-serif;max-width:640px;">' +
      '<h2 style="margin:0 0 4px;color:#0f172a;font-size:20px;">New project enquiry</h2>' +
      '<p style="margin:0 0 20px;color:#64748b;font-size:14px;">' +
        'From your portfolio contact form.</p>' +
      '<table style="border-collapse:collapse;width:100%;font-size:14px;">' +
        tableRows +
      '</table>' +
      '<h3 style="margin:24px 0 8px;color:#0f172a;font-size:15px;">Project details</h3>' +
      '<div style="padding:14px;border:1px solid #e2e8f0;border-radius:8px;' +
        'background:#f8fafc;color:#334155;font-size:14px;line-height:1.6;' +
        'white-space:pre-wrap;">' + escapeHtml_(lead.message) + '</div>' +
      '<p style="margin:24px 0 0;color:#94a3b8;font-size:12px;">' +
        'Reply to this email to answer ' + escapeHtml_(lead.name) + ' directly.</p>' +
    '</div>';

  MailApp.sendEmail({
    to: NOTIFY_EMAIL,
    subject: 'New enquiry: ' + lead.name + ' — ' + (lead.service || 'Project'),
    htmlBody: html,
    // Hitting reply in Gmail goes straight to the prospect.
    replyTo: lead.email,
    name: 'Portfolio Lead Form',
  });
}

/* ── Helpers ───────────────────────────────────────────────────────────── */

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function escapeHtml_(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
