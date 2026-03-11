const { Server } = require("socket.io")
const { startStream } = require("../services/streamService")

const initSocket = (server) => {
    const io = new Server(server, { cors: { origin: "*" } })
    io.on("connection", (socket) => {
        console.log("Client connected")
    })
    startStream(io)
}

module.exports = initSocket