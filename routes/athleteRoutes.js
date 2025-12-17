const express = require("express");
const router = express.Router();
const { createAthlete, getAthletes } = require("../controllers/athleteController");

router.post("/", createAthlete);
router.get("/", getAthletes);

module.exports = router;