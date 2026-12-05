import { PRODUCTS } from "./products";

export default function ProductSuggestions({ onSelect, selectedProduct, hintIndex = -1 }) {
  return (
    <div className="chips chips--products">
      {PRODUCTS.map((product, i) => {
        const selected = selectedProduct === product.name;
        const hint = hintIndex === i && !selected;
        return (
          <button
            key={product.name}
            className={`chip ${selected ? "chip--pink" : ""} ${hint ? "chip--hint" : ""}`}
            onClick={() => onSelect(product.name, product.price)}
          >
            {product.name} ฿ {product.price.toLocaleString()}
          </button>
        );
      })}
    </div>
  );
}