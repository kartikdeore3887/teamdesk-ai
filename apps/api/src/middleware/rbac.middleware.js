
export const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    try {
      // Check whether membership exists
      if (!req.membership) {
        return res.status(403).json({
          success: false,
          message: "Organization membership required",
        });
      }

      // Get logged-in user's role
      const userRole = req.membership.role;

      // Check whether user's role is allowed
      if (!allowedRoles.includes(userRole)) {
        return res.status(403).json({
          success: false,
          message: "You do not have permission to access this resource",
        });
      }

      // Role is authorized
      next();

    } catch (error) {
      console.error("RBAC Middleware Error:", error);

      return res.status(500).json({
        success: false,
        message: "Role authorization failed",
      });
    }
  };
};
