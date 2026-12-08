"use client";

import { useState } from "react";

import { ProductCard } from "@/components/product-card";
import type { Product } from "@/lib/types";

// ตัวอย่าง: การ์ดสินค้าแบบมีปุ่มตะกร้า — ตัวนับนี้อยู่ในหน้าเท่านั้น ตะกร้าจริงมาในครั้งที่ 5
export function CartButtonDemo({ product }: { product: Product }) {
  const [count, setCount] = useState(0);

  return (
    <div>
      <ProductCard product={product} onAddToCart={() => setCount((n) => n + 1)} />
      <p role="status" className="mt-3 px-1 text-xs text-muted-foreground tabular">
        กดแล้ว {count} ครั้ง
      </p>
    </div>
  );
}
