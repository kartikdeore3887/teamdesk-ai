import bcrypt from "bcryptjs";

import {
  findUserByEmail,
  createUser,
  findUserById
} from "../../../../../packages/database/repositories/user.repository.js";

import {
  createOrganization,
  findOrganizationById,
} from "../../../../../packages/database/repositories/organization.repository.js";
import {
  createMembership,
  findMembershipById,
} from "../../../../../packages/database/repositories/membership.repository.js";


import { generateAccessToken } from "../../config/jwt.js";

export const hashPassword = async (password) => {
  const saltRounds = 12;

  const hashedPassword = await bcrypt.hash(
    password,
    saltRounds
  );

  return hashedPassword;
};

export const verifyPassword = async (
  hashedPassword,
  plainPassword
) => {
  return await bcrypt.compare(
    plainPassword,
    hashedPassword
  );
};

export const registerUser = async ({
  name,
  email,
  password,
  organizationName,
  organizationMode,
}) => {
  const normalizedName = name.trim();
  const normalizedEmail = email.trim().toLowerCase();
  const normalizedOrganizationName = organizationName.trim();

  const existEmail = await findUserByEmail(normalizedEmail);

  if (existEmail) {
    throw new Error("Email already exists");
  }

  const passwordHash = await hashPassword(password);

  const userId = await createUser(
    normalizedName,
    normalizedEmail,
    passwordHash
  );

  const organizationId = await createOrganization(
    normalizedOrganizationName,
    organizationMode
  );

  const membershipId = await createMembership(
    organizationId,
    userId,
    "owner"
  );

  return {
    userId,
    organizationId,
    membershipId,
  };
};


export const loginUser = async ({ email, password }) => {
  const normalizedEmail = email.toLowerCase().trim();

  const existUser = await findUserByEmail(normalizedEmail);

  if (!existUser) {
    throw new Error("Invalid email or password");
  }

  const isPasswordValid = await verifyPassword(
    existUser.passwordHash,
    password,
  );

  if (!isPasswordValid) {
    throw new Error("Invalid email or password");
  }

  if (existUser.status !== "active") {
    throw new Error("User account is inactive");
  }

  const accessToken = await generateAccessToken({
    userId: existUser._id,
    email: existUser.email,
  });

  return {
    user: {
      userId: existUser._id,
      name: existUser.name,
      email: existUser.email,
    },
    accessToken,
  };
};

export const getUserProfile = async (userId) => {
  const user = await findUserById(userId);

  if (!user) {
    throw new Error("User not found");
  }

 const membership = await findMembershipById(user._id);

let organization = null;

if (membership) {
  organization = await findOrganizationById(
    membership.tenantId
  );
}

  return {
    user: {
      userId: user._id,
      name: user.name,
      email: user.email,
      status: user.status,
      createdAt: user.createdAt,
    },

    organization: organization
      ? {
          organizationId: organization._id,
          organizationName: organization.name,
          organizationMode: organization.organizationMode,
          plan: organization.plan,
        }
      : null,

    membership: membership
      ? {
          membershipId: membership._id,
          role: membership.role,
          status: membership.status,
          departmentId: membership.departmentId,
          permissions: membership.permissions,
          joinedAt: membership.joinedAt,
        }
      : null,
  };
};
