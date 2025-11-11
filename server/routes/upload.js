const express = require("express");
const router = express.Router();
const Upload = require("../models/Upload");

// Get   <= http://localhost:3000/api/upload/
router.get("/", async (req, res) => {
  try {
    const upload = await Upload.find();
    res.json(upload);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch your stuff" }, err);
  }
});

// Post
router.post("/", async (req, res) => {
  try {
    console.log("Received Info:", req.body);
    const { firstName, lastName, address, email, city, state, zip, comments } = req.body;
    const newUpload = new Upload({
      firstName,
      lastName,
      email,
      address,
      city,
      state,
      zip,
      comments,
    });
    const savedUpload = await newUpload.save();
    res.status(201).send(savedUpload);
  } catch (err) {
    res
      .status(500)
      .json({ error: "Failed to upload stuff", details: err.message });
  }
});

module.exports = router;
