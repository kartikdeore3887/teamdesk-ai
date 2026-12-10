export const authorizePermissions = (permission) => {
  return (req, res, next) => {
    try {
      if (!req.membership) {
        return res.status(403).json({
          success: false,
          message: "Organization membership required",
        });
      }

      if (
        !Array.isArray(req.membership.permissions) ||
        !req.membership.permissions.includes(permission)
      ) {
        return res.status(403).json({
          success: false,
          message: "Permission denied",
        });
      }

      next();
    } catch (error) {
      console.error("Permission Middleware Error:", error);

      return res.status(500).json({
        success: false,
        message: "Permission authorization failed",
      });
    }
  };
};
