import type { Context } from "elysia";

import { auth } from "@/lib/auth";

// ยามเฝ้าประตูหลังร้าน — ถามสองคำถามตามลำดับ: เป็นใคร (401) แล้วค่อย มีสิทธิ์ไหม (403)
// ไม่ return อะไร = ผ่าน ให้ request เดินต่อไปถึง route
export async function requireAdmin({ request, status }: Pick<Context, "request" | "status">) {
  const session = await auth.api.getSession({ headers: request.headers });

  if (!session) {
    return status(401, { error: "ยังไม่ได้เข้าสู่ระบบ" });
  }

  if (session.user.role !== "admin") {
    return status(403, { error: "เฉพาะผู้ดูแลร้านเท่านั้น" });
  }
}
