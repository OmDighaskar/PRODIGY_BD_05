const { Room } = require("../models");

// CREATE ROOM
exports.createRoom = async (req, res) => {
  const { title, price } = req.body;

  if (!title || !price) {
    return res.status(400).json({ error: "All fields required" });
  }

  const room = await Room.create({
    title,
    price,
    UserId: req.user.id
  });

  res.status(201).json(room);
};

// UPDATE ROOM (ONLY OWNER)
exports.updateRoom = async (req, res) => {
  const room = await Room.findByPk(req.params.id);

  if (!room) {
    return res.status(404).json({ error: "Room not found" });
  }

  if (room.UserId !== req.user.id) {
    return res.status(403).json({ error: "Not authorized" });
  }

  await room.update(req.body);
  res.json(room);
};

// DELETE ROOM (ONLY OWNER)
exports.deleteRoom = async (req, res) => {
  const room = await Room.findByPk(req.params.id);

  if (!room) {
    return res.status(404).json({ error: "Room not found" });
  }

  if (room.UserId !== req.user.id) {
    return res.status(403).json({ error: "Not authorized" });
  }

  await room.destroy();
  res.status(204).send();
};

// GET ALL AVAILABLE ROOMS
exports.getRooms = async (req, res) => {
  const rooms = await Room.findAll({ where: { available: true } });
  res.json(rooms);
};