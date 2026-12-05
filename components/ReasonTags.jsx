"use client";
import { useState } from "react";

const REASONS = ["จำเป็นต้องใช้", "โปรโมฯ ลดราคา", "อยากอวดของใหม่", "กลัวตกเทรนด์", "ของแถมยั่วใจ"];

export default function ReasonTags() {
  const [active, setActive] = useState(0);

  return (
    <div className="chips chips--small">
      {REASONS.map((r, i) => (
        <button
          key={r}
          className={`chip ${active === i ? "chip--lime" : ""}`}
          onClick={() => setActive(i)}
        >
          {r}
        </button>
      ))}
    </div>
  );
}