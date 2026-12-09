// Web App อ่านอย่างเดียว: ส่งเฉพาะคอลัมน์ที่หน้าเว็บใช้ ไม่แก้อะไรในชีต
// ไม่ส่ง: เลขบัตรประชาชน (F), เบอร์โทร (M), ผู้บังคับบัญชา (N), ID Line (O), ข้อมูลอาหาร (P,Q)
const SHEET_ID = '1qIRC_I4IWSTdegplp11JErohXLkU0A0xWq2lmjmM8PQ';
const TAB = 'การตอบแบบฟอร์ม 1';

function doGet() {
  const sh = SpreadsheetApp.openById(SHEET_ID).getSheetByName(TAB);
  const n = Math.max(sh.getLastRow(), 1);
  const get = (a1) => sh.getRange(a1).getDisplayValues();
  const out = {
    at: new Date().toISOString(),
    de: get('D1:E' + n),   // ชื่อ, เพศ
    gl: get('G1:L' + n),   // ตำแหน่ง ... กระทรวง
    rn: get('R1:AN' + n),  // โซเชียล ยอดติดตาม วัน ลงทะเบียน อบรม
  };
  return ContentService.createTextOutput(JSON.stringify(out))
    .setMimeType(ContentService.MimeType.JSON);
}
