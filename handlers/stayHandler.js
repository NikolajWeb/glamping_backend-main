const Stay = require("../models/Stay");

exports.getAllStays = async (req, res) => {
  try {
    const stays = await Stay.find();
    res.json(stays);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getStayById = async (req, res) => {
  try {
    const stay = await Stay.findById(req.params.id);
    res.json(stay);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createStay = async (req, res) => {
  try {
    const newStay = await Stay.create(req.body);
    res.status(201).json(newStay);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};