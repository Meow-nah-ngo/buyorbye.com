"use client";

import { useState, useEffect } from "react";
import { CornerDownLeft } from "lucide-react";

const placeholders = [
  "หูฟังไร้สายตัดเสียง",
  "ลำโพงบลูทูธพกพา",
  "แท็บเล็ตขนาด 10 นิ้ว",
  "กล้องวงจรปิดไร้สาย",
];
export default function PurchaseForm({productName, price, onProductNameChange, onPriceChange, onSend, isLoading,}){
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
    }, 5000);

    return () => clearInterval(interval);
    }, []);

  return (
    <div className="bar">
      <span className="bar__prompt">&gt;</span>
      <input className="bar__name" type="text" placeholder={placeholders[placeholderIndex]} value={productName}
        onChange={(e) => onProductNameChange(e.target.value)}
      />
      <label className="bar__price">
        <span>฿</span>
        <input type="number" placeholder="ราคา" value={price}
            onChange={(e) => onPriceChange(e.target.value)}
        />
      </label>
      <button className={`bar__send ${isLoading ? "bar__send--loading" : "" }`} onClick={onSend} disabled={ isLoading || !productName.trim() || !price}>
         {isLoading ? (<div className="spinner" />) : (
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