import * as ArticleService from "./article.service.js";
import ApiResponse from "../../utils/ApiResponse.js";

export const create = async (req, res) => {
  const article = await ArticleService.createArticle(req.body);
  res.status(201).json(new ApiResponse(201, "Article created", article));
};

export const list = async (req, res) => {
  const data = await ArticleService.getArticles(req.query);
  res.status(200).json(new ApiResponse(200, "Articles fetched", data));
};

export const getBySlug = async (req, res) => {
  const article = await ArticleService.getArticleBySlug(req.params.slug);
  res.status(200).json(new ApiResponse(200, "Article fetched", article));
};
export const getById = async (req, res) => {
  const article = await ArticleService.getArticleById(req.params.id);
  res.status(200).json(new ApiResponse(200, "Article fetched", article));
};

export const update = async (req, res) => {
  const article = await ArticleService.updateArticle(
    req.params.id,
    req.body
  );
  res.status(200).json(new ApiResponse(200, "Article updated", article));
};

export const remove = async (req, res) => {
  await ArticleService.deleteArticle(req.params.id);
  res.status(200).json(new ApiResponse(200, "Article deleted"));
};
