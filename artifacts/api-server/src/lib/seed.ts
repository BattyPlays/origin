import { db, giveawaysTable } from "@workspace/db";
import { logger } from "./logger";

export async function seedIfEmpty() {
  try {
    const existing = await db.select().from(giveawaysTable).limit(1);
    if (existing.length > 0) return;

    logger.info("No giveaways found — seeding Key Bundle giveaway");

    const endsAt = new Date();
    endsAt.setMonth(endsAt.getMonth() + 2);

    await db.insert(giveawaysTable).values({
      title: "Key Bundle",
      description: "Enter for a chance to win an exclusive Key Bundle giveaway!",
      prize: "Key Bundle",
      endsAt,
      entryLink: "https://example.com/enter/key-bundle",
      imageUrl: "/images/key-bundle.webp",
      isActive: true,
    });

    logger.info("Seeded Key Bundle giveaway successfully");
  } catch (err) {
    logger.error({ err }, "Failed to seed giveaways");
  }
}
