const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema({
  name:{
    type:String,
    required:true,
  },
  video:{
    type:String,
    required:true,
  },
  description:{
    type:String,
  },
  foodPartnerId:{
    type: mongoose.Schema.Types.ObjectId,
    ref: "foodPartner",
    required: true,
  },
},{
  timestamps:true,
})

const FoodModel = mongoose.model("food", foodSchema);
module.exports = FoodModel;