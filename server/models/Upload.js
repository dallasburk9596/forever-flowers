const mongoose = require("mongoose");

const UploadSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true },
  address: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  zip: { type: String, required: true },
  //   File: { type: String, required: true },
  comments: { type: String, required: true },
});

module.exports = mongoose.model("Upload", UploadSchema);
