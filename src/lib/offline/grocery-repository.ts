import { desc, eq } from "drizzle-orm";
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

//update quantity
export const updateGroceryItemQuantity = async (input: {
  id: string;
  quantity: number;
}) => {
  const rows = await offlineDb
    .update(groceryItems)
    .set({
      quantity: Math.max(1, Math.floor(input.quantity)),
      updated_at: Date.now(),
    })
    .where(eq(groceryItems.id, input.id))
    .returning();

  if (!rows.length) return;
  return rows[0];
};

//set purchased
export const setGroceryItemPurchased = async (input: {
  id: string;
  purchased: boolean;
}) => {
  const rows = await offlineDb
    .update(groceryItems)
    .set({
      purchased: input.purchased,
      updated_at: Date.now(),
    })
    .where(eq(groceryItems.id, input.id))
    .returning();

  if (!rows.length) return;
  return rows[0];
};

//delete item
export const deleteGroceryItem = async (input: { id: string }) => {
  const rows = await offlineDb
    .delete(groceryItems)
    .where(eq(groceryItems.id, input.id))
    .returning();

  if (!rows.length) return;
  return rows[0];
};

//clear/delete all completed items
export const deletePurchasedItems = async () => {
  const rows = await offlineDb
    .delete(groceryItems)
    .where(eq(groceryItems.purchased, true))
    .returning();

  return rows;
};
