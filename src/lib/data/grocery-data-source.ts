import type { CreateItemInput, GroceryItem } from "@/store/grocery-store";
import {
  createGroceryItem,
  deleteGroceryItem,
  deletePurchasedItems,
  listGroceryItems,
  setGroceryItemPurchased,
  updateGroceryItemQuantity,
} from "../offline/grocery-repository";

export interface GroceryDataSource {
  getItems: () => Promise<GroceryItem[]>;
  addItem: (input: CreateItemInput) => Promise<GroceryItem>;
  updateQuantity: (id: string, quantity: number) => Promise<GroceryItem | null>;
  togglePurchased: (
    id: string,
    purchased: boolean,
  ) => Promise<GroceryItem | null>;
  removeItem: (id: string) => Promise<GroceryItem | null>;
  clearPurchased: () => Promise<GroceryItem[]>;
}

//
export const offlineDataSource: GroceryDataSource = {
  getItems: listGroceryItems,
  addItem: createGroceryItem,
  updateQuantity: (id, quantity) => updateGroceryItemQuantity({ id, quantity }),
  togglePurchased: (id, purchased) =>
    setGroceryItemPurchased({ id, purchased }),
  removeItem: (id) => deleteGroceryItem({ id }),
  clearPurchased: deletePurchasedItems,
};
