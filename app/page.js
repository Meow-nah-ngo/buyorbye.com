"use client";
import { useState, useEffect } from "react";
import TopBar from "@/components/TopBar";
import Logo from "@/components/Logo";
import ProductSuggestions from "@/components/ProductSuggestions";
import PurchaseForm from "@/components/PurchaseForm";
import ReasonTags from "@/components/ReasonTags";
import AnalysisResult from "@/components/AnalysisResult";
import { PRODUCTS } from "@/components/products";

export default function Home() {
  const [showResult, setShowResult] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");

  const [selectedProduct, setSelectedProduct] = useState(null);

  // ตัวอย่างที่หมุนทุก 5 วิ ใช้ร่วมกันระหว่าง placeholder ใน input กับ chip ด้านบน
  const [hintIndex, setHintIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(
      () => setHintIndex((i) => (i + 1) % PRODUCTS.length),
      5000
    );
    return () => clearInterval(t);
  }, []);
  // chip จะเรืองสีชมพูเฉพาะตอนที่ช่องชื่อสินค้ายังว่าง (placeholder กำลังโชว์)
  const hintActive = !productName;
  return (
    <>
      <TopBar />
      <main>
        <Logo />
        
        <ProductSuggestions 
          selectedProduct={selectedProduct}
          hintIndex={hintActive ? hintIndex : -1}
          onSelect={(name, price) => {
            setProductName(name);
            setPrice(price);
            setSelectedProduct(name);
          }}
        />

        <PurchaseForm
          productName={productName}
          price={price}
          isLoading={isLoading}
          hintIndex={hintIndex}
          onProductNameChange={(value) => {
            setProductName(value);
            if (value !== selectedProduct) {
              setSelectedProduct(null);
            }
          }}
          onPriceChange={(value) => {
            setPrice(value);
            setSelectedProduct(null);
          }}
          onSend={() => {
            setIsLoading(true);

            setTimeout(() => {
              setIsLoading(false);
              setShowResult(true);
            }, 2000);
          }}
        />

        <ReasonTags />

        {showResult && <AnalysisResult />}
      </main>
    </>
  );
}