import jwt from "jsonwebtoken";
import User from "./auth.model.js";
import ApiError from "../../utils/ApiError.js";
import { env } from "../../config/env.js";

const generateToken = (user) =>
  jwt.sign(
    { id: user._id, role: user.role },
    env.JWT_SECRET,
    { expiresIn: env.JWT_EXPIRES_IN }
  );

export const register = async (data) => {
  const exists = await User.findOne({ email: data.email });
  if (exists) throw new ApiError(400, "Email already exists");

  const user = await User.create(data);
  const token = generateToken(user);

  return { user, token };
};

export const login = async ({ email, password }) => {
  const user = await User.findOne({ email }).select("+password");
  if (!user) throw new ApiError(401, "Invalid credentials");

  const isMatch = await user.comparePassword(password);
  if (!isMatch) throw new ApiError(401, "Invalid credentials");

  const token = generateToken(user);
  user.password = undefined;

  return { user, token };
};
