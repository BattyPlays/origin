import { pgTable, serial, integer, text, timestamp, unique } from "drizzle-orm/pg-core";
import { giveawaysTable } from "./giveaways";

export const giveawayEntriesTable = pgTable("giveaway_entries", {
  id: serial("id").primaryKey(),
  giveawayId: integer("giveaway_id").notNull().references(() => giveawaysTable.id, { onDelete: "cascade" }),
  username: text("username").notNull(),
  enteredAt: timestamp("entered_at").notNull().defaultNow(),
}, (table) => [
  unique("unique_entry").on(table.giveawayId, table.username),
]);

export type GiveawayEntry = typeof giveawayEntriesTable.$inferSelect;
