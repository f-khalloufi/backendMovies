const express = require("express")
const bodyParser = require("body-parser")
const cors = require("cors")
const movieRoutes = require("./routes/movieRoutes")

const app = express()
const PORT = 5000;

app.use(cors())
app.use(bodyParser.json())

// Routes
app.use("/api/movies", movieRoutes)

app.get("/", (req, res) => {
  res.send(" Welcome to Movie API")
})

app.listen(PORT, () => {
  console.log(` Server running on http://localhost:${PORT}` )
})
