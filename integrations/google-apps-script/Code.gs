const SHEET_NAME = 'lambiga leads';
const HEADERS = [
  'Submitted At',
  'Form Type',
  'Name',
  'Mobile',
  'Email',
  'Course / Training Interest',
  'Preferred Batch',
  'Career Area of Interest',
  'Experience',
  'Resume / Portfolio Link',
  'Message'
];

function doPost(event) {
  const fields = event && event.parameter ? event.parameter : {};
  if (fields.website) return jsonResponse({ok: true});

  const name = safeCell(fields.name, 120);
  const mobile = safeCell(fields.mobile, 24);
  const formType = safeCell(fields.formType, 60);
  const email = safeCell(fields.email, 160);
  if (!name || !mobile || !email) {
    throw new Error('Name, mobile number, and email address are required.');
  }
  if (formType !== 'Course enquiry' && formType !== 'Career application') {
    throw new Error('Form type must be Course enquiry or Career application.');
  }
  if (formType === 'Course enquiry' && !safeCell(fields.course, 180)) {
    throw new Error('A course or training interest is required.');
  }
  if (formType === 'Career application' && !safeCell(fields.role, 100)) {
    throw new Error('A career area of interest is required.');
  }

  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (!spreadsheet) throw new Error('Bind this Apps Script project to a Google Sheet first.');

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    let sheet = spreadsheet.getSheetByName(SHEET_NAME);
    if (!sheet) sheet = spreadsheet.insertSheet(SHEET_NAME);

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
    }

    sheet.appendRow([
      new Date(),
      formType,
      name,
      mobile,
      email,
      safeCell(fields.course, 180),
      safeCell(fields.batch, 60),
      safeCell(fields.role, 100),
      safeCell(fields.experience, 80),
      safeCell(fields.resumeLink, 500),
      safeCell(fields.message, 1500)
    ]);
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }

  return jsonResponse({ok: true});
}

function safeCell(value, maxLength) {
  const text = String(value || '').trim().slice(0, maxLength);
  return /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
