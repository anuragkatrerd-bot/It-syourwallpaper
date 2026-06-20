import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

export const usersCustom = pgTable("users_custom", {
  id: text("id").primaryKey(), // Matches Firebase UID
  name: text("name").notNull(),
  email: text("email").notNull(),
  photoUrl: text("photo_url"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  firstLoginAt: timestamp("first_login_at", { withTimezone: true }).defaultNow().notNull(),
});

export const wallpaperRequests = pgTable("wallpaper_requests", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: text("user_id").references(() => usersCustom.id, { onDelete: "set null" }),
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  whatsapp: text("whatsapp").notNull(),
  deviceType: text("device_type"),
  orientation: text("orientation"),
  mind: text("mind"),
  feel: text("feel"),
  remind: text("remind"),
  colors: text("colors"),
  avoid: text("avoid"),
  referenceImageUrls: text("reference_image_urls").array().notNull().default(sql`'{}'::text[]`),
  personalPhotoUrl: text("personal_photo_url"),
  pricePlan: text("price_plan"),
  amount: text("amount"),
  upiTxnId: text("upi_txn_id"),
  upiSenderInfo: text("upi_sender_info"),
  paymentScreenshotUrl: text("payment_screenshot_url"),
  category: text("category").default("wallpaper").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});