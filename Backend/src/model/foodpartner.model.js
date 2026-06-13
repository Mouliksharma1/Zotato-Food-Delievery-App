const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const foodPartnerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  contactName: {
    type: String,
    required: true,
  },

  phone: {
    type: String,
    required: true,
  },

  address: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },

  password: {
    type: String,
    required: true,
    select: false,
  },

  // 🔥 ADD THESE
  resetOtp: {
    type: Number,
    default: null,
  },

  otpExpiry: {
    type: Date,
    default: null,
  },
});

foodPartnerSchema.pre("save", async function () {
  if (!this.isModified("password")) {
    return;
  }
  this.password = await bcrypt.hash(this.password, 10);
});

const foodPartnerModel = mongoose.model("foodPartner", foodPartnerSchema);

module.exports = foodPartnerModel;
