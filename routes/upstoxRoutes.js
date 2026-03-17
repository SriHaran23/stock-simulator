const express = require("express")
const router = express.Router()

const {
    // getAccessToken,
    // getStockPrice,
  generateAccessToken
} = require("../controllers/upstoxController")

// Step 1: Login 
router.get("/login", (req, res) => {

  const redirect = encodeURIComponent(process.env.UPSTOX_REDIRECT_URI)

  const url =
    `https://api.upstox.com/v2/login/authorization/dialog?response_type=code&client_id=${process.env.UPSTOX_API_KEY}&redirect_uri=${redirect}`

  res.redirect(url)

})

// Step 2: Callback
router.get("/callback", generateAccessToken)

// Step 3: Get Stock Price
// router.get("/price/:symbol", getStockPrice)

module.exports = router