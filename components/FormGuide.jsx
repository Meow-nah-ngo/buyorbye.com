"use client";
import { Check } from "lucide-react";

const HINTS = {
  product: "พิมพ์ชื่อสินค้าที่อยากซื้อ",
  price: "ใส่ราคาสินค้า",
  budget: "งบสำหรับซื้อของชิ้นนี้มีเท่าไหร่ ?",
  reason: "เลือกเหตุผลที่อยากได้ 1 ข้อ ด้านล่าง",
  ready: "ครบแล้ว กด SEND ได้เลย",
};

export default function FormGuide({ productName, price, budget, reason }) {
  const steps = [
    { key: "product", label: "สิ่งที่อยากได้", done: !!productName.trim() },
    { key: "price", label: "ราคา", done: Number(price) > 0 },
    { key: "budget", label: "'งบ'ที่เหลือใช้", done: Number(budget) > 0 },
    { key: "reason", label: "เหตุผล", done: !!reason },
  ];
  const current = steps.find((s) => !s.done);
  const ready = !current;

  return (
    <div className="formGuide">
      <ol className="steps" aria-label="ขั้นตอนการกรอก">
        {steps.map((s, i) => {
          const state = s.done ? "done" : s === current ? "now" : "todo";
          return (
            <li key={s.key} className={`steps__item steps__item--${state}`}>
              <span className="steps__num" aria-hidden="true">
                {s.done ? <Check size={11} strokeWidth={3.5} /> : i + 1}
              </span>
              {s.label}
            </li>
          );
        })}
      </ol>
      <p id="formHint" className={`formHint ${ready ? "formHint--ready" : ""}`} aria-live="polite">
        <span className="formHint__tag">{ready ? "พร้อม" : "ถัดไป"}</span>
        {HINTS[current ? current.key : "ready"]}
      </p>
    </div>
  );
}