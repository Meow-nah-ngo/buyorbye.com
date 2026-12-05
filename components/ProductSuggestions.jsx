const PRODUCTS = [
  {
    name: "หูฟังไร้สายตัดเสียง",
    price: 2345,
  },
  {
    name: "ลำโพงบลูทูธพกพา",
    price: 1290,
  },
  {
    name: "แท็บเล็ตขนาด 10 นิ้ว",
    price: 7850,
  },
  {
    name: "กล้องวงจรปิดไร้สาย",
    price: 4600,
  },
];

export default function ProductSuggestions({ onSelect, selectedProduct,}) {
  return (
    <div className="chips">
      {PRODUCTS.map((product) => (
        <button
          key={product.name}
          className={`chip ${
            selectedProduct === product.name
              ? "chip--pink"
              : ""
          }`}
          onClick={() =>
            onSelect(product.name, product.price)
          }
        >
          {product.name} ฿{" "}
          {product.price.toLocaleString()}
        </button>
      ))}
    </div>
  );
}