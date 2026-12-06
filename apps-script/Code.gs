/**
 * ISCON PANIPURI — Google Sheets form backend (Google Apps Script Web App).
 *
 * Receives POSTs from the website's four forms, validates them server-side,
 * blocks spam and duplicates, and appends a row to the matching worksheet.
 * Setup: see README.md > "Google Sheets integration".
 */

var TZ = 'Asia/Kolkata';
var MIN_FILL_MS = 3000;          // faster than this = bot
var DUPLICATE_WINDOW_S = 600;    // same content within 10 min = duplicate
var MAX_PER_MOBILE_PER_HOUR = 5; // simple rate limit

var SHEETS = {
  franchise: {
    name: 'Franchise_Enquiries',
    prefix: 'FR',
    headers: ['Enquiry ID', 'Submission Date', 'Submission Time', 'Full Name', 'Mobile', 'WhatsApp', 'Email', 'State', 'City', 'PIN Code', 'Cart Model', 'Investment Budget', 'Preferred Location', 'Existing Commercial Location', 'Business Experience', 'Starting Timeline', 'Message', 'Consent', 'Status', 'Admin Remarks'],
    required: ['fullName', 'mobile', 'email', 'state', 'city', 'consent'],
    row: function (d, id, now) {
      return [id, date_(now), time_(now), d.fullName, d.mobile, d.whatsapp, d.email, d.state, d.city, d.pin, d.cartModel, d.budget, d.preferredLocation, d.hasLocation, d.experience, d.timeline, d.message, d.consent, 'NEW', ''];
    },
  },
  general: {
    name: 'General_Enquiries',
    prefix: 'GE',
    headers: ['Enquiry ID', 'Submission Date', 'Name', 'Mobile', 'Email', 'Enquiry Type', 'Message', 'Status'],
    required: ['name', 'mobile', 'email', 'enquiryType', 'message'],
    row: function (d, id, now) {
      return [id, dateTime_(now), d.name, d.mobile, d.email, d.enquiryType, d.message, 'NEW'];
    },
  },
  location: {
    name: 'Location_Partners',
    prefix: 'LP',
    headers: ['Enquiry ID', 'Submission Date', 'Name', 'Mobile', 'Email', 'State', 'City', 'Location Address', 'Property Type', 'Available Space', 'Message', 'Status'],
    required: ['name', 'mobile', 'email', 'state', 'city', 'address', 'propertyType'],
    row: function (d, id, now) {
      return [id, dateTime_(now), d.name, d.mobile, d.email, d.state, d.city, d.address, d.propertyType, d.space, d.message, 'NEW'];
    },
  },
  feedback: {
    name: 'Customer_Feedback',
    prefix: 'FB',
    headers: ['Feedback ID', 'Submission Date', 'Customer Name', 'Mobile', 'Location', 'Product', 'Rating', 'Review', 'Publishing Consent', 'Approval Status'],
    required: ['customerName', 'location', 'rating', 'review'],
    row: function (d, id, now) {
      return [id, dateTime_(now), d.customerName, d.mobile, d.location, d.product, Number(d.rating), d.review, d.publishConsent === 'Yes' ? 'Yes' : 'No', 'PENDING'];
    },
  },
};

/* ------------------------------------------------------------------ */

function doPost(e) {
  try {
    var d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var cfg = SHEETS[d.formType];
    if (!cfg) return json_({ ok: false, error: 'Unknown form.' });

    // Spam checks. Bots get a fake success so they do not retry.
    if (d.website) return json_({ ok: true, id: 'OK' });
    if (Number(d.elapsedMs) < MIN_FILL_MS) return json_({ ok: false, error: 'That was very fast. Please wait a moment and submit again.' });

    d = clean_(d);
    var err = validate_(d, cfg);
    if (err) return json_({ ok: false, error: err });

    var cache = CacheService.getScriptCache();
    var reqKey = 'req_' + String(d.requestId || '').slice(0, 64);
    var prior = d.requestId && cache.get(reqKey);
    if (prior) return json_({ ok: true, id: prior }); // retried request: return the original ID

    var hash = hash_(d.formType + '|' + JSON.stringify(cfg.row(d, '', new Date(0))));
    if (cache.get('dup_' + hash)) return json_({ ok: false, error: 'We have already received this submission. Our team will contact you soon.' });

    if (d.mobile) {
      var rateKey = 'rate_' + d.mobile;
      var count = Number(cache.get(rateKey) || 0);
      if (count >= MAX_PER_MOBILE_PER_HOUR) return json_({ ok: false, error: 'Too many submissions from this number. Please try again later or message us on WhatsApp.' });
      cache.put(rateKey, String(count + 1), 3600);
    }

    var lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      var now = new Date();
      var id = nextId_(cfg.prefix, now);
      var sheet = getSheet_(cfg);
      sheet.appendRow(cfg.row(d, id, now).map(safe_));
    } finally {
      lock.releaseLock();
    }

    cache.put('dup_' + hash, '1', DUPLICATE_WINDOW_S);
    if (d.requestId) cache.put(reqKey, id, DUPLICATE_WINDOW_S);
    notify_(cfg, d, id);
    return json_({ ok: true, id: id });
  } catch (ex) {
    console.error(ex);
    return json_({ ok: false, error: 'Something went wrong on our side. Please try again or message us on WhatsApp.' });
  }
}

/** Health check: open the Web App URL in a browser to confirm it is live. */
function doGet() {
  return json_({ ok: true, service: 'ISCON PANIPURI forms' });
}

/** Run once from the editor: creates all four sheets with headers and formatting. */
function setup() {
  Object.keys(SHEETS).forEach(function (k) { getSheet_(SHEETS[k]); });
}

/* ------------------------------------------------------------------ */

function validate_(d, cfg) {
  for (var i = 0; i < cfg.required.length; i++) {
    if (!d[cfg.required[i]]) return 'Please fill in all required fields.';
  }
  if (d.formType === 'franchise' && d.consent !== 'Yes') return 'Please accept the privacy policy to continue.';
  var mobileRe = /^(\+?91)?[6-9]\d{9}$/;
  if (d.mobile && !mobileRe.test(d.mobile.replace(/[\s-]/g, ''))) return 'Please enter a valid 10-digit Indian mobile number.';
  if (d.whatsapp && !mobileRe.test(d.whatsapp.replace(/[\s-]/g, ''))) return 'Please enter a valid WhatsApp number.';
  if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) return 'Please enter a valid email address.';
  if (d.pin && !/^[1-9]\d{5}$/.test(d.pin)) return 'Please enter a valid 6-digit PIN code.';
  if (d.rating && !/^[1-5]$/.test(d.rating)) return 'Please choose a rating from 1 to 5.';
  return null;
}

/** Trim, stringify and cap every field. */
function clean_(d) {
  var out = {};
  Object.keys(d).forEach(function (k) {
    out[k] = String(d[k] == null ? '' : d[k]).trim().slice(0, 2000);
  });
  return out;
}

/** Stop spreadsheet formula injection (values starting with = + - @). */
function safe_(v) {
  return typeof v === 'string' && /^[=+\-@]/.test(v) ? "'" + v : v;
}

function getSheet_(cfg) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(cfg.name);
  if (sh) return sh;
  sh = ss.insertSheet(cfg.name);
  var n = cfg.headers.length;
  sh.getRange(1, 1, 1, n).setValues([cfg.headers])
    .setFontWeight('bold').setFontColor('#fbf5e9').setBackground('#0e3b2c').setVerticalAlignment('middle');
  sh.setRowHeight(1, 32);
  sh.setFrozenRows(1);
  sh.getRange(1, 1, sh.getMaxRows(), n).createFilter();
  sh.getRange(2, 1, sh.getMaxRows() - 1, n).setNumberFormat('@').setWrap(true).setVerticalAlignment('top'); // plain text keeps phone numbers intact
  sh.setColumnWidths(1, n, 160);
  cfg.headers.forEach(function (h, i) {
    if (/Message|Experience|Review|Address|Remarks/.test(h)) sh.setColumnWidth(i + 1, 320);
  });
  // Status dropdown for the team.
  var statusCol = cfg.headers.indexOf('Status') + 1 || cfg.headers.indexOf('Approval Status') + 1;
  var options = cfg.prefix === 'FB' ? ['PENDING', 'APPROVED', 'REJECTED'] : ['NEW', 'CONTACTED', 'IN DISCUSSION', 'CONVERTED', 'CLOSED'];
  sh.getRange(2, statusCol, sh.getMaxRows() - 1, 1)
    .setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(options, true).setAllowInvalid(false).build());
  return sh;
}

/** IDs like FR-20261206-0001; the counter is per form, per day, under the script lock. */
function nextId_(prefix, now) {
  var props = PropertiesService.getScriptProperties();
  var day = Utilities.formatDate(now, TZ, 'yyyyMMdd');
  var key = 'seq_' + prefix + '_' + day;
  var n = Number(props.getProperty(key) || 0) + 1;
  props.setProperty(key, String(n));
  return prefix + '-' + day + '-' + ('000' + n).slice(-4);
}

function date_(d) { return Utilities.formatDate(d, TZ, 'yyyy-MM-dd'); }
function time_(d) { return Utilities.formatDate(d, TZ, 'HH:mm:ss'); }
function dateTime_(d) { return Utilities.formatDate(d, TZ, 'yyyy-MM-dd HH:mm:ss'); }

function hash_(s) {
  return Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s));
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

/**
 * Optional email alert. Set a Script Property NOTIFY_EMAIL (Project Settings >
 * Script properties) to receive an email for each new submission.
 */
function notify_(cfg, d, id) {
  var to = PropertiesService.getScriptProperties().getProperty('NOTIFY_EMAIL');
  if (!to) return;
  try {
    var body = Object.keys(d)
      .filter(function (k) { return ['website', 'elapsedMs', 'requestId', 'formType'].indexOf(k) < 0 && d[k]; })
      .map(function (k) { return k + ': ' + d[k]; }).join('\n');
    MailApp.sendEmail(to, 'New ' + cfg.name.replace('_', ' ') + ' — ' + id, body + '\n\nOpen the spreadsheet to manage it.');
  } catch (ex) {
    console.error('Email failed', ex);
  }
}
