import Article from "./article.model.js";
import ApiError from "../../utils/ApiError.js";
import slugify from "slugify";
import { ObjectId } from "mongodb";
export const createArticle = async (data) => {
  const slug = slugify(data.title, { lower: true, strict: true });

  const exists = await Article.findOne({ slug });
  if (exists) throw new ApiError(400, "Article title already exists");

  return Article.create({
    ...data,
    slug,
    publishedAt: data.isPublished ? new Date() : null,
  });
};

export const getArticles = async (query) => {
  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;
  const skip = (page - 1) * limit;

  const filter = {};
  if (query.published) filter.isPublished = query.published === "true";
  if (query.category) filter.category = query.category;

  const [items, total] = await Promise.all([
    Article.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Article.countDocuments(filter),
  ]);

  return {
    items,
    pagination: {
      total,
      page,
      limit,
      pages: Math.ceil(total / limit),
    },
  };
};

export const getArticleBySlug = async (slug) => {
  const article = await Article.findOne({ slug, isPublished: true });
  if (!article) throw new ApiError(404, "Article not found");

  article.views += 1;
  await article.save();

  return article;
};
export const getArticleById = async (id) => {
  const article = await Article.findOne({ _id: new ObjectId(id), isPublished: true });
  if (!article) throw new ApiError(404, "Article not found");
  article.views += 1;
  await article.save();

  return article;
};

export const updateArticle = async (id, data) => {
  if (data.title) {
    data.slug = slugify(data.title, { lower: true, strict: true });
  }

  const article = await Article.findByIdAndUpdate(id, data, {
    new: true,
  });

  if (!article) throw new ApiError(404, "Article not found");

  return article;
};

export const deleteArticle = async (id) => {
  const article = await Article.findByIdAndDelete(id);
  if (!article) throw new ApiError(404, "Article not found");

  return true;
};
