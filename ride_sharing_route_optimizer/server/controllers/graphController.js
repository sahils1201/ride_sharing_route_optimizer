const { getGraphForApi } = require("../data/cityGraph");

exports.getGraph = (req, res) => {
  try {
    res.json(getGraphForApi());
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
