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
  user: {
    additionalFields: {
      // input: false = ห้ามรับค่านี้จากคนสมัคร ไม่งั้นใครแนบ role: "admin" มาตอนสมัครก็ได้เป็นผู้ดูแลร้านทันที
      role: { type: "string", defaultValue: "customer", input: false },
    },
  },
  socialProviders: {
    // เข้าสู่ระบบด้วย Google — สองค่านี้ได้จาก Google Cloud Console (Lab 3 Part G)
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    },
  },
});
