import { CONFIG } from "./config.js";
import { hashString } from "./hash.js";
import { CostPerUse, FoodParity, LaborTime, RegretRate } from "./metrics.js";
import { RealityCheckService } from "./RealityCheckService.js";

const HOURS_PER_DAY = 8;

function decide(regret, reason) {
  if (regret <= CONFIG.BUY_MAX) {
    return { title: "จัดเลย", description: "ความเสี่ยงที่จะเสียดายต่ำ ซื้อได้อย่างสบายใจ" };
  }
  if (regret <= CONFIG.WAIT_MAX) return reason.waitDirective;
  return { title: "ไม่แนะนำให้ซื้อ", description: "ความเสี่ยงที่จะเสียดายสูงมาก ลองทบทวนก่อนจ่าย" };
}

function regretTexts(regret) {
  if (regret <= CONFIG.BUY_MAX) {
    return { text: "เสียดายน้อย", note: "ผ่านเกณฑ์ ซื้อได้ถ้าจำเป็น" };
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