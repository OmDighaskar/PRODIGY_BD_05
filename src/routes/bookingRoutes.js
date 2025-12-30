const router = require("express").Router();
const bookingController = require("../controllers/bookingController");
const { auth } = require("../middlewares/authMiddleware");

router.post("/", auth, bookingController.bookRoom);

module.exports = router;