const mongoose = require("mongoose");

const AthleteSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  gender: String,
  sport: String,
  height: Number,
  weight: Number,
  village: String,
  district: String,
  state: String,
  achievements: String,
  videoUrl: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Athlete", AthleteSchema);