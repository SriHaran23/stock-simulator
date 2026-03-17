const axios = require("axios")
const generateAccessToken = async (code) => {
    try {
        const response = await axios.post(
            "https://api.upstox.com/v2/login/authorization/token",
            {
                code: code,
                client_id: process.env.UPSTOX_API_KEY,
                client_secret: process.env.UPSTOX_API_SECRET,
                redirect_uri: process.env.UPSTOX_REDIRECT_URI,
                grant_type: "authorization_code"
            },
            {
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded"
                }
            }
        )
        return response.data.access_token
    } catch (error) {
        console.error(error)
    }
}
module.exports = { generateAccessToken }