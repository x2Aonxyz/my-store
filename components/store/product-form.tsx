import { cn } from "cn";
import { LoaderCircle } from "lucide-react";
import type { FormEvent } from "react";

import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/types";

import { AuthField, authInputClass, FormError } from "./auth";

// ค่าที่ส่งให้ API — ช่องเดียวกับ type Product แต่ไม่มี id กับรูป เพราะ database ออก id ให้เอง
export type ProductInput = Pick<Product, "name" | "description" | "price" | "salePrice" | "stock">;

type ProductFormProps = {
  // ใส่ = แก้สินค้าชิ้นนี้ · ไม่ใส่ = เพิ่มสินค้าใหม่
  product?: Product;
  busy: boolean;
  error: string;
  // กดปิดทั้งที่พิมพ์ค้างไว้ — ปุ่มล่างเปลี่ยนเป็นคำถามแทน
  askDiscard: boolean;
  onDirty: () => void;
  onSave: (input: ProductInput) => void;
  onCancel: () => void;
  onKeepEditing: () => void;
  onDiscard: () => void;
};

// ช่องที่เว้นว่างได้ ส่งเป็น null (ไม่มีค่า) ไม่ใช่ข้อความว่าง
function textOrNull(value: FormDataEntryValue | null) {
  return String(value ?? "").trim() || null;
}

const moneyField = {
  inputMode: "decimal",
  autoComplete: "off",
  pattern: "\\d{1,8}(\\.\\d{1,2})?",
  title: "ตัวเลข ทศนิยมไม่เกิน 2 ตำแหน่ง เช่น 190 หรือ 190.50",
} as const;

const footerButton = "h-11 rounded-lg px-5 text-[0.9375rem]";

export function ProductForm({ product, busy, error, askDiscard, onDirty, onSave, onCancel, onKeepEditing, onDiscard }: ProductFormProps) {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    onSave({
      name: String(form.get("name")).trim(),
      description: textOrNull(form.get("description")),
      price: String(form.get("price")).trim(),
      salePrice: textOrNull(form.get("salePrice")),
      stock: Number(form.get("stock")),
    });
  }

  return (
    <form onSubmit={submit} onChange={onDirty} className="flex min-h-0 flex-1 flex-col">
      <div className="flex flex-1 flex-col gap-5 overflow-y-auto overscroll-contain px-5 py-5">
        <AuthField label="ชื่อสินค้า" name="name" maxLength={200} defaultValue={product?.name} autoComplete="off" />
        <label className="flex flex-col gap-1.5 text-sm font-medium">
          คำอธิบาย (ไม่ใส่ก็ได้)
          {/* textarea ไม่ใช่ input เพราะ input ตัดการขึ้นบรรทัดทิ้ง คำอธิบายจะเปลี่ยนทั้งที่ไม่ได้แก้ */}
          <textarea name="description" maxLength={1000} rows={3} defaultValue={product?.description ?? ""} className={cn(authInputClass, "h-auto py-2.5")} />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <AuthField label="ราคาเต็ม (บาท)" name="price" defaultValue={product?.price} {...moneyField} />
          <AuthField label="ราคาลด (ไม่ใส่ก็ได้)" name="salePrice" required={false} defaultValue={product?.salePrice ?? ""} {...moneyField} />
        </div>
        <AuthField label="จำนวนในร้าน (ชิ้น)" name="stock" type="number" min={0} max={2147483647} step={1} inputMode="numeric" defaultValue={product?.stock ?? 0} />
      </div>
      {/* ปุ่มกับ error อยู่ติดล่างเสมอ กดบันทึกแล้วผิดตรงไหนเห็นทันทีไม่ต้องเลื่อนหา */}
      <div className="flex flex-col gap-3 border-t border-border px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        {askDiscard ? (
          <div role="alertdialog" aria-labelledby="discard-title" className="flex flex-col gap-3">
            <p id="discard-title" className="text-[0.9375rem] font-medium">
              ยังไม่ได้บันทึก ทิ้งที่แก้ไว้ไหม?
            </p>
            <div className="flex gap-3">
              <Button type="button" variant="destructive" size="lg" className={cn(footerButton, "flex-1")} onClick={onDiscard}>
                ทิ้งที่แก้ไว้
              </Button>
              <Button type="button" variant="outline" size="lg" className={cn(footerButton, "flex-1")} onClick={onKeepEditing} autoFocus>
                แก้ต่อ
              </Button>
            </div>
          </div>
        ) : (
          <>
            {error && <FormError>{error}</FormError>}
            <div className="flex gap-3">
              {/* focusableWhenDisabled: ระหว่างบันทึก focus ไม่หลุดจากปุ่ม ถ้า server ตอบว่าผิดจะได้กดซ้ำต่อได้เลย */}
              <Button type="submit" size="lg" className={cn(footerButton, "flex-1 aria-disabled:opacity-50")} disabled={busy} focusableWhenDisabled>
                {busy && <LoaderCircle className="size-4 animate-spin" aria-hidden />}
                {product ? "บันทึก" : "เพิ่มสินค้า"}
              </Button>
              <Button type="button" variant="outline" size="lg" className={footerButton} onClick={onCancel} disabled={busy}>
                ยกเลิก
              </Button>
            </div>
          </>
        )}
      </div>
    </form>
  );
}
