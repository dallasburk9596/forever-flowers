const mongoose = require("mongoose");

const billing = new mongoose.Schema({
    productName: { type: String, required: true },
    productDescription: { type: String, required: true},
    price: { type: String, required: true },
    totalAmount: { type: String, required: true }
})

module.exports = mongoose.model("Billing", billing);