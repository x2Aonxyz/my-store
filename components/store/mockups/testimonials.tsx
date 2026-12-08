import { Star } from "lucide-react";

import { cn } from "cn";

export type Review = { name: string; rating: number; text: string };

// ตัวอย่าง: ร้านยังไม่มีระบบรีวิว รีวิวด้านล่างแต่งขึ้นทั้งหมด — ห้ามเอาขึ้นหน้าร้านจริงจนกว่าจะมีรีวิวจากลูกค้าจริง
export const sampleReviews: Review[] = [
  { name: "ลูกค้าตัวอย่าง ก.", rating: 5, text: "ของตรงรูป แพ็กมาดี ได้ของไวกว่าที่คิด" },
  { name: "ลูกค้าตัวอย่าง ข.", rating: 4, text: "แก้วสวย ขนาดพอดีมือ ซื้อเป็นของขวัญได้" },
  { name: "ลูกค้าตัวอย่าง ค.", rating: 5, text: "เสื้อผ้านุ่ม ซักแล้วไม่ย้วย จะกลับมาซื้ออีก" },
];

export function Rating({ value, className }: { value: number; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)} role="img" aria-label={`${value} จาก 5 ดาว`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={cn("size-4", n <= value ? "fill-tag text-tag" : "text-border")} strokeWidth={1.5} />
      ))}
    </span>
  );
}

export function Testimonials({ reviews }: { reviews: Review[] }) {
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {reviews.map((review) => (
        <li key={review.name} className="rounded-2xl bg-card p-5 ring-1 ring-border">
          <Rating value={review.rating} />
          <p className="mt-3 text-[0.9375rem] leading-relaxed">“{review.text}”</p>
          <p className="mt-4 text-sm font-semibold text-muted-foreground">{review.name}</p>
        </li>
      ))}
    </ul>
  );
}
