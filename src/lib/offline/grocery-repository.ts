import { desc } from "drizzle-orm";
import * as Crypto from "expo-crypto";

import { offlineDb } from "./db";
import { groceryItems } from "./schema";

//get all
export const listGroceryItems = async () => {
  return offlineDb
    .select()
    .from(groceryItems)
    .orderBy(desc(groceryItems.updated_at));
};

//create an item
export const createGroceryItem = async (input: {
  name: string;
  category: string;
  quantity: number;
  priority: string;
}) => {
  const rows = await offlineDb
    .insert(groceryItems)
    .values({
      id: Crypto.randomUUID(),
      name: input.name,
      category: input.category,
      quantity: Math.max(1, Math.floor(input.quantity)),
      priority: input.priority,
      purchased: false,
      updated_at: Date.now(),
    })
    .returning();

  return rows[0];
};
