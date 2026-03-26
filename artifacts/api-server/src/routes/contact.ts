import { Router, type IRouter } from "express";
import { db, contactsTable } from "@workspace/db";
import { SubmitContactBody, GetContactsResponse } from "@workspace/api-zod";
import { desc } from "drizzle-orm";

const router: IRouter = Router();

router.post("/contact", async (req, res) => {
  const parsed = SubmitContactBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: "Validation failed",
      details: parsed.error.message,
    });
    return;
  }

  try {
    const [inserted] = await db
      .insert(contactsTable)
      .values(parsed.data)
      .returning({ id: contactsTable.id });

    res.status(201).json({
      success: true,
      message: "Your message has been received! I'll get back to you soon.",
      id: inserted.id,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to save contact message");
    res.status(500).json({
      error: "Failed to save message",
      details: "Please try again later.",
    });
  }
});

router.get("/contact", async (req, res) => {
  try {
    const messages = await db
      .select()
      .from(contactsTable)
      .orderBy(desc(contactsTable.createdAt));

    const validated = GetContactsResponse.parse(
      messages.map((m) => ({
        ...m,
        createdAt: m.createdAt.toISOString(),
      }))
    );

    res.json(validated);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch contact messages");
    res.status(500).json({
      error: "Failed to fetch messages",
    });
  }
});

export default router;
