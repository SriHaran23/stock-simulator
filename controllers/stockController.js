const { fetchIntraday } = require("../services/alphaService")
const parseCandles = require("../utils/parseCandles")
const Stock = require("../models/Stock")

const saveDailyData = async (symbol) => {
    const data = await fetchIntraday(symbol)
    const candles = parseCandles(data)
    const today = new Date().toISOString().split("T")[0]
    await Stock.create({ symbol, date: today, candles })
    console.log("Daily candles saved")
}

module.exports = { saveDailyData }