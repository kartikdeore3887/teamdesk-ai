
import { loginUser, registerUser, getUserProfile } from "./auth.service.js";

export const registerController = async (req, res) => {
  const { name, email, password, organizationName, organizationMode } =
    req.body;

  if (!name || !email || !password || !organizationMode || !organizationName) {
    return res.status(400).json({
      success: false,
      message: "Invalid user data",
    });
  }

  try {
    const response = await registerUser({
      name,
      email,
      password,
      organizationMode,
      organizationName,
    });

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: response,
    });
  } catch (error) {
    if (error.message === "Email already exists") {
      return res.status(409).json({
        success: false,
        message: "Email already exists",
      });
    }

    console.error("Registration Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const loginController = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required",
    });
  }

  try {
    const response = await loginUser({
      email,
      password,
    });

    return res.status(200).json({
      success: true,
      message: "User login successfully",
      data: response,
    });
  } catch (error) {
    if (error.message === "Invalid email or password") {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    if (error.message === "User account is inactive") {
      return res.status(403).json({
        success: false,
        message: "User account is inactive",
      });
    }

    console.error("Login Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const getProfile = async (req, res) => {
  try {
    const userId = req.user.userId;

    const user = await getUserProfile(userId);

    return res.status(200).json({
      success: true,
      message: "User profile fetched successfully",
      data: user,
    });
  } catch (error) {
    console.error("Get User Profile Error:", error);

    return res.status(
      error.message === "User not found" ? 404 : 500
    ).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
};
