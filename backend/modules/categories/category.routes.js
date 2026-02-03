import { Router } from "express";
import asyncHandler from "../../middlewares/async.middleware.js";
import { protect } from "../../middlewares/auth.middleware.js";
import { authorize } from "../../middlewares/role.middleware.js";
import * as controller from "./category.controller.js";

const router = Router();

// Admin / Editor
router.post("/", protect, authorize("admin", "editor"), asyncHandler(controller.create));
router.put("/:id", protect, authorize("admin", "editor"), asyncHandler(controller.update));
router.delete("/:id", protect, authorize("admin"), asyncHandler(controller.remove));

// Public
router.get("/", asyncHandler(controller.list));
router.get("/:slug", asyncHandler(controller.getBySlug));

export default router;
