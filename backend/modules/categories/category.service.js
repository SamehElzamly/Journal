import Category from "./category.model.js";
import ApiError from "../../utils/ApiError.js";
import slugify from "slugify";

export const createCategory = async (data) => {
  const slug = slugify(data.name, { lower: true, strict: true });

  const exists = await Category.findOne({ slug });
  if (exists) throw new ApiError(400, "Category already exists");

  return Category.create({ ...data, slug });
};

export const getCategories = async () => {
  return Category.find({ isActive: true }).sort({ createdAt: -1 });
};

export const getCategoryBySlug = async (slug) => {
  const category = await Category.findOne({ slug, isActive: true });
  if (!category) throw new ApiError(404, "Category not found");
  return category;
};

export const updateCategory = async (id, data) => {
  if (data.name) {
    data.slug = slugify(data.name, { lower: true, strict: true });
  }

  const category = await Category.findByIdAndUpdate(id, data, { new: true });
  if (!category) throw new ApiError(404, "Category not found");

  return category;
};

export const deleteCategory = async (id) => {
  const category = await Category.findByIdAndUpdate(
    id,
    { isActive: false },
    { new: true }
  );
  if (!category) throw new ApiError(404, "Category not found");

  return true;
};
