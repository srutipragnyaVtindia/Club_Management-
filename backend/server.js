import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import path from "path";
import dotenv from "dotenv";
import { fileURLToPath } from "url";

// ✅ Load environment variables FIRST
dotenv.config();

// ES module dirname fix
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// ✅ ENV values
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;
const APP_ENV = process.env.APP_ENV || "development";
const APP_URL = process.env.APP_URL || `http://localhost:${PORT}`;

// 🔐 Safety check
if (!MONGO_URI) {
  console.error("❌ MONGO_URI missing in .env");
  process.exit(1);
}



// ✅ Middleware
const allowedOrigins = (process.env.CORS_ORIGIN || "").split(",");

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true); // Postman / server-to-server
      if (allowedOrigins.includes(origin) || allowedOrigins.includes("*")) {
        return callback(null, true);
      }
      return callback(new Error("CORS not allowed"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);


app.use(express.json());


// ✅ Serve uploads publicly
app.use("/uploads", express.static(path.resolve(__dirname, "uploads")));


// ✅ MongoDB Connection
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log(`✅ MongoDB Connected → ${mongoose.connection.name}`);
  })
  .catch((err) => {
    console.error("❌ MongoDB Error:", err.message);
    process.exit(1);
  });


// ================= ROUTES =================
import reportRouter from "./routes/reports.js";
import galleryRouter from "./routes/gallery.js";
import contactsRouter from "./routes/contacts.js";
import teamRouter from "./routes/team.js";
import videoRoutes from "./routes/videoRoutes.js";
import newsRoutes from "./routes/newsRoutes.js";
import pageRoutes from "./routes/pages.js";
import loginRouter from "./routes/login.js";
import registerRouter from "./routes/register.js";
import adminRouter from "./routes/admin.js";
import registerMemberRouter from "./routes/registerMember.js";
import memberAdminRoutes from "./routes/memberAdmin.js";
import profileRouter from "./routes/profile.js";
import memberGroupRoutes from "./routes/memberGroupRoutes.js";
import memberCategoryRoutes from "./routes/membercategoryRoutes.js";
import membershipplanRoutes from "./routes/membershipplanRoutes.js";
import transactionmethodRoutes from "./routes/transactionmethodRoutes.js";
import transactiontypeRoutes from "./routes/transactiontypeRoutes.js";
import transactionmemberRoutes from "./routes/transactionmemberRoutes.js";
import maintainMinBalanceRoutes from "./routes/maintainMinBalanceRoutes.js";
import otherTransactionMasterRoutes from "./routes/otherTransactionMasterRoutes.js";
import resetPasswordRouter from "./routes/resetPassword.js";

app.use("/api/login", loginRouter);
app.use("/api/reports", reportRouter);
app.use("/api/gallery", galleryRouter);
app.use("/api/contacts", contactsRouter);
app.use("/api/team", teamRouter);
app.use("/api/videos", videoRoutes);
app.use("/api/news", newsRoutes);
app.use("/api/pages", pageRoutes);

app.use("/api/register-member", registerRouter);
app.use("/api/members", registerMemberRouter);
app.use("/api/member-admin", memberAdminRoutes);
app.use("/api/admin", adminRouter);

app.use("/api/member/profile", profileRouter);
app.use("/api/membergroup", memberGroupRoutes);
app.use("/api/membercategory", memberCategoryRoutes);
app.use("/api/membershipplan", membershipplanRoutes);
app.use("/api/transactionmethod", transactionmethodRoutes);
app.use("/api/transactiontype", transactiontypeRoutes);
app.use("/api/transaction-member", transactionmemberRoutes);
app.use("/api/minbalance", maintainMinBalanceRoutes);
app.use("/api/other-transaction-master", otherTransactionMasterRoutes);
app.use("/api/reset-password", resetPasswordRouter);
// ✅ Root
app.get("/", (req, res) => {
  res.json({
    status: "OK",
    env: APP_ENV,
    url: APP_URL,
  });
});

// ✅ Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on ${APP_URL}`);
});
