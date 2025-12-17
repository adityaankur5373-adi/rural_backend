const Athlete = require("../models/Athlete");

exports.createAthlete = async (req, res) => {
  try {
    const athlete = await Athlete.create(req.body);
    res.status(201).json(athlete);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getAthletes = async (req, res) => {
  const athletes = await Athlete.find();
  res.json(athletes);
};