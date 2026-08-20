import express from "express";
import * as authController from "./auth.controller.js";
import { signupValidation, loginValidation } from "./auth.validation.js";
import validate from "../../Middlewares/validation.middleware.js";

const router = express.Router();

router.post("/signup", signupValidation, validate, authController.signup);
router.post("/login", loginValidation, validate, authController.login);

export default router;
