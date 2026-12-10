import { connectDB } from "../mongodb.js";
import { ROLE_PERMISSIONS } from "../../../apps/api/src/constants/role-permissions.js";

export const createMembership = async (tenantId, userId, role) => {
  const db = await connectDB();

  const now = new Date();

  const membership = {
    tenantId,
    userId,
    role,
    departmentId: null,
    permissions: ROLE_PERMISSIONS[role] || [],
    status: "active",
    invitedBy: null,
    joinedAt: now,
    createdAt: now,
    updatedAt: now,
  };

  const result = await db.collection("memberships").insertOne(membership);

  return result.insertedId;
};

export const findMembershipById = async (userId) => {
  const db = await connectDB();

  const membership = await db.collection("memberships").findOne({
    userId,
    status: "active",
  });

  return membership;
};
