const express = require("express");
const router = express.Router();
const Billing = require("../models/Billing");

router.get("/info", (req, res) => {
  Billing.find({})
    .then((data) => {
      res.json(data);
    })
    .catch((error) => {
      console.log("Error getting info:" + error);
      res.status(500).send("Error getting info.");
    });
});

router.post("/info", (req, res) => {
  // or use const { firstName, lastName, email, address, city, state, zipCode } = req.body
  // const newBill = new billing({firstName, lastName, email, address, city, state, zipCode})

  const newBill = new Billing({
    productName: req.body.productName,
    price: req.body.price,
    totalAmount: req.body.totalAmount
  });
  newBill
    .save()
    .then((data) => {
      console.log("Customer Saved:" + data);
    })
    .catch((error) => {
      console.log("Error saving Customer: " + error);
      res.status(500).send("Error saving Customer.");
    });
  res.send("Customer Added!");
});

router.put("/info/:id", (req, res) => {
  Billing.findByIdAndUpdate(req.params.id, {
    productName: req.body.productName,
    price: req.body.price,
    totalAmount: req.body.totalAmount
  }, { new: true })
  .then((data) => {
    res.json(data)
  })
  .catch((error) => {
    console.log("Error Updating Info: " + error);
    res.status(500).send("Error Updating Info");
  });  
});

router.delete("/info/:id", (req, res) => {
    Billing.findByIdAndDelete(req.params.id)
    .then((data) => {
        res.send("Data Deleted.")
        console.log(data);
      })
      .catch((error) => {
        console.log("Error Deleting Info: " + error);
        res.status(500).send("Error Deleting Info");
      });  
})

module.exports = router;
