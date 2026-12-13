require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

const authRoutes = require("./routes/auth");
const contentRoutes = require("./routes/content");

console.log("authRoutes type:", typeof authRoutes);
console.log("contentRoutes type:", typeof contentRoutes);

app.use("/api/auth", authRoutes);
app.use("/api/content", contentRoutes);


app.get("/", (req, res) => {
  res.send("Content Publishing Workflow Backend Running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
