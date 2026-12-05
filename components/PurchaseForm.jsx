"use client";

import { CornerDownLeft } from "lucide-react";
import { PRODUCTS } from "./products";

export default function PurchaseForm({productName,price,onProductNameChange,onPriceChange,onSend,isLoading,hintIndex = 0,}) {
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
          onChange={(e) => onPriceChange(e.target.value)}
        />
      </label>
      <button
        className={`bar__send ${isLoading ? "bar__send--loading" : ""}`}
        onClick={onSend}
        disabled={isLoading || !productName.trim() || !price}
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