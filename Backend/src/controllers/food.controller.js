const foodModel = require("../model/food.model");
const listFoodModel = require("../model/listFood.model");
const foodPartnerModel = require("../model/foodpartner.model");
const storageService = require("../services/storage.service");
const uuid = require("uuid").v4;

const createFood = async (req, res) => {
  const { name, description } = req.body;
  const video = req.file;
  if (!name || !video) {
    return res.status(400).json({ message: "Name and video are required" });
  }
  try {
    const videoUrl = await storageService.uploadFile(video);
    const food = await foodModel.create({
      name,
      description,
      video: videoUrl.url,
      foodPartnerId: req.foodPartner._id,
    });
    return res.status(201).json({ message: "Food created successfully", food });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const getAllFoods = async (req, res) => {
  try {
    const foods = await foodModel.find();
    return res
      .status(200)
      .json({ message: "Foods fetched successfully", foods });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const getSingleFoodData = async (req, res) => {
  const userId = req.params.id;
  try {
    const itemData = await listFoodModel.findById(userId);
    res.status(200).json({
      message:"Item Data Fetched Succesfully",
      itemData
    })
  } catch (err) {
    res.status(400).json({
      message:err
    })
  }
};

const getPartnerDetails = async (req, res) => {
  try {
    const partnerId = req.foodPartner._id;
    const partnerDetails = await foodPartnerModel.findById(partnerId);
    return res.status(200).json({
      message: "Partner details fetched successfully",
      partnerDetails,
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({ message: "Internal server error" });
  }
};

const listFood = async (req, res) => {
  const { offer, foodName, price, restraunt, option } = req.body;
  const image = req.file;
  if (!price || !image || !restraunt || !option || !foodName) {
    return res.status(400).json({ message: "All Feilds Are Required" });
  }
  try {
    const imageUrl = await storageService.uploadFile(image);
    const listedFood = await listFoodModel.create({
      foodName,
      price,
      restraunt,
      option,
      offer,
      image: imageUrl.url,
      foodPartnerId: req.foodPartner._id,
    });
    res.status(201).json({ message: "New Items Listed Succesfully" });
  } catch (err) {
    res.status(400).json({ message: err });
  }
};

const getListFood = async (req, res) => {
  try {
    const foods = await listFoodModel.find();
    return res
      .status(200)
      .json({ message: "List Foods fetched successfully", foods });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal server error" });
  }
};
module.exports = {
  createFood,
  getAllFoods,
  getPartnerDetails,
  listFood,
  getListFood,
  getSingleFoodData,
};
