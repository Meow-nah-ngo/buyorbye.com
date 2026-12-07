export class Reason {
  constructor({ label, sector, motivation, description, waitDirective }) {
    this.label = label;
    this.sector = sector;
    this.motivation = motivation;
    this.description = description;
    this.waitDirective = waitDirective;
  }
}

const REASONS = [
  new Reason({
    label: "จำเป็นต้องใช้",
    sector: "NEED",
    motivation: 10,
    description: "การจ่ายเพื่อความจำเป็นจริง มักคุ้มค่าและเสียดายน้อยกว่าจ่ายตามอารมณ์",
    waitDirective: {
      title: "เช็กความคุ้มก่อนจ่าย",
      description: "จำเป็นจริง แต่ลองเทียบตัวเลือกอื่นที่ประหยัดกว่าดูก่อน",
    },
  }),
  new Reason({
    label: "โปรโมฯ ลดราคา",
    sector: "SALE",
    motivation: 60,
    description: "ความอยากจ่ายจากป้ายลดราคามักลดลงหลังผ่านช่วงตื่นเต้นแรก",
    waitDirective: {
      title: "หน้ามืดตามป้ายหรอ?",
      description: "ถ้าสิ่งนี้ขายราคาเต็มโดยไม่ลดราคา เรายังอยากจ่ายอยู่ไหม?",
    },
  }),
  new Reason({
    label: "อวดของใหม่",
    sector: "SHOWOFF",
    motivation: 80,
    description: "ความฟินจากการได้อัปโหลดหรืออวดคนอื่นมักอยู่สั้นกว่าที่คิด",
    waitDirective: {
      title: "ถามใจตัวเองอีกที",
      description: "ถ้าห้ามบอกหรือโพสต์ลงโซเชียลให้ใครเห็น ยังอยากจ่ายอยู่ไหม?",
    },
  }),
  new Reason({
    label: "กลัวตกเทรนด์",
    sector: "TREND",
    motivation: 90,
    description: "การจ่ายตามกระแสมักจบลงด้วยความรู้สึกเสียดายหลังกระแสซา",
    waitDirective: {
      title: "สติ! ก่อนตามกระแส",
      description: "กระแสมาไวไปไว ถามตัวเองว่าเราชอบจริงๆ หรือแค่กลัวคุยกับเขาไม่รู้เรื่อง",
    },
  }),
  new Reason({
    label: "ของแถมยั่วใจ",
    sector: "FREEBIE",
    motivation: 70,
    description: "ของแถมหรือสิทธิพิเศษพ่วงมักเป็นตัวล่อให้ยอมจ่ายในสิ่งที่ไม่จำเป็น",
    waitDirective: {
      title: "แยกให้ออกก่อนโอน",
      description: "ถ้าตัดของแถมออก เรายังอยากจ่ายเพื่อตัวหลักอยู่ไหม?",
    },
  }),
];

export const REASON_LABELS = REASONS.map((r) => r.label);

export function findReason(label) {
  return REASONS.find((r) => r.label === label) ?? null;
}