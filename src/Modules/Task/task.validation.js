import { body } from "express-validator";

export const createTaskValidation = [
  body("title").trim().notEmpty().withMessage("Title is required"),

  body("status")
    .optional()
    .isIn(["created", "in progress", "done"])
    .withMessage("Invalid status"),

  body("priority")
    .optional()
    .isInt({ min: 1, max: 10 })
    .withMessage("Priority must be a number between 1 and 10"),

  body("dueDate")
    .optional()
    .isISO8601()
    .withMessage("dueDate must be a valid date"),

  body("assignedTo")
    .optional()
    .isMongoId()
    .withMessage("assignedTo must be a valid user id"),

  body("collaborators")
    .optional()
    .isArray()
    .withMessage("collaborators must be an array")
    .custom((arr) => arr.every((id) => /^[0-9a-fA-F]{24}$/.test(id)))
    .withMessage("collaborators must contain valid user ids"),
];

export const updateTaskValidation = [
  body("title")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Title cannot be empty"),
  body("status")
    .optional()
    .isIn(["created", "in progress", "done"])
    .withMessage("Invalid status"),
  body("priority")
    .optional()
    .isInt({ min: 1, max: 10 })
    .withMessage("Priority must be a number between 1 and 10"),
  body("dueDate")
    .optional()
    .isISO8601()
    .withMessage("dueDate must be a valid date"),
  body("assignedTo")
    .optional()
    .isMongoId()
    .withMessage("assignedTo must be a valid user id"),
];
