const axios = require("axios");

const fetchCryptoData = async () => {
  try {
    const response = await axios.get(
      "https://api.coingecko.com/api/v3/simple/price",
      {
        params: {
          ids: "bitcoin,ethereum,matic-network",
          vs_currencies: "usd",
          include_market_cap: true,
          include_24hr_change: true
        }
      }
    );

    return response.data;
  } catch (error) {
    console.error("API Fetch Error:", error.message);
    throw error;
  }
};

module.exports = { fetchCryptoData };