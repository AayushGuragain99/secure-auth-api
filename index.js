const express = require("express");
const dns = require("node:dns");
const dotenv = require("dotenv");
const connectDB = require("./db/db");
dotenv.config();

dns.setServers(["1.1.1.1"]);

const app = express();

app.use(express.json());

app.use("/auth", require("./routes/userRoutes"));

app.get("/", (req, res) => res.send("Hello World"));

connectDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => 
  console.log(`Server running on port ${PORT}`)
);