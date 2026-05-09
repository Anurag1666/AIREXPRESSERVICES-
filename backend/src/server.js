require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const morgan = require("morgan");
const connectDB = require("./config/db");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");
const sanitizeRequest = require("./middleware/sanitizeMiddleware");

const app = express();
const port = process.env.PORT || 5000;
let dbStatus = "connecting";
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173,http://127.0.0.1:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);
app.use(express.json({ limit: "1mb" }));
app.use(sanitizeRequest);
app.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 250 }));
if (process.env.NODE_ENV !== "production") app.use(morgan("dev"));

app.get("/api/health", (req, res) => res.json({ status: "ok", db: dbStatus, company: "AIREXPRESSERVICES" }));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/shipments", require("./routes/shipmentRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/contact", require("./routes/contactRoutes"));

app.use(notFound);
app.use(errorHandler);

app.listen(port, () => console.log(`API running on port ${port}`));

connectDB()
  .then(() => {
    dbStatus = "connected";
  })
  .catch((error) => {
    dbStatus = "disconnected";
    console.error("Database connection failed", error.message);
  });
