import { Elysia } from "elysia";

import { auth } from "@/lib/auth";

export const meRoutes = new Elysia().get("/me", async ({ request, status }) => {
  const session = await auth.api.getSession({ headers: request.headers });

  if (!session) {
    return status(401, { error: "ยังไม่ได้เข้าสู่ระบบ" });
  }

  const { id, name, email, role } = session.user;
  return { id, name, email, role };
});
