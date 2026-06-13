const express = require("express");
const passport = require("passport");
const {
  registerUser,
  loginUser,
  logoutUser,
  deleteUser,
  registerFoodPartner,
  loginFoodPartner,
  logoutFoodPartner,
  deletePartner,
  getUserData,
  forgetPassword,
  verifyOtp,
  forgetPasswordPartner,
  verifyOtpPartner,
} = require("../controllers/auth.controller");
const authMiddleware = require("../middleware/auth.middleware");
const foodPartnerAuthMiddleware = require("../middleware/foodpartnerauth.middleware");
const authRouter = express.Router();

// User routes

authRouter.post("/register", registerUser);
authRouter.post("/login", loginUser);
authRouter.post("/forgetpassword", forgetPassword);
authRouter.post("/verifyotp", verifyOtp);
authRouter.get("/getdata", authMiddleware, getUserData);
authRouter.post("/delete", authMiddleware, deleteUser);
authRouter.get("/logout", authMiddleware, logoutUser);

// Food partner routes

authRouter.post("/food-partner/register", registerFoodPartner);
authRouter.post("/food-partner/login", loginFoodPartner);
authRouter.post("/food-partner/forgetpassword", forgetPasswordPartner);
authRouter.post("/food-partner/verifyotp", verifyOtpPartner);
authRouter.post(
  "/food-partner/delete",
  foodPartnerAuthMiddleware,
  deletePartner,
);
authRouter.get(
  "/food-partner/logout",
  foodPartnerAuthMiddleware,
  logoutFoodPartner,
);

authRouter.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
  }),
);

authRouter.get(
  "/google/callback",
  passport.authenticate("google", {
    session: false,
    failureRedirect: "http://localhost:5173/login",
  }),

  async (req, res) => {
    const jwt = require("jsonwebtoken");
    const config = require("../config/config");

    const token = jwt.sign({ id: req.user._id }, config.JWT_SECRET, {
      expiresIn: "1h",
    });

    // ✅ SET COOKIE INSTEAD OF URL TOKEN
    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // true in production (https)
      sameSite: "lax",
      maxAge: 60 * 60 * 1000, // 1 hour
    });

    // redirect WITHOUT token
    return res.redirect("http://localhost:5173/user/home");
  },
);

module.exports = authRouter;
