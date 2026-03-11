const cron = require("node-cron")
const { saveDailyData } = require("../controllers/stockController")

const startFetchScheduler = () => {
    cron.schedule("0 9 * * *", async () => {
        await saveDailyData(process.env.SYMBOL)
    })
}

module.exports = startFetchScheduler