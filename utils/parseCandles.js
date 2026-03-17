const parseCandles = (data) => {
  const series = data["Time Series (5min)"]
  if (!series) throw new Error("Invalid API response from Alpha Vantage")

  const candles = Object.keys(series)
    .sort((a,b)=> new Date(a) - new Date(b))
    .map(t => ({
      time: t,
      open: Number(series[t]["1. open"]),
      high: Number(series[t]["2. high"]),
      low: Number(series[t]["3. low"]),
      close: Number(series[t]["4. close"]),
      volume: Number(series[t]["5. volume"])
    }))

  return candles
}

module.exports = parseCandles