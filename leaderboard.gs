// Google Apps Script bound to your private birthday score spreadsheet.
// Run setupLeaderboard once from the editor, then deploy as a web app.
const TAB_NAME = 'Birthday Scores';
const MAX_SCORE = 900;
const HEADERS = ['Run ID', 'Nickname', 'Score', 'Submitted at'];

function setupLeaderboard() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (!spreadsheet) throw new Error('Open Apps Script from your score spreadsheet.');
  let sheet = spreadsheet.getSheetByName(TAB_NAME);
  if (!sheet) sheet = spreadsheet.insertSheet(TAB_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
  }
  PropertiesService.getScriptProperties().setProperty('SCORE_SHEET_ID', spreadsheet.getId());
}

function scoreSheet() {
  const id = PropertiesService.getScriptProperties().getProperty('SCORE_SHEET_ID');
  if (!id) throw new Error('Run setupLeaderboard once in the Apps Script editor.');
  const sheet = SpreadsheetApp.openById(id).getSheetByName(TAB_NAME);
  if (!sheet) throw new Error('Score tab is missing.');
  return sheet;
}

function listScores(sheet) {
  const count = sheet.getLastRow() - 1;
  if (count < 1) return [];
  return sheet.getRange(2, 1, count, 3).getValues()
    .map(([id, nickname, score]) => ({id: String(id), nickname: String(nickname), score: Number(score)}))
    .filter(row => validID(row.id) && validNickname(row.nickname) && validScore(row.score))
    .sort((a, b) => b.score - a.score);
}

function validID(value) {
  return typeof value === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
}

function validNickname(value) {
  return typeof value === 'string' && value.length <= 24 && /^[\p{L}\p{N}][\p{L}\p{N} ._'-]*$/u.test(value);
}

function validScore(value) {
  if (!Number.isInteger(value) || value < 0 || value > MAX_SCORE) return false;
  let possible = new Set([0]);
  for (let i = 0; i < 9; i++) {
    const next = new Set();
    for (const score of possible) for (const points of [0,10,30,60,85,100]) next.add(score + points);
    possible = next;
  }
  return possible.has(value);
}

function doGet(e) {
  let data;
  try {
    data = {ok: true, scores: listScores(scoreSheet())};
  } catch (error) {
    data = {ok: false, error: 'Unable to load leaderboard.'};
  }
  const callback = e && e.parameter.callback;
  if (callback && /^[A-Za-z][A-Za-z0-9_]{0,80}$/.test(callback)) {
    // Public nickname-and-score data only. No write operations in GET.
    return ContentService.createTextOutput(callback + '(' + JSON.stringify(data) + ');')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  let result = {ok: false};
  const params = (e && e.parameter) || {};
  const id = String(params.id || '');
  const nickname = String(params.nickname || '').trim();
  const score = Number(params.score);
  if (validID(id) && validNickname(nickname) && params.score !== '' && validScore(score)) {
    const lock = LockService.getScriptLock();
    try {
      lock.waitLock(10000);
      const sheet = scoreSheet();
      const rows = listScores(sheet);
      const existing = rows.find(row => row.id === id);
      if (!existing) {
        sheet.appendRow([id, nickname, score, new Date()]);
        SpreadsheetApp.flush();
      }
      result = {ok: true};
    } catch (error) {
      result = {ok: false};
    } finally {
      if (lock.hasLock()) lock.releaseLock();
    }
  }
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
}
