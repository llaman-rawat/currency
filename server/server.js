const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());

app.get("/convert", async (req, res) => {
  const { from, to, amount } = req.query;

  try {
    const response = await axios.get(
      `https://api.exchangerate-api.com/v4/latest/${from}`
    );

    const rate = response.data.rates[to];
    const result = (rate * amount).toFixed(2);

    res.json({ result });
  } catch (error) {
    res.status(500).json({ error: "Error fetching data" });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));