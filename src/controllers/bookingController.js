const { Booking, Room } = require("../models");

// BOOK A ROOM
exports.bookRoom = async (req, res) => {
  const { roomId, checkIn, checkOut } = req.body;

  if (!roomId || !checkIn || !checkOut) {
    return res.status(400).json({ error: "All fields required" });
  }

  const room = await Room.findByPk(roomId);

  if (!room || !room.available) {
    return res.status(400).json({ error: "Room not available" });
  }

  const booking = await Booking.create({
    RoomId: roomId,
    UserId: req.user.id,
    checkIn,
    checkOut
  });

  // mark room unavailable
  room.available = false;
  await room.save();

  res.status(201).json(booking);
};
