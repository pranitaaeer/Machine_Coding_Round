import express from "express"
import dotenv from "dotenv"
import { DBConnect } from "./config/DBConnect.js"

dotenv.config()

const app=express()
const PORT=process.env.PORT || 4000

app.use(express.json())

import postRouter from "./routes/posts.routes.js"
import commentRouter from "./routes/comments.routes.js"

app.use("/api/post",postRouter)
app.use("/api/comment",commentRouter)

app.listen(PORT,()=>{
    console.log(`app is running on PORT : ${PORT}`)
    DBConnect()
})