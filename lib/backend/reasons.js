class Reason {
  constructor() {
    if (new.target === Reason) {
      throw new Error("Reason เป็น abstract class สร้างตรงๆ ไม่ได้");
    }
  }

  get label() { throw new Error("ต้อง override label"); }
  get sector() { throw new Error("ต้อง override sector"); }
  get motivation() { throw new Error("ต้อง override motivation (M)"); }
  get description() { throw new Error("ต้อง override description"); }
  get waitDirective() { throw new Error("ต้อง override waitDirective"); }
}

class NeedReason extends Reason {
  get label() { return "จำเป็นต้องใช้"; }
  get sector() { return "NEED"; }
  get motivation() { return 10; }
  get description() { return "ของที่จำเป็นจริงมักถูกใช้บ่อย และเสียดายน้อยกว่าซื้อตามอารมณ์"; }
  get waitDirective() {
    return { title: "รอก่อน 24 ชั่วโมง", description: "ลองเทียบราคาอีก 2-3 ร้านก่อนจ่าย" };
  }
}

class PromotionReason extends Reason {
  get label() { return "โปรโมฯ ลดราคา"; }
  get sector() { return "SALE"; }
  get motivation() { return 60; }
  get description() { return "ความอยากซื้อจากโปรโมชั่นมักลดลงหลังผ่านช่วงตื่นเต้นแรก"; }
  get waitDirective() {
    return { title: "รอก่อน 48 ชั่วโมง", description: "ความอยากได้จะลดลง 78% หากเว้นระยะเวลา 48 ชั่วโมง" };
  }
}

class ShowOffReason extends Reason {
  get label() { return "อวดของใหม่"; }
  get sector() { return "SHOWOFF"; }
  get motivation() { return 80; }
  get description() { return "ความสุขจากการอวดมักหมดเร็วกว่าอายุการใช้งานของสินค้า"; }
  get waitDirective() {
    return { title: "รอก่อน 72 ชั่วโมง", description: "ถามตัวเองว่าถ้าไม่มีใครเห็น ยังอยากซื้ออยู่ไหม" };
  }
}

class TrendReason extends Reason {
  get label() { return "กลัวตกเทรนด์"; }
  get sector() { return "TREND"; }
  get motivation() { return 90; }
  get description() { return "การซื้อเพราะกลัวตกเทรนด์มักจบด้วยของที่ไม่ได้ใช้จริง"; }
  get waitDirective() {
    return { title: "รอก่อน 1 สัปดาห์", description: "รอให้กระแสซา แล้วดูว่ายังอยากได้อยู่ไหม" };
  }
}

class FreebieReason extends Reason {
  get label() { return "ของแถมยั่วใจ"; }
  get sector() { return "FREEBIE"; }
  get motivation() { return 70; }
  get description() { return "ของแถมมักเป็นเหยื่อล่อให้ซื้อของที่ไม่ได้ต้องการ"; }
  get waitDirective() {
    return { title: "รอก่อน 48 ชั่วโมง", description: "ถ้าไม่มีของแถม ยังอยากซื้อสินค้าหลักอยู่ไหม" };
  }
}

const REASONS = [
  new NeedReason(),
  new PromotionReason(),
  new ShowOffReason(),
  new TrendReason(),
  new FreebieReason(),
];

export const REASON_LABELS = REASONS.map((r) => r.label);

export function findReason(label) {
  return REASONS.find((r) => r.label === label) ?? null;
}
