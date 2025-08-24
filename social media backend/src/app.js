// const express = require("express");
// const cors = require("cors");
// const helmet = require("helmet");
// require("dotenv").config();

// const logger = require("./utils/logger");
// const { connectDB } = require("./utils/database");
// const authRoutes = require("./routes/auth");
// const userRoutes = require("./routes/users");
// const postRoutes = require("./routes/posts");

// /**
//  * Express application setup and configuration
//  */
// const app = express();
// const PORT = process.env.PORT || 3000;

// // Security middleware
// app.use(helmet());
// app.use(cors());

// // Body parsing middleware
// app.use(express.json({ limit: "10mb" }));
// app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// // API routes
// app.use("/api/auth", authRoutes);
// app.use("/api/users", userRoutes);
// app.use("/api/posts", postRoutes);

// // Health check endpoint
// app.get("/health", (req, res) => {
// 	res.status(200).json({ status: "OK", timestamp: new Date().toISOString() });
// });

// // Global error handler
// app.use((err, req, res, next) => {
// 	logger.critical("Unhandled error:", err);
// 	res.status(500).json({
// 		error: "Internal server error",
// 		...(process.env.NODE_ENV === "development" && { details: err.message }),
// 	});
// });

// // 404 handler
// app.use("*", (req, res) => {
// 	res.status(404).json({ error: "Route not found" });
// });

// /**
//  * Start the server
//  */
// const startServer = async () => {
// 	try {
// 		await connectDB();
// 		app.listen(PORT, () => {
// 			logger.verbose(`Server is running on port ${PORT}`);
// 			logger.verbose(
// 				`Environment: ${process.env.NODE_ENV || "development"}`
// 			);
// 		});
// 	} catch (error) {
// 		logger.critical("Failed to start server:", error);
// 		process.exit(1);
// 	}
// };

// startServer();

// module.exports = app;





























// const express = require("express");
// const cors = require("cors");
// const helmet = require("helmet");
// require("dotenv").config();

// const logger = require("./utils/logger");
// const { connectDB } = require("./utils/database");
// const authRoutes = require("./routes/auth");
// const userRoutes = require("./routes/users");
// const postRoutes = require("./routes/posts");
// const commentRoutes = require("./routes/comments");
// const likeRoutes = require("./routes/likes");

// const app = express();
// const PORT = process.env.PORT || 3000;

// // Security + Middleware
// app.use(helmet());
// app.use(cors({ origin: process.env.CORS_ORIGIN || "*" })); // allow all for dev
// app.use(express.json({ limit: "10mb" }));
// app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// // Routes
// app.use("/api/auth", authRoutes);
// app.use("/api/users", userRoutes);
// app.use("/api/posts", postRoutes);
// app.use("/api/comments", commentRoutes);
// app.use("/api/likes", likeRoutes);

// // Health check
// app.get("/health", (req, res) => {
//   res.status(200).json({ status: "OK", timestamp: new Date().toISOString() });
// });

// // 404 handler
// app.use("*", (req, res) => res.status(404).json({ error: "Route not found" }));

// // Global error handler
// app.use((err, req, res, next) => {
//   logger.critical("Unhandled error:", err);
//   res.status(500).json({
//     error: "Internal server error",
//     ...(process.env.NODE_ENV === "development" && { details: err.message }),
//   });
// });

// // Start server
// const startServer = async () => {
//   try {
//     await connectDB();
//     const server = app.listen(PORT, () => {
//       logger.verbose(`🚀 Server running on port ${PORT}`);
//       logger.verbose(`Environment: ${process.env.NODE_ENV || "development"}`);
//     });

//     // Graceful shutdown
//     process.on("SIGINT", () => {
//       logger.critical("SIGINT received, shutting down...");
//       server.close(() => process.exit(0));
//     });
//     process.on("SIGTERM", () => {
//       logger.critical("SIGTERM received, shutting down...");
//       server.close(() => process.exit(0));
//     });
//   } catch (error) {
//     logger.critical("Failed to start server:", error);
//     process.exit(1);
//   }
// };

// startServer();

// module.exports = app;








const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
require("dotenv").config();

const logger = require("./utils/logger");
const { connectDB } = require("./utils/database");
const authRoutes = require("./routes/auth");
const userRoutes = require("./routes/users");
const postRoutes = require("./routes/posts");
const commentRoutes = require("./routes/comments");
const likeRoutes = require("./routes/likes");

const app = express();
const PORT = process.env.PORT || 3000;

// Security + Middleware
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN || "*" }));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/likes", likeRoutes);

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", timestamp: new Date().toISOString() });
});

// 404 handler
app.use("*", (req, res) => res.status(404).json({ error: "Route not found" }));

// Global error handler
app.use((err, req, res, next) => {
  logger.critical("Unhandled error:", err);
  res.status(500).json({
    error: "Internal server error",
    ...(process.env.NODE_ENV === "development" && { details: err.message }),
  });
});

// Start server
const startServer = async () => {
  try {
    await connectDB();
    const server = app.listen(PORT, () => {
      logger.verbose(`🚀 Server running on port ${PORT}`);
      logger.verbose(`Environment: ${process.env.NODE_ENV || "development"}`);
    });

    // Graceful shutdown
    process.on("SIGINT", () => {
      logger.critical("SIGINT received, shutting down...");
      server.close(() => process.exit(0));
    });
    process.on("SIGTERM", () => {
      logger.critical("SIGTERM received, shutting down...");
      server.close(() => process.exit(0));
    });
  } catch (error) {
    logger.critical("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();

module.exports = app;
