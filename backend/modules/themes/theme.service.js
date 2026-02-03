import Theme from "./theme.model.js";
import ApiError from "../../utils/ApiError.js";

export const createTheme = async (data) => {
  if (data.isActive) {
    await Theme.updateMany({}, { isActive: false });
  }

  return Theme.create(data);
};

export const getActiveTheme = async () => {
  const theme = await Theme.findOne({ isActive: true });
  if (!theme) throw new ApiError(404, "No active theme found");
  return theme;
};

export const getThemes = async () => {
  return Theme.find().sort({ createdAt: -1 });
};

export const updateTheme = async (id, data) => {
  if (data.isActive) {
    await Theme.updateMany({}, { isActive: false });
  }

  const theme = await Theme.findByIdAndUpdate(id, data, { new: true });
  if (!theme) throw new ApiError(404, "Theme not found");

  return theme;
};

export const deleteTheme = async (id) => {
  const theme = await Theme.findByIdAndDelete(id);
  if (!theme) throw new ApiError(404, "Theme not found");

  return true;
};
