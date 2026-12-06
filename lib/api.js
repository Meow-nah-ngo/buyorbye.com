import { getMockResult } from "./mockResult";

const BASE = process.env.NEXT_PUBLIC_API_URL;
const MIN_LOADING_MS = 1200;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function analyzePurchase(payload) {
  const startedAt = Date.now();
  let data;

  if (!BASE) {
    data = getMockResult(payload);
  } else {
    let res;
    try {
      res = await fetch(`${BASE}/api/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {
      throw new Error("เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ ลองใหม่อีกครั้ง");
    }

    if (!res.ok) {
      let message;
      try {
        message = (await res.json()).error;
      } catch {
      }
      throw new Error(message || `เซิร์ฟเวอร์ตอบกลับผิดพลาด (${res.status})`);
    }

    data = await res.json();
    assertResult(data);
  }

  const remaining = MIN_LOADING_MS - (Date.now() - startedAt);
  if (remaining > 0) await sleep(remaining);

  return data;
}

function assertResult(d) {
  const missing = [];
  const str = (v, name) => (typeof v === "string" && v) || missing.push(name);
  const num = (v, name) => Number.isFinite(v) || missing.push(`${name} (ต้องเป็นตัวเลข)`);

  str(d?.verdict?.badge, "verdict.badge");
  str(d?.verdict?.decision, "verdict.decision");
  str(d?.verdict?.ticketId, "verdict.ticketId");
  str(d?.verdict?.sector, "verdict.sector");
  str(d?.directive?.title, "directive.title");
  str(d?.directive?.description, "directive.description");
  str(d?.summary?.reason, "summary.reason");
  str(d?.summary?.description, "summary.description");
  num(d?.stats?.costPerUse, "stats.costPerUse");
  num(d?.stats?.foodEquivalent, "stats.foodEquivalent");
  num(d?.stats?.workHours, "stats.workHours");
  num(d?.stats?.regretRisk, "stats.regretRisk");
  str(d?.stats?.costPerUseNote, "stats.costPerUseNote");
  str(d?.stats?.foodNote, "stats.foodNote");
  str(d?.stats?.workNote, "stats.workNote");
  str(d?.stats?.regretText, "stats.regretText");
  str(d?.stats?.regretNote, "stats.regretNote");
  (Array.isArray(d?.realityChecks) && d.realityChecks.length > 0) ||
    missing.push("realityChecks (ต้องเป็นลิสต์ ไม่ว่าง)");
  num(d?.score?.value, "score.value");
  str(d?.roast, "roast");

  if (missing.length) {
    throw new Error(`ข้อมูลจากเซิร์ฟเวอร์ไม่ครบ: ${missing.join(", ")}`);
  }
}