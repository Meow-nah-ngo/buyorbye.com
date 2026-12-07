import { AnalysisService } from "@/lib/backend/AnalysisService";
import { validateInput, ValidationError } from "@/lib/backend/validate";

const service = new AnalysisService();

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "ข้อมูลที่ส่งมาไม่ใช่ JSON" }, { status: 400 });
  }

  try {
    const input = validateInput(body);
    const result = await service.analyze(input);
    return Response.json(result);
  } catch (e) {
    if (e instanceof ValidationError) {
      return Response.json({ error: e.message }, { status: 400 });
    }
    console.error("analyze failed", e);
    return Response.json({ error: "เกิดข้อผิดพลาดที่เซิร์ฟเวอร์ ลองใหม่อีกครั้ง" }, { status: 500 });
  }
}