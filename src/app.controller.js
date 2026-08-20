import express from "express";
import userRoutes from "./Modules/User/user.routes.js";
import taskRoutes from "./Modules/Task/task.routes.js";
import postRoutes from "./Modules/Post/post.routes.js";
import authRoutes from "./Modules/Auth/auth.routes.js";
import notFoundMW from "./Middlewares/notFoundMW.js";
import globalErrorHandling from "./Middlewares/globalErrorHandling.js";

const bootstrap = (app) => {
  app.use(express.json());

  app.get("/api/v1/health", (req, res) => {
    res
      .status(200)
      .json({ success: true, message: "Server is up and running" });
  });

  app.use("/api/v1/auth", authRoutes);
  app.use("/api/v1/users", userRoutes);
  app.use("/api/v1/tasks", taskRoutes);
  app.use("/api/v1/posts", postRoutes);

  app.use(notFoundMW);
  app.use(globalErrorHandling);
};

export default bootstrap;
