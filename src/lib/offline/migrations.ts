import migration from "../../../drizzle/0000_eager_loki.sql";
import journal from "../../../drizzle/meta/_journal.json";

export const migrations = {
  journal,
  migrations: {
    "0000_eager_loki": migration,
  },
};
