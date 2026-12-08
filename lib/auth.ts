import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";

import { db } from "@/db";
import * as schema from "@/db/schema";

// ระบบสมาชิกทั้งหมดของร้านอยู่ในตัวนี้ตัวเดียว: สมัคร เข้า ออก และตรวจว่าใครเข้ามา
// ใช้ database ตัวเดียวกับสินค้า ตาราง user / session / account / verification อยู่ใน db/schema.ts
// BETTER_AUTH_SECRET กับ BETTER_AUTH_URL ใน .env Better Auth อ่านเองไม่ต้องส่งเข้ามา
export const auth = betterAuth({
  database: drizzleAdapter(db, { provider: "pg", schema }),
  emailAndPassword: { enabled: true },
});
