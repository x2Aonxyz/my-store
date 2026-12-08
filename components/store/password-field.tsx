"use client";

import { Eye, EyeOff } from "lucide-react";
import { type ComponentProps, useId, useState } from "react";

import { authInputClass } from "./auth";

// ช่องรหัสผ่านต้องมีปุ่มเปิดดูเสมอ — พิมพ์ผิดตัวเดียวแล้วมองไม่เห็นคือสาเหตุอันดับต้น ๆ ที่ลูกค้าเข้าสู่ระบบไม่ได้
// อยู่แยกไฟล์เพราะต้องเป็น Client Component (มี state) ส่วน auth.tsx ถูกหน้า /ui ซึ่งเป็น Server Component ใช้อยู่
export function PasswordField({ label, ...input }: { label: string } & Omit<ComponentProps<"input">, "type">) {
  const id = useId();
  const [visible, setVisible] = useState(false);

  return (
    <div className="flex flex-col gap-1.5 text-sm font-medium">
      <label htmlFor={id}>{label}</label>
      <div className="relative">
        <input id={id} required type={visible ? "text" : "password"} className={`${authInputClass} pr-11`} {...input} />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "ซ่อนรหัสผ่าน" : "แสดงรหัสผ่าน"}
          aria-pressed={visible}
          aria-controls={id}
          className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-lg text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          {visible ? <EyeOff className="size-[1.125rem]" aria-hidden /> : <Eye className="size-[1.125rem]" aria-hidden />}
        </button>
      </div>
    </div>
  );
}
