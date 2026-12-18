"use client";

// หน้าหลังร้านสำเร็จรูป (ครั้งที่ 4) — มากับชุด UI ของร้าน ไม่ต้องเขียนเอง
// หน้านี้ซ่อนฟอร์มจากคนที่ไม่ใช่ admin ก็จริง แต่นั่นเป็นแค่ความสุภาพ ไม่ใช่ความปลอดภัย
// คนที่กันลูกค้าแก้ราคาได้จริงคือ requireAdmin ใน server/guard.ts

import { cn } from "cn";
import { CheckCircle2, LoaderCircle, Plus, RotateCw, Search } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { AdminBar } from "@/components/store/admin-bar";
import { AuthPanel, authInputClass, FormError } from "@/components/store/auth";
import type { ProductInput } from "@/components/store/product-form";
import { ProductSheet } from "@/components/store/product-sheet";
import { LOW_STOCK, ProductTable, ProductTableSkeleton } from "@/components/store/product-table";
import { SiteFooter } from "@/components/store/site-footer";
import { SiteHeader } from "@/components/store/site-header";
import { Button, buttonVariants } from "@/components/ui/button";
import type { Product } from "@/lib/types";

type Me = { name: string; role?: string };

const NETWORK_ERROR = "ติดต่อร้านไม่ได้ — เช็คว่า bun run dev ยังรันอยู่ แล้วลองใหม่";

// ขอข้อมูลจาก API ของเรา — null = ยังไม่ได้เข้าสู่ระบบ (401) · อย่างอื่นที่ผิดปกติให้บอกว่าพังที่ไหน จะได้ไล่ถูกจุด
async function load<T>(path: string): Promise<T | null> {
  const res = await fetch(path);
  if (res.status === 401) return null;
  const body: T | null = await res.json().catch(() => null);
  if (!res.ok || body === null) {
    throw new Error(`${path} ตอบกลับมาผิดปกติ (${res.status}) — ดูข้อความ error ใน terminal ที่รัน bun run dev`);
  }
  return body;
}

// fetch โยน TypeError เมื่อส่งไม่ถึงร้านเลย นอกนั้นเป็นข้อความที่ load เขียนไว้
function problemText(problem: unknown) {
  return problem instanceof Error && !(problem instanceof TypeError) ? problem.message : NETWORK_ERROR;
}

// server ตอบ status มา หน้าเว็บแปลเป็นประโยคที่คนอ่านรู้เรื่อง
async function errorText(res: Response) {
  const body = await res.json().catch(() => null);
  if (typeof body?.error === "string") return `${body.error} (${res.status})`;
  if (res.status === 422) return "ข้อมูลบางช่องไม่ถูกต้อง ลองเช็คอีกครั้ง (422)";
  return `บันทึกไม่สำเร็จ ร้านตอบกลับมาว่า ${res.status}`;
}

// แก้ช่องไหน ส่งแค่ช่องนั้น — PATCH แปลว่า "ปะเฉพาะจุด"
function changedFields(product: Product, input: ProductInput): Partial<ProductInput> {
  return Object.fromEntries(Object.entries(input).filter(([key, value]) => product[key as keyof ProductInput] !== value));
}

// ตัวกรองที่เจ้าของร้านใช้จริง: อะไรต้องเติมของ อะไรกำลังลดราคา
const FILTERS = [
  { id: "all", label: "ทั้งหมด", match: () => true },
  { id: "low", label: "ใกล้หมด", match: (p: Product) => p.stock > 0 && p.stock <= LOW_STOCK },
  { id: "out", label: "หมด", match: (p: Product) => p.stock === 0 },
  { id: "sale", label: "ลดราคา", match: (p: Product) => p.salePrice != null },
] as const;

type FilterId = (typeof FILTERS)[number]["id"];

export default function AdminPage() {
  const [me, setMe] = useState<Me | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterId>("all");
  const [sheetOpen, setSheetOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  // ปุ่มที่เปิดแผง ปิดแผงแล้วคืน focus ให้ — ถ้าแถวนั้นหายไปจากตัวกรองแล้ว ใช้หัวข้อหน้าแทน
  const opener = useRef<Element | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [saved, setSaved] = useState<{ id: number; text: string } | null>(null);

  async function loadProducts() {
    const list = await load<Product[]>("/api/products");
    if (!Array.isArray(list)) throw new Error("/api/products ต้องตอบเป็นรายการสินค้า [ ... ] — เช็ค .get(\"/\") ใน server/products.ts");
    // ใหม่สุดอยู่บน เพิ่มเสร็จแล้วเห็นทันทีไม่ต้องเลื่อนหา
    setProducts(list.toSorted((a, b) => b.id - a.id));
    setLoadError("");
  }

  async function open() {
    setLoading(true);
    setLoadError("");
    try {
      const who = await load<Me>("/api/me");
      setMe(who);
      if (who?.role === "admin") await loadProducts();
    } catch (problem) {
      setLoadError(problemText(problem));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    open();
  }, []);

  // ข้อความ "บันทึกแล้ว" กับแถวที่ไฮไลต์หายไปเอง ไม่ค้างจนสับสนกับการแก้ครั้งต่อไป
  useEffect(() => {
    if (!saved) return;
    const timer = setTimeout(() => setSaved(null), 6000);
    return () => clearTimeout(timer);
  }, [saved]);

  function openSheet(product: Product | null) {
    opener.current = document.activeElement;
    setEditing(product);
    setError("");
    setSaved(null);
    setSheetOpen(true);
  }

  async function save(input: ProductInput) {
    // แผงกำลังเลื่อนปิดแต่ฟอร์มยังอยู่ กด Enter ซ้ำตอนนั้นจะเพิ่มสินค้าซ้ำ
    if (busy || !sheetOpen) return;
    const body = editing ? changedFields(editing, input) : input;
    if (Object.keys(body).length === 0) {
      setError("ยังไม่ได้แก้ช่องไหนเลย");
      return;
    }
    setBusy(true);
    setError("");

    try {
      const res = await fetch(editing ? `/api/products/${editing.id}` : "/api/products", {
        method: editing ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        setError(await errorText(res));
        return;
      }
      // บันทึกสำเร็จแล้ว ต่อให้ API ไม่ได้คืนสินค้ากลับมา (ลืม return) ก็ห้ามขึ้นว่าพัง
      const product: Product | null = await res.json().catch(() => null);
      const id = editing?.id ?? product?.id ?? 0;
      // โหลดรายการใหม่ให้เสร็จก่อนปิดแผง เปิดแก้แถวเดิมต่อทันทีจะได้ไม่เห็นค่าเก่า
      // บันทึกไปแล้วแน่ ๆ ถ้าโหลดรายการใหม่ไม่ได้ ห้ามบอกว่าไม่สำเร็จ ไม่งั้นคนจะกดเพิ่มซ้ำ
      await loadProducts().catch(() => setLoadError("บันทึกแล้ว แต่โหลดรายการใหม่ไม่ได้ — กดลองใหม่"));
      setSaved({ id, text: editing ? `บันทึก "${input.name}" แล้ว` : `เพิ่ม "${input.name}" แล้ว` });
      // ของใหม่อาจไม่เข้าตัวกรองที่เปิดอยู่ กลับไปดูทั้งหมดจะได้ไม่นึกว่าหาย
      if (!editing) {
        setSearch("");
        setFilter("all");
      }
      setSheetOpen(false);
    } catch {
      setError(NETWORK_ERROR);
    } finally {
      setBusy(false);
    }
  }

  // ยังไม่รู้ว่าเป็นใคร อย่าเพิ่งโชว์หน้าตาหลังร้านให้ลูกค้าเห็นแวบ ๆ
  if (loading && !me) {
    return (
      <main className="grid flex-1 place-items-center px-4 py-16">
        <p role="status" className="flex items-center gap-2 text-muted-foreground">
          <LoaderCircle className="size-4 animate-spin motion-reduce:animate-none" aria-hidden />
          กำลังโหลด…
        </p>
      </main>
    );
  }

  // คนที่ไม่ใช่ผู้ดูแลร้าน เห็นหัวท้ายของหน้าร้านตามปกติ
  if (!loading && !loadError && me?.role !== "admin") {
    return (
      <>
        <SiteHeader />
        <main className="mx-auto w-full max-w-md flex-1 px-4 py-12 md:py-20">
          {me ? (
            <AuthPanel title="หน้านี้สำหรับผู้ดูแลร้าน" description={`คุณ${me.name} เข้าสู่ระบบอยู่ แต่บัญชีนี้ไม่มีสิทธิ์เข้าหลังร้าน`}>
              <Link href="/" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 w-full")}>
                กลับหน้าร้าน
              </Link>
            </AuthPanel>
          ) : (
            <AuthPanel title="เข้าสู่ระบบก่อน" description="หลังร้านเปิดให้เฉพาะผู้ดูแลร้าน">
              <Link href="/account" className={buttonVariants({ size: "lg", className: "h-11 w-full" })}>
                ไปหน้าเข้าสู่ระบบ
              </Link>
            </AuthPanel>
          )}
        </main>
        <SiteFooter />
      </>
    );
  }

  const word = search.trim().toLowerCase();
  const found = products.filter((p) => `${p.name} ${p.description ?? ""}`.toLowerCase().includes(word));
  const shown = found.filter(FILTERS.find((f) => f.id === filter)?.match ?? (() => true));

  return (
    <>
      <AdminBar userName={me?.name} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-6 pb-24 md:pt-8">
        <div className="flex items-center justify-between gap-4">
          <h1 ref={heading} tabIndex={-1} className="font-heading text-2xl font-semibold tracking-tight outline-none md:text-3xl">สินค้า</h1>
          {me && (
            <Button size="lg" className="h-11 px-4 text-[0.9375rem]" onClick={() => openSheet(null)}>
              <Plus className="size-4.5" aria-hidden />
              เพิ่มสินค้า
            </Button>
          )}
        </div>

        {loadError ? (
          <div className="mt-5 flex flex-col items-start gap-3">
            <FormError>{loadError}</FormError>
            <Button variant="outline" size="lg" className="h-11 px-4" onClick={open}>
              <RotateCw className="size-4" aria-hidden />
              ลองใหม่
            </Button>
          </div>
        ) : (
          <>
            <div className="mt-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div role="group" aria-label="กรองสินค้า" className="-mx-4 flex gap-1 overflow-x-auto px-4 py-1 [scrollbar-width:none]">
                {FILTERS.map(({ id, label, match }) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={filter === id}
                    onClick={() => setFilter(id)}
                    className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:bg-secondary aria-pressed:text-primary"
                  >
                    {label}
                    {!loading && <span className="tabular">{found.filter(match).length}</span>}
                  </button>
                ))}
              </div>
              <label className="relative md:w-72">
                <span className="sr-only">ค้นหาสินค้า</span>
                <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
                <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="ค้นหาสินค้า" className={cn(authInputClass, "pl-10")} />
              </label>
            </div>

            <section aria-label="รายการสินค้า" aria-busy={loading} className="relative mt-3 overflow-x-auto rounded-xl bg-card ring-1 ring-border">
              {loading ? (
                <>
                  <p className="sr-only">กำลังโหลด…</p>
                  <ProductTableSkeleton />
                </>
              ) : shown.length > 0 ? (
                <ProductTable products={shown} savedId={saved?.id ?? null} onEdit={openSheet} />
              ) : (
                <div className="flex flex-col items-center gap-4 px-4 py-14 text-center">
                  <p className="text-[0.9375rem] text-muted-foreground">{products.length === 0 ? "ร้านยังไม่มีสินค้า เพิ่มชิ้นแรกได้เลย" : "ไม่มีสินค้าที่ตรงกับที่ค้นหาหรือกรองไว้"}</p>
                  {products.length === 0 ? (
                    <Button size="lg" className="h-11 px-4" onClick={() => openSheet(null)}>
                      เพิ่มสินค้า
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      size="lg"
                      className="h-11 px-4"
                      onClick={() => {
                        setSearch("");
                        setFilter("all");
                      }}
                    >
                      ดูสินค้าทั้งหมด
                    </Button>
                  )}
                </div>
              )}
            </section>
          </>
        )}
      </main>

      <ProductSheet open={sheetOpen} product={editing ?? undefined} busy={busy} error={error} onSave={save} onClose={() => setSheetOpen(false)} returnFocus={() => (opener.current?.isConnected ? (opener.current as HTMLElement) : heading.current)} />

      {/* ลอยติดล่างจอ เลื่อนอยู่ตรงไหนก็เห็นว่าบันทึกแล้ว · กล่อง status ต้องอยู่ในหน้าตลอด โปรแกรมอ่านจอถึงจะอ่านข้อความที่เปลี่ยน */}
      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-30 flex justify-center px-4">
        {saved && (
          <p className="flex items-center gap-2 rounded-lg bg-foreground px-4 py-3 text-sm font-medium text-background shadow-[0_12px_28px_-18px_oklch(0.27_0.08_262/0.5)]">
            <CheckCircle2 className="size-4.5 shrink-0" aria-hidden />
            {saved.text}
          </p>
        )}
      </div>
    </>
  );
}
