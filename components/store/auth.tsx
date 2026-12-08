import type { ComponentProps, ReactNode } from "react";

import { cn } from "cn";

import { ShelfEdge } from "./price-tag";
import { STORE_NAME } from "./wordmark";

// กรอบหน้าสมาชิก: ฝั่งซ้ายเป็นป้ายร้าน (เฉพาะจอใหญ่) ฝั่งขวาเป็นฟอร์ม
export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto grid w-full max-w-5xl flex-1 items-start gap-10 px-4 py-8 md:py-14 lg:grid-cols-[1fr_440px] lg:items-center">
      <aside className="hidden overflow-hidden rounded-2xl bg-secondary lg:block">
        <div className="px-10 pt-10">
          <p className="font-heading text-4xl leading-tight font-semibold tracking-tight text-primary">
            ยินดีต้อนรับสู่ {STORE_NAME}
          </p>
          <p className="mt-3 max-w-sm text-base leading-relaxed text-secondary-foreground/80">
            เข้าสู่ระบบแล้ว ร้านรู้ว่าเป็นคุณจนกว่าจะกดออกจากระบบ
          </p>
        </div>
        <div aria-hidden className="mt-10 flex items-end justify-center gap-3 px-10">
          {["/products/mug.webp", "/products/tote.webp", "/products/notebook.webp"].map((src, i) => (
            <img key={src} src={src} alt="" className={cn("rounded-t-xl object-cover", i === 1 ? "w-[36%]" : "w-[28%]")} />
          ))}
        </div>
        <ShelfEdge className="h-3" />
      </aside>
      <div className="w-full">{children}</div>
    </div>
  );
}

export function AuthPanel({ title, description, children }: { title: string; description?: ReactNode; children: ReactNode }) {
  return (
    <section className="rounded-2xl bg-card p-6 shadow-[0_18px_40px_-28px_oklch(0.27_0.08_262/0.55)] ring-1 ring-border sm:p-8">
      <h1 className="font-heading text-2xl font-semibold tracking-tight">{title}</h1>
      {description && <div className="mt-1.5 text-sm text-muted-foreground">{description}</div>}
      <div className="mt-6">{children}</div>
    </section>
  );
}

// ใช้ร่วมกับ PasswordField ช่องทุกแบบในฟอร์มสมาชิกจะได้หน้าตาเดียวกัน
export const authInputClass =
  "h-11 w-full rounded-lg border border-input bg-card px-3.5 text-base outline-none transition-[border-color,box-shadow] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 aria-invalid:border-destructive";

export function AuthField({ label, ...input }: { label: string } & ComponentProps<"input">) {
  return (
    <label className="flex flex-col gap-1.5 text-sm font-medium">
      {label}
      <input required className={authInputClass} {...input} />
    </label>
  );
}

export function FormError({ children }: { children: ReactNode }) {
  return (
    <p role="alert" className="rounded-lg bg-destructive/8 px-3 py-2 text-sm text-destructive">
      {children}
    </p>
  );
}

export function OrDivider() {
  return (
    <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
      <span className="h-px flex-1 bg-border" />
      หรือ
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}

// โลโก้ G ตามแนวทางปุ่ม Sign in with Google
export function GoogleButton({ className, ...props }: ComponentProps<"button">) {
  return (
    <button
      type="button"
      className={cn(
        "flex h-11 w-full items-center justify-center gap-3 rounded-lg border border-input bg-card text-[0.9375rem] font-medium transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <svg viewBox="0 0 48 48" className="size-5" aria-hidden>
        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
      </svg>
      {props.children}
    </button>
  );
}
