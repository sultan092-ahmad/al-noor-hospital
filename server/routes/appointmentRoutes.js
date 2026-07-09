const express = require("express");
const router = express.Router();

const Appointment = require("../models/Appointment");

router.post("/book", async (req, res) => {
  try {
    console.log(req.body); // Request check

    const appointment = new Appointment(req.body);

    await appointment.save();

    res.status(200).json({
      success: true,
      message: "Appointment Booked Successfully ✅",
    });
  } catch (error) {
    console.log("Appointment Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;