"use client";
import { useState, useEffect } from "react";
import TopBar from "@/components/TopBar";
import Logo from "@/components/Logo";
import PurchaseForm from "@/components/PurchaseForm";
import FormGuide from "@/components/FormGuide";
import ReasonTags from "@/components/ReasonTags";
import AnalysisResult from "@/components/AnalysisResult";
import { PRODUCTS } from "@/components/products";
import { analyzePurchase } from "@/lib/api";

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [budget, setBudget] = useState("");
  const [reason, setReason] = useState("");
  const [result, setResult] = useState(null);
  const [request, setRequest] = useState(null);

  const [hintIndex, setHintIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(
      () => setHintIndex((i) => (i + 1) % PRODUCTS.length),
      5000
    );
    return () => clearInterval(t);
  }, []);

  const handleReasonChange = (selectedReason) => {
    setReason(selectedReason);
    if (error && selectedReason) {
      setError("");
    }
  };

  const handleSend = async () => {
    if (!reason) {
      setError("กรุณาเลือกเหตุผลที่อยากซื้อก่อนกดส่ง");
      return;
    }

    setIsLoading(true);
    setError("");
    setResult(null);
    try {
      const payload = {
        productName: productName.trim(),
        price: Number(price),
        budget: Number(budget),
        reason,
      };
      const data = await analyzePurchase(payload);
      setRequest(payload);
      setResult(data);
    } catch (e) {
      setError(e.message || "เกิดข้อผิดพลาด ลองใหม่อีกครั้ง");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <TopBar />
      <main>
        <Logo />

        <FormGuide
          productName={productName}
          price={price}
          budget={budget}
          reason={reason}
        />

        <PurchaseForm
          productName={productName}
          price={price}
          budget={budget}
          reason={reason}
          isLoading={isLoading}
          hintIndex={hintIndex}
          onProductNameChange={setProductName}
          onPriceChange={setPrice}
          onBudgetChange={setBudget}
          onSend={handleSend}
        />

        <ReasonTags
          reason={reason}
          onReasonChange={handleReasonChange}
        />

        {error && (
          <p className="formError" role="alert">{error}</p>
        )}
        {result && <AnalysisResult result={result} request={request} />}
      </main>
    </>
  );
}