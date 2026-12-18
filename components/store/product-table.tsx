import { cn } from "cn";
import { PackageIcon, Pencil } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/types";

import { formatPrice } from "./price";

// เกณฑ์เดียวกับป้าย "เหลือ N ชิ้น" บนการ์ดสินค้าหน้าร้าน
export const LOW_STOCK = 10;

type ProductTableProps = {
  products: Product[];
  // แถวที่เพิ่งบันทึก ไฮไลต์ให้หาเจอ
  savedId: number | null;
  onEdit: (product: Product) => void;
};

const th = "px-3 py-2.5 text-sm font-medium text-muted-foreground first:pl-4 last:pr-2 sm:first:pl-5 sm:last:pr-4";
const td = "px-3 py-2.5 first:pl-4 last:pr-2 sm:first:pl-5 sm:last:pr-4";

export function ProductTable({ products, savedId, onEdit }: ProductTableProps) {
  // ยังไม่มีสินค้าชิ้นไหนมีรูปเลย ก็ไม่ต้องมีช่องรูป — กล่องเปล่าเรียงกันทุกแถวไม่ช่วยให้หาของเจอ
  const showPhotos = products.some((product) => product.imageUrl);

  return (
    <TableFrame>
      {products.map((product) => (
        <tr key={product.id} className={cn("border-t border-border transition-colors duration-200", product.id === savedId ? "bg-ok/10" : "hover:bg-muted/60")}>
          <th scope="row" className={cn(td, "w-full text-left font-normal")}>
            <div className="flex items-center gap-3">
              {showPhotos && <Photo src={product.imageUrl} />}
              <div className="min-w-0">
                <p className="line-clamp-2 text-[0.9375rem] leading-snug font-medium">{product.name}</p>
                {product.description && <p className="mt-0.5 line-clamp-1 text-sm text-muted-foreground max-md:hidden">{product.description}</p>}
                <div className="mt-1 text-sm md:hidden">
                  <Stock count={product.stock} unit />
                </div>
              </div>
            </div>
          </th>
          <td className={cn(td, "text-right whitespace-nowrap")}>
            <Price product={product} />
          </td>
          <td className={cn(td, "text-right whitespace-nowrap max-md:hidden")}>
            <Stock count={product.stock} />
          </td>
          <td className={cn(td, "text-right")}>
            <Button variant="ghost" size="lg" className="h-11 min-w-11 px-3 text-primary" aria-label={`แก้ไข ${product.name}`} onClick={() => onEdit(product)}>
              <Pencil className="size-4" aria-hidden />
              <span className="max-sm:hidden">แก้ไข</span>
            </Button>
          </td>
        </tr>
      ))}
    </TableFrame>
  );
}

function TableFrame({ children }: { children: ReactNode }) {
  return (
    <table className="w-full border-collapse">
      <thead>
        <tr className="bg-muted/60">
          <th scope="col" className={cn(th, "text-left")}>
            สินค้า
          </th>
          <th scope="col" className={cn(th, "text-right")}>
            ราคา
          </th>
          <th scope="col" className={cn(th, "text-right max-md:hidden")}>
            คงเหลือ
          </th>
          <th scope="col" className={th}>
            <span className="sr-only">จัดการ</span>
          </th>
        </tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  );
}

// โครงตารางเปล่าระหว่างรอ — ของจริงมาแทนที่เดิม หน้าไม่กระโดด
export function ProductTableSkeleton() {
  return (
    <div aria-hidden className="animate-pulse motion-reduce:animate-none">
      <TableFrame>
        {["w-40", "w-52", "w-36", "w-48", "w-44"].map((width) => (
          <tr key={width} className="border-t border-border">
            <td className={cn(td, "w-full")}>
              <div className={cn("my-2 h-4 max-w-full rounded bg-muted", width)} />
            </td>
            <td className={td}>
              <div className="ml-auto h-4 w-14 rounded bg-muted" />
            </td>
            <td className={cn(td, "max-md:hidden")}>
              <div className="ml-auto h-4 w-10 rounded bg-muted" />
            </td>
            <td className={td}>
              <div className="h-11 w-11 sm:w-20" />
            </td>
          </tr>
        ))}
      </TableFrame>
    </div>
  );
}

function Photo({ src }: { src: string | null }) {
  if (src) return <img src={src} alt="" className="size-12 shrink-0 rounded-md bg-muted object-cover" />;
  return (
    <span className="grid size-12 shrink-0 place-items-center rounded-md bg-muted text-muted-foreground">
      <PackageIcon className="size-5" strokeWidth={1.5} aria-hidden />
    </span>
  );
}

function Price({ product: { price, salePrice } }: { product: Product }) {
  return (
    <>
      <p className={cn("font-heading text-base leading-tight font-semibold tabular", salePrice ? "text-sale" : "text-foreground")}>
        {salePrice && <span className="sr-only">ราคาลด </span>}
        {formatPrice(salePrice ?? price)}
      </p>
      {salePrice && (
        <s className="text-sm text-muted-foreground tabular">
          <span className="sr-only">ราคาเต็ม </span>
          {formatPrice(price)}
        </s>
      )}
    </>
  );
}

// จำนวนพร้อมป้ายเมื่อต้องรีบเติมของ — บอกด้วยคำ ไม่ใช่ด้วยสีอย่างเดียว
function Stock({ count, unit = false }: { count: number; unit?: boolean }) {
  const label = count === 0 ? "หมด" : count <= LOW_STOCK ? "ใกล้หมด" : null;

  return (
    <span className="inline-flex items-center gap-2">
      {label && (
        <span className={cn("rounded-md px-1.5 py-0.5 text-xs font-semibold", count === 0 ? "bg-foreground text-background" : "bg-secondary text-primary")}>{label}</span>
      )}
      {unit && count > 0 && <span className="text-muted-foreground tabular">เหลือ {count.toLocaleString("th-TH")} ชิ้น</span>}
      {!unit && <span className="tabular">{count.toLocaleString("th-TH")}</span>}
    </span>
  );
}
