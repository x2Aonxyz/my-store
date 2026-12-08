import { eq } from "drizzle-orm";
import { Elysia, t } from "elysia";
import { db } from "@/db";
import { products } from "@/db/schema";


// เลือกเฉพาะคอลัมน์ที่หน้าร้านใช้ ให้ JSON หน้าตาตรงกับ type Product ใน lib/types.ts
const productColumns = {
  id: products.id,
  name: products.name,
  description: products.description,
  price: products.price,
  salePrice: products.salePrice,
  imageUrl: products.imageUrl,
  stock: products.stock,
};

export const productRoutes = new Elysia({ prefix: "/products" })
  .get("/", () =>
    db.select(productColumns).from(products).orderBy(products.id),
  )
  .get(
    "/:id",
    async ({ params, status }) => {
      const [product] = await db
        .select(productColumns)
        .from(products)
        .where(eq(products.id, params.id));

      if (!product) {
        return status(404, { error: "ไม่พบสินค้า" });
      }

      return product;
    },
    {
      params: t.Object({
        id: t.Integer({ minimum: 1, maximum: 2147483647 }),
      }),
    },
  );