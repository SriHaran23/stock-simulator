// const { fetchIntraday } = require("../services/alphaService")
// const parseCandles = require("../utils/parseCandles")
// const Stock = require("../models/Stock")

// const saveDailyData = async (symbol) => {
//     const data = await fetchIntraday(symbol)
//     const candles = parseCandles(data)

//     const yesterday = new Date()
//     yesterday.setDate(yesterday.getDate() - 1)
//     const yesterdayStr = yesterday.toISOString().split("T")[0]

//     // ✅ Filter candles for yesterday and store in an array
//     const yesterdayCandles = candles.filter(c => c.time.includes(yesterdayStr))

//     if (yesterdayCandles.length === 0) {
//         console.log(`No intraday data for ${symbol} on ${yesterdayStr}`)
//         return
//     }

//     // ✅ Save to DB
//     await Stock.create({
//         symbol,
//         date: yesterdayStr,
//         candles: yesterdayCandles
//     })

//     console.log(`Daily candles for ${symbol} on ${yesterdayStr} saved`)
// }

// module.exports = { saveDailyData }

const axios = require("axios")

const getStockPrice = async (req, res) => {

try {

const { symbol } = req.params

const instrument = `NSE_EQ|${symbol}`

const response = await axios.get(
"https://api.upstox.com/v2/market-quote/ltp",
{
params: {
instrument_key: instrument
},
headers: {
Authorization: `Bearer ${process.env.UPSTOX_ACCESS_TOKEN}`
}
}
)

res.json(response.data)

} catch (error) {

res.status(500).json({ error: error.message })

}

}

module.exports = { getStockPrice }