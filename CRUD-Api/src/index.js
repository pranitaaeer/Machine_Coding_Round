import express from "express"
import dotenv from "dotenv"
import DBConnect from "./config/DBConnect.js"
dotenv.config()

const app=express()
const PORT=process.env.PORT || 4000

app.use(express.json())

import BookRouter from "./routes/book.route.js"
app.use("/api",BookRouter)

app.listen(PORT,()=>{
    console.log(`app is listening on PORT ${PORT}`)
    DBConnect()
})