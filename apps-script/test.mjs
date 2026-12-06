// Runs Code.gs in Node with mocked Google services. Usage: node apps-script/test.mjs
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import vm from 'node:vm'

const rows = {}
const store = new Map()
const props = new Map()
const range = new Proxy({}, { get: () => () => range })
const sheet = (name) => ({ appendRow: (r) => (rows[name] ??= []).push(r), ...Object.fromEntries(['getRange', 'setRowHeight', 'setFrozenRows', 'setColumnWidths', 'setColumnWidth'].map((k) => [k, () => range])), getMaxRows: () => 1000 })
const sheets = {}
const ctx = {
  console,
  SpreadsheetApp: {
    getActiveSpreadsheet: () => ({ getSheetByName: (n) => sheets[n], insertSheet: (n) => (sheets[n] = sheet(n)) }),
    newDataValidation: () => range,
  },
  CacheService: { getScriptCache: () => ({ get: (k) => store.get(k) ?? null, put: (k, v) => store.set(k, v) }) },
  PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => props.get(k) ?? null, setProperty: (k, v) => props.set(k, v) }) },
  LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
  Utilities: {
    formatDate: (d, _tz, f) => (f === 'yyyyMMdd' ? '20261206' : '2026-12-06'),
    computeDigest: (_a, s) => createHash('sha256').update(s).digest(),
    base64Encode: (b) => Buffer.from(b).toString('base64'),
    DigestAlgorithm: {},
  },
  ContentService: { createTextOutput: (s) => ({ s, setMimeType() { return JSON.parse(s) } }), MimeType: {} },
  MailApp: { sendEmail() {} },
}
vm.createContext(ctx)
vm.runInContext(readFileSync(new URL('./Code.gs', import.meta.url), 'utf8'), ctx)
const post = (o) => ctx.doPost({ postData: { contents: JSON.stringify({ elapsedMs: 9000, ...o }) } })

const franchise = { formType: 'franchise', fullName: 'Test User', mobile: '9876543210', email: 'a@b.co', state: 'Gujarat', city: 'Ahmedabad', consent: 'Yes', message: '=HYPERLINK("x")' }

let r = post({ ...franchise, requestId: 'r1' })
assert.equal(r.ok, true)
assert.equal(r.id, 'FR-20261206-0001')
const row = rows.Franchise_Enquiries[0]
assert.equal(row[18], 'NEW')
assert.equal(row[16], "'=HYPERLINK(\"x\")", 'formula injection must be neutralised')

assert.deepEqual(post({ ...franchise, requestId: 'r1' }), { ok: true, id: 'FR-20261206-0001' }, 'retry returns same id')
assert.equal(post({ ...franchise, requestId: 'r2' }).ok, false, 'same content = duplicate')
assert.equal(rows.Franchise_Enquiries.length, 1)

assert.equal(post({ ...franchise, mobile: '12345', requestId: 'r3' }).ok, false, 'bad mobile')
assert.equal(post({ ...franchise, consent: 'No', requestId: 'r4' }).ok, false, 'consent required')
assert.equal(post({ ...franchise, elapsedMs: 500, requestId: 'r5' }).ok, false, 'too fast')
assert.equal(post({ ...franchise, website: 'spam', requestId: 'r6' }).id, 'OK', 'honeypot fakes success')
assert.equal(rows.Franchise_Enquiries.length, 1, 'honeypot writes nothing')

r = post({ formType: 'feedback', customerName: 'A', location: 'Other / not listed', rating: '5', review: 'Great', requestId: 'f1' })
assert.equal(r.id, 'FB-20261206-0001')
assert.equal(rows.Customer_Feedback[0][9], 'PENDING')
assert.equal(post({ formType: 'feedback', customerName: 'A', location: 'X', rating: '9', review: 'x', requestId: 'f2' }).ok, false, 'rating 1-5')

assert.equal(post({ formType: 'general', name: 'B', mobile: '9876500000', email: 'b@c.in', enquiryType: 'Other', message: 'Hi' }).id, 'GE-20261206-0001')
assert.equal(post({ formType: 'location', name: 'C', mobile: '9876511111', email: 'c@d.in', state: 'Gujarat', city: 'Surat', address: 'Somewhere', propertyType: 'Other' }).id, 'LP-20261206-0001')
assert.equal(post({ formType: 'nope' }).ok, false)

console.log('All Apps Script checks passed.')
