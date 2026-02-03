import mongoose from "mongoose";

const themeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    colors: {
      primary: { type: String, default: "#0d47a1" },
      secondary: { type: String, default: "#ffc107" },
      background: { type: String, default: "#ffffff" },
      text: { type: String, default: "#000000" },
    },

    font: {
      family: { type: String, default: "Cairo" },
      url: String,
    },

    layout: {
      type: String,
      enum: ["classic", "modern", "grid"],
      default: "classic",
    },

    logo: {
      type: String,
    },

    darkMode: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Theme", themeSchema);
