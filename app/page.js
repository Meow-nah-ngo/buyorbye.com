"use client";
import { useState } from "react";
import TopBar from "@/components/TopBar";
import Logo from "@/components/Logo";
import ProductSuggestions from "@/components/ProductSuggestions";
import PurchaseForm from "@/components/PurchaseForm";
import ReasonTags from "@/components/ReasonTags";
import AnalysisResult from "@/components/AnalysisResult";

export default function Home() {
  const [showResult, setShowResult] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");

  const [selectedProduct, setSelectedProduct] = useState(null);
  return (
    <>
      <TopBar />
      <main>
        <Logo />
        
        <ProductSuggestions 
          selectedProduct={selectedProduct} 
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