import type { Metadata } from "next";
import type { ReactNode } from "react";

import { ProductCard } from "@/components/product-card";
import { AnnouncementBar } from "@/components/store/announcement-bar";
import { AuthField, AuthPanel, FormError, GoogleButton, OrDivider } from "@/components/store/auth";
import { PasswordField } from "@/components/store/password-field";
import { Hero } from "@/components/store/hero";
import { CartButtonDemo } from "@/components/store/mockups/cart-button-demo";
import { CategoryRail, sampleCategories } from "@/components/store/mockups/category-rail";
import { Newsletter } from "@/components/store/mockups/newsletter";
import { PromoTiles, samplePromos } from "@/components/store/mockups/promo-tiles";
import { sampleServices, ServiceStrip } from "@/components/store/mockups/service-strip";
import { Rating, sampleReviews, Testimonials } from "@/components/store/mockups/testimonials";
import { PriceTag, ShelfEdge } from "@/components/store/price-tag";
import { SiteFooter } from "@/components/store/site-footer";
import { SiteHeader } from "@/components/store/site-header";
import { Button } from "@/components/ui/button";
import { mockProducts } from "@/lib/mock-products";

export const metadata: Metadata = { title: "ชุด UI ของร้าน · MY STORE" };

function Specimen({ name, file, live, children }: { name: string; file: string; live: boolean; children: ReactNode }) {
  return (
    <section className="border-t border-border py-10 first:border-t-0">
      <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1">
        <h2 className="font-heading text-xl font-semibold">{name}</h2>
        <span
          className={
            live
              ? "rounded-full bg-ok/12 px-2.5 py-0.5 text-xs font-semibold text-ok"
              : "rounded-full bg-tag px-2.5 py-0.5 text-xs font-semibold text-tag-foreground"
          }
        >
          {live ? "ใช้บนหน้าร้านแล้ว" : "ตัวอย่าง · ยังไม่ต่อข้อมูลจริง"}
        </span>
        <code className="w-full text-xs text-muted-foreground md:ml-auto md:w-auto">{file}</code>
      </div>
      {children}
    </section>
  );
}

const sale = mockProducts.find((p) => p.salePrice) ?? mockProducts[0];
const soldOut = mockProducts.find((p) => p.stock === 0) ?? mockProducts[0];
const regular = mockProducts.find((p) => !p.salePrice && p.stock > 0) ?? mockProducts[0];

export default function UiGalleryPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10">
        <h1 className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">ชุด UI ของร้าน</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          ทุกชิ้นที่หน้าร้านใช้ และชิ้นตัวอย่างที่ยังไม่มีข้อมูลจริงให้ต่อ — หยิบไปใช้หรือต่อยอดได้ ชิ้นที่ติดป้ายตัวอย่างมีข้อความแต่งขึ้น
          ห้ามขึ้นหน้าร้านจริงจนกว่าจะมีข้อมูลจริง
        </p>

        <div className="mt-6">
          <Specimen name="ป้ายราคาชั้นวาง" file="components/store/price-tag.tsx" live>
            <div className="flex flex-wrap items-start gap-8">
              {[
                { label: "ราคาปกติ", p: regular },
                { label: "ลดราคา", p: sale },
                { label: "สินค้าหมด", p: soldOut },
              ].map(({ label, p }) => (
                <div key={label} className="w-44">
                  <ShelfEdge />
                  <PriceTag price={p.price} salePrice={p.salePrice} soldOut={p.stock === 0} />
                  <p className="mt-3 text-xs text-muted-foreground">{label}</p>
                </div>
              ))}
            </div>
          </Specimen>

          <Specimen name="การ์ดสินค้า" file="components/product-card.tsx" live>
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
              <ProductCard product={regular} />
              <ProductCard product={sale} />
              <ProductCard product={soldOut} />
              <CartButtonDemo product={regular} />
            </div>
            <p className="mt-4 text-sm text-muted-foreground">ชิ้นสุดท้ายคือแบบมีปุ่มตะกร้า (ส่ง onAddToCart เข้าไป) — ใช้จริงในครั้งที่ 5</p>
          </Specimen>

          <Specimen name="แถบประกาศ" file="components/store/announcement-bar.tsx" live>
            <div className="overflow-hidden rounded-xl">
              <AnnouncementBar messages={["ร้านตัวอย่างของคอร์ส Zero to Checkout", "ข้อความที่สองแสดงเฉพาะจอใหญ่"]} />
            </div>
          </Specimen>

          <Specimen name="ส่วนเปิดหน้าร้าน" file="components/store/hero.tsx" live>
            <div className="overflow-hidden rounded-2xl ring-1 ring-border">
              <Hero products={mockProducts} />
            </div>
          </Specimen>

          <Specimen name="ปุ่ม" file="components/ui/button.tsx" live>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" className="h-11 rounded-full px-6">ปุ่มหลัก</Button>
              <Button size="lg" variant="outline" className="h-11 rounded-full px-6">ปุ่มรอง</Button>
              <Button size="lg" variant="ghost" className="h-11 rounded-full px-6">ปุ่มเรียบ</Button>
              <Button size="lg" className="h-11 rounded-full px-6" disabled>ปิดใช้งาน</Button>
            </div>
          </Specimen>

          <Specimen name="ชิ้นส่วนหน้าสมาชิก" file="components/store/auth.tsx" live>
            <div className="max-w-md">
              <AuthPanel title="เข้าสู่ระบบ" description="ตัวอย่างฟอร์มพร้อมข้อความ error">
                <GoogleButton>เข้าสู่ระบบด้วย Google</GoogleButton>
                <OrDivider />
                <div className="flex flex-col gap-4">
                  <AuthField label="อีเมล" type="email" required={false} />
                  <PasswordField label="รหัสผ่าน" required={false} />
                  <FormError>อีเมลหรือรหัสผ่านไม่ถูกต้อง</FormError>
                </div>
              </AuthPanel>
            </div>
          </Specimen>

          <Specimen name="หมวดหมู่สินค้า" file="components/store/mockups/category-rail.tsx" live={false}>
            <CategoryRail categories={sampleCategories} />
          </Specimen>

          <Specimen name="แบนเนอร์โปรโมชัน" file="components/store/mockups/promo-tiles.tsx" live={false}>
            <PromoTiles promos={samplePromos} />
          </Specimen>

          <Specimen name="รีวิวจากลูกค้า" file="components/store/mockups/testimonials.tsx" live={false}>
            <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
              <Rating value={4} /> คะแนนดาวแยกใช้ได้
            </div>
            <Testimonials reviews={sampleReviews} />
          </Specimen>

          <Specimen name="รับข่าวสาร" file="components/store/mockups/newsletter.tsx" live={false}>
            <Newsletter />
          </Specimen>

          <Specimen name="แถบบริการ" file="components/store/mockups/service-strip.tsx" live={false}>
            <ServiceStrip services={sampleServices} />
          </Specimen>

          <Specimen name="หัวร้านแบบมีตะกร้า" file="components/store/site-header.tsx" live>
            <div className="overflow-hidden rounded-xl ring-1 ring-border">
              <SiteHeader cartCount={2} />
            </div>
          </Specimen>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
