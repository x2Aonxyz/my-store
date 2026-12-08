import { cn } from "cn";

import { formatPrice } from "./price";

type PriceTagProps = {
  price: string;
  salePrice: string | null;
  soldOut?: boolean;
  className?: string;
};

// ลดกี่เปอร์เซ็นต์ — คำนวณจากราคาจริงเท่านั้น ไม่มีตัวเลขโปรที่แต่งขึ้นเอง
export function percentOff(price: string, salePrice: string | null): number | null {
  if (!salePrice) return null;
  const off = Math.round((1 - Number(salePrice) / Number(price)) * 100);
  return off > 0 ? off : null;
}

// ป้ายราคาห้อยใต้ชั้นวางแบบซูเปอร์มาร์เก็ต: ขาว = ราคาปกติ · เหลือง = ลดราคา · เทา = หมด
export function PriceTag({ price, salePrice, soldOut = false, className }: PriceTagProps) {
  const off = percentOff(price, salePrice);
  const onSale = off !== null && !soldOut;

  return (
    <div
      className={cn(
        "relative inline-flex min-w-28 flex-col rounded-b-lg px-3 pt-2 pb-2.5 shadow-[0_6px_10px_-6px_oklch(0.27_0.08_262/0.45)]",
        onSale ? "bg-tag text-tag-foreground" : soldOut ? "bg-muted text-muted-foreground" : "bg-card text-foreground",
        !onSale && "ring-1 ring-border ring-inset",
        className,
      )}
    >
      {/* รูร้อยป้าย */}
      <span aria-hidden className="absolute top-1.5 right-2 size-1.5 rounded-full bg-shelf/25" />
      {soldOut ? (
        <span className="font-heading text-base font-semibold">สินค้าหมด</span>
      ) : onSale && salePrice ? (
        <>
          <span className="flex items-center gap-1.5 text-xs font-semibold">
            <span className="rounded-sm bg-sale px-1 py-px text-xs leading-tight text-white tabular">-{off}%</span>
            <s className="tabular opacity-70">{formatPrice(price)}</s>
          </span>
          <span className="font-heading text-xl leading-tight font-semibold text-sale tabular">{formatPrice(salePrice)}</span>
        </>
      ) : (
        <span className="font-heading text-xl leading-tight font-semibold tabular">{formatPrice(price)}</span>
      )}
    </div>
  );
}

// ขอบชั้นวาง: เส้นที่ป้ายราคาห้อยลงมา
export function ShelfEdge({ className }: { className?: string }) {
  return <div aria-hidden className={cn("h-1.5 w-full bg-shelf", className)} />;
}
