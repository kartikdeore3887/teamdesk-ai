
export const ROLE_PERMISSIONS = {
  owner: [
    // Employee permissions
    "employee:read",
    "employee:create",
    "employee:update",
    "employee:delete",

    // Own profile permissions
    "employee:profile:update",
    "employee:profile:deactivate",
    "employee:profile:reactivate",

    // Manage employee accounts
    "employee:account:deactivate",
    "employee:account:reactivate",
  ],

  admin: [
    // Employee permissions
    "employee:read",
    "employee:create",
    "employee:update",

    // Own profile permissions
    "employee:profile:update",
    "employee:profile:deactivate",
    "employee:profile:reactivate",

    // Manage employee accounts
    "employee:account:deactivate",
    "employee:account:reactivate",
  ],

  manager: [
    // Employee permissions
    "employee:read",
    "employee:update",

    // Own profile permissions
    "employee:profile:update",
    "employee:profile:deactivate",
    "employee:profile:reactivate",
  ],

  employee: [
    // Employee permissions
    "employee:read",

    // Own profile permissions
    "employee:profile:update",
    "employee:profile:deactivate",
    "employee:profile:reactivate",
  ],
};
