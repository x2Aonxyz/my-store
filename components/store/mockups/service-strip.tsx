import { Headphones, type LucideIcon, RotateCcw, ShieldCheck, Truck } from "lucide-react";

export type Service = { title: string; note: string; icon: LucideIcon };

// ตัวอย่าง: เงื่อนไขบริการแต่งขึ้น — ร้านจริงต้องใส่เงื่อนไขที่ทำได้จริงเท่านั้น
export const sampleServices: Service[] = [
  { title: "จัดส่งทั่วประเทศ", note: "ติดตามพัสดุได้ทุกชิ้น", icon: Truck },
  { title: "คืนสินค้าได้ใน 7 วัน", note: "ถ้าของไม่ตรงปก", icon: RotateCcw },
  { title: "ชำระเงินปลอดภัย", note: "ร้านไม่เก็บเลขบัตร", icon: ShieldCheck },
  { title: "ติดต่อร้านได้", note: "ตอบภายในวันทำการ", icon: Headphones },
];

export function ServiceStrip({ services }: { services: Service[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-6 rounded-2xl bg-card p-6 ring-1 ring-border md:grid-cols-4">
      {services.map(({ title, note, icon: Icon }) => (
        <li key={title} className="flex items-center gap-3">
          <Icon className="size-7 shrink-0 text-primary" strokeWidth={1.5} />
          <div>
            <p className="text-sm font-semibold">{title}</p>
            <p className="text-xs text-muted-foreground">{note}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
