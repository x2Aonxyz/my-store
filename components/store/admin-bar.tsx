import { ExternalLink, UserRound } from "lucide-react";
import Link from "next/link";

import { Wordmark } from "./wordmark";

const barLink =
  "inline-flex h-11 items-center gap-2 rounded-lg px-3 text-sm font-medium text-shelf-foreground/80 outline-none transition-colors hover:bg-shelf-foreground/10 hover:text-shelf-foreground focus-visible:ring-3 focus-visible:ring-shelf-foreground/60";

// แถบบนของหลังร้าน — สีกรมท่าเต็มแถบ เจ้าของร้านจะเห็นทันทีว่าไม่ได้อยู่หน้าร้าน
// ครั้งต่อไปมีหน้าใหม่ เช่น คำสั่งซื้อ ให้เพิ่มลิงก์ต่อจาก "สินค้า"
export function AdminBar({ userName }: { userName?: string }) {
  return (
    <header className="sticky top-0 z-30 bg-shelf text-shelf-foreground">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4">
        <Wordmark inverted />
        <span className="ml-1 border-l border-shelf-foreground/25 pl-3 text-sm text-shelf-foreground/80 max-sm:hidden">หลังร้าน</span>
        <nav aria-label="หลังร้าน" className="ml-1 sm:ml-6">
          <Link href="/admin" aria-current="page" className={`${barLink} aria-[current=page]:bg-shelf-foreground/12 aria-[current=page]:text-shelf-foreground`}>
            สินค้า
          </Link>
        </nav>
        <div className="-mr-3 ml-auto flex items-center">
          <Link href="/" className={barLink}>
            <ExternalLink className="size-5 sm:size-4" aria-hidden />
            <span className="sr-only sm:not-sr-only">ดูหน้าร้าน</span>
          </Link>
          <Link href="/account" className={barLink}>
            <UserRound className="size-5 sm:size-4" aria-hidden />
            <span className="sr-only sm:not-sr-only sm:max-w-40 sm:truncate">{userName ?? "บัญชี"}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
