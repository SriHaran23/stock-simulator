const express = require("express")
const { saveDailyData } = require("../controllers/stockController")

const router = express.Router()

router.get("/fetch/:symbol", async (req, res) => {
    await saveDailyData(req.params.symbol)
    res.json({ message: "Data fetched" })
})

module.exports = router