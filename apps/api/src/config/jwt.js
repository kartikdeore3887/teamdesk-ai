import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SignJWT, jwtVerify } from "jose";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load the project-root environment file before reading JWT settings.
dotenv.config({
  path: path.resolve(__dirname, "../../../.env"),
});

const secret = process.env.JWT_ACCESS_SECRET;

if (!secret) {
  throw new Error("JWT_ACCESS_SECRET is missing in environment variables");
}

const secretKey = new TextEncoder().encode(secret);

export const generateAccessToken = async (user) => {
  const token = await new SignJWT({
    email: user.email,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.userId.toString())
    .setIssuedAt()
    .setExpirationTime(process.env.JWT_ACCESS_EXPIRES_IN || "15m")
    .sign(secretKey);

  return token;
};

export const verifyAccessToken = async (token) => {
  try {
    const { payload } = await jwtVerify(token, secretKey);
    return payload;
  } catch (error) {
    return null;
  }
};
