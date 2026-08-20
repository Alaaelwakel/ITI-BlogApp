import express from "express";
import * as userController from "./user.controller.js";
import { createUserValidation } from "./user.validation.js";
import validate from "../../Middlewares/validation.middleware.js";
import { protect, restrictTo } from "../../Middlewares/auth.middleware.js";

const router = express.Router();

router.use(protect, restrictTo("admin"));

router.post("/", createUserValidation, validate, userController.createUser);
router.get("/", userController.getAllUsers);
router.get("/:id", userController.getUserById);

export default router;
