"use client";
import { useState, useRef, useEffect } from "react";
import { ArrowUpRight, Zap } from "lucide-react";
import RoastMsg from "./RoastMsg";
import { fetchRoast } from "@/lib/api";

const getRiskLevel = (risk) => {
  if (risk >= 80) {
    return {
      label: "CRITICAL",
      badgeClass: "pink",
      directiveClass: "directive--critical",
    };
  }
  if (risk >= 50) {
    return {
      label: "HAZARD",
      badgeClass: "pink",
      directiveClass: "directive--hazard",
    };
  }
  if (risk >= 25) {
    return {
      label: "CAUTION",
      badgeClass: "", // พื้นเทาขอบดำ ไม่แสบตาเกินไปเมื่อเสี่ยงปานกลาง
      directiveClass: "directive--caution",
    };
  }
  return {
    label: "SAFE",
    badgeClass: "lime", // พื้นเขียวมะนาวเมื่อปลอดภัย
    directiveClass: "directive--safe",
  };
};

export default function AnalysisResult({ result, request }) {
  const [checked, setChecked] = useState([0]);
  const [rated, setRated] = useState(false);
  const [rating, setRating] = useState(false);
  const [roastData, setRoastData] = useState(null);
  const [rateError, setRateError] = useState("");
  const attempt = useRef(0);

  useEffect(() => {
    const counter = attempt;
    return () => {
      counter.current += 1;
    };
  }, []);

  const riskInfo = getRiskLevel(result.stats.regretRisk);

  const handleRate = async () => {
    if (rating || rated || checked.length === 0) return;
    const mine = ++attempt.current;
    setRating(true);
    setRateError("");
    try {
      const selectedChecks = checked.map((idx) => result.realityChecks[idx]);
      const data = await fetchRoast({
        ...request,
        checkedIndices: checked,
        selectedChecks,
      });
      if (mine !== attempt.current) return;
      setRoastData(data);
      setRated(true);
    } catch (e) {
      if (mine !== attempt.current) return;
      setRateError(e.message || "ประเมินไม่สำเร็จ ลองใหม่อีกครั้ง");
    } finally {
      if (mine === attempt.current) setRating(false);
    }
  };

  const toggle = (i) => {
    const next = checked.includes(i)
      ? checked.filter((x) => x !== i)
      : [...checked, i];
    setChecked(next);

    attempt.current += 1;
    setRating(false);
    setRated(false);
    setRoastData(null);
    setRateError("");
  };

  return (
    <section className="ticket">
      <header className="ticket__head">
        <span className="tag tag--lime">
          {result.verdict.badge}
        </span>
        <span className="decision">
          <span className="ticket__dot">●</span>
          {" "}
          {result.verdict.decision}
        </span>
        <span className="ticket__id">
          {result.verdict.ticketId}
        </span>
        <span className="sectorTag">
          SECTOR: {result.verdict.sector}
        </span>
      </header>
      <div className="barcode">
        ||| | ||||| | ||| |||| | || ||||| || |||| | ||||| ||| | ||||| | ||| |||| | || ||||| || |||| | |||||
      </div>

      <div className="ticket__body">
        <div className={`directive ${riskInfo.directiveClass}`}>
          <span className="directive__icon" aria-hidden="true">
            <span className="hourglass">
              <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                <path d="M0 0h24v24H0z" fill="none" />
                <g>
                  <path fill="currentColor" d="M7 3H17V7.2L12 12L7 7.2V3Z">
                    <animate id="hgDrain" fill="freeze" attributeName="opacity" begin="0;hgFlip.end" dur="2s" from="1" to="0" />
                  </path>
                  <path fill="currentColor" d="M17 21H7V16.8L12 12L17 16.8V21Z">
                    <animate fill="freeze" attributeName="opacity" begin="0;hgFlip.end" dur="2s" from="0" to="1" />
                  </path>
                  <path fill="currentColor" d="M6 2V8H6.01L6 8.01L10 12L6 16L6.01 16.01H6V22H18V16.01H17.99L18 16L14 12L18 8.01L17.99 8H18V2H6ZM16 16.5V20H8V16.5L12 12.5L16 16.5ZM12 11.5L8 7.5V4H16V7.5L12 11.5Z" />
                  <animateTransform id="hgFlip" attributeName="transform" attributeType="XML" begin="hgDrain.end" dur="0.5s" from="0 12 12" to="180 12 12" type="rotate" />
                </g>
              </svg>
            </span>
          </span>
          <small>DIRECTIVE PROTOCOL:</small>
          <h2>{result.directive.title}</h2>
          <p>
            {result.directive.description}
          </p>
        </div>

        <div className="note">
          <span className="note__icon" aria-hidden="true">
            <ArrowUpRight size={24} strokeWidth={2.5} />
          </span>
          รายการนี้ถูกขับเคลื่อนด้วย{" "}
          <b>
            “ {result.summary.reason} ”
          </b>
          <br />
          {result.summary.description}
        </div>

        <div className="stats statsSection">
          <div className="stat">
            <small>
              <span>COST PER USE</span>
              <span className="statBadge">100 ครั้ง</span>
            </small>
            <strong>
              <span>฿</span> {Number(result.stats.costPerUse).toLocaleString()}
            </strong>
            <hr />
            <p>ต่อครั้งที่ใช้</p>
            <em>{result.stats.costPerUseNote}</em>
          </div>

          <div className="stat">
            <small>
              <span>FOOD PARITY</span>
              <span className="statBadge">฿ 60 / มื้อ</span>
            </small>
            <strong>
              {Number(result.stats.foodEquivalent).toLocaleString()} <span>มื้อ</span>
            </strong>
            <hr />
            <p>เทียบกับค่าอาหาร</p>
            <em>{result.stats.foodNote}</em>
          </div>

          <div className="stat">
            <small>
              <span>LABOR TIME</span>
              <span className="statBadge lime">฿ 45 / ชม.</span>
            </small>
            <strong>
              {Number(result.stats.workHours).toLocaleString()} <span>ชม.</span>
            </strong>
            <hr />
            <p>หยาดเหงื่อ</p>
            <em>{result.stats.workNote}</em>
          </div>

          <div className="stat">
            <small>
              <span>REGRET RISK</span>
              <span className={`statBadge ${riskInfo.badgeClass}`}>
                {riskInfo.label}
              </span>
            </small>
            <strong className={riskInfo.badgeClass}>
              {result.stats.regretRisk} <span>%</span>
            </strong>
            <hr />
            <p className={riskInfo.badgeClass}>{result.stats.regretText}</p>
            <em>{result.stats.regretNote}</em>
          </div>
        </div>

        <div className="check">
          <h3>
            <Zap size={20} strokeWidth={2} fill="#d9ff00" stroke="#000" />
            REALITY CHECK ดึงสติ
          </h3>

          {result.realityChecks.map((item, i) => (
            <label key={i}>
              <input
                type="checkbox"
                checked={checked.includes(i)}
                onChange={() => toggle(i)}
              />
              {item}
            </label>
          ))}

          <button
            className={`rate ${rating ? "rate--loading" : ""} ${rated ? "rate--done" : ""}`}
            disabled={checked.length === 0 || rating}
            onClick={handleRate}
          >
            {rating ? (
              <span className="rate__spinner" aria-label="กำลังประมวลผล" />
            ) : rated ? (
              <>
                Rate your ไร้สาระ : <b>{roastData.score.value.toLocaleString()}</b>
              </>
            ) : (
              "Rate your ไร้สาระ"
            )}
          </button>

          {rateError && (
            <p className="formError" role="alert">{rateError}</p>
          )}

          {rated && (
            <RoastMsg
              roast={roastData.roast}
            />
          )}
        </div>
      </div>
    </section>
  );
}