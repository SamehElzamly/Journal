import * as AuthService from "./auth.service.js";
import ApiResponse from "../../utils/ApiResponse.js";
import User from "./auth.model.js";

export const register = async (req, res) => {
  const data = await AuthService.register(req.body);
  res.status(201).json(new ApiResponse(201, "User registered", data));
};

export const login = async (req, res) => {
  const data = await AuthService.login(req.body);
  res.status(200).json(new ApiResponse(200, "Login successful", data));
};

// GET /api/auth/me — returns the authenticated user's profile
export const me = async (req, res) => {
  // req.user is set by the protect middleware: { id, role }
  const user = await User.findById(req.user.id).select("-password");
  if (!user) {
    return res.status(404).json(new ApiResponse(404, "User not found", null));
  }
  res.status(200).json(new ApiResponse(200, "User fetched", user));
};