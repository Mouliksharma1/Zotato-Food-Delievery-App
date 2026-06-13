const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    capitalize: true,
  },
  email: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  complain: {
    type: String,
    required: true,
  },
});

const contactModel = mongoose.model("contact",contactSchema)

module.exports = contactModel;