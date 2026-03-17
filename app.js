const express = require("express")
const cors = require("cors")
const stockRoutes = require("./routes/stockRoutes")
const upstoxRoutes = require("./routes/upstoxRoutes")
const axios = require("axios")

const app = express()

app.use(cors())
app.use(express.json())
app.get("/", async (req, res) => {
  try {
    // wait 2 seconds before calling the API
    await new Promise(resolve => setTimeout(resolve, 1000));

    const url = `https://www.alphavantage.co/query?function=TIME_SERIES_INTRADAY&symbol=${process.env.SYMBOL}&interval=5min&outputsize=full&apikey=${process.env.STOCK_API_KEY}`;

    const response = await axios.get(url);

    res.json(response.data); // send API data to client
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "Failed to fetch stock data" });
  }
});
app.use("/api/stocks", stockRoutes)
app.use("/api/upstox", upstoxRoutes)

module.exports = app