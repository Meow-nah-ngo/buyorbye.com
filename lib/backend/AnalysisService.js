import { CONFIG } from "./config.js";
import {
  AbsurdityScore,
  CostPerUse,
  FoodParity,
  LaborTime,
  RegretRate,
} from "./metrics.js";

const REALITY_CHECKS = [
  "ของชิ้นนี้จะช่วยแก้ปัญหาอะไรในชีวิตประจำวันเท่าไหร่?",
  "ถ้าวันนี้ไม่ซื้อ จะเสียโอกาสอะไรหรือเปล่า?",
  "คุณแน่ใจหรือว่านี่คือสิ่งที่คุณต้องการจริงๆ?",
];

function hashString(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
}

function decide(regret, reason) {
  if (regret <= CONFIG.BUY_MAX) {
    return { title: "ซื้อได้", description: "ความเสี่ยงที่จะเสียดายต่ำ ซื้อได้อย่างสบายใจ" };
  }
  if (regret <= CONFIG.WAIT_MAX) return reason.waitDirective;
  return { title: "ไม่แนะนำให้ซื้อ", description: "ความเสี่ยงที่จะเสียดายสูงมาก ลองทบทวนก่อนจ่าย" };
}

function regretTexts(regret) {
  if (regret <= CONFIG.BUY_MAX) {
    return { text: "เสียดายน้อย", note: "ผ่านการกรองแล้ว ซื้อได้ถ้าจำเป็น" };
  }
  if (regret <= CONFIG.WAIT_MAX) {
    return { text: `กองถึง ${Math.round(regret / 10)} ใน 10 คน`, note: "ฝุ่นเกาะหลัง 2 สัปดาห์" };
  }
  return { text: "เสียดายรุนแรง", note: "ค่าข้าวหลายเดือน ปลิวไปกับสายลม" };
}

export class AnalysisService {
  constructor() {
    this.costPerUse = new CostPerUse();
    this.foodParity = new FoodParity();
    this.laborTime = new LaborTime();
    this.regretRate = new RegretRate();
    this.absurdity = new AbsurdityScore(this.regretRate);
  }

  analyze({ productName, price, budget, reason }) {
    const input = { price, budget, reason };

    const costPerUse = this.costPerUse.calculate(input);
    const foodEquivalent = this.foodParity.calculate(input);
    const workHours = this.laborTime.calculate(input);
    const regretRisk = this.regretRate.calculate(input);
    const regret = regretTexts(regretRisk);

    const workDays = Math.round(workHours / 24);
    const ticketNo = String(hashString(`${productName}|${price}|${budget}`) % 10000).padStart(4, "0");

    return {
      verdict: {
        badge: "INSPECTION VERDICT",
        decision: "DECISION TICKET",
        ticketId: `#${ticketNo}-IMPULSE`,
        sector: reason.sector,
      },
      directive: decide(regretRisk, reason),
      summary: {
        reason: reason.label,
        description: reason.description,
      },
      stats: {
        costPerUse,
        foodEquivalent,
        workHours,
        regretRisk,
        costPerUseNote: `สถิติบ่นเบื่อที่ครั้งที่ ${Math.round(CONFIG.EXPECTED_USES * 0.12)}`,
        foodNote: `อิ่มท้องไปได้ ~${Math.round(foodEquivalent / CONFIG.MEALS_PER_DAY)} วัน`,
        workNote: workDays >= 1 ? `ทำงานแลกมา ~${workDays} วันเต็ม` : `ทำงานแลกมา ~${Math.round(workHours)} ชม.`,
        regretText: regret.text,
        regretNote: regret.note,
      },
      realityChecks: REALITY_CHECKS,
      score: { value: this.absurdity.calculate(input) },
      roast: reason.tempRoast,
    };
  }
}
