const axios = require("axios")
const fetchIntraday = async (symbol) => {
    const url = `https://www.alphavantage.co/query?function=TIME_SERIES_INTRADAY&symbol=${symbol}&interval=5min&outputsize=full&apikey=${process.env.STOCK_API_KEY}`
    const res = await axios.get(url)
    return res.data
}
module.exports = { fetchIntraday }