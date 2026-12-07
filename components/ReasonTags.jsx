"use client";

const REASONS = [
  "จำเป็นต้องใช้",
  "โปรโมฯ ลดราคา",
  "อวดของใหม่",
  "กลัวตกเทรนด์",
  "ของแถมยั่วใจ",
];

export default function ReasonTags({ reason, onReasonChange }) {
  const handleSelect = (r) => {
    onReasonChange(reason === r ? "" : r);
  };

  return (
    <div className="reasonGroup" role="group" aria-labelledby="reasonLabel">
      <p id="reasonLabel" className="chipsLabel">
        ทำไมถึงอยากได้?
      </p>
      <div className="chips chips--small">
        {REASONS.map((r) => (
          <button
            type="button"
            key={r}
            aria-pressed={reason === r}
            className={`chip ${reason === r ? "chip--lime" : ""}`}
            onClick={() => handleSelect(r)}
          >
            {r}
          </button>
        ))}
      </div>
    </div>
  );
}