import { drizzle } from "drizzle-orm/expo-sqlite";
import { openDatabaseSync } from "expo-sqlite";
import * as schema from "./schema";

//creates a local db named cartly.db
const sqlite = openDatabaseSync("cartly.db");

export const offlineDb = drizzle(sqlite, { schema });
