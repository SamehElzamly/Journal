import { Router } from "express";
import asyncHandler from "../../middlewares/async.middleware.js";
import * as controller from "./theme.controller.js";
import { protect } from "../../middlewares/auth.middleware.js";
import { authorize } from "../../middlewares/role.middleware.js";

const router = Router();

// Admin
router.post(
  "/",
  protect,
  authorize("admin", "editor"),
  asyncHandler(controller.create)
);

router.put(
  "/:id",
  protect,
  authorize("admin", "editor"),
  asyncHandler(controller.update)
);

router.delete(
  "/:id",
  protect,
  authorize("admin"),
  asyncHandler(controller.remove)
);

// Public
router.get("/", asyncHandler(controller.list));
router.get("/active", asyncHandler(controller.active));

export default router;
