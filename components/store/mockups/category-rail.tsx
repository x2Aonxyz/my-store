import { Gift, Headphones, Home, LayoutGrid, type LucideIcon, PenLine, Shirt } from "lucide-react";
import Link from "next/link";

export type Category = { label: string; href: string; icon: LucideIcon };

// ตัวอย่าง: ร้านยังไม่มีตารางหมวดหมู่ — เพิ่มคอลัมน์ category ใน products แล้วสร้างรายการนี้จาก database ได้
export const sampleCategories: Category[] = [
  { label: "ของใช้ในบ้าน", href: "#", icon: Home },
  { label: "แฟชั่น", href: "#", icon: Shirt },
  { label: "เครื่องเขียน", href: "#", icon: PenLine },
  { label: "แก็ดเจ็ต", href: "#", icon: Headphones },
  { label: "ของขวัญ", href: "#", icon: Gift },
  { label: "ดูทั้งหมด", href: "#", icon: LayoutGrid },
];

export function CategoryRail({ categories }: { categories: Category[] }) {
  return (
    <nav aria-label="หมวดหมู่สินค้า" className="-mx-4 overflow-x-auto px-4 [scrollbar-width:none]">
      <ul className="flex min-w-max gap-4 md:justify-between">
        {categories.map(({ label, href, icon: Icon }) => (
          <li key={label}>
            <Link href={href} className="group flex w-20 flex-col items-center gap-2 text-center text-xs font-medium">
              <span className="grid size-16 place-items-center rounded-full bg-secondary text-primary ring-1 ring-border transition-[background-color,transform] group-hover:-translate-y-0.5 group-hover:bg-tag group-hover:text-tag-foreground">
                <Icon className="size-6" strokeWidth={1.75} />
              </span>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
