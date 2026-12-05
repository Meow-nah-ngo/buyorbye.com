// mock
export function getMockResult({ reason }) {
  return {
    verdict: {
      badge: "INSPECTION VERDICT",
      decision: "DECISION TICKET",
      ticketId: "#2821-IMPULSE",
      sector: "SALE",
    },

    directive: {
      title: "รอก่อน 48 ชั่วโมง",
      description: "เว้นระยะให้สารโดพามีนลดลงสู่ปกติ",
    },

    summary: {
      reason: reason,
      description: "ความอยากซื้อจากโปรโมชั่นมักลดลงหลังผ่านช่วงตื่นเต้นแรก",
    },

    stats: {
      costPerUse: 23.45,
      foodEquivalent: 39,
      workHours: 52.1,
      regretRisk: 65,

      costPerUseNote: "สถิติบ่นเบื่อที่ครั้งที่ 12",
      foodNote: "ฉันอิ่มท้องไปได้เกือบ 13 วัน",
      workNote: "ทำงานแลกมา ~2 วันเต็ม",
      regretText: "กองถึง 8 ใน 10 คน",
      regretNote: "ฝุ่นเกาะหลัง 2 สัปดาห์",
    },

    realityChecks: [
      "ของชิ้นนี้จะช่วยแก้ปัญหาอะไรในชีวิตประจำวันเท่าไหร่?",
      "ถ้าวันนี้ไม่ซื้อ จะเสียโอกาสอะไรหรือเปล่า?",
      "คุณแน่ใจหรือว่านี่คือสิ่งที่คุณต้องการจริงๆ?",
    ],

    score: {
      value: 2243454,
    },

    roast: "คุณไม่ได้ประหยัด 30% คุณกำลังจ่ายเงิน 70%",
  };
}