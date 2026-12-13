import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

//sqlite offline
export const groceryItems = sqliteTable("grocery_items", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  quantity: integer("quantity").notNull().default(1),
  purchased: integer("purchased", {
    mode: "boolean",
  })
    .notNull()
    .default(false),
  priority: text("priority").notNull().default("medium"),
  updated_at: integer("updated_at", {
    mode: "number",
  }).notNull(),
});
