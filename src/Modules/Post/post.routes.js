import express from "express";
import * as pc from "./post.controller.js";
import {
  createPostValidation,
  updatePostValidation,
} from "./post.validation.js";
import validate from "../../Middlewares/validation.middleware.js";
import { protect } from "../../Middlewares/auth.middleware.js";
import commentRoutes from "../Comment/comment.routes.js";

const router = express.Router();

router.use(protect);

router.get("/", pc.getAllPosts);
router.post("/", createPostValidation, validate, pc.createPost);

router.get("/:id", pc.getPostById);
router.patch("/:id", updatePostValidation, validate, pc.updatePost);
router.delete("/:id", pc.deletePost);

router.post("/:id/like", pc.likePost);
router.post("/:id/unlike", pc.unlikePost);

router.use("/:id/comments", commentRoutes);

export default router;
