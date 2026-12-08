"use client";

import { Mail } from "lucide-react";
import { type FormEvent, useState } from "react";

// ตัวอย่าง: ฟอร์มรับข่าวสาร ยังไม่ได้ส่งไปไหน — ต่อจริงต้องมีตารางเก็บอีเมลและ API รับสมัคร
export function Newsletter() {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <div className="grid items-center gap-6 rounded-2xl bg-shelf p-6 text-shelf-foreground md:grid-cols-[auto_1fr_1.1fr] md:p-8">
      <span className="hidden size-14 place-items-center rounded-full bg-tag text-tag-foreground md:grid">
        <Mail className="size-6" strokeWidth={1.75} />
      </span>
      <div>
        <p className="font-heading text-2xl font-semibold">รับข่าวสินค้ามาใหม่</p>
        <p className="mt-1 text-sm text-shelf-foreground/75">ส่งอีเมลเฉพาะตอนมีของใหม่ ยกเลิกได้ทุกเมื่อ</p>
      </div>
      {sent ? (
        <p role="status" className="rounded-lg bg-white/10 px-4 py-3 text-sm">
          นี่คือฟอร์มตัวอย่าง — ยังไม่ได้บันทึกอีเมลจริง
        </p>
      ) : (
        <form onSubmit={submit} className="flex gap-2">
          <label htmlFor="newsletter-email" className="sr-only">
            อีเมล
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            placeholder="อีเมลของคุณ"
            className="h-11 min-w-0 flex-1 rounded-full border-0 bg-card px-5 text-foreground outline-none placeholder:text-muted-foreground focus-visible:ring-3 focus-visible:ring-tag/60"
          />
          <button
            type="submit"
            className="h-11 shrink-0 rounded-full bg-tag px-5 text-sm font-semibold text-tag-foreground transition-colors hover:bg-tag/85 focus-visible:ring-3 focus-visible:ring-white/50 focus-visible:outline-none"
          >
            สมัครรับข่าว
          </button>
        </form>
      )}
    </div>
  );
}
