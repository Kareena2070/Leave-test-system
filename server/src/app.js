import express from "express";
import cors from "cors";

import leaveRoutes from "./routes/leave.routes.js";
import testRoutes from "./routes/test.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Routes
app.use("/api/leave", leaveRoutes);
app.use("/api/test", testRoutes);

export default app;
