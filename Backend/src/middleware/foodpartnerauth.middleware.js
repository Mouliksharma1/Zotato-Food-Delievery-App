const jwt = require("jsonwebtoken");
const config = require("../config/config");
const foodpartnermodel = require("../model/foodpartner.model");

const foodPartnerAuthMiddleware = async (req, res, next) => {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  try {
    const decoded = jwt.verify(token, config.JWT_SECRET);
    const user = await foodpartnermodel.findById(decoded.id);

    if (!user) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    req.foodPartner = user;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Unauthorized" });
  }
};

module.exports = foodPartnerAuthMiddleware;
