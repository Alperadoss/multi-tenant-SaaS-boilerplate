import asyncHandler from "express-async-handler";
import User from "../../models/userModel.js";
import generateToken from "../../utils/generateToken.js";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import bcrypt from "bcryptjs";
import path from "path";
import fs from "fs";
import ejs from "ejs";
import { fileURLToPath } from "url";
import { dirname } from "path";

// @desc    Auth user & get token
// @route   POST /api/users/auth
// @access  Public

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
export const authUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    const credentials = {
      userId: user._id,
      admin: user.admin,
      companyId: user.companyId,
      name: user.name,
      email: user.email,
      accessedLocations: user.accessedLocations,
    };
    generateToken(res, credentials);

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      companyId: user.companyId,
    });
  } else {
    res.status(401);
    throw new Error("Invalid email or password");
  }
});

// @desc    Register a new user
// @route   POST /api/users
// @access  Public
export const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password, admin, companyId, accessedLocations } = req.body;

  const userExists = await User.findOne({ email });

  if (userExists) {
    res.status(400);
    throw new Error("User already exists");
  }

  const user = await User.create({
    name,
    email,
    password,
    admin,
    companyId,
    accessedLocations,
  });

  if (user) {
    res.status(201).json({
      message: "User created successfully",
    });
  } else {
    res.status(400);
    throw new Error("Invalid user data");
  }
});

// @desc    Logout user / clear cookie
// @route   POST /api/users/logout
// @access  Public
export const logoutUser = (req, res) => {
  res.cookie("jwt", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV !== "development", // Match the 'secure' setting used during login
    sameSite: process.env.NODE_ENV === "development" ? "strict" : "None", // Match the 'sameSite' setting
    expires: new Date(0), // Set expiry date to the past
    path: "/",
  });
  res.status(200).json({ message: "Logged out successfully" });
};
/**
 * POST /reset-password/:token
 *
 * Resets the user's password using a valid token.
 * - Verifies the token and ensures it's not expired or invalid.
 * - Hashes the new password and updates the user's record.
 * - Invalidates the reset token after successful password update.
 * @argument password - string (min 8 characters)
 */
export const resetPassword = async (req, res) => {
  const { token } = req.params;
  const { newPassword } = req.body;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.userId;

    const user = await User.findById(userId);
    if (!user)
      return res
        .status(404)
        .json({ message: "User not found", code: "USER_NOT_FOUND" });

    // Check if token is expired or invalid
    if (
      !user.resetPasswordToken ||
      user.resetPasswordToken !== token ||
      user.resetPasswordExpires < Date.now()
    ) {
      return res
        .status(400)
        .json({ message: "Invalid or expired token", code: "INVALID_TOKEN" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    await User.updateOne(
      { email: user.email },
      {
        resetPasswordToken: null,
        resetPasswordExpires: null,
        password: hashedPassword,
      }
    );

    res.status(200).json({
      message: "Password successfully reset",
      code: "PASSWORD_RESET_SUCCESS",
    });
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res
        .status(400)
        .json({ message: "Token has expired", code: "TOKEN_EXPIRED" });
    }
    if (error.name === "JsonWebTokenError") {
      return res
        .status(400)
        .json({ message: "Invalid token", code: "INVALID_TOKEN" });
    }
    res.status(500).json({
      message: "Error processing request",
      error,
      code: "UNEXPECTED_ERROR",
    });
  }
};

/**
 * POST /api/users/forgot-password
 *
 * Handles the forgot-password request by generating a magic link.
 * - Verifies if the email exists in the database.
 * - Generates a reset token and saves it with an expiration time.
 * - Sends a password reset link to the user's email.
 * - Checks if a reset token already exists and is valid.
 * @param email - string
 */
export const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user)
      return res
        .status(404)
        .json({ message: "User not found", code: "USER_NOT_FOUND" });
    if (user.resetPasswordToken && user.resetPasswordExpires > Date.now()) {
      return res.status(400).json({
        message: `Password reset already requested, please check your email. It may take a few minutes to arrive or be in your spam folder.`,
        code: "PASSWORD_RESET_ALREADY_REQUESTED",
      });
    }
    // Read the template file
    const templatePath = path.join(
      __dirname,
      "../..",
      "templates",
      "reset-password.ejs"
    ); // Adjust path if needed
    const templateString = fs.readFileSync(templatePath, "utf-8");
    const templateData = {
      userName: user.name,
      resetLink: `${
        process.env.CLIENT_URL || "http://localhost:3000"
      }/reset-password/${token}`,
    };
    const textContent = `Hello ${
      user.name || ""
    },\nYou requested a password reset. Please visit the following link to set a new password (valid for 1 hour): ${
      templateData.resetLink
    }\nIf you did not request this, please ignore this email.`;

    const htmlContent = ejs.render(templateString, templateData);
    console.log("emailuser", process.env.EMAIL_USER);
    console.log("emailpassword", process.env.EMAIL_PASSWORD);
    const transporter = nodemailer.createTransport({
      service: "Gmail",
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
      logger: true,
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: user.email,
      subject: "Password Reset",
      html: htmlContent,
      text: textContent,
    };

    // await User.updateOne(
    //     { email },
    //     {
    //         resetPasswordToken: token,
    //         resetPasswordExpires: Date.now() + 3600000,
    //     }
    // );
    try {
      await transporter.sendMail(mailOptions);
      res
        .status(200)
        .json({
          message: "Password reset link sent!",
          code: "PASSWORD_RESET_SENT",
        });
    } catch (error) {
      console.error(error);
      res
        .status(500)
        .json({
          message: "Error sending email",
          error,
          code: "EMAIL_SENDING_ERROR",
        });
    }
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({
        message: "Error processing request",
        error,
        code: "REQUEST_ERROR",
      });
  }
});
