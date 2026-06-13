const mongoose = require("mongoose");

const listFoodSchema = new mongoose.Schema({
  image: {
    type: String,
    required: true,
  },
  foodName: {
    type: String,
    required: true,
  },
  offer: {
    type: String,
    default:""
  },
  price: {
    type: Number,
    required: true,
  },
  restraunt: {
    type: String,
    required: true,
  },
  option: {
    type: String,
    enum: ["veg", "non-veg"],
    required: true,
  },
  foodPartnerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "foodPartner",
    required: true,
  },
});

const foodModel = mongoose.model("listfood", listFoodSchema);

module.exports = foodModel;
