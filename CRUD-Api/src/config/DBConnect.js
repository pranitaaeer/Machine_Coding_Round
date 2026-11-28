import mongoose from "mongoose"

const DBConnect=async()=>{
    try {
        const db=await mongoose.connect(process.env.MONGO_URI || "",{dbName:process.env.DBNAME})
        console.log(`db connected successfully to ${db.connections[0].host}`)
    } catch (error) {
        console.log("err in db connection",error)
        process.exit(1)
    }
}
export default DBConnect