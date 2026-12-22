// JP Pro Supply: saves every lead from https://www.jpprosupply.com/project-quote/ to the Google Sheet
// "JP Pro Supply - Ads landing page leads" and emails an alert for each one (2026-12-22).
// This file is the source of truth for the Apps Script project "JP Pro Supply lead sheet" (bound to that sheet,
// deployed as a web app: execute as the owner, access Anyone). After changing it: paste it into the editor, save,
// then Deploy > Manage deployments > edit > Version: New version > Deploy, which keeps the same /exec link
// (business.leadSheetUrl). A new permission (such as sending email) needs the owner's OK on Google's pop-up.

var COLUMNS = ['time', 'page', 'name', 'phone', 'type', 'value', 'city', 'for', 'source', 'utm_source', 'utm_campaign', 'utm_term', 'gclid'];

function doPost(e) {
  var p = (e && e.parameter) || {};
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(COLUMNS.concat('status'));
    var row = COLUMNS.map(function (c) {
      if (c === 'time') return new Date();
      var v = String(p[c] || '').slice(0, 300);
      return /^[=+\-@]/.test(v) ? "'" + v : v;   // keeps +91 numbers as text and blocks formulas
    });
    sheet.appendRow(row.concat('New'));
  } finally {
    lock.releaseLock();
  }
  // Email alert, sent after the row is saved: a failed email never loses the lead.
  try { sendLeadAlert(p); } catch (err) { console.error('Lead alert failed: ' + err); }
  return ContentService.createTextOutput('ok');
}

// Emails the owner (the account the script runs as) with the lead and one-tap Call / WhatsApp links.
function sendLeadAlert(p) {
  var name = clean(p.name), phone = clean(p.phone);
  if (!name || !phone) return;   // the form always sends both; ignore empty posts
  var dial = phone.replace(/[^0-9+]/g, '');
  var wa = dial.replace(/^\+/, '').replace(/^0/, '');
  if (/^[0-9]{10}$/.test(wa)) wa = '91' + wa;
  var from = [clean(p.source), clean(p.utm_campaign), clean(p['for'])].filter(String).join(' / ');
  var lines = [
    ['Name', name], ['Mobile', phone], ['Project', clean(p.type)], ['Order value', clean(p.value)],
    ['City', clean(p.city)], ['Came from', from]
  ].filter(function (l) { return l[1]; });
  var sheetUrl = SpreadsheetApp.getActiveSpreadsheet().getUrl();
  var html = '<p style="font-size:16px"><b>New lead from jpprosupply.com.</b> Call within 30 minutes.</p>' +
    '<table style="font-size:15px">' + lines.map(function (l) {
      return '<tr><td style="padding:3px 14px 3px 0;color:#555">' + esc(l[0]) + '</td><td><b>' + esc(l[1]) + '</b></td></tr>';
    }).join('') + '</table>' +
    '<p style="font-size:15px"><a href="tel:' + esc(dial) + '">Call ' + esc(phone) + '</a> &nbsp;|&nbsp; ' +
    '<a href="https://wa.me/' + esc(wa) + '">WhatsApp</a> &nbsp;|&nbsp; <a href="' + esc(sheetUrl) + '">Open the lead sheet</a></p>';
  var text = 'New lead from jpprosupply.com. Call within 30 minutes.\n\n' +
    lines.map(function (l) { return l[0] + ': ' + l[1]; }).join('\n') + '\n\nLead sheet: ' + sheetUrl;
  MailApp.sendEmail({
    to: Session.getEffectiveUser().getEmail(),
    subject: 'New lead: ' + name + (p.type ? ' | ' + clean(p.type) : '') + (p.value ? ' | ' + clean(p.value) : ''),
    body: text,
    htmlBody: html,
    name: 'JP Pro Supply website'
  });
}

// Run once from the editor (select testAlert, then Run) to approve email sending and get a sample alert.
function testAlert() {
  sendLeadAlert({ name: 'Test lead (sample alert)', phone: '+91 00000 00000', type: 'Factory or warehouse', value: '₹5–25 lakh', city: 'Gurugram', source: 'TEST' });
}

function clean(v) { return String(v || '').replace(/[\r\n]+/g, ' ').trim().slice(0, 200); }
function esc(v) { return String(v).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
