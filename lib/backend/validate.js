import { CONFIG } from "./config.js";
import { findReason, REASON_LABELS } from "./reasons.js";

export class ValidationError extends Error {}

const isPositiveNumber = (v) =>
  typeof v === "number" && Number.isFinite(v) && v > 0 && v <= CONFIG.MAX_NUMBER;

export function validateInput(body) {
  if (!body || typeof body !== "object") {
    throw new ValidationError("ข้อมูลที่ส่งมาไม่ถูกต้อง");
  }

  const productName = typeof body.productName === "string" ? body.productName.trim() : "";
  if (!productName) throw new ValidationError("กรุณากรอกชื่อสินค้า");
  if (productName.length > CONFIG.MAX_NAME_LENGTH) {
    throw new ValidationError(`ชื่อสินค้ายาวเกิน ${CONFIG.MAX_NAME_LENGTH} ตัวอักษร`);
  }

  if (!isPositiveNumber(body.price)) {
    throw new ValidationError("ราคาต้องเป็นตัวเลขมากกว่า 0");
  }
  if (!isPositiveNumber(body.budget)) {
    throw new ValidationError("งบที่ตั้งไว้ต้องเป็นตัวเลขมากกว่า 0");
  }

  const reason = findReason(body.reason);
  if (!reason) {
    throw new ValidationError(`เหตุผลไม่ถูกต้อง ต้องเป็นหนึ่งใน: ${REASON_LABELS.join(", ")}`);
  }

  // รับรายการเช็กลิสต์ที่ผู้ใช้ติ๊กเลือก (สำหรับ /api/roast)
  const selectedChecks = Array.isArray(body.selectedChecks)
    ? body.selectedChecks.filter((item) => typeof item === "string" && item.trim()).slice(0, 5)
    : [];

  const checkedIndices = Array.isArray(body.checkedIndices)
    ? body.checkedIndices.filter((idx) => Number.isInteger(idx) && idx >= 0 && idx < 10)
    : [];

  return {
    productName,
    price: body.price,
    budget: body.budget,
    reason,
    selectedChecks,
    checkedIndices,
  };
}