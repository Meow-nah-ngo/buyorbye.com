import { RoastService } from "@/lib/backend/RoastService";
import { validateInput, ValidationError } from "@/lib/backend/validate";

const service = new RoastService();

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "ข้อมูลที่ส่งมาไม่ใช่ JSON" }, { status: 400 });
  }

  try {
    const input = validateInput(body);
    const { score, roast } = await service.generate(input);
    return Response.json({ score, roast });
  } catch (e) {
    if (e instanceof ValidationError) {
      return Response.json({ error: e.message }, { status: 400 });
    }
    console.error("roast failed", e);
    return Response.json({ error: "เกิดข้อผิดพลาดที่เซิร์ฟเวอร์ ลองใหม่อีกครั้ง" }, { status: 500 });
  }
  
}
