const cron = require("node-cron");
const Crypto = require("../models/Crypto");
const { fetchCryptoData } = require("../services/cryptoService");

const startCryptoJob = () => {
//   cron.schedule("0 */2 * * *", async () => {
    cron.schedule("*/10 * * * * *", async () => {
    console.log("Running Crypto Job...");

    try {
      const data = await fetchCryptoData();

      for (let coin in data) {
        await Crypto.create({
          coin,
          price: data[coin].usd,
          marketCap: data[coin].usd_market_cap,
          change24h: data[coin].usd_24h_change
        });
      }

      console.log("Crypto data stored successfully");
    } catch (error) {
      console.error("Cron Job Error:", error.message);
    }
  });
};

module.exports = startCryptoJob;