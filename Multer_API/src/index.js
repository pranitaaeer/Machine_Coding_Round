import express from "express"
import DBConnect from "./config/DBConnect.js"
import dotenv from "dotenv"

dotenv.config()

const app=express()

const PORT=process.env.PORT || 4000

app.use(express.json())

import MulterRoute from "./Routes/multer.route.js"

app.use("/api",MulterRoute)

app.listen(PORT,()=>{
    console.log(`app is running on PORT: ${PORT}`)
    DBConnect()
})