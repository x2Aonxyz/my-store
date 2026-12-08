import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/types";

import { PriceTag, percentOff, ShelfEdge } from "./price-tag";

type HeroProps = {
  products: Product[];
};

// ส่วนเปิดหน้าร้าน: ข้อความสั้น + ชั้นวางสินค้าจริง 3 ชิ้น — ทุกตัวเลขนับจากรายการสินค้าจริง
export function Hero({ products }: HeroProps) {
  const onShelf = products.filter((p) => p.imageUrl).slice(0, 3);
  const onSale = products.filter((p) => percentOff(p.price, p.salePrice) !== null && p.stock > 0).length;

  return (
    <section className="bg-secondary">
      <div className="mx-auto grid max-w-6xl items-end gap-6 px-4 pt-6 md:grid-cols-[1fr_1.1fr] md:gap-12 md:pt-10">
        <div className="md:pb-16">
          <h1 className="font-heading text-[2rem] leading-[1.15] font-semibold tracking-tight text-balance text-primary md:text-5xl">
            ของใช้ดี ๆ หยิบได้ทุกวัน
          </h1>
          <p className="mt-2 max-w-md text-[0.9375rem] leading-relaxed text-secondary-foreground/80 md:text-lg">
            สินค้า {products.length} รายการ · ราคาและส่วนลดดูได้ที่ป้ายใต้สินค้า
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Button size="lg" nativeButton={false} render={<Link href="#products" />} className="h-11 gap-2 rounded-full px-6 text-[0.9375rem]">
              เลือกซื้อสินค้า
              <ArrowRight className="size-4" />
            </Button>
            {onSale > 0 && (
              <span className="rounded-md bg-tag px-3 py-1.5 text-sm font-semibold text-tag-foreground">
                ลดราคาอยู่ {onSale} รายการ
              </span>
            )}
          </div>
        </div>
        {onShelf.length > 0 && (
          <div>
            <ul className="flex items-end justify-center gap-3 px-1 md:gap-4">
              {onShelf.map((product, i) => (
                <li key={product.id} className={i === 1 ? "w-[36%]" : "w-[30%]"}>
                  <a href={`#product-${product.id}`} className="block rounded-t-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
                    <img
                      src={product.imageUrl ?? ""}
                      alt={product.name}
                      className="aspect-square w-full rounded-t-xl object-cover shadow-[0_10px_24px_-14px_oklch(0.27_0.08_262/0.55)]"
                    />
                  </a>
                </li>
              ))}
            </ul>
            <ShelfEdge className="h-2.5 rounded-t-sm shadow-[0_8px_14px_-6px_oklch(0.27_0.08_262/0.5)]" />
            <ul className="flex justify-center gap-3 px-1 pb-6 md:gap-4 md:pb-10">
              {onShelf.map((product, i) => (
                <li key={product.id} className={i === 1 ? "w-[36%]" : "w-[30%]"}>
                  <PriceTag price={product.price} salePrice={product.salePrice} soldOut={product.stock === 0} className="min-w-0" />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
