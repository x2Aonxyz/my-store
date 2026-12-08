import { ShoppingCart, UserRound } from "lucide-react";
import Link from "next/link";

import { SearchBox } from "./search-box";
import { Wordmark } from "./wordmark";

type SiteHeaderProps = {
  searchValue?: string;
  // ใส่จำนวนเมื่อร้านมีตะกร้าแล้ว (ครั้งที่ 5) — ไม่ใส่ = ไม่แสดงปุ่มตะกร้า
  cartCount?: number;
};

const iconLink =
  "relative flex flex-col items-center gap-0.5 rounded-lg px-2 py-1 text-xs font-medium text-foreground/80 outline-none transition-colors hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50";

export function SiteHeader({ searchValue, cartCount }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-card/95 backdrop-blur-sm">
      <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 px-4 py-3 md:grid-cols-[auto_1fr_auto] md:gap-x-8 md:py-4">
        <Wordmark className="md:col-start-1 md:row-start-1" />
        <SearchBox
          defaultValue={searchValue}
          className="col-span-2 row-start-2 md:col-span-1 md:col-start-2 md:row-start-1 md:max-w-xl md:justify-self-center"
        />
        <nav aria-label="บัญชีและตะกร้า" className="col-start-2 row-start-1 flex items-center gap-1 justify-self-end md:col-start-3">
          <Link href="/account" className={iconLink}>
            <UserRound className="size-5.5" strokeWidth={1.75} />
            บัญชี
          </Link>
          {cartCount !== undefined && (
            <Link href="/cart" className={iconLink}>
              <ShoppingCart className="size-5.5" strokeWidth={1.75} />
              ตะกร้า
              {cartCount > 0 && (
                <span className="absolute -top-0.5 right-0 grid min-w-4.5 place-items-center rounded-full bg-primary px-1 text-xs leading-4.5 font-semibold text-primary-foreground tabular">
                  {cartCount}
                </span>
              )}
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
