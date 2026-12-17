import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const annonce = pgTable("annonces", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description"),
  price: text("price").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export type Annonce = typeof annonce.$inferSelect;
export type NewAnnonce = typeof annonce.$inferInsert;

// npx drizzle-kit generate && npx drizzle-kit push
