import { Router } from "express";
import articleRoutes from "../modules/articles/article.routes.js";
import authRoutes from "../modules/auth/auth.routes.js";
import categoryRoutes from "../modules/categories/category.routes.js";
import themeRoutes from "../modules/themes/theme.routes.js";

const router = Router();

router.use("/themes", themeRoutes);
router.use("/categories", categoryRoutes);
router.use("/auth", authRoutes);
router.use("/articles", articleRoutes);

export default router;
