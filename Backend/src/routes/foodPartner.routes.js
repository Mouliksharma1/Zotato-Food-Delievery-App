const express = require("express");
const foodPartnerRouter = express.Router();
const foodpartnerAuthMiddleware = require("../middleware/foodpartnerauth.middleware");
const { getPartnerDetails } = require("../controllers/food.controller");


foodPartnerRouter.post("/dashboard", foodpartnerAuthMiddleware,getPartnerDetails);

module.exports = foodPartnerRouter;