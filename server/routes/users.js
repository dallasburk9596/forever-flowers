const express = require("express");
const router = express.Router();
const User = require("../models/User");

// another get, but just by that user id
// router.get("/:id", (req,res) => {
//  try{

//  const getById = User.findById(id)
//  } catch(err) {
// res.status(500).json)({error: "Fsiled to Fetch User"})
//  }
// })

router.get("/:id", async (req, res) => {
  try {
    const getUserById = await User.findById(id);
    res.json(User);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch user" });
  }
});

router.get("/", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

router.post("/", async (req, res) => {
  try {
    const {
      FirstName,
      LastName,
      Email,
      Address,
      Address2,
      City,
      State,
      Zip,
      NameOnCard,
      cc,
      Expiration,
      cvv,
    } = req.body;
    const newUser = new User({
      FirstName,
      LastName,
      Email,
      Address,
      Address2,
      City,
      State,
      Zip,
      NameOnCard,
      cc,
      Expiration,
      cvv
    });
    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (err) {
    res.status(500).json({ error: "Failed to post users" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const updateUser = await User.findByIdAndUpdate(
      req.params.id,
      {
        FirstName: req.body.FirstName,
        LastName: req.body.LastName,
        Email: req.body.Email,
        Address: req.body.Address,
        Address2: req.body.Address2,
        City: req.body.City,
        State: req.body.State,
        Zip: req.body.Zip,
        NameOnCard: req.body.NameOnCard,
        cc: req.body.cc,
        Expiration: req.body.Expiration,
        cvv: req.body.cvv,
      },
      { new: true }
    );
    if (!updateUser) {
      return res.status(404).json({ error: "User does not exist" });
    }
    res.json(updateUser);
  } catch (err) {
    res.status(500).json({ error: "Failed to update user" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deleteUser = await User.findByIdAndDelete(req.params.id);
    if (!deleteUser) {
      return res.status(404).json({ error: "User does not exist" });
    }
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete user" });
  }
});

module.exports = router;

