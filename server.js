const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const morgan = require("morgan");
const jukeboxRoutes = require("./routes/jukeboxRoutes");
dotenv.config();
const app = express();

mongoose.connect(process.env.MONGODB_URI);
mongoose.connection.on("connected", () => {
  console.log("Connected to DB");
});

app.use(express.json());
app.use(morgan("dev"));
app.use("/tracks", jukeboxRoutes);

app.listen(3000, () => {
  console.log("listing at port 3000");
});
