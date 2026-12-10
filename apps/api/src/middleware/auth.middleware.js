
import { verifyAccessToken } from "../config/jwt.js";

import {
  findUserById,
} from "../../../../packages/database/repositories/user.repository.js";

import {
  findMembershipById,
} from "../../../../packages/database/repositories/membership.repository.js";

export const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Access token is required",
      });
    }

    const token = authHeader.split(" ")[1];

    const payload = await verifyAccessToken(token);

    if (!payload) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired access token",
      });
    }

    // 1. Verify user
    const user = await findUserById(payload.sub);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.status !== "active") {
      return res.status(403).json({
        success: false,
        message: "Your account is inactive",
      });
    }

    // 2. Find active membership
    const membership = await findMembershipById(user._id);

    if (!membership || membership.status !== "active") {
      return res.status(403).json({
        success: false,
        message: "No active organization membership found",
      });
    }

    // 3. Attach authenticated context
    req.user = {
      userId: user._id.toString(),
      email: user.email,
      name: user.name,

      tenantId: membership.tenantId.toString(),
      membershipId: membership._id.toString(),
      role: membership.role,
      permissions: membership.permissions || [],
    };

    next();

  } catch (error) {
    console.error("Authentication Middleware Error:", error);

    return res.status(401).json({
      success: false,
      message: "Authentication failed",
    });
  }
};
