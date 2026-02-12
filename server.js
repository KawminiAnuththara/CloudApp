const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.json());
app.use(express.static("public"));

// API to handle order
app.post("/api/order", (req, res) => {
  const dressName = req.body.dress;

  res.json({
    message: `You ordered: ${dressName}`
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
