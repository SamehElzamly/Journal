import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },

    description: String,

    isActive: {
      type: Boolean,
      default: true,
    },
    tenant: { type: mongoose.Schema.Types.ObjectId, ref: "Tenant", required: true },

  },
  { timestamps: true }
);

export default mongoose.model("Category", categorySchema);
