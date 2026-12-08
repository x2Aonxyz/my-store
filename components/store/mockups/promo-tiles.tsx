import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { cn } from "cn";

export type Promo = { title: string; note: string; href: string; image: string; tone: "navy" | "tag" | "mist" };

// ตัวอย่าง: แบนเนอร์โปรโมชัน 3 ช่อง — ข้อความในนี้แต่งขึ้น ใช้จริงต้องเปลี่ยนเป็นแคมเปญของร้าน
export const samplePromos: Promo[] = [
  { title: "มาใหม่สัปดาห์นี้", note: "ถุงผ้าแคนวาสใบใหญ่", href: "#", image: "/products/tote.webp", tone: "mist" },
  { title: "ของขวัญชิ้นเล็ก", note: "แก้วและสมุดโน้ต", href: "#", image: "/products/mug.webp", tone: "tag" },
  { title: "ใส่สบายทุกวัน", note: "เสื้อยืดคอตตอน", href: "#", image: "/products/tshirt.webp", tone: "navy" },
];

const tones = {
  navy: "bg-shelf text-shelf-foreground",
  tag: "bg-tag text-tag-foreground",
  mist: "bg-secondary text-secondary-foreground",
};

export function PromoTiles({ promos }: { promos: Promo[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {promos.map((promo) => (
        <Link
          key={promo.title}
          href={promo.href}
          className={cn("group grid grid-cols-[1fr_42%] items-center overflow-hidden rounded-2xl", tones[promo.tone])}
        >
          <div className="p-5">
            <p className="font-heading text-xl leading-tight font-semibold">{promo.title}</p>
            <p className="mt-1 text-sm opacity-80">{promo.note}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold">
              ดูสินค้า
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
          <img src={promo.image} alt="" className="aspect-square h-full w-full object-cover" />
        </Link>
      ))}
    </div>
  );
}
