"use client";

// หน้าสมาชิกสำเร็จรูป (ครั้งที่ 3) — มากับชุด UI ของร้าน ไม่ต้องเขียนเอง
// ทุกปุ่มยิง fetch แบบเดียวกับที่เราพิมพ์เองใน DevTools Console เปิดแท็บ Network แล้วกดดูได้ว่าส่งอะไรไป

import { LoaderCircle } from "lucide-react";
import Link from "next/link";
import { type FormEvent, useEffect, useState } from "react";

import { AnnouncementBar } from "@/components/store/announcement-bar";
import { AuthField, AuthPanel, AuthShell, FormError, GoogleButton, OrDivider } from "@/components/store/auth";
import { PasswordField } from "@/components/store/password-field";
import { SiteFooter } from "@/components/store/site-footer";
import { SiteHeader } from "@/components/store/site-header";
import { Button, buttonVariants } from "@/components/ui/button";

// role มีตั้งแต่ครั้งที่ 4 — ร้านที่ยังไม่ได้ทำ /api/me จะไม่ส่งมา ปุ่มหลังร้านก็แค่ไม่ขึ้น
type Me = { id: string; name: string; email: string; role?: string };
type Mode = "sign-in" | "sign-up";

// Better Auth ตอบ error เป็นรหัสภาษาอังกฤษ แปลงเป็นข้อความที่ลูกค้าอ่านรู้เรื่อง
const ERROR_TEXT: Record<string, string> = {
  INVALID_EMAIL_OR_PASSWORD: "อีเมลหรือรหัสผ่านไม่ถูกต้อง",
  USER_ALREADY_EXISTS: "อีเมลนี้สมัครไว้แล้ว ลองเข้าสู่ระบบแทน",
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: "อีเมลนี้สมัครไว้แล้ว ลองเข้าสู่ระบบแทน",
  PASSWORD_TOO_SHORT: "รหัสผ่านต้องยาวอย่างน้อย 8 ตัว",
  INVALID_EMAIL: "รูปแบบอีเมลไม่ถูกต้อง",
  INVALID_ORIGIN: "ที่อยู่เว็บไม่ตรงกับ BETTER_AUTH_URL ใน .env",
};

// fetch พังแบบนี้เมื่อส่งไม่ถึงร้านเลย เช่น ปิด bun run dev ไปแล้ว
const NETWORK_ERROR = "ติดต่อร้านไม่ได้ — เช็คว่า bun run dev ยังรันอยู่ แล้วลองใหม่";

async function fetchMe(): Promise<Me | null> {
  const res = await fetch("/api/me");
  return res.ok ? res.json() : null;
}

export default function AccountPage() {
  const [me, setMe] = useState<Me | null>(null);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<Mode>("sign-in");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // เปิดหน้ามาถามร้านก่อนว่าเราเป็นใคร — browser แนบ cookie session ไปให้เอง
  useEffect(() => {
    // กลับมาจาก Google แล้วไม่สำเร็จ Better Auth จะส่งรหัส error มาท้าย URL เช่น /account?error=access_denied
    const googleError = new URLSearchParams(window.location.search).get("error");
    if (googleError) setError(`เข้าสู่ระบบด้วย Google ไม่สำเร็จ (${googleError})`);

    fetchMe()
      .then(setMe)
      .catch(() => setError(NETWORK_ERROR))
      .finally(() => setLoading(false));
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError("");

    try {
      const res = await fetch(`/api/auth/${mode}/email`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          password: form.get("password"),
        }),
      });

      if (res.ok) {
        setMe(await fetchMe());
      } else {
        const body = await res.json().catch(() => ({}));
        setError(ERROR_TEXT[body.code] ?? body.message ?? "เกิดข้อผิดพลาด ลองใหม่อีกครั้ง");
      }
    } catch {
      setError(NETWORK_ERROR);
    } finally {
      setBusy(false);
    }
  }

  // Google: ขอลิงก์จากร้านก่อน แล้วพา browser ไปหน้า login ของ Google — ล็อกอินเสร็จ Google ส่งกลับมาที่ /account เอง
  async function signInWithGoogle() {
    setBusy(true);
    setError("");

    try {
      const res = await fetch("/api/auth/sign-in/social", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ provider: "google", callbackURL: "/account", errorCallbackURL: "/account" }),
      });
      if (res.ok) {
        const { url } = await res.json();
        window.location.href = url;
        return;
      }
      setError("เข้าสู่ระบบด้วย Google ไม่ได้ — เช็ค GOOGLE_CLIENT_ID และ GOOGLE_CLIENT_SECRET ใน .env");
    } catch {
      setError(NETWORK_ERROR);
    }
    setBusy(false);
  }

  async function signOut() {
    setBusy(true);
    setError("");

    try {
      const res = await fetch("/api/auth/sign-out", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "{}",
      });
      // ถ้าร้านไม่ยืนยันว่าออกแล้ว session ยังใช้ได้อยู่ — ห้ามทำหน้าเหมือนออกแล้ว คนถัดไปที่ใช้เครื่องนี้จะได้บัญชีเราไป
      if (res.ok) setMe(null);
      else setError("ออกจากระบบไม่สำเร็จ ลองใหม่อีกครั้ง");
    } catch {
      setError(NETWORK_ERROR);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <AnnouncementBar messages={["ร้านตัวอย่างของคอร์ส Zero to Checkout · ยังไม่เปิดขายจริง"]} />
      <SiteHeader />
      <main className="flex flex-1 flex-col">
        <AuthShell>
          {loading ? (
            <p className="flex items-center gap-2 py-16 text-muted-foreground">
              <LoaderCircle className="size-4 animate-spin" aria-hidden />
              กำลังโหลด…
            </p>
          ) : me ? (
            <AuthPanel title={`สวัสดี คุณ${me.name}`} description={me.email}>
              {error && (
                <div className="mb-4">
                  <FormError>{error}</FormError>
                </div>
              )}
              {me.role === "admin" && (
                <Link href="/admin" className={buttonVariants({ size: "lg", className: "mb-3 h-11 w-full" })}>
                  ไปหลังร้าน
                </Link>
              )}
              <Button variant="outline" size="lg" className="h-11 w-full rounded-lg" onClick={signOut} disabled={busy}>
                ออกจากระบบ
              </Button>
            </AuthPanel>
          ) : (
            <AuthPanel
              title={mode === "sign-in" ? "เข้าสู่ระบบ" : "สมัครสมาชิก"}
              description={
                <>
                  {mode === "sign-in" ? "ยังไม่มีบัญชี? " : "มีบัญชีแล้ว? "}
                  <button
                    type="button"
                    disabled={busy}
                    className="font-semibold text-primary underline underline-offset-4 disabled:opacity-50"
                    onClick={() => {
                      setMode(mode === "sign-in" ? "sign-up" : "sign-in");
                      setError("");
                    }}
                  >
                    {mode === "sign-in" ? "สมัครสมาชิก" : "เข้าสู่ระบบ"}
                  </button>
                </>
              }
            >
              <GoogleButton onClick={signInWithGoogle} disabled={busy}>
                เข้าสู่ระบบด้วย Google
              </GoogleButton>
              <OrDivider />
              {/* key เปลี่ยนตาม mode ฟอร์มจะเริ่มใหม่ ช่องชื่อไม่ค้างตอนสลับ */}
              <form key={mode} onSubmit={submit} className="flex flex-col gap-4">
                {mode === "sign-up" && <AuthField label="ชื่อ" name="name" type="text" autoComplete="name" />}
                <AuthField label="อีเมล" name="email" type="email" autoComplete="email" />
                <PasswordField
                  label="รหัสผ่าน (อย่างน้อย 8 ตัว)"
                  name="password"
                  autoComplete={mode === "sign-in" ? "current-password" : "new-password"}
                  minLength={8}
                />
                {error && <FormError>{error}</FormError>}
                <Button type="submit" size="lg" className="h-11 rounded-lg text-[0.9375rem]" disabled={busy}>
                  {busy && <LoaderCircle className="size-4 animate-spin" aria-hidden />}
                  {mode === "sign-in" ? "เข้าสู่ระบบ" : "สมัครสมาชิก"}
                </Button>
              </form>
            </AuthPanel>
          )}
        </AuthShell>
      </main>
      <SiteFooter />
    </>
  );
}
