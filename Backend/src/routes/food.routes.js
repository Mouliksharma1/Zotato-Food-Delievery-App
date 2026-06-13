const express = require("express");
const foodRouter = express.Router();
const foodpartnerAuthMiddleware = require("../middleware/foodpartnerauth.middleware");
const {
  createFood,
  getAllFoods,
  listFood,
  getListFood,
  getPartnerDetails,
  getSingleFoodData
} = require("../controllers/food.controller");
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });
const authMiddleware = require("../middleware/auth.middleware");

// post api

foodRouter.post(
  "/",
  foodpartnerAuthMiddleware,
  upload.single("video"),
  createFood,
);

foodRouter.post(
  "/list-food",
  foodpartnerAuthMiddleware,
  upload.single("image"),
  listFood,
);

// get api

foodRouter.get("/", authMiddleware, getAllFoods);
foodRouter.get("/list-food", authMiddleware, getListFood);
foodRouter.get("/list-food/:id", getSingleFoodData);

module.exports = foodRouter;
