const session = require("express-session");
const passport = require("passport");
require("./config/passport");
const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const app = express();
const cookieParser = require("cookie-parser");
const authRouter = require("./routes/auth.routes");
const contactRouter = require("./routes/contact.routes");
const foodRouter = require("./routes/food.routes");
const foodPartnerRouter = require("./routes/foodPartner.routes");

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
  })
);

app.use(passport.initialize());
app.use(passport.session());

app.use("/auth/user", authRouter);
app.use("/api/food", foodRouter);
app.use("/api/foodpartner", foodPartnerRouter);
app.use("/api/contact", contactRouter);
module.exports = app;
