import "dotenv/config";
import express from "express";
import connectDB from "./DB/connection.db.js";
import bootstrap from "./app.controller.js";

const app = express();
const PORT = process.env.PORT || 3000;

const startServer = async () => {
  await connectDB();

  bootstrap(app);

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
