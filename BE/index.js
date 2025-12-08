const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server is up and ready for requests");
});

app.listen(PORT, () => {
  console.log(`Server listining on port ${PORT}`);
});
