const Team = require("../models/Team");

exports.getTeams = async (req, res) => {
  try {
    const teams = await Team.find();
    if (teams.length > 0) {
      res.json(teams);
    } else {
      res.json({ result: "No Member Found!!" });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};