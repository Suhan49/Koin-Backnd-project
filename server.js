require("dotenv").config();

const app = require("./src/app");
const connectDB = require("./src/config/db");
const startCryptoJob = require("./src/jobs/cryptoJob");

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  await connectDB();

  startCryptoJob(); // start cron job

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();