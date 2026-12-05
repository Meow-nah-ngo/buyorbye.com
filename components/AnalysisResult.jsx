"use client";
import { useState, useRef, useEffect } from "react";
import { ArrowUpRight, Zap } from "lucide-react";
import RoastMsg from "./RoastMsg";

export default function AnalysisResult() {
  const [checked, setChecked] = useState([0]);
  const [rated, setRated] = useState(false);
  const [rating, setRating] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleRate = () => {
    setRating(true);
    timer.current = setTimeout(() => {
      setRating(false);
      setRated(true);
    }, 2000);
  };

  const toggle = (i) => {
    const next = checked.includes(i)
      ? checked.filter((x) => x !== i)
      : [...checked, i];
    setChecked(next);
    if (next.length === 0) {
      clearTimeout(timer.current);
      setRating(false);
      setRated(false);
    }
  };

  return (
    <section className="ticket">
      <header className="ticket__head">
        <span className="tag tag--lime">INSPECTION VERDICT</span>
        <span className="decision">
            <span className="ticket__dot">●</span>
            {" "}DECISION TICKET
        </span>
        <span className="ticket__id">#2821-IMPULSE</span>
        <span className="sectorTag">SECTOR: SALE</span>
      </header>
      <div className="barcode">||| | ||||| | ||| |||| | || ||||| || |||| | |||||
      </div>

      <div className="ticket__body">
        <div className="directive">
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
          <h2>รอก่อน 48 ชั่วโมง</h2>
          <p>เว้นระยะให้สารโดพามีนในสมองลดระดับลงสู่ปกติ</p>
        </div>

        <div className="note">
          <span className="note__icon" aria-hidden="true">
            <ArrowUpRight size={24} strokeWidth={2.5} />
          </span>
          ของชิ้นนี้ถูกขับเคลื่อนด้วย <b>“ โปรโมฯ ลดราคา ”</b> สถิติระบุว่าหากเว้นระยะ 48 ชั่วโมง
          <br />
          ความอยากได้จะลดลงเองกว่า 78% ค่อยกลับมาพิจารณาใหม่
        </div>

        <div className="stats statsSection">
            <div className="stat">
                <small>COST PER USE<span className="statBadge">100 ครั้ง</span></small>
                <strong>฿ 23.45</strong>
                <hr />
                <p>ต่อครั้งที่ใช้</p>
                <em>สถิติบนเบื้องครั้งที่ 12</em>
            </div>
            <div className="stat">
                <small>FOOD PARITY<span className="statBadge">฿ 60 / มื้อ</span></small>
                <strong>ข้าว 39 มื้อ</strong>
                <hr />
                <p>เทียบกับค่าอาหาร</p>
                <em>ฉันต้องไปได้เกือบ 13 วัน</em>
            </div>
            <div className="stat">
                <small>LABOR TIME<span className="statBadge lime">฿ 45 / ชม.</span></small>
                <strong>52.1 ชม.</strong>
                <hr />
                <p>หมดเหนื่อ</p>
                <em>ทำงานแลกมา ~2 วันเต็ม</em>
            </div>
            <div className="stat">
                <small>REGRET RISK<span className="statBadge pink">HAZARD</span></small>
                <strong className="pink">65 %</strong>
                <hr />
                <p className="pink">กองถึง 8 ใน 10 คน</p>
                <em>ผู้เสียใจหลัง 2 สัปดาห์</em>
            </div>
        </div>

        <div className="check">
          <h3>
            <Zap size={20} strokeWidth={2} fill="#d9ff00" stroke="#000" />
            REALITY CHECK ตัดสติ
          </h3>

          <label>
            <input type="checkbox" checked={checked.includes(0)} onChange={() => toggle(0)} />
            “ของชิ้นนี้จะช่วยแก้ปัญหาอะไรในชีวิตประจำวันเท่าไหร่?”
          </label>
          <label>
            <input type="checkbox" checked={checked.includes(1)} onChange={() => toggle(1)} />
            “ถ้าวันนี้ไม่ซื้อ จะเสียโอกาสอะไรหรือเปล่า?”
          </label>
          <label>
            <input type="checkbox" checked={checked.includes(2)} onChange={() => toggle(2)} />
            “คุณแน่ใจหรือว่านี่คือสิ่งที่คุณต้องการจริงๆ?”
          </label>

          <button
            className={`rate ${rating ? "rate--loading" : ""} ${rated ? "rate--done" : ""}`}
            disabled={checked.length === 0 || rating}
            onClick={handleRate}
          >
            {rating ? (
              <span className="rate__spinner" aria-label="กำลังประมวลผล" />
            ) : rated ? (
              <>
                Rate your ไร้สาระ : <b>23,434,344,289</b>
              </>
            ) : (
              "Rate your ไร้สาระ"
            )}
          </button>

          {rated && <RoastMsg />}
        </div>
      </div>
    </section>
  );
}