import * as ThemeService from "./theme.service.js";
import ApiResponse from "../../utils/ApiResponse.js";

export const create = async (req, res) => {
  const theme = await ThemeService.createTheme(req.body);
  res.status(201).json(new ApiResponse(201, "Theme created", theme));
};

export const list = async (req, res) => {
  const themes = await ThemeService.getThemes();
  res.status(200).json(new ApiResponse(200, "Themes fetched", themes));
};

export const active = async (req, res) => {
  const theme = await ThemeService.getActiveTheme();
  res.status(200).json(new ApiResponse(200, "Active theme", theme));
};

export const update = async (req, res) => {
  const theme = await ThemeService.updateTheme(req.params.id, req.body);
  res.status(200).json(new ApiResponse(200, "Theme updated", theme));
};

export const remove = async (req, res) => {
  await ThemeService.deleteTheme(req.params.id);
  res.status(200).json(new ApiResponse(200, "Theme deleted"));
};
