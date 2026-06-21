import jwt from "jsonwebtoken";

/**
 * Generates a signed JWT containing the user's id.
 * Expiry is controlled via JWT_EXPIRE in .env (e.g. "7d").
 */
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || "7d",
  });
};

export default generateToken;
