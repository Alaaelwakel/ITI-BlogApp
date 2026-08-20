import express from "express";
import * as commentController from "./comment.controller.js";
import {
  createCommentValidation,
  updateCommentValidation,
} from "./comment.validation.js";
import validate from "../../Middlewares/validation.middleware.js";
import { protect } from "../../Middlewares/auth.middleware.js";

const router = express.Router({ mergeParams: true });

router.use(protect);

router.get("/", commentController.getAllPostComments);
router.post(
  "/",
  createCommentValidation,
  validate,
  commentController.createComment,
);

router.get("/:cId", commentController.getCommentById);
router.patch(
  "/:cId",
  updateCommentValidation,
  validate,
  commentController.updateComment,
);
router.delete("/:cId", commentController.deleteComment);

export default router;
