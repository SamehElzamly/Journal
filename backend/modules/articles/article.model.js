import mongoose from "mongoose";

const articleSchema = new mongoose.Schema(
  {
    title: {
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

    content: {
      type: String,
      required: true,
    },

    excerpt: {
      type: String,
    },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
    },

    tags: [String],

    coverImage: String,

    isPublished: {
      type: Boolean,
      default: false,
    },

    publishedAt: Date,

    views: {
      type: Number,
      default: 0,
    },

    seo: {
      title: String,
      description: String,
    },
    tenant: { type: mongoose.Schema.Types.ObjectId, ref: "Tenant", required: true },

  },
  { timestamps: true },
  
);

export default mongoose.model("Article", articleSchema);
