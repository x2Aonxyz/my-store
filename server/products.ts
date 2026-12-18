import { eq } from "drizzle-orm";
import { Elysia, t } from "elysia";

import { db } from "@/db";
import { products } from "@/db/schema";

import { requireAdmin } from "./guard";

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

// id ใน URL เป็นข้อความเสมอ Elysia แปลงเป็นตัวเลขให้ และตรวจว่าเป็นจำนวนเต็มที่อยู่ในช่วงของคอลัมน์ integer
// ถ้าไม่ผ่าน (abc, 1.5, 0, เลขยาวเกิน) Elysia ตอบ 422 เองก่อนถึงโค้ดเรา — ไม่งั้น database จะพังเป็น 500
const productParams = t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) });

// ราคาเป็นข้อความ "190.00" เหมือนที่ API ส่งออก — ไม่เกิน 8 หลัก ทศนิยมไม่เกิน 2 ตำแหน่ง ตามคอลัมน์ numeric(10, 2)
const money = t.String({ pattern: "^\\d{1,8}(\\.\\d{1,2})?$" });

// ช่องที่ยอมให้ส่งเข้ามา มีแค่นี้ — ช่องอื่นที่แนบมา (id, createdAt) Elysia ตัดทิ้งให้
const productBody = t.Object({
  name: t.String({ pattern: "\\S", maxLength: 200 }),
  description: t.Optional(t.Nullable(t.String({ maxLength: 1000 }))),
  price: money,
  salePrice: t.Optional(t.Nullable(money)),
  stock: t.Integer({ minimum: 0, maximum: 2147483647 }),
});

// กฎราคาของร้าน — ต้องแปลงเป็นตัวเลขก่อนเทียบ เพราะถ้าเทียบแบบข้อความ "1000.00" จะน้อยกว่า "120.00"
function priceProblem(price: string, salePrice?: string | null) {
  if (Number(price) <= 0) return "ราคาต้องมากกว่า 0";
  if (salePrice == null) return null;
  if (Number(salePrice) <= 0) return "ราคาลดต้องมากกว่า 0";
  if (Number(salePrice) >= Number(price)) return "ราคาลดต้องต่ำกว่าราคาเต็ม";
  return null;
}

// เช็คก่อนบันทึกเพื่อตอบให้รู้เรื่อง — ถ้าสองคนกดพร้อมกันยังหลุดได้ กันขาดต้องใช้ UNIQUE ใน database
async function nameTaken(name: string) {
  return (await db.$count(products, eq(products.name, name))) > 0;
}

export const productRoutes = new Elysia({ prefix: "/products" })
  .get("/", () => db.select(productColumns).from(products).orderBy(products.id))
  .get(
    "/:id",
    async ({ params, status }) => {
      const [product] = await db.select(productColumns).from(products).where(eq(products.id, params.id));

      if (!product) return status(404, { error: "ไม่พบสินค้า" });
      return product;
    },
    { params: productParams },
  )
  // ---------- หลังร้าน: ทุก route ใต้บรรทัดนี้ต้องเป็น admin ----------
  // ยามยืนตรงนี้ ถามสิทธิ์ก่อนตรวจข้อมูล — คนนอกจึงไม่มีทางได้รู้ว่า API นี้รับช่องไหนบ้าง
  .derive(requireAdmin)
  .post(
    "/",
    async ({ body, status }) => {
      const problem = priceProblem(body.price, body.salePrice);
      if (problem) return status(422, { error: problem });
      if (await nameTaken(body.name)) return status(409, { error: "มีสินค้าชื่อนี้แล้ว" });

      const [created] = await db.insert(products).values(body).returning(productColumns);
      return status(201, created);
    },
    { body: productBody },
  )
  .patch(
    "/:id",
    async ({ params, body, status }) => {
      if (Object.keys(body).length === 0) return status(422, { error: "ไม่ได้ส่งช่องที่จะแก้มา" });

      const [current] = await db.select(productColumns).from(products).where(eq(products.id, params.id));
      if (!current) return status(404, { error: "ไม่พบสินค้า" });

      // ส่งมาแค่บางช่องก็ได้ — เอาของเดิมมาทับด้วยของใหม่ก่อน แล้วค่อยเช็คราคาทั้งคู่
      const next = { ...current, ...body };
      const problem = priceProblem(next.price, next.salePrice);
      if (problem) return status(422, { error: problem });
      // เช็คเฉพาะตอนเปลี่ยนชื่อ — ของที่ชื่อซ้ำอยู่ก่อนแล้วจะได้ยังแก้ราคากับจำนวนได้
      const renamed = next.name !== current.name;
      if (renamed && (await nameTaken(next.name))) return status(409, { error: "มีสินค้าชื่อนี้แล้ว" });

      const [updated] = await db.update(products).set(body).where(eq(products.id, params.id)).returning(productColumns);
      return updated;
    },
    { params: productParams, body: t.Partial(productBody) },
  );
