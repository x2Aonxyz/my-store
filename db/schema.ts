import { sql } from "drizzle-orm";
import { boolean, check, index, integer, numeric, pgTable, text, timestamp, varchar } from "drizzle-orm/pg-core";

// ตารางชุดเดียวกับ db/lab1.sql ทุกคอลัมน์ — ต่างกันแค่ตอนนี้เขียนเป็นโค้ด TypeScript
// ชื่อฝั่งซ้าย (salePrice) คือชื่อที่ใช้ในโค้ด ชื่อในวงเล็บ ("sale_price") คือชื่อคอลัมน์จริงใน database
// ชื่อ check ตั้งให้ตรงกับที่ Postgres ตั้งให้เองตอนรัน lab1.sql — db:push จะได้ไม่ลบแล้วสร้างใหม่

export const products = pgTable(
  "products",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    name: varchar("name", { length: 200 }).notNull(),
    description: text("description"),
    // numeric ส่งค่าออกมาเป็นข้อความ "190.00" ทศนิยมจะได้ไม่เพี้ยนระหว่างทาง
    price: numeric("price", { precision: 10, scale: 2 }).notNull(),
    salePrice: numeric("sale_price", { precision: 10, scale: 2 }),
    imageUrl: varchar("image_url", { length: 500 }),
    stock: integer("stock").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    check("products_price_check", sql`${table.price} > 0`),
    check("products_sale_price_check", sql`${table.salePrice} > 0`),
    check("sale_price_below_price", sql`${table.salePrice} < ${table.price}`),
  ],
);

export const orders = pgTable("orders", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  customerName: varchar("customer_name", { length: 200 }).notNull(),
  status: varchar("status", { length: 20 }).notNull().default("pending"),
  total: numeric("total", { precision: 10, scale: 2 }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  paidAt: timestamp("paid_at", { withTimezone: true }),
});

export const orderItems = pgTable(
  "order_items",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    orderId: integer("order_id")
      .notNull()
      .references(() => orders.id, { onDelete: "cascade" }),
    productId: integer("product_id")
      .notNull()
      .references(() => products.id),
    quantity: integer("quantity").notNull(),
    unitPrice: numeric("unit_price", { precision: 10, scale: 2 }).notNull(),
  },
  (table) => [check("order_items_quantity_check", sql`${table.quantity} > 0`)],
);

// ---------- ระบบสมาชิก (ครั้งที่ 3) ----------
// สี่ตารางนี้ Better Auth เป็นคนกำหนดหน้าตา (ได้จากคำสั่ง generate ของมัน) เราแค่วางไว้ให้ db:push สร้างให้
// id เป็นข้อความสุ่ม ไม่ใช่เลขเรียง — เดา id ของคนอื่นไม่ได้
// user = คนหนึ่งคน · session = การเข้าสู่ระบบหนึ่งครั้ง (หนึ่งเครื่อง) · account = วิธีเข้าสู่ระบบ ซึ่งรหัสผ่านที่ hash แล้วอยู่ที่นี่
// verification = ใช้ยืนยันอีเมลหรือรีเซ็ตรหัส (คอร์สนี้ยังไม่ใช้ แต่ Better Auth ต้องมี)

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").default(false).notNull(),
  image: text("image"),
  // สิทธิ์ของคนนี้ในร้าน (ครั้งที่ 4): customer = ลูกค้า · admin = ผู้ดูแลร้าน — สมัครใหม่เป็น customer เสมอ
  role: text("role").notNull().default("customer"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});

export const session = pgTable(
  "session",
  {
    id: text("id").primaryKey(),
    expiresAt: timestamp("expires_at").notNull(),
    token: text("token").notNull().unique(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .$onUpdate(() => new Date())
      .notNull(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
  },
  (table) => [index("session_userId_idx").on(table.userId)],
);

export const account = pgTable(
  "account",
  {
    id: text("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: timestamp("access_token_expires_at"),
    refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
    scope: text("scope"),
    password: text("password"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [index("account_userId_idx").on(table.userId)],
);

export const verification = pgTable(
  "verification",
  {
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: timestamp("expires_at").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [index("verification_identifier_idx").on(table.identifier)],
);