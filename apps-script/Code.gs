// Web App อ่านอย่างเดียว: ส่งเฉพาะคอลัมน์ที่แอปติดตามอินฟลูใช้ ไม่แก้อะไรในชีต
// ไม่ส่ง: เลขบัตรประชาชน (F), ผู้บังคับบัญชา (N), ข้อมูลอาหาร (P,Q)
const SHEET_ID = '1qIRC_I4IWSTdegplp11JErohXLkU0A0xWq2lmjmM8PQ';
const TAB = 'การตอบแบบฟอร์ม 1';

function doGet() {
  const sh = SpreadsheetApp.openById(SHEET_ID).getSheetByName(TAB);
  const n = Math.max(sh.getLastRow(), 1);
  const get = (a1) => sh.getRange(a1).getDisplayValues();
  const gl = get('G1:O' + n).map(r => { r[7] = ''; return r; }); // G..O, ล้างคอลัมน์ N
  const out = { at: new Date().toISOString(),
    de: get('D1:E' + n), gl: gl, rn: get('R1:AN' + n) };
  return ContentService.createTextOutput(JSON.stringify(out))
    .setMimeType(ContentService.MimeType.JSON);
}
