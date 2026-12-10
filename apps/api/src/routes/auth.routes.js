import express from "express";

import {
  registerController,
  loginController,
  getProfile
} from "../modules/auth/auth.controller.js";

import { validate } from "../middleware/validate.middleware.js";
import { organizationContext } from "../middleware/organization.middleware.js";
import {authenticate} from "../middleware/auth.middleware.js"

import { authorizeRoles } from "../middleware/rbac.middleware.js";

import {
  registerSchema,
  loginSchema,
} from "../../../../packages/shared/src/schemas/auth.schema.js";

const router = express.Router();

router.post("/register", validate(registerSchema), registerController);

router.post("/login", validate(loginSchema), loginController);

router.get("/profile", authenticate, getProfile);


router.get(
  "/organization-context",
  authenticate,
  organizationContext,
  (req, res) => {
    return res.status(200).json({
      success: true,
      organization: req.organization,
      membership: req.membership,
    });
  }
);

router.get(
  "/admin-test",
  authenticate,
  organizationContext,
  authorizeRoles("owner", "admin"),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Access granted",
      role: req.membership.role,
    });
  }
);

export default router;