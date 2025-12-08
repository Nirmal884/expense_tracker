const express = require("express");
const cors = require("cors");
const apiRoutes = require("./src/routes/index");

const app = express();
const PORT = 5000;

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use(express.json());

app.use("/api/v1", apiRoutes);

app.get("/", (req, res) => {
  res.send("Server is up and ready for requests");
});

app.listen(PORT, () => {
  console.log(`Server listining on port ${PORT}`);
});
