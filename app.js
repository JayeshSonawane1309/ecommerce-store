// ================= IMPORTS =================
const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const expressLayouts = require("express-ejs-layouts");

// ================= APP INIT =================
const app = express();

// ================= DATABASE CONNECTION =================
const MONGO_URL = "mongodb://127.0.0.1:27017/ecommerce";

mongoose
  .connect(MONGO_URL)
  .then(() => {
    console.log("✅ MongoDB Connected Successfully");
  })
  .catch((err) => {
    console.log("❌ MongoDB Connection Error:", err);
  });

// ================= VIEW ENGINE =================
app.set("view engine", "ejs");

// ================= LAYOUT =================
app.use(expressLayouts);
app.set("layout", "layout"); // views/layout.ejs

// ================= MIDDLEWARES =================
app.use(express.static("public"));
app.use(express.urlencoded({extended: true}));

// ================= SESSION =================
app.use(
  session({
    secret: "ecommerceSecretKey",
    resave: false,
    saveUninitialized: true,
  }),
);

// ================= GLOBAL USER =================
app.use((req, res, next) => {
  res.locals.user = req.session.user;
  next();
});

// ================= ROUTES =================
app.use("/", require("./routes/productRoutes"));
app.use("/", require("./routes/userRoutes"));
app.use("/", require("./routes/orderRoutes"));

// ================= SERVER =================
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server Started Successfully on http://localhost:${PORT}`);
});
