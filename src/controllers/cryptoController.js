const Crypto = require("../models/Crypto");

exports.getStats = async (req, res) => {
  try {
    const { coin } = req.query;

    if (!coin) {
      return res.status(400).json({ error: "Coin is required" });
    }

    const data = await Crypto.findOne({ coin })
      .sort({ createdAt: -1 });

    if (!data) {
      return res.status(404).json({ error: "No data found" });
    }

    res.json({
      price: data.price,
      marketCap: data.marketCap,
      change24h: data.change24h
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getDeviation = async (req, res) => {
  try {
    const { coin } = req.query;

    const records = await Crypto.find({ coin })
      .sort({ createdAt: -1 })
      .limit(100);

    if (records.length === 0) {
      return res.status(404).json({ error: "No data found" });
    }

    const prices = records.map(r => r.price);

    const mean =
      prices.reduce((a, b) => a + b, 0) / prices.length;

    const variance =
      prices.reduce((sum, price) =>
        sum + Math.pow(price - mean, 2), 0
      ) / prices.length;

    const deviation = Math.sqrt(variance);

    res.json({ deviation });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};