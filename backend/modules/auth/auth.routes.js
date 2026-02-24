import { Router } from "express";
import asyncHandler from "../../middlewares/async.middleware.js";
import * as controller from "./auth.controller.js";
import { protect } from "../../middlewares/auth.middleware.js";

const router = Router();

router.post("/register", asyncHandler(controller.register));
router.post("/login", asyncHandler(controller.login));

// Returns the currently logged-in user (used by the frontend to restore session)
router.get("/me", protect, asyncHandler(controller.me));

export default router;