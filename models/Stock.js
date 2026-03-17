const mongoose = require("mongoose")

const candleSchema = new mongoose.Schema({
  time: String,
  open: Number,
  high: Number,
  low: Number,
  close: Number,
  volume: Number
}, { _id: false })

const stockSchema = new mongoose.Schema({
  symbol: String,
  date: String,
  candles: [candleSchema]
}, { timestamps: true })  // 👈 this adds createdAt

module.exports = mongoose.model("Stock", stockSchema)