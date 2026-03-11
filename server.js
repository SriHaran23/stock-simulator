require("dotenv").config()
const http = require("http")
const app = require("./app")
const connectDB = require("./config/db")
const initSocket = require("./sockets/socket")
const startFetchScheduler = require("./schedulers/fetchScheduler")

connectDB()

const server = http.createServer(app)

initSocket(server)

startFetchScheduler()

server.listen(process.env.PORT, () => console.log("Server running"))