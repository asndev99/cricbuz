require("dotenv").config();
const express = require("express");
const matchRouter = require("./routes/matches");

const app = express();

app.use(express.json());

app.get("/", (req, res, next) => {
  return res.status(200).json({ message: "Server is up!!.." });
});

app.use("/matches",matchRouter);

app.listen(process.env.PORT, () => {
  console.log("server is listening on PORT:", process.env.PORT);
});
