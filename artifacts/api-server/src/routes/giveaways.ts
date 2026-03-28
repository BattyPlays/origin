import { Router, type IRouter } from "express";
import { db, giveawaysTable, giveawayEntriesTable, insertGiveawaySchema } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import { sendGiveawayEntry } from "../lib/mailer";

const router: IRouter = Router();

router.get("/giveaways", async (req, res) => {
  try {
    const giveaways = await db
      .select()
      .from(giveawaysTable)
      .where(eq(giveawaysTable.isActive, true))
      .orderBy(giveawaysTable.endsAt);
    res.json(giveaways);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch giveaways");
    res.status(500).json({ error: "Failed to fetch giveaways" });
  }
});

router.post("/giveaways", async (req, res) => {
  try {
    const parsed = insertGiveawaySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid input", details: parsed.error.issues });
      return;
    }
    const [giveaway] = await db.insert(giveawaysTable).values(parsed.data).returning();
    res.status(201).json(giveaway);
  } catch (err) {
    req.log.error({ err }, "Failed to create giveaway");
    res.status(500).json({ error: "Failed to create giveaway" });
  }
});

router.post("/giveaways/:id/enter", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const { username } = req.body;

    if (!username || typeof username !== "string" || !username.trim()) {
      res.status(400).json({ success: false, message: "Username is required" });
      return;
    }

    const normalizedUsername = username.trim().toLowerCase();

    const [giveaway] = await db
      .select()
      .from(giveawaysTable)
      .where(eq(giveawaysTable.id, id));

    if (!giveaway) {
      res.status(404).json({ success: false, message: "Giveaway not found" });
      return;
    }

    const [existing] = await db
      .select()
      .from(giveawayEntriesTable)
      .where(
        and(
          eq(giveawayEntriesTable.giveawayId, id),
          eq(giveawayEntriesTable.username, normalizedUsername)
        )
      );

    if (existing) {
      res.status(409).json({ success: false, message: "This username has already entered this giveaway." });
      return;
    }

    await db.insert(giveawayEntriesTable).values({
      giveawayId: id,
      username: normalizedUsername,
    });

    await sendGiveawayEntry({ giveawayTitle: giveaway.title, username: username.trim() });

    res.json({ success: true, message: "Entry submitted successfully!" });
  } catch (err) {
    req.log.error({ err }, "Failed to process giveaway entry");
    res.status(500).json({ success: false, message: "Failed to submit entry" });
  }
});

router.get("/giveaways/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const [giveaway] = await db
      .select()
      .from(giveawaysTable)
      .where(eq(giveawaysTable.id, id));
    if (!giveaway) {
      res.status(404).json({ error: "Giveaway not found" });
      return;
    }
    res.json(giveaway);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch giveaway");
    res.status(500).json({ error: "Failed to fetch giveaway" });
  }
});

router.delete("/giveaways/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    await db.delete(giveawaysTable).where(eq(giveawaysTable.id, id));
    res.status(204).send();
  } catch (err) {
    req.log.error({ err }, "Failed to delete giveaway");
    res.status(500).json({ error: "Failed to delete giveaway" });
  }
});

export default router;
