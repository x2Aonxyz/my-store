import { ShoppingBag } from "lucide-react";
import Link from "next/link";

import { cn } from "cn";

// ชื่อร้าน — เปลี่ยนชื่อร้านที่นี่ที่เดียว
export const STORE_NAME = "MY STORE";
export const STORE_TAGLINE = "Know the Core · Build the Store";

export function Wordmark({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-2 rounded-md font-heading text-xl font-bold tracking-tight outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        inverted ? "text-shelf-foreground" : "text-primary",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "grid size-8 place-items-center rounded-lg",
          inverted ? "bg-tag text-tag-foreground" : "bg-primary text-primary-foreground",
        )}
      >
        <ShoppingBag className="size-4.5" strokeWidth={2.25} />
      </span>
      {STORE_NAME}
    </Link>
  );
}
