import { CONFIG } from "./config.js";
import { hashString } from "./hash.js";
import { CostPerUse, FoodParity, LaborTime, RegretRate } from "./metrics.js";
import { RealityCheckService } from "./RealityCheckService.js";

const HOURS_PER_DAY = 8;

function decide(regret, reason, price, budget) {
  const ratio = budget > 0 ? price / budget : 1;

  // Rule 1: ของฟรี (0 บาท)
  if (price === 0 && budget >= 0) {
    return {
      tone: "safe",
      title: "จัดเลย ของฟรี!",
      description: "ไม่เสียเงินก็จริง แต่เช็กเงื่อนไขแฝงหรือค่าใช้จ่ายตามมาด้วยนะ",
    };
  }

  // Rule 2: งบไม่พอ -> เก็บเงินเถอะ
  if (price > budget) {
    const diff = (price - budget).toLocaleString();
    return {
      tone: "critical",
      title: "เก็บเงินเถอะ",
      description: `งบที่มีไม่พอ (ขาดอีก ฿${diff}) เก็บเงินให้ครบก่อนค่อยว่ากัน`,
    };
  }

  // Rule 3: จ่ายแล้วแทบหมดตัว (กินงบ 90% ขึ้นไป)
  if (ratio >= 0.9) {
    return {
      tone: "critical",
      title: "พักก่อน จ่ายแล้วหมดตัว",
      description: `รายการนี้กินงบไปถึง ${Math.round(ratio * 100)}% เหลือเงินสำรองติดตัวไว้บ้าง`,
    };
  }

  // Rule 4: อวดหรือตามเทรนด์ แต่ทุ่มงบเกินครึ่ง
  if ((reason.sector === "SHOWOFF" || reason.sector === "TREND") && ratio > 0.5) {
    return {
      tone: "critical",
      title: "พักก่อน อย่าเพิ่งโอน",
      description: "ยอมทุ่มงบเกินครึ่งเพื่อตามกระแสหรืออวดคนอื่น เสี่ยงเสียดายสูงมาก",
    };
  }

  // Rule 5: หน้ามืดเพราะของแถม ในยอดเงินที่สูง
  if (reason.sector === "FREEBIE" && price > 1000 && ratio > 0.3) {
    return {
      tone: "caution",
      title: "อย่าหลงกลของแถม",
      description: `ถ้าตัดของแถมออก เรายังอยากจ่าย ฿${price.toLocaleString()} เพื่อตัวหลักอยู่ไหม?`,
    };
  }

  // Rule 6: ของชิ้นใหญ่ราคาหลักหมื่นขึ้นไป (ที่ไม่ใช่ของจำเป็น)
    if (price >= 10000 && reason.sector !== "NEED") {
      return {
        tone: "caution",
        title: "ยอดเงินสูง ทบทวนให้ดี",
        description: "ยอดระดับหมื่นขึ้นไป ใจเย็นๆ แล้วเช็กเป้าหมายการใช้เงินของตัวเองก่อนโอน",
      };
    }
    
  // Rule 7: จำเป็นต้องใช้ + ราคาไม่เกิน 200 บาท
  if (reason.sector === "NEED" && price <= 200) {
    return {
      tone: "safe",
      title: "จัดเลย ไม่ต้องรอ",
      description: "ราคาเบาๆ แถมจำเป็นต้องใช้ จ่ายได้สบายกระเป๋า",
    };
  }

  // Rule 8: จำเป็นต้องใช้ + กินงบไม่เกิน 25%
  if (reason.sector === "NEED" && ratio <= 0.25) {
    return {
      tone: "safe",
      title: "จัดเลย คุ้มค่าที่จะจ่าย",
      description: "จำเป็นต้องใช้และอยู่ในสัดส่วนงบที่รับได้สบายๆ",
    };
  }

  // Rule 9: เศษเงินจิ๊บจ๊อย (ไม่เกิน 50 บาท และไม่ถึง 5% ของงบ)
  if (price <= 50 && ratio <= 0.05) {
    return {
      tone: "safe",
      title: "จัดเลยก็ได้ ไม่ต้องคิดเยอะ",
      description: "แค่เศษเสี้ยวของงบที่มี ซื้อความสุขเล็กๆ น้อยๆ ได้ไม่เสียหาย",
    };
  }

  // Rule 10: คะแนนความเสี่ยงต่ำตามเกณฑ์ปกติ
  if (regret <= CONFIG.BUY_MAX) {
    return {
      tone: "safe",
      title: "จัดเลยคร้าบบบ รออะไร",
      description: "ความเสี่ยงที่จะเสียดายต่ำ จ่ายได้อย่างสบายใจ",
    };
  }

  // Rule 11: คะแนนความเสี่ยงปานกลาง (รอตามเหตุผล) vs สูงมาก (พักก่อน)
  if (regret <= CONFIG.WAIT_MAX) {
    return {
      tone: "caution",
      ...reason.waitDirective,
    };
  }

  return {
    tone: "critical",
    title: "พักก่อน อย่าเพิ่งโอน",
    description: "ความเสี่ยงที่จะเสียดายสูงมาก ทบทวนดูอีกครั้งก่อนจ่าย",
  };
}

function regretTexts(regret) {
  if (regret <= CONFIG.BUY_MAX) {
    return { text: "เสียดายน้อย", note: "ผ่านเกณฑ์ จ่ายได้ถ้าจำเป็น" };
  }
  if (regret <= CONFIG.WAIT_MAX) {
    return { text: `เสียดายทีหลัง ${Math.round(regret / 10)} ใน 10 คน`, note: "ความฟินอยู่ไม่ถึง 2 สัปดาห์" };
  }
  return { text: "เสียดายรุนแรง", note: "เหลือแค่สลิปโอนเงินให้ดูต่างหน้า" };
}

export class AnalysisService {
  constructor() {
    this.costPerUse = new CostPerUse();
    this.foodParity = new FoodParity();
    this.laborTime = new LaborTime();
    this.regretRate = new RegretRate();
    this.realityCheckService = new RealityCheckService();
  }

  async analyze({ productName, price, budget, reason }) {
    const input = { price, budget, reason };

    const costPerUse = this.costPerUse.calculate(input);
    const foodEquivalent = this.foodParity.calculate(input);
    const workHours = this.laborTime.calculate(input);
    const regretRisk = this.regretRate.calculate(input);
    const regret = regretTexts(regretRisk);

    const workDays = Math.round((workHours / HOURS_PER_DAY) * 10) / 10;
    const seed = hashString(`${productName}|${price}|${budget}|${reason.label}`);
    const ticketNo = String(seed % 10000).padStart(4, "0");

    const baseUses = Math.max(3, Math.round(CONFIG.EXPECTED_USES * ((100 - regretRisk) / 180)));
    const variance = (seed % 9) - 4;
    const boredomCount = Math.max(2, Math.min(CONFIG.EXPECTED_USES - 5, baseUses + variance));

    const realityChecks = await this.realityCheckService.generate({
      productName,
      price,
      budget,
      reason,
    });

    return {
      verdict: {
        badge: "INSPECTION VERDICT",
        decision: "DECISION TICKET",
        ticketId: `#${ticketNo}-IMPULSE`,
        sector: reason.sector,
      },
      // ส่ง price และ budget เข้าไปใน decide ด้วย
      directive: decide(regretRisk, reason, price, budget),
      summary: {
        reason: reason.label,
        description: reason.description,
      },
      stats: {
        costPerUse,
        foodEquivalent,
        workHours,
        regretRisk,
        costPerUseNote: `ความเห่อลดฮวบใน ${boredomCount} วัน`,
        foodNote: `อิ่มท้องไปได้ ~${Math.round(foodEquivalent / CONFIG.MEALS_PER_DAY)} วัน`,
        workNote: workHours >= HOURS_PER_DAY ? `ทำงานแลกมา ~${workDays} วัน` : `ทำงานแลกมา ~${Math.round(workHours)} ชม.`,
        regretText: regret.text,
        regretNote: regret.note,
      },
      realityChecks,
    };
  }
}