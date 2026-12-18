"use client";

import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/types";

import { ProductForm, type ProductInput } from "./product-form";

type ProductSheetProps = {
  open: boolean;
  // ใส่ = แก้สินค้าชิ้นนี้ · ไม่ใส่ = เพิ่มสินค้าใหม่
  product?: Product;
  busy: boolean;
  error: string;
  onSave: (input: ProductInput) => void;
  onClose: () => void;
  returnFocus: () => HTMLElement | null;
};

// แผงด้านข้างสำหรับเพิ่ม/แก้สินค้า — มือถือกินเต็มจอ จอใหญ่ยังเห็นรายการสินค้าอยู่ข้างหลัง
export function ProductSheet({ open, product, busy, error, onSave, onClose, returnFocus }: ProductSheetProps) {
  const [dirty, setDirty] = useState(false);
  const [askDiscard, setAskDiscard] = useState(false);
  const popup = useRef<HTMLDivElement>(null);

  // กด X · Esc · คลิกนอกแผง มาที่นี่ทางเดียว — พิมพ์ค้างไว้ต้องถามก่อน กำลังบันทึกอยู่ห้ามปิด
  function requestClose() {
    if (busy) return;
    if (dirty) setAskDiscard(true);
    else onClose();
  }

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => !next && requestClose()}
      onOpenChangeComplete={(isOpen) => {
        if (isOpen) return;
        setDirty(false);
        setAskDiscard(false);
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-shelf/45 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none" />
        <Dialog.Popup
          ref={popup}
          // นิ้วแตะเปิด ไม่ต้องเด้งคีย์บอร์ดบังฟอร์มทันที
          initialFocus={() => (window.matchMedia("(pointer: coarse)").matches ? popup.current : popup.current?.querySelector<HTMLInputElement>("input[name=name]"))}
          finalFocus={returnFocus}
          className="fixed inset-y-0 right-0 z-50 flex w-full flex-col bg-card outline-none transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] data-ending-style:translate-x-full data-starting-style:translate-x-full motion-reduce:transition-none sm:max-w-md sm:shadow-[-18px_0_40px_-28px_oklch(0.27_0.08_262/0.55)]"
        >
          <div className="flex items-center justify-between gap-3 border-b border-border py-3 pr-3 pl-5">
            <Dialog.Title className="font-heading text-xl font-semibold tracking-tight">{product ? "แก้ไขสินค้า" : "เพิ่มสินค้า"}</Dialog.Title>
            <Dialog.Close render={<Button variant="ghost" size="lg" className="size-11" aria-label="ปิด" disabled={busy} />}>
              <X className="size-5" aria-hidden />
            </Dialog.Close>
          </div>
          <ProductForm
            key={product?.id ?? "new"}
            product={product}
            busy={busy}
            error={error}
            askDiscard={askDiscard}
            onDirty={() => setDirty(true)}
            onSave={onSave}
            onCancel={requestClose}
            onKeepEditing={() => setAskDiscard(false)}
            onDiscard={onClose}
          />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
