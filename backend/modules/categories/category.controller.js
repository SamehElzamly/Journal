import * as CategoryService from "./category.service.js";
import ApiResponse from "../../utils/ApiResponse.js";

export const create = async (req, res) => {
  const category = await CategoryService.createCategory(req.body);
  res.status(201).json(new ApiResponse(201, "Category created", category));
};

export const list = async (req, res) => {
  const categories = await CategoryService.getCategories();
  res.status(200).json(new ApiResponse(200, "Categories fetched", categories));
};

export const getBySlug = async (req, res) => {
  const category = await CategoryService.getCategoryBySlug(req.params.slug);
  res.status(200).json(new ApiResponse(200, "Category fetched", category));
};

export const update = async (req, res) => {
  const category = await CategoryService.updateCategory(
    req.params.id,
    req.body
  );
  res.status(200).json(new ApiResponse(200, "Category updated", category));
};

export const remove = async (req, res) => {
  await CategoryService.deleteCategory(req.params.id);
  res.status(200).json(new ApiResponse(200, "Category deleted"));
};
