"use client";

const REASONS = [
  "จำเป็นต้องใช้",
  "โปรโมฯ ลดราคา",
  "อวดของใหม่",
  "กลัวตกเทรนด์",
  "ของแถมยั่วใจ"
];

export default function ReasonTags({reason, onReasonChange}) {
  return (
    <div className="chips chips--small">
      {REASONS.map((r) => (
        <button
          key={r}
          className={`chip ${
            reason === r ? "chip--lime" : ""
          }`}
          onClick={() => onReasonChange(r)}
        >
          {r}
        </button>
      ))}
    </div>
  );
}