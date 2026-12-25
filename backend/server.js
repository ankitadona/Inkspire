require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/db/db");
const dns = require("node:dns/promises");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const PORT = process.env.PORT || 3000;

// Connect first, so early requests don't arrive before the database is ready
async function start() {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
  });
}

start();
