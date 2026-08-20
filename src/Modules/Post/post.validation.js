import { body } from "express-validator";

export const createPostValidation = [
  body("title").trim().notEmpty().withMessage("Title is required"),

  body("content").trim().notEmpty().withMessage("Content is required"),
];

export const updatePostValidation = [
  body("title")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Title cannot be empty"),
  body("content")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Content cannot be empty"),
];
