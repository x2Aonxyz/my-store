import Link from "next/link";

import { STORE_TAGLINE, Wordmark } from "./wordmark";

const columns = [
  {
    title: "ช้อปปิ้ง",
    links: [
      { href: "/", label: "หน้าแรก" },
      { href: "/#products", label: "สินค้าทั้งหมด" },
    ],
  },
  {
    title: "บัญชีของฉัน",
    links: [{ href: "/account", label: "เข้าสู่ระบบ / สมัครสมาชิก" }],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-shelf text-shelf-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[1.6fr_repeat(2,1fr)]">
        <div className="space-y-3">
          <Wordmark inverted />
          <p className="max-w-xs text-sm leading-relaxed text-shelf-foreground/75">{STORE_TAGLINE}</p>
          <p className="max-w-xs text-sm leading-relaxed text-shelf-foreground/75">
            ร้านตัวอย่างของคอร์ส Zero to Checkout — ยังไม่เปิดขายจริง
          </p>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <h2 className="font-heading text-sm font-semibold tracking-wide text-shelf-foreground">{column.title}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-shelf-foreground/75 transition-colors hover:text-tag hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-shelf-foreground/60">© 2569 MY STORE</p>
      </div>
    </footer>
  );
}
