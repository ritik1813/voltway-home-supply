// JP Pro Supply: saves every landing page lead to this Google Sheet.
// (Kept in the repo 2026-12-22 from the owner's design files; 'source' column added: AD for Google Ads, GS for Google search, etc.)
//
// 1. Open a new Google Sheet. Extensions > Apps Script. Delete what is there and paste this file.
// 2. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone. Deploy and allow access.
// 3. Copy the web app link (ends in /exec) and put it in leadSheetUrl in site/data/business.mjs.
// 4. Fill in the form once yourself and check that a row appears.

var COLUMNS = ['time', 'page', 'name', 'phone', 'type', 'value', 'city', 'for', 'source', 'utm_source', 'utm_campaign', 'utm_term', 'gclid'];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(COLUMNS.concat('status'));
    var p = (e && e.parameter) || {};
    var row = COLUMNS.map(function (c) {
      if (c === 'time') return new Date();
      var v = String(p[c] || '').slice(0, 300);
      return /^[=+\-@]/.test(v) ? "'" + v : v;   // keeps +91 numbers as text and blocks formulas
    });
    sheet.appendRow(row.concat('New'));
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput('ok');
}
