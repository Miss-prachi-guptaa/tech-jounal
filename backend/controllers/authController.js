import asyncHandler from "../utils/asyncHandler.js";
import ErrorResponse from "../utils/errorResponse.js";
import generateToken from "../utils/generateToken.js";
import User from "../models/User.js";

// Cookie options shared by login/register/logout
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  maxAge: (Number(process.env.JWT_COOKIE_EXPIRE) || 7) * 24 * 60 * 60 * 1000,
};

/**
 * @desc    Register a new user
 * @route   POST /api/auth/register
 * @access  Public
 */
export const register = asyncHandler(async (req, res, next) => {
  const { name, email, password } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return next(new ErrorResponse("An account with this email already exists", 400));
  }

  const user = await User.create({ name, email, password });
  const token = generateToken(user._id);

  res
    .status(201)
    .cookie("token", token, cookieOptions)
    .json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
});

/**
 * @desc    Login user
 * @route   POST /api/auth/login
 * @access  Public
 */
export const login = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;

  // password has select:false in schema, so explicitly include it here
  const user = await User.findOne({ email }).select("+password");

  if (!user || !(await user.comparePassword(password))) {
    return next(new ErrorResponse("Invalid email or password", 401));
  }

  const token = generateToken(user._id);

  res
    .status(200)
    .cookie("token", token, cookieOptions)
    .json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
});

/**
 * @desc    Logout user / clear cookie
 * @route   POST /api/auth/logout
 * @access  Private
 */
export const logout = asyncHandler(async (req, res) => {
  res.cookie("token", "none", {
    httpOnly: true,
    expires: new Date(Date.now() + 1000), // expire in 1 second
  });

  res.status(200).json({ success: true, message: "Logged out successfully" });
});

/**
 * @desc    Get current logged-in user's profile
 * @route   GET /api/auth/profile
 * @access  Private
 */
export const getProfile = asyncHandler(async (req, res) => {
  // req.user is set by the `protect` middleware
  res.status(200).json({ success: true, user: req.user });
});

/**
 * @desc    Update current user's profile (name, bio, avatar)
 * @route   PUT /api/auth/profile
 * @access  Private
 */
export const updateProfile = asyncHandler(async (req, res, next) => {
  const fieldsToUpdate = {};
  const allowedFields = ["name", "bio", "avatar"];

  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) fieldsToUpdate[field] = req.body[field];
  });

  const user = await User.findByIdAndUpdate(req.user._id, fieldsToUpdate, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({ success: true, user });
});

/**
 * @desc    Update current user's password
 * @route   PUT /api/auth/profile/password
 * @access  Private
 */
export const updatePassword = asyncHandler(async (req, res, next) => {
  const { currentPassword, newPassword } = req.body;

  const user = await User.findById(req.user._id).select("+password");

  if (!(await user.comparePassword(currentPassword))) {
    return next(new ErrorResponse("Current password is incorrect", 401));
  }

  user.password = newPassword;
  await user.save();

  const token = generateToken(user._id);

  res
    .status(200)
    .cookie("token", token, cookieOptions)
    .json({ success: true, token, message: "Password updated successfully" });
});
