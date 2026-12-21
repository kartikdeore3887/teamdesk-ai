import { z } from "zod";
export const chatSchema = z.object({
  message: z.string().trim().min(1, "Message is required"),
  conversationId: z.string().optional(),
  mode: z.enum(["general", "hr", "rag"]).default("general"),
});

export const validateChat = (req, res, next) => {
  const result = chatSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      errors: result.error.issues,
    });
  }

  req.body = result.data;
  next();
};
