import { Elysia } from "elysia";
import { productRoutes } from "./products";

// API for the store is contained in this single instance
// The prefix must match the app/api/ routes used by Next.js
export const app = new Elysia({ prefix: "/api" })
  .get("/health", () => ({
    ok: true,
    message: "Server is running",
    name: "my-store",
  }))
  .get("/home", () => ({
    ok: true,
    message: "Welcome to my-store",
    name: "my-store",
  }))
  .use(productRoutes);
