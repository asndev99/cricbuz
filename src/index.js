require("dotenv").config();
const express = require("express");

const app = express();

app.get("/", (req, res, next) => {
  return res.status(200).json({ message: "Server is up!!.." });
});

app.listen(process.env.PORT, () => {
  console.log("server is listening on PORT:", process.env.PORT);
});
