import { body } from "express-validator";

export const createCommentValidation = [
  body("content").trim().notEmpty().withMessage("Content is required"),

  body("author")
    .notEmpty()
    .withMessage("author is required")
    .isMongoId()
    .withMessage("author must be a valid user id"),
];

export const updateCommentValidation = [
  body("content").trim().notEmpty().withMessage("Content cannot be empty"),
];
