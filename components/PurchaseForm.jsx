"use client";

import { CornerDownLeft } from "lucide-react";
import { PRODUCTS } from "./products";

export default function PurchaseForm({productName, price, budget, onProductNameChange, onPriceChange, onBudgetChange, onSend, isLoading, hintIndex = 0,}) {
  const hint = PRODUCTS[hintIndex];
  const phClass = `ph-${hintIndex % 2}`;

  return (
    <div className="bar">
      <span className="bar__prompt">&gt;</span>
      <input
        className={`bar__name ${phClass}`}
        type="text"
        aria-label="ชื่อสินค้า"
        placeholder={hint.name}
        value={productName}
        onChange={(e) => onProductNameChange(e.target.value)}
      />
      <label className="bar__price">
        <span>฿</span>
        <input
          className={phClass}
          type="number"
          aria-label="ราคา"
          placeholder={productName ? "ราคา" : hint.price.toLocaleString()}
          value={price}
          onKeyDown={(e) => {
            if (e.key === "-" || e.key === "e" || e.key === "E") {
              e.preventDefault();
            }
            if (e.key === "ArrowDown" && (price === "" || Number(price) <= 0)) {
              e.preventDefault();
            }
          }}
          onChange={(e) => {
            const val = e.target.value;
            if (val === "" || Number(val) >= 0) {
              onPriceChange(val);
            }
          }}
        />
      </label>
      <label className="bar__price bar__budget">
        <span className="bar__label">งบที่ตั้งไว้</span>
        <input
          type="number"
          aria-label="งบที่ตั้งไว้"
          placeholder="10,000"
          value={budget}
          onKeyDown={(e) => {
            if (e.key === "-" || e.key === "e" || e.key === "E") {
              e.preventDefault();
            }
            if (e.key === "ArrowDown" && (budget === "" || Number(budget) <= 0)) {
              e.preventDefault();
            }
          }}
          onChange={(e) => {
            const val = e.target.value;
            if (val === "" || Number(val) >= 0) {
              onBudgetChange(val);
            }
          }}
        />
      </label>
      <button
        className={`bar__send ${isLoading ? "bar__send--loading" : ""}`}
        onClick={onSend}
        disabled={ isLoading || !productName.trim() || !(Number(price) > 0) || !(Number(budget) > 0)}
      >
        {isLoading ? (
          <div className="spinner" />
        ) : (
          <>
            SEND
            <span className="bar__icon">
              <CornerDownLeft size={20} />
            </span>
          </>
        )}
      </button>
    </div>
  );
}