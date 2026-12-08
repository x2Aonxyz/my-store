import { AnnouncementBar } from "@/components/store/announcement-bar";
import { Hero } from "@/components/store/hero";
import { filterProducts, ProductSection } from "@/components/store/product-section";
import { SiteFooter } from "@/components/store/site-footer";
import { SiteHeader } from "@/components/store/site-header";
import { mockProducts } from "@/lib/mock-products";

export default async function HomePage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  // ครั้งที่ 5 เราจะเปลี่ยนบรรทัดนี้ไปดึงสินค้าจาก /api/products แทนข้อมูลจำลอง
  const products = mockProducts;

  return (
    <>
      <AnnouncementBar messages={["ร้านตัวอย่างของคอร์ส Zero to Checkout · ยังไม่เปิดขายจริง"]} />
      <SiteHeader searchValue={q} />
      <main className="flex-1">
        {!q && <Hero products={products} />}
        <ProductSection products={filterProducts(products, q)} query={q} />
      </main>
      <SiteFooter />
    </>
  );
}
