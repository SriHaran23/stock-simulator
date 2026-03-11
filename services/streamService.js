const Stock = require("../models/Stock")

const startStream = async (io) => {
    const today = new Date().toISOString().split("T")[0]
    const stock = await Stock.findOne({ date: today })
    if (!stock) return
    let i = 0
    setInterval(() => {
        if (i >= stock.candles.length) return
        io.emit("candle_update", stock.candles[i])
        i++
    }, 60000)
}

module.exports = { startStream }