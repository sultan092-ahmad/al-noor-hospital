const appointmentRoutes = require("./routes/appointmentRoutes");
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/user", userRoutes);
app.use("/api/appointment", appointmentRoutes);

console.log("MONGO_URL =", process.env.MONGO_URL);
mongoose.connect(process.env.MONGO_URL)
.then(() => {
    console.log("✅ MongoDB Connected");
})
.catch((err) => {
    console.error("❌ MongoDB Error:");
    console.error(err.message);
});
app.get("/", (req, res) => {
  res.send("Hospital Backend Running 🚀");
});
app.listen(5000, () => {
  console.log("Server Running on Port 5000");
});