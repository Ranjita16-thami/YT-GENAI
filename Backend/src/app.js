const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")

const app = express() //creste express app

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: "http://localhost:5173", // Replace with your frontend URL
    credentials: true// Allow credentials (cookies) to be sent
}))


/* require all the routes here */
const authRouter = require("./routes/auth.routes")


/* using all the routes here*/
app.use("/api/auth",authRouter)

module.exports = app