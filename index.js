const express = require("express");
const app = express();

const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");

const connectDB = require("./connection/db");
const { swaggerUi, swaggerSpec } = require("./swagger");
require("dotenv").config();

// DB Connection
connectDB();

// Middlewares
app.use(express.json());

// Routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/tasks", taskRoutes);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Server
app.listen(process.env.PORT, () => {
  console.log(`App running on port ${process.env.PORT}`);
});
