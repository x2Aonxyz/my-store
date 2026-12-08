import { PackageIcon, ShoppingCart } from "lucide-react";

import { percentOff } from "@/components/store/price-tag";
import { formatPrice } from "@/components/store/price";
import type { Product } from "@/lib/types";

type ProductCardProps = {
  product: Product;
  // ใส่เมื่อร้านมีตะกร้าแล้ว (ครั้งที่ 5) — ไม่ใส่ = ไม่แสดงปุ่ม
  onAddToCart?: (product: Product) => void;
};

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const soldOut = product.stock === 0;
  // ส่วนลดคำนวณจากราคาจริงเท่านั้น
  const off = soldOut ? null : percentOff(product.price, product.salePrice);
  const salePrice = off !== null ? product.salePrice : null;
  const lowStock = !soldOut && product.stock <= 10;

  return (
    <article
      id={`product-${product.id}`}
      className="group relative flex scroll-mt-32 flex-col overflow-hidden rounded-xl bg-card ring-1 ring-border transition-shadow hover:shadow-[0_12px_28px_-18px_oklch(0.27_0.08_262/0.5)]"
    >
      <div className="relative bg-muted">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            loading="lazy"
            className="aspect-square w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
          />
        ) : (
          <div className="grid aspect-square w-full place-items-center text-muted-foreground">
            <PackageIcon className="size-12" strokeWidth={1.25} aria-hidden />
          </div>
        )}
        {soldOut && <div aria-hidden className="absolute inset-0 bg-card/50" />}
        {off !== null && (
          <span className="absolute top-2 left-2 rounded-md bg-sale px-1.5 py-0.5 text-xs font-semibold text-white tabular">
            -{off}%
          </span>
        )}
        {soldOut && (
          <span className="absolute top-2 left-2 rounded-md bg-foreground/75 px-1.5 py-0.5 text-xs font-semibold text-white">
            สินค้าหมด
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col border-t border-border px-3 pt-2.5 pb-3 md:px-3.5">
        <h3 className="line-clamp-2 min-h-[2lh] text-sm leading-[1.35] text-foreground">{product.name}</h3>
        {product.description && <p className="sr-only">{product.description}</p>}

        <div className="flex items-end justify-between gap-2 pt-1">
          <div className="min-w-0">
            <p
              className={`font-heading text-xl leading-none font-semibold tabular ${
                salePrice ? "text-sale" : soldOut ? "text-muted-foreground" : "text-primary"
              }`}
            >
              {formatPrice(salePrice ?? product.price)}
            </p>
            {/* บรรทัดเดียวใต้ราคา: ราคาเดิม และ/หรือจำนวนที่เหลือ — ว่างก็ยังจองที่ไว้ การ์ดในแถวจะได้สูงเท่ากัน */}
            <p className="mt-1 min-h-[1lh] text-xs text-muted-foreground tabular">
              {salePrice && <s>{formatPrice(product.price)}</s>}
              {salePrice && lowStock && " · "}
              {lowStock && <span className="font-semibold text-primary">เหลือ {product.stock} ชิ้น</span>}
            </p>
          </div>
          {onAddToCart && !soldOut && (
            <button
              type="button"
              onClick={() => onAddToCart(product)}
              aria-label={`หยิบ ${product.name} ใส่ตะกร้า`}
              className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary/85 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:translate-y-px"
            >
              <ShoppingCart className="size-4" strokeWidth={2} />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
