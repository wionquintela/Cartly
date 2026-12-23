import { drizzle } from "drizzle-orm/expo-sqlite";
import { openDatabaseSync } from "expo-sqlite";
import * as schema from "./schema";

// Open the local database
const sqlite = openDatabaseSync("cartly.db");

// Create the table if it doesn't exist yet
sqlite.execSync(`
  CREATE TABLE IF NOT EXISTS grocery_items (
    id TEXT PRIMARY KEY NOT NULL,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 1,
    purchased INTEGER NOT NULL DEFAULT 0,
    priority TEXT NOT NULL DEFAULT 'medium',
    updated_at INTEGER NOT NULL
  );
`);

// Initialize Drizzle
export const offlineDb = drizzle(sqlite, { schema });
