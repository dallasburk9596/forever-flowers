const mongoose = require("mongoose");


const userSchema = new mongoose.Schema({
    FirstName: {type: String, required: true},
    LastName: {type: String, required: true},
    Email: {type: String, required: true},
    Address: {type: String, required: true},
    Address2: {type: String},
    City: {type: String, required: true},
    State: {type: String, required: true},
    Zip: {type: String, required: true},
    NameOnCard: {type: String, required: true},
    cc: {type: String, required: true},
    Expiration: {type: Date, default: Date.now(), required: true},
    cvv: {type: String, required: true}
});


module.exports = mongoose.model("User", userSchema);