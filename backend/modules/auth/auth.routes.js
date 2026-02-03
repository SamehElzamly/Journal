import { Router } from "express";
import asyncHandler from "../../middlewares/async.middleware.js";
import * as controller from "./auth.controller.js";

const router = Router();

router.post("/register", asyncHandler(controller.register));
router.post("/login", asyncHandler(controller.login));

export default router;
