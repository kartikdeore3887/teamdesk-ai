import { ObjectId } from "mongodb";
import { findMembershipById } from "../../../../packages/database/repositories/membership.repository.js";

import { findOrganizationById } from "../../../../packages/database/repositories/organization.repository.js";

export const organizationContext = async (req, res, next) => {
  try {
    // Authenticate middleware must run before this middleware
    if (!req.user?.userId) {
      return res.status(401).json({
        success: false,
        message: "User authentication required",
      });
    }

    // Find active membership of logged-in user
    const membership = await findMembershipById(new ObjectId(req.user.userId));

    if (!membership) {
      return res.status(403).json({
        success: false,
        message: "Active organization membership not found",
      });
    }

    // Find organization using membership tenantId
    const organization = await findOrganizationById(membership.tenantId);

    if (!organization) {
      return res.status(404).json({
        success: false,
        message: "Organization not found",
      });
    }

    // Attach organization context
    req.organization = {
      organizationId: organization._id,
      organizationName: organization.name,
      organizationMode: organization.organizationMode,
      plan: organization.plan,
    };

    req.membership = {
      membershipId: membership._id,
      userId: membership.userId,
      role: membership.role,
      permissions: membership.permissions,
      departmentId: membership.departmentId,
    };

    next();
  } catch (error) {
    console.error("Organization Context Middleware Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to load organization context",
    });
  }
};
