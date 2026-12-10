import { getDB } from "../../../database/mongodb.js";

export const getMomoryConversation = async ({
  tenantId,
  userId,
  conversationId,
  limit = 10,
}) => {
  const db = await getDB();

  const messages = await db
    .collection("memory")
    .find({ tenantId, userId, conversationId })
    .limit(limit)
    .sort({ createdAt: -1 })
    .toArray();

  return messages.reverse();
};
