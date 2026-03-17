const cron = require("node-cron")
const { saveDailyData } = require("../controllers/stockController")

const startFetchScheduler = () => {
    cron.schedule("0 9 * * *", async () => {
        console.log("Fetching stock data...");

        await saveDailyData(process.env.SYMBOL)
    })
}

module.exports = startFetchScheduler