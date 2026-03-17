const Stock = require("../models/Stock")

const startStream = async (io) => {
    const today = new Date().toISOString().split("T")[0]

    const stock = await Stock.findOne({ symbol: process.env.SYMBOL, date: "2026-03-12" })

    // console.log("object",await Stock.findOne({ symbol: process.env.SYMBOL, date: "2026-03-12" }),today )
    if (!stock) return

    let i = 0
    let {candles,...streamedStock} = {...stock._doc}
    let streamedCandles = []

    const interval = setInterval(() => {
        if (i >= stock?.candles?.length) {
            clearInterval(interval)
            return
        }

        streamedCandles.push(stock?.candles[i]);
        io.emit("candle_update", {...streamedStock, candles: streamedCandles })
        i++
    }, /* 5 * 60 * */ 3000) // 5 minutes
}

module.exports = { startStream }