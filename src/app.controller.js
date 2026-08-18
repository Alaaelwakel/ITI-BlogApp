import express from "express";
import userRoutes from "./Modules/User/user.routes.js";
import taskRoutes from "./Modules/Task/task.routes.js";
import notFoundMW from "./Middlewares/notFoundMW.js";
import globalErrorHandling from "./Middlewares/globalErrorHandling.js";

const bootstrap = (app) => {
  app.use(express.json());

  // Test route
  app.get("/api/health", (req, res) => {
    res
      .status(200)
      .json({ success: true, message: "Server is up and running" });
  });

  // Feature modules
  app.use("/api/users", userRoutes);
  app.use("/api/tasks", taskRoutes);

  // Catches any URL that didn't match above
  app.use(notFoundMW);

  // Must be last — catches every error passed via next(error)
  app.use(globalErrorHandling);
};

export default bootstrap;
