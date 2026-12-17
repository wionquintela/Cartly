import { desc, eq } from "drizzle-orm";
import * as Crypto from "expo-crypto";
import { CreateItemInput, GroceryItem } from "./../../store/grocery-store";

import { offlineDb } from "./db";
import { groceryItems } from "./schema";

//get all
export const listGroceryItems = async (): Promise<GroceryItem[]> => {
  const rows = await offlineDb
    .select()
    .from(groceryItems)
    .orderBy(desc(groceryItems.updated_at));

  return rows.map((row) => ({
    ...row, //return all
    category: row.category as GroceryItem["category"], //set type for category from boilerplate
    priority: row.priority as GroceryItem["priority"], //set type for priority from boilerplate
  }));
};

//create an item
export const createGroceryItem = async (
  input: CreateItemInput,
): Promise<GroceryItem> => {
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

  const row = rows[0];
  //error
  if (!row) {
    throw new Error("Failed to create grocery item");
  }
  //
  return {
    ...row,
    category: row.category as GroceryItem["category"],
    priority: row.priority as GroceryItem["priority"],
  };
};

//update quantity
export const updateGroceryItemQuantity = async (input: {
  id: string;
  quantity: number;
}): Promise<GroceryItem | null> => {
  const rows = await offlineDb
    .update(groceryItems)
    .set({
      quantity: Math.max(1, Math.floor(input.quantity)),
      updated_at: Date.now(),
    })
    .where(eq(groceryItems.id, input.id))
    .returning();

  const row = rows[0];
  if (!row) return null; //return null
  return {
    ...row,
    category: row.category as GroceryItem["category"],
    priority: row.priority as GroceryItem["priority"],
  };
};

//set purchased
export const setGroceryItemPurchased = async (input: {
  id: string;
  purchased: boolean;
}): Promise<GroceryItem | null> => {
  const rows = await offlineDb
    .update(groceryItems)
    .set({
      purchased: input.purchased,
      updated_at: Date.now(),
    })
    .where(eq(groceryItems.id, input.id))
    .returning();

  const row = rows[0];
  if (!row) return null;
  return {
    ...row,
    category: row.category as GroceryItem["category"],
    priority: row.priority as GroceryItem["priority"],
  };
};

//delete item
export const deleteGroceryItem = async (input: {
  id: string;
}): Promise<GroceryItem | null> => {
  const rows = await offlineDb
    .delete(groceryItems)
    .where(eq(groceryItems.id, input.id))
    .returning();

  const row = rows[0];
  if (!row) return null;
  return {
    ...row,
    category: row.category as GroceryItem["category"],
    priority: row.priority as GroceryItem["priority"],
  };
};

//clear/delete all completed items
export const deletePurchasedItems = async (): Promise<GroceryItem[]> => {
  const rows = await offlineDb
    .delete(groceryItems)
    .where(eq(groceryItems.purchased, true))
    .returning();

  return rows.map((row) => ({
    ...row,
    category: row.category as GroceryItem["category"],
    priority: row.priority as GroceryItem["priority"],
  }));
};
