import express from "express";
import * as taskController from "./task.controller.js";
import {
  createTaskValidation,
  updateTaskValidation,
} from "./task.validation.js";
import validate from "../../Middlewares/validation.middleware.js";

const router = express.Router();

router.post("/", createTaskValidation, validate, taskController.createTask);
router.get("/", taskController.getAllTasks);
router.get("/:id", taskController.getTaskById);
router.put("/:id", updateTaskValidation, validate, taskController.updateTask);
router.delete("/:id", taskController.deleteTask);

export default router;
