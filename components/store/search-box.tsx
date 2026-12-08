import { Search } from "lucide-react";

import { cn } from "cn";

// ค้นหาด้วยชื่อสินค้า — ส่งแบบ GET กลับมาที่หน้าร้าน (/?q=...) หน้าร้านกรองรายการเอง
export function SearchBox({ defaultValue = "", className }: { defaultValue?: string; className?: string }) {
  return (
    <form action="/" role="search" className={cn("relative w-full", className)}>
      <label htmlFor="store-search" className="sr-only">
        ค้นหาสินค้า
      </label>
      <input
        id="store-search"
        name="q"
        type="search"
        defaultValue={defaultValue}
        placeholder="ค้นหาสินค้า"
        className="h-11 w-full rounded-full border border-input bg-card pr-14 pl-5 text-[0.9375rem] outline-none transition-[border-color,box-shadow] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
      />
      <button
        type="submit"
        aria-label="ค้นหา"
        className="absolute top-1 right-1 grid size-9 place-items-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary/85 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        <Search className="size-4.5" strokeWidth={2.25} />
      </button>
    </form>
  );
}
