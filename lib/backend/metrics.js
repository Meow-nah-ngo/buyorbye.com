import { CONFIG } from "./config.js";

const round = (n, digits) => {
  const f = 10 ** digits;
  return Math.round(n * f) / f;
};

export function budgetUtilization(price, budget) {
  return (price / budget) * 100;
}

export function calculateBudgetRisk(price, budget) {
  if (budget <= 0) return 100;

  const utilization = (price / budget) * 100;

  if (utilization <= 50) return 0;
  if (utilization <= 75) return 10;
  if (utilization <= 100) return 20;
  if (utilization <= 125) return 60;

  return 100;
}

class Metric {
  constructor() {
    if (new.target === Metric) {
      throw new Error("Metric เป็น abstract class สร้างตรงๆ ไม่ได้");
    }
  }

  calculate() {
    throw new Error("ต้อง override calculate()");
  }
}

export class CostPerUse extends Metric {
  calculate({ price }) {
    return round(price / CONFIG.EXPECTED_USES, 2);
  }
}

export class FoodParity extends Metric {
  calculate({ price }) {
    return Math.round(price / CONFIG.FOOD_PRICE);
  }
}

export class LaborTime extends Metric {
  calculate({ price }) {
    return round(price / CONFIG.HOURLY_RATE, 1);
  }
}

export class BudgetRisk extends Metric {
  calculate({ price, budget }) {
    return calculateBudgetRisk(price, budget);
  }
}

export class RegretRate extends Metric {
  constructor(budgetRisk = new BudgetRisk()) {
    super();
    this.budgetRisk = budgetRisk;
  }

  calculate(input) {
    const { motivation, budget } = CONFIG.REGRET_WEIGHTS;
    const m = input.reason.motivation;
    const p = this.budgetRisk.calculate(input);
    const base = Math.round(m * motivation + p * budget);
    return Math.max(base, this.minimumForOverBudget(input));
  }

  minimumForOverBudget({ price, budget }) {
    if (budget <= 0) return 100;
    const utilization = budgetUtilization(price, budget);
    const tier = CONFIG.REGRET_FLOOR.find((t) => utilization > t.above);
    return tier ? tier.min : 0;
  }
}

export class AbsurdityScore extends Metric {
  constructor(regretRate = new RegretRate()) {
    super();
    this.regretRate = regretRate;
  }

  calculate(input) {
    const cfg = CONFIG.ABSURDITY;
    const r = this.regretRate.calculate(input);
    const utilization = Math.min(budgetUtilization(input.price, input.budget), cfg.UTILIZATION_CAP);
    const u = utilization / cfg.UTILIZATION_CAP;
    const p = Math.min(Math.log10(input.price + 1) / cfg.PRICE_LOG_DIVISOR, 1);
    const mix = cfg.UTILIZATION_WEIGHT * u + cfg.PRICE_WEIGHT * p;
    return Math.round(cfg.SCALE * (r / 100) ** 2 * mix ** 2);
  }
}
