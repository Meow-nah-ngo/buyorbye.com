"use client";
import { PRODUCTS } from "./products";

export default function ProductSuggestions({ onSelect, selectedProduct, hintIndex = -1 }) {
  const handleSelect = (product, isSelected) => {
    if (isSelected) {
      onSelect("", "");
    } else {
      onSelect(product.name, product.price);
    }
  };

  return (
    <div className="chips chips--products">
      {PRODUCTS.map((product, i) => {
        const selected = selectedProduct === product.name;
        const hint = hintIndex === i && !selected;
        return (
          <button
            type="button"
            key={product.name}
            className={`chip ${selected ? "chip--pink" : ""} ${hint ? "chip--hint" : ""}`}
            onClick={() => handleSelect(product, selected)}
          >
            {product.name} ฿ {product.price.toLocaleString()}
          </button>
        );
      })}
    </div>
  );
}