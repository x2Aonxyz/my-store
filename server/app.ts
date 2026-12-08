import { Elysia } from "elysia";

import { auth } from "@/lib/auth";

import { meRoutes } from "./me";
import { productRoutes } from "./products";

// API ทั้งหมดของร้านอยู่ใน instance นี้ตัวเดียว
// prefix ต้องตรงกับโฟลเดอร์ app/api/ ที่ Next ส่ง request เข้ามา
export const app = new Elysia({ prefix: "/api" })
  // ส่ง request ทุกตัวใต้ /api/auth/* ให้ Better Auth จัดการเอง (สมัคร เข้า ออก)
  .mount(auth.handler)
  .get("/health", () => ({ ok: true }))
  .use(productRoutes)
  .use(meRoutes);
