import { Router } from "express";
import { z } from "zod";
import { prisma } from "../../config/database.js";
import { asyncHandler } from "../../utils/async-handler.js";
import { ok } from "../../utils/api-response.js";
import { validate } from "../../middleware/validate.middleware.js";
import { publicFormLimiter } from "../../middleware/rate-limit.middleware.js";
import { sendContactAdminEmail } from "../../services/email.service.js";
import { requestRetentionSweep } from "../../services/retention.service.js";
import { logger } from "../../config/pino.js";

export const contactsRouter = Router();

const contactCreateSchema = z.object({
  body: z.object({
    name: z.string().trim().min(1, "Name is required").max(120),
    email: z.string().trim().email("A valid email is required").max(200),
    message: z.string().trim().min(1, "Message is required").max(8000),
  }),
});

contactsRouter.post(
  "/",
  publicFormLimiter,
  validate(contactCreateSchema),
  asyncHandler(async (req, res) => {
    requestRetentionSweep();
    const { name, email, message } = req.body as {
      name: string;
      email: string;
      message: string;
    };

    const contact = await prisma.contact.create({
      data: { name, email, message },
    });

    try {
      await sendContactAdminEmail({ name, email, message });
    } catch (err) {
      // Persist the inquiry even if the admin alert cannot be sent, but log it:
      // a silent failure here means enquiries go unnoticed.
      logger.error({ err, contactId: contact.id }, "Contact admin email failed");
    }

    return ok(
      res,
      { id: contact.id },
      "Inquiry received",
    );
  }),
);
