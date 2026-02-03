import * as AuthService from "./auth.service.js";
import ApiResponse from "../../utils/ApiResponse.js";

export const register = async (req, res) => {
  const data = await AuthService.register(req.body);
  res.status(201).json(new ApiResponse(201, "User registered", data));
};

export const login = async (req, res) => {
  const data = await AuthService.login(req.body);
  res.status(200).json(new ApiResponse(200, "Login successful", data));
};
