import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/lib/offline/schema.ts",
  out: "./drizzle",
  dialect: "sqlite",
  driver: "expo",
});
