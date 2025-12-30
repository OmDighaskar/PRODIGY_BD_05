require("dotenv").config();
const express = require("express");

const app = express();
app.use(express.json());

app.use("/auth", require("./routes/authRoutes"));
app.use("/rooms", require("./routes/roomRoutes"));
app.use("/bookings", require("./routes/bookingRoutes"));

app.get("/", (req, res) => {
  res.send("Hotel Booking API running");
});

module.exports = app;