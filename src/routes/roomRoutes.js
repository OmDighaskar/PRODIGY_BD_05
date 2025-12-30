const router = require("express").Router();
const roomController = require("../controllers/roomController");
const { auth } = require("../middlewares/authMiddleware");

router.post("/", auth, roomController.createRoom);
router.put("/:id", auth, roomController.updateRoom);
router.delete("/:id", auth, roomController.deleteRoom);
router.get("/", roomController.getRooms);

module.exports = router;