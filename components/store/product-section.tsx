import { SearchX } from "lucide-react";
import Link from "next/link";

import { ProductCard } from "@/components/product-card";
import type { Product } from "@/lib/types";

type ProductSectionProps = {
  products: Product[];
  query?: string;
};

export function ProductSection({ products, query }: ProductSectionProps) {
  return (
    <section id="products" className="mx-auto w-full max-w-6xl scroll-mt-28 px-4 py-12 md:py-16">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">
          {query ? `ผลการค้นหา “${query}”` : "สินค้าทั้งหมด"}
        </h2>
        <p className="text-sm text-muted-foreground tabular">
          {products.length} รายการ
          {query && (
            <>
              {" · "}
              <Link href="/#products" className="font-medium text-primary underline">
                ดูทั้งหมด
              </Link>
            </>
          )}
        </p>
      </div>
      {products.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-input px-6 py-14 text-center">
          <SearchX className="size-10 text-muted-foreground" strokeWidth={1.5} aria-hidden />
          <p className="font-heading text-lg font-semibold">ไม่พบสินค้าที่ตรงกับ “{query}”</p>
          <p className="text-sm text-muted-foreground">ลองค้นด้วยคำที่สั้นลง หรือดูสินค้าทั้งหมด</p>
          <Link href="/#products" className="mt-1 text-sm font-semibold text-primary underline">
            ดูสินค้าทั้งหมด
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4 xl:grid-cols-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

// ค้นด้วยชื่อหรือคำอธิบาย ไม่สนตัวพิมพ์เล็กใหญ่
export function filterProducts(products: Product[], query: string | undefined): Product[] {
  const q = query?.trim().toLowerCase();
  if (!q) return products;
  return products.filter((p) => p.name.toLowerCase().includes(q) || p.description?.toLowerCase().includes(q));
}
