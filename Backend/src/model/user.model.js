const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },

    password: {
      type: String,
      select: false,
      default:null
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    resetOtp: {
      type: Number,
      default: null,
    },

    otpExpiry: {
      type: Date,
      default: null,
    },
    googleId: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

userSchema.pre("save", async function () {
  if (!this.password) return;

  if (!this.isModified("password")) {
    return;
  }

  this.password = await bcrypt.hash(this.password, 10);
});

const userModel = mongoose.model("user", userSchema);

module.exports = userModel;
